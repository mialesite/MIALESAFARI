"use client";

import { LocaleLink as Link } from "@/components/LocaleLink";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Compass,
  Eye,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ScrollText,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { mediaFor } from "@/lib/media";
import { useLanguage } from "@/context/LanguageContext";

/**
 * @fileOverview About — the company page.
 * Facts here are limited to what is already verifiable (base, contact lines, coverage, the
 * enquiry-led flow this site actually implements, and the one team member the desk has named).
 * Credentials the operator has not supplied — founding year, licences, fleet, camp partners,
 * reviews — are deliberately absent and tracked in docs/PENDING_FACTS.md.
 *
 * Visitor-facing copy lives in the dictionary under `ab.` keys; the English source of those
 * strings is staged in src/lib/i18n/pending/about.json until it is merged into en.ts.
 */

const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const heroImage = mediaFor("ngorongoro-crater-rim");
const gorgeImage = mediaFor("olduvai-gorge-rim");
const processImage = mediaFor("elephant-family-crossing");
const focusImage = mediaFor("single-acacia-green-plains");
const reachImage = mediaFor("afcon-arusha-city");
const jamalImage = mediaFor("selfie-in-the-safari-vehicle");
const lawisImage = mediaFor("mr-lawis-outdoors");

/** The office and the phone codes are what a courier or a dialler needs, so every
 * dictionary carries them in Latin; the country and the status line are words a
 * reader is meant to understand, so those move with the locale. */
const FACT_KEYS = ["ab.fact.office.label", "ab.fact.country.label", "ab.fact.lines.label", "ab.fact.enquiry.label"];
const FACT_VALUE_KEYS = [
  "ab.fact.office.value",
  "ab.fact.country.value",
  "ab.fact.lines.value",
  "ab.fact.enquiry.value",
];

const CIRCUIT_IMAGES = [
  mediaFor("wildebeest-river-crossing"),
  mediaFor("ruaha-open-savanna"),
  mediaFor("kilimanjaro-summit-clear"),
  mediaFor("mafia-island-lagoon"),
];

const CIRCUIT_HREFS = ["/parks", "/parks", "/destinations", "/destinations"];

