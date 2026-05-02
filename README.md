# GetAccess — Web

Marketing-Landingpage für die GetAccess-App (Cross-Platform-App für Netzwerk-
Aktivierung & Deal-Flow). Dunkles Premium-Design mit Cyan-Akzent (#00E0D1),
verkaufspsychologisch gebaut nach **PAS + Cialdini**.

> **Live-URL:** _wird beim ersten Firebase-App-Hosting-Rollout gesetzt_
> **App-Repo:** [`meliksu/getaccess`](https://github.com/meliksu/getaccess) (gleiche Firebase-Org)

---

## Stack

| Schicht        | Wahl                                                |
|----------------|-----------------------------------------------------|
| Framework      | **Next.js 16** (App Router · Turbopack)             |
| Sprache        | **TypeScript 6** (strict + `noUncheckedIndexedAccess`) |
| Styling        | **Tailwind CSS v4** (CSS-basierte Tokens)           |
| Animation      | [`motion`](https://motion.dev) (Framer Motion v12)  |
| UI-Primitives  | shadcn/ui-Pattern (Radix Slot/Tabs/Accordion lokal) |
| Icons          | `lucide-react`                                      |
| Schrift        | Inter (variable, via `next/font/google`)            |
| Hosting-Target | **Firebase App Hosting** (Cloud Run, `europe-west4`) |

Nicht über CLI installiert — Primitives liegen direkt unter [`components/ui/`](components/ui/),
weil die Page nur Button, Card, Tabs, Accordion und einen Sparkle-Button braucht.
Kein Theme-Toggle: Dark-Mode-only.

### Hinweis zu 21st.dev

Der ursprüngliche Auftrag forderte Animationen via [21st.dev](https://21st.dev).
Da die 21st.dev-MCP-Integration in dieser Umgebung nicht verfügbar war und das
Raten von Registry-IDs explizit verboten war, sind die geforderten Komponenten-
Klassen **lokal mit `motion` nachgebaut**:

| 21st.dev-Klasse           | Datei                                               |
|---------------------------|-----------------------------------------------------|
| Aurora / Beams Hero-Bg    | [`components/sections/aurora-background.tsx`](components/sections/aurora-background.tsx) |
| Animated Number Counter   | [`components/sections/animated-counter.tsx`](components/sections/animated-counter.tsx) |
| Bento Grid                | [`components/sections/bento.tsx`](components/sections/bento.tsx) |
| Testimonial-Carousel      | [`components/sections/proof.tsx`](components/sections/proof.tsx) |
| Animated Tabs             | [`components/sections/steps.tsx`](components/sections/steps.tsx) |
| Sparkle / Gradient-Button | [`components/ui/sparkle-button.tsx`](components/ui/sparkle-button.tsx) |

Wenn du später echte 21st.dev-Komponenten einbinden willst:
```bash
pnpm dlx shadcn@latest add "https://21st.dev/r/<author>/<component>"
```

---

## Sektionen-Reihenfolge (PAS + Cialdini)

1. **Hero** — Problem-Hook, Outcome-Promise, Store-CTAs, Trust-Strip ([`hero.tsx`](components/sections/hero.tsx))
2. **Pain** — 3-Spalten Pain-Agitation ([`pain.tsx`](components/sections/pain.tsx))
3. **Bento** — 6 Feature-Tiles mit animierten Visuals ([`bento.tsx`](components/sections/bento.tsx))
4. **Steps** — Animated Tabs, Auto-Advance 4s ([`steps.tsx`](components/sections/steps.tsx))
5. **Proof** — Animated Counters + Testimonial-Carousel ([`proof.tsx`](components/sections/proof.tsx))
6. **FAQ** — Sicherheit, Preis, Kontakte, Plattformen ([`faq.tsx`](components/sections/faq.tsx))
7. **Final CTA** — Reziprozität (30 Tage Pro) + Trust-Signale ([`final-cta.tsx`](components/sections/final-cta.tsx))
8. **Footer** — Legal, Kontakt, Build-Hash ([`footer.tsx`](components/sections/footer.tsx))

---

## Setup

Voraussetzungen: Node 20.18+ (`.nvmrc` empfiehlt 22), `pnpm` 10.x.

```bash
pnpm install
pnpm dev          # Port 3000 (oder nächster freier)
pnpm build        # Production-Build
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
```

### Pflicht vor Launch (alles in [`lib/links.ts`](lib/links.ts))

- [ ] `SITE_URL` auf finale Domain
- [ ] `APP_STORE_URL` mit echter App-ID
- [ ] `PLAY_STORE_URL` mit echter Bundle-ID
- [ ] `WEB_APP_URL` falls Web-App-Subdomain abweicht
- [ ] `CONTACT_EMAIL`, `TWITTER_URL`, `LINKEDIN_URL`
- [ ] Echte Beta-Quotes in [`components/sections/proof.tsx`](components/sections/proof.tsx)
- [ ] Impressum/Datenschutz/AGB-Texte unter [`app/(legal)/`](app/(legal))

---

## Deploy auf Firebase App Hosting

Flat Next.js-Projekt → der `firebasenextjs`-Buildpack erkennt Stack und Build
automatisch. Konfig liegt in [`apphosting.yaml`](apphosting.yaml).

### Erstmaliges Setup

1. **Firebase Console** → Build → App Hosting → "Create backend"
2. **Repository verbinden:** `meliksu/getaccess-web` · Branch `main`
3. **Region:** `europe-west4` (passt zur Mobile-App-Firebase europe-west)
4. **Root directory:** _leer lassen_ (Flat-Projekt, kein Monorepo)
5. **Service Account:** Default akzeptieren

Nach dem ersten Push auf `main` startet Cloud Build automatisch. Live-URL
erscheint danach in der Console (`<backend-id>--<project-id>.web.app`).

### Custom Domain

Console → App Hosting → Domains → "Add custom domain" → DNS-Records bei deinem
Registrar setzen (TXT für Verifizierung, A/AAAA für Routing). Anschließend
[`lib/links.ts`](lib/links.ts) und [`apphosting.yaml`](apphosting.yaml)
`NEXT_PUBLIC_SITE_URL` auf die finale Domain setzen.

### Environment-Variablen

Public-Vars in [`apphosting.yaml`](apphosting.yaml) unter `env:` hinzufügen
(BUILD + RUNTIME). Secrets niemals dort committen — über
`firebase apphosting:secrets:set` verwalten.

### Local Test des Production-Containers

```bash
pnpm build
PORT=8080 node .next/standalone/server.js
curl http://localhost:8080
```

### Domain & SEO

- `app/sitemap.ts` und `app/robots.ts` werden automatisch generiert
- `app/opengraph-image.tsx` rendert das 1200×630 OG-Image dynamisch (Node-Runtime)
- JSON-LD `SoftwareApplication` ist im Root-Layout eingebettet
- `metadataBase` zieht aus `lib/links.ts:SITE_URL` — vor Launch setzen
- Build-SHA wird über `next.config.ts` aus `git rev-parse` injiziert (Cloud
  Build hat git verfügbar) → erscheint im Footer

---

## Performance-Ziele

| Ziel               | Aktueller Stand                                |
|--------------------|------------------------------------------------|
| Lighthouse Perf    | ≥ 95 (Production-Build auf Cloud Run)          |
| LCP                | < 2.0 s (Hero ist statisch + Inter via `next/font`) |
| Bundle             | Keine Stockfotos, alle Visuals SVG/CSS         |
| `prefers-reduced-motion` | Respektiert in jeder Animation (`useReducedMotion`) |
| A11y               | WCAG-AA Kontraste, Skip-Link, Tastatur-Navigation |

Bilder via `next/image` würden hier nichts einsparen — wir haben **keine** Raster-
Assets im Projekt. Phone-Mockup, Bento-Visuals und Store-Badges sind alles inline
React/SVG.

---

## Repo-Struktur

```
app/
  (legal)/{impressum,datenschutz,agb}/    # Stub-Routes mit TODO-Content
  globals.css                              # Tailwind v4 Tokens + Utilities
  layout.tsx                               # Metadata, Font, JSON-LD, Skip-Link
  page.tsx                                 # Komposition der 8 Sektionen
  opengraph-image.tsx                      # Node-rendered OG (1200×630)
  icon.tsx                                 # Node-rendered Favicon
  sitemap.ts · robots.ts                   # Native Next.js APIs
apphosting.yaml                            # Firebase App Hosting Konfig
components/
  ui/{button,card,accordion,tabs,sparkle-button}.tsx
  sections/{hero,pain,bento,steps,proof,faq,final-cta,footer}.tsx
  sections/{aurora-background,phone-mockup,store-badges,animated-counter,section-shell}.tsx
lib/
  links.ts            # Externe URLs zentralisiert (TODO-markiert)
  utils.ts            # cn() Helper
  use-reduced-motion.ts
```

---

## Lizenz

Proprietär. © GetAccess.
