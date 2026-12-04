# 01 — Workspace Audit & Skills Specification

## 1. Repository & Workspace Audit

- **Repository Path:** `/home/atharva-mahamuni/Desktop/project/pdf-generator`
- **Node / Tooling Environment:** Node `v22.23.5`, npm `10.9.9` (`pnpm` is not installed). Therefore, native **npm workspaces** (`"workspaces": ["apps/*", "packages/*"]`) is selected for zero-setup monorepo dependency resolution.
- **Initial State (2026-12-04):** Greenfield repository initialized on `main` with `README.md` and `docs/blueprint/` only (replacing the earlier single-site `aarti-bhajan` draft). No `package.json`, `apps/`, or `packages/` code scaffolded yet.
- **Workspace Rules (`AGENTS.md` / `GEMINI.md`):**
  - Root [`DESIGN.md`](file:///home/atharva-mahamuni/Desktop/project/DESIGN.md) is the visual source of truth (`cursor-design`).
  - `ui-ux-pro-max` governs accessibility, contrast, touch targets, and interaction polish.
  - `motion-design` governs transition timing, easing, and `prefers-reduced-motion`.
  - `toytools/seo-engine/` supports keyword intent & Reddit question research before Phase 2–4 expansion.
  - Standard AI/search discovery files (`robots.txt`, `llms.txt`, `llms-full.txt`, `ai.txt`, `ai.json`, `robots-ai.txt`, `brand.txt`, `faq-ai.txt`, `identity.json`) apply per site with honest client-side privacy and author attribution (`Atharva Mahamuni @athmatwt`).

---

## 2. Skills Specification Matrix

| Skill | Read? | Used in Blueprint? | Role & Application Across the 3-Site Cluster | Kept / Rejected / Deferred Guidance |
|---|---|---|---|---|
| `cursor-design` | Yes | **Yes (Core)** | Visual source of truth (`DESIGN.md`): `#f7f7f4` warm cream canvas, `#26251e` ink, `#f54e00` primary CTA scarcity, `1px` hairlines, zero drop shadows, weight `400` display, `JetBrains Mono` for counters/timings/metadata. | **Kept:** Color discipline, hairline cards, orange scarcity. **Extended:** Paired `Sandhya` low-light mode (`#141310`) + Devanagari serif/sans fonts (`Tiro Devanagari`, `Noto Sans Devanagari`). **Rejected:** 72px marketing hero pushing readers/PDF tools below the fold. |
| `ui-ux-pro-max` | Yes | **Yes (Core)** | Queried `typography` and `ux` domains. Enforces `4.5:1` WCAG AA contrast, `44×44px` minimum tap targets (crucial for the thumb-friendly `"Complete Avartan (+1)"` button), visible focus rings, `aria-live` count announcements, and zero horizontal overflow (`320px`–`1440px`, `200%` zoom). | **Kept:** Accessibility, touch ergonomics, semantic contrast tokens. **Rejected:** Generic dark navy/green SaaS palettes or React/SPA framework overhead on reading routes. |
| `motion-design` | Yes | **Yes (Phases 1–3)** | Guides calm editorial transitions: language tab switch (`120–180ms`), *Phalashruti* round-N highlight reveal (`220ms` calm ease), Avartan `+1` feedback pulse, `rAF` teleprompter scroll, and strict `prefers-reduced-motion` fallback (stanza-step advance, no continuous auto-scroll drift). | **Kept:** `cubic-bezier(0.16, 1, 0.3, 1)` calm easing; `opacity`/`transform` only. **Rejected:** Playful/bouncy overshoots on sacred reading UI. |
| `seo` (Hub) | Yes | **Yes (Core)** | Quality gates, INP (not FID) CWV thresholds, retired-schema rules, and SpamBrain safety. | **Kept:** Unique value per URL, static HTML first, no fabricated traffic metrics. |
| `seo-plan` | Yes | **Yes (Core)** | Multi-phase cluster rollout: MantraPDF (Phase 1) → AartiPDF (Phase 2) → BhajanPDF + Puja Kit (Phase 3). | **Kept:** Phased launch per tenant rather than publishing hundreds of thin pages simultaneously. |
| `seo-schema` | Yes | **Yes (Core)** | Emits `WebSite`, `Article`, `WebApplication` (on `*-pdf` & `/booklet-builder`), `CollectionPage`/`ItemList`, and `BreadcrumbList` per tenant. | **2026 Compliance:** Google retired `FAQPage` rich results on May 7, 2026 and `HowTo` in Sep 2023. Visible Q&A remains in semantic HTML without relying on retired rich-result schemas. |
| `seo-hreflang` | Yes | **Yes (Architecture)** | Checked ISO 639-1 / ISO 15924 rules. | **Decision:** All 4 languages live on one canonical URL (`/[slug]`) in SSR HTML, so we do **not** emit `hreflang` pointing to `?lang=` query params. |
| `seo-programmatic` | Yes | **Yes (Guardrail)** | Enforces >=40% unique content and guards against **Scaled Content Abuse** & **Link Spam** across the 3-domain cluster. | **Critical Rule:** Because the 3 sites share one monorepo (`packages/*`), each domain MUST have distinct editorial intros, distinct domain-specific tools (Avartan vs. Sequence Bundler vs. Satsang TOC), and zero footer link rings. |
| `seo-sxo` | Yes | **Yes** | Matches SERP intent immediately above the fold: `/[slug]` opens straight into the reader + Avartan/Aarti controls; `/[slug]-pdf` opens straight into the live A4 PDF preview + Download CTA. | **Kept:** Utility above the fold; ritual/science/FAQ context below a `1px` hairline. |
| `seo-geo` | Yes | **Yes** | Direct 40–60 word answers below the fold (*"How many Avartans of Ganpati Atharvashirsha are recited?"*), structured tables, and search-vs-training `robots.txt` bot split. | **Kept:** High-citability passage formatting and authoritative origin citations. |
| `seo-agentic` | Yes | **Yes** | P0 accessibility tree (`aria-label` on Bell, Conch, `+1 Avartan`, Sandhya toggle), `CLS = 0.000`, static HTML text availability, `llms.txt` (P1), and real `404.html` per site. | **Deferred:** WebMCP evaluated post-Phase 3 for `/booklet-builder`. |
| `seo-technical` & `seo-sitemap` | Yes | **Yes** | Per-tenant canonical URLs, per-tenant `sitemap.xml`, shared `quality-guardian.mjs` & `check-budget.mjs` CI checks. | **Kept:** Automated gates run on all 3 builds in CI. |
| `seo-content` & `seo-content-brief` | Yes | **Yes** | Prevents thin pages on `/deity/*`, `/festival/*`, and `*-pdf`. Requires authentic verified Devanagari scripts and non-templated descriptions. | **Kept:** Every `*-pdf` page pairs the live Typst preview with bespoke print/ritual guidance. |
| `seo-cluster` | Yes | **Phases 2–4** | Plans intra-site hub-and-spoke linking (`/deity/ganesh` ↔ `/ganpati-atharvashirsha` ↔ `/ganpati-atharvashirsha-pdf`) and clean cross-site Puja Kit touchpoints. | **Deferred SERP Census:** Run `toytools/seo-engine/` intent checks before expanding long-tail pages. |
| `seo-images` | Reference | **Phases 1–3** | Minimal geometric SVG iconography (Diya, Ghanti, Shankh, Mala beads) and optional `1200×630` OG preview cards with explicit dimensions. | **Kept:** Zero heavy decorative stock photos. |
| `seo-google` & `seo-bing` | Reference | **Post-Launch** | Track 3 separate GSC & Bing Webmaster properties for indexation, CWV (`LCP`, `INP`, `CLS`), and query fit. | **Not executed yet:** Domains not live. |
| `scroll-craft`, `teardown`, `seo-ecommerce`, `seo-local`, `seo-maps`, `seo-ahrefs`, `seo-dataforseo`, `seo-firecrawl`, `seo-matomo`, `seo-profound`, `seo-seranking`, `seo-competitor-pages`, `seo-drift` | Checked | **Excluded** | Wrong product domain or unconnected external SaaS APIs (`seo-drift` usable post-launch per domain). | Intentionally omitted. |
