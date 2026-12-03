import type { Metadata } from "next";
import { HREFLANG, LOCALES, OG_LOCALE, localePath, type SiteLanguage } from "./locales";
import { tr } from "./i18n";

export const SITE_URL = "https://mialesafari.com";

type RouteMeta = {
  /** The route as the code writes it: no locale prefix. */
  path: string;
  titleKey: string;
  descKey: string;
  /** Home already carries the brand in its own title, so it skips the template. */
  absolute?: boolean;
  keywords?: string;
};

/**
 * The metadata one route serves in one language.
 *
 * Every locale gets its own canonical and a full set of alternates, which is
 * what lets Google show the French page to a French search rather than the
 * English one with a translated note under it. Keywords stay English in every
 * locale: search engines weight them at close to nothing, and the list is a
 * technical signal rather than copy a visitor reads.
 */
export function routeMetadata(lang: SiteLanguage, meta: RouteMeta): Metadata {
  const title = tr(lang, meta.titleKey);
  const description = tr(lang, meta.descKey);
  const canonical = localePath(lang, meta.path);

  return {
    title: meta.absolute ? { absolute: title } : title,
    description,
    keywords: meta.keywords,
    alternates: { canonical, languages: localeAlternates(lang, meta.path) },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${canonical}`,
      locale: OG_LOCALE[lang],
      siteName: "Miale Safaris",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/**
 * The hreflang set for one route: every locale's own address, plus x-default
 * pointing at English because that is what a visitor with no language
 * preference gets.
 */
export function localeAlternates(lang: SiteLanguage, path: string): Record<string, string> {
  const languages: Record<string, string> = { "x-default": localePath("en", path) };
  for (const locale of LOCALES) {
    languages[HREFLANG[locale]] = localePath(locale, path);
  }
  return languages;
}

/**
 * Metadata alternates for a route whose body is operator content that exists in
 * English only, because it is typed into the admin console: an expedition, a
 * destination fact file. The locale address still renders, since the nav, the
 * section headings and the enquiry form around that body are translated. But it
 * declares the English page as canonical and publishes no hreflang set, so a
 * French search ranks the French page only where there is French prose to find.
 *
 * When those documents grow per-language fields this function is what goes away.
 */
export function untranslatedContentAlternates(path: string): Metadata["alternates"] {
  return { canonical: localePath("en", path) };
}

/** Read the locale out of a route segment's params promise. */
export async function localeFromParams(params: Promise<{ locale?: string }>): Promise<SiteLanguage> {
  const { locale } = await params;
  return locale === "sw" || locale === "fr" || locale === "zh" || locale === "ar" ? locale : "en";
}
