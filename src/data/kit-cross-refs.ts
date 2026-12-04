import type { CrossSiteKitRef } from '../types/devotional';

/**
 * Minimal cross-domain text registry so /booklet-builder?kit=... can assemble
 * combined Puja Kit PDFs (e.g., Mantra + Aarti + Bhajan) 100% offline with zero CORS calls.
 */
export const CROSS_SITE_KIT_REFS: CrossSiteKitRef[] = [
  {
    slug: 'sukhkarta-dukhharta',
    domain: 'aartipdf',
    titleEn: 'Sukhkarta Dukhharta (Ganpati Aarti)',
    titleHi: 'सुखकर्ता दुःखहर्ता (गणपति आरती)',
    titleMr: 'सुखकर्ता दुःखहर्ता (गणपती आरती)',
    originLanguage: 'mr',
    segments: [
      {
        id: 'sd-1',
        label: 'Stanza 1 & Dhrupad',
        hi: 'सुखकर्ता दुःखहर्ता वार्ता विघ्नाची ।\nनुरवी पुरवी प्रेम कृपा जयाची ॥\nसर्वांगी सुंदर उटी शेंदुराची ।\nकंठी झळके माळ मुक्ताफळांची ॥ १ ॥\n\nजय देव जय देव जय मंगलमूर्ती ।\nदर्शनमात्रे मनकामना पुरती ॥ ध्रु० ॥',
        mr: 'सुखकर्ता दुःखहर्ता वार्ता विघ्नाची ।\nनुरवी पुरवी प्रेम कृपा जयाची ॥\nसर्वांगी सुंदर उटी शेंदुराची ।\nकंठी झळके माळ मुक्ताफळांची ॥ १ ॥\n\nजय देव जय देव जय मंगलमूर्ती ।\nदर्शनमात्रे मनकामना पुरती ॥ ध्रु० ॥',
        hinglish:
          'Sukhkarta dukhharta varta vighnachi,\nNurvi purvi prem krupa jayachi.\nSarvangi sundar uti shendurachi,\nKanthi jhalke maal muktaphalanchi.\n\nJai dev jai dev jai Mangalmurti,\nDarshan-matre manakamana purti.',
        en: 'Giver of joy and remover of sorrow and obstacles; whose grace overflows with love. Adorned with vermilion paste and a garland of pearls; Hail to the auspicious Lord whose mere darshan fulfills heartfelt prayers.',
      },
      {
        id: 'sd-2',
        label: 'Stanza 2',
        hi: 'रत्नखचित फरा तुज गौरीकुमरा ।\nचंदनाची उटी कुंकुमकेशरा ॥\nहिरेजडित मुकुट शोभतो बरा ।\nरुणझुणती नूपुरे चरणी घागरिया ॥ २ ॥',
        mr: 'रत्नखचित फरा तुज गौरीकुमरा ।\nचंदनाची उटी कुंकुमकेशरा ॥\nहिरेजडित मुकुट शोभतो बरा ।\nरुणझुणती नूपुरे चरणी घागरिया ॥ २ ॥',
        hinglish:
          'Ratnakhachit phara tuj Gaurikumara,\nChandanachi uti kumkum-keshara.\nHirejadit mukut shobhato bara,\nRunajhunati nupure charani ghagariya.',
        en: 'Son of Gauri, adorned with a jeweled crown, sandalwood-saffron paste, and softly chiming anklets on Your feet.',
      },
      {
        id: 'sd-3',
        label: 'Stanza 3',
        hi: 'लंबोदर पीतांबर फणिवरबंधना ।\nसरळ सोंड वक्रतुंड त्रिनयना ॥\nदास रामाचा वाट पाहे सदना ।\nसंकटी पावावे निर्वाणी रक्षावे सुरवरवंदना ॥ ३ ॥',
        mr: 'लंबोदर पीतांबर फणिवरबंधना ।\nसरळ सोंड वक्रतुंड त्रिनयना ॥\nदास रामाचा वाट पाहे सदना ।\nसंकटी पावावे निर्वाणी रक्षावे सुरवरवंदना ॥ ३ ॥',
        hinglish:
          'Lambodar pitambar phanivar-bandhana,\nSaral sond vakratunda trinayana.\nDas Ramacha vaat pahe sadana,\nSankati pavave nirvani rakshave survar-vandana.',
        en: 'O Lambodara clad in yellow silk with the serpent sash, straight trunk and three eyes — Samartha Ramdas awaits You at home; protect us in times of crisis.',
      },
    ],
  },
  {
    slug: 'jai-ganesh-deva',
    domain: 'aartipdf',
    titleEn: 'Jai Ganesh Deva (Ganpati Aarti)',
    titleHi: 'जय गणेश देवा (गणपति आरती)',
    titleMr: 'जय गणेश देवा (गणपती आरती)',
    originLanguage: 'hi',
    segments: [
      {
        id: 'jgd-1',
        label: 'Chorus & Verse 1',
        hi: 'जय गणेश जय गणेश जय गणेश देवा ।\nमाता जाकी पार्वती पिता महादेवा ॥\nएकदंत दयावंत चार भुजाधारी ।\nमाथे पर तिलक सोहे मूसे की सवारी ॥',
        mr: 'जय गणेश जय गणेश जय गणेश देवा ।\nमाता जाकी पार्वती पिता महादेवा ॥\nएकदंत दयावंत चार भुजाधारी ।\nमाथे पर तिलक सोहे मूसे की सवारी ॥',
        hinglish:
          'Jai Ganesh jai Ganesh jai Ganesh Deva,\nMata jaki Parvati pita Mahadeva.\nEkadant dayavant char bhujadhari,\nMathe par tilak sohe muse ki savari.',
        en: 'Victory to Lord Ganesha, son of Mother Parvati and Lord Mahadeva; the single-tusked, compassionate four-armed Lord with tilak on His forehead and the mouse as His mount.',
      },
    ],
  },
  {
    slug: 'mantra-pushpanjali',
    domain: 'aartipdf',
    titleEn: 'Mantra Pushpanjali',
    titleHi: 'मन्त्रपुष्पाञ्जलि',
    titleMr: 'मंत्रपुष्पांजली',
    originLanguage: 'sa',
    segments: [
      {
        id: 'mp-1',
        label: 'Yajnena Yajnamayajanta',
        hi: 'ॐ यज्ञेन यज्ञमयजन्त देवास्तानि धर्माणि प्रथमान्यासन् ।\nते ह नाकं महिमानः सचन्त यत्र पूर्वे साध्याः सन्ति देवाः ॥ १ ॥',
        mr: 'ॐ यज्ञेन यज्ञमयजन्त देवास्तानि धर्माणि प्रथमान्यासन् ।\nते ह नाकं महिमानः सचन्त यत्र पूर्वे साध्याः सन्ति देवाः ॥ १ ॥',
        hinglish:
          'Om yajnena yajnamayajanta devastani dharmani prathamanyasan,\nTe ha nakam mahimanah sachanta yatra purve sadhyah santi devah.',
        en: 'Through sacred offering the devas worshipped the supreme cosmic order; those foremost dharmas lead to the luminous realm of the ancient wise.',
      },
    ],
  },
  {
    slug: 'haripath',
    domain: 'bhajanpdf',
    titleEn: 'Haripath (Abhang 1 — Sant Dnyaneshwar)',
    titleHi: 'हरिपाठ (अभंग १ — संत ज्ञानेश्वर)',
    titleMr: 'हरिपाठ (अभंग १ — संत ज्ञानेश्वर)',
    originLanguage: 'mr',
    segments: [
      {
        id: 'hp-1',
        label: 'Abhang 1',
        hi: 'देवाचिये द्वारीं उभा क्षणभरी । तेणें मुक्ति चारी साधियेल्या ॥ १ ॥\nहरि मुखें म्हणा हरि मुखें म्हणा । पुण्याची गणना कोण करीं ॥ २ ॥',
        mr: 'देवाचिये द्वारीं उभा क्षणभरी । तेणें मुक्ति चारी साधियेल्या ॥ १ ॥\nहरि मुखें म्हणा हरि मुखें म्हणा । पुण्याची गणना कोण करीं ॥ २ ॥',
        hinglish:
          'Devachiye dvari ubha kshanabhari, tene mukti chari sadhiyelya.\nHari mukhe mhana Hari mukhe mhana, punyachi ganana kon kari.',
        en: 'Standing even for a moment at the threshold of the Divine grants the fourfold liberation; chant Hari with your tongue—who can count such merit?',
      },
    ],
  },
];

export function getCrossSiteKitRef(slug: string): CrossSiteKitRef | undefined {
  return CROSS_SITE_KIT_REFS.find((item) => item.slug === slug);
}
