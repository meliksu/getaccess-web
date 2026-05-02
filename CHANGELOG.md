# Changelog

Alle nennenswerten Änderungen an diesem Projekt werden hier dokumentiert.
Format folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/),
Versionierung folgt [SemVer](https://semver.org/lang/de/).

## [Unreleased]

### Added
- Initiales Skelett: Next.js 16 + Tailwind v4 + TypeScript 6 strict
- Dark-Theme mit Cyan-Akzent (#00E0D1), Aurora-Hintergrund
- Hero mit Phone-Mockup (alle Visuals inline SVG/CSS, keine Raster-Assets)
- Pain-Sektion (3-Spalten PAS-Agitation)
- Bento-Grid: 6 Feature-Tiles mit animierten Visualisierungen
  - KI-Opportunity-Detection (Knoten-Graph)
  - Pre-Meeting-Briefing (Bar-Lines)
  - Visitenkarten-Scan (Scan-Linie)
  - Live-Match-QR (prozeduraler QR-Pattern)
  - Voice-Notizen (Wave-Bars)
  - Trust-Score (Score-Ring + Avatar-Stack)
- "So funktioniert's"-Tabs mit Auto-Advance (4 s, pausiert bei Hover)
- Animated Counter via `motion`'s `animate()` + `useInView`
- Testimonial-Carousel (Platzhalter mit `// TODO`-Kommentaren — keine
  erfundenen Personen)
- FAQ-Accordion (6 Einträge: Sicherheit, Kontakte, Pricing, Plattformen,
  Differenzierung zu CRM, Team-Background)
- Final-CTA mit Reziprozitäts-Hook (30 Tage Pro via Affiliate-Code)
- Footer mit Build-Hash + Legal-Links + Social
- Legal-Stubs: `/impressum`, `/datenschutz`, `/agb` (mit `noindex`)
- SEO: Metadata-API, dynamisches `opengraph-image` (Node-Runtime), `sitemap.ts`,
  `robots.ts`, JSON-LD `SoftwareApplication`
- Node-rendered Favicon (`app/icon.tsx`)
- Firebase App Hosting Konfig (`apphosting.yaml`, Region europe-west4)
- `output: "standalone"` + `engines.node: 20` für Cloud-Run-Deployment
- Build-time Git-SHA-Injektion via `next.config.ts` (`NEXT_PUBLIC_BUILD_SHA`)
- A11y: Skip-Link, `prefers-reduced-motion`-Handling in jeder Animation,
  Tastatur-Navigation für Tabs/Accordion/Carousel

### Changed
- Hosting-Target: **Vercel → Firebase App Hosting** (Cloud Run, europe-west4).
  Mobile-App liegt schon auf Firebase europe-west, Web bleibt in derselben
  Region. OG-Image + Favicon von `runtime: "edge"` auf `runtime: "nodejs"`
  umgestellt — robuster für Self-Hosting auf Cloud Run.
- Footer-Build-Hash zieht jetzt aus `NEXT_PUBLIC_BUILD_SHA` (plattform-
  unabhängig) statt `VERCEL_GIT_COMMIT_SHA`.

### Notes
- 21st.dev-Komponenten lokal mit `motion` nachgebaut (siehe README), da
  die 21st.dev-MCP-Integration nicht verfügbar war und Registry-IDs nicht
  geraten werden sollten.
- Alle `lib/links.ts`-Konstanten sind mit `TODO`-Kommentaren versehen und
  müssen vor dem ersten Production-Deploy ersetzt werden.
- Firebase-Backend muss einmalig in der Console erstellt werden (siehe
  README → Deploy-Sektion). Danach pusht jeder Commit auf `main`
  automatisch via Cloud Build.
