import type { LanguageCode, SiteLocale } from '../types/devotional';

export const SITE_LOCALES: SiteLocale[] = ['en', 'hi', 'mr', 'hinglish'];

export const LOCALE_HTML_LANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hi-Latn',
};

export const LOCALE_HREFLANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hi-Latn',
};

export const LOCALE_READER_DEFAULT: Record<SiteLocale, LanguageCode> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hinglish',
};

export const LOCALE_SHORT_LABEL: Record<SiteLocale, string> = {
  en: 'EN',
  hi: 'हिंदी',
  mr: 'मराठी',
  hinglish: 'Hinglish',
};

export function localePrefix(locale: SiteLocale): string {
  return locale === 'en' ? '' : `/${locale}`;
}

export function localizedPath(locale: SiteLocale, routePath: string): string {
  const clean = routePath === '/' ? '' : `/${routePath.replace(/^\/+|\/+$/g, '')}`;
  const prefix = localePrefix(locale);
  if (!prefix && !clean) return '/';
  return `${prefix}${clean}/`;
}

export interface UiStrings {
  navMain: string;
  navDeities: string;
  navFestivals: string;
  navBuilder: string;
  homeBadge: string;
  homeH1: string;
  homeLead: string;
  sectionMainTitle: string;
  customBookletLink: string;
  readAndPdfCta: string;
  downloadPdfCta: string;
  deitiesHeading: string;
  todayLabel: string;
  viewSequence: string;
  bundlePdf: string;
  meaningToggle: string;
  samasaToggle: string;
  customizePdfHeading: string;
  customizePdfSub: string;
  homeSeoTitle: string;
  homeSeoDesc: string;
}

