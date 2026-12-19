import type { DevotionalDocument } from '../../types/devotional';

export const ganpatiAtharvashirsha: DevotionalDocument = {
  id: 'mantra-ganpati-atharvashirsha',
  domain: 'mantrapdf',
  slug: 'ganpati-atharvashirsha-pdf',
  aliases: ['ganesh atharvashirsha pdf', 'ganpati atharvashirsha', 'atharvashirsha'],
  category: 'mantra',
  originLanguage: 'sa',
  deitySlugs: ['ganesh'],
  festivalSlugs: ['sankashti-chaturthi', 'diwali-lakshmi-puja'],
  dayOfWeek: ['tuesday', 'wednesday'],
  titles: {
    hi: 'श्री गणपति अथर्वशीर्ष',
    mr: 'श्री गणपती अथर्वशीर्ष',
    hinglish: 'Shri Ganpati Atharvashirsha',
    en: 'Sri Ganapati Atharvashirsha PDF',
  },
  seoTitles: {
    en: 'Ganpati Atharvashirsha PDF: Marathi, Hindi, Meaning & 21x Avartan | MantraPDF',
    hi: 'गणपति अथर्वशीर्ष PDF: हिंदी अर्थ व २१ आवर्तन काउंटर सहित | MantraPDF',
    mr: 'गणपती अथर्वशीर्ष मराठी PDF: संपूर्ण अर्थ व २१ आवर्तन काउंटर | MantraPDF',
    hinglish: 'Ganpati Atharvashirsha PDF in Hindi, Marathi & Hinglish | MantraPDF',
  },
  seoDescriptions: {
    en: 'Read & download Ganpati Atharvashirsha PDF in Sanskrit, Hindi, Marathi, and Hinglish with an interactive 11x / 21x Avartan counter (Phalashruti loop).',
    hi: 'संपूर्ण गणपति अथर्वशीर्ष PDF हिंदी और संस्कृत अर्थ, समास-संधि व ११/२१ आवर्तन काउंटर (फलश्रुति नियम) के साथ डाउनलोड करें।',
    mr: 'संपूर्ण गणपती अथर्वशीर्ष मराठी बाळबोध PDF, अर्थ व ११/२१ आवर्तन काउंटर (फलश्रुती नियमासह) मोफत वाचा व डाउनलोड करा.',
    hinglish: 'Ganpati Atharvashirsha PDF free download karein Hinglish, Hindi aur Marathi mein 11x/21x Avartan counter aur arth ke saath.',
  },
  supportsAvartanCounter: true,
  defaultAvartanTargets: [1, 11, 21, 108],
  composer: 'Atharvana Rishi (Ganapati Upanishad)',
  recitationMinutes: 4,
  segments: [
    {
      id: 'ga-shanti',
      label: 'Shanti Mantra',
      sectionType: 'shanti_mantra',
      hi: 'ॐ भद्रं कर्णेभिः शृणुयाम देवाः ।\nभद्रं पश्येमाक्षभिर्यजत्राः ॥\nस्थिरैरङ्गैस्तुष्टुवाग्ँसस्तनूभिः ।\nव्यशेम देवहितं यदायूः ॥\nस्वस्ति न इन्द्रो वृद्धश्रवाः ।\nस्वस्ति नः पूषा विश्ववेदाः ॥\nस्वस्ति नस्तार्क्ष्यो अरिष्टनेमिः ।\nस्वस्ति नो बृहस्पतिर्दधातु ॥\nॐ शान्तिः शान्तिः शान्तिः ॥',
      mr: 'ॐ भद्रं कर्णेभिः शृणुयाम देवाः ।\nभद्रं पश्येमाक्षभिर्यजत्राः ॥\nस्थिरैरङ्गैस्तुष्टुवाग्ँसस्तनूभिः ।\nव्यशेम देवहितं यदायूः ॥\nस्वस्ति न इन्द्रो वृद्धश्रवाः ।\nस्वस्ति नः पूषा विश्ववेदाः ॥\nस्वस्ति नस्तार्क्ष्यो अरिष्टनेमिः ।\nस्वस्ति नो बृहस्पतिर्दधातु ॥\nॐ शान्तिः शान्तिः शान्तिः ॥',
      hinglish:
        'Om bhadram karnebhih shrunuyama devah,\nBhadram pashyema-akshabhir-yajatrah.\nSthirair-angais-tushtuvamsas-tanubhih,\nVyashema devahitam yad-ayuh.\nSvasti na Indro vriddhashravah,\nSvasti nah Pusha vishva-vedah.\nSvasti nas-Tarkshyo arishta-nemih,\nSvasti no Brihaspatir-dadhatu.\nOm shantih shantih shantih.',
      en: 'Om. May we hear with our ears what is auspicious, O Devas; may we see with our eyes what is auspicious, O worthy of worship. With steady limbs and bodies offering praise, may we enjoy the lifespan blessed by the Divine. May Indra, Pushan, Garuda, and Brihaspati bestow well-being upon us. Om Peace, Peace, Peace.',
      samasaBreakdown: 'पश्येम + अक्षभिः + यजत्राः · स्थिरैः + अङ्गैः + तुष्टुवांसः + तनूभिः',
      bhavarth_hi:
        'यह वैदिक शान्ति पाठ है जिसमें साधक अपने कानों से शुभ सुनने, नेत्रों से कल्याणकारी देखने और स्वस्थ शरीर के साथ दीर्घ, सार्थक आयु जीने की प्रार्थना करता है।',
      bhavarth_mr:
        'या वैदिक शांती मंत्रात साधक कानांनी शुभ ऐकण्याची, डोळ्यांनी कल्याणकारी पाहण्याची आणि निरोगी देहासह देवहिताचे दीर्घायुष्य लाभण्याची प्रार्थना करतो.',
      glossary: [
        { term: 'भद्रं', meaning: 'Auspicious, wholesome, free from harm', transliteration: 'Bhadram' },
        { term: 'यजत्राः', meaning: 'Worthy of reverence and offering', transliteration: 'Yajatrah' },
      ],
    },
    {
      id: 'ga-1-2',
      label: 'Verses 1–2 · Namaste Ganapataye',
      sectionType: 'main_text',
      hi: 'हरिः ॐ ॥\nनमस्ते गणपतये ॥\nत्वमेव प्रत्यक्षं तत्त्वमसि । त्वमेव केवलं कर्ताऽसि ।\nत्वमेव केवलं धर्ताऽसि । त्वमेव केवलं हर्ताऽसि ।\nत्वमेव सर्वं खल्विदं ब्रह्मासि ।\nत्वं साक्षादात्मासि नित्यम् ॥ १ ॥\nऋतं वच्मि । सत्यं वच्मि ॥ २ ॥',
      mr: 'हरिः ॐ ॥\nनमस्ते गणपतये ॥\nत्वमेव प्रत्यक्षं तत्त्वमसि । त्वमेव केवलं कर्ताऽसि ।\nत्वमेव केवलं धर्ताऽसि । त्वमेव केवलं हर्ताऽसि ।\nत्वमेव सर्वं खल्विदं ब्रह्मासि ।\nत्वं साक्षादात्मासि नित्यम् ॥ १ ॥\nऋतं वच्मि । सत्यं वच्मि ॥ २ ॥',
      hinglish:
        'Harih Om.\nNamaste Ganapataye.\nTvam-eva pratyaksham tattvam-asi. Tvam-eva kevalam karta-asi.\nTvam-eva kevalam dharta-asi. Tvam-eva kevalam harta-asi.\nTvam-eva sarvam khalv-idam Brahma-asi.\nTvam sakshad-atma-asi nityam. (1)\nRitam vachmi. Satyam vachmi. (2)',
      en: 'Salutations to Ganapati. You alone are the manifest Reality; You alone are the Creator, Sustainer, and Dissolver of all. Verily, all this universe is You as Brahman; You are ever the direct inner Self. I speak cosmic truth; I speak practical truth.',
      samasaBreakdown: 'खलु + इदम् + ब्रह्म + असि · साक्षात् + आत्मा + असि',
      bhavarth_hi:
        'गणपति केवल आकार नहीं, सृष्टि के उत्पत्ति, पालन और संहार के प्रत्यक्ष तत्त्व और हमारे भीतर के साक्षात् आत्मा हैं।',
      bhavarth_mr:
        'श्री गणपती हे केवळ सगुण रूप नसून सृष्टीचे कर्ता, धर्ता व हर्ता असे प्रत्यक्ष परब्रह्म आणि नित्य आत्मतत्त्व आहेत.',
      glossary: [
        { term: 'प्रत्यक्षं', meaning: 'Directly perceptible, self-evident', transliteration: 'Pratyaksham' },
        { term: 'ऋतं', meaning: 'Cosmic order and moral truth', transliteration: 'Ritam' },
      ],
    },
    {
      id: 'ga-3-4',
      label: 'Verses 3–4 · Protection & Satchidananda',
      sectionType: 'main_text',
      hi: 'अव त्वं माम् । अव वक्तारम् । अव श्रोतारम् । अव दातारम् । अव धातारम् ।\nअवानूचानमव शिष्यम् । अव पश्चात्तात् । अव पुरस्तात् ।\nअवोत्तरात्तात् । अव दक्षिणात्तात् । अव चोर्ध्वात्तात् । अधरात्तात् ।\nसर्वतो मां पाहि पाहि समन्तात् ॥ ३ ॥\nत्वं वाङ्मयस्त्वं चिन्मयः । त्वमानन्दमयस्त्वं ब्रह्ममयः ।\nत्वं सच्चिदानन्दोऽद्वितीयोऽसि । त्वं प्रत्यक्षं ब्रह्मासि ।\nत्वं ज्ञानमयो विज्ञानमयोऽसि ॥ ४ ॥',
      mr: 'अव त्वं माम् । अव वक्तारम् । अव श्रोतारम् । अव दातारम् । अव धातारम् ।\nअवानूचानमव शिष्यम् । अव पश्चात्तात् । अव पुरस्तात् ।\nअवोत्तरात्तात् । अव दक्षिणात्तात् । अव चोर्ध्वात्तात् । अधरात्तात् ।\nसर्वतो मां पाहि पाहि समन्तात् ॥ ३ ॥\nत्वं वाङ्मयस्त्वं चिन्मयः । त्वमानन्दमयस्त्वं ब्रह्ममयः ।\nत्वं सच्चिदानन्दोऽद्वितीयोऽसि । त्वं प्रत्यक्षं ब्रह्मासि ।\nत्वं ज्ञानमयो विज्ञानमयोऽसि ॥ ४ ॥',
      hinglish:
        'Ava tvam mam. Ava vaktaram. Ava shrotaram. Ava dataram. Ava dhataram.\nAvanuchanam-ava shishyam. Ava pashchattat. Ava purastat.\nAvottarattat. Ava dakshinattat. Ava chordhvattat. Adharattat.\nSarvato mam pahi pahi samantat. (3)\nTvam vangmayas-tvam chinmayah. Tvam-anandamayas-tvam brahmamayah.\nTvam satchidanando-advitiyo-asi. Tvam pratyaksham Brahma-asi.\nTvam jnanamayo vijnanamayo-asi. (4)',
      en: 'Protect me, the speaker, the listener, the giver, the teacher, and the student. Protect from behind, before, north, south, above, and below; guard me from every side. You are speech, pure consciousness, bliss, and Brahman; You are non-dual Satchidananda, both sacred knowledge and realized wisdom.',
      samasaBreakdown: 'अव + अनूचानम् + अव + शिष्यम् · सत् + चित् + आनन्दः + अद्वितीयः',
      bhavarth_hi:
        'सभी दिशाओं से रक्षा की प्रार्थना के साथ साधक गणपति को वाणी, चेतना, आनन्द और ज्ञान-विज्ञान का मूल स्रोत मानता है।',
      bhavarth_mr:
        'सर्व दिशांनी रक्षण करण्याची प्रार्थना करून, गणपती हे वाङ्मय, चिन्मय, आनंदमय आणि ज्ञान-विज्ञानमय सच्चिदानंद असल्याचे स्तवन केले आहे.',
      glossary: [
        { term: 'अनूचानम्', meaning: 'A learned reciter and teacher of Vedas', transliteration: 'Anuchanam' },
        { term: 'चिन्मयः', meaning: 'Filled with pure consciousness', transliteration: 'Chinmayah' },
      ],
    },
    {
      id: 'ga-5-6',
      label: 'Verses 5–6 · Panchabhuta & Muladhara',
      sectionType: 'main_text',
      hi: 'सर्वं जगदिदं त्वत्तो जायते । सर्वं जगदिदं त्वत्तस्तिष्ठति ।\nसर्वं जगदिदं त्वयि लयमेष्यति । सर्वं जगदिदं त्वयि प्रत्येति ।\nत्वं भूमिरापोऽनलोऽनिलो नभः । त्वं चत्वारि वाक्पदानि ॥ ५ ॥\nत्वं गुणत्रयातीतः । त्वमवस्थात्रयातीतः । त्वं देहत्रयातीतः । त्वं कालत्रयातीतः ।\nत्वं मूलाधारस्थितोऽसि नित्यम् । त्वं शक्तित्रयात्मकः ।\nत्वां योगिनो ध्यायन्ति नित्यम् ।\nत्वं ब्रह्मा त्वं विष्णुस्त्वं रुद्रस्त्वमिन्द्रस्त्वमग्निस्त्वं वायुस्त्वं सूर्यस्त्वं चन्द्रमास्त्वं ब्रह्म भूर्भुवः स्वरोम् ॥ ६ ॥',
      mr: 'सर्वं जगदिदं त्वत्तो जायते । सर्वं जगदिदं त्वत्तस्तिष्ठति ।\nसर्वं जगदिदं त्वयि लयमेष्यति । सर्वं जगदिदं त्वयि प्रत्येति ।\nत्वं भूमिरापोऽनलोऽनिलो नभः । त्वं चत्वारि वाक्पदानि ॥ ५ ॥\nत्वं गुणत्रयातीतः । त्वमवस्थात्रयातीतः । त्वं देहत्रयातीतः । त्वं कालत्रयातीतः ।\nत्वं मूलाधारस्थितोऽसि नित्यम् । त्वं शक्तित्रयात्मकः ।\nत्वां योगिनो ध्यायन्ति नित्यम् ।\nत्वं ब्रह्मा त्वं विष्णुस्त्वं रुद्रस्त्वमिन्द्रस्त्वमग्निस्त्वं वायुस्त्वं सूर्यस्त्वं चन्द्रमास्त्वं ब्रह्म भूर्भुवः स्वरोम् ॥ ६ ॥',
      hinglish:
        'Sarvam jagad-idam tvatto jayate. Sarvam jagad-idam tvattas-tishthati.\nSarvam jagad-idam tvayi layam-eshyati. Sarvam jagad-idam tvayi pratyeti.\nTvam bhumir-apo-analo-anilo nabhah. Tvam chatvari vak-padani. (5)\nTvam guna-trayatitah. Tvam-avastha-trayatitah. Tvam deha-trayatitah. Tvam kala-trayatitah.\nTvam muladhara-sthito-asi nityam. Tvam shakti-trayatmakah.\nTvam yogino dhyayanti nityam.\nTvam Brahma tvam Vishnus-tvam Rudras-tvam-Indras-tvam-Agnis-tvam Vayus-tvam Suryas-tvam Chandramas-tvam Brahma Bhur-Bhuvah-Svar-Om. (6)',
      en: 'This entire universe arises from You, rests in You, and dissolves into You. You are earth, water, fire, air, and ether, and the four stages of speech. Beyond the three gunas, states of consciousness, bodies, and divisions of time, You abide eternally at the Muladhara chakra, contemplated by yogis as Brahma, Vishnu, Rudra, and the cosmic Vyahrutis.',
      samasaBreakdown: 'भूमिः + आपः + अनलः + अनिलः + नभः · गुण + त्रय + अतीतः',
      bhavarth_hi:
        'पंचमहाभूत, वाणी के चार स्तर (परा, पश्यन्ती, मध्यमा, वैखरी) और मूलाधार चक्र में स्थित नित्य चैतन्य स्वरूप गणपति ही हैं।',
      bhavarth_mr:
        'पंचमहाभूते, चार वाणी, त्रिगुण, तीन अवस्था व मूलाधार चक्राचे अधिष्ठान असलेले योगींचे ध्यानस्वरूप गणपतीच आहेत.',
      glossary: [
        { term: 'मूलाधारस्थितोऽसि', meaning: 'Seated eternally in the Muladhara (root) energy center', transliteration: 'Muladhara-sthito-asi' },
      ],
    },
    {
      id: 'ga-7-moola',
      label: 'Verse 7 · Ganesh Vidya & Moola Mantra',
      sectionType: 'moola_mantra',
      hi: 'गणादिं पूर्वमुच्चार्य वर्णादींस्तदनन्तरम् ।\nअनुस्वारः परतरः । अर्धेन्दुलसितम् । तारेण ऋद्धम् ।\nएतत्तव मनुस्वरूपम् । गकारः पूर्वरूपम् । अकारो मध्यमरूपम् ।\nअनुस्वारश्चान्त्यरूपम् । बिन्दुरुत्तररूपम् । नादः संधानम् ।\nसंहिता सन्धिः । सैषा गणेशविद्या । गणक ऋषिः ।\nनिचृद्गायत्रीच्छन्दः । गणपतिर्देवता ।\nॐ गं गणपतये नमः ॥ ७ ॥',
      mr: 'गणादिं पूर्वमुच्चार्य वर्णादींस्तदनन्तरम् ।\nअनुस्वारः परतरः । अर्धेन्दुलसितम् । तारेण ऋद्धम् ।\nएतत्तव मनुस्वरूपम् । गकारः पूर्वरूपम् । अकारो मध्यमरूपम् ।\nअनुस्वारश्चान्त्यरूपम् । बिन्दुरुत्तररूपम् । नादः संधानम् ।\nसंहिता सन्धिः । सैषा गणेशविद्या । गणक ऋषिः ।\nनिचृद्गायत्रीच्छन्दः । गणपतिर्देवता ।\nॐ गं गणपतये नमः ॥ ७ ॥',
      hinglish:
        'Ganadim purvam-uchcharya varnadims-tad-anantaram.\nAnusvarah paratarah. Ardhendu-lasitam. Tarena riddham.\nEtat-tava manu-svarupam. Gakarah purva-rupam. Akaro madhyama-rupam.\nAnusvarash-chantya-rupam. Bindur-uttara-rupam. Nadah sandhanam.\nSamhita sandhih. Saisha Ganesh-vidya. Ganaka rishih.\nNichrid-gayatri chhandah. Ganapatir-devata.\nOm Gam Ganapataye Namah. (7)',
      en: 'Uttering "Ga" first, followed by "a" and the crescent-crowned nasal resonance "m", joined with the sacred Pranava Om: this forms Your Bija mantra "Om Gam Ganapataye Namah", whose seer is Ganaka, meter is Nichrid-Gayatri, and presiding deity is Ganapati.',
      samasaBreakdown: 'गण + आदिम् · अर्ध + इन्दु + लसितम् · अनुस्वारः + च + अन्त्य + रूपम्',
      bhavarth_hi:
        'यहाँ "गं" बीज मन्त्र की ध्वनि-संरचना और "ॐ गं गणपतये नमः" इस मूल गणेश विद्या का वर्णन है।',
      bhavarth_mr:
        'येथे "गं" या एकाक्षरी बीजमंत्राची नाद-रचना व "ॐ गं गणपतये नमः" या गणेशविद्येचे वर्णन आहे.',
    },
    {
      id: 'ga-8-10',
      label: 'Verses 8–10 · Ganesh Gayatri & Dhyana',
      sectionType: 'main_text',
      hi: 'एकदन्ताय विद्महे वक्रतुण्डाय धीमहि । तन्नो दन्ती प्रचोदयात् ॥ ८ ॥\nएकदन्तं चतुर्हस्तं पाशमङ्कुशधारिणम् ।\nरदं च वरदं हस्तैर्बिभ्राणं मूषकध्वजम् ।\nरक्तं लम्बोदरं शूर्पकर्णकं रक्तवाससम् ।\nरक्तगन्धानुलिप्ताङ्गं रक्तपुष्पैः सुपूजितम् ।\nभक्तानुकम्पिनं देवं जगत्कारणमच्युतम् ।\nआविर्भूतं च सृष्ट्यादौ प्रकृतेः पुरुषात्परम् ।\nएवं ध्यायति यो नित्यं स योगी योगिनां वरः ॥ ९ ॥\nनमो व्रातपतये नमो गणपतये नमः प्रमथपतये ।\nनमस्तेऽस्तु लम्बोदरायैकदन्ताय विघ्ननाशिने शिवसुताय श्रीवरदमूर्तये नमः ॥ १० ॥',
      mr: 'एकदन्ताय विद्महे वक्रतुण्डाय धीमहि । तन्नो दन्ती प्रचोदयात् ॥ ८ ॥\nएकदन्तं चतुर्हस्तं पाशमङ्कुशधारिणम् ।\nरदं च वरदं हस्तैर्बिभ्राणं मूषकध्वजम् ।\nरक्तं लम्बोदरं शूर्पकर्णकं रक्तवाससम् ।\nरक्तगन्धानुलिप्ताङ्गं रक्तपुष्पैः सुपूजितम् ।\nभक्तानुकम्पिनं देवं जगत्कारणमच्युतम् ।\nआविर्भूतं च सृष्ट्यादौ प्रकृतेः पुरुषात्परम् ।\nएवं ध्यायति यो नित्यं स योगी योगिनां वरः ॥ ९ ॥\nनमो व्रातपतये नमो गणपतये नमः प्रमथपतये ।\nनमस्तेऽस्तु लम्बोदरायैकदन्ताय विघ्ननाशिने शिवसुताय श्रीवरदमूर्तये नमः ॥ १० ॥',
      hinglish:
        'Ekadantaya vidmahe vakratundaya dhimahi, tanno Danti prachodayat. (8)\nEkadantam chatur-hastam pasham-ankusha-dharinam.\nRadam cha varadam hastair-bibhranam mushaka-dhvajam.\nRaktam lambodaram shurpa-karnakam raktavasasam.\nRaktagandhanu-liptangam raktapushpaih supujitam.\nBhaktanukampinam devam jagat-karanam-achyutam.\nAvirbhutam cha srishtyadau prakriteh purushat-param.\nEvam dhyayati yo nityam sa yogi yoginam varah. (9)\nNamo Vratapataye namo Ganapataye namah Pramathapataye.\nNamaste-astu Lambodaraya-Ekadantaya Vighnanashine Shivasutaya Shri Varadamurtaye namah. (10)',
      en: 'We contemplate Ekadanta and meditate on Vakratunda; may the Tusked One illumine our intellect. Four-armed, holding noose, goad, broken tusk, and boon gesture, Mouse-bannered, adorned in red sandalwood and red flowers, compassionate to devotees and prior to creation: whoever meditates thus is foremost among yogis. Salutations to the Lord of hosts, Destroyer of obstacles, Son of Shiva, Bestower of boons.',
      samasaBreakdown: 'पाशम् + अङ्कुश + धारिणम् · लम्बोदराय + एकदन्ताय + विघ्ननाशिने',
      bhavarth_hi:
        'गणेश गायत्री, चतुर्भुज सगुण ध्यान रूप और अन्त में विघ्नविनाशक श्री वरदमूर्ति को प्रणाम। बहु-आवर्तन पाठ में यहीं तक दोहराया जाता है।',
      bhavarth_mr:
        'गणेश गायत्री, चतुर्भुज ध्यान आणि वरदमूर्तींना वंदन. ११ किंवा २१ आवर्तनांच्या पठणात पहिल्या नऊ/वीस आवर्तनांत येथपर्यंतच पठण केले जाते.',
    },
    {
      id: 'ga-phalashruti',
      label: 'Phalashruti · Recite Only on Final Avartan',
      sectionType: 'phalashruti',
      skipInIntermediateAvartans: true,
      hi: 'एतदथर्वशीर्षं योऽधीते स ब्रह्मभूयाय कल्पते ।\nस सर्वविघ्नैर्न बाध्यते । स सर्वतः सुखमेधते ।\nस पञ्चमहापापात् प्रमुच्यते ।\nसायमधीयानो दिवसकृतं पापं नाशयति ।\nप्रातरधीयानो रात्रिकृतं पापं नाशयति ।\nसायं प्रातः प्रयुञ्जानो अपापो भवति ।\nसर्वत्राधीयानोऽपविघ्नो भवति । धर्मार्थकाममोक्षं च विन्दति ॥\nइदम् अथर्वशीर्षम् अशिश्याय न देयम् । यो यदि मोहाद्दास्यति स पापीयान् भवति ।\nसहस्रावर्तनात् यं यं काममधीते तं तमनेन साधयेत् ॥\nअनेन गणपतिमभिषिञ्चति स वाग्मी भवति । चतुर्थ्यामनश्नन् जपति स विद्यावान् भवति ।\nइत्यथर्वणवाक्यम् । ब्रह्माद्यावरणं विद्यात् न बिभेति कदाचनेति ॥\n॥ इति श्रीगणपत्यथर्वशीर्षं समाप्तम् ॥',
      mr: 'एतदथर्वशीर्षं योऽधीते स ब्रह्मभूयाय कल्पते ।\nस सर्वविघ्नैर्न बाध्यते । स सर्वतः सुखमेधते ।\nस पञ्चमहापापात् प्रमुच्यते ।\nसायमधीयानो दिवसकृतं पापं नाशयति ।\nप्रातरधीयानो रात्रिकृतं पापं नाशयति ।\nसायं प्रातः प्रयुञ्जानो अपापो भवति ।\nसर्वत्राधीयानोऽपविघ्नो भवति । धर्मार्थकाममोक्षं च विन्दति ॥\nइदम् अथर्वशीर्षम् अशिष्याय न देयम् । यो यदि मोहाद्दास्यति स पापीयान् भवति ।\nसहस्रावर्तनात् यं यं काममधीते तं तमनेन साधयेत् ॥\nअनेन गणपतिमभिषिञ्चति स वाग्मी भवति । चतुर्थ्यामनश्नन् जपति स विद्यावान् भवति ।\nइत्यथर्वणवाक्यम् । ब्रह्माद्यावरणं विद्यात् न बिभेति कदाचनेति ॥\n॥ इति श्रीगणपत्यथर्वशीर्षं समाप्तम् ॥',
      hinglish:
        'Etad-atharvashirsham yo-adhite sa brahma-bhuyaya kalpate.\nSa sarva-vighnair-na badhyate. Sa sarvatah sukham-edhate.\nSa pancha-mahapapat pramuchyate.\nSayam-adhiyano divasa-kritam papam nashayati.\nPratar-adhiyano ratri-kritam papam nashayati.\nSayam pratah prayunjano apapo bhavati.\nSarvatradhiyano-apavighno bhavati. Dharmartha-kama-moksham cha vindati.\nIdam-atharvashirsham ashishyaya na deyam... Sahasravartanat yam yam kamam-adhite tam tam-anena sadhayet.\nAnena Ganapatim-abhishinchati sa vagmi bhavati. Chaturthyam-anashnan japati sa vidyavan bhavati.\nIty-atharvana-vakyam. Brahmadyavaranam vidyat na bibheti kadachaneti.\nIti Shri Ganapati Atharvashirsham Samaptam.',
      en: 'Whoever studies this Atharvashirsha becomes fit for realization of Brahman, remains unobstructed by obstacles, prospers everywhere in joy, and attains Dharma, Artha, Kama, and Moksha. Chanted during Abhishek, it grants eloquence; chanted fasting on Chaturthi, it bestows wisdom and fearlessness.',
      bhavarth_hi:
        'फलश्रुति में अथर्वशीर्ष के नियमित पाठ, सहस्रावर्तन, अभिषेक और चतुर्थी उपवास-पाठ के आध्यात्मिक एवं व्यावहारिक फल का वर्णन है। पारंपरिक ११ या २१ आवर्तन में फलश्रुति केवल अंतिम आवर्तन में पढ़ी जाती है।',
      bhavarth_mr:
        'फलश्रुतीमध्ये अथर्वशीर्षाच्या नित्य पठणाचे, अभिषेकाचे व संकष्टी चतुर्थीच्या उपवासात केलेल्या जपाचे फळ सांगितले आहे. ११ किंवा २१ आवर्तनांत फलश्रुती फक्त शेवटच्या आवर्तनात म्हणावी.',
    },
  ],
  ritualContext: {
    whenToRecite:
      'Traditionally recited during morning puja, Sankashti Chaturthi (before moonrise), Tuesdays, and Ganeshotsav in sets of 1, 11, or 21 Avartans.',
    whenToReciteByLocale: {
      hi: 'पारंपरिक रूप से प्रातः पूजा, संकष्टी चतुर्थी (चंद्रोदय से पहले), मंगलवार और गणेशोत्सव में १, ११ या २१ आवर्तन के रूप में पढ़ा जाता है।',
      mr: 'सकाळची पूजा, संकष्टी चतुर्थी (चंद्रोदयापूर्वी), मंगळवार आणि गणेशोत्सवात १, ११ किंवा २१ आवर्तनांत म्हटले जाते.',
    },
    avartanRuleNote:
      'During 11x or 21x Avartan recitation, chant from "Om Bhadram Karnebhih" through Verse 10 ("...Varadamurtaye Namah") on every round, skipping the Phalashruti until the final (11th or 21st) round.',
    avartanRuleNoteByLocale: {
      hi: '११ या २१ आवर्तन करते समय प्रथम से १०वें (या २०वें) आवर्तन तक १०वें श्लोक ("...श्रीवरदमूर्तये नमः") तक ही पढ़ें और फलश्रुति केवल अंतिम (११वें या २१वें) आवर्तन में पढ़ें।',
      mr: '११ किंवा २१ आवर्तने करताना शेवटच्या फेरीआधी दशम मंत्र ("...श्रीवरदमूर्तये नमः") पर्यंतच पठण करावे आणि फलश्रुती केवळ शेवटच्या आवर्तनात म्हणावी.',
    },
    traditionalSequenceNextSlug: 'sankatnashan-ganesh-stotra-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta-ganpati-aarti-pdf',
        label: 'Pair with Sukhkarta Dukhharta (Marathi Ganpati Aarti)',
        labelByLocale: {
          hi: 'सुखकर्ता दुखहर्ता (गणपति आरती) जोड़ें',
          mr: 'सुखकर्ता दुखहर्ता (गणपती आरती) जोडा',
        },
        url: 'https://aartipdf.in/',
      },
      {
        domain: 'aartipdf',
        slug: 'ganesh-ji-ki-aarti-pdf',
        label: 'Pair with Ganesh Ji Ki Aarti (Jai Ganesh Deva)',
        labelByLocale: {
          hi: 'जय गणेश देवा आरती (AartiPDF) जोड़ें',
          mr: 'गणेश जी की आरती (जय गणेश देवा) जोडा',
        },
        url: 'https://aartipdf.in/',
      },
      {
        domain: 'bhajanpdf',
        slug: 'haripath-abhang-pdf',
        label: 'Continue with Haripath on BhajanPDF',
        labelByLocale: {
          hi: 'BhajanPDF पर हरिपाठ पढ़ें',
          mr: 'BhajanPDF वर हरिपाठ वाचा',
        },
        url: 'https://bhajanpdf.in/',
      },
    ],
    scienceAndMindfulnessNote:
      'Rhythmic Sanskrit recitation regulates exhalation length and vagal tone, while keeping count across 11 or 21 structured loops builds sustained attentional focus without mental fragmentation.',
    scienceAndMindfulnessNoteByLocale: {
      hi: 'लयबद्ध संस्कृत उच्चारण श्वास के नि:श्वसन को संतुलित करता है, और ११ या २१ आवर्तनों की व्यवस्थित गिनती मन की एकाग्रता को सुदृढ़ बनाती है।',
      mr: 'लयबद्ध संस्कृत पठणामुळे श्वासोच्छ्वासाची गती शांत होते आणि ११ किंवा २१ आवर्तनांच्या मोजणीतून मनाची एकाग्रता टिकून राहते.',
    },
    sourceNote: 'Ganapati Upanishad (Atharvaveda tradition), standardized Sanskrit Devanagari & Marathi Balbodh text.',
    sourceNoteByLocale: {
      hi: 'गणपति उपनिषद (अथर्ववेद परंपरा), प्रामाणिक संस्कृत देवनागरी एवं मराठी बाळबोध पाठ।',
      mr: 'गणपती उपनिषद (अथर्ववेद परंपरा), शुद्ध संस्कृत देवनागरी व मराठी बाळबोध पाठ.',
    },
  },
  qa: [
    {
      question: 'What is Ganpati Atharvashirsha and who wrote it?',
      answer:
        'Sri Ganapati Atharvashirsha (also called Ganapati Upanishad) is a short Atharvavedic Upanishad attributed to Rishi Ganaka as its seer in the Atharvana tradition. It unites philosophy, the Om Gam Ganapataye Namah Bija mantra, Ganesh Gayatri, and a closing Phalashruti in clear Sanskrit prose and verse.',
    },
    {
      question: 'How to read Ganpati Atharvashirsha for 11 or 21 Avartans?',
      answer:
        'In traditional 11x or 21x Ganpati Atharvashirsha Avartans, recite the Shanti Mantra and Verses 1 to 10 on rounds 1 through 20, ending at Shri Varadamurtaye Namah. Include the Phalashruti (Etad-atharvashirsham yo-adhite...) only once on the final round.',
    },
    {
      question: 'When and how many times should Ganpati Atharvashirsha be chanted?',
      answer:
        'Devotees commonly read it once during daily morning puja, or 11 or 21 times on Tuesdays, Wednesdays, monthly Sankashti Chaturthi (before moonrise), and throughout Ganeshotsav.',
    },
    {
      question: 'Can I download Ganpati Atharvashirsha PDF in Marathi and Hindi with an Avartan tracker?',
      answer:
        'Yes. Switch tabs above between Marathi Balbodh, Hindi, Hinglish, and English, or open the PDF Customizer to generate a print-ready A4 PDF with an optional 21-Avartan tick-box grid.',
    },
  ],
  qaByLocale: {
    hi: [
      {
        question: 'गणपति अथर्वशीर्ष किसने लिखा और यह किस वेद का भाग है?',
        answer:
          'श्री गणपति अथर्वशीर्ष अथर्ववेद परंपरा का उपनिषद (गणपति उपनिषद) है, जिसके मंत्रद्रष्टा गणक ऋषि हैं।',
      },
      {
        question: '११ या २१ आवर्तन पाठ में फलश्रुति कब पढ़नी चाहिए?',
        answer:
          'पहले से २०वें आवर्तन तक दशम मंत्र ("...श्रीवरदमूर्तये नमः") तक ही पाठ करें, और फलश्रुति केवल अंतिम (११वें या २१वें) आवर्तन के अंत में एक बार पढ़ें।',
      },
      {
        question: 'संकष्टी चतुर्थी पर गणपति अथर्वशीर्ष पाठ का सही समय क्या है?',
        answer:
          'मंगलवार, बुधवार, संकष्टी चतुर्थी (चंद्रोदय से पहले) और गणेशोत्सव के दिनों में प्रातः या संध्या पाठ उत्तम माना जाता है।',
      },
    ],
    mr: [
      {
        question: 'गणपती अथर्वशीर्ष कोणी रचले आणि ते कोणत्या वेदात आहे?',
        answer:
          'श्री गणपती अथर्वशीर्ष हे अथर्ववेद परंपरेतील उपनिषद असून त्याचे ऋषी गणक आहेत.',
      },
      {
        question: '२१ आवर्तनांच्या पठणात फलश्रुती केव्हा म्हणावी?',
        answer:
          '१ ते २० आवर्तनांत "श्रीवरदमूर्तये नमः" पर्यंतच पठण करावे आणि २१व्या शेवटच्या आवर्तनात फलश्रुती म्हणावी.',
      },
    ],
    hinglish: [
      {
        question: 'Ganpati Atharvashirsha kya hai aur kisne likha hai?',
        answer:
          'Ganpati Atharvashirsha Atharvaveda parampara ka ek Upanishad hai jiske Rishi Ganaka hain. Ismein "Om Gam Ganapataye Namah" Bija mantra aur Ganesh Gayatri aati hai.',
      },
      {
        question: '21 Avartan mein Phalashruti kab padhni chahiye?',
        answer:
          'Rounds 1 se 20 tak sirf Verse 10 ("Varadamurtaye Namah") tak padhein, aur Phalashruti sirf 21st round ke end mein padhein.',
      },
    ],
  },
};
