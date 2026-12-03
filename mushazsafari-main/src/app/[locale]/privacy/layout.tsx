import type { Metadata } from "next";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/privacy",
    titleKey: "meta.privacy.title",
    descKey: "meta.privacy.desc",
  });
}

export default function PrivacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
