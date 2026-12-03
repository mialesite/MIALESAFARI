"use client";

import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { LOCALES, LOCALE_LABEL, type SiteLanguage } from "@/lib/locales";

type LanguageSwitcherProps = {
  // "light" sits on the white scrolled bar, "dark" on the transparent hero band and the drawer.
  tone: "light" | "dark";
};

export function LanguageSwitcher({ tone }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("nav.language")}
        className={cn(
          "group flex h-8 shrink-0 items-center gap-2 rounded-full border px-3 outline-none",
          "text-[9px] font-space font-bold uppercase tracking-[0.18em] transition-colors duration-500",
          "focus-visible:ring-2 focus-visible:ring-secondary/50 data-[state=open]:border-secondary data-[state=open]:text-secondary",
          tone === "light"
            ? "border-muted text-muted-foreground hover:border-secondary/60 hover:text-secondary"
            : "border-white/20 text-white/60 hover:border-secondary/60 hover:text-secondary"
        )}
      >
        <span className="min-w-[4.5rem] text-start">{LOCALE_LABEL[lang]}</span>
        <ChevronDown className="h-3 w-3 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="z-[70] min-w-[13rem] rounded-2xl border border-muted/70 bg-white p-1.5 shadow-2xl shadow-primary/15"
      >
        <DropdownMenuLabel className="px-3 pb-1 pt-1.5 font-space text-[9px] font-bold uppercase tracking-[0.28em] text-secondary">
          {t("nav.language")}
        </DropdownMenuLabel>
        {LOCALES.map((code: SiteLanguage) => (
          <DropdownMenuItem
            key={code}
            lang={code}
            aria-current={lang === code || undefined}
            onSelect={() => setLang(code)}
            className={cn(
              "gap-2.5 rounded-xl py-2 pe-3 ps-3 font-serif text-[15px] leading-none tracking-normal",
              "focus:bg-muted/70 focus:text-primary",
              lang === code ? "text-secondary" : "text-primary/75"
            )}
          >
            <span className={cn("flex h-3.5 w-3.5 shrink-0 items-center justify-center", lang !== code && "opacity-0")}>
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            {LOCALE_LABEL[code]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
