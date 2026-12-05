import type { DevotionalDocument } from '../../types/devotional';

export const gayatriMantra: DevotionalDocument = {
  id: 'mantra-gayatri',
  domain: 'mantrapdf',
  slug: 'gayatri-mantra-pdf',
  aliases: ['gayatri mantra pdf', 'savitri mantra', 'om bhur bhuvah svah'],
  category: 'mantra',
  originLanguage: 'sa',
  deitySlugs: ['devi'],
  festivalSlugs: ['mahashivratri'],
  dayOfWeek: ['sunday', 'thursday'],
  titles: {
    hi: 'गायत्री मंत्र',
    mr: 'गायत्री मंत्र',
    hinglish: 'Gayatri Mantra (Om Bhur Bhuvah Svah)',
    en: 'Gayatri Mantra PDF: Rigveda 3.62.10',
  },
  seoTitles: {
    en: 'Gayatri Mantra PDF: Meaning, Which Veda, Lyrics & 108x Japa | MantraPDF',
    hi: 'गायत्री मंत्र PDF: हिंदी अर्थ, किस वेद से है व १०८ जप चार्ट | MantraPDF',
    mr: 'गायत्री मंत्र मराठी PDF: अर्थ व १०८ जप तक्ता | MantraPDF',
    hinglish: 'Gayatri Mantra in Hindi, Hinglish Meaning & 108x PDF Download | MantraPDF',
  },
  seoDescriptions: {
    en: 'Read and download Gayatri Mantra PDF (Om Bhur Bhuvah Svah) in Hindi, Marathi, Hinglish, and English with simple meaning, Rigveda 3.62.10 context, and 108x Japa tracker.',
    hi: 'गायत्री मंत्र (ॐ भूर्भुवः स्वः) हिंदी व संस्कृत अर्थ, ऋग्वेद मंडल संदर्भ और १०८ जप काउंटर के साथ वेक्टर PDF डाउनलोड करें।',
    mr: 'गायत्री मंत्र मराठी अर्थ, अचूक उच्चार आणि १०८ जप माला तक्त्यासह वाचा व PDF डाउनलोड करा.',
    hinglish: 'Gayatri Mantra lyrics in Hindi, English meaning aur free 108x Japa PDF download karein.',
  },
  supportsAvartanCounter: true,
  defaultAvartanTargets: [1, 11, 21, 108],
  composer: 'Brahmarshi Vishwamitra (Rigveda 3.62.10)',
  recitationMinutes: 1,
  segments: [
    {
      id: 'gayatri-main',
      label: 'Moola Mantra (Rigveda 3.62.10)',
      sectionType: 'moola_mantra',
      hi: 'ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
      mr: 'ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
      hinglish:
        'Om Bhur Bhuvah Svah,\nTat-savitur varenyam bhargo devasya dhimahi,\nDhiyo yo nah prachodayat.',
      en: 'Om. Through the three planes of existence (earth, atmosphere, and luminous heaven), we meditate upon the supreme, adorable radiance of the Divine Creator Savitur; may That illumine and inspire our intellect.',
      samasaBreakdown: 'तत् + सवितुः + वरेण्यम् · भर्गः + देवस्य + धीमहि · धियः + यः + नः',
      bhavarth_hi:
        'हम प्राणस्वरूप, दुःखनाशक, सुखस्वरूप और तेजोमय परमात्मा के श्रेष्ठ प्रकाश का ध्यान करते हैं; वे हमारी बुद्धि को सन्मार्ग की ओर प्रेरित करें।',
      bhavarth_mr:
        'भूर्भुवः स्वः या तीन लोकांत व्याप्त सविता देवाच्या वंदनीय तेजाचे आम्ही ध्यान करतो; ते आमच्या बुद्धीला सन्मार्गाची प्रेरणा देवो.',
      glossary: [
        { term: 'सवितुर्वरेण्यं', meaning: 'Most adorable radiance of Savitur (the Divine Light)', transliteration: 'Savitur-varenyam' },
        { term: 'प्रचोदयात्', meaning: 'May inspire, impel, and illumine', transliteration: 'Prachodayat' },
      ],
    },
  ],
  ritualContext: {
    whenToRecite:
      'Recited at sunrise (Pratah Sandhya), noon, or sunset in sets of 11, 21, or 108 repetitions using a Mala or mental count.',
    avartanRuleNote:
      'Ideal for 108x Japa mode. Tap "+1" per round or keep the A4 108-Mala tracker grid alongside your seat.',
    traditionalSequenceNextSlug: 'mahamrityunjaya-mantra-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta-ganpati-aarti-pdf',
        label: 'Pair with Morning Ganpati Aarti',
        url: 'https://atharvamahamuni.github.io/pdf-booklet-maker/sukhkarta-dukhharta-ganpati-aarti-pdf/',
      },
      {
        domain: 'bhajanpdf',
        slug: 'haripath-abhang-pdf',
        label: 'Read Sant Haripath',
        url: 'https://atharvamahamuni.github.io/pdf-print-studio/haripath-abhang-pdf/',
      },
    ],
    scienceAndMindfulnessNote:
      'Composed in the 24-syllable Gayatri Chhanda (three 8-syllable padas), the meter naturally paces diaphragmatic breathing and anchors attention.',
    sourceNote: 'Rigveda Mandala 3, Sukta 62, Mantra 10.',
  },
  qa: [
    {
      question: 'Which Veda and Mandala is the Gayatri Mantra from?',
      answer:
        'The Savitri Gayatri Mantra (Om Bhur Bhuvah Svah, Tat Savitur Varenyam) comes from Rigveda Mandala 3, Sukta 62, Verse 10 (Rigveda 3.62.10). It is also preserved in the Shukla Yajurveda and Samaveda traditions.',
    },
    {
      question: 'Who composed the Gayatri Mantra and which deity is it dedicated to?',
      answer:
        'Brahmarshi Vishwamitra is the seer (Rishi) of this Vedic hymn, composed in the 24-syllable Gayatri meter. The mantra honors Savitur, the radiant creative source of spiritual light and intellect, contemplated alongside Goddess Gayatri.',
    },
    {
      question: 'What is the simple meaning of Gayatri Mantra in English and Hindi?',
      answer:
        'Across earth, sky, and heavens (Bhur, Bhuvah, Svah), the mantra prays: "We meditate upon the supreme radiance of the Creator (Savitur); may that light enlighten and guide our intellect (buddhi) toward clarity and right action."',
    },
    {
      question: 'How many times and when should Gayatri Mantra be chanted?',
      answer:
        'Common daily counts are 11, 21, 24, or one full 108-bead mala during morning Sandhya, noon, or dusk. Use the PDF Customizer below to print a 108-japa check sheet for focused practice.',
    },
  ],
};
