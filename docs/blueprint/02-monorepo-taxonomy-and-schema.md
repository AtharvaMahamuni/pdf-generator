# 02 — Monorepo Architecture, URL Taxonomy & Unified Schema

## 1. Single-Repository Layout (`npm` Workspaces)

One Git repository (`pdf-generator`) builds and deploys three completely independent Astro static websites (`apps/mantrapdf`, `apps/aartipdf`, `apps/bhajanpdf`) powered by shared internal packages (`packages/*`).

```text
pdf-generator/
├── package.json                         # Root npm workspaces: ["apps/*", "packages/*"]
├── .github/workflows/
│   ├── ci.yml                           # Typecheck, Vitest, Playwright, budget & SEO gates across all apps
│   ├── deploy-mantrapdf.yml             # Builds apps/mantrapdf -> mantrapdf.com
│   ├── deploy-aartipdf.yml              # Builds apps/aartipdf -> aartipdf.com
│   └── deploy-bhajanpdf.yml             # Builds apps/bhajanpdf -> bhajanpdf.com
├── docs/blueprint/                      # Architecture & product specs (Phase 0 - DONE)
├── packages/
│   ├── content/                         # Unified DevotionalDocument[] & TextSegment[] registry
│   │   ├── src/types.ts                 # DomainKey, TextSegment, DevotionalDocument, PujaKit schemas
│   │   ├── src/deities.ts               # Shared standardized deitySlugs (ganesh, shiva, devi, hanuman...)
│   │   ├── src/festivals.ts             # Shared festivalSlugs & Vaar definitions
│   │   ├── src/prayers/                 # Authoritative, verified texts tagged by domain
│   │   └── src/registry.ts              # Domain-filtered getters + cross-site ?kit= lookup helpers
│   ├── core-ui/                         # Shared Astro components, CSS tokens, & Vanilla TS engines
│   │   ├── styles/                      # tokens.css (DESIGN.md Prabhat & Sandhya), devanagari.css
│   │   ├── components/                  # TopUtilityBar, FourLangReader, AartiTeleprompter, AudioDock,
│   │   │                                # CompletePujaKitCard, SeoRitualContext, BaseLayout
│   │   └── lib/                         # lang-switcher.ts, wake-lock.ts, teleprompter.ts, audio-triggers.ts,
│   │                                    # avartan-counter.ts, search-index.ts
│   ├── pdf-engine/                      # Client-side Typst WASM vector PDF generator (Web Worker)
│   │   ├── assets/                      # Typst WASM binary + Tiro/Noto Devanagari .ttf fonts
│   │   ├── templates/                   # Single, Bilingual, Satsang Songbook (Cover+TOC), Avartan Grid
│   │   └── src/                         # typst-worker.ts, kit-assembler.ts, customizer UI component
│   └── panchang/                        # Deterministic panchang-2026-2028.json & Tithi resolver
├── scripts/
│   ├── check-budget.mjs                 # Shared gzip budget checker (accepts --app mantrapdf|aartipdf|bhajanpdf)
│   └── quality-guardian.mjs             # Shared SEO/canonical/schema/meta uniqueness checker per app
├── apps/
│   ├── mantrapdf/                       # Project 1: MantraPDF.com (Astro Static App)
│   │   ├── astro.config.ts              # site: 'https://mantrapdf.com'
│   │   ├── public/                      # CNAME, robots.txt, llms.txt, ai.json, sw.js, audio/
│   │   └── src/pages/                   # /, /[slug], /[slug]-pdf, /deity/[slug], /festival/[slug], /booklet-builder
│   ├── aartipdf/                        # Project 2: AartiPDF.com (Astro Static App)
│   │   ├── astro.config.ts              # site: 'https://aartipdf.com'
│   │   ├── public/                      # CNAME, robots.txt, llms.txt, ai.json, sw.js
│   │   └── src/pages/                   # /, /[slug], /[slug]-pdf, /deity/[slug], /festival/[slug], /booklet-builder
│   └── bhajanpdf/                       # Project 3: BhajanPDF.com (Astro Static App)
│       ├── astro.config.ts              # site: 'https://bhajanpdf.com'
│       ├── public/                      # CNAME, robots.txt, llms.txt, ai.json, sw.js
│       └── src/pages/                   # /, /[slug], /[slug]-pdf, /deity/[slug], /festival/[slug], /booklet-builder
└── tests/
    ├── unit/                            # Schema integrity, Phalashruti loop logic, Typst template tests
    └── e2e/                             # Per-app Playwright + axe-core + PDF conjunct verification
```

