export interface SlugRedirect {
  fromSlug: string;
  toPath: string;
  label: string;
}

export const SITE_SLUG_REDIRECTS: SlugRedirect[] = [
  { fromSlug: 'ganpati-atharvashirsha', toPath: '/ganpati-atharvashirsha-pdf', label: 'Ganpati Atharvashirsha' },
  { fromSlug: 'ganesh-atharvashirsha', toPath: '/ganpati-atharvashirsha-pdf', label: 'Ganpati Atharvashirsha' },
  { fromSlug: 'ganesh-atharvashirsha-pdf', toPath: '/ganpati-atharvashirsha-pdf', label: 'Ganpati Atharvashirsha PDF' },
  { fromSlug: 'atharvashirsha', toPath: '/ganpati-atharvashirsha-pdf', label: 'Ganpati Atharvashirsha' },
  { fromSlug: 'gayatri-mantra', toPath: '/gayatri-mantra-pdf', label: 'Gayatri Mantra' },
  { fromSlug: 'savitri-mantra', toPath: '/gayatri-mantra-pdf', label: 'Gayatri Mantra' },
  { fromSlug: 'mahamrityunjaya-mantra', toPath: '/mahamrityunjaya-mantra-pdf', label: 'Mahamrityunjaya Mantra' },
  { fromSlug: 'maha-mrityunjaya-mantra', toPath: '/mahamrityunjaya-mantra-pdf', label: 'Mahamrityunjaya Mantra' },
  { fromSlug: 'sankatnashan-ganesh-stotra', toPath: '/sankatnashan-ganesh-stotra-pdf', label: 'Sankatnashan Ganesh Stotra' },
  { fromSlug: 'sankat-nashan-ganesh-stotra', toPath: '/sankatnashan-ganesh-stotra-pdf', label: 'Sankatnashan Ganesh Stotra' },
  { fromSlug: 'sri-suktam', toPath: '/sri-suktam-pdf', label: 'Sri Suktam' },
  { fromSlug: 'shri-suktam', toPath: '/sri-suktam-pdf', label: 'Sri Suktam' },
  { fromSlug: 'shri-suktam-pdf', toPath: '/sri-suktam-pdf', label: 'Sri Suktam PDF' },
  { fromSlug: 'lakshmi-suktam', toPath: '/sri-suktam-pdf', label: 'Sri Suktam' },
  { fromSlug: 'mahalakshmi-ashtakam', toPath: '/mahalakshmi-ashtakam-pdf', label: 'Mahalakshmi Ashtakam' },
  { fromSlug: 'namastestu-mahamaye', toPath: '/mahalakshmi-ashtakam-pdf', label: 'Namastestu Mahamaye' },
  { fromSlug: 'sankat-mochan-hanuman-ashtak', toPath: '/sankat-mochan-hanuman-ashtak-pdf', label: 'Sankat Mochan Hanuman Ashtak' },
  { fromSlug: 'hanuman-ashtak-pdf', toPath: '/sankat-mochan-hanuman-ashtak-pdf', label: 'Hanuman Ashtak PDF' },
  { fromSlug: 'booklet', toPath: '/booklet-builder', label: 'Mantra Booklet Builder' },
  { fromSlug: 'guide', toPath: '/guides', label: 'Mantra Guides' },
];

export const CLIENT_LEGACY_REDIRECTS: Record<string, string> = {
  '/deity': '/',
  '/festival': '/',
  '/en': '/',
  ...Object.fromEntries(SITE_SLUG_REDIRECTS.map((r) => [`/${r.fromSlug}`, r.toPath])),
};

export const CROSS_SITE_HINT_SLUGS: Record<string, string> = {
  'sukhkarta-dukhharta': 'https://aartipdf.in/sukhkarta-dukhharta-ganpati-aarti-pdf/',
  'sukhkarta-dukhharta-ganpati-aarti-pdf': 'https://aartipdf.in/sukhkarta-dukhharta-ganpati-aarti-pdf/',
  'ganesh-ji-ki-aarti-pdf': 'https://aartipdf.in/ganesh-ji-ki-aarti-pdf/',
  'durga-mata-ki-aarti-pdf': 'https://aartipdf.in/durga-mata-ki-aarti-pdf/',
  'lavthavti-vikrala-shiv-aarti-pdf': 'https://aartipdf.in/lavthavti-vikrala-shiv-aarti-pdf/',
  'shiv-ji-ki-aarti-pdf': 'https://aartipdf.in/shiv-ji-ki-aarti-pdf/',
  'mantra-pushpanjali-pdf': 'https://aartipdf.in/mantra-pushpanjali-pdf/',
  'hanuman-ji-ki-aarti-pdf': 'https://aartipdf.in/hanuman-ji-ki-aarti-pdf/',
  'hanuman-chalisa-pdf': 'https://aartipdf.in/hanuman-chalisa-pdf/',
  'laxmi-ji-ki-aarti-pdf': 'https://aartipdf.in/laxmi-ji-ki-aarti-pdf/',
  'aarti-kunj-bihari-ki-pdf': 'https://aartipdf.in/aarti-kunj-bihari-ki-pdf/',
  'om-jai-jagdish-hare-pdf': 'https://aartipdf.in/om-jai-jagdish-hare-pdf/',
  'jai-ambe-gauri-aarti-pdf': 'https://aartipdf.in/jai-ambe-gauri-aarti-pdf/',
  haripath: 'https://bhajanpdf.in/haripath-abhang-pdf/',
  'haripath-abhang-pdf': 'https://bhajanpdf.in/haripath-abhang-pdf/',
  'sundar-te-dhyan-abhang-pdf': 'https://bhajanpdf.in/sundar-te-dhyan-abhang-pdf/',
  'achyutam-keshavam-bhajan-pdf': 'https://bhajanpdf.in/achyutam-keshavam-bhajan-pdf/',
  'vaishnava-jana-to-bhajan-pdf': 'https://bhajanpdf.in/vaishnava-jana-to-bhajan-pdf/',
  'shri-krishna-govind-hare-murari-pdf': 'https://bhajanpdf.in/shri-krishna-govind-hare-murari-pdf/',
};
