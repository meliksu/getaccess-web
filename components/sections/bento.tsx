"use client";

import { motion, useReducedMotion } from "motion/react";
import { Brain, FileText, ScanLine, QrCode, Mic, ShieldCheck } from "lucide-react";
import { SectionShell } from "./section-shell";
import { cn } from "@/lib/utils";

const tiles = [
  {
    title: "KI-Opportunity-Detection",
    body: "Daily-Cron + Realtime-Trigger scannen dein Netzwerk auf Matches. Cosine-Similarity über Embeddings, Trust-gewichtet.",
    icon: Brain,
    span: "md:col-span-2 md:row-span-2",
    visual: "graph",
  },
  {
    title: "Pre-Meeting-Briefing in 15 Sekunden",
    body: "Schnittpunkte, Conversation-Starters und Smart-Questions — automatisch vor jedem Termin.",
    icon: FileText,
    span: "md:col-span-1",
    visual: "lines",
  },
  {
    title: "Visitenkarten-Scan via Vision-OCR",
    body: "Kamera → Confirm → Save. Alle Felder strukturiert, Server-side Anthropic Vision.",
    icon: ScanLine,
    span: "md:col-span-1",
    visual: "scan",
  },
  {
    title: "Live-Match QR-Handshake",
    body: "Du triffst jemanden offline? QR-Code zeigen → 5-Min-TTL → MatchSummary mit beidseitigen Schnittpunkten.",
    icon: QrCode,
    span: "md:col-span-1",
    visual: "qr",
  },
  {
    title: "Voice-Notizen mit Auto-Transkript",
    body: "Mikro tippen, sprechen, fertig. Whisper transkribiert, Claude fasst zusammen, Note landet am Kontakt.",
    icon: Mic,
    span: "md:col-span-1",
    visual: "wave",
  },
  {
    title: "Trust-Score & Connector-Vorschläge",
    body: "Profilstärke + Verifizierung + Aktivität. Plus: wer in deinem Netz die beste Brücke zum Match ist.",
    icon: ShieldCheck,
    span: "md:col-span-2",
    visual: "trust",
  },
];

export function Bento() {
  const reduced = useReducedMotion();

  return (
    <SectionShell
      eyebrow="Was die App kann"
      heading={
        <>
          Sechs Werkzeuge.<br className="hidden sm:block" /> Ein Ziel: <span className="text-[--color-accent]">der nächste Deal</span>.
        </>
      }
      intro="Kein Feature-Bloat. Jedes Tool deckt einen konkreten Reibungspunkt zwischen 'kennen' und 'abschließen' ab."
      align="center"
    >
      <div className="grid auto-rows-[260px] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {tiles.map((t, i) => {
          const Icon = t.icon;
          return (
            <motion.article
              key={t.title}
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "glass group relative flex flex-col overflow-hidden rounded-2xl p-6 transition-all hover:border-[rgb(0_224_209_/_0.25)] hover:shadow-[0_18px_60px_-30px_rgb(0_224_209_/_0.50)]",
                t.span,
              )}
            >
              <BentoVisual kind={t.visual} reduced={reduced ?? false} />
              <div className="mt-auto">
                <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[--color-accent]">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-pretty text-lg font-semibold leading-snug text-white">
                  {t.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-white/60">
                  {t.body}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
}

function BentoVisual({ kind, reduced }: { kind: string; reduced: boolean }) {
  switch (kind) {
    case "graph":
      return <GraphVisual reduced={reduced} />;
    case "lines":
      return <LinesVisual />;
    case "scan":
      return <ScanVisual reduced={reduced} />;
    case "qr":
      return <QrVisual />;
    case "wave":
      return <WaveVisual reduced={reduced} />;
    case "trust":
      return <TrustVisual />;
    default:
      return null;
  }
}

function GraphVisual({ reduced }: { reduced: boolean }) {
  const nodes = [
    { x: 50, y: 30, r: 6, accent: true },
    { x: 20, y: 70, r: 4 },
    { x: 80, y: 65, r: 4 },
    { x: 30, y: 20, r: 3 },
    { x: 75, y: 18, r: 3 },
    { x: 60, y: 80, r: 3 },
    { x: 12, y: 40, r: 2.5 },
    { x: 88, y: 40, r: 2.5 },
  ];
  return (
    <div className="absolute inset-0 -z-10 opacity-90">
      <svg viewBox="0 0 100 100" className="size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <radialGradient id="ng" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E0D1" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#00E0D1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#ng)" />
        {nodes.slice(1).map((n, i) => (
          <line
            key={i}
            x1={50}
            y1={30}
            x2={n.x}
            y2={n.y}
            stroke="rgba(0,224,209,0.35)"
            strokeWidth="0.4"
            strokeDasharray="2 2"
          />
        ))}
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.accent ? "#00E0D1" : "rgba(255,255,255,0.55)"}
            className={!reduced && n.accent ? "animate-pulse-soft" : ""}
          />
        ))}
        {nodes.map((n, i) =>
          n.accent ? null : (
            <circle
              key={`ring-${i}`}
              cx={n.x}
              cy={n.y}
              r={n.r + 2}
              fill="none"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="0.4"
            />
          ),
        )}
      </svg>
    </div>
  );
}

