import { createRequire } from 'node:module';
import type { ExternalTranslations, Units } from './types.def.ts';

const require = createRequire(import.meta.url);

type UnitsFile = typeof import('cldr-units-full/main/en/units.json');
type Locale = keyof UnitsFile['main'];
type UnitPlusDimension = keyof UnitsFile['main'][Locale]['units']['narrow'];


/**
 * for historic reasons, some languages were misconfigured on transifex,
 * so we need to remap the codes to the 'correct' code.
 */
export const REMATCH_TRANSIFEX_CODES: Record<string, string> = {
  // This part must stay in sync with the identical constant on iD's side:
  // https://github.com/openstreetmap/iD/blob/60b1af096c6635c1d23d37a69a6e8d2f43d45e06/scripts/language_names.ts#L8-L15
  'ar-AA': 'ar',
  'pt-BR': 'pt',
  'pt': 'pt-PT',
  'zh-CN': 'zh',
  'zh-TW': 'zh-Hant',
  'zh-HK': 'zh-Hant-HK',

  // this part differs from iD, these remapping are purely to be consistent
  // with CLDR's
  'pa-PK': 'pa-Arab',
  'be@tarask': 'be-tarask', // https://github.com/openstreetmap/iD/pull/11653
  'tl': 'fil',
};

export function getExternalTranslations(locale: string, units: Units): ExternalTranslations {
  locale = REMATCH_TRANSIFEX_CODES[locale] || locale;

  let language = locale.split('-')[0];
  language = REMATCH_TRANSIFEX_CODES[language] || language;

  let localeData: UnitsFile | undefined;
  let languageData: UnitsFile | undefined;
  try {
    localeData = require(`cldr-units-full/main/${locale}/units.json`);
  } catch {
    // ignore
  }
  try {
    languageData = require(`cldr-units-full/main/${language}/units.json`);
  } catch {
    // ignore
  }

  if (!localeData && !languageData) {
    console.warn(`No CLDR data for ${language}`);
  }

  const output: ExternalTranslations['units']  = {};

  for (const _dimension in units) {
    const dimension = _dimension as keyof Units;
    for (const unit in units[dimension]) {
      for (const type of ['long', 'narrow'] as const) {
        const sources = [
          localeData?.main[locale as Locale],
          languageData?.main[language as Locale],
        ];
        for (const source of sources) {
          const definition = source?.units?.[type]?.[`${dimension}-${unit}` as UnitPlusDimension];

          if (definition && 'displayName' in definition) {
            output[dimension] ||= {};
            output[dimension][unit] ||= {};
            output[dimension][unit][type] ||= definition.displayName;
          }
        }
      }
    }
  }

  return { units: output };
}
