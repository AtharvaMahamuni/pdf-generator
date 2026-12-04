# pdf-generator — 3-Site Devotional PDF Utility Cluster

Monorepo housing three specialized, ad-free devotional reader and client-side vector PDF generator websites powered by shared core libraries, Devanagari typography standards, and a unified content registry:

1. **`apps/mantrapdf` (`MantraPDF.com`)** *(Phase 1 Flagship)* — Vedic Mantras, Stotras, and Suktas with an interactive **Avartan Counter (`1x / 11x / 21x / 108x`)** implementing authentic *Phalashruti* round logic, Swara/Samasa pronunciation guides, and printable Avartan/Mala grids.
2. **`apps/aartipdf` (`AartiPDF.com`)** *(Phase 2)* — Daily & festival Aartis and Chalisas with a **Puja Sequence Bundler** and Deity Variant Tabs.
3. **`apps/bhajanpdf` (`BhajanPDF.com`)** *(Phase 3)* — Bhajans, Sant Vani Abhangs, Kirtans, and Vrat Kathas with an **Auto-Indexed Satsang Songbook Generator** (Cover Page + numbered Table of Contents).

> **Status:** Phase 0 — Repository & Master Product Blueprint complete. No application source code scaffolded yet; implementation follows [`docs/blueprint/`](docs/blueprint/README.md).

## Shared Monorepo Architecture (`npm` Workspaces)

- `packages/content` — Unified `DevotionalDocument` & `TextSegment` registry (`hi`, `mr`, `hinglish`, `en`) + standardized `deitySlugs` and `festivalSlugs` powering cross-site Puja Kits (`?kit=`).
- `packages/core-ui` — `DESIGN.md` Prabhat & Sandhya themes, Devanagari typography CSS, 4-language SSR reader shell, teleprompter, Wake Lock, and Web Audio Ghanti/Shankh triggers.
- `packages/pdf-engine` — Client-side **Typst WASM** vector PDF compiler (Web Worker + embedded Devanagari TTFs for zero broken *matras* or conjuncts).
- `packages/panchang` — Deterministic Hindu Tithi, Vrat, and Vaar sequence catalog.

## Blueprint Documentation

Start with [`docs/blueprint/README.md`](docs/blueprint/README.md).
