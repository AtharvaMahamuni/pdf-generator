import type { CrossSiteKitRef } from '../types/devotional';

/**
 * Minimal cross-domain text registry so /booklet-builder?kit=... can assemble
 * combined Puja Kit PDFs (e.g., Mantra + Aarti + Bhajan) 100% offline with zero CORS calls.
 */
export const CROSS_SITE_KIT_REFS: CrossSiteKitRef[] = [
  {
    slug: 'sukhkarta-dukhharta-ganpati-aarti-pdf',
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
    ],
  },
  {
    slug: 'ganesh-ji-ki-aarti-pdf',
    domain: 'aartipdf',
    titleEn: 'Ganesh Ji Ki Aarti (Jai Ganesh Deva)',
    titleHi: 'गणेश जी की आरती (जय गणेश देवा)',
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
    slug: 'mantra-pushpanjali-pdf',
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
    slug: 'haripath-abhang-pdf',
    domain: 'bhajanpdf',
    titleEn: 'Haripath (Abhang 1: Sant Dnyaneshwar)',
    titleHi: 'हरिपाठ (अभंग १: संत ज्ञानेश्वर)',
    titleMr: 'हरिपाठ (अभंग १: संत ज्ञानेश्वर)',
    originLanguage: 'mr',
    segments: [
      {
        id: 'hp-1',
        label: 'Abhang 1',
        hi: 'देवाचिये द्वारीं उभा क्षणभरी । तेणें मुक्ति चारी साधियेल्या ॥ १ ॥\nहरि मुखें म्हणा हरि मुखें म्हणा । पुण्याची गणना कोण करीं ॥ २ ॥',
        mr: 'देवाचिये द्वारीं उभा क्षणभरी । तेणें मुक्ति चारी साधियेल्या ॥ १ ॥\nहरि मुखें म्हणा हरि मुखें म्हणा । पुण्याची गणना कोण करीं ॥ २ ॥',
        hinglish:
          'Devachiye dvari ubha kshanabhari, tene mukti chari sadhiyelya.\nHari mukhe mhana Hari mukhe mhana, punyachi ganana kon kari.',
        en: 'Standing even for a moment at the threshold of the Divine grants the fourfold liberation; chant Hari with your tongue: who can count such merit?',
      },
    ],
  },
  {
    slug: 'laxmi-ji-ki-aarti-pdf',
    domain: 'aartipdf',
    titleEn: 'Laxmi Ji Ki Aarti (Om Jai Lakshmi Mata)',
    titleHi: 'लक्ष्मी जी की आरती (ओम जय लक्ष्मी माता)',
    titleMr: 'लक्ष्मी जी की आरती (ओम जय लक्ष्मी माता)',
    originLanguage: 'hi',
    segments: [
      {
        id: 'lj-mkit',
        label: 'Aarti Refrain',
        hi: 'ॐ जय लक्ष्मी माता, मैया जय लक्ष्मी माता।\nतुमको निशदिन सेवत, हर विष्णु विधाता॥',
        mr: 'ॐ जय लक्ष्मी माता, मैया जय लक्ष्मी माता।\nतुमको निशदिन सेवत, हर विष्णु विधाता॥',
        hinglish: 'Om jai Lakshmi mata, maiya jai Lakshmi mata.\nTumko nishdin sevat, Har Vishnu vidhata.',
        en: 'Hail Mother Lakshmi, served day and night by Shiva, Vishnu, and Brahma alike.',
      },
    ],
  },
  {
    slug: 'hanuman-ji-ki-aarti-pdf',
    domain: 'aartipdf',
    titleEn: 'Hanuman Ji Ki Aarti (Aarti Kije Hanuman Lala Ki)',
    titleHi: 'हनुमान जी की आरती (आरती कीजै हनुमान लला की)',
    titleMr: 'हनुमान जी की आरती (आरती कीजै हनुमान लला की)',
    originLanguage: 'hi',
    segments: [
      {
        id: 'hj-mkit',
        label: 'Aarti Refrain',
        hi: 'आरती कीजै हनुमान लला की। दुष्ट दलन रघुनाथ कला की॥\nजाके बल से गिरिवर कांपे। रोग दोष जाके निकट न झांपे॥',
        mr: 'आरती कीजै हनुमान लला की। दुष्ट दलन रघुनाथ कला की॥\nजाके बल से गिरिवर कांपे। रोग दोष जाके निकट न झांपे॥',
        hinglish: 'Aarti kije Hanuman lala ki, dusht dalan Raghunath kala ki.\nJake bal se girivar kampe, rog dosh jake nikat na jhampe.',
        en: 'Let us offer Aarti to beloved Hanuman, dispeller of evil and embodiment of Shri Rama’s grace.',
      },
    ],
  },
  {
    slug: 'hanuman-chalisa-pdf',
    domain: 'aartipdf',
    titleEn: 'Shri Hanuman Chalisa',
    titleHi: 'श्री हनुमान चालीसा',
    titleMr: 'श्री हनुमान चालीसा',
    originLanguage: 'hi',
    segments: [
      {
        id: 'hc-mkit',
        label: 'Opening Doha',
        hi: 'श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि।\nबरनउँ रघुबर बिमल जसु जो दायकु फल चारि॥',
        mr: 'श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि।\nबरनउँ रघुबर बिमल जसु जो दायकु फल चारि॥',
        hinglish: 'Shri Guru charan saroj raj, nij manu mukuru sudhari.\nBaranau Raghubar bimal jasu, jo dayaku phal chari.',
        en: 'Polishing the mirror of my mind with the dust of the Guru’s lotus feet, I sing the spotless glory of Shri Rama that bestows the four fruits of life.',
      },
    ],
  },
];

export function getCrossSiteKitRef(slug: string): CrossSiteKitRef | undefined {
  return CROSS_SITE_KIT_REFS.find((item) => item.slug === slug);
}
