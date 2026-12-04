# 04 — Shared Engines, Avartan Counter & Client-Side Vector PDF

## 1. 4-Language Instant Switcher (SSR-Safe)

- **Tabs:** `हिंदी` (`hi`) · `मराठी` (`mr`) · `Hinglish` (`hinglish`) · `English` (`en`).
- **Initial Server HTML:** All 4 versions of every `TextSegment` render into static HTML inside `[data-lang="hi|mr|hinglish|en"]` elements.
- **Zero-Reload Switching (`<16ms`):** Clicking a language tab updates `data-active-lang` on the reader root and persists `ab_lang` in `localStorage`. CSS hides inactive language nodes visually while keeping all 4 scripts crawlable in raw HTML.
- **Default Language Resolution:** `localStorage` preference → fallback to `doc.originLanguage === 'mr' ? 'mr' : 'hi'`.

---

## 2. Hands-Free Recitation & Audio Utilities

Shared across all 3 sites via `packages/core-ui`:
1. **Auto-Scroll Teleprompter (`teleprompter.ts`):**
   - `requestAnimationFrame` delta-time scroller with speeds `1x`, `1.5x`, `2x`.
   - Manual scroll/touch immediately pauses auto-scroll rather than fighting the reader's thumb.
   - Respects `prefers-reduced-motion: reduce` by offering stanza-by-stanza step advance instead of continuous scrolling.
2. **Screen Wake Lock (`wake-lock.ts`):**
   - Engages `navigator.wakeLock.request('screen')` whenever teleprompter or Avartan Counter is active, with automatic `visibilitychange` re-acquisition.
3. **Acoustic Triggers (`audio-triggers.ts`):**
   - Tactile buttons in the floating dock for **Ghanti** (temple bell) and **Shankh** (conch) using Web Audio API (`AudioContext` + `GainNode` smooth attack/decay, compact `.opus`/`.mp3` stems + procedural bell harmonic fallback). Never autoplays on load.
   - Subtle haptic pulse (`navigator.vibrate?.(18)`) on mobile devices where supported.
4. **Typography Controls:**
   - Instant `अ− / अ+` scale (`0.875x` to `1.5x`), Classic Serif / Clean Sans toggle, and `Sandhya` low-light mode toggle.

---

## 3. Domain-Specific Engines

### 3.1 `MantraPDF.com` — Interactive Avartan Counter (*Phalashruti* Loop Logic)

Texts like **Ganpati Atharvashirsha** and **Sankatnashan Ganesh Stotra** are traditionally chanted `11x` or `21x` (*Avartans*). Crucially, **the *Phalashruti* (concluding verses) is skipped on rounds `1` through `N-1` and recited ONLY on the final round (`N`)**.

#### State Machine & UI (`packages/core-ui/lib/avartan-counter.ts`)
- **Mode Selector Pill:** `1x (Single)` | `11x Avartan` | `21x Avartan` | `108x Japa` (defaults derived from `doc.defaultAvartanTargets`).
- **Visual Segment Markers:**
  - `shanti_mantra` / `main_text` / `moola_mantra`: Badged `[Main Text — Repeat Every Avartan]`.
  - `phalashruti` (`skipInIntermediateAvartans: true`): Badged `[Phalashruti — Recite Only on Final Avartan]`.
- **Dynamic Round Behavior:**
  - **Rounds `1` to `N - 1`:** *Phalashruti* segments automatically dim (`opacity: 0.42`) and collapse cleanly behind an expandable *"Skipped until Final Avartan (Round N)"* summary bar so the reader stops cleanly at the *Moola Mantra* and hits next round without confusion.
  - **Final Round (`current === target`):** *Phalashruti* expands automatically with a calm Cursor Orange hairline indicator (`"Final Avartan — Recite Phalashruti Now"`).
- **Thumb-Friendly Action Dock:**
  - Live `JetBrains Mono` progress (`Avartan 04 / 21`) + accessible `aria-live="polite"` status.
  - Large `48px+` thumb-zone **`Complete Avartan (+1)`** button (`#f54e00` / `#c43d00`), optional gentle bell chime + haptic tap on each increment, and automatic scroll-to-top of `main_text` when starting the next round!
  - `Save / Reset` state persisted in `localStorage` (`ab_avartan_<slug>`) so accidental phone refreshes mid-puja never lose the count.
