# 05 — Cross-Site Linking, SEO, GEO & Agentic Readiness

## 1. Cross-Site Connection & Link-Spam Safety Guardrails

Because `MantraPDF.com`, `AartiPDF.com`, and `BhajanPDF.com` share one monorepo and cross-link via *"Complete Your Puja Kit"*, we enforce strict rules so Google's **SpamBrain** and **Link Spam / Scaled Content Abuse** systems never treat the cluster as an artificial link network or thin-site ring:

### Allowed Cross-Site Pattern
1. **Contextual "Complete Your Puja Kit" Module Only:**
   - Appears strictly **below the main devotional text** and inside the **post-PDF-download confirmation drawer** on relevant pages (e.g., on `mantrapdf.com/ganpati-atharvashirsha`, recommending `aartipdf.com/sukhkarta-dukhharta` and `aartipdf.com/jai-ganesh-deva`).
2. **Functional `?kit=` Handoff:**
   - Clicking **"+ Add to Puja Kit"** or **"Open Combined PDF in AartiPDF"** passes `?kit=ganpati-atharvashirsha,sukhkarta-dukhharta` to `/booklet-builder`, where the shared `packages/content` registry assembles the combined vector PDF client-side.
3. **Hard Guardrails Against Link-Spam Flags:**
   - **Zero site-wide cross-domain footer or header link rings.** Navigation menus stay strictly inside each domain's own content.
   - **No keyword-stuffed exact-match anchors** across domains (use natural utility labels such as *"Pair with Sukhkarta Dukhharta on AartiPDF"* or *"Combine Mantra + Aarti PDF"*).
   - **Add `rel="noopener"`** (and optionally `rel="nofollow"` on utility `?kit=` handoff buttons if desired, keeping editorial contextual references sparse and natural).
   - **Genuine Per-Domain Differentiation:** Each domain has distinct homepage copy, distinct primary tools (Avartan Counter vs. Puja Sequence Bundler vs. Satsang Songbook TOC), and distinct metadata patterns—never 3 cloned templates with swapped nouns.

---

## 2. Single-Canonical 4-Language Indexing (`seo-hreflang`)

- Every `/[slug]` and `/[slug]-pdf` page renders all 4 languages (`hi`, `mr`, `hinglish`, `en`) in the initial static HTML on **one clean canonical URL** (`https://<domain>/<slug>`).
- No `?lang=mr` query-string canonical splits and no broken `hreflang` loops.
- `inLanguage: ["hi", "mr", "en"]` declared cleanly in `Article` JSON-LD.

---

## 3. Structured Data (`seo-schema` — 2026 Rules)

| Route | JSON-LD Types | Notes |
|---|---|---|
| `/` | `WebSite` (`SearchAction`), `Organization` / `Person` (`Atharva Mahamuni`, `@athmatwt`) | Per-domain entity identity |
| `/[slug]` | `Article` (`headline`, `inLanguage`, `author`/`editor`, `datePublished`, `dateModified`), `BreadcrumbList` | Visible ritual/Avartan Q&A in semantic HTML; **do not** rely on retired `FAQPage` (May 2026) or `HowTo` (Sep 2023) SERP rich results |
| `/[slug]-pdf` & `/booklet-builder` | `WebApplication` (`applicationCategory: "UtilitiesApplication"`, `offers: { price: "0" }`), `BreadcrumbList` | Accurately describes client-side vector PDF generation |
| `/deity/*` & `/festival/*` | `CollectionPage`, `ItemList`, `BreadcrumbList` | Real `<a href>` links to domain items |

---

## 4. Search Experience (SXO), GEO & Agentic Discovery

- **Above-the-Fold Intent Match (`seo-sxo`):**
  - `/[slug]` opens immediately with title, 4-language tabs, Avartan/Aarti controls, and prayer verses—never buried under long preambles.
  - `/[slug]-pdf` opens immediately with the live A4 SVG preview, Paper Theme selector, and `Download Vector PDF` CTA.
- **GEO Direct-Answer Blocks (`seo-geo`):**
  - Below a `1px` hairline divider: *"When & How to Recite"* opening with a concise 40–60 word direct answer (including the *Phalashruti* 11x/21x rule on `MantraPDF`), structured metadata table, and acoustic/breathwork wellness notes.
- **AI Crawler Policy (`robots.txt` per tenant):**
  - Allow search & citation crawlers (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Applebot`).
  - Disallow training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`) + `Content-Signal: search=yes, ai-input=yes, ai-train=no`.
- **Standard Discovery Files (per tenant):** `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `ai.txt`, `ai.json`, `robots-ai.txt`, `brand.txt`, `faq-ai.txt`, `identity.json`, and `404.html`.
- **Zero Client Analytics Trackers:** Measurement via Google Search Console & Bing Webmaster Tools (1 property per domain), keeping all 3 sites genuinely tracker-free.
