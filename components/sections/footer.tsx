import Link from "next/link";
import { CONTACT_EMAIL, SOCIAL, APP_NAME } from "@/lib/links";

const legal = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
];

const buildHash = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#03040A]/80">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:gap-16">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-white"
          >
            Get<span className="text-[--color-accent]">Access</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
            Tinder für Geschäfts-Opportunities aus deinem Netzwerk. Built mit Liebe in Deutschland.
          </p>
        </div>

        {/* Legal */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
            Rechtliches
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {legal.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/65 transition-colors hover:text-[--color-accent]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
            Kontakt
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-white/65 transition-colors hover:text-[--color-accent]"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/65 transition-colors hover:text-[--color-accent]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.04]">
        <div className="mx-auto flex w-full max-w-6xl flex-col-reverse items-start justify-between gap-3 px-6 py-6 text-xs text-white/40 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {APP_NAME}. Alle Rechte vorbehalten.
          </p>
          <p className="font-mono text-[11px] text-white/30">
            build · {buildHash}
          </p>
        </div>
      </div>
    </footer>
  );
}
