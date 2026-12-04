export interface VaarSuggestion {
  dayIndex: number;
  dayName: string;
  deityFocus: string;
  title: string;
  slugs: string[];
  festivalSlug?: string;
}

export const VAAR_SUGGESTIONS: VaarSuggestion[] = [
  {
    dayIndex: 0,
    dayName: 'Sunday (Ravivar)',
    deityFocus: 'Surya & Gayatri Upasana',
    title: 'Morning Gayatri Sadhana',
    slugs: ['gayatri-mantra-pdf', 'ganpati-atharvashirsha-pdf'],
  },
  {
    dayIndex: 1,
    dayName: 'Monday (Somvar)',
    deityFocus: 'Lord Shiva',
    title: 'Somvar Shiva Japa Sequence',
    slugs: ['mahamrityunjaya-mantra-pdf', 'gayatri-mantra-pdf'],
    festivalSlug: 'mahashivratri',
  },
  {
    dayIndex: 2,
    dayName: 'Tuesday (Mangalvar)',
    deityFocus: 'Lord Ganesha',
    title: 'Mangalvar 21-Avartan Ganesh Path',
    slugs: ['ganpati-atharvashirsha-pdf', 'sankatnashan-ganesh-stotra-pdf'],
    festivalSlug: 'sankashti-chaturthi',
  },
  {
    dayIndex: 3,
    dayName: 'Wednesday (Budhvar)',
    deityFocus: 'Lord Ganesha & Buddhi',
    title: 'Budhvar Ganesh & Stotra Sequence',
    slugs: ['ganpati-atharvashirsha-pdf', 'sankatnashan-ganesh-stotra-pdf'],
    festivalSlug: 'sankashti-chaturthi',
  },
  {
    dayIndex: 4,
    dayName: 'Thursday (Guruvar)',
    deityFocus: 'Guru & Vedic Wisdom',
    title: 'Guruvar Gayatri & Sri Suktam',
    slugs: ['gayatri-mantra-pdf', 'sri-suktam-pdf'],
  },
  {
    dayIndex: 5,
    dayName: 'Friday (Shukravar)',
    deityFocus: 'Maa Mahalakshmi',
    title: 'Shukravar Sri Suktam Sequence',
    slugs: ['ganpati-atharvashirsha-pdf', 'sri-suktam-pdf'],
    festivalSlug: 'diwali-lakshmi-puja',
  },
  {
    dayIndex: 6,
    dayName: 'Saturday (Shanivar)',
    deityFocus: 'Protection & Peace',
    title: 'Shanivar Sankatnashan & Mrityunjaya',
    slugs: ['sankatnashan-ganesh-stotra-pdf', 'mahamrityunjaya-mantra-pdf'],
  },
];

export function resolveTodayPanchang(date = new Date()) {
  const vaar = VAAR_SUGGESTIONS[date.getDay()] ?? VAAR_SUGGESTIONS[5];
  return {
    heading: `${vaar.dayName} · ${vaar.deityFocus}`,
    subtitle: `${vaar.title} — read across 4 scripts or bundle into an A4 PDF.`,
    slugs: vaar.slugs,
    festivalUrl: vaar.festivalSlug ? `/festival/${vaar.festivalSlug}` : '/booklet-builder',
  };
}