export const MANTRA_UI: Record<SiteLocale, UiStrings> = {
  en: {
    navMain: 'Mantras',
    navDeities: 'Deities',
    navFestivals: 'Festivals',
    navBuilder: 'PDF Builder',
    homeBadge: 'Sacred Texts · 11x / 21x Avartan Counter · Vector PDFs',
    homeH1: 'Sacred Vedic Mantras & Printable Devanagari PDFs',
    homeLead:
      'Chant authentic Sri Suktam, Ganpati Atharvashirsha, and Gayatri Mantra across Hindi, Marathi, Hinglish, and English with an Avartan counter and instant A4 PDF export.',
    sectionMainTitle: 'Flagship Mantras & Stotras (Read + PDF)',
    customBookletLink: 'Custom Multi-Mantra PDF Booklet →',
    readAndPdfCta: 'Chant & PDF',
    downloadPdfCta: 'Download PDF',
    deitiesHeading: 'Browse by Deity & Vrat',
    todayLabel: "Today's Sacred Sequence",
    viewSequence: 'View Sequence',
    bundlePdf: 'Bundle Puja PDF',
    meaningToggle: '+ Meaning',
    samasaToggle: 'Samasa Guide',
    customizePdfHeading: 'Customize & Download Vector A4 PDF',
    customizePdfSub:
      'Generate a crisp, selectable Devanagari PDF in Hindi, Marathi, Hinglish, or Dual-Language with optional 21-Avartan tick grid.',
    homeSeoTitle: 'MantraPDF.in: Vedic Mantras, Sri Suktam PDF & Avartan Counter',
    homeSeoDesc:
      'Read & download Sri Suktam PDF, Ganpati Atharvashirsha PDF, Gayatri Mantra, and Mahamrityunjaya Mantra in Hindi, Marathi, Hinglish, and English.',
  },
  hi: {
    navMain: 'मंत्र',
    navDeities: 'देवता',
    navFestivals: 'व्रत व पर्व',
    navBuilder: 'PDF निर्माता',
    homeBadge: '४ भाषाएँ · ११/२१ आवर्तन काउंटर · वेक्टर PDF',
    homeH1: 'पावन वैदिक मंत्र एवं प्रिंट-रेडी देवनागरी PDF',
    homeLead:
      'श्री सूक्तम, गणपति अथर्वशीर्ष, गायत्री मंत्र और महामृत्युंजय मंत्र हिंदी, मराठी, हिंग्लिश और अंग्रेजी में अर्थ, आवर्तन काउंटर और तुरंत A4 PDF के साथ पढ़ें।',
    sectionMainTitle: 'प्रमुख मंत्र एवं स्तोत्र (पाठ + PDF)',
    customBookletLink: 'कस्टम मंत्र पुस्तिका PDF बनाएँ →',
    readAndPdfCta: 'पाठ व PDF',
    downloadPdfCta: 'PDF डाउनलोड',
    deitiesHeading: 'देवता एवं व्रत अनुसार चुनें',
    todayLabel: 'आज का शुभ पाठ क्रम',
    viewSequence: 'क्रम देखें',
    bundlePdf: 'पूजा PDF बनाएँ',
    meaningToggle: '+ भावार्थ',
    samasaToggle: 'समास-संधि',
    customizePdfHeading: 'अपनी पसंद का वेक्टर A4 PDF डाउनलोड करें',
    customizePdfSub:
      'हिंदी, मराठी, हिंग्लिश या द्विभाषी लेआउट और २१-आवर्तन चार्ट के साथ शुद्ध देवनागरी PDF तुरंत बनाएँ।',
    homeSeoTitle: 'MantraPDF.in: श्री सूक्तम PDF, गणपति अथर्वशीर्ष व वैदिक मंत्र हिंदी में',
    homeSeoDesc:
      'श्री सूक्तम PDF, गणपति अथर्वशीर्ष PDF, गायत्री मंत्र और महामृत्युंजय मंत्र हिंदी अर्थ, आवर्तन काउंटर और प्रिंट PDF सहित।',
  },
  mr: {
    navMain: 'मंत्र व स्तोत्रे',
    navDeities: 'देवता',
    navFestivals: 'सण व व्रते',
    navBuilder: 'PDF पुस्तिका',
    homeBadge: 'मराठी बाळबोध · ११/२१ आवर्तन काउंटर · वेक्टर PDF',
    homeH1: 'पावन वैदिक मंत्र व शुद्ध मराठी बाळबोध PDF',
    homeLead:
      'श्री गणपती अथर्वशीर्ष, श्री सूक्त, संकटनाशन स्तोत्र आणि गायत्री मंत्र मराठी अर्थ, आवर्तन काउंटर (फलश्रुती नियमासह) व त्वरित A4 PDF सह वाचा.',
    sectionMainTitle: 'प्रमुख मंत्र व स्तोत्रे (पठण + PDF)',
    customBookletLink: 'संपूर्ण पूजा पुस्तिका PDF बनवा →',
    readAndPdfCta: 'पठण व PDF',
    downloadPdfCta: 'PDF डाउनलोड',
    deitiesHeading: 'देवता व व्रतानुसार निवडा',
    todayLabel: 'आजचा शुभ पठण क्रम',
    viewSequence: 'क्रम पहा',
    bundlePdf: 'पूजा PDF बनवा',
    meaningToggle: '+ भावार्थ',
    samasaToggle: 'संधी-समास',
    customizePdfHeading: 'तुमची वेक्टर A4 PDF प्रत डाउनलोड करा',
    customizePdfSub:
      'मराठी बाळबोध, हिंदी, हिंग्लिश किंवा द्विभाषी मांडणीत २१-आवर्तन तक्त्यासह सुबक PDF तयार करा.',
    homeSeoTitle: 'MantraPDF.in: गणपती अथर्वशीर्ष मराठी PDF, श्री सूक्त व स्तोत्रे',
    homeSeoDesc:
      'संपूर्ण गणपती अथर्वशीर्ष मराठी PDF, श्री सूक्त, संकटनाशन गणेश स्तोत्र आणि गायत्री मंत्र २१ आवर्तन काउंटरसह.',
  },
  hinglish: {
    navMain: 'Mantras',
    navDeities: 'Deities',
    navFestivals: 'Vrat & Tyohar',
    navBuilder: 'PDF Builder',
    homeBadge: '4 Languages · 11x / 21x Avartan Counter · Instant PDF',
    homeH1: 'Vedic Mantras, Sri Suktam PDF & Ganpati Atharvashirsha',
    homeLead:
      'Padhiye Sri Suktam, Ganpati Atharvashirsha, Gayatri Mantra aur Mahamrityunjaya Mantra Hinglish, Hindi, Marathi aur English meaning ke saath, bina kisi ad ke seedha PDF download karein.',
    sectionMainTitle: 'Prasiddh Mantras & Stotras (Lyrics + PDF)',
    customBookletLink: 'Apni Puja PDF Booklet Banayein →',
    readAndPdfCta: 'Padhein & PDF',
    downloadPdfCta: 'PDF Download',
    deitiesHeading: 'Bhagwan aur Vrat ke Anusar Chunein',
    todayLabel: 'Aaj ka Shubh Puja Kram',
    viewSequence: 'Kram Dekhein',
    bundlePdf: 'Puja PDF Banayein',
    meaningToggle: '+ Arth (Meaning)',
    samasaToggle: 'Samasa Guide',
    customizePdfHeading: 'Custom Vector A4 PDF Download Karein',
    customizePdfSub:
      'Hinglish, Hindi ya Marathi mein single ya dual-language A4 PDF family header aur 21-Avartan chart ke saath banayein.',
    homeSeoTitle: 'MantraPDF.in: Sri Suktam PDF, Ganpati Atharvashirsha & Mantras in Hinglish',
    homeSeoDesc:
      'Sri Suktam PDF, Ganpati Atharvashirsha lyrics in Hinglish & Hindi, Gayatri Mantra aur Mahamrityunjaya Mantra PDF free download karein.',
  },
};

