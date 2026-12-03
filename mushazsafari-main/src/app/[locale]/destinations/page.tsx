import type { Metadata } from "next";
import { DestinationsView } from "@/components/destinations/DestinationsView";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/destinations",
    titleKey: "meta.destinations.title",
    descKey: "meta.destinations.desc",
    keywords: "tanzania safari destinations, northern circuit tanzania, southern circuit safari, western Tanzania chimpanzees, serengeti ngorongoro tarangire, zanzibar safari combo",
  });
}

export default function DestinationsIndexPage() {
  return <DestinationsView circuit="All" />;
}
