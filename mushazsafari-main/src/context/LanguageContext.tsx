"use client";

import React, { createContext, useCallback, useContext, useMemo } from "react";
import { useRouter } from "next/navigation";
import { STRINGS } from "@/lib/i18n";
import { isRtl, localeHref, stripLocale, type SiteLanguage } from "@/lib/locales";

export type { SiteLanguage };

type LanguageContextValue = {
  lang: SiteLanguage;
  setLang: (lang: SiteLanguage) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  /** An internal href rewritten for the locale this page is being read in. */
  href: (href: string) => string;
  rtl: boolean;
  /**
   * Scale factor for anything that moves along the reading axis. CSS and
   * Tailwind flip their logical properties on `dir`, but a numeric `x` in a
   * motion prop is a raw pixel offset, so it has to be multiplied here.
   */
  dx: 1 | -1;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function SiteLanguageProvider({
  children,
  initialLang,
}: {
  children: React.ReactNode;
  initialLang: SiteLanguage;
}) {
  const router = useRouter();
  const lang = initialLang;

  // The URL carries the language now, so switching is a navigation: that is what
  // makes a French page indexable and a shared link reproduce the language it
  // was copied in. The address is read off window instead of useSearchParams,
  // because that hook opts every statically rendered page out of prerendering.
  const setLang = useCallback(
    (next: SiteLanguage) => {
      if (next === lang) return;
      const { pathname, search } = window.location;
      router.push(localeHref(next, `${stripLocale(pathname)}${search}`));
    },
    [lang, router],
  );

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      let value = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
      if (vars) {
        for (const [name, replacement] of Object.entries(vars)) {
          value = value.replaceAll(`{${name}}`, String(replacement));
        }
      }
      return value;
    },
    [lang],
  );

  const href = useCallback((value: string) => localeHref(lang, value), [lang]);

  const rtl = isRtl(lang);
  const value = useMemo(
    () => ({ lang, setLang, t, href, rtl, dx: (rtl ? -1 : 1) as 1 | -1 }),
    [lang, setLang, t, href, rtl],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within SiteLanguageProvider");
  return ctx;
}
