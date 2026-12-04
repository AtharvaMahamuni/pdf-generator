# pdf-generator — Master Product & Architecture Blueprint

**Cluster Domains:** `https://mantrapdf.com` · `https://aartipdf.com` · `https://bhajanpdf.com`  
**Repository:** `AtharvaMahamuni/pdf-generator` (Single Monorepo, 3 Independent Astro Projects)  
**Target Stack:** Astro (Static Output) · npm Workspaces (Node `>= 22`) · Vanilla TypeScript · Web Audio API · Typst WASM · PWA  
**Author:** Atharva Mahamuni (`@athmatwt`)  
**Planning Date:** 2026-12-04  

> This directory is the complete planning and architectural specification for the 3-Site Devotional PDF Utility Cluster. It does not scaffold application code yet. Execution follows the strict phased plan in [`06-phased-roadmap-and-architecture.md`](06-phased-roadmap-and-architecture.md).

---

## 1. Cluster Scope & Domain Boundaries

| Site | Workspace App | Primary Focus | Flagship Differentiator | Rollout Phase |
|---|---|---|---|---|
| **MantraPDF.com** | `apps/mantrapdf` | Vedic Mantras, Upanishadic Suktas, Stotras, Kavachas | **Avartan Counter (`1x / 11x / 21x / 108x`)** with *Phalashruti* round logic + printable tick-box grid + Swara/Samasa guide | **Phase 1 (Flagship)** |
| **AartiPDF.com** | `apps/aartipdf` | Daily & Festival Aartis and Chalisas | **Puja Sequence Bundler** (ordered ritual booklet) + **Deity Variant Tabs** | **Phase 2** |
| **BhajanPDF.com** | `apps/bhajanpdf` | Bhajans, Sant Vani Abhangs, Kirtans, Vrat Kathas | **Auto-Indexed Satsang Songbook Generator** (Cover Page + TOC for 3+ items) + Sant/Raga/Taal metadata | **Phase 3** |

*Explicit Exclusion:* **`YantraPDF.com` is excluded** from this roadmap. `DomainKey` and taxonomy schemas remain cleanly typed so future extensions don't require breaking migrations, without shipping any Yantra routes or UI now.

---

## 2. Blueprint Modules

| Document | Scope |
|---|---|
| This file | Executive summary, 3-project cluster boundaries, decisions that must not drift |
| [`01-audit-and-skills.md`](01-audit-and-skills.md) | Workspace audit, npm workspaces choice, and full Skills Specification Matrix |
| [`02-monorepo-taxonomy-and-schema.md`](02-monorepo-taxonomy-and-schema.md) | Monorepo layout (`apps/*` + `packages/*`), canonical URL structure across all 3 sites, `DevotionalDocument` & `TextSegment` TypeScript schemas |
| [`03-devanagari-typography-and-themes.md`](03-devanagari-typography-and-themes.md) | Devanagari font stack (`Tiro Devanagari Hindi`, `Tiro Devanagari Marathi`, `Noto Sans Devanagari`, `Inter`, `JetBrains Mono`), CSS rules, `Prabhat` & `Sandhya` themes, PDF paper styles |
| [`04-shared-engines-avartan-and-pdf.md`](04-shared-engines-avartan-and-pdf.md) | 4-language SSR switcher, Teleprompter + Wake Lock + Ghanti/Shankh Web Audio, **Avartan Counter (*Phalashruti* logic)**, **Satsang Songbook TOC**, **Typst WASM Vector PDF Engine**, and Panchang curation |
| [`05-cross-linking-seo-and-geo.md`](05-cross-linking-seo-and-geo.md) | Cross-site "Complete Your Puja Kit" linking & `?kit=` handoff, SpamBrain/link-scheme safety guardrails, single-canonical 4-lang SSR, 2026 JSON-LD, AI discovery files |
| [`06-phased-roadmap-and-architecture.md`](06-phased-roadmap-and-architecture.md) | Phased execution roadmap (Phase 0 → Phase 4), performance & gzip budgets, Vitest + Playwright + axe-core + Devanagari PDF verification gates |

---

## 3. Decisions That Must Not Drift

1. **One Monorepo, Three Separate Astro Projects:** `apps/mantrapdf`, `apps/aartipdf`, and `apps/bhajanpdf` build and deploy independently to their own domains (`mantrapdf.com`, `aartipdf.com`, `bhajanpdf.com`) while sharing `packages/content`, `packages/core-ui`, `packages/pdf-engine`, and `packages/panchang`.
2. **All 4 Languages in Initial HTML:** Every `/[slug]` route renders `hi`, `mr`, `hinglish`, and `en` in static SSR HTML so all four script/transliteration intents are indexed on the canonical URL, with `<100ms` client-side tab switching.
3. **True OpenType Shaping in Vector PDFs:** Never ship broken Devanagari conjuncts or reordered *matras* from `pdf-lib`/`pdfmake`. Client-side vector PDFs use **Typst WASM (`@myriaddreamin/typst.ts`)** in a lazy-loaded Web Worker with embedded Devanagari `.ttf` fonts.
4. **Authentic *Phalashruti* Loop Logic:** On `MantraPDF.com`, multi-avartan mode (`11x`, `21x`) must clearly distinguish `main_text` / `moola_mantra` (repeated every round) from `phalashruti` (dimmed/collapsed during rounds `1..N-1` and highlighted on round `N`).
5. **`DESIGN.md` + Devanagari Discipline:** Warm cream `#f7f7f4` (`Prabhat`) + warm charcoal `#141310` (`Sandhya`), Cursor Orange `#f54e00` / `#c43d00` used scarcely, `1px` hairlines, zero drop shadows, `line-height: 1.82` and `letter-spacing: normal` on Devanagari, explicit `lang="hi|mr|sa"`.
6. **SEO-Safe Cross-Linking Only:** Cross-domain links live strictly inside contextual *"Complete Your Puja Kit"* modules and `?kit=` PDF handoffs—never site-wide footer link rings or keyword-stuffed anchor exchanges.
