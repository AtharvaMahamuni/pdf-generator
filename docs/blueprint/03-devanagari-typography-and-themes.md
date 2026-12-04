# 03 — Devanagari Typography, Font Stack & Themes

Devanagari characters hang downward from a continuous top horizontal bar (*Shirorekha*) and stack upper/lower vowel signs (*matras*) and conjunct ligatures. Applying standard Latin CSS (`line-height: 1.4`, positive `letter-spacing`, system fallback fonts, and pure `#ffffff`/`#000000` contrast) fractures words, clips *matras*, and degrades readability.

All three sites in `pdf-generator` share one typography and theme token layer in `packages/core-ui/styles/`.

---

## 1. Script-Aware Devanagari Rules

1. **Preserve the *Shirorekha* (`letter-spacing: normal`):**
   - Never apply positive or negative `letter-spacing` to Devanagari body text or Devanagari headings (`[lang="hi"]`, `[lang="mr"]`, `[lang="sa"]`). Even `+0.01em` breaks the continuous *Shirorekha* into dashes.
2. **Prevent *Matra* & Conjunct Collisions (`line-height: 1.75–1.85`):**
   - Upper vowel marks (`े`, `ै`, `ो`, `ौ`, `ं`, `ँ`, `र्`) and lower conjuncts (`ु`, `ू`, `ृ`, `्`, `द्ध`, `ट्ट`) require **`line-height: 1.82`** on devotional verses and **`1.4`** on Devanagari headings, with `overflow: visible` on verse lines.
3. **Hindi / Sanskrit vs. Marathi (*Balbodh*) Localization (`lang` Attribute):**
   - Marathi *Balbodh* uses distinct regional glyph forms (`ळ`, vertical conjuncts, `ल`, `श`, eyelash *ra*). Every verse container MUST declare `lang="mr"`, `lang="hi"`, or `lang="sa"` so browsers and Typst activate OpenType `locl` glyph tables accurately.
4. **Optical Size Parity Across All 4 Tabs:**
   - Because Devanagari appears ~10–15% smaller than Latin at equal `px`, `.verse-deva` uses `1.1875rem` (~19px) while `.verse-latin` uses `1.0625rem` (~17px), scaled proportionally via `--reader-scale` (`अ− / अ+`).
5. **Sanskrit Samasa & Swara Clarity (`MantraPDF.com`):**
   - Support optional Vedic *Anudatta* (`॒`) / *Svarita* (`॑`) marks cleanly in `Tiro Devanagari Hindi` / `Noto Serif Devanagari` without clipping beneath lines, plus syllable-hyphenated Hinglish (`oṃ bhadraṃ kar-ṇe-bhiḥ śṛ-ṇu-yā-ma...` or readable phonetic spacing) for complex compounds.

---

## 2. Self-Hosted Font Stack

Zero third-party font CDN requests (supports offline temple use and strict privacy):

| Role | Font Family | Package / Source | Purpose |
|---|---|---|---|
| **Latin UI, Hinglish & English** | **Inter** | `@fontsource/inter` (400, 500, 600) | `DESIGN.md` open-source substitute for CursorGothic; weight `400` display with `-0.02em` Latin tracking. |
| **Counters, Timings & Metadata** | **JetBrains Mono** | `@fontsource/jetbrains-mono` (400, 500) | Avartan counter (`04 / 21`), recitation times, Tithi tags, keyboard shortcuts (`Cmd+K`). |
| **Devanagari Editorial Serif (Hindi & Sanskrit)** | **Tiro Devanagari Hindi** | `@fontsource/tiro-devanagari-hindi` (400, 400i) | Murty Classical Library literary serif; luminous counters and crisp Vedic/Sanskrit diacritic clearance. |
| **Devanagari Editorial Serif (Marathi *Balbodh*)** | **Tiro Devanagari Marathi** | `@fontsource/tiro-devanagari-marathi` (400, 400i) | Modeled on Nirnaya Sagar Press Marathi metal type; authentic vertical Marathi conjuncts for *Sukhkarta Dukhharta*, *Haripath*, and *Abhangs*. |
| **Devanagari UI & Large-Print Sans Option** | **Noto Sans Devanagari** | `@fontsource/noto-sans-devanagari` (400, 500, 600) | Compact Hindi/Marathi UI pills + user-selectable **"Classic Serif / Clean Sans"** toggle for senior-friendly large print. |

*(Phase 1–3 PDF Engine embeds the matching `.ttf` files of `Tiro Devanagari Hindi`, `Tiro Devanagari Marathi`, `Noto Sans Devanagari`, and `Inter` inside the lazy-loaded Typst WASM Worker so web reading and printed PDFs match typographically.)*

---

## 3. Themes Aligned with `DESIGN.md`

Strictly follows workspace [`DESIGN.md`](file:///home/atharva-mahamuni/Desktop/project/DESIGN.md): warm cream floor, warm near-black ink, Cursor Orange `#f54e00` reserved scarcely for primary CTAs (`Complete Avartan (+1)`, `Download Vector PDF`, `Start Puja`), `1px` hairlines, zero drop shadows.

### Theme 1: `Prabhat` (Default Morning / Editorial Cream)
- `--color-canvas`: `#f7f7f4` (Warm cream page floor)
- `--color-canvas-soft`: `#fafaf7` (Panchang strip, Phalashruti subtle background, Bhavarth drawer)
- `--color-surface-card`: `#ffffff` (Verse cards, customizer sheet, `1px solid #e6e5e0`)
- `--color-ink`: `#26251e` (Devanagari verses & display headings — `~13.5:1` contrast on cream)
- `--color-body`: `#52504a` (Bhavarth & ritual copy — `>= 7.5:1` contrast)
- `--color-muted`: `#5a574f` (Verse numbers, Avartan hints — `>= 6.1:1` WCAG AA safe)
- `--color-hairline`: `#e6e5e0` | `--color-hairline-strong`: `#cfcdc4`
- `--color-primary`: `#f54e00` | `--color-primary-cta`: `#c43d00` (`>= 5.1:1` with `#ffffff` text) | `--color-primary-ink`: `#b83a00`
- `--color-semantic-success`: `#1f8a65` (Wake Lock active, Avartan complete)

### Theme 2: `Sandhya` (Evening Puja / Low-Light Temple Mode)
Avoids pure `#ffffff` on `#000000` OLED halation that causes thin Devanagari *matras* to bloom/blur in dim rooms:
- `--color-canvas`: `#141310` (Deep warm charcoal)
- `--color-canvas-soft`: `#1a1915`
- `--color-surface-card`: `#1f1d18`
- `--color-ink`: `#edeae0` (Warm parchment ivory — `~14:1` contrast, zero halation)
- `--color-body`: `#b8b4a6` | `--color-muted`: `#9a9689`
- `--color-hairline`: `#2e2b24` | `--color-hairline-strong`: `#454138`
- `--color-primary`: `#f56a24` (Diya-ember orange, `>= 5.8:1` on `#141310`)

### Theme 3: PDF Paper Themes (Typst Vector PDF Templates)
1. **Temple Manuscript:** Subtle warm-toned preview border, classic geometric corner motifs in vector paths, traditional sacred invocation header (e.g., `॥ श्री गणेशाय नमः ॥`), and hairline stanza dividers.
2. **Minimal Ink-Saving Print:** Crisp `#ffffff` floor, `#1a1916` text, zero fills/borders—optimized for economical home inkjet/laser printing.
3. **Large-Print Senior Edition:** Expanded `15pt–16pt` Devanagari with `1.85` line-height, clean single-column layout, and high-legibility spacing.
