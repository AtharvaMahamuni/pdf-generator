import type { SiteLocale } from '../types/devotional';

export interface VaarSuggestion {
  dayIndex: number;
  dayName: string;
  dayNameByLocale: Record<'hi' | 'mr', string>;
  deityFocus: string;
  deityFocusByLocale: Record<'hi' | 'mr', string>;
  title: string;
  slugs: string[];
  festivalSlug?: string;
}

export const VAAR_SUGGESTIONS: VaarSuggestion[] = [
  {
    dayIndex: 0,
    dayName: 'Sunday (Ravivar)',
    dayNameByLocale: { hi: 'रविवार', mr: 'रविवार' },
    deityFocus: 'Surya & Gayatri Upasana',
    deityFocusByLocale: { hi: 'सूर्य एवं गायत्री उपासना', mr: 'सूर्य व गायत्री उपासना' },
    title: 'Morning Gayatri Sadhana',
    slugs: ['gayatri-mantra-pdf', 'ganpati-atharvashirsha-pdf'],
  },
  {
    dayIndex: 1,
    dayName: 'Monday (Somvar)',
    dayNameByLocale: { hi: 'सोमवार', mr: 'सोमवार' },
    deityFocus: 'Lord Shiva',
    deityFocusByLocale: { hi: 'भगवान शिव उपासना', mr: 'भगवान शिव उपासना' },
    title: 'Somvar Shiva Japa Sequence',
    slugs: ['mahamrityunjaya-mantra-pdf', 'gayatri-mantra-pdf'],
    festivalSlug: 'mahashivratri',
  },
  {
    dayIndex: 2,
    dayName: 'Tuesday (Mangalvar)',
    dayNameByLocale: { hi: 'मंगलवार', mr: 'मंगळवार' },
    deityFocus: 'Lord Ganesha',
    deityFocusByLocale: { hi: 'श्री गणेश उपासना', mr: 'श्री गणेश उपासना' },
    title: 'Mangalvar 21-Avartan Ganesh Path',
    slugs: ['ganpati-atharvashirsha-pdf', 'sankatnashan-ganesh-stotra-pdf'],
    festivalSlug: 'sankashti-chaturthi',
  },
  {
    dayIndex: 3,
    dayName: 'Wednesday (Budhvar)',
    dayNameByLocale: { hi: 'बुधवार', mr: 'बुधवार' },
    deityFocus: 'Lord Ganesha & Buddhi',
    deityFocusByLocale: { hi: 'श्री गणेश व सद्बुद्धि उपासना', mr: 'श्री गणेश व विद्या-बुद्धी उपासना' },
    title: 'Budhvar Ganesh & Stotra Sequence',
    slugs: ['ganpati-atharvashirsha-pdf', 'sankatnashan-ganesh-stotra-pdf'],
    festivalSlug: 'sankashti-chaturthi',
  },
  {
    dayIndex: 4,
    dayName: 'Thursday (Guruvar)',
    dayNameByLocale: { hi: 'गुरुवार', mr: 'गुरुवार' },
    deityFocus: 'Guru & Vedic Wisdom',
    deityFocusByLocale: { hi: 'गुरु एवं वेद विद्या उपासना', mr: 'गुरु व श्री महालक्ष्मी उपासना' },
    title: 'Guruvar Gayatri & Sri Suktam',
    slugs: ['gayatri-mantra-pdf', 'sri-suktam-pdf'],
  },
  {
    dayIndex: 5,
    dayName: 'Friday (Shukravar)',
    dayNameByLocale: { hi: 'शुक्रवार', mr: 'शुक्रवार' },
    deityFocus: 'Maa Mahalakshmi',
    deityFocusByLocale: { hi: 'माँ महालक्ष्मी उपासना', mr: 'श्री महालक्ष्मी उपासना' },
    title: 'Shukravar Sri Suktam Sequence',
    slugs: ['ganpati-atharvashirsha-pdf', 'sri-suktam-pdf'],
    festivalSlug: 'diwali-lakshmi-puja',
  },
  {
    dayIndex: 6,
    dayName: 'Saturday (Shanivar)',
    dayNameByLocale: { hi: 'शनिवार', mr: 'शनिवार' },
    deityFocus: 'Protection & Peace',
    deityFocusByLocale: { hi: 'संकट रक्षा व शांति पाठ', mr: 'संकट निवारण व शांती पठण' },
    title: 'Shanivar Sankatnashan & Mrityunjaya',
    slugs: ['sankatnashan-ganesh-stotra-pdf', 'mahamrityunjaya-mantra-pdf'],
  },
];

export function resolveTodayPanchang(date = new Date(), locale: SiteLocale = 'en') {
  const vaar = VAAR_SUGGESTIONS[date.getDay()] ?? VAAR_SUGGESTIONS[5];
  const dayLabel =
    locale === 'hi'
      ? vaar.dayNameByLocale.hi
      : locale === 'mr'
        ? vaar.dayNameByLocale.mr
        : vaar.dayName;
  const focusLabel =
    locale === 'hi'
      ? vaar.deityFocusByLocale.hi
      : locale === 'mr'
        ? vaar.deityFocusByLocale.mr
        : vaar.deityFocus;
  return {
    heading: `${dayLabel} · ${focusLabel}`,
    subtitle: `${vaar.title}: read across 4 scripts or bundle into an A4 PDF.`,
    slugs: vaar.slugs,
    festivalUrl: vaar.festivalSlug ? `/festival/${vaar.festivalSlug}` : '/booklet-builder',
  };
}