export const INDEXABLE_LOCALES: SiteLocale[] = ['en', 'hi', 'mr'];

export function isIndexableLocale(locale: SiteLocale): boolean {
  return INDEXABLE_LOCALES.includes(locale);
}

export const SHARED_UI_LABELS: Record<
  SiteLocale,
  {
    footerTagline: string;
    footerHome: string;
    footerBuilder: string;
    footerGuides: string;
    footerAbout: string;
    footerPrivacy: string;
    nightBtn: string;
    nightAria: string;
    minutesUnit: string;
    readBtn: string;
    allGuidesBtn: string;
    guidesLinkCta: string;
    companionSitesTitle: string;
    companionAarti: string;
    companionBhajan: string;
    stepLabel: string;
    updatedLabel: string;
    sourceLabel: string;
    editorialLabel: string;
    quickAnswerLabel: string;
    readTextAndPdfHeading: string;
    moreGuidesHeading: string;
    avartanRuleLabel: string;
    practiceFocusLabel: string;
    stepGuidesHeading: string;
    nextInSequenceLabel: string;
    continueCta: string;
    pairingsHeading: string;
    pairingsSub: string;
    bundlePdfBtn: string;
    maintainedByLabel: string;
  }
> = {
  en: {
    footerTagline: 'Free, peaceful, ad-free sacred reading & printable PDFs.',
    footerHome: 'All Prayers',
    footerBuilder: 'Make Booklet PDF',
    footerGuides: 'Guides',
    footerAbout: 'About',
    footerPrivacy: 'Privacy',
    nightBtn: 'Night',
    nightAria: 'Switch to night reading mode',
    minutesUnit: 'min',
    readBtn: 'Read',
    allGuidesBtn: 'All Guides',
    guidesLinkCta: 'Puja & PDF Guides →',
    companionSitesTitle: 'Companion Devotional Sites',
    companionAarti: 'AartiPDF: Daily Aartis →',
    companionBhajan: 'BhajanPDF: Haripath & Abhangs →',
    stepLabel: 'STEP',
    updatedLabel: 'Updated',
    sourceLabel: 'Source:',
    editorialLabel: 'Editorial Standards',
    quickAnswerLabel: 'Quick Answer:',
    readTextAndPdfHeading: 'Read Full Text & Download PDF',
    moreGuidesHeading: 'More Guides',
    avartanRuleLabel: 'Avartan Rule:',
    practiceFocusLabel: 'Practice & Focus:',
    stepGuidesHeading: 'Step-by-Step Guides',
    nextInSequenceLabel: 'NEXT IN SEQUENCE',
    continueCta: 'Continue →',
    pairingsHeading: 'Prayers Often Read Together',
    pairingsSub: 'Add a matching Aarti or Bhajan to your printable booklet:',
    bundlePdfBtn: '+ Bundle PDF',
    maintainedByLabel: 'Maintained by',
  },
  hi: {
    footerTagline: 'निःशुल्क, शांत, विज्ञापन-रहित पावन पाठ और प्रिंट-रेडी PDF।',
    footerHome: 'सभी मंत्र',
    footerBuilder: 'PDF पुस्तिका बनाएँ',
    footerGuides: 'पूजा विधि मार्गदर्शिका',
    footerAbout: 'हमारे बारे में',
    footerPrivacy: 'गोपनीयता नीति',
    nightBtn: 'रात्रि',
    nightAria: 'रात्रि पठन मोड बदलें',
    minutesUnit: 'मिनट',
    readBtn: 'पढ़ें',
    allGuidesBtn: 'सभी मार्गदर्शिकाएँ',
    guidesLinkCta: 'पूजा व PDF विधि →',
    companionSitesTitle: 'सहयोगी भक्ति वेबसाइट्स',
    companionAarti: 'AartiPDF: दैनिक आरती संग्रह →',
    companionBhajan: 'BhajanPDF: हरिपाठ व अभंग →',
    stepLabel: 'चरण',
    updatedLabel: 'अद्यतन',
    sourceLabel: 'स्रोत:',
    editorialLabel: 'संपादकीय मानक',
    quickAnswerLabel: 'संक्षिप्त उत्तर:',
    readTextAndPdfHeading: 'संपूर्ण पाठ पढ़ें व PDF डाउनलोड करें',
    moreGuidesHeading: 'अन्य पूजा मार्गदर्शिकाएँ',
    avartanRuleLabel: 'आवर्तन नियम:',
    practiceFocusLabel: 'साधना व एकाग्रता:',
    stepGuidesHeading: 'सरल पूजा विधि मार्गदर्शिका',
    nextInSequenceLabel: 'अगला पारंपरिक पाठ',
    continueCta: 'आगे पढ़ें →',
    pairingsHeading: 'साथ पढ़े जाने वाले अन्य पाठ',
    pairingsSub: 'अपनी प्रिंट पुस्तिका में संबंधित आरती या भजन जोड़ें:',
    bundlePdfBtn: '+ PDF में जोड़ें',
    maintainedByLabel: 'संकलन एवं रखरखाव:',
  },
  mr: {
    footerTagline: 'विनामूल्य, शांत, जाहिरात-विरहित स्तोत्र पठण व प्रिंट-रेडी PDF.',
    footerHome: 'सर्व मंत्र व स्तोत्रे',
    footerBuilder: 'PDF पुस्तिका बनवा',
    footerGuides: 'पूजा विधी मार्गदर्शन',
    footerAbout: 'माहिती',
    footerPrivacy: 'गोपनीयता धोरण',
    nightBtn: 'रात्र',
    nightAria: 'रात्र वाचन मोड बदला',
    minutesUnit: 'मिनिटे',
    readBtn: 'वाचा',
    allGuidesBtn: 'सर्व मार्गदर्शक लेख',
    guidesLinkCta: 'पूजा व PDF मार्गदर्शन →',
    companionSitesTitle: 'इतर भक्तिपर वेबसाइट्स',
    companionAarti: 'AartiPDF: दैनंदिन आरत्या व स्तोत्रे →',
    companionBhajan: 'BhajanPDF: हरिपाठ व संत अभंग →',
    stepLabel: 'पायरी',
    updatedLabel: 'अद्ययावत',
    sourceLabel: 'संदर्भ:',
    editorialLabel: 'संपादकीय मानके',
    quickAnswerLabel: 'थोडक्यात उत्तर:',
    readTextAndPdfHeading: 'संपूर्ण पाठ वाचा व PDF डाउनलोड करा',
    moreGuidesHeading: 'इतर पूजा मार्गदर्शक लेख',
    avartanRuleLabel: 'आवर्तन नियम:',
    practiceFocusLabel: 'पठण व एकाग्रता:',
    stepGuidesHeading: 'सविस्तर पूजा विधी मार्गदर्शन',
    nextInSequenceLabel: 'पुढील पारंपरिक पाठ',
    continueCta: 'पुढे पहा →',
    pairingsHeading: 'एकत्र म्हटली जाणारी इतर स्तोत्रे',
    pairingsSub: 'तुमच्या प्रिंट पुस्तिकेत सुसंगत आरती किंवा भजन जोडा:',
    bundlePdfBtn: '+ PDF मध्ये जोडा',
    maintainedByLabel: 'संकलन व व्यवस्थापन:',
  },
  hinglish: {
    footerTagline: 'Free, peaceful, ad-free sacred reading & printable PDFs.',
    footerHome: 'All Prayers',
    footerBuilder: 'Make Booklet PDF',
    footerGuides: 'Guides',
    footerAbout: 'About',
    footerPrivacy: 'Privacy',
    nightBtn: 'Night',
    nightAria: 'Switch to night reading mode',
    minutesUnit: 'min',
    readBtn: 'Padhein',
    allGuidesBtn: 'All Guides',
    guidesLinkCta: 'Puja & PDF Guides →',
    companionSitesTitle: 'Companion Devotional Sites',
    companionAarti: 'AartiPDF: Daily Aartis →',
    companionBhajan: 'BhajanPDF: Haripath & Abhangs →',
    stepLabel: 'STEP',
    updatedLabel: 'Updated',
    sourceLabel: 'Source:',
    editorialLabel: 'Editorial Standards',
    quickAnswerLabel: 'Quick Answer:',
    readTextAndPdfHeading: 'Poora Path Padhein & PDF Download Karein',
    moreGuidesHeading: 'More Guides',
    avartanRuleLabel: 'Avartan Rule:',
    practiceFocusLabel: 'Practice & Focus:',
    stepGuidesHeading: 'Step-by-Step Guides',
    nextInSequenceLabel: 'NEXT IN SEQUENCE',
    continueCta: 'Continue →',
    pairingsHeading: 'Saath Padhe Jaane Wale Prayers',
    pairingsSub: 'Apni printable booklet mein matching Aarti ya Bhajan add karein:',
    bundlePdfBtn: '+ Bundle PDF',
    maintainedByLabel: 'Maintained by',
  },
};
