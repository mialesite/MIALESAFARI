/**
 * The locale set the site publishes, and the URL rules that go with it.
 *
 * English keeps the bare paths the site already has indexed (`/about`), so
 * adding locales must not move it. Every other locale lives under `/{locale}/`,
 * which is what makes hreflang alternates and per-language search results
 * possible at all. `localePath` is therefore the only correct way to build an
 * internal href: it is the function that knows en is the odd one out.
 */
export const LOCALES = ["en", "sw", "fr", "zh", "ar", "ja", "ru"] as const;

export type SiteLanguage = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: SiteLanguage = "en";

/** Arabic is the only right-to-left locale; everything else inherits the LTR layout. */
export const RTL_LOCALES: SiteLanguage[] = ["ar"];

export const isRtl = (lang: SiteLanguage) => RTL_LOCALES.includes(lang);

/** Labels a visitor reads in the switcher, each written in its own language. */
export const LOCALE_LABEL: Record<SiteLanguage, string> = {
  en: "English",
  sw: "Kiswahili",
  fr: "Français",
  zh: "中文",
  ar: "العربية",
  ja: "日本語",
  ru: "Русский",
};

/** The compact form for the navbar pill. Han and Cyrillic cannot be abbreviated
 *  to two Latin letters without the row becoming unreadable in that language. */
export const LOCALE_SHORT: Record<SiteLanguage, string> = {
  en: "EN",
  sw: "SW",
  fr: "FR",
  zh: "中",
  ar: "ع",
  ja: "日",
  ru: "RU",
};

/** BCP 47 tags for hreflang, og:locale and <html lang>. */
export const HREFLANG: Record<SiteLanguage, string> = {
  en: "en",
  sw: "sw",
  fr: "fr",
  zh: "zh-Hans",
  ar: "ar",
  ja: "ja",
  ru: "ru",
};

export const OG_LOCALE: Record<SiteLanguage, string> = {
  en: "en_US",
  sw: "sw_TZ",
  fr: "fr_FR",
  zh: "zh_CN",
  ar: "ar_SA",
  ja: "ja_JP",
  ru: "ru_RU",
};

/** Tags `Intl` formats dates in, so a French visitor reads "mars 2026". */
export const FORMAT_LOCALE: Record<SiteLanguage, string> = {
  en: "en-GB",
  sw: "sw-KE",
  fr: "fr-FR",
  zh: "zh-Hans-CN",
  ar: "ar",
  ja: "ja-JP",
  ru: "ru-RU",
};

export const isSiteLanguage = (value?: string | null): value is SiteLanguage =>
  !!value && (LOCALES as readonly string[]).includes(value);

/** `/fr/about` -> `/about`, `/about` -> `/about`. */
export function stripLocale(pathname: string): string {
  const [first, ...rest] = pathname.split("/").filter(Boolean);
  if (isSiteLanguage(first)) return rest.length ? `/${rest.join("/")}` : "/";
  return pathname || "/";
}

/** The locale a pathname asks for; bare paths are English. */
export function localeFromPath(pathname: string): SiteLanguage {
  const first = pathname.split("/").filter(Boolean)[0];
  return isSiteLanguage(first) ? first : DEFAULT_LOCALE;
}

/** `/fr` + `/about` -> `/fr/about`; `en` returns the path untouched. */
export function localePath(lang: SiteLanguage, pathname: string): string {
  const base = stripLocale(pathname);
  if (lang === DEFAULT_LOCALE) return base || "/";
  const tail = base === "/" ? "" : base;
  return `/${lang}${tail}`;
}

/**
 * Take an internal href as it is written in the source (`/about`, `/#migration`,
 * `/tours/x?cat=Migration`) and return the same target inside `lang`.
 *
 * The admin console is deliberately left out. It is operator-facing, it is
 * reached at the bare path the desk already has bookmarked, and middleware
 * resolves it to English whatever locale asks for it.
 */
export function localeHref(lang: SiteLanguage, href: string): string {
  if (!href.startsWith("/")) return href;
  const [beforeHash, hash = ""] = splitAt(href, "#");
  const [pathname, search = ""] = splitAt(beforeHash, "?");
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return href;
  const path = localePath(lang, pathname || "/");
  return `${path}${search ? `?${search}` : ""}${hash ? `#${hash}` : ""}`;
}

/** `?` and `#` splitters that keep the delimiter out of the returned halves. */
function splitAt(value: string, marker: string): [string, string] {
  const i = value.indexOf(marker);
  return i === -1 ? [value, ""] : [value.slice(0, i), value.slice(i + 1)];
}