---

## 2. Canonical Route Structure (Consistent Across All 3 Sites)

Each Astro project builds only the documents belonging to its `domain` (`mantrapdf`, `aartipdf`, or `bhajanpdf`):

| Route | Purpose | Notes |
|---|---|---|
| `/` | Living Panchang Homepage + Today's Sequences + Domain Hero Tool/Catalog | Highlights domain-specific strength (Avartan showcase on `mantrapdf`, Puja Sequence on `aartipdf`, Satsang Songbook on `bhajanpdf`) |
| `/[slug]` | Primary Interactive Reader | All 4 languages in SSR HTML, Teleprompter, Wake Lock, Bell/Conch, Meaning toggle, domain-specific controls (e.g., Avartan Counter on `mantrapdf`, Variant Tabs on `aartipdf`, Sant/Raga metadata on `bhajanpdf`), plus *"Complete Your Puja Kit"* module below |
| `/[slug]-pdf` | Dedicated Transactional PDF Customizer & Live Preview | Targets exact-match PDF queries (`/ganpati-atharvashirsha-pdf`, `/hanuman-aarti-pdf`, `/haripath-pdf`) with real-time A4 SVG preview above the fold |
| `/deity/[deity-slug]` | Master Deity Hub | Aggregates all texts for that deity on the current domain (`/deity/ganesh`, `/deity/shiva`, `/deity/devi`, `/deity/hanuman`, `/deity/vitthal`, `/deity/vishnu`, `/deity/datta`) |
| `/festival/[festival-slug]` | Occasion / Vrat Sequence Page | Curated sequence for `sankashti-chaturthi`, `diwali`, `mahashivratri`, `navratri`, `margashirsha-guruvar`, `ganeshotsav` |
| `/booklet-builder` | Multi-Prayer Custom PDF Booklet Creator | Supports same-site bundling AND cross-domain `?kit=slug1,slug2` hydration via `packages/content` |
| `/about`, `/privacy`, `/404` | Editorial sources, zero-tracking privacy, real 404 | Per-tenant brand & domain ownership clarity |

---

## 3. Unified Data Schema (`packages/content/src/types.ts`)

Extensible for future domains while strictly shipping only the 3 active domains (`yantra` excluded from routes/UI):

