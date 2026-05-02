"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Bell, Sparkles, ArrowRight } from "lucide-react";

/**
 * App-Mockup as inline SVG-ish React composition (no PNG assets shipped).
 * Shows a live opportunity card — directly mirrors the app's match feed.
 */
export function PhoneMockup() {
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px]">
      {/* Glow halo */}
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgb(0_224_209_/_0.30)_0%,transparent_60%)] blur-3xl"
      />

      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 30, rotate: -2 }}
        animate={reduced ? undefined : { opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-[9/19] rounded-[44px] border border-white/15 bg-gradient-to-b from-[#0E1018] to-[#070810] p-3 shadow-[0_60px_120px_-30px_rgb(0_0_0_/_0.85),0_0_0_1px_rgb(255_255_255_/_0.06)_inset]"
      >
        {/* Notch */}
        <div className="absolute left-1/2 top-3 h-6 w-32 -translate-x-1/2 rounded-b-2xl rounded-t-md bg-black z-10" />

        {/* Screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-[#06070D]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-medium text-white/80">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="size-1 rounded-full bg-[--color-accent]" />
              <span className="size-1 rounded-full bg-white/60" />
              <span className="size-1 rounded-full bg-white/60" />
            </span>
          </div>

          {/* App header */}
          <div className="px-5 pt-8">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Heute</p>
            <h3 className="mt-1 text-lg font-semibold leading-tight text-white">
              3 neue Opportunities
            </h3>
          </div>

          {/* Stats row */}
          <div className="mx-5 mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
            <Stat label="Streak" value="12d" />
            <Stat label="Trust" value="84" accent />
            <Stat label="Deals" value="€41k" />
          </div>

          {/* Live opportunity card */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mx-5 mt-4 rounded-2xl border border-[rgb(0_224_209_/_0.30)] bg-gradient-to-br from-[rgb(0_224_209_/_0.10)] to-transparent p-4"
          >
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00E0D1] to-[#00B8AC] text-[#04181A]">
                <Sparkles className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[--color-accent]">
                  Match · 94%
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  Lena B. sucht SaaS-Vertriebsleiter
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/55">
                  Du kennst Tom W. — er hat 2024 ein €8M-ARR-Team aufgebaut.
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[10px] text-white/40">vor 2 Min</span>
              <button className="flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#04181A]">
                Intro <ArrowRight className="size-3" />
              </button>
            </div>
          </motion.div>

          {/* Secondary card (faded) */}
          <div className="mx-5 mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 opacity-70">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-white/10" />
              <div className="flex-1">
                <p className="text-[11px] font-medium text-white/80">QR-Match · Lena B.</p>
                <p className="text-[10px] text-white/40">Pre-Briefing bereit</p>
              </div>
              <Bell className="size-3.5 text-white/40" />
            </div>
          </div>

          {/* Bottom nav hint */}
          <div className="absolute inset-x-0 bottom-0 flex justify-center pb-4">
            <div className="flex items-center gap-6 rounded-full border border-white/10 bg-black/60 px-4 py-2 backdrop-blur">
              <span className="size-1.5 rounded-full bg-[--color-accent]" />
              <span className="size-1.5 rounded-full bg-white/30" />
              <span className="size-1.5 rounded-full bg-white/30" />
              <span className="size-1.5 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <p className={`text-sm font-semibold ${accent ? "text-[--color-accent]" : "text-white"}`}>
        {value}
      </p>
      <p className="mt-0.5 text-[9px] uppercase tracking-wider text-white/40">{label}</p>
    </div>
  );
}
