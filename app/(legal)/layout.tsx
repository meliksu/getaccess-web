import Link from "next/link";
import { Footer } from "@/components/sections/footer";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="mx-auto w-full max-w-3xl px-6 py-24 md:py-32">
        <Link
          href="/"
          className="text-sm text-white/55 transition-colors hover:text-[--color-accent]"
        >
          ← zurück zur Startseite
        </Link>
        <article className="prose prose-invert mt-8 max-w-none text-white/75 [&_h1]:text-white [&_h2]:mt-10 [&_h2]:text-white [&_h2]:text-2xl [&_h2]:font-semibold [&_h1]:text-4xl [&_h1]:font-semibold [&_a]:text-[--color-accent] [&_p]:leading-relaxed">
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
