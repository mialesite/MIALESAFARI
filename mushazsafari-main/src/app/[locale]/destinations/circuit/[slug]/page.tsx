import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinationsView, type DestinationsCircuit } from "@/components/destinations/DestinationsView";
import { CIRCUIT_LABEL, labelFor, tr } from "@/lib/i18n";
import { localeAlternates, localeFromParams } from "@/lib/seo";

const CIRCUITS: Record<string, DestinationsCircuit> = {
  "northern-circuit": "Northern Circuit",
  "southern-circuit": "Southern Circuit",
  "western-frontiers": "Western Frontiers",
  "zanzibar-islands": "Zanzibar & Islands",
  "the-peaks": "The Peaks",
};

export function generateStaticParams() {
  return Object.keys(CIRCUITS).map((slug) => ({ slug }));
}

// The slug is the address, so it stays; the sentence under it in a search
// result is copy, and it moves with the language the page is read in.
const CIRCUIT_DESC_KEY: Record<string, string> = {
  "northern-circuit": "meta.circuit.northern.desc",
  "southern-circuit": "meta.circuit.southern.desc",
  "western-frontiers": "meta.circuit.western.desc",
  "zanzibar-islands": "meta.circuit.zanzibar.desc",
  "the-peaks": "meta.circuit.peaks.desc",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lang = await localeFromParams(params);
  const circuit = CIRCUITS[slug];
  return {
    title: labelFor(CIRCUIT_LABEL, lang, circuit) || "Destinations",
    description: tr(lang, CIRCUIT_DESC_KEY[slug] ?? "meta.circuit.fallback.desc"),
    alternates: { languages: localeAlternates(lang, `/destinations/circuit/${slug}`) },
  };
}

export default async function CircuitDestinationsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const circuit = CIRCUITS[slug];
  if (!circuit) notFound();
  return <DestinationsView circuit={circuit} />;
}
