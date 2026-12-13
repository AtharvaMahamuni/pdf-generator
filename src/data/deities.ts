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
    guideNote:
      'Families recite Sankatnashan Ganesh Stotra before beginning daily study or work, and chant Ganpati Atharvashirsha in 1, 11, or 21 Avartans on Tuesdays and monthly Sankashti Chaturthi.',
    qa: [
      {
        question: 'In what order should Ganpati Atharvashirsha and Sankatnashan Stotra be read?',
        answer:
          'Traditional household practice reads Ganpati Atharvashirsha first (in 1, 11, or 21 Avartans, adding Phalashruti only on the final round) followed by the 8-verse Sankatnashan Ganesh Stotra and Ganpati Aarti.',
      },
      {
        question: 'Can I print both Ganesh prayers in a single Marathi or Hindi PDF?',
        answer:
          'Yes. Open Sankashti Chaturthi or our Booklet Builder to combine Ganpati Atharvashirsha and Sankatnashan Ganesh Stotra into one print-ready A4 PDF with an optional 21-Avartan tally chart.',
      },
    ],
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
    guideNote:
      'Shiva Japa centers on Mondays (Somvar), Pradosh evenings before dusk, and Mahashivratri night vigils, usually chanted slowly with a 108-bead Rudraksha mala or written tally sheet.',
    qa: [
      {
        question: 'Can Mahamrityunjaya Mantra be chanted daily at home without side effects?',
        answer:
          'Yes. Reciting Mahamrityunjaya Mantra calmly with clear pronunciation has no negative side effects and is commonly practiced every morning or gently at night for peace and strength.',
      },
      {
        question: 'How many repetitions are common on Monday and Mahashivratri?',
        answer:
          'Daily practice commonly uses 11 or 21 repetitions, while Mondays, Pradosh, and Mahashivratri use one or more full cycles of 108 Japa.',
      },
    ],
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
    guideNote:
      'Recite Sri Suktam (all 16 Rigvedic verses) on Friday mornings, Sharad Purnima, and Diwali Lakshmi Puja, and pair with dawn or noon Gayatri Mantra Japa.',
    qa: [
      {
        question: 'When is Sri Suktam usually recited for household Mahalakshmi puja?',
        answer:
          'Families recite all 16 verses of Sri Suktam on Friday mornings, Margashirsha Guruvar, full moon (Purnima) evenings, and Diwali Lakshmi Pujan in front of a lit diya.',
      },
      {
        question: 'Which Veda contains the Sri Suktam and Gayatri Mantra?',
        answer:
          'The Savitri Gayatri Mantra appears in Rigveda 3.62.10 (Mandala 3, Sukta 62), and the 16-verse Sri Suktam is preserved in the Rigveda Khilani.',
      },
    ],
  },
  {
    slug: 'hanuman',
    name: {
      hi: 'श्री हनुमान जी',
      mr: 'श्री हनुमान / मारुती',
      en: 'Lord Hanuman',
    },
    summary:
      'Sankat Mochan Hanuman Ashtak formatted with 1x/7x/11x recitation tracking and direct Tuesday pairings with Hanuman Chalisa & Hanuman Aarti on AartiPDF.in.',
    recommendedDay: 'Tuesday & Saturday',
    guideNote:
      'Tuesdays, Saturdays, and Hanuman Jayanti pair Goswami Tulsidas’s 8-verse Sankat Mochan Hanuman Ashtak with Hanuman Chalisa and Aarti Kije Hanuman Lala Ki.',
    qa: [
      {
        question: 'What is the traditional order for Sankat Mochan Hanuman Ashtak and Hanuman Chalisa?',
        answer:
          'Devotees recite Hanuman Chalisa first, follow with the 8 verses of Sankat Mochan Hanuman Ashtak, and close with Aarti Kije Hanuman Lala Ki.',
      },
    ],
  },
];

export function getDeityBySlug(slug: string): DeityMeta | undefined {
  return DEITIES.find((d) => d.slug === slug);
}
