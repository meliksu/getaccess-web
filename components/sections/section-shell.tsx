import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionShellProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  heading?: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  containerClassName?: string;
}

export function SectionShell({
  eyebrow,
  heading,
  intro,
  align = "center",
  className,
  containerClassName,
  children,
  ...props
}: SectionShellProps) {
  return (
    <section className={cn("relative py-24 md:py-32", className)} {...props}>
      <div className={cn("mx-auto w-full max-w-6xl px-6", containerClassName)}>
        {(eyebrow || heading || intro) && (
          <header
            className={cn(
              "mb-14 max-w-3xl",
              align === "center" ? "mx-auto text-center" : "text-left",
            )}
          >
            {eyebrow && (
              <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[--color-accent]">
                <span className="size-1.5 rounded-full bg-[--color-accent] shadow-[0_0_12px_rgb(0_224_209_/_0.8)]" />
                {eyebrow}
              </span>
            )}
            {heading && (
              <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] text-white md:text-5xl">
                {heading}
              </h2>
            )}
            {intro && (
              <p className="mt-5 text-pretty text-lg leading-relaxed text-white/65">
                {intro}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
