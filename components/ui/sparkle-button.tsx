"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface SparkleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  href?: string;
  external?: boolean;
}

/**
 * Primary CTA with subtle ambient sparkles + gradient sheen on hover.
 * Equivalent to a 21st.dev "sparkle button" — built locally to avoid guessing registry IDs.
 */
export function SparkleButton({
  className,
  children,
  href,
  external,
  ...props
}: SparkleButtonProps) {
  const reduced = useReducedMotion();

  const inner = (
    <span className="relative z-10 inline-flex items-center gap-2.5 font-medium tracking-tight">
      {children}
    </span>
  );

  const shared = (
    <span className={cn(
      "group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full px-8 text-[15px] text-[#04181A] transition-transform duration-200 hover:-translate-y-0.5",
      "bg-gradient-to-br from-[#00E0D1] via-[#00CFC0] to-[#00B8AC]",
      "shadow-[0_10px_40px_-10px_rgb(0_224_209_/_0.55),0_0_0_1px_rgb(0_224_209_/_0.30)_inset]",
      "hover:shadow-[0_22px_70px_-10px_rgb(0_224_209_/_0.85),0_0_0_1px_rgb(0_224_209_/_0.55)_inset]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0D1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05060A]",
      className,
    )}>
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(120deg,transparent_30%,rgb(255_255_255_/_0.55)_50%,transparent_70%)] bg-[length:200%_100%] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shimmer" />
      {!reduced && (
        <>
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -top-2 left-[20%] size-1.5 rounded-full bg-white"
            animate={{ y: [0, -8, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.2 }}
          />
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -bottom-2 right-[25%] size-1 rounded-full bg-white"
            animate={{ y: [0, 8, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: 0.6 }}
          />
        </>
      )}
      {inner}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {shared}
      </a>
    );
  }

  return (
    <button {...props} className="appearance-none bg-transparent p-0">
      {shared}
    </button>
  );
}