```typescript
export type DomainKey = 'aartipdf' | 'bhajanpdf' | 'mantrapdf';

export type LanguageCode = 'hi' | 'mr' | 'hinglish' | 'en';

export type SegmentSectionType =
  | 'shanti_mantra'
  | 'main_text'
  | 'moola_mantra'
  | 'phalashruti'
  | 'verse';

export interface GlossaryTerm {
  term: string;
  lang: 'hi' | 'mr' | 'sa' | 'hinglish';
  meaning: string;
  transliteration?: string;
}

export interface TextSegment {
  id: string;
  label?: string;                       // e.g., "Shanti Path", "Avartan Core", "Phalashruti", "Doha 1"
  sectionType?: SegmentSectionType;
  skipInIntermediateAvartans?: boolean; // True for Phalashruti in Atharvashirsha / Stotras
  hi: string;                           // Hindi (Devanagari)
  mr: string;                           // Marathi (Devanagari)
  hinglish: string;                     // Phonetic Romanized (with Samasa syllable clarity on mantras)
  en: string;                           // English translation / meaning
  bhavarth_hi?: string;
  bhavarth_mr?: string;
  glossary?: GlossaryTerm[];
}

export interface DevotionalDocument {
  id: string;
  domain: DomainKey;
  slug: string;                         // e.g., "ganpati-atharvashirsha"
  pdfSlug: string;                      // e.g., "ganpati-atharvashirsha-pdf"
  aliases: string[];                    // e.g., ["ganesh atharvashirsha", "ganapati atharvashirsha"]
  category:
    | 'aarti'
    | 'chalisa'
    | 'bhajan'
    | 'abhang'
    | 'katha'
    | 'mantra'
    | 'stotra'
    | 'sukta';
  originLanguage: 'hi' | 'mr' | 'sa';
  deitySlugs: string[];                 // Standardized across all 3 sites
  festivalSlugs: string[];              // Standardized across all 3 sites
  dayOfWeek?: Array<
    'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'
  >;
  titles: {
    hi: string;
    mr: string;
    hinglish: string;
    en: string;
  };
  seoDescriptions: {
    main: string;
    pdf: string;
  };
  /** MantraPDF specific */
  supportsAvartanCounter?: boolean;
  defaultAvartanTargets?: number[];     // e.g., [1, 11, 21, 108]
  /** AartiPDF specific: links sibling deity variants on same domain */
  variantSlugs?: string[];
  /** BhajanPDF specific: Sant / Composer & musical cues */
  composer?: string;                    // e.g., "Sant Tukaram Maharaj", "Sant Dnyaneshwar"
  ragaTaal?: string;                    // e.g., "Bhairavi · Bhajani Theka"
  recitationMinutes: number;
  segments: TextSegment[];
  ritualContext: {
    whenToRecite: string;
    avartanRuleNote?: string;           // Explains Phalashruti rule for 11x / 21x
    traditionalSequenceNextSlug?: string;
    /** Cross-site contextual kit pairings (slugs can belong to sibling domains) */
    pujaKitPairings?: string[];         // e.g., ["sukhkarta-dukhharta", "jai-ganesh-deva"]
    scienceAndMindfulnessNote: string;
    sourceNote?: string;
  };
  /** Optional extensible hook for future domains/artifacts (unused in UI now) */
  meta?: Record<string, string | number | boolean>;
}
```

---

## 4. Launch Flagship Content Sets by Phase

### Phase 1 — `MantraPDF.com` (5 Flagship Texts)
1. `ganpati-atharvashirsha` (`supportsAvartanCounter: true`, `[1, 11, 21, 108]`, full `shanti_mantra` → `main_text` → `moola_mantra` → `phalashruti` segmentation)
2. `gayatri-mantra` (`supportsAvartanCounter: true`, `[1, 11, 21, 108]`)
3. `mahamrityunjaya-mantra` (`supportsAvartanCounter: true`, `[1, 11, 21, 108]`)
4. `shri-suktam` (`supportsAvartanCounter: true`, `[1, 11, 21]`, Vedic Rigvedic Phalashruti segmentation)
5. `sankatnashan-ganesh-stotra` (`supportsAvartanCounter: true`, `[1, 11, 21]`, Narada Purana *Phalashruti* loop)

### Phase 2 — `AartiPDF.com` (6 Flagship Texts + Variant Tabs)
1. `sukhkarta-dukhharta` (Ganesh — Marathi variant) ↔ `jai-ganesh-deva` (Ganesh — Hindi variant)
2. `lavthavti-vikrala` (Shiv — Marathi) ↔ `om-jai-shiv-omkara` (Shiv — Hindi)
3. `hanuman-chalisa` + `aarti-kije-hanuman-lala-ki`
4. `durge-durghat-bhari` ↔ `ambe-tu-hai-jagdambe-kali` (Durga/Devi)
5. `om-jai-jagdish-hare` / `om-jai-lakshmi-mata` (Lakshmi/Vishnu)
6. `mantra-pushpanjali` + `karpoor-gauram` (Closing sequence essentials)

### Phase 3 — `BhajanPDF.com` (Flagship Songbook & Kathas)
1. `haripath` (Sant Dnyaneshwar — multi-abhang structured booklet)
2. `tukaram-abhang-sangraha` (e.g., *Vithu Mauli Tu*, *Sundar Te Dhyan*, *Bhetilagi Jiva*)
3. `satyanarayan-katha` (Full 5-Adhyaya structured Katha reader & printable booklet)
4. `margashirsha-guruvar-katha` (Mahalakshmi Vrat Katha — Marathi & Hindi)
5. Classic Bhajans (*Achyutam Keshavam*, *Payoji Maine Ram Ratan*, *Vaishnava Jana To*)