export default function AboutPage() {
  const { t } = useLanguage();

  const facts = FACT_VALUE_KEYS.map((valueKey, i) => ({
    value: t(valueKey),
    label: t(FACT_KEYS[i]),
  }));

  const checklist = [
    t("ab.checklist.item1"),
    t("ab.checklist.item2"),
    t("ab.checklist.item3"),
  ];

  const values = [
    {
      icon: Compass,
      title: t("ab.values.v1.title"),
      body: t("ab.values.v1.body"),
    },
    {
      icon: Clock,
      title: t("ab.values.v2.title"),
      body: t("ab.values.v2.body"),
    },
    {
      icon: Eye,
      title: t("ab.values.v3.title"),
      body: t("ab.values.v3.body"),
    },
    {
      icon: ScrollText,
      title: t("ab.values.v4.title"),
      body: t("ab.values.v4.body"),
    },
  ];

  const circuits = [
    {
      name: t("ab.circuit.northern.name"),
      places: t("ab.circuit.northern.places"),
    },
    {
      name: t("ab.circuit.south.name"),
      places: t("ab.circuit.south.places"),
    },
    {
      name: t("ab.circuit.peaks.name"),
      places: t("ab.circuit.peaks.places"),
    },
    {
      name: t("ab.circuit.islands.name"),
      places: t("ab.circuit.islands.places"),
    },
  ].map((circuit, i) => ({ ...circuit, image: CIRCUIT_IMAGES[i], href: CIRCUIT_HREFS[i] }));

  const steps = [
    { n: "01", title: t("ab.step.s1.title"), body: t("ab.step.s1.body") },
    { n: "02", title: t("ab.step.s2.title"), body: t("ab.step.s2.body") },
    { n: "03", title: t("ab.step.s3.title"), body: t("ab.step.s3.body") },
    { n: "04", title: t("ab.step.s4.title"), body: t("ab.step.s4.body") },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero band */}
      <section className="relative min-h-[68vh] md:min-h-[78vh] flex items-end overflow-hidden">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          quality={70}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(13,26,18,0.92)_0%,rgba(13,26,18,0.66)_45%,rgba(13,26,18,0.28)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 pb-16 md:pb-24 pt-40 w-full">
          <span className="text-secondary font-space font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs block mb-5">
            {t("ab.hero.eyebrow")}
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif leading-[0.9] tracking-tighter text-white max-w-4xl">
            {t("ab.hero.title1")}
            <br />
            <span className="font-light italic text-white/70">{t("ab.hero.title2")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-white/75 font-light text-base md:text-lg leading-relaxed">
            {t("ab.hero.body")}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button asChild className="h-12 rounded-full px-8 bg-secondary text-white font-space font-bold uppercase tracking-widest text-[10px] hover:bg-secondary/90">
              <Link href="/contact">
                {t("ab.hero.ctaContact")} <ArrowRight className="w-4 h-4 ms-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-full px-8 bg-transparent border-white/40 text-white font-space font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-primary">
              <Link href="/itineraries">{t("ab.hero.ctaExpeditions")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Facts band — only verifiable items, no invented numbers */}
      <section className="bg-primary border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 py-10 md:py-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 lg:gap-x-0 lg:divide-x lg:divide-white/10">
          {facts.map((fact) => (
            <div key={fact.label} className="lg:px-8 lg:first:ps-0 lg:last:pe-0">
              <p className="text-accent font-space font-bold uppercase tracking-[0.3em] text-[9px] md:text-[10px] mb-3">
                {fact.label}
              </p>
              <p className="text-xl md:text-3xl font-serif font-bold text-white leading-none tracking-tight">
                <bdi>{fact.value}</bdi>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-safari-white scroll-mt-24">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-stretch">
          <Reveal>
            <span className="text-[10px] md:text-[11px] font-space font-bold text-secondary uppercase tracking-[0.4em] md:tracking-[0.5em] block mb-5">
              {t("ab.story.eyebrow")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[0.95] tracking-tighter text-primary mb-8">
              {t("ab.story.title1")}
              <br />
              <span className="font-light italic text-muted-foreground/60">{t("ab.story.title2")}</span>
            </h2>
            <div className="space-y-6 text-base md:text-lg text-muted-foreground font-light leading-relaxed">
              <p>{t("ab.story.p1")}</p>
              <p className="font-serif text-2xl md:text-[1.7rem] font-bold leading-snug tracking-tight text-primary">
                {t("ab.story.pull1")}{" "}
                <span className="font-light italic text-muted-foreground/60">{t("ab.story.pull2")}</span>
              </p>
              <p>{t("ab.story.p2")}</p>
              <p>{t("ab.story.p3")}</p>
            </div>
            <ul className="mt-9 grid gap-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm md:text-base text-primary">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  <span className="font-light leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="h-full flex flex-col gap-5">
            <Link
              href="/destinations"
              className="group relative flex-1 min-h-[340px] md:min-h-[420px] rounded-[2rem] overflow-hidden flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:shadow-primary/25"
            >
              {/* Every phone branch here stops at 340px rather than the honest
                  box width; see the note on cardSizes in ParkCard.tsx. */}
              <Image
                src={focusImage.src}
                alt={focusImage.alt}
                fill
                quality={70}
                sizes="(min-width: 1024px) min(50vw - 144px, 652px), (min-width: 768px) calc(100vw - 96px), min(calc(100vw - 48px), 340px)"
                className="object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(36,66,46,0.96),rgba(36,66,46,0.72)_32%,rgba(36,66,46,0.12)_68%,transparent_88%)]" />
              <div className="relative p-8 md:p-10 space-y-3 text-white">
                <p className="text-[9px] font-space font-bold uppercase tracking-[0.3em] text-secondary">{t("ab.focus.eyebrow")}</p>
                <p className="font-serif text-2xl md:text-3xl font-bold tracking-tight">{t("ab.focus.title")}</p>
                <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                  {t("ab.focus.body")}
                </p>
                <span className="flex items-center gap-1.5 text-[9px] font-space font-bold uppercase tracking-[0.3em] text-secondary">
                  {t("ab.card.explore")} <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            <a
              href="mailto:info@mialesafari.com"
              className="group relative flex-1 min-h-[340px] md:min-h-[420px] rounded-[2rem] overflow-hidden flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:shadow-primary/25"
            >
              <Image
                src={reachImage.src}
                alt={reachImage.alt}
                fill
                quality={70}
                sizes="(min-width: 1024px) min(50vw - 144px, 652px), (min-width: 768px) calc(100vw - 96px), min(calc(100vw - 48px), 340px)"
                className="object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(36,66,46,0.96),rgba(36,66,46,0.72)_32%,rgba(36,66,46,0.12)_68%,transparent_88%)]" />
              <div className="relative p-8 md:p-10 space-y-3 text-white">
                <p className="text-[9px] font-space font-bold uppercase tracking-[0.3em] text-secondary">{t("ab.reach.eyebrow")}</p>
                <p className="font-serif text-2xl md:text-3xl font-bold tracking-tight">{t("ab.reach.title")}</p>
                <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                  <span className="underline underline-offset-4 transition-colors group-hover:text-secondary">info@mialesafari.com</span>
                  {t("ab.reach.bodyPost")}
                </p>
              </div>
            </a>
          </Reveal>
        </div>

        <Reveal className="mt-16 md:mt-24 max-w-[1400px]">
          <figure className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden">
            <div className="relative aspect-[16/9] sm:aspect-[16/7] w-full">
              <Image
                src={gorgeImage.src}
                alt={gorgeImage.alt}
                fill
                quality={70}
                sizes="(min-width: 1024px) min(100vw - 192px, 1400px), (min-width: 768px) calc(100vw - 96px), min(calc(100vw - 48px), 340px)"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <p className="font-serif text-xl md:text-3xl text-white tracking-tight">{t("ab.gorge.caption")}</p>
              <p className="mt-2 max-w-2xl text-[13px] md:text-sm text-white/75 font-light leading-relaxed">
                {t("ab.gorge.body")}
              </p>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* People. Every face was held back until Miale named one, so this is two named
          people rather than a roster, and each gets a card the same size. Jamal carries the
          fifteen years and the two roles. Mr Lewis carries the directorship the desk gave him
          on 2026-12-04 and, from the same day, a frame of his own; nothing beyond that is
          claimed for either of them. */}
      <section id="people" className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-white border-t border-muted scroll-mt-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden ring-1 ring-muted/70 shadow-xl shadow-primary/10">
                  <Image
                    src={jamalImage.src}
                    alt={jamalImage.alt}
                    fill
                    quality={70}
                    sizes="(min-width: 1024px) min(41.667vw - 107px, 557px), (min-width: 768px) calc(100vw - 96px), min(calc(100vw - 48px), 340px)"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="mt-4 text-[11px] md:text-xs text-muted-foreground/70 font-light leading-relaxed">
                  {t("ab.people.photoCaption")}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <span className="text-[10px] md:text-[11px] font-space font-bold text-secondary uppercase tracking-[0.4em] md:tracking-[0.5em] block mb-5">
                {t("ab.people.eyebrow")}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[0.95] tracking-tighter text-primary">
                {t("ab.people.title1")}
                <br />
                <span className="font-light italic text-muted-foreground/60">{t("ab.people.title2")}</span>
              </h2>
              <p className="mt-6 text-[11px] font-space font-bold uppercase tracking-[0.3em] text-secondary">
                {t("ab.people.role")} <span className="text-muted-foreground/40">·</span> {t("ab.people.role3")} <span className="text-muted-foreground/40">·</span> {t("ab.people.role2")}
              </p>
              <div className="mt-8 space-y-6 text-base md:text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                <p>{t("ab.people.p1")}</p>
                <p>{t("ab.people.p2")}</p>
              </div>
            </Reveal>
          </div>

          {/* His frame is 1600x1067 and the tile is 3:4, so cover-cropping keeps the full height
              and the middle half of the width. His face sits at 46% across, which is why the
              position is biased off centre; the crop holds him whole. */}
          <Reveal delay={0.06} className="mt-16 md:mt-24 pt-16 md:pt-20 border-t border-muted">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <figure className="lg:col-span-5">
                <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden ring-1 ring-muted/70 shadow-xl shadow-primary/10">
                  <Image
                    src={lawisImage.src}
                    alt={t("ab.people.lawis.photoAlt")}
                    fill
                    loading="lazy"
                    quality={70}
                    sizes="(min-width: 1024px) min(41.667vw - 107px, 557px), (min-width: 768px) calc(100vw - 96px), min(calc(100vw - 48px), 340px)"
                    className="object-cover object-[45%_center]"
                  />
                </div>
                <figcaption className="mt-4 text-[11px] md:text-xs text-muted-foreground/70 font-light leading-relaxed">
                  {t("ab.people.lawis.caption")}
                </figcaption>
              </figure>

              <div className="lg:col-span-7">
                <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[0.95] tracking-tighter text-primary">
                  {t("ab.people.lawis.title1")}
                  <br />
                  <span className="font-light italic text-muted-foreground/60">{t("ab.people.lawis.title2")}</span>
                </h2>
                <p className="mt-8 text-base md:text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                  {t("ab.people.lawis.body")}
                </p>
              </div>
            </div>
          </Reveal>

          <p className="mt-12 md:mt-16 text-[13px] text-muted-foreground/70 font-light">
            {t("ab.people.note")}
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-primary">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-[10px] md:text-[11px] font-space font-bold text-secondary uppercase tracking-[0.4em] md:tracking-[0.5em] block mb-5">
              {t("ab.values.eyebrow")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[0.95] tracking-tighter text-white">
              {t("ab.values.title1")}
              <span className="font-light italic text-white/50"> {t("ab.values.title2")}</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08} className="h-full group">
                <div className="h-full rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 md:p-7 flex flex-col transition-all duration-500 hover:bg-white/[0.07] hover:border-secondary/30">
                  <span className="w-11 h-11 rounded-full border border-secondary/40 flex items-center justify-center text-secondary shrink-0 transition-colors duration-500 group-hover:bg-secondary group-hover:border-secondary group-hover:text-white">
                    <value.icon className="w-5 h-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg md:text-xl text-white leading-snug">{value.title}</h3>
                  <p className="mt-3 text-sm text-white/60 font-light leading-relaxed">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-safari-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-3xl mb-10 md:mb-14">
            <span className="text-[10px] md:text-[11px] font-space font-bold text-secondary uppercase tracking-[0.4em] md:tracking-[0.5em] block mb-5">
              {t("ab.coverage.eyebrow")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[0.95] tracking-tighter text-primary">
              {t("ab.coverage.title1")}
              <span className="font-light italic text-muted-foreground/60"> {t("ab.coverage.title2")}</span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-muted-foreground font-light leading-relaxed">
              {t("ab.coverage.body")}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {circuits.map((circuit, i) => (
              <Reveal key={circuit.name} delay={i * 0.08} className="h-full">
                <Link
                  href={circuit.href}
                  className="group relative block h-full aspect-[3/4] rounded-[1.75rem] overflow-hidden"
                >
                  <Image
                    src={circuit.image.src}
                    alt={circuit.image.alt}
                    fill
                    quality={60}
                    sizes="(min-width: 1024px) min(25vw - 60px, 338px), (min-width: 768px) calc(50vw - 56px), (min-width: 640px) calc(50vw - 32px), min(calc(100vw - 48px), 340px)"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(36,66,46,0.96),rgba(36,66,46,0.78)_30%,rgba(36,66,46,0.15)_62%,transparent_80%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <h3 className="font-serif text-lg md:text-xl text-white leading-snug">{circuit.name}</h3>
                    <p className="mt-2 text-[12.5px] text-white/75 font-light leading-relaxed">{circuit.places}</p>
                    <p className="mt-3 flex items-center gap-1.5 text-[9px] font-space font-bold uppercase tracking-[0.3em] text-secondary">
                      {t("ab.card.explore")} <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-white border-t border-muted">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <Reveal className="lg:col-span-5">
            <span className="text-[10px] md:text-[11px] font-space font-bold text-secondary uppercase tracking-[0.4em] md:tracking-[0.5em] block mb-5">
              {t("ab.process.eyebrow")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[0.95] tracking-tighter text-primary mb-7">
              {t("ab.process.title1")}
              <span className="font-light italic text-muted-foreground/60"> {t("ab.process.title2")}</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed mb-9">
              {t("ab.process.body")}
            </p>
            <div className="relative aspect-[16/10] rounded-[1.75rem] overflow-hidden">
              <Image
                src={processImage.src}
                alt={processImage.alt}
                fill
                quality={70}
                sizes="(min-width: 1024px) min(41.667vw - 127px, 537px), (min-width: 768px) calc(100vw - 96px), min(calc(100vw - 48px), 340px)"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-4">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.07}>
                <div className="flex gap-6 md:gap-8 items-start border-b border-muted pb-5">
                  <span className="font-serif text-3xl md:text-4xl font-light text-secondary/60 leading-none shrink-0 w-12">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-primary leading-snug">{step.title}</h3>
                    <p className="mt-2 text-sm md:text-base text-muted-foreground font-light leading-relaxed">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.32}>
              <Button asChild className="mt-8 h-14 rounded-full px-10 bg-primary text-white font-space font-bold uppercase tracking-widest text-[10px] hover:bg-primary/90">
                <Link href="/contact">
                  {t("ab.process.cta")} <ArrowRight className="w-4 h-4 ms-2" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-safari-white">
        <Reveal className="max-w-3xl mx-auto text-center">
          <p className="font-serif text-3xl md:text-5xl font-bold italic leading-[1.1] tracking-tighter text-primary">
            {t("ab.quote.text")}
          </p>
          <p className="mt-5 text-[10px] font-space font-bold uppercase tracking-[0.4em] text-muted-foreground/60">
            {t("ab.quote.attribution")}
          </p>
        </Reveal>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-primary text-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-secondary font-space font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs block mb-5">
              {t("ab.cta.eyebrow")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[0.95] tracking-tighter text-white">
              {t("ab.cta.title1")}
              <span className="font-light italic text-white/50"> {t("ab.cta.title2")}</span>
            </h2>
            <p className="mt-6 max-w-xl text-white/60 font-light text-base md:text-lg leading-relaxed">
              {t("ab.cta.body")}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button asChild className="h-12 rounded-full px-8 bg-secondary text-white font-space font-bold uppercase tracking-widest text-[10px] hover:bg-secondary/90">
                <Link href="/contact">
                  {t("ab.cta.sendEnquiry")} <ArrowRight className="w-4 h-4 ms-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full px-8 bg-transparent border-white/30 text-white font-space font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-primary">
                <Link href="/destinations">{t("ab.cta.browseParks")}</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <a href="tel:+255769333331" className="flex items-center gap-4 group">
              <span className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </span>
              <span>
                <span className="block text-[9px] font-space font-bold uppercase tracking-[0.3em] text-white/40">{t("ab.contact.tanzania")}</span>
                <span className="block font-serif text-lg"><bdi>+255 769 333 331</bdi></span>
              </span>
            </a>
            <a href="tel:+447769202031" className="flex items-center gap-4 group">
              <span className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </span>
              <span>
                <span className="block text-[9px] font-space font-bold uppercase tracking-[0.3em] text-white/40">{t("ab.contact.uk")}</span>
                <span className="block font-serif text-lg"><bdi>+44 7769 202031</bdi></span>
              </span>
            </a>
            <a href="mailto:info@mialesafari.com" className="flex items-center gap-4 group">
              <span className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </span>
              <span>
                <span className="block text-[9px] font-space font-bold uppercase tracking-[0.3em] text-white/40">{t("ab.contact.email")}</span>
                <span className="block font-serif text-lg">info@mialesafari.com</span>
              </span>
            </a>
            <div className="flex items-center gap-4">
              <span className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-secondary shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <span>
                <span className="block text-[9px] font-space font-bold uppercase tracking-[0.3em] text-white/40">{t("ab.contact.baseLabel")}</span>
                <span className="block font-serif text-lg">Sombetini JR, Arusha</span>
              </span>
            </div>
            <a
              href="https://instagram.com/mialesafari"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <span className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </span>
              <span>
                <span className="block text-[9px] font-space font-bold uppercase tracking-[0.3em] text-white/40">{t("ab.contact.instagram")}</span>
                <span className="block font-serif text-lg"><bdi>@mialesafari</bdi></span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
