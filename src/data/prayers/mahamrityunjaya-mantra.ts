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
    en: 'Mahamrityunjaya Mantra PDF: Rigveda 7.59.12',
  },
  seoTitles: {
    en: 'Mahamrityunjaya Mantra PDF: Meaning, Benefits, Lyrics & 108x | MantraPDF',
    hi: 'महामृत्युंजय मंत्र PDF: हिंदी अर्थ, लाभ व १०८ जप काउंटर | MantraPDF',
    mr: 'महामृत्युंजय मंत्र मराठी PDF: अर्थ व १०८ जप तक्ता | MantraPDF',
    hinglish: 'Mahamrityunjaya Mantra Lyrics, Meaning & Free PDF Download | MantraPDF',
  },
  seoDescriptions: {
    en: 'Read and download Mahamrityunjaya Mantra PDF (Om Tryambakam Yajamahe) in Hindi, Marathi, Hinglish, and English with meaning, chanting safety guidance, and 108x Japa counter.',
    hi: 'महामृत्युंजय मंत्र (ॐ त्र्यम्बकं यजामहे) हिंदी अर्थ, जप नियम, लाभ और १०८ जप काउंटर सहित वेक्टर PDF डाउनलोड करें।',
    mr: 'महामृत्युंजय मंत्र मराठी अर्थ, शुद्ध देवनागरी पाठ व १०८ जप तक्त्यासह डाउनलोड करा.',
    hinglish: 'Mahamrityunjaya Mantra (Om Tryambakam Yajamahe) lyrics, benefits aur 108x Japa PDF free download karein.',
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
    whenToReciteByLocale: {
      hi: 'सोमवार शिव पूजन, प्रदोष, महाशिवरात्रि तथा आरोग्य, मानसिक शांति और धैर्य की कामना हेतु जप किया जाता है।',
      mr: 'सोमवारची शिवपूजा, प्रदोष, महाशिवरात्री तसेच आरोग्य, शांतता आणि मनोधैर्यासाठी पठण केले जाते.',
    },
    avartanRuleNote:
      'Use 11x, 21x, or 108x Japa mode for calm paced repetitions; pause briefly at the mid-line pause after "pushtivardhanam".',
    avartanRuleNoteByLocale: {
      hi: 'शांत जप के लिए ११x, २१x या १०८x मोड का उपयोग करें; "पुष्टिवर्धनम्" के बाद थोड़ा विराम लेकर स्पष्ट उच्चारण करें।',
      mr: 'शांत लयीसाठी ११x, २१x किंवा १०८x जप मोड वापरा; "पुष्टिवर्धनम्" नंतर थोडा विराम घेऊन स्पष्ट उच्चार करा.',
    },
    traditionalSequenceNextSlug: 'gayatri-mantra-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'lavthavti-vikrala-shiv-aarti-pdf',
        label: 'Pair with Lavthavti Vikrala (Marathi Shiv Aarti)',
        labelByLocale: {
          hi: 'लवथवती विक्राळा शिव आरती (AartiPDF) जोड़ें',
          mr: 'लवथवती विक्राळा (मराठी शिव आरती) जोडा',
        },
        url: 'https://aartipdf.in/',
      },
      {
        domain: 'aartipdf',
        slug: 'shiv-ji-ki-aarti-pdf',
        label: 'Pair with Shiv Ji Ki Aarti (Om Jai Shiv Omkara)',
        labelByLocale: {
          hi: 'शिव जी की आरती (ॐ जय शिव ओंकारा) जोड़ें',
          mr: 'शिव जी की आरती (ॐ जय शिव ओंकारा) जोडा',
        },
        url: 'https://aartipdf.in/',
      },
    ],
    scienceAndMindfulnessNote:
      'Long vowel endings ("yajamahe", "pushtivardhanam", "ma-amritat") promote slow nasal breathing and calm nervous system arousal.',
    scienceAndMindfulnessNoteByLocale: {
      hi: 'मंत्र के दीर्घ स्वर ("यजामहे", "पुष्टिवर्धनम्", "माऽमृतात्") धीमे श्वसन में सहायक होते हैं और मन को शांत करते हैं।',
      mr: 'मंत्रातील दीर्घ उच्चार ("यजामहे", "पुष्टिवर्धनम्", "माऽमृतात्") संथ श्वास घेण्यास मदत करतात आणि मनाला शांत करतात.',
    },
    sourceNote: 'Rigveda Mandala 7, Sukta 59, Mantra 12.',
    sourceNoteByLocale: {
      hi: 'ऋग्वेद मंडल ७, सूक्त ५९, मंत्र १२।',
      mr: 'ऋग्वेद मंडळ ७, सूक्त ५९, मंत्र १२.',
    },
  },
  qa: [
    {
      question: 'What does Mahamrityunjaya Mantra mean and which Veda is it from?',
      answer:
        'From Rigveda Mandala 7, Sukta 59, Verse 12 (seer Maharshi Vashishtha), it worships Three-Eyed Shiva (Tryambaka) who nourishes strength and well-being. The ending "ma-amritat" asks not to separate us from spiritual immortality, just as a ripened fruit frees itself cleanly from the vine.',
    },
    {
      question: 'Are there any side effects of chanting Mahamrityunjaya Mantra?',
      answer:
        'No. Chanting Mahamrityunjaya Mantra with clean pronunciation and sincere devotion has no negative side effects; Indian households chant it daily for strength, comfort during illness, and mental steadiness. Practice slowly with the Hinglish syllable guide so words like "Sugandhim Pushtivardhanam" stay clear.',
    },
    {
      question: 'Can Mahamrityunjaya Mantra be chanted daily or at night?',
      answer:
        'Yes. You can recite it every morning after bathing, on Mondays, Pradosh evenings, Mahashivratri, or quietly at night when seeking reassurance and rest. Evening or nighttime chanting is best kept gentle or whispered silently.',
    },
    {
      question: 'How many times should Mahamrityunjaya Mantra be chanted?',
      answer:
        'Common daily counts are 3, 11, or 21 times before starting the day, or one full 108-bead Rudraksha mala cycle (108x Japa) for dedicated prayers. Print a clean 108-japa sheet below if you prefer a paper tally.',
    },
  ],
  qaByLocale: {
    hi: [
      {
        question: 'महामृत्युंजय मंत्र का अर्थ क्या है और यह किस वेद में है?',
        answer:
          'ऋग्वेद (७.५९.१२) के इस मंत्र के ऋषि वसिष्ठ हैं। इसमें त्र्यम्बक शिव से प्रार्थना है कि जैसे पका हुआ फल बिना कष्ट के बेल से अलग हो जाता है, वैसे ही हमें भय व मृत्यु-बंधन से मुक्त करें।',
      },
      {
        question: 'क्या महामृत्युंजय मंत्र के कोई साइड इफेक्ट या नुकसान होते हैं?',
        answer:
          'नहीं। शांत मन और शुद्ध उच्चारण के साथ किया गया जप पूर्णतः सुरक्षित और कल्याणकारी है। "सुगन्धिं पुष्टिवर्धनम्" व "माऽमृतात्" का उच्चारण स्पष्ट रखने के लिए हिंग्लिश गाइड की सहायता लें।',
      },
      {
        question: 'क्या महामृत्युंजय मंत्र रोजाना या रात में जप सकते हैं?',
        answer:
          'हाँ, इसे प्रतिदिन सुबह, सोमवार, प्रदोष और महाशिवरात्रि पर पढ़ सकते हैं। रात के समय शांत स्वर या मानसिक जप करना उत्तम रहता है।',
      },
    ],
    mr: [
      {
        question: 'महामृत्युंजय मंत्राचा अर्थ आणि जपाचे फायदे काय आहेत?',
        answer:
          'ऋग्वेद ७.५९.१२ मधील या मंत्रात त्र्यंबक शंकराची स्तुती करून आरोग्य, दीर्घायुष्य आणि भयमुक्तीची प्रार्थना केली आहे.',
      },
      {
        question: 'महामृत्युंजय मंत्र दररोज किंवा रात्री म्हणता येतो का?',
        answer:
          'होय, रोज सकाळी ११ किंवा २१ वेळा स्पष्ट उच्चारात जप करावा; रात्रीच्या वेळी शांत मानसिक जप करणे उत्तम मानले जाते.',
      },
    ],
    hinglish: [
      {
        question: 'Mahamrityunjaya Mantra ka arth kya hai?',
        answer:
          'Ismein Teen-Netron wale Bhagwan Shiva (Tryambaka) se prarthana ki jaati hai ki jaise paka hua phal bel se aasani se mukt hota hai, waise hi humein bhay aur bandhan se mukt karein.',
      },
      {
        question: 'Kya Mahamrityunjaya Mantra ke koi side effects hote hain?',
        answer:
          'Nahi, shuddh uchcharan aur shraddha se jaap karne par koi nuksan nahi hota. Bas shabdon ko jaldbazi mein galat na bolein.',
      },
      {
        question: 'Kya Mahamrityunjaya Mantra raat ko ya daily padh sakte hain?',
        answer:
          'Haan, subah 3, 11 ya 21 baar padh sakte hain, aur raat ko shanti se manasik (silent) jaap kar sakte hain.',
      },
    ],
  },
};
