import type { DevotionalDocument } from '../../types/devotional';

export const mahamrityunjayaMantra: DevotionalDocument = {
  id: 'mantra-mahamrityunjaya',
  domain: 'mantrapdf',
  slug: 'mahamrityunjaya-mantra',
  pdfSlug: 'mahamrityunjaya-mantra-pdf',
  aliases: ['tryambakam yajamahe', 'rudra mantra', 'shiva maha mantra'],
  category: 'mantra',
  originLanguage: 'sa',
  deitySlugs: ['shiva'],
  festivalSlugs: ['mahashivratri'],
  dayOfWeek: ['monday', 'saturday'],
  titles: {
    hi: 'महामृत्युंजय मंत्र',
    mr: 'महामृत्युंजय मंत्र',
    hinglish: 'Mahamrityunjaya Mantra',
    en: 'Mahamrityunjaya Mantra — Rigveda 7.59.12',
  },
  seoDescriptions: {
    main: 'Read Mahamrityunjaya Mantra (Om Tryambakam Yajamahe) in Hindi, Marathi, Hinglish, and English with Samasa breakdown, Bhavarth, and 108x Japa counter.',
    pdf: 'Download crisp vector Mahamrityunjaya Mantra PDF with 108-Mala Japa tracker grid in Hindi, Marathi, Hinglish, or bilingual A4 format.',
  },
  supportsAvartanCounter: true,
  defaultAvartanTargets: [1, 11, 21, 108],
  composer: 'Maharshi Vashishtha (Rigveda 7.59.12)',
  recitationMinutes: 1,
  segments: [
    {
      id: 'mm-main',
      label: 'Tryambakam Mantra (Rigveda 7.59.12)',
      sectionType: 'moola_mantra',
      hi: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥',
      mr: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥',
      hinglish:
        'Om Tryambakam yajamahe sugandhim pushtivardhanam,\nUrvarukam-iva bandhanan-mrityor-mukshiya ma-amritat.',
      en: 'Om. We worship the Three-Eyed One (Lord Shiva), fragrant and nourishing all beings. Like a ripened cucumber effortlessly released from its vine, may we be liberated from fear and mortality, never parted from immortality.',
      samasaBreakdown: 'त्रि + अम्बकम् · पुष्टि + वर्धनम् · बन्धनात् + मृत्योः + मुक्षीय + मा + अमृतात्',
      bhavarth_hi:
        'हम तीन नेत्रों वाले भगवान शिव की उपासना करते हैं जो जीवन में सुगंध और पुष्टि बढ़ाते हैं; जैसे पका फल बिना कष्ट के बेल से अलग होता है, वैसे ही वे हमें भय और बंधन से मुक्त कर अमृतत्व प्रदान करें।',
      bhavarth_mr:
        'जगाला सुगंध व पुष्टी देणाऱ्या त्र्यंबक शिवाची आम्ही उपासना करतो; ज्याप्रमाणे पिकलेले फळ देठापासून सहज सुटते, तसे आम्हाला मृत्युभयापासून मुक्त करून अमृतत्वाचा बोध देवो.',
      glossary: [
        { term: 'त्र्यम्बकं', meaning: 'The Three-Eyed Lord Shiva (witness of past, present, future)', transliteration: 'Tryambakam' },
        { term: 'उर्वारुकमिव', meaning: 'Like a ripened melon/cucumber detaching naturally', transliteration: 'Urvarukam-iva' },
      ],
    },
  ],
  ritualContext: {
    whenToRecite:
      'Chanted during Monday Shiva puja, Pradosh, Mahashivratri, and prayers for healing, calm, and inner resilience.',
    avartanRuleNote:
      'Use 11x, 21x, or 108x Japa mode for calm paced repetitions; pause briefly at the mid-line pause after "pushtivardhanam".',
    traditionalSequenceNextSlug: 'gayatri-mantra',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'lavthavti-vikrala',
        label: 'Pair with Lavthavti Vikrala (Shiv Aarti) on AartiPDF.in',
        url: 'https://aartipdf.in/lavthavti-vikrala',
      },
      {
        domain: 'aartipdf',
        slug: 'om-jai-shiv-omkara',
        label: 'Pair with Om Jai Shiv Omkara on AartiPDF.in',
        url: 'https://aartipdf.in/om-jai-shiv-omkara',
      },
    ],
    scienceAndMindfulnessNote:
      'Long resonant vowel endings ("yajamahe", "pushtivardhanam", "ma-amritat") promote slow nasal breathing and calm sympathetic nervous system arousal.',
    sourceNote: 'Rigveda Mandala 7, Sukta 59, Mantra 12.',
  },
  qa: [
    {
      question: 'What does "ma-amritat" mean at the end of Mahamrityunjaya Mantra?',
      answer:
        'It means "do not separate us from immortality (amritat)" — asking for liberation from fear and bondage without losing spiritual awareness.',
    },
  ],
};
