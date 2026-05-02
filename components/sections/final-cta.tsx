"use client";

import { motion, useReducedMotion } from "motion/react";
import { Gift, Lock, Zap } from "lucide-react";
import { StoreBadges } from "./store-badges";

export function FinalCta() {
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden py-24 md:py-32">
      {/* Glow background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_224_209_/_0.18),transparent_60%)]" />
        <div className="hero-grid absolute inset-0 opacity-30" />
      </div>

      <div className="mx-auto w-full max-w-4xl px-6 text-center">
        <motion.h2
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance text-4xl font-semibold leading-[1.05] text-white md:text-6xl"
        >
          Hol dir <span className="text-[--color-accent] text-glow">GetAccess</span>.
          <br />
          Kostenlos starten.
        </motion.h2>

        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-pretty text-lg text-white/65"
        >
          Mit Affiliate-Code aus dem Store-Listing:{" "}
          <span className="text-[--color-accent]">30 Tage Pro geschenkt</span>. Kein Abo-Trick, kein Auto-Renew ohne Klick.
        </motion.p>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-6"
        >
          <StoreBadges />

          {/* Mini trust signals */}
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50">
            <li className="flex items-center gap-1.5">
              <Lock className="size-3.5 text-[--color-accent]" />
              <span>DSGVO · Daten in EU</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Zap className="size-3.5 text-[--color-accent]" />
              <span>Kein Tracking, kein Werbe-Targeting</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Gift className="size-3.5 text-[--color-accent]" />
              <span>Kündigung jederzeit, ohne Klimmzüge</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
