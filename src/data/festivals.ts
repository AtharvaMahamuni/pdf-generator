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
    summaryByLocale: {
      hi: 'संध्या चंद्रोदय से पहले गणपति अथर्वशीर्ष (११x या २१x आवर्तन) और संकटनाशन गणेश स्तोत्र का पाठ व संयुक्त A4 PDF।',
      mr: 'चंद्रोदयापूर्वी गणपती अथर्वशीर्ष (११x किंवा २१x आवर्तन) व संकटनाशन गणेश स्तोत्राचे पठण आणि एकत्रित मराठी PDF पुस्तिका.',
    },
    recommendedSlugs: ['ganpati-atharvashirsha-pdf', 'sankatnashan-ganesh-stotra-pdf'],
    guideNote:
      'Traditional Sankashti Chaturthi worship follows four simple steps before Chandrodaya (moonrise): Ganpati Puja with durva grass, 11 or 21 Avartans of Ganpati Atharvashirsha (Phalashruti on the final round only), Sankatnashan Ganesh Stotra, and Aarti.',
    guideNoteByLocale: {
      hi: 'संकष्टी चतुर्थी पूजा में चंद्रोदय से पूर्व दूर्वा अर्पित कर गणपति अथर्वशीर्ष के ११ या २१ आवर्तन (फलश्रुति केवल अंतिम आवर्तन में), संकटनाशन स्तोत्र और आरती की जाती है।',
      mr: 'संकष्टी चतुर्थीला चंद्रोदयापूर्वी दूर्वा वाहून गणपती अथर्वशीर्षाची ११ किंवा २१ आवर्तने (फलश्रुती फक्त शेवटच्या आवर्तनात), संकटनाशन स्तोत्र व आरती केली जाते.',
    },
    quickTable: {
      caption: 'Sankashti Chaturthi Recitation Schedule',
      headers: ['Step', 'Prayer', 'Recommended Count'],
      rows: [
        ['1', 'Ganpati Atharvashirsha', '11 or 21 Avartans (Phalashruti on final round)'],
        ['2', 'Sankatnashan Ganesh Stotra', '1 or 11 readings'],
        ['3', 'Ganpati Aarti (AartiPDF.in)', 'Sukhkarta Dukhharta + Mantra Pushpanjali'],
      ],
    },
    quickTableByLocale: {
      hi: {
        caption: 'संकष्टी चतुर्थी पाठ क्रम तालिका',
        headers: ['चरण', 'स्तोत्र / मंत्र', 'पारंपरिक संख्या'],
        rows: [
          ['१', 'गणपति अथर्वशीर्ष', '११ या २१ आवर्तन (फलश्रुति केवल अंतिम आवर्तन में)'],
          ['२', 'संकटनाशन गणेश स्तोत्र', '१ या ११ पाठ'],
          ['३', 'गणपति आरती (AartiPDF.in)', 'सुखकर्ता दुखहर्ता व मंत्रपुष्पांजलि'],
        ],
      },
      mr: {
        caption: 'संकष्टी चतुर्थी पठण क्रम तक्ता',
        headers: ['पायरी', 'स्तोत्र / मंत्र', 'पठण संख्या'],
        rows: [
          ['१', 'गणपती अथर्वशीर्ष', '११ किंवा २१ आवर्तने (फलश्रुती फक्त शेवटच्या फेरीत)'],
          ['२', 'संकटनाशन गणेश स्तोत्र', '१ किंवा ११ वेळा'],
          ['३', 'गणपती आरती (AartiPDF.in)', 'सुखकर्ता दुखहर्ता व मंत्रपुष्पांजली'],
        ],
      },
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
    summaryByLocale: {
      hi: 'सोमवार, प्रदोष व महाशिवरात्रि पर महामृत्युंजय मंत्र (१०८ जप) एवं गायत्री मंत्र का संयुक्त पाठ क्रम।',
      mr: 'महाशिवरात्री, प्रदोष व सोमवारी महामृत्युंजय मंत्र (१०८ जप) व गायत्री मंत्राचे एकत्रित पठण व PDF.',
    },
    recommendedSlugs: ['mahamrityunjaya-mantra-pdf', 'gayatri-mantra-pdf'],
    guideNote:
      'Across Mondays, Pradosh Vrat, and Mahashivratri four-prahar worship, keep japa unhurried with clear pronunciation and print a 108-japa tally sheet when reciting with family.',
    guideNoteByLocale: {
      hi: 'सोमवार, प्रदोष व्रत और महाशिवरात्रि के प्रहर पूजन में बिना जल्दबाजी के शुद्ध उच्चारण के साथ १०८ जप करें और परिवार के साथ पाठ हेतु तालिका PDF प्रिंट करें।',
      mr: 'सोमवार, प्रदोष व महाशिवरात्रीच्या चार प्रहरांच्या पूजेत शांत व स्पष्ट उच्चाराने १०८ जप करावा आणि कुटुंबासोबत पठणासाठी PDF प्रत काढावी.',
    },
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
    summaryByLocale: {
      hi: 'दीपावली व शुक्रवार लक्ष्मी पूजन में पहले गणपति अथर्वशीर्ष, फिर श्री सूक्तम की १६ ऋचाएँ और महालक्ष्मी अष्टकम् का संपूर्ण पाठ क्रम।',
      mr: 'दिवाळी लक्ष्मीपूजन व शुक्रवारी प्रथम गणपती अथर्वशीर्ष, नंतर श्री सूक्ताच्या १६ ऋचा व महालक्ष्मी अष्टकम पठण क्रम आणि PDF.',
    },
    recommendedSlugs: ['ganpati-atharvashirsha-pdf', 'sri-suktam-pdf', 'mahalakshmi-ashtakam-pdf'],
    guideNote:
      'Diwali Lakshmi Pujan traditionally begins by invoking Lord Ganesha (Ganpati Atharvashirsha) for clear beginnings before reciting Rigvedic Sri Suktam and Mahalakshmi Ashtakam with a lit ghee diya.',
    guideNoteByLocale: {
      hi: 'दीपावली लक्ष्मी पूजन में सर्वप्रथम विघ्नहर्ता श्री गणेश (गणपति अथर्वशीर्ष) का स्मरण कर घी के दीपक के समक्ष ऋग्वैदिक श्री सूक्तम और महालक्ष्मी अष्टकम् का पाठ किया जाता है।',
      mr: 'दिवाळी लक्ष्मीपूजनाची सुरुवात गणपती अथर्वशीर्षाने करून त्यानंतर तुपाचा दिवा लावून श्री सूक्त व महालक्ष्मी अष्टकम् म्हटले जाते.',
    },
    quickTable: {
      caption: 'Diwali & Friday Lakshmi Puja Recitation Table',
      headers: ['Step', 'Hymn', 'Key Rule'],
      rows: [
        ['1', 'Ganpati Atharvashirsha', '1 or 11 Avartans at the start of puja'],
        ['2', 'Sri Suktam (16 Verses)', '1 or 11 cycles before Goddess Mahalakshmi diya'],
        ['3', 'Mahalakshmi Ashtakam', '11 verses concluding with Laxmi Ji Ki Aarti on AartiPDF.in'],
      ],
    },
    quickTableByLocale: {
      hi: {
        caption: 'दीपावली व शुक्रवार लक्ष्मी पूजन तालिका',
        headers: ['चरण', 'पावन स्तोत्र / मंत्र', 'मुख्य नियम'],
        rows: [
          ['१', 'गणपति अथर्वशीर्ष', 'पूजा के प्रारंभ में १ या ११ आवर्तन'],
          ['२', 'श्री सूक्तम (१६ ऋचाएँ)', 'माँ लक्ष्मी के दीपक के समक्ष १ या ११ पाठ'],
          ['३', 'महालक्ष्मी अष्टकम्', '११ श्लोक, पश्चात लक्ष्मी आरती (AartiPDF.in)'],
        ],
      },
      mr: {
        caption: 'दिवाळी व शुक्रवार लक्ष्मीपूजन पठण तक्ता',
        headers: ['पायरी', 'स्तोत्र / मंत्र', 'पठण नियम'],
        rows: [
          ['१', 'गणपती अथर्वशीर्ष', 'पूजेच्या सुरुवातीस १ किंवा ११ आवर्तने'],
          ['२', 'श्री सूक्त (१६ ऋचा)', 'महालक्ष्मीच्या दिव्यासमोर १ किंवा ११ आवर्तने'],
          ['३', 'महालक्ष्मी अष्टकम्', '११ श्लोक आणि शेवटी लक्ष्मी आरती (AartiPDF.in)'],
        ],
      },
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
    summaryByLocale: {
      hi: 'मंगलवार, शनिवार व हनुमान जयंती पर संकटनाशन गणेश स्तोत्र के पश्चात तुलसीदास रचित संकटमोचन हनुमानाष्टक का पाठ व PDF।',
      mr: 'मंगळवार, शनिवार व हनुमान जयंतीनिमित्त संकटनाशन गणेश स्तोत्रानंतर संकटमोचन हनुमानाष्टक पठण क्रम व PDF.',
    },
    recommendedSlugs: ['sankatnashan-ganesh-stotra-pdf', 'sankat-mochan-hanuman-ashtak-pdf'],
    guideNote:
      'On Tuesdays, Saturdays, and Hanuman Jayanti, combine Sankatnashan Ganesh Stotra with Sankat Mochan Hanuman Ashtak before singing Hanuman Ji Ki Aarti.',
    guideNoteByLocale: {
      hi: 'मंगलवार, शनिवार और हनुमान जयंती पर संकटनाशन गणेश स्तोत्र व संकटमोचन हनुमानाष्टक का पाठ कर हनुमान जी की आरती करना शुभ होता है।',
      mr: 'मंगळवार, शनिवार व हनुमान जयंतीला संकटनाशन गणेश स्तोत्र आणि संकटमोचन हनुमानाष्टक पठणानंतर मारुतीची आरती करावी.',
    },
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
