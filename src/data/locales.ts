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
  const clean = routePath === '/' ? '' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  const prefix = localePrefix(locale);
  if (!prefix && !clean) return '/';
  return `${prefix}${clean}`;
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
    homeSeoTitle: 'MantraPDF.in — Vedic Mantras, Sri Suktam PDF & Avartan Counter',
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
    homeSeoTitle: 'MantraPDF.in — श्री सूक्तम PDF, गणपति अथर्वशीर्ष व वैदिक मंत्र हिंदी में',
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
    homeSeoTitle: 'MantraPDF.in — गणपती अथर्वशीर्ष मराठी PDF, श्री सूक्त व स्तोत्रे',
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
      'Padhiye Sri Suktam, Ganpati Atharvashirsha, Gayatri Mantra aur Mahamrityunjaya Mantra Hinglish, Hindi, Marathi aur English meaning ke saath — bina kisi ad ke, seedha PDF download karein.',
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
    homeSeoTitle: 'MantraPDF.in — Sri Suktam PDF, Ganpati Atharvashirsha & Mantras in Hinglish',
    homeSeoDesc:
      'Sri Suktam PDF, Ganpati Atharvashirsha lyrics in Hinglish & Hindi, Gayatri Mantra aur Mahamrityunjaya Mantra PDF free download karein.',
  },
};
