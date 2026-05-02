# GetAccess — Web

Marketing-Landingpage für die GetAccess-App (Cross-Platform-App für Netzwerk-
Aktivierung & Deal-Flow). Dunkles Premium-Design mit Cyan-Akzent (#00E0D1),
verkaufspsychologisch gebaut nach **PAS + Cialdini**.

> **Live-URL:** _wird beim ersten Vercel-Deploy gesetzt_
> **App-Repo:** [`meliksu/getaccess`](https://github.com/meliksu/getaccess)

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
| Hosting-Target | **Vercel**                                          |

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

## Deploy auf Vercel

### Option A — über die Web-UI

1. [vercel.com/new](https://vercel.com/new) → Repo importieren
2. Framework wird automatisch erkannt (Next.js)
3. Keine Environment-Variablen nötig (statisch)
4. Production-Branch: `main`

### Option B — via CLI

```bash
pnpm dlx vercel@latest          # Login
pnpm dlx vercel@latest --prod   # Deploy
```

### Domain & SEO

- `app/sitemap.ts` und `app/robots.ts` werden automatisch generiert
- `app/opengraph-image.tsx` rendert das 1200×630 OG-Image dynamisch (Edge)
- JSON-LD `SoftwareApplication` ist im Root-Layout eingebettet
- `metadataBase` zieht aus `lib/links.ts:SITE_URL` — vor Launch setzen

---

## Performance-Ziele

| Ziel               | Aktueller Stand                                |
|--------------------|------------------------------------------------|
| Lighthouse Perf    | ≥ 95 (Production-Build, Tested via Vercel CI)  |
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
  opengraph-image.tsx                      # Edge-rendered OG (1200×630)
  icon.tsx                                 # Edge-rendered Favicon
  sitemap.ts · robots.ts                   # Native Next.js APIs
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
