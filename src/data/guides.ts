import type { GuideArticle } from '../types/devotional';

export const GUIDES: GuideArticle[] = [
  {
    slug: 'ganpati-atharvashirsha-21-avartan-rules',
    titles: {
      en: 'Ganpati Atharvashirsha 11 & 21 Avartan Rules (Phalashruti Vidhi)',
      hi: 'गणपति अथर्वशीर्ष ११ व २१ आवर्तन विधि: फलश्रुति का सही नियम',
      mr: 'गणपती अथर्वशीर्ष ११ व २१ आवर्तन नियम: फलश्रुती कधी म्हणावी?',
      hinglish: 'Ganpati Atharvashirsha 11 & 21 Avartan Rules: Phalashruti Vidhi',
    },
    seoTitles: {
      en: 'Ganpati Atharvashirsha 11 & 21 Avartan Rules (Phalashruti) | MantraPDF',
      hi: 'गणपति अथर्वशीर्ष ११ व २१ आवर्तन नियम और पाठ विधि | MantraPDF',
      mr: 'गणपती अथर्वशीर्ष ११ व २१ आवर्तन पठण नियम व फलश्रुती विधी | MantraPDF',
      hinglish: 'Ganpati Atharvashirsha 21 Avartan Rules & Phalashruti Guide | MantraPDF',
    },
    seoDescriptions: {
      en: 'Learn the authentic rule for 1x, 11x, and 21x Ganpati Atharvashirsha Avartans: where to stop on intermediate rounds and when to chant Phalashruti.',
      hi: 'गणपति अथर्वशीर्ष के ११ या २१ आवर्तन पाठ में किस श्लोक तक दोहराएं और फलश्रुति कब पढ़ें? संकष्टी चतुर्थी व दैनिक पाठ की सरल विधि।',
      mr: 'संकष्टी चतुर्थीला ११ किंवा २१ आवर्तने करताना गणपती अथर्वशीर्ष कुठपर्यंत म्हणावे आणि फलश्रुती केव्हा वाचावी याची संपूर्ण माहिती.',
      hinglish: 'Ganpati Atharvashirsha ke 11 aur 21 Avartan kaise padhein: Phalashruti rule aur Sankashti Chaturthi vidhi jaanein.',
    },
    answerSummary:
      'When performing 11 or 21 Avartans of Sri Ganapati Atharvashirsha, recite the opening Shanti Mantra and Verses 1 through 10 (ending at "Shri Varadamurtaye Namah") on every round except the last, and recite the Phalashruti ("Etad-atharvashirsham yo-adhite...") only once at the end of the final round.',
    answerSummaryByLocale: {
      hi: 'गणपति अथर्वशीर्ष के ११ या २१ आवर्तन करते समय प्रथम से १०वें (या २०वें) आवर्तन तक शांति मंत्र व श्लोक १ से १० ("...श्रीवरदमूर्तये नमः") तक ही पाठ करें, और फलश्रुति ("एतदथर्वशीर्षं योऽधीते...") केवल अंतिम (११वें या २१वें) आवर्तन के अंत में एक बार पढ़ें।',
      mr: 'गणपती अथर्वशीर्षाची ११ किंवा २१ आवर्तने करताना शेवटच्या फेरीआधी प्रत्येक आवर्तनात शांती मंत्र व दशम मंत्र ("...श्रीवरदमूर्तये नमः") पर्यंतच पठण करावे आणि फलश्रुती ("एतदथर्वशीर्षं योऽधीते...") फक्त शेवटच्या ११व्या किंवा २१व्या आवर्तनाच्या अंती एकदाच म्हणावी.',
    },
    readingMinutes: 3,
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-06',
    relatedPrayerSlugs: ['ganpati-atharvashirsha-pdf', 'sankatnashan-ganesh-stotra-pdf'],
    sourceNote: 'Ganapati Upanishad (Atharvaveda tradition), Rishi Ganaka.',
    sourceNoteByLocale: {
      hi: 'गणपति उपनिषद (अथर्ववेद परंपरा), मंत्रद्रष्टा गणक ऋषि।',
      mr: 'गणपती उपनिषद (अथर्ववेद परंपरा), ऋषी गणक.',
    },
    table: {
      caption: '1x Single Reading vs 11x / 21x Avartan Structure',
      headers: ['Mode', 'Rounds 1 to N-1 Cutoff', 'Final Round (11th or 21st)', 'Typical Occasion'],
      rows: [
        ['1x Single Reading', 'Not applicable', 'Full text from Shanti Mantra through Phalashruti', 'Daily morning puja before work or study'],
        ['11x Avartan', 'Stop at Verse 10 ("...Varadamurtaye Namah")', 'Read Verses 1 to 10 + Phalashruti once at the end', 'Tuesdays, Wednesdays, Vinayak Chaturthi'],
        ['21x Avartan', 'Stop at Verse 10 ("...Varadamurtaye Namah")', 'Read Verses 1 to 10 + Phalashruti once at the end', 'Monthly Sankashti Chaturthi & Ganeshotsav'],
      ],
    },
    tableByLocale: {
      hi: {
        caption: '१ पाठ बनाम ११ / २१ आवर्तन पाठ नियम',
        headers: ['विधि', 'प्रारंभिक आवर्तन सीमा', 'अंतिम आवर्तन (११वाँ या २१वाँ)', 'प्रमुख अवसर'],
        rows: [
          ['१ सामान्य पाठ', 'लागू नहीं', 'शांति मंत्र से फलश्रुति तक संपूर्ण पाठ', 'दैनिक प्रातः पूजा'],
          ['११ आवर्तन', '१०वें मंत्र ("वरदमूर्तये नमः") तक ही रोकें', 'श्लोक १-१० के बाद अंत में फलश्रुति एक बार', 'मंगलवार, बुधवार, विनायक चतुर्थी'],
          ['२१ आवर्तन', '१०वें मंत्र ("वरदमूर्तये नमः") तक ही रोकें', 'श्लोक १-१० के बाद अंत में फलश्रुति एक बार', 'मासिक संकष्टी चतुर्थी व गणेशोत्सव'],
        ],
      },
      mr: {
        caption: '१ पठण विरुद्ध ११ / २१ आवर्तन रचना',
        headers: ['प्रकार', 'मधल्या आवर्तनांची मर्यादा', 'शेवटचे आवर्तन (११वे किंवा २१वे)', 'प्रमुख दिवस'],
        rows: [
          ['१ साधे पठण', 'लागू नाही', 'शांती मंत्रापासून फलश्रुतीपर्यंत संपूर्ण', 'दररोजची सकाळची पूजा'],
          ['११ आवर्तने', '१०व्या मंत्रापर्यंत ("वरदमूर्तये नमः") थांबावे', '१ ते १० मंत्र आणि शेवटी एकदा फलश्रुती', 'मंगळवार, बुधवार व विनायक चतुर्थी'],
          ['२१ आवर्तने', '१०व्या मंत्रापर्यंत ("वरदमूर्तये नमः") थांबावे', '१ ते १० मंत्र आणि शेवटी एकदा फलश्रुती', 'संकष्टी चतुर्थी आणि गणेशोत्सव'],
        ],
      },
    },
    sections: [
      {
        heading: 'Why Phalashruti Is Read Only on the Final Avartan',
        paragraphs: [
          'Verses 1 through 10 contain the philosophical praise of Ganapati, the Bija mantra "Om Gam Ganapataye Namah", the Ganesh Gayatri, and the meditation verse. The final portion ("Etad-atharvashirsham...") is the Phalashruti, which states the spiritual and practical fruit of studying the text.',
          'Because repeating the reward statement at the end of every loop breaks the meditative flow of the prayer itself, Marathi and Sanskrit ritual tradition repeats the core hymn up to Verse 10 and concludes once with the Phalashruti.',
        ],
      },
      {
        heading: 'Practical Tips for Counting 21 Avartans Easily',
        paragraphs: [
          'Use the interactive Avartan counter on our Ganpati Atharvashirsha page (which dims the Phalashruti automatically until round 11 or 21) or download a printed A4 PDF with the 21-Avartan tick-box grid so elders do not lose count.',
        ],
      },
    ],
    sectionsByLocale: {
      hi: [
        {
          heading: 'फलश्रुति केवल अंतिम आवर्तन में ही क्यों पढ़ी जाती है?',
          paragraphs: [
            'श्लोक १ से १० में श्री गणेश के ब्रह्मस्वरूप की स्तुति, बीज मंत्र "ॐ गं गणपतये नमः", गणेश गायत्री और ध्यान मंत्र आते हैं। अंतिम भाग ("एतदथर्वशीर्षं योऽधीते...") फलश्रुति है, जो इस पाठ का फल बताता है।',
            'हर आवर्तन के अंत में फलश्रुति दोहराने से ध्यान की धारा टूटती है; इसलिए वैदिक व मराठी परंपरा में १०वें श्लोक तक आवर्तन पूर्ण कर अंतिम आवर्तन में फलश्रुति पढ़ी जाती है।',
          ],
        },
        {
          heading: '२१ आवर्तन की गिनती आसानी से कैसे रखें?',
          paragraphs: [
            'हमारे गणपति अथर्वशीर्ष पृष्ठ पर ११x / २१x आवर्तन काउंटर का उपयोग करें जो अंतिम आवर्तन तक फलश्रुति को हल्का रखता है, या घर में प्रिंट करने के लिए २१-आवर्तन बॉक्स वाला A4 PDF डाउनलोड करें।',
          ],
        },
      ],
      mr: [
        {
          heading: 'फलश्रुती फक्त शेवटच्या आवर्तनातच का म्हणतात?',
          paragraphs: [
            '१ ते १० मंत्रांत गणपतीचे तत्त्वज्ञान, "ॐ गं गणपतये नमः" हा बीजमंत्र, गणेश गायत्री आणि ध्यान श्लोक येतात. त्यानंतरचा "एतदथर्वशीर्षं योऽधीते..." हा भाग फलश्रुती म्हणजे पठणाचे फळ सांगणारा आहे.',
            'प्रत्येक फेरीत फलश्रुती म्हटल्यास जपाची एकाग्रता भंग पावते; म्हणून पारंपरिक पद्धतीत १०व्या मंत्रापर्यंत आवर्तने करून शेवटच्या फेरीत एकदाच फलश्रुती म्हटली जाते.',
          ],
        },
        {
          heading: '२१ आवर्तने न चुकता मोजण्यासाठी सोपे उपाय',
          paragraphs: [
            'या पानावरील ११x / २१x आवर्तन काउंटर वापरल्यास शेवटच्या फेरीपर्यंत फलश्रुती आपोआप मंद दिसते, तसेच प्रिंटसाठी २१-चौकटींचा तक्ता असलेली PDF प्रत डाउनलोड करता येते.',
          ],
        },
      ],
    },
    qa: [
      {
        question: 'Should "Om Bhadram Karnebhih" be repeated in every Avartan or only at the start?',
        answer:
          'Some lineages chant the Shanti Mantra once at the beginning and end, while common household practice repeats from the Shanti Mantra or Namaste Ganapataye through Verse 10 on each round. Either is respectful if done attentively.',
      },
      {
        question: 'How long does 21 Avartans of Ganpati Atharvashirsha take?',
        answer:
          'Read at a calm, clear pace without rushing Sanskrit conjuncts, 11 Avartans take about 20 to 25 minutes and 21 Avartans take about 40 to 50 minutes.',
      },
    ],
    qaByLocale: {
      hi: [
        {
          question: '२१ आवर्तन में फलश्रुति हर बार पढ़नी चाहिए या केवल अंत में?',
          answer:
            'पारंपरिक विधि के अनुसार पहले से २०वें आवर्तन तक १०वें श्लोक ("...श्रीवरदमूर्तये नमः") तक ही पढ़ें, और फलश्रुति केवल अंतिम (२१वें) आवर्तन के अंत में एक बार पढ़ें।',
        },
        {
          question: 'संकष्टी चतुर्थी पर गणपति अथर्वशीर्ष कब पढ़ना चाहिए?',
          answer:
            'संकष्टी चतुर्थी पर प्रातः पूजा या संध्या में चंद्रोदय से पहले ११ या २१ आवर्तन करना शुभ माना जाता है।',
        },
      ],
      mr: [
        {
          question: '२१ आवर्तने करताना फलश्रुती प्रत्येक वेळी म्हणावी का?',
          answer:
            'नाही. पहिल्या २० आवर्तनांत दशम मंत्र ("...श्रीवरदमूर्तये नमः") पर्यंतच पठण करावे आणि २१व्या शेवटच्या आवर्तनातच संपूर्ण फलश्रुती म्हणावी.',
        },
        {
          question: '२१ आवर्तनांसाठी किती वेळ लागतो?',
          answer:
            'स्पष्ट व शांत उच्चारात ११ आवर्तनांना सुमारे २० ते २५ मिनिटे आणि २१ आवर्तनांना सुमारे ४० ते ४५ मिनिटे लागतात.',
        },
      ],
      hinglish: [
        {
          question: '21 Avartan mein Phalashruti kab padhni chahiye?',
          answer:
            'Pehle 20 rounds mein sirf Verse 10 ("Varadamurtaye Namah") tak padhein, aur Phalashruti sirf 21st (final) round ke end mein ek baar padhein.',
        },
      ],
    },
  },
  {
    slug: 'gayatri-mantra-veda-rishi-meaning',
    titles: {
      en: 'Gayatri Mantra: Which Veda, Rishi Vishwamitra & 24-Syllable Meaning',
      hi: 'गायत्री मंत्र किस वेद में है, किस ऋषि ने रचा व संपूर्ण हिंदी अर्थ',
      mr: 'गायत्री मंत्र कोणत्या वेदात आहे, रचयिता ऋषी व संपूर्ण अर्थ',
      hinglish: 'Gayatri Mantra Kis Ved Mein Hai, Kisne Likha & Complete Meaning',
    },
    seoTitles: {
      en: 'Gayatri Mantra: Which Veda, Mandala, Rishi & Meaning | MantraPDF',
      hi: 'गायत्री मंत्र किस वेद और मंडल में है? रचयिता व हिंदी अर्थ | MantraPDF',
      mr: 'गायत्री मंत्र वेद संदर्भ, विश्वामित्र ऋषी व मराठी अर्थ | MantraPDF',
      hinglish: 'Gayatri Mantra Kis Ved Se Liya Gaya Hai, Kisne Likha & Arth | MantraPDF',
    },
    seoDescriptions: {
      en: 'Clear factual answers on Gayatri Mantra: Rigveda Mandala 3 Sukta 62.10, Brahmarshi Vishwamitra, dedication to Savitur, 24 syllables, and 108x Japa schedule.',
      hi: 'गायत्री मंत्र किस वेद और किस मंडल में है, इसकी रचना किस ऋषि ने की और इसका सरल हिंदी अर्थ क्या है? जानें पूर्ण प्रामाणिक जानकारी।',
      mr: 'गायत्री मंत्र ऋग्वेदाच्या कोणत्या मंडलात आहे, ऋषी विश्वामित्र आणि सविता देवतेचे वर्णन यांविषयी अचूक माहिती.',
      hinglish: 'Gayatri Mantra kis Ved aur Mandal mein hai, kis Rishi ne likha aur iska arth kya hai: clear PDF & Sandhya guide.',
    },
    answerSummary:
      'The Savitri Gayatri Mantra (Om Bhur Bhuvah Svah, Tat Savitur Varenyam) comes from Rigveda Mandala 3, Sukta 62, Verse 10 (Rigveda 3.62.10). Revealed to Brahmarshi Vishwamitra in the 24-syllable Gayatri meter, it is dedicated to Savitur, the radiant creative source of spiritual light and human intellect.',
    answerSummaryByLocale: {
      hi: 'सावित्री गायत्री मंत्र ("ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं...") ऋग्वेद के तृतीय मंडल, सूक्त ६२ के १०वें मंत्र (ऋग्वेद ३.६२.१०) से लिया गया है। २४ अक्षरों वाले गायत्री छंद में रचे गए इस मंत्र के द्रष्टा ब्रह्मर्षि विश्वामित्र हैं और यह प्रकाश व सद्बुद्धि के प्रेरक सविता देवता को समर्पित है।',
      mr: 'सावित्री गायत्री मंत्र ("ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं...") ऋग्वेदाच्या ३ऱ्या मंडलातील ६२व्या सूक्तातील १०वा मंत्र (ऋग्वेद ३.६२.१०) आहे. २४ अक्षरांच्या गायत्री छंदातील या मंत्राचे द्रष्टे महर्षी विश्वामित्र असून हा मंत्र तेजस्वी सविता देवतेस समर्पित आहे.',
    },
    readingMinutes: 3,
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-06',
    relatedPrayerSlugs: ['gayatri-mantra-pdf', 'sri-suktam-pdf'],
    sourceNote: 'Rigveda Mandala 3, Sukta 62, Verse 10 (also in Shukla Yajurveda 36.3).',
    sourceNoteByLocale: {
      hi: 'ऋग्वेद मंडल ३, सूक्त ६२, मंत्र १० (शुक्ल यजुर्वेद ३६.३ में भी उद्धृत)।',
      mr: 'ऋग्वेद मंडळ ३, सूक्त ६२, मंत्र १० (शुक्ल यजुर्वेद ३६.३ मध्येही समाविष्ट).',
    },
    table: {
      caption: 'Key Scriptural Facts of the Gayatri Mantra',
      headers: ['Attribute', 'Scriptural Reference'],
      rows: [
        ['Primary Veda', 'Rigveda (also cited in Shukla Yajurveda and Samaveda)'],
        ['Mandala & Sukta', 'Mandala 3, Sukta 62, Verse 10 (3.62.10)'],
        ['Seer (Rishi)', 'Brahmarshi Vishwamitra (Gathina Vishwamitra)'],
        ['Presiding Deity (Devata)', 'Savitur (radiant creative solar principle), revered with Devi Gayatri'],
        ['Meter (Chandas)', 'Gayatri meter: 24 syllables in 3 lines (padas) of 8 syllables'],
      ],
    },
    tableByLocale: {
      hi: {
        caption: 'गायत्री मंत्र के प्रमुख शास्त्रीय तथ्य',
        headers: ['तत्व', 'प्रामाणिक संदर्भ'],
        rows: [
          ['मुख्य वेद', 'ऋग्वेद (शुक्ल यजुर्वेद व सामवेद में भी संकलित)'],
          ['मंडल एवं सूक्त', 'तृतीय मंडल, सूक्त ६२, मंत्र १० (३.६२.१०)'],
          ['मंत्रद्रष्टा ऋषि', 'ब्रह्मर्षि विश्वामित्र'],
          ['अधिष्ठाता देवता', 'सविता (सूर्य व ज्ञान का तेज), माँ गायत्री सहित आराध्य'],
          ['छंद', 'गायत्री छंद: ८-८ अक्षरों के तीन पादों में कुल २४ अक्षर'],
        ],
      },
      mr: {
        caption: 'गायत्री मंत्राचे प्रमुख वेद संदर्भ',
        headers: ['तपशील', 'शास्त्रीय संदर्भ'],
        rows: [
          ['मूळ वेद', 'ऋग्वेद (तसेच शुक्ल यजुर्वेद व सामवेद)'],
          ['मंडळ व सूक्त', '३रे मंडळ, ६२वे सूक्त, १०वा मंत्र (३.६२.१०)'],
          ['रचयिता ऋषी', 'महर्षी विश्वामित्र'],
          ['देवता', 'सविता (सूर्यतेज) व गायत्री माता'],
          ['छंद', 'गायत्री छंद: प्रत्येकी ८ अक्षरांच्या तीन पादांत २४ अक्षरे'],
        ],
      },
    },
    sections: [
      {
        heading: 'Breaking Down the Meaning of Every Line',
        paragraphs: [
          'The mantra opens with the three Vyahritis: Om, Bhur (physical earth), Bhuvah (mid-space/breath), and Svah (heavenly awareness).',
          'Then follow three concise eight-syllable lines: we meditate ("dhimahi") on the most noble spiritual radiance ("varenyam bhargah") of the Creator Savitur ("tat savitur devasya"), praying that this light inspire and sharpen our intellect ("dhiyo yo nah prachodayat").',
        ],
      },
      {
        heading: 'Best Times and Japa Counts',
        paragraphs: [
          'Traditional Sandhyavandana chants Gayatri Mantra at dawn (before sunrise), midday, and evening dusk for 11, 24, 54, or 108 repetitions. Avoid loud rushing; focus on clean pauses between each 8-syllable pada.',
        ],
      },
    ],
    sectionsByLocale: {
      hi: [
        {
          heading: 'गायत्री मंत्र के प्रत्येक चरण का सरल अर्थ',
          paragraphs: [
            'मंत्र के प्रारंभ में ॐ के साथ तीन महाव्याहृतियाँ आती हैं: भूः (भूलोक/भौतिक जगत), भुवः (अंतरिक्ष/प्राण) और स्वः (द्युलोक/आत्मिक चेतना)।',
            'इसके बाद ८-८ अक्षरों के तीन चरण हैं: हम उन सृष्टिकर्ता सविता देव ("तत्सवितुर्देवस्य") के श्रेष्ठ और पावन तेज ("वरेण्यं भर्गः") का ध्यान करते हैं ("धीमहि"), और प्रार्थना करते हैं कि वह दिव्य प्रकाश हमारी बुद्धि को सन्मार्ग पर प्रेरित करे ("धियो यो नः प्रचोदयात्")।',
          ],
        },
        {
          heading: 'जप का सही समय और संख्या',
          paragraphs: [
            'संध्यावंदन परंपरा में प्रातः (सूर्योदय के आसपास), मध्याह्न और सायंकाल में ११, २४, ५४ या १०८ बार गायत्री जप किया जाता है। जल्दबाजी में न बोलकर प्रत्येक ८-अक्षरीय पाद के बीच शांत विराम रखें।',
          ],
        },
      ],
      mr: [
        {
          heading: 'गायत्री मंत्राच्या प्रत्येक ओळीचा अर्थ',
          paragraphs: [
            'मंत्राच्या सुरुवातीस ॐ नंतर भूः (पृथ्वी), भुवः (अंतरिक्ष/प्राण) आणि स्वः (द्युलोक/चेतना) या तीन व्याहृती येतात.',
            'पुढे ८ अक्षरांच्या तीन ओळींत म्हटले आहे: आम्ही सृष्टिकर्त्या सविता देवाच्या ("तत्सवितुर्देवस्य") अत्यंत श्रेष्ठ व पवित्र तेजाचे ("वरेण्यं भर्गः") ध्यान करतो ("धीमहि"); ते तेज आमच्या बुद्धीला सन्मार्गाकडे प्रेरित करो ("धियो यो नः प्रचोदयात्").',
          ],
        },
        {
          heading: 'गायत्री जपाची योग्य वेळ आणि संख्या',
          paragraphs: [
            'सकाळी सूर्योदयाच्या वेळी, मध्यान्ही आणि सायंकाळी ११, २४, ५४ किंवा १०८ वेळा शांत लयीत जप करावा. घाई न करता प्रत्येक ८ अक्षरांच्या चरणानंतर स्पष्ट विराम घ्यावा.',
          ],
        },
      ],
    },
    qa: [
      {
        question: 'Which Veda and Mandala is Gayatri Mantra taken from?',
        answer:
          'Gayatri Mantra originates in Rigveda Mandala 3, Sukta 62, Mantra 10 (3.62.10) and also appears in Yajurveda 36.3.',
      },
      {
        question: 'Who composed the Gayatri Mantra and which God is it for?',
        answer:
          'Brahmarshi Vishwamitra is the seer (Rishi), and the hymn is dedicated to Lord Savitur (the radiant creative aspect of the Sun and wisdom).',
      },
    ],
    qaByLocale: {
      hi: [
        {
          question: 'गायत्री मंत्र किस वेद और किस मंडल से लिया गया है?',
          answer:
            'गायत्री मंत्र ऋग्वेद के तृतीय मंडल (Mandala 3), सूक्त ६२ के १०वें मंत्र (ऋग्वेद ३.६२.१०) से लिया गया है।',
        },
        {
          question: 'गायत्री मंत्र की रचना किस ऋषि ने की थी और यह किस देवता को समर्पित है?',
          answer:
            'इस मंत्र के द्रष्टा ब्रह्मर्षि विश्वामित्र हैं और यह प्रकाश व बुद्धि के प्रेरक सविता देवता (सूर्य व गायत्री माता) को समर्पित है।',
        },
      ],
      mr: [
        {
          question: 'गायत्री मंत्र कोणत्या वेदात आणि मंडलात आहे?',
          answer:
            'गायत्री मंत्र ऋग्वेदाच्या ३ऱ्या मंडलातील ६२व्या सूक्तातील १०वा मंत्र (ऋग्वेद ३.६२.१०) आहे.',
        },
        {
          question: 'गायत्री मंत्राचे ऋषी कोण आहेत आणि तो कोणत्या देवतेसाठी आहे?',
          answer:
            'या मंत्राचे द्रष्टे महर्षी विश्वामित्र आहेत आणि हा मंत्र सविता देवतेस (तसेच गायत्री मातेस) समर्पित आहे.',
        },
      ],
      hinglish: [
        {
          question: 'Gayatri Mantra kis ved aur mandal mein hai aur kisne likha?',
          answer:
            'Gayatri Mantra Rigveda ke Mandala 3, Sukta 62, Mantra 10 se liya gaya hai. Iske Rishi Brahmarshi Vishwamitra hain aur yeh Bhagwan Savitur (Surya) ko samarpit hai.',
        },
      ],
    },
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesForPrayer(prayerSlug: string): GuideArticle[] {
  return GUIDES.filter((g) => g.relatedPrayerSlugs.includes(prayerSlug));
}
