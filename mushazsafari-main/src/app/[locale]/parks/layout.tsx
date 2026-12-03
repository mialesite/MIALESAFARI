import type { Metadata } from "next";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/parks",
    titleKey: "meta.parks.title",
    descKey: "meta.parks.desc",
    keywords: "tanzania national parks, serengeti national park, tarangire elephants, ngorongoro crater, ruaha national park, mahale mountains chimpanzees, gombe stream",
  });
}

export default function ParksLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
