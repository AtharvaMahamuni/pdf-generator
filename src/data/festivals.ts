import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'sankashti-chaturthi',
    name: {
      hi: 'संकष्टी चतुर्थी',
      mr: 'संकष्टी चतुर्थी',
      en: 'Sankashti Chaturthi',
    },
    summary:
      'Recite Ganpati Atharvashirsha (11x or 21x Avartan) and Sankatnashan Ganesh Stotra before evening moonrise, then pair with Sukhkarta Dukhharta on AartiPDF.in.',
    recommendedSlugs: ['ganpati-atharvashirsha-pdf', 'sankatnashan-ganesh-stotra-pdf'],
  },
  {
    slug: 'mahashivratri',
    name: {
      hi: 'महाशिवरात्रि / सोमवार',
      mr: 'महाशिवरात्री / सोमवार',
      en: 'Mahashivratri & Mondays',
    },
    summary:
      'Evening and Brahma Muhurta Japa sequence centered on Mahamrityunjaya Mantra (108x) and Gayatri Mantra.',
    recommendedSlugs: ['mahamrityunjaya-mantra-pdf', 'gayatri-mantra-pdf'],
  },
  {
    slug: 'diwali-lakshmi-puja',
    name: {
      hi: 'दीपावली लक्ष्मी पूजन',
      mr: 'दिवाळी लक्ष्मीपूजन',
      en: 'Diwali & Friday Lakshmi Puja',
    },
    summary:
      'Begin with Ganpati Atharvashirsha followed by the 16 Riks of Rigvedic Sri Suktam for auspicious household recitation.',
    recommendedSlugs: ['ganpati-atharvashirsha-pdf', 'sri-suktam-pdf'],
  },
];

export function getFestivalBySlug(slug: string): FestivalMeta | undefined {
  return FESTIVALS.find((f) => f.slug === slug);
}
