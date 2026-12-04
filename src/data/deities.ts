import type { DeityMeta } from '../types/devotional';

export const DEITIES: DeityMeta[] = [
  {
    slug: 'ganesh',
    name: {
      hi: 'श्री गणेश',
      mr: 'श्री गणेश',
      en: 'Lord Ganesha',
    },
    summary:
      'Vedic Ganapati Atharvashirsha and Sankatnashan Stotra with authentic 11x / 21x Avartan Phalashruti loop tracking and printable A4 sheets.',
    recommendedDay: 'Tuesday & Chaturthi',
  },
  {
    slug: 'shiva',
    name: {
      hi: 'भगवान शिव',
      mr: 'भगवान शिव',
      en: 'Lord Shiva',
    },
    summary:
      'Mahamrityunjaya Mantra and Shiva stotras formatted for calm breath-paced 11x / 108x Japa and crisp Hindi, Marathi, Hinglish, and English print.',
    recommendedDay: 'Monday & Pradosh',
  },
  {
    slug: 'devi',
    name: {
      hi: 'देवी / माँ लक्ष्मी',
      mr: 'देवी / श्री महालक्ष्मी',
      en: 'Devi & Mahalakshmi',
    },
    summary:
      'Rigvedic Shri Suktam and Gayatri Mantra (Savitur / Gayatri Devi) with syllable-segmented Hinglish pronunciation and bilingual PDF layouts.',
    recommendedDay: 'Friday & Purnima',
  },
];

export function getDeityBySlug(slug: string): DeityMeta | undefined {
  return DEITIES.find((d) => d.slug === slug);
}
