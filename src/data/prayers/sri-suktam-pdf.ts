import type { DevotionalDocument } from '../../types/devotional';

export const sriSuktamPdf: DevotionalDocument = {
  id: 'mantra-shri-suktam',
  domain: 'mantrapdf',
  slug: 'sri-suktam-pdf',
  aliases: ['sri suktam pdf', 'shri suktam pdf', 'lakshmi suktam', 'hiranyavarnam harinim'],
  category: 'sukta',
  originLanguage: 'sa',
  deitySlugs: ['devi'],
  festivalSlugs: ['diwali-lakshmi-puja'],
  dayOfWeek: ['friday', 'thursday'],
  titles: {
    hi: 'श्री सूक्तम (ऋग्वेद)',
    mr: 'श्री सूक्त (संपूर्ण १६ ऋचा)',
    hinglish: 'Sri Suktam (Shri Suktam)',
    en: 'Sri Suktam PDF: 16 Rigvedic Riks',
  },
  seoTitles: {
    en: 'Sri Suktam PDF: Complete 16 Verses, Hindi Meaning & Free Print | MantraPDF',
    hi: 'श्री सूक्तम PDF: संपूर्ण १६ श्लोक, हिंदी अर्थ व पाठ विधि | MantraPDF',
    mr: 'श्री सूक्त मराठी PDF: संपूर्ण १६ ऋचा, अर्थ व पठण | MantraPDF',
    hinglish: 'Sri Suktam PDF in Hindi, Hinglish & Sanskrit (16 Verses) | MantraPDF',
  },
  seoDescriptions: {
    en: 'Read and download complete 16-verse Rigvedic Sri Suktam PDF in Sanskrit, Hindi, Marathi, and Hinglish with puja vidhi answers and free A4 vector print.',
    hi: 'शुक्रवार व दिवाली लक्ष्मी पूजन के लिए संपूर्ण श्री सूक्तम PDF हिंदी अर्थ, पाठ विधि और स्पष्ट उच्चारण के साथ पढ़ें व डाउनलोड करें।',
    mr: 'लक्ष्मीपूजन व मार्गशीर्ष गुरुवारसाठी संपूर्ण १६ ऋचांचे श्री सूक्त मराठी बाळबोध PDF अर्थ व आवर्तन काउंटरसह डाउनलोड करा.',
    hinglish: 'Sri Suktam PDF (16 verses) Hindi, Marathi aur Hinglish arth ke saath padhein aur free A4 PDF download karein.',
  },
  supportsAvartanCounter: true,
  defaultAvartanTargets: [1, 11, 21],
  composer: 'Rigveda Khila Sukta',
  recitationMinutes: 5,
  segments: [
    {
      id: 'ss-1-4',
      label: 'Riks 1–4 · Invocation of Hiranyavarna Shri',
      sectionType: 'main_text',
      hi: 'हरिः ॐ ॥\nहिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम् ।\nचन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ १ ॥\nतां म आवह जातवेदो लक्ष्मीमनपगामिनीम् ।\nयस्यां हिरण्यं विन्देयं गामश्वं पुरुषानहम् ॥ २ ॥\nअश्वपूर्वां रथमध्यां हस्तिनादप्रबोधिनीम् ।\nश्रियं देवीमुपह्वये श्रीर्मा देवी जुषताम् ॥ ३ ॥\nकां सोऽस्मितां हिरण्यप्राकारामार्द्रां ज्वलन्तीं तृप्तां तर्पयन्तीम् ।\nपद्मे स्थितां पद्मवर्णां तामिहोपह्वये श्रियम् ॥ ४ ॥',
      mr: 'हरिः ॐ ॥\nहिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम् ।\nचन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ १ ॥\nतां म आवह जातवेदो लक्ष्मीमनपगामिनीम् ।\nयस्यां हिरण्यं विन्देयं गामश्वं पुरुषानहम् ॥ २ ॥\nअश्वपूर्वां रथमध्यां हस्तिनादप्रबोधिनीम् ।\nश्रियं देवीमुपह्वये श्रीर्मा देवी जुषताम् ॥ ३ ॥\nकां सोऽस्मितां हिरण्यप्राकारामार्द्रां ज्वलन्तीं तृप्तां तर्पयन्तीम् ।\nपद्मे स्थितां पद्मवर्णां तामिहोपह्वये श्रियम् ॥ ४ ॥',
      hinglish:
        'Harih Om.\nHiranyavarnam harinim suvarna-rajata-srajam,\nChandram hiranmayim Lakshmim Jatavedo ma avaha. (1)\nTam ma avaha Jatavedo Lakshmim-anapagaminim,\nYasyam hiranyam vindeyam gam-ashvam purushan-aham. (2)\nAshva-purvam ratha-madhyam hastinada-prabodhinim,\nShriyam devim-upahvaye Shrirma devi jushatam. (3)\nKam so-smitam hiranya-prakaram-ardram jvalantim triptam tarpayantim,\nPadme sthitam padma-varnam tam-ihopahvaye Shriyam. (4)',
      en: 'O Agni (Jatavedas), invoke for me Goddess Lakshmi, golden-hued, adorned with garlands of gold and silver, serene as the moon. Unfading and compassionate, seated on the lotus, radiant and ever-content while nourishing all beings, I invite Devi Shri here.',
      samasaBreakdown: 'सुवर्ण + रजत + स्रजाम् · हस्ति + नाद + प्रबोधिनीम् · पद्म + वर्णाम्',
      bhavarth_hi:
        'अग्निदेव से स्वर्ण-आभा, करुणा से आर्द्र, कमलवासिनी एवं नित्य प्रसन्न रहने वाली स्थिर श्री (महालक्ष्मी) के आवाहन की प्रार्थना।',
      bhavarth_mr:
        'अग्निदेवास सुवर्णकांती, करुणायुक्त व कमलवासिनी अशा स्थिर महालक्ष्मीचे घरात व जीवनात आवाहन करण्याची वैदिक प्रार्थना.',
      glossary: [
        { term: 'जातवेदो', meaning: 'O All-Knowing Sacred Fire (Agni)', transliteration: 'Jatavedo' },
        { term: 'अनपगामिनीम्', meaning: 'Steadfast, never departing', transliteration: 'Anapagaminim' },
      ],
    },
    {
      id: 'ss-5-8',
      label: 'Riks 5–8 · Dispelling Alakshmi & Scarcity',
      sectionType: 'main_text',
      hi: 'चन्द्रां प्रभासां यशसा ज्वलन्तीं श्रियं लोके देवजुष्टामुदाराम् ।\nतां पद्मिनीमीं शरणमहं प्रपद्येऽलक्ष्मीर्मे नश्यतां त्वां वृणे ॥ ५ ॥\nआदित्यवर्णे तपसोऽधिजातो वनस्पतिस्तव वृक्षोऽथ बिल्वः ।\nतस्य फलानि तपसानुदन्तु मायान्तरायाश्च बाह्या अलक्ष्मीः ॥ ६ ॥\nउपैतु मां देवसखः कीर्तिश्च मणिना सह ।\nप्रादुर्भूतोऽस्मि राष्ट्रेऽस्मिन् कीर्तिमृद्धिं ददातु मे ॥ ७ ॥\nक्षुत्पिपासामलां ज्येष्ठामलक्ष्मीं नाशयाम्यहम् ।\nअभूतिमसमृद्धिं च सर्वां निर्णुद मे गृहात् ॥ ८ ॥',
      mr: 'चन्द्रां प्रभासां यशसा ज्वलन्तीं श्रियं लोके देवजुष्टामुदाराम् ।\nतां पद्मिनीमीं शरणमहं प्रपद्येऽलक्ष्मीर्मे नश्यतां त्वां वृणे ॥ ५ ॥\nआदित्यवर्णे तपसोऽधिजातो वनस्पतिस्तव वृक्षोऽथ बिल्वः ।\nतस्य फलानि तपसानुदन्तु मायान्तरायाश्च बाह्या अलक्ष्मीः ॥ ६ ॥\nउपैतु मां देवसखः कीर्तिश्च मणिना सह ।\nप्रादुर्भूतोऽस्मि राष्ट्रेऽस्मिन् कीर्तिमृद्धिं ददातु मे ॥ ७ ॥\nक्षुत्पिपासामलां ज्येष्ठामलक्ष्मीं नाशयाम्यहम् ।\nअभूतिमसमृद्धिं च सर्वां निर्णुद मे गृहात् ॥ ८ ॥',
      hinglish:
        'Chandram prabhasam yashasa jvalantim Shriyam loke deva-jushtam-udaram,\nTam padminim-im sharanam-aham prapadye-alakshmirmey nashyatam tvam vrine. (5)\nAditya-varne tapaso-adhijato vanaspatis-tava vriksho-atha bilvah,\nTasya phalani tapasanudantu mayantarayash-cha bahya alakshmih. (6)\nUpaitu mam deva-sakhah kirtish-cha manina saha,\nPradurbhuto-asmi rashtre-asmin kirtim-riddhim dadatu me. (7)\nKshut-pipasa-malam jyeshtham-alakshmim nashayamy-aham,\nAbhutim-asamriddhim cha sarvam nirnuda me grihat. (8)',
      en: 'I take refuge in lotus-abiding Shri so negativity and inertia dissolve. Born of penance, the sacred Bilva tree carries Your blessing; may its grace dispel both inner delusion and outer scarcity, bringing noble fame, abundance, and freedom from hunger and decay.',
      samasaBreakdown: 'आदित्य + वर्णे · क्षुत् + पिपासा + मलाम् · अभूतिम् + असमृद्धिम्',
    },
    {
      id: 'ss-9-12',
      label: 'Riks 9–12 · Gandhadvara & Living Abundance',
      sectionType: 'main_text',
      hi: 'गन्धद्वारां दुराधर्षां नित्यपुष्टां करीषिणीम् ।\nईश्वरीं सर्वभूतानां तामिहोपह्वये श्रियम् ॥ ९ ॥\nमनसः काममाकूतिं वाचः सत्यमशीमहि ।\nपशूनां रूपमन्नस्य मयि श्रीः श्रयतां यशः ॥ १० ॥\nकर्दमेन प्रजाभूता मयि सम्भव कर्दम ।\nश्रियं वासय मे कुले मातरं पद्ममालिनीम् ॥ ११ ॥\nआपः सृजन्तु स्निग्धानि चिक्लीत वस मे गृहे ।\nनि च देवीं मातरं श्रियं वासय मे कुले ॥ १२ ॥',
      mr: 'गन्धद्वारां दुराधर्षां नित्यपुष्टां करीषिणीम् ।\nईश्वरीं सर्वभूतानां तामिहोपह्वये श्रियम् ॥ ९ ॥\nमनसः काममाकूतिं वाचः सत्यमशीमहि ।\nपशूनां रूपमन्नस्य मयि श्रीः श्रयतां यशः ॥ १० ॥\nकर्दमेन प्रजाभूता मयि सम्भव कर्दम ।\nश्रियं वासय मे कुले मातरं पद्ममालिनीम् ॥ ११ ॥\nआपः सृजन्तु स्निग्धानि चिक्लीत वस मे गृहे ।\nनि च देवीं मातरं श्रियं वासय मे कुले ॥ १२ ॥',
      hinglish:
        'Gandhadvaram duradharsham nitya-pushtam karishinim,\nIshvarim sarva-bhutanam tam-ihopahvaye Shriyam. (9)\nManasah kamam-akutim vachah satyam-ashimahi,\nPashunam rupam-annasya mayi Shrih shrayatam yashah. (10)\nKardamena praja-bhuta mayi sambhava Kardama,\nShriyam vasaya me kule mataram padma-malinim. (11)\nApah srijantu snigdhani Chiklita vasa me grihe,\nNi cha devim mataram Shriyam vasaya me kule. (12)',
      en: 'Perceptible through earth-fragrance, ever-nourishing, Sovereign of all beings: may pure intentions of mind, truthfulness of speech, wholesome nourishment, and Mother Lakshmi wearing lotus garlands dwell harmoniously in our home.',
    },
    {
      id: 'ss-13-15',
      label: 'Riks 13–15 · Concluding Invocation',
      sectionType: 'main_text',
      hi: 'आर्द्रां पुष्करिणीं पुष्टिं पिङ्गलां पद्ममालिनीम् ।\nचन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ १३ ॥\nआर्द्रां यः करिणीं यष्टिं सुवर्णां हेममालिनीम् ।\nसूर्यां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ १४ ॥\nतां म आवह जातवेदो लक्ष्मीमनपगामिनीम् ।\nयस्यां हिरण्यं प्रभूतं गावो दास्योऽश्वान् विन्देयं पुरुषानहम् ॥ १५ ॥',
      mr: 'आर्द्रां पुष्करिणीं पुष्टिं पिङ्गलां पद्ममालिनीम् ।\nचन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ १३ ॥\nआर्द्रां यः करिणीं यष्टिं सुवर्णां हेममालिनीम् ।\nसूर्यां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ १४ ॥\nतां म आवह जातवेदो लक्ष्मीमनपगामिनीम् ।\nयस्यां हिरण्यं प्रभूतं गावो दास्योऽश्वान् विन्देयं पुरुषानहम् ॥ १५ ॥',
      hinglish:
        'Ardram pushkarinim pushtim pingalam padma-malinim,\nChandram hiranmayim Lakshmim Jatavedo ma avaha. (13)\nArdram yah karinim yashtim suvarnam hema-malinim,\nSuryam hiranmayim Lakshmim Jatavedo ma avaha. (14)\nTam ma avaha Jatavedo Lakshmim-anapagaminim,\nYasyam hiranyam prabhutam gavo dasyo-ashvan vindeyam purushan-aham. (15)',
      en: 'Compassionate, radiant like both moon and sun, crowned with golden lotus garlands: O Agni, bring that enduring Grace into our lives.',
    },
    {
      id: 'ss-16-phalashruti',
      label: 'Rik 16 · Phalashruti (Final Avartan)',
      sectionType: 'phalashruti',
      skipInIntermediateAvartans: true,
      hi: 'यः शुचिः प्रयतो भूत्वा जुहुयादाज्यमन्वहम् ।\nसूक्तं पञ्चदशर्चं च श्रीकामः सततं जपेत् ॥ १६ ॥\n॥ इति श्रीसूक्तं समाप्तम् ॥',
      mr: 'यः शुचिः प्रयतो भूत्वा जुहुयादाज्यमन्वहम् ।\nसूक्तं पञ्चदशर्चं च श्रीकामः सततं जपेत् ॥ १६ ॥\n॥ इति श्रीसूक्तं समाप्तम् ॥',
      hinglish:
        'Yah shuchih prayato bhutva juhuyad-ajyam-anvaham,\nSuktam panchadasharcham cha shrikamah satatam japet. (16)',
      en: 'Whoever remains pure and focused, offering ghee daily with devotion and reciting this fifteen-verse hymn steadily, attains auspicious abundance and well-being.',
    },
  ],
  ritualContext: {
    whenToRecite:
      'Recited on Fridays, Margashirsha Guruvar, Sharad Purnima, and Diwali Lakshmi Pujan.',
    whenToReciteByLocale: {
      hi: 'शुक्रवार, मार्गशीर्ष गुरुवार, शरद पूर्णिमा और दीपावली लक्ष्मी पूजन पर पाठ किया जाता है।',
      mr: 'शुक्रवार, मार्गशीर्ष गुरुवार, कोजागिरी पौर्णिमा व दिवाळी लक्ष्मीपूजनास पठण केले जाते.',
    },
    avartanRuleNote:
      'In multi-avartan recitation (11x / 21x), recite Riks 1–15 per round and include Rik 16 (Phalashruti) on the final round.',
    avartanRuleNoteByLocale: {
      hi: '११x / २१x आवर्तन में प्रत्येक आवर्तन में ऋचा १ से १५ का पाठ कर अंतिम आवर्तन में १६वीं फलश्रुति ऋचा पढ़ें।',
      mr: '११x / २१x आवर्तनांत प्रत्येक फेरीत १ ते १५ ऋचा म्हणून शेवटच्या आवर्तनात १६वी फलश्रुती ऋचा म्हणावी.',
    },
    traditionalSequenceNextSlug: 'ganpati-atharvashirsha-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'laxmi-ji-ki-aarti-pdf',
        label: 'Close Diwali Puja with Laxmi Ji Ki Aarti on AartiPDF',
        labelByLocale: {
          hi: 'लक्ष्मी जी की आरती (ॐ जय लक्ष्मी माता) के साथ पूजा पूर्ण करें',
          mr: 'लक्ष्मी जी की आरती (AartiPDF) सह पूजा पूर्ण करा',
        },
        url: 'https://aartipdf.in/laxmi-ji-ki-aarti-pdf',
      },
      {
        domain: 'aartipdf',
        slug: 'durga-mata-ki-aarti-pdf',
        label: 'Pair with Durga Mata / Devi Aarti on AartiPDF',
        labelByLocale: {
          hi: 'दुर्गा माता आरती (AartiPDF) जोड़ें',
          mr: 'दुर्गा माता / देवी आरती (AartiPDF) जोडा',
        },
        url: 'https://aartipdf.in/durga-mata-ki-aarti-pdf',
      },
      {
        domain: 'bhajanpdf',
        slug: 'haripath-abhang-pdf',
        label: 'Read Sant Haripath on BhajanPDF',
        labelByLocale: {
          hi: 'BhajanPDF पर संत हरिपाठ पढ़ें',
          mr: 'BhajanPDF वर संत हरिपाठ वाचा',
        },
        url: 'https://bhajanpdf.in/haripath-abhang-pdf',
      },
    ],
    scienceAndMindfulnessNote:
      'Steady Sanskrit recitation over a calm breath cycle paces exhalation while anchoring attention on gratitude and household harmony.',
    scienceAndMindfulnessNoteByLocale: {
      hi: 'शांत श्वास चक्र के साथ सस्वर ऋग्वैदिक पाठ मन में कृतज्ञता, शांति और पारिवारिक सद्भाव को स्थिर करता है।',
      mr: 'शांत श्वासोच्छ्वासासोबत संस्कृत ऋचांचे पठण केल्याने मन एकाग्र होते आणि कृतज्ञता व शांततेचा अनुभव मिळतो.',
    },
    sourceNote: 'Rigveda Khila Sukta (15 core Riks + 16th Phalashruti Rik).',
    sourceNoteByLocale: {
      hi: 'ऋग्वेद खिल सूक्त (१५ मुख्य ऋचाएँ + १६वाँ फलश्रुति श्लोक)।',
      mr: 'ऋग्वेद खिल सूक्त (१५ मुख्य ऋचा व १६वी फलश्रुती ऋचा).',
    },
  },
  qa: [
    {
      question: 'What is Sri Suktam and which Veda is it from?',
      answer:
        'Sri Suktam (Shri Suktam) is a Sanskrit Vedic hymn dedicated to Goddess Shri or Mahalakshmi, invoking wisdom, purity, and steady prosperity. Its 15 core Rigvedic verses plus the 16th Phalashruti verse come from the Khilani (appendix) of the Rigveda.',
    },
    {
      question: 'Who wrote or revealed Sri Suktam?',
      answer:
        'Like other Rigvedic hymns, Sri Suktam was preserved by ancient Vedic seers (Drashtas) rather than a single modern poet; tradition names Rishis Anandakardama, Chiklita, and Shridhara as the seers of these Riks.',
    },
    {
      question: 'How many verses are in Sri Suktam?',
      answer:
        'Standard Rigvedic Sri Suktam contains 15 primary Riks (from Hiranyavarnam Harinim through Padmapriye Padmini) plus the 16th Phalashruti verse, making 16 verses in total. Some printed editions also append Lakshmi Gayatri at the end.',
    },
    {
      question: 'How to do Sri Suktam pooja and chant at home?',
      answer:
        'Bathe in the morning on Friday, Purnima, or Diwali, light a ghee or oil diya before Goddess Lakshmi, and recite verses 1 to 16 clearly once or 11 times. Families offering bilva leaves or lotus petals often offer one per Rik.',
    },
    {
      question: 'What is the difference between standard Sri Suktam PDF and Samputik Sri Suktam PDF?',
      answer:
        'Standard Sri Suktam flows directly from Rik 1 to Rik 16, whereas Samputik (Samputit) Sri Suktam weaves a chosen Lakshmi or Bija mantra before and after every Rik during extended sadhana. You can print clean 16-verse Devanagari, Hinglish, or bilingual sheets below.',
    },
  ],
  qaByLocale: {
    hi: [
      {
        question: 'श्री सूक्तम क्या है और यह किस वेद से है?',
        answer:
          'श्री सूक्तम माता लक्ष्मी की स्तुति का प्राचीन वैदिक सूक्त है, जो ऋग्वेद के खिल सूक्त (परिशिष्ट) में स्थित है। इसमें १५ मुख्य ऋचाएँ और १६वाँ फलश्रुति श्लोक है।',
      },
      {
        question: 'घर पर श्री सूक्तम पाठ और पूजा कैसे करें?',
        answer:
          'शुक्रवार की सुबह, पूर्णिमा या दिवाली की संध्या में स्नान के बाद घी का दीपक जलाकर १ से १६ श्लोकों का शांत व स्पष्ट पाठ करें।',
      },
      {
        question: 'श्री सूक्तम के रचयिता कौन हैं और इसमें कितने श्लोक हैं?',
        answer:
          'ऋग्वैदिक परंपरा के अनुसार आनन्दकर्दम, चिक्लीत और श्रीधर ऋषि इसके मंत्रद्रष्टा हैं। मूल पाठ में १५ ऋचाएँ और १ फलश्रुति सहित कुल १६ श्लोक हैं।',
      },
    ],
    mr: [
      {
        question: 'श्री सूक्त कोणत्या वेदात आहे आणि त्यात किती ऋचा आहेत?',
        answer:
          'श्री सूक्त हे ऋग्वेदाच्या खिल सूक्तातील स्तोत्र असून त्यात १५ मुख्य ऋचा व १६वी फलश्रुती ऋचा अशा एकूण १६ ऋचा आहेत.',
      },
      {
        question: 'घरी श्री सूक्त पठण केव्हा व किती वेळा करावे?',
        answer:
          'दर शुक्रवारी, मार्गशीर्ष गुरुवारी किंवा दिवाळी लक्ष्मीपूजनाच्या वेळी स्वच्छ अंघोळ करून १ किंवा ११ वेळा श्री सूक्त म्हणावे.',
      },
    ],
    hinglish: [
      {
        question: 'Sri Suktam kya hai aur kis Veda mein hai?',
        answer:
          'Sri Suktam Maa Lakshmi ki stuti ka Vedic sukt hai jo Rigveda ke Khila Sukta mein aata hai. Ismein 15 mukhya Riks aur 16van Phalashruti shlok hai.',
      },
      {
        question: 'Ghar par Sri Suktam pooja aur path kab aur kaise karein?',
        answer:
          'Shukrawar subah ya Diwali Lakshmi Pujan ke din snan ke baad diya jalakar 1 se 16 shlokon ka path 1 ya 11 baar karein.',
      },
      {
        question: 'Samputik Sri Suktam aur normal Sri Suktam PDF mein kya antar hai?',
        answer:
          'Normal Sri Suktam mein 1 se 16 shlok lagatar padhe jaate hain, jabki Samputik path mein har shlok ke pehle aur baad ek Bija ya Lakshmi mantra joda jata hai.',
      },
    ],
  },
};
