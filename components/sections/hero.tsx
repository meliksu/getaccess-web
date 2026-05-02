"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ShieldCheck, Sparkles } from "lucide-react";
import { AuroraBackground } from "./aurora-background";
import { PhoneMockup } from "./phone-mockup";
import { StoreBadges } from "./store-badges";
import { Button } from "@/components/ui/button";

const trust = [
  { label: "13 Phasen live" },
  { label: "KI-Match-Engine" },
  { label: "DSGVO · Daten in EU" },
  { label: "iOS + Android" },
];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="main"
      className="relative isolate overflow-hidden pb-20 pt-24 md:min-h-screen md:pb-32 md:pt-28"
    >
      <AuroraBackground />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-16">
        {/* Copy column */}
        <div className="text-left">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70"
          >
            <Sparkles className="size-3.5 text-[--color-accent]" />
            <span>Pre-Launch · jetzt Beta-Zugang sichern</span>
          </motion.div>

          <motion.h1
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-balance text-[44px] font-semibold leading-[1.02] tracking-tight text-white sm:text-[56px] lg:text-[68px]"
          >
            Dein Netzwerk macht <span className="text-glow text-[--color-accent]">Umsatz</span> —
            <br className="hidden sm:block" /> du siehst es nur nicht.
          </motion.h1>

          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/70"
          >
            GetAccess ist Tinder für Geschäfts-Opportunities aus deinem Netzwerk. Eine KI scannt
            täglich, wer wem helfen könnte — du bekommst das passende Pre-Briefing in 15 Sekunden.
          </motion.p>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <StoreBadges />
            <Button asChild variant="secondary" size="lg">
              <a href="#so-funktionierts">
                So funktioniert&apos;s
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </Button>
          </motion.div>

          {/* Trust strip */}
          <motion.ul
            initial={reduced ? undefined : { opacity: 0 }}
            animate={reduced ? undefined : { opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/50"
            aria-label="Trust-Signale"
          >
            {trust.map((t, i) => (
              <li key={t.label} className="flex items-center gap-2">
                {i === 2 ? (
                  <ShieldCheck className="size-3.5 text-[--color-accent]" />
                ) : (
                  <span className="size-1 rounded-full bg-[--color-accent]" />
                )}
                <span className="tracking-wide">{t.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Phone mockup */}
        <div className="relative">
          <PhoneMockup />
        </div>
      </div>

      {/* Bottom fade to the next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[--color-background]"
      />
    </section>
  );
}
