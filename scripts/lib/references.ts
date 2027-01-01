import type { AllCategories, AllFields, AllPresets, References, TStrings } from './types.def.ts';

export function isReference(string: string) {
  return string.startsWith('{') && string.endsWith('}');
}

/**
 * Resolves “{presets/<preset-id>}” to the icon of that preset, following chains
 * of references. Unlike `iconsCrossReference`, which uses a bare field id, icon
 * references always require the `presets/` prefix.
 */
function resolveIconReference(
  presets: AllPresets,
  reference: string,
  context: string,
  visitedPresetIDs: Set<string> = new Set(),
): string {
  const presetID = /^presets\/(.+)$/.exec(reference.slice(1, -1))?.[1];

  if (!presetID) {
    throw new Error(
      `Invalid icon reference “${reference}” in ${context}: icon references must use “{presets/<preset-id>}”.`,
    );
  }

  if (visitedPresetIDs.has(presetID)) {
    throw new Error(
      `Cycle detected while resolving icon reference “${reference}” in ${context}: preset “${presetID}” appears more than once in the chain.`,
    );
  }
  visitedPresetIDs.add(presetID);

  const referencedPreset = presets[presetID];
  if (!referencedPreset) {
    throw new Error(
      `Cannot resolve icon reference “${reference}” in ${context}: there is no preset “${presetID}”.`,
    );
  }
  if (!referencedPreset.icon) {
    throw new Error(
      `Cannot resolve icon reference “${reference}” in ${context}: preset “${presetID}” has no “icon” property.`,
    );
  }

  return isReference(referencedPreset.icon)
    ? resolveIconReference(presets, referencedPreset.icon, context, visitedPresetIDs)
    : referencedPreset.icon;
}

function dereferenceIcons(presets: AllPresets, fields: AllFields, categories: AllCategories) {
  for (const presetID in presets) {
    const preset = presets[presetID];
    if (preset.icon && isReference(preset.icon)) {
      preset.icon = resolveIconReference(presets, preset.icon, `preset “${presetID}” icon`);
    }
  }

  for (const fieldID in fields) {
    const field = fields[fieldID];
    if (!field.icons) continue;

    for (const [optionKey, icon] of Object.entries(field.icons)) {
      if (isReference(icon)) {
        field.icons[optionKey] = resolveIconReference(presets, icon, `field “${fieldID}” icons.${optionKey}`);
      }
    }
  }

  for (const categoryID in categories) {
    const category = categories[categoryID];
    if (isReference(category.icon)) {
      category.icon = resolveIconReference(presets, category.icon, `category “${categoryID}” icon`);
    }
  }
}

/**
 * This is only used to expand references to _untranslated content_.
 * For example, `fields` can reference the list of field IDs from another
 * preset.
 */
