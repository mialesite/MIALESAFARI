"use client";

import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

/**
 * @fileOverview Privacy policy.
 * Visitor-facing copy lives in the dictionary under `pv.` keys; the English source of
 * those strings is staged in src/lib/i18n/pending/privacy.json until it is merged into en.ts.
 */
export default function PrivacyPolicy() {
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
          <span className="text-[11px] font-space font-bold text-secondary uppercase tracking-[0.5em] mb-4 block">{t("pv.hero.eyebrow")}</span>
          <h1 className="text-5xl md:text-7xl font-serif text-primary mb-12">{t("pv.title.prefix")}<span className="italic">{t("pv.title.accent")}</span></h1>
          
          <div className="space-y-10 text-muted-foreground font-light leading-relaxed text-lg">
            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("pv.collect.heading")}</h2>
              <p>
                {t("pv.collect.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("pv.information.heading")}</h2>
              <p>
                {t("pv.information.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("pv.usage.heading")}</h2>
              <p>
                {t("pv.usage.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("pv.security.heading")}</h2>
              <p>
                {t("pv.security.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("pv.cookies.heading")}</h2>
              <p>
                {t("pv.cookies.body")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-primary font-bold">{t("pv.rights.heading")}</h2>
              <p>
                {t("pv.rights.body")}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
