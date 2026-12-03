"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { ArrowRight } from "lucide-react";
import { mediaFor } from "@/lib/media";
import { useLanguage } from "@/context/LanguageContext";

/**
 * The published originals the hero and the expedition cards do not use.
 * Multicolumn lays out top to bottom, left to right, so this sequence is the
 * layout: the first four ids are one column, the next four the second, the rest
 * the third. The sums of height-over-width per group are 3.93, 3.93 and 4.11,
 * which is what makes the three columns finish level, and no two frames of the
 * same animal sit side by side. Moving an id moves a whole tile between
 * columns, so the order is chosen for that balance rather than for narrative.
 */
const FRAME_IDS = [
  "cheetah-cub-face-portrait",
  "tree-frog-on-a-branch-at-night",
  "lioness-face-in-half-light",
  "elephant-tusk-and-ear-profile",
  "rhino-head-and-horns-portrait",
  "male-lion-on-burned-ground",
  "green-chameleon-on-a-branch",
  "lioness-stretching-on-open-sand",
  "flower-mantis-on-a-bloom",
  "cheetah-head-in-profile",
  "black-rhino-resting-with-zebra",
];

export const MialeFrames = () => {
  const { t } = useLanguage();
  const frames = FRAME_IDS.map((id) => mediaFor(id));

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-safari-charcoal text-white" id="photography">
      <div className="max-w-[1700px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="text-[10px] md:text-[11px] font-space font-bold text-secondary uppercase tracking-[0.45em] block mb-5">
              {t("lens.eyebrow")}
            </span>
            <h2 className="text-5xl md:text-7xl font-serif leading-[0.95] tracking-tighter text-white">
              {t("lens.title")}{" "}
              <span className="font-light italic text-white/55">{t("lens.titleAccent")}</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:max-w-md lg:pb-2"
          >
            <p className="text-[15px] md:text-base text-white/60 font-light leading-relaxed">
              {t("lens.side")}
            </p>
            <Link
              href="/credits"
              className="group mt-6 inline-flex items-center gap-2.5 text-[10px] font-space font-bold uppercase tracking-[0.3em] text-secondary hover:text-white transition-colors"
            >
              {t("lens.cta")}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </motion.div>
        </div>

        <div className="columns-2 gap-3 md:gap-4 md:columns-3">
          {frames.map((frame, i) => (
            <motion.figure
              key={frame.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.07 }}
              viewport={{ once: true, margin: "-60px" }}
              className="group relative mb-3 md:mb-4 break-inside-avoid overflow-hidden rounded-[1.25rem] md:rounded-[1.75rem] bg-white/[0.04] ring-1 ring-white/10"
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                width={frame.width}
                height={frame.height}
                loading="lazy"
                quality={70}
                className="w-full h-auto object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                // Measured against the real box, not guessed: three columns
                // inside lg:px-24 with 16px gaps leave 405px at 1440, two
                // columns inside md:px-12 leave 213px at 768, and the mobile
                // pair inside px-6 with 12px gaps leave 165px at 390. The
                // previous 33vw/50vw asked for 475 and 195, which pushed every
                // desktop tile up a whole rung.
                sizes="(min-width: 1024px) calc(33.333vw - 75px), (min-width: 768px) calc(33.333vw - 43px), calc(50vw - 30px)"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-4 md:p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[linear-gradient(to_top,rgba(15,15,15,0.92),transparent)]">
                <p className="text-[11px] md:text-xs text-white/80 font-light leading-snug">{frame.alt}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
