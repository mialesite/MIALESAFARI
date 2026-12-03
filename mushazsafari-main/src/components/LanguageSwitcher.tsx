"use client";

import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { LOCALES, LOCALE_SHORT, LOCALE_LABEL, type SiteLanguage } from "@/lib/locales";

type LanguageSwitcherProps = {
  // "light" sits on the white scrolled bar, "dark" on the transparent hero band and the drawer.
  tone: "light" | "dark";
};

export function LanguageSwitcher({ tone }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className={cn(
        "flex h-8 items-center overflow-hidden rounded-full border transition-colors duration-500",
        tone === "light" ? "border-muted" : "border-white/20"
      )}
    >
      {LOCALES.map((code: SiteLanguage) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          title={LOCALE_LABEL[code]}
          lang={code}
          className={cn(
            "h-full px-2.5 text-[9px] font-space font-bold uppercase tracking-[0.18em] transition-all duration-300",
            lang === code
              ? "bg-secondary text-white"
              : tone === "light"
                ? "text-muted-foreground hover:text-secondary"
                : "text-white/55 hover:text-secondary"
          )}
        >
          {LOCALE_SHORT[code]}
        </button>
      ))}
    </div>
  );
}
