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
    guideNote:
      'Traditional Sankashti Chaturthi worship follows four simple steps before Chandrodaya (moonrise): Ganpati Puja with durva grass, 11 or 21 Avartans of Ganpati Atharvashirsha (Phalashruti on the final round only), Sankatnashan Ganesh Stotra, and Aarti.',
    quickTable: {
      caption: 'Sankashti Chaturthi Recitation Schedule',
      headers: ['Step', 'Prayer', 'Recommended Count'],
      rows: [
        ['1', 'Ganpati Atharvashirsha', '11 or 21 Avartans (Phalashruti on final round)'],
        ['2', 'Sankatnashan Ganesh Stotra', '1 or 11 readings'],
        ['3', 'Ganpati Aarti (AartiPDF.in)', 'Sukhkarta Dukhharta + Mantra Pushpanjali'],
      ],
    },
    qa: [
      {
        question: 'What is the proper Phalashruti rule for 21 Avartans on Sankashti Chaturthi?',
        answer:
          'Recite the Shanti Mantra and Verses 1 through 10 on rounds 1 to 20, ending at Shri Varadamurtaye Namah, and recite the full Phalashruti only once at the end of the 21st round.',
      },
      {
        question: 'Can I download one combined Sankashti Chaturthi PDF booklet?',
        answer:
          'Yes. Click Bundle Puja PDF above to generate an A4 PDF containing Ganpati Atharvashirsha, Sankatnashan Ganesh Stotra, and a 21-Avartan tick grid.',
      },
    ],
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
    guideNote:
      'Across Mondays, Pradosh Vrat, and Mahashivratri four-prahar worship, keep japa unhurried with clear pronunciation and print a 108-japa tally sheet when reciting with family.',
    qa: [
      {
        question: 'How many Mahamrityunjaya repetitions are customary on Mahashivratri?',
        answer:
          'Many devotees perform one or more full 108-count Rudraksha mala cycles during Mahashivratri night or Pradosh dusk, followed by Shiv Aarti.',
      },
    ],
  },
  {
    slug: 'diwali-lakshmi-puja',
    name: {
      hi: 'दीपावली लक्ष्मी पूजन',
      mr: 'दिवाळी लक्ष्मीपूजन',
      en: 'Diwali & Friday Lakshmi Puja',
    },
    summary:
      'Begin with Ganpati Atharvashirsha followed by the 16 Riks of Rigvedic Sri Suktam and Mahalakshmi Ashtakam for auspicious household recitation.',
    recommendedSlugs: ['ganpati-atharvashirsha-pdf', 'sri-suktam-pdf', 'mahalakshmi-ashtakam-pdf'],
    guideNote:
      'Diwali Lakshmi Pujan traditionally begins by invoking Lord Ganesha (Ganpati Atharvashirsha) for clear beginnings before reciting Rigvedic Sri Suktam and Mahalakshmi Ashtakam with a lit ghee diya.',
    quickTable: {
      caption: 'Diwali & Friday Lakshmi Puja Recitation Table',
      headers: ['Step', 'Hymn', 'Key Rule'],
      rows: [
        ['1', 'Ganpati Atharvashirsha', '1 or 11 Avartans at the start of puja'],
        ['2', 'Sri Suktam (16 Verses)', '1 or 11 cycles before Goddess Mahalakshmi diya'],
        ['3', 'Mahalakshmi Ashtakam', '11 verses concluding with Laxmi Ji Ki Aarti on AartiPDF.in'],
      ],
    },
    qa: [
      {
        question: 'Why is Ganpati Atharvashirsha recited before Sri Suktam on Diwali?',
        answer:
          'Hindu ritual tradition invokes Lord Ganesha (Prathama Pujya) first at any puja before offering Sri Suktam and Mahalakshmi Ashtakam to Maa Mahalakshmi.',
      },
    ],
  },
  {
    slug: 'hanuman-jayanti',
    name: {
      hi: 'हनुमान जयंती / मंगलवार',
      mr: 'हनुमान जयंती / मंगळवार',
      en: 'Hanuman Jayanti & Tuesdays',
    },
    summary:
      'Recite Sankatnashan Ganesh Stotra followed by Goswami Tulsidas’s Sankat Mochan Hanuman Ashtak, then pair with Hanuman Chalisa on AartiPDF.in.',
    recommendedSlugs: ['sankatnashan-ganesh-stotra-pdf', 'sankat-mochan-hanuman-ashtak-pdf'],
    guideNote:
      'On Tuesdays, Saturdays, and Hanuman Jayanti, combine Sankatnashan Ganesh Stotra with Sankat Mochan Hanuman Ashtak before singing Hanuman Ji Ki Aarti.',
    qa: [
      {
        question: 'Can I combine Sankat Mochan Hanuman Ashtak with Hanuman Chalisa?',
        answer:
          'Yes. Read Sankat Mochan Hanuman Ashtak here and pair with Hanuman Chalisa & Hanuman Ji Ki Aarti via our cross-site Booklet Builder.',
      },
    ],
  },
];

export function getFestivalBySlug(slug: string): FestivalMeta | undefined {
  return FESTIVALS.find((f) => f.slug === slug);
}
