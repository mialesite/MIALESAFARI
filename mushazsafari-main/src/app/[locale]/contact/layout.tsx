import type { Metadata } from "next";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/contact",
    titleKey: "meta.contact.title",
    descKey: "meta.contact.desc",
    keywords: "contact miale safaris, arusha safari planner, tanzania safari inquiry, custom tanzania itinerary",
  });
}

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
