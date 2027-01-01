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
    hi: 'महामृत्युंजय मंत्र (अर्थ व १०८ जप)',
    mr: 'महामृत्युंजय मंत्र (अर्थ व १०८ जप)',
    hinglish: 'Mahamrityunjay Mantra (Om Tryambakam)',
    en: 'Mahamrityunjay Mantra (Meaning, Jaap & PDF)',
  },
  seoTitles: {
    en: 'Mahamrityunjay Mantra: Meaning, Jaap & PDF | MantraPDF',
    hi: 'महामृत्युंजय मंत्र हिंदी अर्थ, जप व PDF | MantraPDF',
    mr: 'महामृत्युंजय मंत्र मराठी PDF: अर्थ व १०८ जप | MantraPDF',
    hinglish: 'Mahamrityunjay Mantra: Meaning, Jaap & PDF | MantraPDF',
  },
  seoDescriptions: {
    en: 'Read full Mahamrityunjay Mantra lyrics in English & Hindi with meaning, traditional benefits, jaap guide, and free 108-times A4 PDF tracker download.',
    hi: 'महामृत्युंजय मंत्र (ॐ त्र्यम्बकं यजामहे) हिंदी अर्थ, जप नियम, आध्यात्मिक लाभ और १०८ जप काउंटर सहित निःशुल्क A4 PDF डाउनलोड करें।',
    mr: 'महामृत्युंजय मंत्र मराठी अर्थ, शुद्ध देवनागरी पाठ व १०८ जप तक्त्यासह मोफत A4 PDF डाउनलोड करा.',
    hinglish: 'Mahamrityunjay Mantra lyrics in Hindi, meaning, jaap aur 108x PDF free download karein.',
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
      question: 'What is Mahamrityunjay Mantra meaning and Mahamrityunjay Mantra full lyrics in English?',
      answer:
        'From Rigveda Mandala 7, Sukta 59, Verse 12 (seer Maharshi Vashishtha), the full mantra worships Three-Eyed Shiva (Tryambaka) who nourishes strength and well-being. The closing prayer asks to be freed from fear and attachment as effortlessly as a ripened fruit leaves its vine. Switch tabs above to read Mahamrityunjay Mantra in English, Hinglish, Hindi, or Marathi.',
    },
    {
      question: 'What are traditional Mahamrityunjay Mantra benefits — and are there side effects?',
      answer:
        'Devotees practice Mahamrityunjay Mantra jaap for inner calm, emotional courage, steadier focus during difficult times, and slow restorative breathing (as a spiritual prayer, not a medical cure). Chanted cleanly and sincerely, it has no negative side effects.',
    },
    {
      question: 'Can Mahamrityunjay Mantra be chanted daily or at night?',
      answer:
        'Yes. You can recite it every morning after bathing, on Mondays, Pradosh evenings, Mahashivratri, or quietly at night when seeking reassurance and rest. Evening or nighttime chanting is best kept gentle or whispered silently.',
    },
    {
      question: 'How to do Mahamrityunjay Mantra jaap and print a 108 times PDF?',
      answer:
        'Common daily counts are 3, 11, or 21 times before starting the day, or one full 108-bead Rudraksha mala cycle. Download the free Mahamrityunjay Mantra PDF (108-times tally grid) below for crisp offline printing.',
    },
  ],
  qaByLocale: {
    hi: [
      {
        question: 'महामृत्युंजय मंत्र का हिंदी अर्थ (Mahamrityunjay Mantra meaning in Hindi) क्या है?',
        answer:
          'ऋग्वेद (७.५९.१२) के इस मंत्र के ऋषि वसिष्ठ हैं। इसमें त्र्यम्बक शिव से प्रार्थना है कि जैसे पका हुआ फल बिना कष्ट के बेल से अलग हो जाता है, वैसे ही हमें भय व मृत्यु-बंधन से मुक्त करें।',
      },
      {
        question: 'Mahamrityunjay Mantra in Hindi जप और बोल (lyrics in Hindi) के क्या लाभ हैं?',
        answer:
          'शांत मन और शुद्ध उच्चारण के साथ किया गया जप मानसिक शांति, धैर्य और सकारात्मकता प्रदान करता है और इसका कोई नुकसान नहीं होता। "सुगन्धिं पुष्टिवर्धनम्" व "माऽमृतात्" स्पष्ट रखने हेतु ऊपर हिंग्लिश टैब देखें।',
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
