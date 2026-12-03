import type { Metadata } from "next";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/terms",
    titleKey: "meta.terms.title",
    descKey: "meta.terms.desc",
  });
}

export default function TermsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
