"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionShell } from "./section-shell";

const points = [
  {
    title: "Du kennst 500 Leute —",
    body: "und vergisst, wer wem helfen könnte. Dein Gehirn ist nicht für CRM gemacht.",
  },
  {
    title: "Visitenkarten landen in Schubladen,",
    body: "nicht in Deals. Jede ungescannte Karte ist verbranntes Geld.",
  },
  {
    title: "Dein bestes Match passiert gerade",
    body: "ohne dich. Während du schläfst, schließt jemand anders den Deal.",
  },
];

export function Pain() {
  const reduced = useReducedMotion();

  return (
    <SectionShell
      eyebrow="Das Problem"
      heading={
        <>
          Dein Netzwerk ist <span className="text-white/40">stumm</span>.<br className="hidden sm:block" />
          {" "}Und du verlierst Geld.
        </>
      }
      intro="Drei Wahrheiten, die jeder Vertriebsleiter kennt — und die fast alle ignorieren."
      align="center"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={reduced ? undefined : { opacity: 0, y: 24 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass group relative overflow-hidden rounded-2xl p-7"
          >
            <span
              aria-hidden
              className="absolute -right-10 -top-10 size-32 rounded-full bg-[radial-gradient(circle,rgb(0_224_209_/_0.10),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/35">
              Pain {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-xl font-semibold leading-snug text-white">
              {p.title}
            </h3>
            <p className="mt-3 text-pretty text-[15px] leading-relaxed text-white/60">
              {p.body}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
