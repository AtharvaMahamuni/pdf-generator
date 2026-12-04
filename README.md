# pdf-generator

Client-side Typst WebAssembly vector PDF generator and 4-script Indic/Devanagari document reader powering `mantrapdf.in`.

## Features
- **OpenType Devanagari Vector PDFs:** Compiles selectable, print-ready A4 PDFs in the browser via Typst WASM (`@myriaddreamin/typst.ts`) with embedded `Noto Serif Devanagari` and `Noto Sans Devanagari` fonts.
- **4-Language SSR Switching:** Instant client-side switching across Hindi (`hi`), Marathi (`mr` *Balbodh*), Romanized Hinglish, and English.
- **Interactive Loop & Print Grids:** Multi-round (`1x / 11x / 21x / 108x`) counter state machine and printable tick-box tracker grids.
- **Zero-Telemetry Static Build:** Astro static output deployed via GitHub Pages.
