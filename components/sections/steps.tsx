"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ScanLine, Sparkles, Handshake } from "lucide-react";
import { SectionShell } from "./section-shell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const steps = [
  {
    value: "scan",
    label: "1. Scan",
    icon: ScanLine,
    title: "Visitenkarte scannen oder Kontakte importieren.",
    body: "Kamera, Adressbuch oder manuell. Vision-OCR und LLM-Tag-Extraktion machen aus jeder Karte ein strukturiertes Profil — inklusive bietet/sucht/Engpass.",
    accent: "Server-side OCR",
    visual: "scan",
  },
  {
    value: "match",
    label: "2. Match",
    icon: Sparkles,
    title: "KI findet täglich, wer wem helfen könnte.",
    body: "Embedding-Pipeline + Cosine-Similarity über alle Profile, Wishes und Offerings. Realtime-Trigger bei jedem neuen Kontakt, Daily-Cron für die Tiefen-Sweeps.",
    accent: "Score ab 0.74",
    visual: "match",
  },
  {
    value: "deal",
    label: "3. Deal",
    icon: Handshake,
    title: "Pre-Briefing → Intro → Abschluss.",
    body: "15-Sekunden-Briefing mit Schnittpunkten und Smart-Questions. Live-Match per QR. Voice-Notiz nach dem Gespräch — automatisch protokolliert, automatisch verknüpft.",
    accent: "Trust-gewichtet",
    visual: "deal",
  },
] as const;

const AUTO_ADVANCE_MS = 4000;

export function Steps() {
  const reduced = useReducedMotion();
  const [value, setValue] = React.useState<string>(steps[0]!.value);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => {
      setValue((curr) => {
        const idx = steps.findIndex((s) => s.value === curr);
        const next = steps[(idx + 1) % steps.length]!;
        return next.value;
      });
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  return (
    <SectionShell
      id="so-funktionierts"
      eyebrow="So funktioniert's"
      heading="Drei Schritte. Sonst nichts."
      intro="Vom ersten Scan zum geschlossenen Deal. Auto-Advance läuft — pausiert bei Hover."
      align="center"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <Tabs value={value} onValueChange={setValue}>
          <div className="flex justify-center">
            <TabsList className="flex-wrap">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <TabsTrigger key={s.value} value={s.value} className="flex items-center gap-2">
                    <Icon className="size-4" />
                    {s.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {steps.map((s) => (
            <TabsContent key={s.value} value={s.value}>
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 12 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="glass-strong grid gap-8 rounded-3xl p-8 md:grid-cols-[1fr_1.1fr] md:p-12"
              >
                <div className="flex flex-col justify-center">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[--color-accent]">
                    {s.accent}
                  </span>
                  <h3 className="mt-3 text-pretty text-3xl font-semibold leading-tight text-white md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-pretty text-base leading-relaxed text-white/65">
                    {s.body}
                  </p>
                </div>
                <StepVisual kind={s.visual} reduced={reduced ?? false} />
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Progress bar */}
        <div className="mx-auto mt-6 flex max-w-xs items-center gap-2">
          {steps.map((s) => (
            <span
              key={s.value}
              className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${
                s.value === value ? "bg-[--color-accent]" : "bg-white/15"
              }`}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function StepVisual({ kind, reduced }: { kind: string; reduced: boolean }) {
  if (kind === "scan") {
    return (
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6">
        <div className="space-y-2.5 text-sm text-white/80">
          <div className="text-[10px] uppercase tracking-widest text-white/40">Erkannt</div>
          <KV k="Name" v="Lena Bergström" />
          <KV k="Rolle" v="Head of Growth" />
          <KV k="Firma" v="Northcap GmbH" />
          <KV k="Mail" v="lena@northcap.io" highlight />
          <KV k="Bietet" v="B2B-SaaS-Distribution DACH" />
          <KV k="Sucht" v="Vertriebs-Talent · Series-A" />
        </div>
        {!reduced && (
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent] to-transparent shadow-[0_0_18px_rgb(0_224_209_/_0.7)]"
            initial={{ top: "10%" }}
            animate={{ top: ["10%", "90%", "10%"] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>
    );
  }

  if (kind === "match") {
    return (
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/40">Match</div>
            <div className="mt-2 text-3xl font-semibold text-white">94%</div>
          </div>
          <div className="rounded-full border border-[--color-accent]/40 bg-[--color-accent]/10 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[--color-accent]">
            Live
          </div>
        </div>
        <div className="mt-6 space-y-3">
          {[
            { name: "Tom Wagner", note: "→ baute €8M-ARR-Vertrieb auf", val: "0.91" },
            { name: "Anna Schulz", note: "→ Investor in 2 SaaS-Exits", val: "0.84" },
            { name: "Niklas Mertens", note: "→ Connector zu Lena B.", val: "0.79" },
          ].map((m, i) => (
            <motion.div
              key={m.name}
              initial={reduced ? undefined : { opacity: 0, x: -10 }}
              animate={reduced ? undefined : { opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <div>
                <p className="text-sm font-medium text-white">{m.name}</p>
                <p className="text-[11px] text-white/50">{m.note}</p>
              </div>
              <span className="font-mono text-xs text-[--color-accent]">{m.val}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6">
      <div className="text-[10px] uppercase tracking-widest text-white/40">Pre-Briefing</div>
      <p className="mt-2 text-base font-semibold text-white">Termin mit Lena B. · 14:30</p>
      <div className="mt-5 space-y-3 text-sm">
        <Block label="3 Schnittpunkte" lines={["Beide aus dem ehem. Personio-Vertrieb", "Beide investiert in Northcap-Portfolio", "Gemeinsamer Bekannter: Tom W."]} />
        <Block label="Smart Question" lines={["„Wie löst ihr Pricing für Mid-Market-Plays nach Series-A?"]} accent />
      </div>
    </div>
  );
}

function KV({ k, v, highlight }: { k: string; v: string; highlight?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-1.5">
      <span className="text-[11px] uppercase tracking-widest text-white/40">{k}</span>
      <span className={highlight ? "font-medium text-[--color-accent]" : "text-white/85"}>
        {v}
      </span>
    </div>
  );
}

function Block({ label, lines, accent }: { label: string; lines: string[]; accent?: boolean }) {
  return (
    <div
      className={`rounded-xl border px-3 py-2.5 ${
        accent
          ? "border-[--color-accent]/30 bg-[--color-accent]/5"
          : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <p className="text-[10px] uppercase tracking-widest text-white/40">{label}</p>
      <ul className="mt-1 space-y-1 text-[13px] text-white/85">
        {lines.map((l) => (
          <li key={l} className="flex gap-2">
            <span className={accent ? "text-[--color-accent]" : "text-white/40"}>›</span>
            <span>{l}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
