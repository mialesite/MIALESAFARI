
"use client";

import React, { use } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import Image from "next/image";
import { mediaFor } from "@/lib/media";
import { priceLabel, hasPrice } from "@/lib/tours";
import { Button } from "@/components/ui/button";
import { 
  Clock, Compass, CheckCircle2, 
  ArrowRight, ShieldCheck, MapPin, DollarSign,
  Loader2
} from "lucide-react";
import { BookingDialog } from "@/components/BookingDialog";
import { CircuitMap } from "@/components/CircuitMap";
import { notFound } from "next/navigation";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { TOUR_SHAPE_KEYS } from "@/lib/destination-shapes";
import { useLanguage } from "@/context/LanguageContext";

export default function TourDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = use(props.params);
  const slug = params.slug;
  const db = useFirestore();
  const { t } = useLanguage();
  const mapKeys = TOUR_SHAPE_KEYS[slug];

  // Itinerary retrieval by slug or ID
  const itineraryQuery = query(
    collection(db, "itineraries"),
    where("slug", "==", slug),
    limit(1)
  );

  const { data: results, loading } = useCollection(itineraryQuery);
  const tour = results?.[0];

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-safari-white gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-secondary" />
        <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-muted-foreground">{t("td.loading")}</p>
      </div>
    );
  }

  if (!tour || tour.status !== 'active') return notFound();

  return (
    <main className="min-h-screen bg-safari-white">
      <Navbar />
      
      {/* Hero Header */}
      <section className="relative h-[70vh] min-h-[540px] w-full overflow-hidden">
        <Image
          src={mediaFor(tour.featuredImage).src}
          alt={tour.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-safari-white via-safari-white/40 via-40% to-black/15" />
        <div className="absolute bottom-0 inset-x-0 p-6 md:p-12 lg:p-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-[1400px] mx-auto"
          >
            <span className="text-secondary font-space font-bold uppercase tracking-[0.4em] text-xs mb-4 block">
              {t("td.eyebrow")}
            </span>
            <h1 className="text-5xl md:text-8xl font-serif text-primary leading-none tracking-tighter mb-6">
              {tour.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-primary/70 font-space font-bold uppercase tracking-widest text-[10px]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-secondary" />
                <span>{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>{tour.focus || t("td.focusFallback")}</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-secondary" />
                <span>{priceLabel(tour)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 py-24 grid grid-cols-1 lg:grid-cols-12 gap-20">
        
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-24">
          
          {/* Overview */}
          {tour.overview && (
            <section>
              <h2 className="text-3xl font-serif text-primary mb-6">{t("td.overview.pre")} <span className="italic">{t("td.overview.accent")}</span></h2>
              <div className="text-lg text-muted-foreground font-light leading-relaxed p-8 bg-white rounded-[2rem] border border-muted/40 whitespace-pre-wrap">
                {tour.overview}
              </div>
            </section>
          )}

          {/* Highlights */}
          {tour.highlights && tour.highlights.length > 0 && (
            <section>
              <h2 className="text-3xl font-serif text-primary mb-10">{t("td.highlights.pre")} <span className="italic">{t("td.highlights.accent")}</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tour.highlights.map((h: string, i: number) => (
                  <div key={i} className={`flex gap-4 items-start p-6 bg-white rounded-[2rem] border border-muted/40 ${tour.highlights.length % 2 === 1 && i === tour.highlights.length - 1 ? "md:col-span-2" : ""}`}>
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                    <p className="text-sm font-light text-muted-foreground leading-relaxed">{h}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Itinerary Plan */}
          {tour.plan && tour.plan.length > 0 && (
            <section>
              <h2 className="text-3xl font-serif text-primary mb-12">{t("td.journey.pre")} <span className="italic">{t("td.journey.accent")}</span></h2>
              <div className="space-y-12">
                {tour.plan.map((item: any, i: number) => (
                  <div key={i} className="relative ps-16">
                    {/* Day rail: badge and connector line sit on the reading-start edge. */}
                    <div className="absolute start-0 top-0 min-w-[2.5rem] h-10 px-2 rounded-full bg-primary text-white flex items-center justify-center font-space font-bold text-[11px]">
                      {t("td.day.step", { n: item.day || i + 1 })}
                    </div>
                    {i < tour.plan.length - 1 && (
                      <div className="absolute start-5 top-10 bottom-[-48px] w-px bg-muted" />
                    )}
                    <h3 className="text-xl font-serif text-primary font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground font-light leading-relaxed">{item.desc || item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Fine Print */}
          {((tour.inclusions && tour.inclusions.length > 0) || (tour.exclusions && tour.exclusions.length > 0)) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-muted">
              {tour.inclusions && tour.inclusions.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-space font-bold uppercase tracking-[0.3em] text-secondary mb-6">{t("td.included")}</h4>
                  <ul className="space-y-3">
                    {tour.inclusions.map((item: string, i: number) => (
                      <li key={i} className="text-xs font-light text-muted-foreground flex items-center gap-3">
                        <div className="w-1 h-1 rounded-full bg-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {tour.exclusions && tour.exclusions.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-space font-bold uppercase tracking-[0.3em] text-muted-foreground mb-6">{t("td.excluded")}</h4>
                  <ul className="space-y-3">
                    {tour.exclusions.map((item: string, i: number) => (
                      <li key={i} className="text-xs font-light text-muted-foreground/60 flex items-center gap-3 italic">
                        <div className="w-1 h-1 rounded-full bg-muted" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Sidebar / CTA */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 space-y-8">
            <div className="p-8 md:p-10 bg-primary rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 end-0 w-32 h-32 bg-secondary/10 rounded-full blur-[40px] -me-16 -mt-16" />
              
              <span className="text-[10px] font-space font-bold uppercase tracking-[0.3em] text-secondary/60 mb-2 block">{t("td.investment")}</span>
              <p className="text-4xl font-serif font-bold text-secondary mb-6">
                {priceLabel(tour)}
                {hasPrice(tour) && (
                  <span className="text-xs font-space font-bold text-white/40 uppercase tracking-widest ms-2">{t("td.perPerson")}</span>
                )}
              </p>
              
              <p className="text-sm font-light text-white/60 mb-10 leading-relaxed">
                {t("td.ratesNote")}
              </p>

              <BookingDialog>
                <Button className="w-full h-16 rounded-full bg-secondary text-white hover:bg-accent transition-all font-space font-bold uppercase tracking-widest group">
                  {t("td.enquire")}
                  <ArrowRight className="ms-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </BookingDialog>
            </div>

            <div className="p-8 bg-white rounded-[2.5rem] border border-muted/50">
              <div className="flex items-center gap-4 mb-6">
                <ShieldCheck className="w-8 h-8 text-secondary" />
                <div>
                  <h4 className="text-sm font-serif font-bold text-primary">{t("td.secure.title")}</h4>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold font-space tracking-tighter">{t("td.secure.sub")}</p>
                </div>
              </div>
              <p className="text-xs font-light text-muted-foreground leading-relaxed">
                {t("td.secure.body")}
              </p>
            </div>

            {mapKeys && (
              <div className="p-6 md:p-8 bg-white rounded-[2.5rem] border border-muted/50">
                <p className="text-[9px] font-space font-bold uppercase tracking-[0.3em] text-secondary mb-4">{t("td.map")}</p>
                <CircuitMap activeKeys={mapKeys} />
                <p className="mt-3 text-[10px] text-muted-foreground font-light">{t("ds.mapFootnote")}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
