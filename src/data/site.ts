export const SITE_CONFIG = {
  domainKey: 'mantrapdf' as const,
  brandName: 'MantraPDF',
  canonicalOrigin: 'https://mantrapdf.in',
  tagline: 'Distraction-free Vedic mantras, stotras, Avartan counter & crisp vector PDFs.',
  description:
    'Read Vedic mantras, stotras, and suktas in Hindi, Marathi, Hinglish, and English with an interactive 11x/21x/108x Avartan counter and instant client-side Devanagari vector PDFs.',
  authorName: 'Atharva Mahamuni',
  authorHandle: '@athmatwt',
  gtmTagId: 'GTM-W9P2L53Q',
  siblings: {
    aartipdf: {
      name: 'AartiPDF.in',
      url: 'https://aartipdf.in/',
      tagline: 'Daily Aartis, Chalisas & Puja Sequence PDFs',
    },
    bhajanpdf: {
      name: 'BhajanPDF.in',
      url: 'https://bhajanpdf.in/',
      tagline: 'Sant Vani Abhangs, Bhajans & Satsang Songbooks',
    },
  },
} as const;