function LinesVisual() {
  return (
    <div className="absolute inset-x-6 top-6 -z-10 space-y-2">
      <div className="h-1.5 w-3/4 rounded-full bg-gradient-to-r from-[--color-accent]/60 to-transparent" />
      <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
      <div className="h-1.5 w-1/2 rounded-full bg-white/8" />
      <div className="mt-4 h-1.5 w-5/6 rounded-full bg-white/10" />
      <div className="h-1.5 w-2/5 rounded-full bg-[--color-accent]/40" />
    </div>
  );
}

function ScanVisual({ reduced }: { reduced: boolean }) {
  return (
    <div className="absolute inset-x-6 top-6 -z-10">
      <div className="relative h-24 w-full overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent">
        <div className="absolute inset-2 grid grid-cols-3 gap-1 opacity-60">
          <div className="h-1 rounded bg-white/40" />
          <div className="h-1 rounded bg-white/30 col-span-2" />
          <div className="h-1 rounded bg-white/20 col-span-2" />
          <div className="h-1 rounded bg-white/30" />
        </div>
        {!reduced && (
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent] to-transparent shadow-[0_0_12px_rgb(0_224_209_/_0.7)]"
            initial={{ top: "10%" }}
            animate={{ top: ["10%", "90%", "10%"] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>
    </div>
  );
}

function QrVisual() {
  // Procedural QR-ish pattern (NOT a real QR — purely decorative).
  const cells = Array.from({ length: 49 }, (_, i) => i % 3 === 0 || i % 7 === 0);
  return (
    <div className="absolute right-6 top-6 -z-10">
      <div className="grid grid-cols-7 gap-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-2">
        {cells.map((on, i) => (
          <span
            key={i}
            className={cn(
              "size-2 rounded-[2px]",
              on ? (i % 11 === 0 ? "bg-[--color-accent]" : "bg-white/80") : "bg-transparent",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function WaveVisual({ reduced }: { reduced: boolean }) {
  const bars = Array.from({ length: 22 }, (_, i) => 0.3 + 0.7 * Math.abs(Math.sin(i * 0.7)));
  return (
    <div className="absolute inset-x-6 top-6 -z-10 flex h-20 items-end gap-[3px]">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: h }}
          animate={reduced ? undefined : { scaleY: [h, h * 0.3 + 0.2, h] }}
          transition={{ duration: 1.2 + (i % 5) * 0.15, repeat: Infinity, ease: "easeInOut" }}
          style={{ height: `${h * 100}%`, transformOrigin: "bottom" }}
          className={cn(
            "w-1 rounded-full",
            i % 4 === 0 ? "bg-[--color-accent]" : "bg-white/35",
          )}
        />
      ))}
    </div>
  );
}

function TrustVisual() {
  return (
    <div className="absolute right-6 top-6 -z-10 flex items-center gap-3">
      <div className="relative">
        <div className="size-20 rounded-full border border-[--color-accent]/30 bg-[radial-gradient(circle,rgb(0_224_209_/_0.18),transparent_70%)]">
          <div className="flex size-full flex-col items-center justify-center">
            <span className="text-2xl font-semibold text-white">84</span>
            <span className="text-[9px] uppercase tracking-wider text-white/50">Trust</span>
          </div>
        </div>
        <div className="absolute -bottom-1 -right-1 size-5 rounded-full border-2 border-[#0A0C12] bg-[--color-accent]" />
      </div>
      <div className="flex -space-x-2">
        {["TM", "LS", "AB"].map((s, i) => (
          <div
            key={s}
            className="flex size-9 items-center justify-center rounded-full border-2 border-[#0A0C12] bg-gradient-to-br from-white/15 to-white/5 text-[10px] font-semibold text-white"
            style={{ zIndex: 3 - i }}
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
