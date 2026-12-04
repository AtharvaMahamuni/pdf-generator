import type { DevotionalDocument } from '../../types/devotional';

export const sankatnashanGaneshStotra: DevotionalDocument = {
  id: 'mantra-sankatnashan-ganesh-stotra',
  domain: 'mantrapdf',
  slug: 'sankatnashan-ganesh-stotra',
  pdfSlug: 'sankatnashan-ganesh-stotra-pdf',
  aliases: ['sankatnashan stotra', 'pranamya shirasa devam', 'narada purana ganesh stotra'],
  category: 'stotra',
  originLanguage: 'sa',
  deitySlugs: ['ganesh'],
  festivalSlugs: ['sankashti-chaturthi'],
  dayOfWeek: ['tuesday', 'wednesday'],
  titles: {
    hi: 'संकटनाशन गणेश स्तोत्र',
    mr: 'संकटनाशन गणेश स्तोत्र',
    hinglish: 'Sankatnashan Ganesh Stotra',
    en: 'Sankatnashan Ganesh Stotra (Narada Purana)',
  },
  seoDescriptions: {
    main: 'Read Sankatnashan Ganesh Stotra (Pranamya Shirasa Devam) in Hindi, Marathi, Hinglish, and English with 11x/21x Avartan counter and Phalashruti markers.',
    pdf: 'Download Sankatnashan Ganesh Stotra A4 vector PDF in Hindi, Marathi, Hinglish, or dual-language layout with 21-Avartan grid.',
  },
  supportsAvartanCounter: true,
  defaultAvartanTargets: [1, 11, 21],
  composer: 'Devarshi Narada (Narada Purana)',
  recitationMinutes: 2,
  segments: [
    {
      id: 'sg-1-4',
      label: 'Verses 1–4 · Twelve Sacred Names of Ganesha',
      sectionType: 'main_text',
      hi: 'नारद उवाच ।\nप्रणम्य शिरसा देवं गौरीपुत्रं विनायकम् ।\nभक्तावासं स्मरेन्नित्यमायुष्कामार्थसिद्धये ॥ १ ॥\nप्रथमं वक्रतुण्डं च एकदन्तं द्वितीयकम् ।\nतृतीयं कृष्णपिङ्गाक्षं गजवक्त्रं चतुर्थकम् ॥ २ ॥\nलम्बोदरं पञ्चमं च षष्ठं विकटमेव च ।\nसप्तमं विघ्नराजं च धूम्रवर्णं तथाष्टमम् ॥ ३ ॥\nनवमं भालचन्द्रं च दशमं तु विनायकम् ।\nएकादशं गणपतिं द्वादशं तु गजाननम् ॥ ४ ॥',
      mr: 'नारद उवाच ।\nप्रणम्य शिरसा देवं गौरीपुत्रं विनायकम् ।\nभक्तावासं स्मरेन्नित्यमायुष्कामार्थसिद्धये ॥ १ ॥\nप्रथमं वक्रतुण्डं च एकदन्तं द्वितीयकम् ।\nतृतीयं कृष्णपिङ्गाक्षं गजवक्त्रं चतुर्थकम् ॥ २ ॥\nलम्बोदरं पञ्चमं च षष्ठं विकटमेव च ।\nसप्तमं विघ्नराजं च धूम्रवर्णं तथाष्टमम् ॥ ३ ॥\nनवमं भालचन्द्रं च दशमं तु विनायकम् ।\nएकादशं गणपतिं द्वादशं तु गजाननम् ॥ ४ ॥',
      hinglish:
        'Narada uvacha:\nPranamya shirasa devam Gauriputram Vinayakam,\nBhaktavasam smaren-nityam-ayush-kamartha-siddhaye. (1)\nPrathamam Vakratundam cha Ekadantam dvitiyakam,\nTritiyam Krishnapingaksham Gajavaktram chaturthakam. (2)\nLambodaram panchamam cha shashtham Vikatam-eva cha,\nSaptamam Vighnarajam cha Dhumravarnam tathashtamam. (3)\nNavamam Bhalachandram cha dashamam tu Vinayakam,\nEkadasham Ganapatim dvadasham tu Gajananam. (4)',
      en: 'Narada said: Bowing one’s head in reverence to Lord Vinayaka, son of Gauri, remember daily His twelve sacred names for longevity, noble purpose, and fulfillment: Vakratunda, Ekadanta, Krishnapingaksha, Gajavaktra, Lambodara, Vikata, Vighnaraja, Dhumravarna, Bhalachandra, Vinayaka, Ganapati, and Gajanana.',
      samasaBreakdown: 'आयुः + काम + अर्थ + सिद्धये · कृष्ण + पिङ्ग + अक्षम् · भाल + चन्द्रम्',
      bhavarth_hi:
        'देवर्षि नारद द्वारा वर्णित श्री गणेश के बारह प्रमुख नाम — वक्रतुंड, एकदंत, कृष्णपिंगाक्ष, गजवक्त्र, लंबोदर, विकट, विघ्नराज, धूम्रवर्ण, भालचंद्र, विनायक, गणपति और गजानन।',
      bhavarth_mr:
        'नारद मुनींनी सांगितलेली श्री गणेशाची बारा नावे — यांच्या नित्य स्मरणाने आयुष्य, सत्कर्म आणि सर्व संकटांचे निवारण होते.',
      glossary: [
        { term: 'भालचन्द्रं', meaning: 'He who bears the crescent moon upon His forehead', transliteration: 'Bhalachandram' },
      ],
    },
    {
      id: 'sg-5-8-phalashruti',
      label: 'Verses 5–8 · Phalashruti (Recite on Final Avartan)',
      sectionType: 'phalashruti',
      skipInIntermediateAvartans: true,
      hi: 'द्वादशैतानि नामानि त्रिसन्ध्यं यः पठेन्नरः ।\nन च विघ्नभयं तस्य सर्वसिद्धिकरं प्रभो ॥ ५ ॥\nविद्यार्थी लभते विद्यां धनार्थी लभते धनम् ।\nपुत्रार्थी लभते पुत्रान् मोक्षार्थी लभते गतिम् ॥ ६ ॥\nजपेद्गणपतिस्तोत्रं षड्भिर्मासैः फलं लभेत् ।\nसंवत्सरेण सिद्धिं च लभते नात्र संशयः ॥ ७ ॥\nअष्टभ्यो ब्राह्मणेभ्यश्च लिखित्वा यः समर्पयेत् ।\nतस्य विद्या भवेत्सर्वा गणेशस्य प्रसादतः ॥ ८ ॥\n॥ इति श्रीनारदपुराणे संकटनाशनं नाम गणेशस्तोत्रं सम्पूर्णम् ॥',
      mr: 'द्वादशैतानि नामानि त्रिसन्ध्यं यः पठेन्नरः ।\nन च विघ्नभयं तस्य सर्वसिद्धिकरं प्रभो ॥ ५ ॥\nविद्यार्थी लभते विद्यां धनार्थी लभते धनम् ।\nपुत्रार्थी लभते पुत्रान् मोक्षार्थी लभते गतिम् ॥ ६ ॥\nजपेद्गणपतिस्तोत्रं षड्भिर्मासैः फलं लभेत् ।\nसंवत्सरेण सिद्धिं च लभते नात्र संशयः ॥ ७ ॥\nअष्टभ्यो ब्राह्मणेभ्यश्च लिखित्वा यः समर्पयेत् ।\nतस्य विद्या भवेत्सर्वा गणेशस्य प्रसादतः ॥ ८ ॥\n॥ इति श्रीनारदपुराणे संकटनाशनं नाम गणेशस्तोत्रं सम्पूर्णम् ॥',
      hinglish:
        'Dvadashaitani namani trisandhyam yah pathen-narah,\nNa cha vighna-bhayam tasya sarva-siddhi-karam prabho. (5)\nVidyarthi labhate vidyam dhanarthi labhate dhanam,\nPutrarthi labhate putran moksharthi labhate gatim. (6)\nJaped-Ganapati-stotram shadbhir-masaih phalam labhet,\nSamvatsarena siddhim cha labhate natra samshayah. (7)\nAshtabhyo brahmanebhyash-cha likhitva yah samarpayet,\nTasya vidya bhavet sarva Ganeshasya prasadatah. (8)',
      en: 'Whoever recites these twelve names at dawn, noon, and dusk is free from fear of obstacles. The student gains wisdom, the seeker of prosperity gains abundance, parents receive noble progeny, and the seeker of liberation attains the highest goal.',
      bhavarth_hi:
        'जो त्रिसंध्या में इन बारह नामों का स्मरण करता है उसे विघ्नभय नहीं रहता; विद्यार्थी को विद्या, धनार्थी को धन और मोक्षार्थी को सद्गति प्राप्त होती है।',
      bhavarth_mr:
        'त्रिकाळ या बारा नावांचे पठण करणाऱ्याला विघ्नांची भीती राहत नाही; विद्यार्थ्याला विद्या व साधकाला सद्गती प्राप्त होते.',
    },
  ],
  ritualContext: {
    whenToRecite:
      'Takes under 2 minutes; chanted morning and evening, on Sankashti Chaturthi, and before starting studies or new endeavors.',
    avartanRuleNote:
      'For 11x or 21x Avartan recitation, repeat Verses 1–4 across each round and conclude with Verses 5–8 (Phalashruti) on the final round.',
    traditionalSequenceNextSlug: 'ganpati-atharvashirsha',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta',
        label: 'Follow with Sukhkarta Dukhharta on AartiPDF.in',
        url: 'https://aartipdf.in/sukhkarta-dukhharta',
      },
      {
        domain: 'aartipdf',
        slug: 'mantra-pushpanjali',
        label: 'Close with Mantra Pushpanjali on AartiPDF.in',
        url: 'https://aartipdf.in/mantra-pushpanjali',
      },
    ],
    scienceAndMindfulnessNote:
      'Recalling 12 structured attributes in Anushtup meter acts as a concise cognitive reset before study or work.',
    sourceNote: 'Narada Purana — Sankatnashan Ganesh Stotram (8 verses).',
  },
};