- **Pronunciation & Swara Guide:**
  - Toggleable **Word-by-Word / Samasa Breakdown** showing clear hyphenated syllables in Hinglish/English for long Sanskrit compounds.

### 3.2 `AartiPDF.com` — Puja Sequence Bundler & Variant Tabs
- **Deity Variant Tabs:** Unified switching between regional classics on `/[slug]` (e.g., *Sukhkarta Dukhharta* [Marathi] ↔ *Jai Ganesh Deva* [Hindi]; *Lavthavti Vikrala* ↔ *Om Jai Shiv Omkara*).
- **Puja Sequence Bundler:** Pre-ordered ritual stacking (*Ganpati Aarti → Main Deity Aarti → Karpoor Gauram → Mantra Pushpanjali*) playable in a continuous guided view or exported as one sequenced PDF booklet.

### 3.3 `BhajanPDF.com` — Auto-Indexed Satsang Songbook & Katha Reader
- **Satsang Songbook Auto-Index:** Whenever `3+` Bhajans or Abhangs are bundled in `/booklet-builder`, `packages/pdf-engine` automatically prepends a **Cover Page + Auto-Numbered Table of Contents (Index)** with page numbers for Bhajan Mandal / Satsang groups.
- **Metadata & Study:** Displays `Sant / Composer` (Sant Tukaram, Sant Dnyaneshwar, Meera Bai), `Raga / Taal` notes, and verse-by-verse *Bhavarth*.

---

## 4. Client-Side Vector PDF Engine (`packages/pdf-engine`)

### Why Typst WASM (`@myriaddreamin/typst.ts`) Is Required
`pdf-lib`, `pdfkit`, and `pdfmake` do not execute OpenType `GSUB`/`GPOS` shaping—causing detached *matras*, misplaced short-*i* (`ि`), and broken Devanagari conjuncts (`क्ष`, `द्ध`, `र्‍य`).

### Architecture
1. **Lazy Web Worker:** Loaded ONLY on `/[slug]-pdf`, `/booklet-builder`, or when the user opens the PDF Customizer drawer (keeping core reader pages `<= 25 KB` gzipped).
2. **Embedded Fonts:** Passes `TiroDevanagariHindi-Regular.ttf`, `TiroDevanagariMarathi-Regular.ttf`, `NotoSansDevanagari-Regular.ttf`, and `Inter-Regular.ttf` into Typst's virtual FS, setting `#set text(lang: "mr")` vs `lang: "hi"` per document.
3. **Live SVG Preview + Vector Export:** Renders real-time A4 SVG preview pages above the fold in `<100ms` per option change and compiles true selectable/searchable vector PDFs on download.
4. **Customization Options Supported:**
   - **Language Layout:** Single (`hi` / `mr` / `hinglish` / `en`) OR Dual-Language (Stacked/Interleaved or 2-Column Side-by-Side).
   - **Paper Theme:** `Temple Manuscript`, `Minimal Ink-Saving Print`, `Large-Print Senior Edition`.
   - **Custom Event Header:** Optional input (*"Sharma Family Sankashti Puja"*, *"Gokuldham Society Ganeshotsav"*).
   - **Printable Avartan / Japa Tracker Grid (`MantraPDF.com`):** Checkbox appends a crisp `21-Avartan` or `108-Mala` tick-box grid at the bottom/back of the PDF.
   - **Satsang Cover + TOC (`BhajanPDF.com`):** Auto-generated when 3+ items are bundled.
   - **Cross-Site `?kit=` Hydration:** `/booklet-builder?kit=ganpati-atharvashirsha,sukhkarta-dukhharta` resolves all slugs from the shared `packages/content` registry locally in the browser and compiles one unified multi-site Puja PDF.

---

## 5. Contextual Panchang & Festival Curation (`packages/panchang`)

- Static, zero-API deterministic lookup (`panchang-2026-2028.json`) highlighting Today's Tithi/Vrat (Sankashti Chaturthi, Ekadashi, Margashirsha Guruvar, Mahashivratri) and Day of the Week (Vaar).
- One-click **"Start Sequence"** or **"Download Festival Booklet PDF"** pre-loading `/booklet-builder?kit=...`.
