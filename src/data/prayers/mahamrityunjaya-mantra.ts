import type { DevotionalDocument } from '../../types/devotional';

export const mahamrityunjayaMantra: DevotionalDocument = {
  id: 'mantra-mahamrityunjaya',
  domain: 'mantrapdf',
  slug: 'mahamrityunjaya-mantra-pdf',
  aliases: ['mahamrityunjaya mantra pdf', 'tryambakam yajamahe', 'shiva mantra'],
  category: 'mantra',
  originLanguage: 'sa',
  deitySlugs: ['shiva'],
  festivalSlugs: ['mahashivratri'],
  dayOfWeek: ['monday', 'saturday'],
  titles: {
    hi: 'महामृत्युंजय मंत्र',
    mr: 'महामृत्युंजय मंत्र',
    hinglish: 'Mahamrityunjaya Mantra (Om Tryambakam)',
    en: 'Mahamrityunjaya Mantra PDF — Rigveda 7.59.12',
  },
  seoTitles: {
    en: 'Mahamrityunjaya Mantra PDF — Lyrics, Meaning & 108x Japa | MantraPDF',
    hi: 'महामृत्युंजय मंत्र PDF (हिंदी अर्थ व १०८ जप काउंटर) | MantraPDF',
    mr: 'महामृत्युंजय मंत्र मराठी PDF (अर्थ व जप काउंटर) | MantraPDF',
    hinglish: 'Mahamrityunjaya Mantra PDF in Hinglish & Hindi (108x Japa) | MantraPDF',
  },
  seoDescriptions: {
    en: 'Read and download Mahamrityunjaya Mantra PDF (Om Tryambakam Yajamahe) in Hindi, Marathi, Hinglish, and English with Samasa guide and 108x Japa counter.',
    hi: 'महामृत्युंजय मंत्र (ॐ त्र्यम्बकं यजामहे) हिंदी अर्थ, उच्चारण व १०८ जप काउंटर सहित पढ़ें व वेक्टर PDF डाउनलोड करें।',
    mr: 'महामृत्युंजय मंत्र मराठी अर्थ, शुद्ध देवनागरी पाठ व १०८ जप तक्त्यासह डाउनलोड करा.',
    hinglish: 'Mahamrityunjaya Mantra (Om Tryambakam Yajamahe) lyrics aur PDF Hinglish aur Hindi meaning ke saath download karein.',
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
    traditionalSequenceNextSlug: 'gayatri-mantra-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'lavthavti-vikrala-shiv-aarti-pdf',
        label: 'Pair with Lavthavti Vikrala (Marathi Shiv Aarti)',
        url: 'https://atharvamahamuni.github.io/pdf-booklet-maker/lavthavti-vikrala-shiv-aarti-pdf/',
      },
      {
        domain: 'aartipdf',
        slug: 'shiv-ji-ki-aarti-pdf',
        label: 'Pair with Shiv Ji Ki Aarti (Om Jai Shiv Omkara)',
        url: 'https://atharvamahamuni.github.io/pdf-booklet-maker/shiv-ji-ki-aarti-pdf/',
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