export function dereferenceUntranslatedContent(presets: AllPresets, fields: AllFields, categories: AllCategories, references: References) {
  for (const presetID in presets) {
    const preset = presets[presetID];

    // these can reference other presets
    for (const prop of ['fields', 'moreFields', 'nonSearchableMoreFields'] as const) {
      if (!preset[prop]) continue;
      for (let i = 0; i < preset[prop].length; i++) {
        const otherPresetID = preset[prop][i];
        if (isReference(otherPresetID)) {
          const referencedPreset = presets[otherPresetID.slice(1, -1)];

          if (!referencedPreset) {
            throw new Error(
              `Preset “${presetID}” references “${otherPresetID}” in ${prop}.${i}, but there is no such preset.`,
            );
          }

          // preset (A) references the fields / moreFields of preset (B), but (B) does not
          // define them. We silently and intentionally skip this, as it allows presets
          // to specify fields and moreFields inheritance even while parent has no such field yet.
          // Otherwise defining for example new moreFields would require checking all children presets
          // whether inheritance should be added there.
          if (!referencedPreset[prop]) {
            preset[prop].splice(i--, 1);
            continue;
          }

          // Skip fields and moreFields for the keys which define the preset.
          // These are usually `typeCombo` fields like `shop=*`
          function shouldInherit(fieldId: string) {
            // shouldInherit is called recursively as references are expanded.
            // if this field is reference, skip it for now. It will be
            // processed again in the next loop iteration, until it is no longer a reference.
            if (isReference(fieldId)) return true;

            const field = fields[fieldId];
            if (!field.key) return true;

            if (
              preset.tags[field.key] &&
              // inherit anyway if multiple values are allowed or just a checkbox
              field.type !== 'multiCombo' &&
              field.type !== 'semiCombo' &&
              field.type !== 'manyCombo' &&
              field.type !== 'check'
            ) {
              return false;
            }

            if (
              preset.fields?.some(originalField => field.key === fields[originalField]?.key) ||
              preset.moreFields?.some(originalField => field.key === fields[originalField]?.key) ||
              preset.nonSearchableMoreFields?.some(originalField => field.key === fields[originalField]?.key)
            ) {
              // current preset already has a field for this field
              return false;
            }

            return true;
          }

          // replace the reference with what the referenced preset defined. decrement i to reprocess this array index.
          // this is necessary as it can also be a reference
          preset[prop].splice(i--, 1, ...referencedPreset[prop].filter(shouldInherit));
        }
      }
    }

    // presets can reference the relation schema from other presets
    if (preset.relationCrossReference) {
      const referencedPreset =
        presets[preset.relationCrossReference.slice(1, -1)];

      if (!referencedPreset) {
        throw new Error(
          `Preset “${presetID}” references “${preset.relationCrossReference}” in relationCrossReference, but there is no such preset.`,
        );
      }

      if (!referencedPreset.relation) {
        throw new Error(
          `Preset “${presetID}” references “${preset.relationCrossReference}” in relationCrossReference, but that preset has no "relation" attribute.`,
        );
      }

      preset.relation = referencedPreset.relation;
      delete preset.relationCrossReference;
    }

    // presets can reference the locationSet from other fields or presets
    if (preset.locationSetCrossReference) {
      const [type, ...foreignId] = preset.locationSetCrossReference
        .slice(1, -1)
        .split('/');

      const referenced = (
        type === 'presets' ? presets : type === 'fields' ? fields : {}
      )[foreignId.join('/')];

      if (!referenced) {
        throw new Error(
          `Preset “${presetID}” references “${foreignId.join('/')}” in locationSetCrossReference, but there is no such ${type}.`,
        );
      }

      if (!referenced.locationSet) {
        throw new Error(
          `Preset “${presetID}” references “${foreignId.join('/')}” in locationSetCrossReference, but that ${type} has no "locationSet" attribute.`,
        );
      }

      preset.locationSet = referenced.locationSet;
      delete preset.locationSetCrossReference;
    }

    // presets can reference related.expectedVertices
    const prop = "expectedVertices"
    if (preset.related?.expectedVertices) {
      for (let i = 0; i < preset.related.expectedVertices.length || 0; i++) {
        const otherPresetID = preset.related.expectedVertices[i];
        if (isReference(otherPresetID)) {
          const referencedPreset = presets[otherPresetID.slice(1, -1)];

          if (!referencedPreset) {
            throw new Error(
              `Preset “${presetID}” references “${otherPresetID}” in ${prop}.${i}, but there is no such preset.`,
            );
          }

          if (!referencedPreset.related) {
            throw new Error(
              `Preset “${presetID}” references “${otherPresetID}” in related.expectedVertices, but this preset has no related field.`,
            );
          }

          if (!referencedPreset.related.expectedVertices) {
            throw new Error(
              `Preset “${presetID}” references “${otherPresetID}” in related.expectedVertices, but this preset has no related.expectedVertices field.`,
            );
          }

          // replace the reference with every field. decrement i to reprocess this array index.
          // this is necessary as it can also be a reference
          preset.related.expectedVertices.splice(i--, 1, ...referencedPreset.related.expectedVertices);
        }
      }
      // deduplicate, possibly needed as result of dereferencing
      preset.related.expectedVertices = [...new Set(preset.related.expectedVertices)]
    }
  }

  for (const fieldID in fields) {
    const field = fields[fieldID];

    // fields can copy the icons map from another field
    if (field.iconsCrossReference) {
      const referencedField = fields[field.iconsCrossReference.slice(1, -1)];

      if (!referencedField) {
        throw new Error(
          `Field “${fieldID}” references “${field.iconsCrossReference}” in iconsCrossReference, but there is no such field.`,
        );
      }

      if (!referencedField.icons) {
        throw new Error(
          `Field “${fieldID}” references “${field.iconsCrossReference}” in iconsCrossReference, but that field has no "icons" attribute.`,
        );
      }

      field.icons = referencedField.icons;
      delete field.iconsCrossReference;
    }


    // if a field uses `stringsCrossReference`, we need to copy `options` if it
    // doesn't already exist.
    const stringsCrossReference = references.fields[fieldID]?.stringsCrossReference;
    if (stringsCrossReference) {
      const referencedField = fields[stringsCrossReference.slice(1, -1)];

      if (!referencedField) {
        throw new Error(
          `Field “${fieldID}” references “${stringsCrossReference}” in stringsCrossReference, but there is no such field.`,
        );
      }

      if (referencedField.options) {
        fields[fieldID].options ||= referencedField.options;
      }
    }


    // fields can reference the locationSet from other fields or presets
    if (field.locationSetCrossReference) {
      const [type, ...foreignId] = field.locationSetCrossReference
        .slice(1, -1)
        .split('/');

      const referenced = (
        type === 'presets' ? presets : type === 'fields' ? fields : {}
      )[foreignId.join('/')];

      if (!referenced) {
        throw new Error(
          `Field “${fieldID}” references “${foreignId.join('/')}” in locationSetCrossReference, but there is no such ${type}.`,
        );
      }

      field.locationSet = referenced.locationSet;
      delete field.locationSetCrossReference;
    }
  }

  // preset `icon`, field `icons` and category `icon` values may use "{presets/<id>}" for another preset's icon id
  dereferenceIcons(presets, fields, categories);
}

