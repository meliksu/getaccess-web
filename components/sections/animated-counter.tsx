"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface AnimatedCounterProps {
  to: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
  ariaLabel?: string;
}

export function AnimatedCounter({
  to,
  duration = 1.6,
  format = (n) => Math.round(n).toLocaleString("de-DE"),
  className,
  ariaLabel,
}: AnimatedCounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();

  React.useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduced) {
      ref.current.textContent = format(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        if (ref.current) ref.current.textContent = format(value);
      },
    });
    return () => controls.stop();
  }, [inView, to, duration, format, reduced]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={ariaLabel ?? format(to)}
    >
      0
    </span>
  );
}
