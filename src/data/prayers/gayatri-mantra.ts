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
    hi: 'गायत्री मंत्र (अर्थ व १०८ जप)',
    mr: 'गायत्री मंत्र (अर्थ व १०८ जप)',
    hinglish: 'Gayatri Mantra (Om Bhur Bhuvah Svah)',
    en: 'Gayatri Mantra (Lyrics, Meaning & 108x PDF)',
  },
  seoTitles: {
    en: 'Gayatri Mantra: Lyrics, Meaning & PDF | MantraPDF',
    hi: 'गायत्री मंत्र हिंदी अर्थ, लाभ व १०८ जप PDF | MantraPDF',
    mr: 'गायत्री मंत्र मराठी PDF: अर्थ व १०८ जप | MantraPDF',
    hinglish: 'Gayatri Mantra: Lyrics, Meaning & PDF | MantraPDF',
  },
  seoDescriptions: {
    en: 'Read Gayatri Mantra lyrics & meaning in English, Hindi & Marathi — Rigveda 3.62.10 context, traditional benefits, and free 108x Japa A4 PDF download.',
    hi: 'गायत्री मंत्र हिंदी अर्थ (ॐ भूर्भुवः स्वः), किस वेद व मंडल से है, पारंपरिक लाभ और १०८ जप काउंटर के साथ निःशुल्क A4 PDF डाउनलोड करें।',
    mr: 'गायत्री मंत्र मराठी अर्थ, अचूक उच्चार, ऋग्वेद ३.६२.१० संदर्भ आणि १०८ जप माळा तक्त्यासह मोफत A4 PDF डाउनलोड करा.',
    hinglish: 'Gayatri Mantra lyrics, meaning in Hindi & English aur free 108x Japa PDF download karein.',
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
    whenToReciteByLocale: {
      hi: 'प्रातः संध्या (सूर्योदय), मध्याह्न या सायंकाल में माला या मानसिक गिनती के साथ ११, २१ या १०८ बार जप किया जाता है।',
      mr: 'सकाळी सूर्योदयाच्या वेळी, दुपारी किंवा सायंकाळी ११, २१ किंवा १०८ वेळा माळेवर अथवा मानसिक जप केला जातो.',
    },
    avartanRuleNote:
      'Ideal for 108x Japa mode. Tap "+1" per round or keep the A4 108-Mala tracker grid alongside your seat.',
    avartanRuleNoteByLocale: {
      hi: '१०८x जप मोड के लिए उपयुक्त: प्रत्येक आहुति पर "+1" दबाएँ या प्रिंट की गई १०८-जप तालिका साथ रखें।',
      mr: '१०८x जप मोडसाठी उपयुक्त: प्रत्येक जपागणिक "+1" दाबा किंवा प्रिंट केलेला १०८-माळा तक्ता सोबत ठेवा.',
    },
    traditionalSequenceNextSlug: 'mahamrityunjaya-mantra-pdf',
    scienceAndMindfulnessNote:
      'Composed in the 24-syllable Gayatri Chhanda (three 8-syllable padas), the meter naturally paces diaphragmatic breathing and anchors attention.',
    scienceAndMindfulnessNoteByLocale: {
      hi: '२४ अक्षरों के गायत्री छंद (८-८ अक्षरों के तीन चरण) की लय स्वाभाविक रूप से श्वास को गहरा करती है और ध्यान को स्थिर बनाती है।',
      mr: '२४ अक्षरांच्या गायत्री छंदाच्या लयीमुळे श्वसन शांत होते आणि मनाची एकाग्रता सहज साधली जाते.',
    },
    sourceNote: 'Rigveda Mandala 3, Sukta 62, Mantra 10.',
    sourceNoteByLocale: {
      hi: 'ऋग्वेद मंडल ३, सूक्त ६२, मंत्र १०।',
      mr: 'ऋग्वेद मंडळ ३, सूक्त ६२, मंत्र १०.',
    },
  },
  qa: [
    {
      question: 'What is Gayatri Mantra (Gayatri Mantra in which Veda and Mandala)?',
      answer:
        'The Savitri Gayatri Mantra (Om Bhur Bhuvah Svah, Tat Savitur Varenyam) comes from Rigveda Mandala 3, Sukta 62, Verse 10 (Rigveda 3.62.10). It is also preserved in the Shukla Yajurveda and Samaveda traditions.',
    },
    {
      question: 'Who composed the Gayatri Mantra and which deity is it dedicated to?',
      answer:
        'Brahmarshi Vishwamitra is the seer (Rishi) of this Vedic hymn, composed in the 24-syllable Gayatri meter. The mantra honors Savitur, the radiant creative source of spiritual light and intellect, contemplated alongside Goddess Gayatri.',
    },
    {
      question: 'What are Gayatri Mantra meaning in English and traditional Gayatri Mantra benefits?',
      answer:
        'Across earth, sky, and heavens (Bhur, Bhuvah, Svah), Gayatri Mantra meaning translates as: "We meditate upon the supreme radiance of the Creator (Savitur); may that light enlighten our intellect." Traditional Gayatri Mantra benefits emphasize mental clarity, steadier focus, calmer breathing, and disciplined morning routine.',
    },
    {
      question: 'Where can I read Gayatri Mantra in English and print a 108x Japa PDF?',
      answer:
        'Read Gayatri Mantra lyrics in English, Hinglish, Hindi, or Marathi above — common daily counts are 11, 21, 24, or one 108-bead mala during morning Sandhya, noon, or dusk. Print the clean 108-japa check sheet below.',
    },
  ],
  qaByLocale: {
    hi: [
      {
        question: 'गायत्री मंत्र किस वेद और किस मंडल में है? (Gayatri Mantra kis ved mein hai)',
        answer:
          'गायत्री मंत्र ("ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं...") ऋग्वेद के तृतीय मंडल, सूक्त ६२ के १०वें मंत्र (ऋग्वेद ३.६२.१०) से लिया गया है — यही Gayatri Mantra kis mandal me hai का प्रामाणिक उत्तर है।',
      },
      {
        question: 'गायत्री मंत्र की रचना किस ऋषि ने की थी? (Gayatri Mantra kisne likha)',
        answer:
          'इस मंत्र के द्रष्टा ब्रह्मर्षि विश्वामित्र हैं। यह ज्ञान और प्रकाश के स्रोत सविता देवता (सूर्य व गायत्री माता) को समर्पित है।',
      },
      {
        question: 'गायत्री मंत्र का सरल हिंदी अर्थ क्या है? (Gayatri Mantra in Hindi / meaning in Hindi)',
        answer:
          'हम तीनों लोकों (भूः, भुवः, स्वः) के सृष्टिकर्ता सविता देव के श्रेष्ठ तेज का ध्यान करते हैं; वह प्रकाश हमारी बुद्धि को सन्मार्ग की ओर प्रेरित करे।',
      },
      {
        question: 'गायत्री मंत्र का जप कब और कितनी बार करना चाहिए?',
        answer:
          'प्रातः सूर्योदय, मध्याह्न या संध्या काल में ११, २४ या १०८ बार (एक माला) जप करना श्रेष्ठ माना जाता है।',
      },
    ],
    mr: [
      {
        question: 'गायत्री मंत्र कोणत्या वेदात आहे आणि त्याचे ऋषी कोण?',
        answer:
          'गायत्री मंत्र ऋग्वेदाच्या ३ऱ्या मंडलातील ६२व्या सूक्तातील १०वा मंत्र असून त्याचे ऋषी महर्षी विश्वामित्र आहेत.',
      },
      {
        question: 'गायत्री मंत्राचा सोपा मराठी अर्थ काय आहे?',
        answer:
          'आम्ही सविता देवाच्या पावन तेजाचे ध्यान करतो; ते तेज आमच्या बुद्धीला सन्मार्गाची प्रेरणा देवो.',
      },
    ],
    hinglish: [
      {
        question: 'Gayatri Mantra kis ved mein hai aur kis mandal se liya gaya hai?',
        answer:
          'Gayatri Mantra Rigveda ke Mandala 3, Sukta 62, Mantra 10 (3.62.10) se liya gaya hai.',
      },
      {
        question: 'Gayatri Mantra ki rachna kis rishi ne ki thi aur yeh kis devta ko samarpit hai?',
        answer:
          'Iski rachna Brahmarshi Vishwamitra ne ki thi aur yeh Savitur devta (Surya aur Devi Gayatri) ko samarpit hai.',
      },
      {
        question: 'Gayatri Mantra ka arth kya hai?',
        answer:
          'Iska arth hai: "Hum us srishtikarta Savitur dev ke shreshtha prakash ka dhyan karte hain; wah prakash hamari buddhi ko sahi disha mein prakashit kare."',
      },
    ],
  },
};
