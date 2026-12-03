"use client";

import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

/**
 * @fileOverview Terms of service.
 * Visitor-facing copy lives in the dictionary under `tm.` keys; the English source of
 * those strings is staged in src/lib/i18n/pending/terms.json until it is merged into en.ts.
 */
export default function TermsOfService() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-40 pb-24 px-6 md:px-12 lg:px-24 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[11px] font-space font-bold text-secondary uppercase tracking-[0.5em] mb-4 block">{t("tm.hero.eyebrow")}</span>
          <h1 className="text-5xl md:text-7xl font-serif text-primary mb-12">{t("tm.title.prefix")}<span className="italic">{t("tm.title.accent")}</span></h1>
          
          <div className="space-y-10 text-muted-foreground font-light leading-relaxed text-lg">
            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("tm.intro.heading")}</h2>
              <p>
                {t("tm.intro.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("tm.bookings.heading")}</h2>
              <p>
                {t("tm.bookings.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("tm.payment.heading")}</h2>
              <p>
                {t("tm.payment.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("tm.cancellations.heading")}</h2>
              <p>
                {t("tm.cancellations.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("tm.liability.heading")}</h2>
              <p>
                {t("tm.liability.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("tm.governing.heading")}</h2>
              <p>
                {t("tm.governing.body")}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
