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
    slugs: ['gayatri-mantra', 'ganpati-atharvashirsha'],
  },
  {
    dayIndex: 1,
    dayName: 'Monday (Somvar)',
    deityFocus: 'Lord Shiva',
    title: 'Somvar Shiva Japa Sequence',
    slugs: ['mahamrityunjaya-mantra', 'gayatri-mantra'],
    festivalSlug: 'mahashivratri',
  },
  {
    dayIndex: 2,
    dayName: 'Tuesday (Mangalvar)',
    deityFocus: 'Lord Ganesha',
    title: 'Mangalvar 21-Avartan Ganesh Path',
    slugs: ['ganpati-atharvashirsha', 'sankatnashan-ganesh-stotra'],
    festivalSlug: 'sankashti-chaturthi',
  },
  {
    dayIndex: 3,
    dayName: 'Wednesday (Budhvar)',
    deityFocus: 'Lord Ganesha & Buddhi',
    title: 'Budhvar Ganesh & Stotra Sequence',
    slugs: ['ganpati-atharvashirsha', 'sankatnashan-ganesh-stotra'],
    festivalSlug: 'sankashti-chaturthi',
  },
  {
    dayIndex: 4,
    dayName: 'Thursday (Guruvar)',
    deityFocus: 'Guru & Vedic Wisdom',
    title: 'Guruvar Gayatri & Suktam Sequence',
    slugs: ['gayatri-mantra', 'shri-suktam'],
  },
  {
    dayIndex: 5,
    dayName: 'Friday (Shukravar)',
    deityFocus: 'Maa Mahalakshmi',
    title: 'Shukravar Shri Suktam Sequence',
    slugs: ['ganpati-atharvashirsha', 'shri-suktam'],
    festivalSlug: 'diwali-lakshmi-puja',
  },
  {
    dayIndex: 6,
    dayName: 'Saturday (Shanivar)',
    deityFocus: 'Protection & Peace',
    title: 'Shanivar Sankatnashan & Mrityunjaya',
    slugs: ['sankatnashan-ganesh-stotra', 'mahamrityunjaya-mantra'],
  },
];

export interface SpecialTithiDate {
  dateISO: string;
  label: string;
  note: string;
  festivalSlug: string;
  slugs: string[];
}

export const SPECIAL_TITHI_DATES: SpecialTithiDate[] = [
  {
    dateISO: '2026-12-04',
    label: 'Margashirsha Krishna Ekadashi',
    note: 'Auspicious Ekadashi morning recitation — start with Ganpati Atharvashirsha & Gayatri Mantra.',
    festivalSlug: 'sankashti-chaturthi',
    slugs: ['ganpati-atharvashirsha', 'gayatri-mantra'],
  },
  {
    dateISO: '2026-12-10',
    label: 'Margashirsha Guruvar',
    note: 'Sacred Guruvar Lakshmi worship — recite Shri Suktam after Ganpati invocation.',
    festivalSlug: 'diwali-lakshmi-puja',
    slugs: ['ganpati-atharvashirsha', 'shri-suktam'],
  },
  {
    dateISO: '2026-12-27',
    label: 'Pausha Sankashti Chaturthi',
    note: 'Recite 11x or 21x Avartans of Ganpati Atharvashirsha before moonrise.',
    festivalSlug: 'sankashti-chaturthi',
    slugs: ['ganpati-atharvashirsha', 'sankatnashan-ganesh-stotra'],
  },
];

export function resolveTodayPanchang(date = new Date()): {
  heading: string;
  subtitle: string;
  slugs: string[];
  festivalUrl: string;
} {
  const iso = date.toISOString().slice(0, 10);
  const special = SPECIAL_TITHI_DATES.find((d) => d.dateISO === iso);
  if (special) {
    return {
      heading: special.label,
      subtitle: special.note,
      slugs: special.slugs,
      festivalUrl: `/festival/${special.festivalSlug}`,
    };
  }
  const vaar = VAAR_SUGGESTIONS[date.getDay()] ?? VAAR_SUGGESTIONS[1];
  return {
    heading: `${vaar.dayName} · ${vaar.deityFocus}`,
    subtitle: `${vaar.title} — ready to read or bundle into an A4 PDF.`,
    slugs: vaar.slugs,
    festivalUrl: vaar.festivalSlug ? `/festival/${vaar.festivalSlug}` : '/booklet-builder',
  };
}
