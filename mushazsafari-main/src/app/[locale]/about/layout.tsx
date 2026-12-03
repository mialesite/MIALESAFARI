import type { Metadata } from "next";
import { localeFromParams, routeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return routeMetadata(lang, {
    path: "/about",
    titleKey: "meta.about.title",
    descKey: "meta.about.desc",
    keywords: "about miale safari, arusha safari operator, tanzania safari planner, northern circuit, tanzania itinerary design",
  });
}

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
