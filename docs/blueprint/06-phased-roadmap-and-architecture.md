# 06 — Phased Implementation Roadmap & Quality Gates

Execution follows a strict phase-wise rollout so each domain ships lean, fast, verified, and free of bloat.

---

## 1. Performance & Reliability Budgets (Per Tenant Build)

| Metric | Reader Pages (`/` & `/[slug]`) | PDF Pages (`/[slug]-pdf` & `/booklet-builder`) |
|---|---|---|
| Core JS (gzipped) | `<= 25 KB` (Vanilla TS only; zero PDF WASM loaded here) | Worker + Typst WASM lazy-loaded; main thread `<= 35 KB` |
| Global CSS (gzipped) | `<= 15 KB` (`DESIGN.md` + `devanagari.css`) | Shared |
| Mobile LCP | `<= 1.8 s` | `<= 2.2 s` (interactive shell paints before WASM finishes) |
| CLS | `0.000` | `0.000` (fixed A4 `aspect-ratio: 210 / 297` preview container) |
| Accessibility | `0` axe-core violations across `Prabhat` & `Sandhya`, `320px`–`1440px`, `200%` zoom | Same |
| PDF Shaping Accuracy | Clean `@media print` CSS fallback | `0` broken *matras* or conjuncts (`क्ष`, `त्र`, `ज्ञ`, `द्ध`, `र्‍य`, `ळ`, short-`ि`) |

---

## 2. Phase-Wise Execution Plan

