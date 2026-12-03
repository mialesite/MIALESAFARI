"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

/** An internal target, written the way the whole codebase writes it: no locale prefix. */
export type LocaleHref =
  | string
  | { pathname: string; query?: Record<string, string>; hash?: string };

/**
 * `next/link` with the reader's locale written into the target, so a page can be
 * built from one tree of routes and still hand out `/fr/about` to a French
 * visitor. English is the bare path, which is why the call sites below never
 * mention a locale at all.
 */
export function LocaleLink({
  href,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "href"> & { href: LocaleHref }) {
  const { href: localize } = useLanguage();
  const target =
    typeof href === "string"
      ? localize(href)
      : { ...href, pathname: localize(href.pathname) };
  return <Link href={target} {...props} />;
}
