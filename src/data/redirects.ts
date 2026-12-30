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
  { fromSlug: 'mahalakshmi-ashtakam', toPath: '/', label: 'Mahalakshmi Ashtakam' },
  { fromSlug: 'mahalakshmi-ashtakam-pdf', toPath: '/', label: 'Mahalakshmi Ashtakam PDF' },
  { fromSlug: 'namastestu-mahamaye', toPath: '/', label: 'Namastestu Mahamaye' },
  { fromSlug: 'sankat-mochan-hanuman-ashtak', toPath: '/', label: 'Sankat Mochan Hanuman Ashtak' },
  { fromSlug: 'sankat-mochan-hanuman-ashtak-pdf', toPath: '/', label: 'Sankat Mochan Hanuman Ashtak PDF' },
  { fromSlug: 'hanuman-ashtak-pdf', toPath: '/', label: 'Hanuman Ashtak PDF' },
  { fromSlug: 'booklet', toPath: '/booklet-builder', label: 'Mantra Booklet Builder' },
  { fromSlug: 'guide', toPath: '/guides', label: 'Mantra Guides' },
];

export const CLIENT_LEGACY_REDIRECTS: Record<string, string> = {
  '/deity': '/',
  '/festival': '/',
  '/en': '/',
  ...Object.fromEntries(SITE_SLUG_REDIRECTS.map((r) => [`/${r.fromSlug}`, r.toPath])),
};