### Phase 0 — Monorepo & Master Blueprint *(Completed)*
- [x] Initialize `pdf-generator` repository on `main`.
- [x] Author complete blueprint covering 3-app npm workspace layout, schemas, Devanagari typography & themes, Avartan/*Phalashruti* engine, Typst WASM PDF architecture, cross-linking safety, and phased roadmap.

### Phase 1 — Core Monorepo (`packages/*`) & `MantraPDF.com` Launch
**Goal:** Ship the shared monorepo foundation and launch `MantraPDF.com` as the flagship site.
- Initialize root `package.json` (`workspaces: ["apps/*", "packages/*"]`), `packages/content`, `packages/core-ui`, `packages/pdf-engine`, and `apps/mantrapdf`.
- Implement `DESIGN.md` **Prabhat** & **Sandhya** themes, self-hosted `Tiro Devanagari Hindi`, `Tiro Devanagari Marathi`, `Noto Sans Devanagari`, `Inter`, and `JetBrains Mono`.
- Build **4-Language Instant Switcher** (all 4 scripts in SSR HTML), **Teleprompter + Wake Lock + Ghanti/Shankh Web Audio**, and `अ− / अ+` font scaling.
- Build **Avartan Counter (`1x | 11x | 21x | 108x`)** with *Phalashruti* dimming/collapse on rounds `1..N-1` and automatic highlight on round `N`, plus `localStorage` persistence.
- Build **Typst WASM Vector PDF Engine** (`packages/pdf-engine`) with Single/Dual-language layouts, 3 Paper Themes (`Temple Manuscript`, `Minimal Ink-Saving`, `Large-Print Senior`), Custom Event Header, and **Printable 21-Avartan / 108-Mala Tick-Box Grid**.
- Author & verify 5 flagship `MantraPDF.com` texts: *Ganpati Atharvashirsha*, *Gayatri Mantra*, *Mahamrityunjaya Mantra*, *Shri Suktam*, *Sankatnashan Ganesh Stotra*.
- Deploy `apps/mantrapdf` (`mantrapdf.com`) with `quality-guardian.mjs`, `check-budget.mjs`, Vitest, and Playwright + axe-core CI gates.

### Phase 2 — `AartiPDF.com` Rollout (`apps/aartipdf`)
**Goal:** Activate the second project in the monorepo with ritual sequencing and deity variant tabs.
- Scaffold `apps/aartipdf` consuming `packages/content`, `packages/core-ui`, and `packages/pdf-engine`.
- Implement **Puja Sequence Bundler** (*Ganpati Aarti → Main Deity Aarti → Karpoor Gauram → Mantra Pushpanjali*) for continuous reading + multi-page PDF booklet export.
- Implement **Deity Variant Tabs** (*Sukhkarta Dukhharta* ↔ *Jai Ganesh Deva*; *Lavthavti Vikrala* ↔ *Om Jai Shiv Omkara*; *Durge Durghat Bhari* ↔ *Ambe Tu Hai Jagdambe Kali*).
- Launch flagship pages: *Ganpati Aarti PDF*, *Shiv Aarti PDF*, *Hanuman Aarti & Chalisa PDF*, *Durga Aarti PDF*, *Lakshmi Aarti PDF*, plus *Mantra Pushpanjali* & *Karpoor Gauram*.
- Enable `apps/aartipdf` CI & deployment pipeline (`aartipdf.com`).

### Phase 3 — `BhajanPDF.com` & Cross-Site Puja Kit Integration (`apps/bhajanpdf`)
**Goal:** Launch the third project and connect the 3-site cluster cleanly.
- Scaffold `apps/bhajanpdf` with **Sant / Composer** and **Raga / Taal** metadata cards + verse-by-verse *Bhavarth*.
- Extend `packages/pdf-engine` with **Auto-Indexed Satsang Songbook Generator** (auto-prepended Cover Page + numbered Table of Contents when bundling `3+` Bhajans/Abhangs).
- Launch flagship `BhajanPDF.com` pages: *Haripath*, *Tukaram Abhang Sangraha*, *Satyanarayan Katha*, *Margashirsha Guruvar Katha*, and classic Bhajans.
- Wire up **Cross-Domain "Complete Your Puja Kit"** contextual module below main texts & inside post-download drawers, plus **`?kit=` Multi-Site PDF Combiner** on `/booklet-builder` across all 3 sites (enforcing zero footer link rings and safe anchor rules).

### Phase 4 — Living Panchang, Offline PWA & SEO/GEO Expansion
**Goal:** Turn all 3 homepages into living daily devotional launchers with offline resilience.
- Ship `packages/panchang` (`panchang-2026-2028.json`) powering Today's Tithi/Vrat strip & Vaar quick sequences across all 3 sites.
- Ship per-tenant **Service Worker (`sw.js`) + `site.webmanifest`** for offline temple reading and cached PDF assets.
- Run `toytools/seo-engine/` intent checks before expanding secondary stotras, aartis, and regional abhangs; ship full AI discovery suite (`llms.txt`, `llms-full.txt`, `ai.json`, `identity.json`) and verify Search Console / Bing Webmaster properties.

---

## 3. Verification Matrix (Before Every Phase Merge)

1. **Unit Tests (`vitest`):**
   - `packages/content`: Every `DevotionalDocument` passes non-empty 4-language verse checks, valid `deitySlugs`/`festivalSlugs`, valid `pujaKitPairings` targets, and unique slugs/metadata.
   - `avartan-counter`: Verifies `11x`/`21x` hides/dims `skipInIntermediateAvartans` on rounds `1..N-1` and unlocks on round `N`.
   - `pdf-engine`: Verifies Typst `.typ` generation for Single, Dual-Language, Avartan Grid, Satsang TOC (`>= 3` items), and `?kit=` multi-site bundles.
2. **E2E & Visual/A11y (`playwright` + `axe-core`):**
   - `0` axe-core violations in both `Prabhat` and `Sandhya` themes.
   - Zero horizontal overflow at `320×568`, `375×812`, `768×1024`, `1440×900`, and `200%` text zoom.
   - `CLS = 0.000` during 4-language switching and PDF SVG preview updates.
   - Verify generated Typst SVG/PDF renders Devanagari conjuncts (`क्ष`, `त्र`, `ज्ञ`, `द्ध`, `र्‍य`, `ळ`, `ि`) without fallback boxes or detached *matras*.
3. **Budget & SEO Guardians:**
   - `scripts/check-budget.mjs --app <tenant>` and `scripts/quality-guardian.mjs --app <tenant>` pass for every built app.
