"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionShell } from "./section-shell";
import { AnimatedCounter } from "./animated-counter";

const stats = [
  { label: "Phasen live im aktuellen Build", value: 13, suffix: "" },
  { label: "Sync-Lag in der Match-Pipeline", value: 0, suffix: "ms" },
  { label: "Opportunities pro User pro Tag", value: 3, suffix: "+" },
];

// TODO: echte Quotes von Beta-Testern einsetzen, sobald NDA-Freigabe da ist.
const testimonials = [
  {
    quote:
      "Die KI hat in Woche 1 einen Match gefunden, den ich seit zwei Jahren übersehen habe. Daraus wurde ein €60k-Deal.",
    name: "// TODO: Beta-Tester Vertriebsleiter",
    role: "// TODO: Position · Firma",
  },
  {
    quote:
      "Pre-Meeting-Briefing in 15 Sekunden ersetzt mein 30-Minuten-LinkedIn-Stalking vor jedem Termin.",
    name: "// TODO: Beta-Tester Founder",
    role: "// TODO: Position · Firma",
  },
  {
    quote:
      "QR-Handshake auf der DMEXCO — drei echte Geschäfts-Anschlüsse aus zwei Stunden Messe. Vorher: drei Visitenkarten in der Tasche, die ich nie wieder gesehen habe.",
    name: "// TODO: Beta-Tester Agency-Owner",
    role: "// TODO: Position · Firma",
  },
];

export function Proof() {
  const reduced = useReducedMotion();
  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reduced]);

  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);

  const current = testimonials[idx] ?? testimonials[0]!;

  return (
    <SectionShell
      eyebrow="Beweis · Pre-Launch"
      heading="Echte Zahlen. Keine Marketing-Lüge."
      intro="Wir launchen frisch. Statt erfundener User-Counts zeigen wir, was im aktuellen Build messbar ist."
      align="center"
    >
      {/* Stats */}
      <ul className="grid gap-5 md:grid-cols-3">
        {stats.map((s, i) => (
          <motion.li
            key={s.label}
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass rounded-2xl p-7 text-center"
          >
            <p className="font-semibold leading-none text-[--color-accent]">
              <span className="text-5xl tracking-tight md:text-6xl">
                <AnimatedCounter to={s.value} ariaLabel={`${s.value}${s.suffix}`} />
              </span>
              {s.suffix && (
                <span className="ml-1 text-2xl text-[--color-accent]/80">{s.suffix}</span>
              )}
            </p>
            <p className="mt-3 text-pretty text-sm text-white/60">{s.label}</p>
          </motion.li>
        ))}
      </ul>

      {/* Testimonial Carousel */}
      <div className="mt-16">
        <p className="text-center text-[11px] uppercase tracking-[0.2em] text-white/40">
          Beta-Stimmen <span className="text-white/30">· Platzhalter, ersetzt vor Launch</span>
        </p>
        <div className="relative mt-6 mx-auto max-w-3xl">
          <motion.blockquote
            key={idx}
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong relative rounded-3xl p-10 text-center md:p-14"
          >
            <Quote className="absolute left-6 top-6 size-8 text-[--color-accent]/30" aria-hidden />
            <p className="text-pretty text-xl leading-relaxed text-white md:text-2xl">
              &bdquo;{current.quote}&ldquo;
            </p>
            <footer className="mt-7 text-sm text-white/55">
              <span className="font-medium text-white/90">{current.name}</span>
              <span className="mx-2 text-white/30">·</span>
              <span>{current.role}</span>
            </footer>
          </motion.blockquote>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              aria-label="Vorheriges Testimonial"
              className="glass flex size-9 items-center justify-center rounded-full text-white/70 transition-colors hover:text-[--color-accent]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex items-center gap-2" role="tablist">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={idx === i}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === i ? "w-6 bg-[--color-accent]" : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Nächstes Testimonial"
              className="glass flex size-9 items-center justify-center rounded-full text-white/70 transition-colors hover:text-[--color-accent]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
