import type { Metadata } from "next";
import { CreditsView } from "@/components/credits/CreditsView";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/credits",
    titleKey: "meta.credits.title",
    descKey: "meta.credits.desc",
  });
}

export default function PhotoCreditsPage() {
  return <CreditsView />;
}
