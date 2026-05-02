"use client";

import { Apple } from "lucide-react";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

interface StoreBadgesProps {
  className?: string;
  size?: "md" | "lg";
}

/**
 * Self-rendered App-Store / Google-Play badges (SVG-ish via inline JSX).
 * No image asset required — keeps repo clean and avoids licensing pitfalls
 * around the official badge artwork.
 */
export function StoreBadges({ className, size = "lg" }: StoreBadgesProps) {
  const sizing =
    size === "lg"
      ? "h-14 px-5"
      : "h-12 px-4";
  const labelTop = size === "lg" ? "text-[10px]" : "text-[9px]";
  const labelBottom = size === "lg" ? "text-base" : "text-sm";

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Im App Store laden"
        className={cn(
          "group inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-black/70 transition-all hover:border-white/40 hover:bg-black hover:shadow-[0_8px_30px_-8px_rgb(0_224_209_/_0.35)]",
          sizing,
        )}
      >
        <Apple className="size-7 text-white" strokeWidth={1.5} />
        <span className="flex flex-col items-start leading-tight">
          <span className={cn("text-white/60", labelTop)}>Laden im</span>
          <span className={cn("font-semibold tracking-tight text-white", labelBottom)}>
            App&nbsp;Store
          </span>
        </span>
      </a>

      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Bei Google Play laden"
        className={cn(
          "group inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-black/70 transition-all hover:border-white/40 hover:bg-black hover:shadow-[0_8px_30px_-8px_rgb(0_224_209_/_0.35)]",
          sizing,
        )}
      >
        <PlayIcon />
        <span className="flex flex-col items-start leading-tight">
          <span className={cn("text-white/60", labelTop)}>Jetzt bei</span>
          <span className={cn("font-semibold tracking-tight text-white", labelBottom)}>
            Google&nbsp;Play
          </span>
        </span>
      </a>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
      <defs>
        <linearGradient id="play-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00E0D1" />
          <stop offset="100%" stopColor="#00B8AC" />
        </linearGradient>
        <linearGradient id="play-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7DE7E1" />
          <stop offset="100%" stopColor="#00E0D1" />
        </linearGradient>
        <linearGradient id="play-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD75A" />
          <stop offset="100%" stopColor="#FF8C42" />
        </linearGradient>
        <linearGradient id="play-d" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF5A6E" />
          <stop offset="100%" stopColor="#FFB347" />
        </linearGradient>
      </defs>
      <path d="M5 4.5v23l11-11.5z" fill="url(#play-a)" />
      <path d="M5 4.5l11 11.5 4.6-4.8z" fill="url(#play-b)" />
      <path d="M20.6 11.2l-4.6 4.8 4.6 4.8 5.4-3.1c1.4-.8 1.4-2.6 0-3.4z" fill="url(#play-c)" />
      <path d="M5 27.5l11-11.5 4.6 4.8z" fill="url(#play-d)" />
    </svg>
  );
}
