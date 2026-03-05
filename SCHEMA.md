# Schema

## Usage

### Presets

A [preset](https://wiki.openstreetmap.org/wiki/Preset) represents a specific type of
[map feature](https://wiki.openstreetmap.org/wiki/Map_features). For example, presets
can exist for parks, restaurants, drinking water fountains, buildings, railway tracks,
and many more feature types.

#### Preset Files

iD editor presets are defined in [JSON](http://en.wikipedia.org/wiki/JSON)
files located under the [`data/presets`](data/presets) folder. They're organized in a
directory hierarchy based on OSM key/value pairs. For example, the preset that matches
the tag `leisure=park` is in the file `data/presets/leisure/park.json`.

#### Preset Schema

A basic preset is of the form:

```javascript
{
    // Display name for this feature type in the `sourceLocale` language.
    "name": "Produce Stand",
    // Aliases are synonyms of the preset's name - this is for alternative
    // names a preset might also be known as
    "aliases": [
        "Farm Shop",
        "Farm Stand"
    ],
    // Terms are additional search terms for the preset - these are added to
    // fuel the search functionality. searching for 'vegetables' will bring
    // up this 'farm shop' preset
    "terms": [
        "fresh food",
        "fruits",
        "greengrocer",
        "orchard",
        "organics",
        "vegetables"
    ],
    // Tags that are added to the feature when selecting the preset,
    // and also used to match the preset against existing features.
    // You can use the value "*" to match any value.
    "tags": {
        "shop": "farm"
    },
    // The geometry types for which this preset is valid.
    // Options are point, vertex, area, line, and relation.
    "geometry": [
        "point", "area"
    ],
    // The icon which represents this feature.
    "icon": "maki-shop",
    // The names of fields that will appear by default in the editor sidebar.
    // See the fields documentation for details of what's valid here.
    "fields": [
        "{shop}",
        "organic"
    ],
    // The names of fields that the user can add manually. These will also
    // appear if the corresponding tags are present.
    "moreFields": [
        "produce"
    ]
}
```
The complete JSON schema for presets can be found in [`schemas/preset.json`](schemas/preset.json)


#### Preset Properties

##### `name`

The primary name of the feature type.

Upon merging into the `main` branch, this is sent to Transifex for translating to other localizations. Changing the name of an existing preset will require it to be re-translated to all localizations.

A preset can optionally reuse translated strings from another preset, by specifying the other preset's ID in the `name`. For example, `"name": "{presetId}"` or `"name": "{folder/presetId}"` would reuse the `name`, `terms` and `aliases` from that other preset. This is for example useful for regional presets which should get the same labels as the preset they are based on. The `presetId` is the same as the filename but ignoring the underscore convention for unsearchable presets. So for a preset at `folder/_name` the reference would be `{folder/name}`.

This property is required. There is no default.

##### `aliases`

A list of synonyms for the preset's `name`. These are alternative terms a preset might _also be known as_. For example, _Port_ could be added as an alias to the _Harbor_ preset. Terms which describe a specific sub-type of a preset should not be added as an alias (e.g. _Barber Shop_ should not be added as an alias to the _Hairdresser_ preset).

##### `terms`

A list of additional search terms or keywords for the preset. These might be names which describe a subset of the preset's features, or simply related terms a user might enter when searching for the preset.

Note that editors should also list a preset when a user searches by the preset's tags (`tags` or `addTags`) directly. For example, searching by `natural=tree` or `amenity=school` or "water_tank", maybe also "water tank" likely also should give relevant results. These tag key/value pairs should not be expected to be manually listed in terms (or translated into other languages) unless they are also actually relevant terms on their own.

##### `geometry`

An array of possible geometry types that a feature must have in order to match this preset.

* `point`: an OSM node that is not a member of any way
* `vertex`: an OSM node that is a member of one or more ways
* `line`: an OSM way that is not an area
* `area`: a) an OSM way that is closed/circular and tagged with a tag indicating it to be an area, or b) a multipolygon relation
* `relation`: an OSM relation, other than a `type=multipolygon`

Closed ways can be treated as both `line` or `area` geometry. If a preset allows both, iD will add an additional `area=yes` tag when choosing the preset for an area feature.

The geometry types should be listed in order of preference. For example, the preset for `leisure=swimming_pool` lists `area` before `point`.

This property is required. There is no default.

##### `tags`

An object with the `"key": "value"` tags a feature must have to match this preset. A `"*"` wildcard value can be set to have this preset match any value for that key. When an object is created using a preset with a `"*"` wildcard, then the respective value will be set to `"yes"`.

iD will pick the best match based on `matchScore`, the number of tags, and the use of wildcard values. A feature will be matched to one preset even if its tags and geometry fit more than one.

This property is required. There is no default.

##### `addTags`

The tags that are added to the feature when selecting this preset. Defaults to `tags`. If needed, this property will typically be a superset of `tags`.

iD's validator will recommend that users add missing tags from `addTags` to matching features. For example, the Bridge preset has these properties:

```
    "tags": {
        "man_made": "bridge"
    },
    "addTags": {
        "man_made": "bridge",
        "layer": "1"
    },
```

When adding a feature with this preset, it will be given the tags `man_made=bridge` and `layer=1`. The user could then change `layer` to `3`, for instance, and the feature would still match the preset because it still has `man_made=bridge`. If the user removes the `layer` tag altogether, iD will recommend adding it back with a value of `1`.

##### `removeTags`

`removeTags` is a special feature that needs explicit setting in edge cases when [automatic tag removal on preset switching](https://github.com/openstreetmap/id-tagging-schema/issues/2494) is not enough.

Specified tags are removed from the feature when deselecting this preset. Defaults to `addTags` or if this is also not defined, to `tags`.

For example [`landuse=vineyard`](https://github.com/openstreetmap/id-tagging-schema/blob/7c94ba9d1568f089234af39d5a1a5d8503e8ae39/data/presets/landuse/vineyard.json#L18-L22) removes also `crop=grape` - which is not included in its preset.

Editors may additionally remove other tags such as tags of the old preset's fields.

##### `fields`/`moreFields`

Both these properties are arrays of field paths (e.g. `description` or `generator/type`).
`fields` are shown by default and `moreFields` are shown if manually added by the
user or if a matching tag is present. Note that some fields have a [`prerequisiteTag`](#prerequisitetag)
property that limits when they will be shown.

A preset can reference the fields of another by using that preset's identifier contained in
brackets, like `{preset}`. For example, `{shop}` in `presets/shop/books.json` references and extends the fields
of `presets/shop.json`. When subfolders are used, the format is `{shop/books}` to reference the properties of the `shop/books.json`.

```javascript
"fields": [
    "{shop}",
    "internet_access"
],
"moreFields": [
    "{shop}",
    "internet_access/fee",
    "internet_access/ssid"
],
"tags": {
    "shop": "books"
}
```

Fields for keys that define the preset via `tags` will be inherited only when it is useful (fields allowing multiple values such as `multiCombo` and checkboxes, see `shouldInherit` function).
E.g. in the case above `shop` field is not inherited despite being one of `fields` in `{shop}` preset.
This can be overwritten by adding the field explicitly like `"fields": [ "shop", "{shop}" ],`

See [here](#Fields) for documentation how fields are defined.

##### `icon`

An icon representing a preset, e.g. `"icon": "temaki-power_tower"` ([Example](https://github.com/openstreetmap/id-tagging-schema/blob/main/data/presets/power/tower.json)). More information about available icon sets and usage of icons can be found on the [icons subpage](ICONS.md).

You may set `"icon": "{presets/<preset-id>}"`, e.g. `{presets/shop/books}`. The reference must point to a preset, rather than a field. Chains are allowed and are resolved during the build. The same syntax works for the `icon` of a [category](#categories).

For icons on each combo or radio option, see [`icons`](#icons).

##### `imageURL`

The URL of a remote image file. This does not fully replace `icon`—both may be shown in the UI.

For example, `imageURL` is used to specify the logos of brand presets from the [name-suggestion-index](https://github.com/osmlab/name-suggestion-index).

Bitmap images should be at least 100×100 px² to look good on high-resolution screens.

##### `searchable`

Deprecated or generic presets can include the property `"searchable": false`.
This means that they should be recognized when editing existing data,
but not be available as an option when adding new features.

By convention, unsearchable presets have filenames that begin with an underscore
(e.g. `data/presets/landuse/_churchyard.json`). However, when using the preset name as reference,
the underscore is omitted (e.g. `{landuse/churchyard}`).

##### `matchScore`

A number that ranks this preset against others that match the feature.

For example, a feature with `amenity=cafe` and `building=commercial` will match the Cafe preset instead of the Commercial Building preset because Commercial Building has a lower `matchScore`.

The default is `1.0`.

##### `locationSet`

An object with the identifiers of regions where this preset should or shouldn't be shown. By default, presets are available everywhere.

See the [location-conflation](https://github.com/ideditor/location-conflation) package for details. Note that `"include": ["Planet"]` should be omitted.

```js
"locationSet": {
    "include": ["US"],
    "exclude": ["PR", "VI"]
}
```

Alternatively, `locationSetCrossReference` can be use to reference the `locationSet` property from another field or preset:
```json
"locationSetCrossReference": "{presets/man_made/crane}"
```

##### `related`

Optional data to describe how different presets are related to each other. Can be used to improve tagging suggestions.

###### `related.expectedVertices`

A list of preset IDs that are expected to be used as a vertex of this preset, when this preset is used on a line or area.

For example [`power=line`](data/presets/power/line.json) may have

```json
    "related": {
        "expectedVertices": [
            "power/tower",
            "power/portal",
            "power/pole",
            "power/transformer",
            "power/generator/source/wind",
            "power/generator/source/hydro",
            "power/generator/method/photovoltaic",
            "power/generator/source/nuclear",
            "power/generator",
            "power/switch"
        ]
    }
```

List is ordered, entries expected to be used more often by mappers listed first. 
Editor software may use this list to show more relevant presets when selecting preset for `power=line` vertex.

And following syntax may be used to reference values from other preset.

```json
    "related": {
        "expectedVertices": [
            "{building/house}",
            "emergency/emergency_ward_entrance"
        ]
    }
```

This theoretical case would list first entries from `expectedVertices` in `building/house` preset (note `{}` wrapping) followed by an additional `"emergency/emergency_ward_entrance"` vertex preset.

Different editors may use this more relevant vertex list in various ways. For example, editors may show any entry from this list first. Taking into account position of entries on this list and recent usage.

And only later show other presets. If user recently placed 10 `natural/tree/needleleaved/deciduous` objects and 20 `power/generator/source/wind` and selected vertex of `power=line` then maybe

* `power/generator/source/wind` can be shown first, boosted to the first position by recent usage
* then other entries from `expectedVertices` list
* then `natural/tree/needleleaved/deciduous`
* then other vertex presets

If `power/generator/source/wind` had only two recent uses then probably `power/tower` should stay as the first option.

Note that as world is complex this is not exhaustive. For example `tourism/artwork/statue` may be not listed as expected vertex of `waterway/river` as it is not an expected situation. But it does not make [this statue](https://www.openstreetmap.org/node/1374406687/history/11) invalidly mapped.

In some cases single vertex may be member of multiple ways. In such case expected strategy would be to group listed options by how many parent ways list them as valid vertices.

For example if `highway/track` and `waterway/stream` intersect and both list `ford` preset as a valid vertex, then it should be listed before ones appearing on only one of parent ways.

Note: this feature is experimental. Feedback is welcome.

Note: using it for QA would need to be extremely careful. As these lists are being built they will miss for now many valid cases. In addition, there are many unexpected valid cases where QA warning may induce bad edits. This listing is more expected to be useful to show more relevant features when editing and block some changes, rather than encourage removing unexpected cases.

Note: comments welcome on [possible additional properties to mark those listings as more restrictive](https://github.com/openstreetmap/id-tagging-schema/pull/2454#issuecomment-5190205124).

##### `replacement`

The ID of a preset that is preferable to this one. iD's validator will flag features matching this preset and recommend that the user upgrade the tags.

When possible, use [`deprecated.json`](#deprecations) instead to specify upgrade paths for old tags. This property is meant for special cases, such as upgrades with geometry requirements.

##### `reference`

A key and optionally a value to link to the wiki documentation for this preset. Only necessary if the preset consists of several tags.

For example,
```javascript
"reference": {
    "key": "tower:type",
    "value": "communication"
}
```

##### `relation`

For relations, this optional object describes which roles are allowed, which tags are required for each role, and other constraints related to relation roles.

* `relation.reference` – a string. This is the “permanent relation type ID”, it must match the value of [permanent relation type ID<sup><code>P41</code></sup>](https://osm.wiki/Property:P41) in the OSM wiki’s wikibase system.
* `relation.allowDuplicateMembers` – a boolean. Set to `true` if the same OSM feature is allowed to appear multiple times in the relation's members.
* `relation.role_labels` – translatable labels for each relation role.
* `relation.members` – an array of objects, which lists every relation role that is permitted as a member (see below).

A full example looks like this:

```jsonc
// type/restriction/no_u_turn.json
{
  "relation": {
    "reference": "restriction", // the value of https://osm.wiki/Property:P41 from the matching
    // item, in this case https://wiki.openstreetmap.org/wiki/Item:Q16054. Note that multiple
    // relation entries may have the same `reference` value.
    "allowDuplicateMembers": true,

    // The label of each role, in the default language. An empty string is allowed.
    "role_labels": {
      "from": "From",
      "via": "Via",
      // you can also reference the labels from other presets:
      "to": "{type/restriction.role_labels.to}",
    },
    "members": [
      {
        "role": "from", // The relation role. An empty string is allowed.
        "geometry": ["line"], // If not specified, any geometry is allowed.
        "matchTags": [
          // Describes which tags the member must have, if it has this role.
          // `*` can be used as a tag value.
          // If the object has multiple tags, then all tags must match (logical AND).
          // If multiple array items are specified, only 1 needs to match (logical OR).
          // If this property is not specified, then any tags are allowed.
          { "highway": "*" }
        ],
        "min": 1, // The minimum number of times that this role must appear in the relation.
        "max": 1 // The maximum number of times that this role may appear in the relation.
      },
      {
        "role": "via",
        "geometry": ["vertex", "line"],
        "min": 1
      },
      {
        "role": "to",
        "geometry": ["line"],
        "matchTags": [{ "highway": "*" }],
        "min": 1,
        "max": 1
      }
    ]
  }
}
```

##### `relationCrossReference`

To avoid repeating the [`relation` object](#relation) in several presets, you can use `relationCrossReference` to reference another preset.

For example:
```js
  "relationCrossReference": "{type/route}"
```

### Fields

Fields are reusable form elements that can be associated with presets.

#### Field Files

Fields are defined in JSON files located under [`data/fields`](data/fields).

The field files are typically named according to their associated OSM key.
For example, the field for the tag `sport=*` is stored in the file
`data/fields/sport.json`. When a field has multiple versions that
depend on which preset is active, we add a suffix to the filename:
(`sport.json`, `sport_ice.json`, `sport_racing_motor.json`).

Some keys in OSM are namespaced using colons (':'). Namespaced fields
are nested in folders according to their tag.
For example, the field for the tag `piste:difficulty=*` is stored in the file
`data/fields/piste/difficulty.json`.


#### Field Schema

```js
{
    "key": "operator",
    "type": "text",
    "label": "Operator"
}
```
The complete JSON schema for fields can be found in [`schemas/field.json`](schemas/field.json)

#### Field Properties

##### `label`

A short description or caption of the field.

A field can optionally reference the label of another by using that field's identifier contained in brackets, like `{field}`. In which case the field's _terms_ are also automatically sourced from that other field. This is for example useful when there are multiple variants of fields for the same tag, which should all have the same labels.

##### `terms`

Fields also can list search terms. See for example:

```js
{
    "key": "lit",
    "type": "check",
    "label": "Lit",
    "terms": [
        "lamp",
        "lighting"
    ]
}
```

##### `type`

A string specifying the UI and behavior of the field. Must be one of the following values.

###### Text fields

* `text` - Basic single line text field
* `number` & `integer` - Text field with up/down buttons for entering numbers (e.g. `width=*`)
* `localized` - Text field with localization abilities (e.g. `name=*`, `name:es=*`, etc.)
* `tel` - Text field for entering phone numbers (localized for editing location)
* `email` - Text field for entering email addresses
* `url` - Text field for entering URLs
* `identifier` - Text field for foreign IDs (e.g. `gnis:feature_id`)
* `colour` - Text field for entering colours
* `schedule` - Field for entering a [recurring schedule](https://wiki.openstreetmap.org/wiki/Key:opening_hours/specification) (e.g., `opening_hours=*`, `service_times=*`)
* `textarea` - Multi-line text area (e.g. `description=*`)
* `date` - Text field for entering dates in ISO 8601 format.

###### Combo/Dropdown fields

* `combo` - Dropdown field for picking one option out of many (e.g. `surface=*`)
* `typeCombo` - Dropdown field picking a specific type from a generic category key<br/>
(e.g. `waterway=*`.  If unset, tag will be `waterway=yes`, but dropdown contains options like `stream`, `ditch`, `river`)
* `multiCombo` - Dropdown field for adding `yes` value to multiple keys with the same prefix (a common multikey) and suffixes selected among specified options<br/>
(e.g. `recycling:*` as prefix and `glass`, `paper` as suffixes  -> `recycling:glass=yes`, `recycling:paper=yes`)
* `manyCombo` - Dropdown field for adding `yes` values to many different keys from a specified list<br/>
(e.g. `bus`, `tram`, `train` -> `bus=yes`, `tram=yes`, etc.)
* `networkCombo` - Dropdown field that helps users pick a route `network` tag (localized for editing location)
* `semiCombo` - Dropdown field for adding multiple values to a semicolon-delimited list<br/>
(e.g. `sport=*` -> `soccer;lacrosse;athletics;field_hockey`)
* `directionalCombo` - Block of dropdowns for adding directional (e.g. `*:left`/`*:right` or `*:forward`/`*:backward`) tags on a linear way. This field was named `cycleway` before [`v6.0.0`](CHANGELOG.md#600). This field type requires that both the `keys` and `key` properties are specified (`key` for the _common_ (e.g. `:both`) subtag of this field and `keys` for the _directional_ (e.g. `:left`/`:right`) subtags).


###### Checkboxes

* `check` - 3-state checkbox: `yes`, `no`, _unknown_ (no tag)
* `defaultCheck` - 2-state checkbox where checked produces `yes` and unchecked represents the _default_ state where the tag is not present.
* `onewayCheck` - 3-state checkbox for `oneway` fields, with extra button for direction switching - editors may also implement special support for [`-1`](https://wiki.openstreetmap.org/wiki/Tag:oneway%3D-1), [`alternating`](https://osm.wiki/Tag:oneway=alternating), and [`reversible`](https://wiki.openstreetmap.org/wiki/Tag:oneway%3Dreversible) values.

###### Radio Buttons

* `radio` - Multiple choice radio button field
* `structureRadio` - Multiple choice structure radio button field, with extra input for bridge/tunnel level

###### Special

* `access` - Block of dropdowns for defining the `access=*` tags on a highway
* `address` - Block of text and dropdown fields for entering address information (localized for editing location)
* `roadspeed` - Numeric text field for speed and dropdown for "mph" / "km/h", defaulting to the speed unit used for roads in the feature's region
* `roadheight` - Numeric text field for height and dropdowns for "m" / "ft" and "in", defaulting to the height unit used for roads in the feature's region
* `restrictions` - Graphical field for editing turn restrictions
* `wikidata` - Search field for selecting a Wikidata entity
* `wikipedia` - Block of fields for selecting a wiki language and Wikipedia page

##### `usage`

A string specifying how iD uses the field. Must be one of the following values.

* `preset` - The field is listed in one or more preset files (default and most common value)
* `changeset` - The field is only used for changeset tags when uploading, e.g. `comment`
* `group` - The field is only used within another field such as `structure`, e.g. `cutting`
* `manual` - The field is only added by iD programmatically as needed, e.g. `restrictions`

##### `key`/`keys`

The `key` property names the OSM tag key that the field will edit. Some fields, like the `address` field, operate on more than one tag: These expect an array of keys in the `keys` property. The following table lists which field types accept which properties:

field type | `key` | `keys` | description | example
---------- | ----- | ------ | ----------- | -------
`text`, `number`, `integer`, `email`, `url`, `tel` | :heavy_check_mark: | optional | Optionally, these fields can match multiple tag `keys` of an OSM object: which is useful to support OSM tags which have more than one established tag key like `phone` and `contact:phone`.[^1] | `"key": "phone", "keys": ["phone", "contact:phone"]`
`address` | :heavy_check_mark: | :heavy_check_mark: | `keys` must contain all possible subtags to be used in the address field and `key` must contain the tag key prefix (e.g. `addr`). | `"key": "addr", "keys": ["addr:city", "addr:street", …]`
`wikipedia`, `wikidata` | :heavy_check_mark: | :heavy_check_mark: | As the values of these two fields should be updated in sync by the editor, the `keys` should always contain both the respective wikipedia and wikidata keys. | `"key": "flag:wikidata", "keys": ["flag:wikidata", "flag:wikipedia"]`
`directionalCombo` | :heavy_check_mark: | :heavy_check_mark: | For directional fields, the `key` is the tag to use when the OSM feature has the same attributes in both directions, while the `keys` are the two tags for the individual directions. iD considers `key` with and without the `:both` suffix (for example, `cycleway` and `cycleway:both`). | `"key": "cycleway", "keys": ["cycleway:right", "cycleway:left"]`
`access` | :x: | :heavy_check_mark: | `keys` lists all access tags to consider in the field. | `"keys": ["access", "foot", "bicycle",  …]`
`localized` | :heavy_check_mark: | :x: | `key` specifies the main tag, which will also be used as the tag key prefix for localized versions of the tag (i.e. the `name` field will also display contents of the tags `name:*`). | `"key": "name"`
`multiCombo` | :heavy_check_mark: | :x: | This field allows toggling multiple `yes/no` subtags which share a common tag prefix specified in the field's `key`. | `"key": "recycling:"`
`manyCombo` | :x: | :heavy_check_mark: | Similar to the `multiCombo` field, but here the `keys` property contains the full list of OSM tag keys which the options of the field should correspond to. | `"keys": ["hiking", "bicycle", …]`
`structureRadio` | :x: | :heavy_check_mark: | Like the `radio` field, but operates on multiple tags: Selecting an option will remove the tag for the previously active option. | `"keys": ["bridge", "tunnel", …]`
`restrictions` | :x: | :x: | A special field which does not operate on tags, therefore does not need `key` or `keys`. |
all other fields | :heavy_check_mark: | :x: | A regular field which only operates on a single tag. | `"key": "oneway"`

[^1]: The intended behaviour of a field with alternative `keys` is the following: If an OSM feature does not yet have a tag of the given `keys`, the supplied `key` will be used; if a feature has a single tag which matches a key from the `keys`, it should be used by the field; if a feature has multiple tags matching a key from the `keys` alternatives, the field should update them simultaneously and display a _multiple/conflicting values_ message if necessary.

##### `universal`

If a field definition contains the property `"universal": true`, this field will
appear in the "Add Field" list for all presets

##### `geometry`

If specified, only show the field for this kind of geometry. May
contain one or more of `point`, `vertex`, `line`, `area`, `relation`.

##### `default`

The default value for the field. For example, the `building_area.json` field
will automatically add the tag `building=yes` to certain presets that are
associated with building features (but only if drawn as a closed area).

```js
{
    "key": "building",
    "type": "combo",
    "default": "yes",
    "geometry": [
        "area"
    ],
    "label": "Building"
}
```

##### `placeholder`

The text which should be shown in a field's input box when no value has been entered yet. This text is shown as a grayed-out text and can be used to give the user some examples of what to enter in the respective field.

A field can optionally reference the placeholder text of another by using that field's identifier contained in brackets, like `{field}`. This is for example useful when there are multiple variants of fields for the same tag, which should all have the same labels.

##### `options`

Combo field types can provide dropdown values in an `options` array.
The user can pick from any of the options, or type their own value.

```js
{
    "key": "diaper",
    "type": "combo",
    "label": "Diaper Changing Available",
    "options": ["yes", "no", "room", "1", "2", "3", "4", "5"]
}
```

##### `strings`

The `strings` object contains values that the field wants to be translated on Transifex.

[Combo](#combodropdown-fields) and [radio](#radio-buttons) fields can accept custom translations for `options` values via the `strings` property.
These values populate the `options` property if it isn't otherwise specified.
If `autoSuggestions` is `true` (as per default), then raw and labeled values might be mixed
in the dropdown suggestions.

The options can either be a string or `{"title": "…", "description": "…"}` object where the description is shown on mouse over
in iD to give additional context on a value ([Example](https://github.com/openstreetmap/id-tagging-schema/blob/main/data/fields/parking.json)).

```js
{
    "key": "smoothness",
    "type": "combo",
    "label": "Smoothness",
    "placeholder": "Thin Rollers, Wheels, Off-Road...",
    "strings": {
        "options": {
            "excellent": "Thin Rollers: rollerblade, skateboard",
            "good": "Thin Wheels: racing bike",
            "intermediate": "Wheels: city bike, wheelchair, scooter",
            "bad": "Robust Wheels: trekking bike, car, rickshaw",
            "very_bad": "High Clearance: light duty off-road vehicle",
            "horrible": "Off-Road: heavy duty off-road vehicle",
            "very_horrible": "Specialized off-road: tractor, ATV",
            "impassable": "Impassable / No wheeled vehicle"
        }
    }
}
```

```js
//…
    "strings": {
        "options": {
            "excellent": {
                "title": "Thin Rollers: rollerblade, skateboard",
                "description": "As-new asphalt or concrete, smooth paving stones with seamless connections, etc."
            },
            //…
        }
    }
//–
```

[Checkbox fields](#checkboxes) use the options keys to specify the values of the OSM tag corresponding
to the different states of the checkbox input element, in the following order:
1. fields of type `check`: _unset state_ (must use the option `undefined`), _checked state_,
_unchecked state_ ([example](https://github.com/openstreetmap/id-tagging-schema/blob/2375a6b/data/fields/parcel_pickup.json))
2. fields of type `defaultCheck`: _unchecked state_ (must use the option `undefined`), _checked state_ ([example](https://github.com/openstreetmap/id-tagging-schema/blob/2375a6b/data/fields/crossing_raised.json))

The value of each option can be a reference to another field or preset's identifier. For example:
```jsonc
  "strings": {
    "options": {
      "portal_crane": "{presets/man_made/crane/portal_crane}",

      // if using title + description, the title can also be a reference:
      "gantry_crane": {
        "title": "{presets/man_made/crane/gantry_crane}",
        "description": "A crane that sits atop a movable gantry"
      }
    }
  }
```

Some [special](#special) fields define additional strings besides `options`:
* `access` fields define `types` for the different traffic modes
* `directionalCombo` fields define `types` for the respective directions subtags
* `address` fields define `placeholders` and `labels` for the individual address sub-fields

##### `stringsCrossReference`

An optional property to reference to the strings of another field, indicated by using that field's identifier contained in brackets, like `{field}`. This is for example useful when there are multiple variants of fields for the same tag, which should all use the same strings. For example:

```json
  "stringsCrossReference": "{sport}",
  "options": [
      "ice_skating",
      "ice_hockey",
      "curling"
  ]
```

This would inherit all translations from the `sport` field but keep only the defined options.

If you omit [`options`](#options), then it will include every option from the referenced field. For example:
```json
  "stringsCrossReference": "{sport}",
```

##### `autoSuggestions`

For combo fields, the most common tag values will be fetched from Taginfo and shown
in the dropdown list if `autoSuggestions` is `true`. The default is `true`.

##### `customValues`

For combo fields, the user can type a custom value in addition to choosing any shown
in the dropdown list if `customValues` is `true`. The default is `true`.

##### `snake_case`

For combo fields, spaces are replaced with underscores in the tag value if `snake_case` is `true`. The default is `true`.

##### `caseSensitive`

For combo fields, case-sensitive field values are allowed if `caseSensitive` is `true`. The default is `false`.

##### `allowDuplicates`

For semiCombo fields, duplicate values are allowed if `allowDuplicates` is `true`. The default is `false`.

##### `minValue`

For `number` & `integer` fields, the lowest valid value. There is no default.

##### `maxValue`

For `number` & `integer` fields, the greatest valid value. There is no default.

##### `increment`

For `number` & `integer` fields, the amount the stepper control increases or decreases the value. The default is `1`.

##### `prerequisiteTag`

An object defining the tags the feature needs before this field will be displayed. It may have this property:

- `key`: The key that must be present on the feature.

And may optionally be combined with one of these properties, but not both:

- `values`: The value(s) that the key must have. For backwards compatibility, `value` can also be used.
- `valuesNot`: The value(s) that the key must not have. For backwards compatibility, `valueNot` can also be used.

Alternatively, the object may contain a single property:

- `keyNot`: The key that must not be present.

If a feature already has a value for this field's `key`, it will always display and ignore the prerequisites.
If a field with `prerequisiteTag`s is referenced as `moreFields` the "Add field" dropdown will only include it if the prerequisites are met.

Example: This is how we show the Internet Access Fee field only if the feature has an `internet_access` tag not equal to `no`.

```js
"prerequisiteTag": {
    "key": "internet_access",
    "valueNot": "no"
}
```

##### `locationSet`

An object with the identifiers of regions where this field should or shouldn't be shown. By default, fields are available everywhere.

See the [location-conflation](https://github.com/ideditor/location-conflation) package for details.

```js
"locationSet": {
    "include": ["US"],
    "exclude": ["PR", "VI"]
}
```

Alternatively, `locationSetCrossReference` can be used to reference the `locationSet` property from another field or preset:
```json
"locationSetCrossReference": "{fields/crane/type}"
```

##### `urlFormat`

For `identifier` fields, the permalink URL of the external record. It must contain a `{value}` placeholder where the tag value will be inserted. For example:

```js
"urlFormat": "https://geonames.usgs.gov/apex/f?p=gnispq:3:::NO::P3_FID:{value}"
```

##### `pattern`

For `identifier` fields, the regular expression that valid values are expected to match to be linkable.

##### `icons`

On [combo / dropdown](#combodropdown-fields) and [radio](#radio-buttons) fields, the `icons` object maps each option key to an icon id shown beside that value in the editor, e.g. `"billboard": "temaki-billboard"` in the snippet below. More information about available icon sets and usage of icons can be found on the [icons subpage](ICONS.md).

Individual values may also use `"{presets/<preset-id>}"` instead of a literal identifier, with the same syntax as [preset `icon`](#icon).

To copy an entire `icons` map from another field, use [`iconsCrossReference`](#iconscrossreference).

```js
{
    "key": "advertising",
    "type": "typeCombo",
    "label": "Type",
    "icons": {
        "billboard": "temaki-billboard",
        "column": "{presets/advertising/column}",
        …
    }
}
```

##### `iconsCrossReference`

An optional property to reference the `icons` object of another field, indicated by that field's identifier contained in brackets, like `{field}`. The `presets/` prefix is not used; for example `{kerb}` copies the field whose identifier is `kerb`. This is useful when multiple field variants for the same tag should share the same icons.

The whole `icons` map is copied first. If its values contain `{presets/…}` references, each one is then resolved to the icon of that preset, the same as in a field's own [`icons`](#icons).

##### `reference`

A key and optionally a value to link to the wiki documentation for this field. Only necessary in rare cases.

For example,
```javascript
{
    "key": "sample_collection",
    "type": "semiCombo",
    "reference": {
        "key": "healthcare",
        "value": "sample_collection"
    },
    "label": "Samples"
}
```

intentionally directs to [Tag:healthcare=sample_collection](https://wiki.openstreetmap.org/wiki/Tag:healthcare%3Dsample_collection) rather than default [Key:sample_collection](https://wiki.openstreetmap.org/wiki/Key:sample_collection)

##### `measurement`

`measurement` defines the unit of measurements that are supported by this field. 

> [!IMPORTANT]
> This attribute is intended to be used with a future field type `type=measurement`, which does not exist yet. It will be introduced in the next major version, replacing `type=roadheight` and `type=roadspeed`.

For example:

```jsonc
{
  "key": "diameter",
  "type": "measurement",
  "measurement": {
    // The dimension being measured. This constrains the permitted units.
    // The value is the ID defined by CLDR.
    // see https://cdn.jsdelivr.net/npm/cldr-core/supplemental/unitPreferenceData.json
    "dimension": "length",

    // The corresponding 'usage' from CLDR.
    "usage": "default",

    // If the field only allows some units, you can list them here
    // using CLDR's unit names. If not specified, then, all units from
    // this dimension are allowed.
    "units": ["meter", "centimeter", "foot-and-inch"],

    // Some OSM tags have a default unit, which does not need to be explicitly included in the tag value.
    // This field defines how to interpret a value with no unit:
    "impliedUnit": "meter"
  }
}
```

To convert the unit IDs into the values used by OSM, see [§Units](#Units).

Translations for the [`narrow` and `long` form](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat) of each unit are bundled into iD-tagging-schema's locale files.

### Units

Use `units.json` ([Example](https://github.com/openstreetmap/id-tagging-schema/blob/main/data/units.json)) to define the suffixes used in OSM tag values.

For example:

```json
{
  "duration": {
    "minute": ["minutes", "minute", "mins", "min", "m"]
  }
}
```
- The object key (`minute`) is the unit ID as defined by CLDR.
- The object values (such as `mins`) are the values that are accepted in OSM tag values.
  The first array item is the preferred value.
  The other array items are alternative notations, which OSM editors should accept, but not encourage.

### Deprecations

Use `deprecated.json` ([Example](data/deprecated.json), [Schema](schemas/deprecated.json)) to specify tag deprecations.

Usage example: iD Editor will show an information panel that informs users about deprecated tags and an update-tag-action.

**Example: Default Case**

To update a specific tag to a specific new tag

```
  {
    "old": {"foo": "value"},
    "replace": {"bar": "value"}
  },
```

**Example: Change the key, keep the value**

```
  {
    "old": {"foo": "*"},
    "replace": {"bar": "$1"}
  },
```

**Example: Delete a tag**

```
  {
    "old": {"content": "unknown"}
  },
```

### Default listing

[data/preset_defaults.json](data/preset_defaults.json) defines presets and categories to be shown in the default list for each geometry type. This default list is especially useful for populating preset list when the user has not used any presets yet and not searched for one.


### Categories

[data/preset_categories](data/preset_categories) defines categories. Each category has name, icon and an ordered list of presets. Categories can be displayed in search results when the user is looking for a preset, can be entry in default list. As categories group similar presets together could be also potentially used by editors in other contexts.

The category `icon` may reference the icon of a preset with `"{presets/<preset-id>}"`, the same as [preset `icon`](#icon).