/**
 * Copies translated strings to the presets that reference these strings.
 */
export function dereferencedTranslatableContent(tstrings: TStrings, references: References, strict: boolean) {
  for (const presetID in references.presets) {
    if (!tstrings.presets) continue;
    const p = references.presets[presetID];
    // presets can reference the name + terms + aliases from other presets
    if (p.nameTermsAliases) {
      const referencedPreset =
        tstrings.presets[p.nameTermsAliases.slice(1, -1)];

      if (referencedPreset) {
        if (!tstrings.presets[presetID]) tstrings.presets[presetID] = {};
        tstrings.presets[presetID].name = referencedPreset.name;
        tstrings.presets[presetID].aliases = referencedPreset.aliases;
        tstrings.presets[presetID].terms = referencedPreset.terms;
      } else if (strict) {
        throw new Error(
          `Preset “${presetID}” references “${p.nameTermsAliases}” in the name, but there is no such preset.`,
        );
      }
    }

    // presets can reference the relation schema from other presets
    // (including relation.role_labels which is translatable content)
    if (p.relation) {
      const referencedPreset = tstrings.presets[p.relation.slice(1, -1)];

      if (referencedPreset) {
        if (!tstrings.presets[presetID]) tstrings.presets[presetID] = {};
        tstrings.presets[presetID].relation = referencedPreset.relation;
      } else if (strict) {
        throw new Error(
          `Preset “${presetID}” references “${p.relation}” in relationCrossReference, but there is no such preset.`,
        );
      }
    }

    // presets' relation role_labels can reference the role_labels from other presets
    if (p.roleLabels) {
      for (const role in p.roleLabels) {
        const match = p.roleLabels[role].slice(1, -1).split('.role_labels.');
        if (match.length !== 2 || !match[0]) {
          throw new Error(
            `Preset “${presetID}” contains “${p.roleLabels[role]}” in relation.role_labels.${role}, but that syntax is not a valid reference.`,
          );
        }
        const [otherPresetID, otherRole] = match;

        const label = tstrings.presets[otherPresetID]?.relation?.role_labels?.[otherRole];
        if (label) {
          tstrings.presets[presetID] ||= {};
          tstrings.presets[presetID].relation ||= { role_labels: {} };
          tstrings.presets[presetID].relation.role_labels[role] = label;
        } else if (strict) {
          throw new Error(
            `Preset “${presetID}” references “${p.roleLabels[role]}” in relation.role_labels.${role}, but preset “${otherPresetID}” does not exist or does not have such a role.`,
          );
        }
      }
    }
  }

  for (const fieldID in references.fields) {
    if (!tstrings.fields) continue;
    const f = references.fields[fieldID];
    // fields can reference the label + terms from other fields
    if (f.labelAndTerms) {
      const referencedField = tstrings.fields[f.labelAndTerms.slice(1, -1)];

      if (referencedField) {
        if (!tstrings.fields[fieldID]) tstrings.fields[fieldID] = {};
        tstrings.fields[fieldID].label = referencedField.label;
        tstrings.fields[fieldID].terms = referencedField.terms;
      } else if (strict) {
        throw new Error(
          `Field “${fieldID}” references “${f.labelAndTerms}” in the label, but there is no such field.`,
        );
      }
    }

    // fields can reference the placeholder from other fields
    if (f.placeholder) {
      const referencedField = tstrings.fields[f.placeholder.slice(1, -1)];

      if (referencedField) {
        if (!tstrings.fields[fieldID]) tstrings.fields[fieldID] = {};
        tstrings.fields[fieldID].placeholder = referencedField.placeholder;
      } else if (strict) {
        throw new Error(
          `Field “${fieldID}” references “${f.placeholder}” in the placeholder, but there is no such field.`,
        );
      }
    }

    // fields can reference the entire strings.options object from other fields
    if (f.stringsCrossReference) {
      const referencedField =
        tstrings.fields[f.stringsCrossReference.slice(1, -1)];

      if (referencedField) {
        if (!tstrings.fields[fieldID]) tstrings.fields[fieldID] = {};
        for (const prop in referencedField) {
          if (typeof referencedField[prop] === 'object') {
            tstrings.fields[fieldID][prop] = referencedField[prop];
          }
        }
      } else if (strict) {
        throw new Error(
          `Field “${fieldID}” references “${f.stringsCrossReference}” in stringsCrossReference, but there is no such field.`,
        );
      }
    }

    // specific field options can reference the label from other fields *and from other presets*
    if (f.options) {
      for (const prop in f.options) {
        for (const key in f.options[prop]) {
          const reference = f.options[prop][key];
          const referenceCode = (typeof reference === 'object' ? reference.title : reference);
          const [type, ...foreignId] = referenceCode
            .slice(1, -1)
            .split('/');
          const referenced =
            type === 'presets'
              ? tstrings.presets?.[foreignId.join('/')]?.name
              : type === 'fields'
                ? tstrings.fields?.[foreignId.join('/')]?.label
                : undefined;

          if (referenced) {
            if (!tstrings.fields[fieldID]) tstrings.fields[fieldID] = {};
            tstrings.fields[fieldID][prop] ||= {};
            const existing = tstrings.fields[fieldID][prop][key];
            if (typeof reference === 'object' && typeof existing !== 'string') {
              tstrings.fields[fieldID][prop][key] = {
                title: referenced,
                ...existing,
              };
            } else {
              tstrings.fields[fieldID][prop][key] = referenced;
            }
          } else if (strict) {
            const subkey = typeof reference === 'object' ? 'title.' : '';
            throw new Error(
              `Field “${fieldID}” references “${foreignId.join('/')}” in options.${prop}.${key}.${subkey} But there is no such ${type}.`,
            );
          }
        }
      }
    }
  }
}
