import type { Metadata } from "next";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/itineraries",
    titleKey: "meta.itineraries.title",
    descKey: "meta.itineraries.desc",
    keywords: "tanzania safari packages, serengeti migration itinerary, northern circuit safari, southern tanzania safari, kilimanjaro trekking package, zanzibar beach extension",
  });
}

export default function ItinerariesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
