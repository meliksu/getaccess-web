"use client";

import * as React from "react";

/**
 * Performance-light Aurora/Beams background:
 * three blurred CSS gradients animated with transform — no canvas, no JS per frame.
 * Respects prefers-reduced-motion via the @media query in globals.css.
 */
export function AuroraBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Cyan beam - top */}
      <div className="animate-aurora absolute -top-1/3 left-1/2 -z-10 h-[60vw] w-[120vw] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgb(0_224_209_/_0.28)_0%,rgb(0_224_209_/_0.10)_35%,transparent_70%)] blur-3xl will-change-transform" />
      {/* Soft secondary beam */}
      <div className="animate-aurora-2 absolute -bottom-1/3 right-0 -z-10 h-[50vw] w-[80vw] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgb(0_224_209_/_0.18)_0%,transparent_60%)] blur-3xl will-change-transform" />
      {/* Subtle deep purple for depth */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,rgb(20_30_60_/_0.35),transparent_60%)]" />
      {/* Grid */}
      <div className="hero-grid absolute inset-0 -z-10 opacity-60" />
      {/* Vignette to focus content */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(5_6_10_/_0.85)_85%)]" />
    </div>
  );
}
