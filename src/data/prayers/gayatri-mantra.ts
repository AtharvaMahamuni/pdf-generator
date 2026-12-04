import type { DevotionalDocument } from '../../types/devotional';

export const gayatriMantra: DevotionalDocument = {
  id: 'mantra-gayatri',
  domain: 'mantrapdf',
  slug: 'gayatri-mantra',
  pdfSlug: 'gayatri-mantra-pdf',
  aliases: ['savitri mantra', 'om bhur bhuvah svah'],
  category: 'mantra',
  originLanguage: 'sa',
  deitySlugs: ['devi'],
  festivalSlugs: ['mahashivratri'],
  dayOfWeek: ['sunday', 'thursday'],
  titles: {
    hi: 'गायत्री मंत्र',
    mr: 'गायत्री मंत्र',
    hinglish: 'Gayatri Mantra (Savitur)',
    en: 'Gayatri Mantra — Rigveda 3.62.10',
  },
  seoDescriptions: {
    main: 'Chant Gayatri Mantra in Hindi, Marathi, Hinglish, and English with syllable-by-syllable Samasa pronunciation, Bhavarth, and 11x/21x/108x Japa counter.',
    pdf: 'Download vector Gayatri Mantra PDF with 108-Mala Japa tick-box grid in Hindi, Marathi, Hinglish, or bilingual A4 layout.',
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
    traditionalSequenceNextSlug: 'mahamrityunjaya-mantra',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta',
        label: 'Pair with Morning Aarti on AartiPDF.in',
        url: 'https://aartipdf.in/sukhkarta-dukhharta',
      },
      {
        domain: 'bhajanpdf',
        slug: 'haripath',
        label: 'Read Sant Haripath on BhajanPDF.in',
        url: 'https://bhajanpdf.in/haripath',
      },
    ],
    scienceAndMindfulnessNote:
      'Composed in the 24-syllable Gayatri Chhanda (three 8-syllable padas), the meter naturally paces diaphragmatic breathing and anchors attention.',
    sourceNote: 'Rigveda Mandala 3, Sukta 62, Mantra 10.',
  },
  qa: [
    {
      question: 'How many times is Gayatri Mantra chanted daily?',
      answer:
        'Common daily counts are 11, 21, or one full Mala of 108 repetitions during morning Sandhya.',
    },
  ],
};
