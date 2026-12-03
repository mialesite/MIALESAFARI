import { LOCALES, type SiteLanguage } from "@/lib/locales";
import { EN } from "./en";
import { SW, SW_LABELS, SW_EXPERIENCES } from "./sw";
import { FR, FR_LABELS, FR_EXPERIENCES } from "./fr";
import { ZH, ZH_LABELS, ZH_EXPERIENCES } from "./zh";
import { AR, AR_LABELS, AR_EXPERIENCES } from "./ar";
import {
  CATEGORY_VALUES,
  CIRCUIT_VALUES,
  EXPERIENCE_VALUES,
} from "./values";

/**
 * The dictionary the switcher reads. English is the source of truth for key
 * names, and every other locale is typed against it, so a key added to en.ts
 * breaks the build in four files until it is answered.
 */
export const STRINGS: Record<SiteLanguage, Record<string, string>> = {
  en: EN,
  sw: SW,
  fr: FR,
  zh: ZH,
  ar: AR,
};

/**
 * Translate on the server, where there is no context to read. Page metadata and
 * the routes that render before hydration use this; components keep using the
 * `t()` from LanguageContext.
 */
export const tr = (lang: SiteLanguage, key: string): string =>
  STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;

const LABELS: Record<SiteLanguage, Record<string, string>> = {
  en: {},
  sw: SW_LABELS,
  fr: FR_LABELS,
  zh: ZH_LABELS,
  ar: AR_LABELS,
};

const EXPERIENCES: Record<SiteLanguage, Record<string, string>> = {
  en: {},
  sw: SW_EXPERIENCES,
  fr: FR_EXPERIENCES,
  zh: ZH_EXPERIENCES,
  ar: AR_EXPERIENCES,
};

/**
 * Short display values, built from the one list in values.ts. A locale that has
 * not answered a value falls back to the English word rather than to a key,
 * because these strings are also the values stored in Firestore.
 */
const buildLabels = (values: string[]) =>
  Object.fromEntries(
    values.map((value) => [
      value,
      Object.fromEntries(LOCALES.map((lang) => [lang, LABELS[lang][value] ?? value])),
    ]),
  ) as Record<string, Record<SiteLanguage, string>>;

export const CIRCUIT_LABEL = buildLabels(CIRCUIT_VALUES);
export const CATEGORY_LABEL = buildLabels(CATEGORY_VALUES);

export const EXPERIENCE_LABEL = Object.fromEntries(
  Object.entries(EXPERIENCE_VALUES).map(([slug, english]) => [
    slug,
    Object.fromEntries(
      LOCALES.map((lang) => [lang, EXPERIENCES[lang][slug] ?? english]),
    ),
  ]),
) as Record<string, Record<SiteLanguage, string>>;

export const labelFor = (
  map: Record<string, Record<SiteLanguage, string>>,
  lang: SiteLanguage,
  value: string | undefined,
) => (value && map[value]?.[lang]) || value || "";

/** Navbar and menu text, keyed by the exact English so the route data stays untouched. */
export const NAV_LABELS = LABELS;
