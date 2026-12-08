import type {
  FeatureFlags,
  HiddenData,
  Locale,
  MediaItem,
  SiteSettings,
} from "./model";

export type { Locale } from "./model";

/**
 * Global, language-independent configuration.
 * Everything that can change without touching components lives here.
 */
export const siteConfig = {
  nameAr: "ارت إنيرجي",
  nameEn: "ART ENERGY",
  legalName: "ART ENERGY – Advertising, Marketing & Media Production",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  email: "info.art.energy.media@gmail.com",
  phoneDisplay: "0550561844",
  phoneHref: "tel:+966550561844",
  whatsapp: "966550561844",
  addressAr: "المملكة العربية السعودية",
  addressEn: "Saudi Arabia",
  companyAr: "شركة أرت إينرجي الإعلامية",
  companyEn: "ART ENERGY Media Company",
  commercialRegistration: "7055434661",
  vatNumber: "315115657800003",
  country: "SA",
} as const;

/**
 * Hidden-by-default sections. Turn them on from .env.local:
 * NEXT_PUBLIC_SHOW_WORK=true, NEXT_PUBLIC_SHOW_CLIENTS=true,
 * NEXT_PUBLIC_SHOW_TEAM=true, NEXT_PUBLIC_SHOW_JOURNAL=true
 * Packages are visible by default; prices are hidden by default and can be
 * enabled with NEXT_PUBLIC_SHOW_PACKAGE_PRICES=true. Set
 * NEXT_PUBLIC_SHOW_PACKAGES=false to hide the whole packages section.
 */
export const featureFlags = {
  work: process.env.NEXT_PUBLIC_SHOW_WORK === "true",
  clients: process.env.NEXT_PUBLIC_SHOW_CLIENTS === "true",
  team: process.env.NEXT_PUBLIC_SHOW_TEAM === "true",
  journal: process.env.NEXT_PUBLIC_SHOW_JOURNAL === "true",
  packages: process.env.NEXT_PUBLIC_SHOW_PACKAGES !== "false",
  packagePrices: process.env.NEXT_PUBLIC_SHOW_PACKAGE_PRICES === "true",
} as const;

const ar = {
  meta: {
    title: "ارت إنيرجي | ART ENERGY — وكالة دعاية وإعلان وإنتاج إعلامي",
    description:
      "ارت إنيرجي (ART ENERGY) — وكالة دعاية وإعلان، تسويق رقمي، صناعة محتوى، إنتاج إعلامي وبناء علامات تجارية في المملكة العربية السعودية. حلول متكاملة من الفكرة إلى التأثير.",
    ogAlt: "ART ENERGY — Advertising, digital marketing & media production",
  },
  nav: {
    home: "الرئيسية",
    about: "من نحن",
    services: "خدماتنا",
    journey: "رحلة الفكرة",
    packages: "الباقات",
    production: "الإنتاج",
    campaigns: "الحملات",
    why: "لماذا نحن",
    contact: "تواصل معنا",
  },
  ui: {
    menu: "القائمة",
    close: "إغلاق",
    language: "English",
    languageLabel: "تبديل اللغة إلى الإنجليزية",
    themeLight: "الوضع الفاتح",
    themeDark: "الوضع الداكن",
    soundOn: "تشغيل الصوت",
    soundOff: "كتم الصوت",
    skip: "تخطي",
    loading: "جارٍ التحميل",
    scroll: "مرّر للأسفل",
    discover: "اكتشف",
    play: "تشغيل",
    next: "التالي",
    previous: "السابق",
    backToTop: "العودة إلى الأعلى",
    whatsapp: "واتساب",
    phone: "هاتف",
    email: "بريد إلكتروني",
    from: "ابتداءً من",
    sar: "ريال",
    monthly: "شهريًا",
    services: "الخدمات",
    selected: "مختار",
    remove: "إزالة",
    skipToContent: "انتقل إلى المحتوى",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    required: "مطلوب",
  },
  hero: {
    eyebrow: "CREATIVE MEDIA AGENCY",
    titleA: "حلول متكاملة",
    titleB: "من الفكرة",
    titleC: "إلى التأثير",
    subtitle:
      "وكالة دعاية وإعلان، تسويق رقمي، صناعة محتوى، إنتاج إعلامي، وبناء علامات تجارية.",
    body: "نصمم حملات وتجارب متكاملة تربط الاستراتيجية بالتنفيذ وتقيس الأثر.",
    ctaPrimary: "ابدأ مشروعك",
    ctaSecondary: "استكشف خدماتنا",
    albumLabel: "ART ENERGY",
    albumSub: "ADVERTISING & MARKETING",
    liveLabel: "STRATEGY / CREATIVE",
    marquee: [
      "وكالة دعاية وإعلان",
      "التسويق الرقمي",
      "صناعة المحتوى",
      "الإنتاج الإعلامي",
      "بناء العلامات التجارية",
    ],
  },
  about: {
    label: "من نحن",
    kicker: "ART ENERGY",
    title: "نحن ارت إنيرجي",
    body: "وكالة دعاية وإعلان متخصصة في التسويق الرقمي، وصناعة المحتوى، والإنتاج الإعلامي، وبناء العلامات التجارية. نقدم حلولًا متكاملة تساعد المؤسسات على تعزيز حضورها وتحقيق أهدافها التسويقية.",
    specialties: [
      "وكالة دعاية وإعلان",
      "التسويق الرقمي",
      "صناعة المحتوى",
      "الإنتاج الإعلامي",
      "بناء العلامات التجارية",
    ],
    visualTop: "IDEA",
    visualBottom: "IMPACT",
    visionLabel: "رؤيتنا",
    vision:
      "أن نكون الشريك الإبداعي الموثوق للعلامات التجارية الباحثة عن النمو والتأثير.",
    missionLabel: "رسالتنا",
    mission:
      "تقديم حلول تسويقية وإعلامية مبتكرة تجمع بين الإبداع والاستراتيجية والتقنية.",
    flipHint: "اقلب البطاقة",
  },
  capabilities: {
    label: "قدراتنا",
    title: "تخصصات مترابطة، من الفكرة إلى التأثير",
    text: "نربط الاستراتيجية والهوية والمحتوى والإنتاج والحملات في مسار واحد.",
    link: "استكشف كل الخدمات",
    ringTop: "ART ENERGY · FROM IDEA TO IMPACT",
    ringBottom: "MEDIA & MARKETING",
    groups: [
      {
        number: "01",
        title: "الاستراتيجية والعلامة",
        items: [
          "الخطط التسويقية",
          "تحليل السوق والمنافسين",
          "الهوية البصرية",
          "دليل العلامة التجارية",
          "تصميم الشعار",
        ],
      },
      {
        number: "02",
        title: "المحتوى والمنصات",
        items: [
          "إدارة منصات التواصل",
          "خطط المحتوى",
          "كتابة المحتوى",
          "التصاميم الإبداعية",
          "الفيديوهات القصيرة",
        ],
      },
      {
        number: "03",
        title: "الإنتاج والحملات",
        items: [
          "الأفلام والإعلانات",
          "الموشن جرافيك",
          "تغطية الفعاليات",
          "ابتكار الحملات",
          "قياس الأثر",
        ],
      },
    ],
  },
  services: {
    label: "ماذا نقدم؟",
    title: "حلول متكاملة من الفكرة إلى التأثير",
    hint: "مرّر لاستكشاف الخدمات",
    hintMobile: "مرّر للأسفل لاستكشاف الخدمات",
    items: [
      {
        number: "01",
        title: "استراتيجية وتسويق",
        tagline: "نبني الخطط التي تقود العلامات للنمو",
        items: [
          "قياس الأداء والنتائج",
          "الخطط التسويقية",
          "تحليل السوق والمنافسين",
          "تطوير البرامج التسويقية",
          "ابتكار الحملات",
        ],
      },
      {
        number: "02",
        title: "بناء الهوية والعلامة التجارية",
        tagline: "نصنع هويات تترك أثرًا",
        items: [
          "الهوية البصرية",
          "دليل العلامة التجارية",
          "تصميم الشعار",
          "الرسائل التسويقية",
          "المواد التعريفية",
        ],
      },
      {
        number: "03",
        title: "إدارة المحتوى والمنصات الرقمية",
        tagline: "حضور رقمي أقوى وتأثير أكبر",
        items: [
          "إدارة منصات التواصل",
          "إعداد خطط المحتوى",
          "كتابة المحتوى",
          "التصاميم الإبداعية",
          "التقارير والتحليلات",
          "الفيديوهات القصيرة",
        ],
      },
      {
        number: "04",
        title: "الإنتاج المرئي والإعلامي",
        tagline: "نحول الأفكار إلى قصص مرئية",
        items: [
          "أفلام تعريفية",
          "إعلانات تجارية",
          "فيديوهات المنتجات والخدمات",
          "تغطية الفعاليات",
          "تصوير فوتوغرافي",
          "موشن جرافيك",
          "مونتاج وتعليق صوتي",
        ],
      },
      {
        number: "05",
        title: "المطبوعات والمواد التسويقية",
        tagline: "الخدمات",
        items: [
          "مواد دعائية",
          "ملفات تعريفية",
          "بروشورات",
          "كتالوجات",
          "تقارير سنوية",
          "مجلات مؤسسية",
        ],
      },
      {
        number: "06",
        title: "حملات إعلانية",
        tagline: "حلول مصممة للأهداف الكبرى",
        items: [
          "ابتكار الفكرة",
          "تصميم الحملة",
          "خطة التنفيذ",
          "الإنتاج الإعلامي",
          "إدارة الحملة",
          "قياس الأثر",
        ],
      },
    ],
  },
  journey: {
    label: "رحلة الفكرة إلى التأثير",
    title: "من الفكرة الأولى إلى قياس الأثر",
    hint: "مرّر لتتابع مراحل العمل",
    counter: "المرحلة الحالية",
    stagesLabel: "مراحل الرحلة",
    stages: [
      {
        number: "01",
        title: "استراتيجية",
        text: "خطط تسويقية، تحليل للسوق والمنافسين، وابتكار للحملات.",
      },
      {
        number: "02",
        title: "هوية",
        text: "هوية بصرية، دليل علامة تجارية، وتصميم شعار يترك أثرًا.",
      },
      {
        number: "03",
        title: "محتوى",
        text: "خطط محتوى، كتابة، تصاميم إبداعية، وإدارة للمنصات.",
      },
      {
        number: "04",
        title: "إنتاج",
        text: "أفلام وإعلانات وفيديوهات وموشن جرافيك وتغطية فعاليات.",
      },
      {
        number: "05",
        title: "قياس أثر",
        text: "تقارير وتحليلات وقياس للأداء والنتائج.",
      },
    ],
  },
  packages: {
    label: "الباقات",
    title: "باقات شهرية تنمو مع علامتك",
    note: "الأسعار شهرية وتشمل ما هو مذكور في كل باقة.",
    notePricesHidden:
      "الأسعار تُحدَّد حسب احتياج علامتك. تواصل معنا لطلب عرض سعر مخصص.",
    priceOnRequest: "السعر عند الطلب",
    priceOnRequestHint: "عرض مخصص حسب احتياجك",
    period: "شهريًا",
    cta: "اطلب هذه الباقة",
    featured: "الأكثر طلبًا",
    addToQuote: "أضف إلى طلبك",
    whatsapp: "اطلب عبر واتساب",
    whatsappTemplate: "مرحبًا ART ENERGY، أرغب في طلب {package}.",
    formHint: "أضفنا الباقة إلى طلبك — أكمل بياناتك وسنتواصل معك قريبًا.",
    tabReady: "الباقات الجاهزة",
    tabBuilder: "ابنِ باقتك",
    plans: [
      {
        number: "01",
        name: "الباقة الأساسية",
        nickname: "الانطلاقة",
        price: 3500,
        features: [
          "إدارة منصتين",
          "12 منشور",
          "8 تصاميم",
          "كتابة محتوى",
          "تقرير أداء",
          "استشارة تسويقية",
        ],
      },
      {
        number: "02",
        name: "الباقة الاحترافية",
        nickname: "النمو والانتشار",
        price: 5500,
        features: [
          "إدارة 4 منصات",
          "25 منشور",
          "15 تصميم",
          "8 فيديوهات قصيرة",
          "خطة محتوى",
          "حملات رقمية",
          "تحليل الأداء",
        ],
      },
      {
        number: "03",
        name: "الباقة المتقدمة",
        nickname: "قيادة العلامة",
        price: 7500,
        features: [
          "إدارة العلامة بالكامل",
          "استراتيجية تسويق",
          "25 منشور",
          "20 تصميم",
          "محتوى احترافي",
          "حملات رقمية",
          "برامج تسويقية مبتكرة",
          "تقارير متقدمة",
        ],
      },
    ],
    builder: {
      title: "اصنع باقتك المناسبة",
      description:
        "اختر باقة شهرية، وأضف خدمات إنتاج مستقلة أو حملة كبرى، وسيظهر الإجمالي التقريبي مباشرة.",
      step1: "اختر الباقة الشهرية",
      none: "بدون باقة شهرية",
      step2: "أضف خدمات الإنتاج",
      step3: "أضف حملة كبرى",
      campaignName: "حملة كبرى",
      campaignHint: "10,000 – 15,000 ريال",
      total: "الإجمالي التقريبي",
      disclaimer:
        "الأسعار كما وردت في البروفايل. يُحدَّد العرض النهائي بعد دراسة المشروع.",
      whatsapp: "أرسل الطلب عبر واتساب",
      useForm: "أكمل عبر نموذج التواصل",
      reset: "إفراغ الاختيار",
      empty: "لم تختر أي خدمة بعد",
      monthly: "شهريًا",
      once: "مرة واحدة",
      rangeNote: "يشمل نطاق الحملة",
      selectedLabel: "اختياراتك",
    },
  },
  production: {
    label: "خدمات إنتاج مستقلة",
    title: "الإنتاج المرئي والإعلامي",
    note: "الأسعار ابتداءً من، كما وردت في البروفايل.",
    notePricesHidden:
      "تواصل معنا لمعرفة تكلفة الخدمة المناسبة لمشروعك.",
    add: "أضف إلى طلبك",
    items: [
      { number: "01", title: "فيديوهات السوشيال ميديا", price: 3500 },
      { number: "02", title: "فيلم تعريفي اقتصادي", price: 15000 },
      { number: "03", title: "فيلم تعريفي احترافي", price: 35000 },
      { number: "04", title: "فيلم مؤسسي متكامل", price: 75000 },
      { number: "05", title: "إعلان تجاري احترافي", price: 50000 },
    ],
  },
  campaigns: {
    label: "الحملات الكبرى",
    title: "حلول مصممة للأهداف الكبرى",
    text: "من ابتكار الفكرة إلى قياس الأثر، حملة متكاملة تُبنى حول هدفك.",
    rangeLabel: "تتراوح من",
    cta: "ناقش حملتك",
    steps: [
      "ابتكار الفكرة",
      "تصميم الحملة",
      "خطة التنفيذ",
      "الإنتاج الإعلامي",
      "إدارة الحملة",
      "قياس الأثر",
    ],
  },
  why: {
    label: "لماذا نحن؟",
    title: "شريكك الإبداعي للنمو",
    items: [
      "حلول متكاملة",
      "فريق إبداعي متخصص",
      "جودة عالية في التنفيذ",
      "أفكار مبتكرة",
      "نتائج قابلة للقياس",
    ],
  },
  gifts: {
    label: "الهدايا الدعائية",
    title: "باقات هدايا دعائية",
    text: "باقات هدايا مصممة للعملاء والمناسبات والفعاليات، تحمل هوية علامتك التجارية.",
    note: "نُجهّز الباقات حاليًا وستكون متاحة للطلب قريبًا. تواصل معنا لطلب عرض خاص.",
    badge: "قريبًا",
    cta: "اطلب عرضًا خاصًا",
    items: [
      {
        number: "01",
        title: "باقة الترحيب",
        text: "هدايا ترحيبية للعملاء الجدد والزيارات، تعرّف بعلامتك من أول لقاء.",
        features: ["أقلام ودفاتر", "أكواب وحقائب", "تغليف مخصص"],
      },
      {
        number: "02",
        title: "باقة المناسبات",
        text: "هدايا للمعارض والمؤتمرات والفعاليات والمناسبات الموسمية.",
        features: ["هدايا الفعاليات", "إصدارات محدودة", "بطاقات مخصصة"],
      },
      {
        number: "03",
        title: "باقة الشركات",
        text: "هدايا للشركاء والموظفين تعزز العلاقة وتترك أثرًا دائمًا.",
        features: ["هدايا الشركاء", "هدايا الموظفين", "تنسيق متكامل"],
      },
    ],
  },
  contact: {
    label: "تواصل معنا",
    title: "لنبدأ من الفكرة",
    text: "أخبرنا عن مشروعك، وسنعود إليك لمناقشة الخطوة التالية.",
    phoneLabel: "هاتف / واتساب",
    emailLabel: "البريد الإلكتروني",
    addressLabel: "العنوان",
    form: {
      name: "الاسم",
      namePlaceholder: "الاسم الكامل",
      phone: "الجوال",
      phonePlaceholder: "05X XXX XXXX",
      email: "البريد الإلكتروني",
      emailPlaceholder: "name@example.com",
      service: "الخدمة المطلوبة",
      message: "الرسالة",
      messagePlaceholder: "حدّثنا عن فكرتك، أهدافك، والموعد المتوقع…",
      submit: "أرسل الطلب",
      sending: "جارٍ الإرسال…",
      successTitle: "وصل طلبك",
      successBody: "شكرًا لك. سنعود إليك في أقرب وقت لمناقشة التفاصيل.",
      successWhatsApp: "افتح واتساب الآن",
      another: "إرسال طلب آخر",
      errorRequired: "هذا الحقل مطلوب",
      errorEmail: "يرجى إدخال بريد إلكتروني صحيح",
      errorPhone: "يرجى إدخال رقم جوال صحيح",
      errorGeneric: "تعذر الإرسال حاليًا. جرّب واتساب أو البريد مباشرة.",
      fallbackNote:
        "تم تجهيز طلبك — أرسله عبر واتساب أو البريد بضغطة واحدة.",
      privacy: "تُستخدم بياناتك للتواصل بخصوص طلبك فقط.",
      quoteTitle: "طلبك المختار",
      requiredMark: "مطلوب",
    },
    whatsappCta: "راسلنا على واتساب",
    callCta: "اتصل بنا الآن",
    emailCta: "أرسل بريدًا",
  },
  footer: {
    tagline: "دعاية · تسويق · إنتاج إعلامي",
    navTitle: "روابط سريعة",
    contactTitle: "تواصل",
    officialTitle: "البيانات الرسمية",
    officialCompany: "شركة أرت إينرجي الإعلامية",
    crLabel: "السجل التجاري",
    crNumber: "7055434661",
    vatLabel: "الرقم الضريبي",
    vatNumber: "315115657800003",
    rights: "جميع الحقوق محفوظة.",
    backTop: "العودة إلى الأعلى",
    admin: "دخول الإدارة",
    built: "ART ENERGY",
  },
  hidden: {
    work: {
      label: "أعمالنا",
      title: "أعمال نروي بها الأثر",
      text: "مختارات من مشاريعنا في الهوية والمحتوى والإنتاج والحملات.",
    },
    clients: {
      label: "عملاؤنا",
      title: "شركاء يثقون بنا",
      text: "علامات تجارية رافقناها من الفكرة الأولى إلى التنفيذ.",
    },
    journal: {
      label: "المدونة",
      title: "أفكار من غرفة الإنتاج",
      text: "ملاحظات ورؤى عن التسويق والمحتوى والإعلام.",
    },
  },
};

export type Dict = typeof ar;

const en: Dict = {
  meta: {
    title: "ART ENERGY — Advertising, Digital & Media Production",
    description:
      "ART ENERGY is an advertising, digital marketing, content and media production agency in Saudi Arabia. Integrated solutions from idea to impact: strategy, branding, content, production and campaigns.",
    ogAlt: "ART ENERGY — Advertising, digital marketing & media production",
  },
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    journey: "Journey",
    packages: "Packages",
    production: "Production",
    campaigns: "Campaigns",
    why: "Why us",
    contact: "Contact",
  },
  ui: {
    menu: "Menu",
    close: "Close",
    language: "العربية",
    languageLabel: "Switch language to Arabic",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    soundOn: "Turn sound on",
    soundOff: "Mute sound",
    skip: "Skip",
    loading: "Loading",
    scroll: "Scroll to explore",
    discover: "Discover",
    play: "Play",
    next: "Next",
    previous: "Previous",
    backToTop: "Back to top",
    whatsapp: "WhatsApp",
    phone: "Phone",
    email: "Email",
    from: "Starting from",
    sar: "SAR",
    monthly: "per month",
    services: "Services",
    selected: "Selected",
    remove: "Remove",
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    required: "Required",
  },
  hero: {
    eyebrow: "CREATIVE MEDIA AGENCY",
    titleA: "Integrated solutions",
    titleB: "from idea",
    titleC: "to impact",
    subtitle:
      "Advertising, digital marketing, content creation, media production and brand building.",
    body: "We design integrated campaigns that connect strategy, execution and measurable impact.",
    ctaPrimary: "Start your project",
    ctaSecondary: "Explore our services",
    albumLabel: "ART ENERGY",
    albumSub: "ADVERTISING & MARKETING",
    liveLabel: "STRATEGY / CREATIVE",
    marquee: [
      "Advertising",
      "Digital marketing",
      "Content creation",
      "Media production",
      "Brand building",
    ],
  },
  about: {
    label: "About us",
    kicker: "ART ENERGY",
    title: "We are ART ENERGY",
    body: "A creative agency specialised in advertising, digital marketing, content creation, media production and brand building. We deliver integrated solutions that help organisations strengthen their presence and achieve their marketing goals.",
    specialties: [
      "Advertising",
      "Digital marketing",
      "Content creation",
      "Media production",
      "Brand building",
    ],
    visualTop: "IDEA",
    visualBottom: "IMPACT",
    visionLabel: "Our vision",
    vision:
      "To be the trusted creative partner for brands seeking growth and impact.",
    missionLabel: "Our mission",
    mission:
      "To deliver innovative marketing and media solutions that combine creativity, strategy and technology.",
    flipHint: "Flip the card",
  },
  capabilities: {
    label: "Capabilities",
    title: "Connected disciplines, from idea to impact",
    text: "We connect strategy, identity, content, production and campaigns in one integrated flow.",
    link: "Explore all services",
    ringTop: "ART ENERGY · FROM IDEA TO IMPACT",
    ringBottom: "MEDIA & MARKETING",
    groups: [
      {
        number: "01",
        title: "Strategy & brand",
        items: [
          "Marketing plans",
          "Market & competitor analysis",
          "Visual identity",
          "Brand guidelines",
          "Logo design",
        ],
      },
      {
        number: "02",
        title: "Content & platforms",
        items: [
          "Social platform management",
          "Content planning",
          "Copywriting",
          "Creative design",
          "Short-form videos",
        ],
      },
      {
        number: "03",
        title: "Production & campaigns",
        items: [
          "Films & commercials",
          "Motion graphics",
          "Event coverage",
          "Campaign innovation",
          "Impact measurement",
        ],
      },
    ],
  },
  services: {
    label: "What we do",
    title: "Integrated solutions from idea to impact",
    hint: "Scroll horizontally to explore",
    hintMobile: "Scroll down to explore each service",
    items: [
      {
        number: "01",
        title: "Strategy & marketing",
        tagline: "We build the plans that drive brands to grow",
        items: [
          "Performance & results measurement",
          "Marketing plans",
          "Market & competitor analysis",
          "Marketing programme development",
          "Campaign innovation",
        ],
      },
      {
        number: "02",
        title: "Brand identity & branding",
        tagline: "We craft identities that leave a mark",
        items: [
          "Visual identity",
          "Brand guidelines",
          "Logo design",
          "Marketing messaging",
          "Corporate materials",
        ],
      },
      {
        number: "03",
        title: "Content & digital platforms",
        tagline: "A stronger digital presence and greater impact",
        items: [
          "Social platform management",
          "Content planning",
          "Copywriting",
          "Creative design",
          "Reports & analytics",
          "Short-form videos",
        ],
      },
      {
        number: "04",
        title: "Visual & media production",
        tagline: "We turn ideas into visual stories",
        items: [
          "Corporate films",
          "Commercials",
          "Product & service videos",
          "Event coverage",
          "Photography",
          "Motion graphics",
          "Editing & voice-over",
        ],
      },
      {
        number: "05",
        title: "Print & marketing materials",
        tagline: "Services",
        items: [
          "Promotional materials",
          "Company profiles",
          "Brochures",
          "Catalogues",
          "Annual reports",
          "Corporate magazines",
        ],
      },
      {
        number: "06",
        title: "Advertising campaigns",
        tagline: "Solutions designed for big goals",
        items: [
          "Idea creation",
          "Campaign design",
          "Execution plan",
          "Media production",
          "Campaign management",
          "Impact measurement",
        ],
      },
    ],
  },
  journey: {
    label: "From idea to impact",
    title: "From the first idea to measurable impact",
    hint: "Scroll to follow the process",
    counter: "Current stage",
    stagesLabel: "Journey stages",
    stages: [
      {
        number: "01",
        title: "Strategy",
        text: "Marketing plans, market and competitor analysis, and campaign innovation.",
      },
      {
        number: "02",
        title: "Identity",
        text: "Visual identity, brand guidelines and a logo designed to leave a mark.",
      },
      {
        number: "03",
        title: "Content",
        text: "Content plans, copywriting, creative design and platform management.",
      },
      {
        number: "04",
        title: "Production",
        text: "Films, commercials, videos, motion graphics and event coverage.",
      },
      {
        number: "05",
        title: "Impact",
        text: "Reports, analytics, and performance and results measurement.",
      },
    ],
  },
  packages: {
    label: "Packages",
    title: "Monthly packages that grow with your brand",
    note: "Prices are monthly and include what is listed in each package.",
    notePricesHidden:
      "Pricing is tailored to your brand. Contact us for a custom quote.",
    priceOnRequest: "Price on request",
    priceOnRequestHint: "Tailored to your needs",
    period: "per month",
    cta: "Request this package",
    featured: "Most popular",
    addToQuote: "Add to your request",
    whatsapp: "Order via WhatsApp",
    whatsappTemplate: "Hello ART ENERGY, I would like to order the {package}.",
    formHint: "Package added to your request — complete your details and we will get back to you shortly.",
    tabReady: "Ready packages",
    tabBuilder: "Build your own",
    plans: [
      {
        number: "01",
        name: "Essential package",
        nickname: "The Launch",
        price: 3500,
        features: [
          "Management of two platforms",
          "12 posts",
          "8 designs",
          "Copywriting",
          "Performance report",
          "Marketing consultation",
        ],
      },
      {
        number: "02",
        name: "Professional package",
        nickname: "Growth & Reach",
        price: 5500,
        features: [
          "Management of 4 platforms",
          "25 posts",
          "15 designs",
          "8 short videos",
          "Content plan",
          "Digital campaigns",
          "Performance analysis",
        ],
      },
      {
        number: "03",
        name: "Advanced package",
        nickname: "Brand Leadership",
        price: 7500,
        features: [
          "Full brand management",
          "Marketing strategy",
          "25 posts",
          "20 designs",
          "Professional content",
          "Digital campaigns",
          "Innovative marketing programmes",
          "Advanced reports",
        ],
      },
    ],
    builder: {
      title: "Build the package that fits",
      description:
        "Choose a monthly package, add independent production services or a major campaign, and see the estimated total instantly.",
      step1: "Choose a monthly package",
      none: "No monthly package",
      step2: "Add production services",
      step3: "Add a major campaign",
      campaignName: "Major campaign",
      campaignHint: "10,000 – 15,000 SAR",
      total: "Estimated total",
      disclaimer:
        "Prices are exactly as listed in the profile. The final quote is confirmed after reviewing the project.",
      whatsapp: "Send request via WhatsApp",
      useForm: "Continue to the contact form",
      reset: "Clear selection",
      empty: "No services selected yet",
      monthly: "monthly",
      once: "one-time",
      rangeNote: "includes the campaign range",
      selectedLabel: "Your selection",
    },
  },
  production: {
    label: "Independent production services",
    title: "Visual & media production",
    note: "Prices are starting from, exactly as listed in the profile.",
    notePricesHidden:
      "Contact us for a quote tailored to your project.",
    add: "Add to your request",
    items: [
      { number: "01", title: "Social media videos", price: 3500 },
      { number: "02", title: "Economy corporate film", price: 15000 },
      { number: "03", title: "Professional corporate film", price: 35000 },
      { number: "04", title: "Integrated corporate film", price: 75000 },
      { number: "05", title: "Professional commercial", price: 50000 },
    ],
  },
  campaigns: {
    label: "Major campaigns",
    title: "Solutions designed for big goals",
    text: "From idea creation to impact measurement — an integrated campaign built around your goal.",
    rangeLabel: "Ranging from",
    cta: "Discuss your campaign",
    steps: [
      "Idea creation",
      "Campaign design",
      "Execution plan",
      "Media production",
      "Campaign management",
      "Impact measurement",
    ],
  },
  why: {
    label: "Why us?",
    title: "Your creative partner for growth",
    items: [
      "Integrated solutions",
      "A specialised creative team",
      "High execution quality",
      "Innovative ideas",
      "Measurable results",
    ],
  },
  gifts: {
    label: "Promotional gifts",
    title: "Promotional gift packages",
    text: "Gift packages designed for clients, occasions and events, carrying your brand identity.",
    note: "We are preparing the packages now. They will be available to order soon — contact us for a private quote.",
    badge: "Coming soon",
    cta: "Request a private quote",
    items: [
      {
        number: "01",
        title: "Welcome package",
        text: "Welcome gifts for new clients and visits that introduce your brand from the first meeting.",
        features: ["Pens & notebooks", "Mugs & bags", "Custom packaging"],
      },
      {
        number: "02",
        title: "Occasions package",
        text: "Gifts for exhibitions, conferences, events and seasonal occasions.",
        features: ["Event gifts", "Limited editions", "Custom cards"],
      },
      {
        number: "03",
        title: "Corporate package",
        text: "Gifts for partners and employees that strengthen relationships and leave a lasting impression.",
        features: ["Partner gifts", "Employee gifts", "Full coordination"],
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Let's start with the idea",
    text: "Tell us about your project and we will get back to you to discuss the next step.",
    phoneLabel: "Phone / WhatsApp",
    emailLabel: "Email",
    addressLabel: "Address",
    form: {
      name: "Name",
      namePlaceholder: "Full name",
      phone: "Phone",
      phonePlaceholder: "05X XXX XXXX",
      email: "Email",
      emailPlaceholder: "name@example.com",
      service: "Service needed",
      message: "Message",
      messagePlaceholder: "Tell us about your idea, goals and expected timeline…",
      submit: "Send request",
      sending: "Sending…",
      successTitle: "Request received",
      successBody:
        "Thank you. We will get back to you as soon as possible to discuss the details.",
      successWhatsApp: "Open WhatsApp now",
      another: "Send another request",
      errorRequired: "This field is required",
      errorEmail: "Please enter a valid email",
      errorPhone: "Please enter a valid phone number",
      errorGeneric:
        "We could not send it right now. Try WhatsApp or email directly.",
      fallbackNote:
        "Your request is ready — send it via WhatsApp or email in one click.",
      privacy: "Your details are only used to reply about your request.",
      quoteTitle: "Your selection",
      requiredMark: "Required",
    },
    whatsappCta: "Message us on WhatsApp",
    callCta: "Call us now",
    emailCta: "Send an email",
  },
  footer: {
    tagline: "Advertising · Marketing · Media",
    navTitle: "Quick links",
    contactTitle: "Contact",
    officialTitle: "Official details",
    officialCompany: "ART ENERGY Media Company",
    crLabel: "Commercial registration",
    crNumber: "7055434661",
    vatLabel: "VAT number",
    vatNumber: "315115657800003",
    rights: "All rights reserved.",
    backTop: "Back to top",
    admin: "Admin login",
    built: "ART ENERGY",
  },
  hidden: {
    work: {
      label: "Our work",
      title: "Selected work",
      text: "A selection of projects across branding, content, production and campaigns.",
    },
    clients: {
      label: "Clients",
      title: "Trusted by brands",
      text: "Brands we have supported from the first idea to delivery.",
    },
    journal: {
      label: "Journal",
      title: "Notes from the studio",
      text: "Perspectives on marketing, content and media.",
    },
  },
};

export const content: Record<Locale, Dict> = { ar, en };

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

export { formatNumber, money } from "@/lib/format";

/** Default settings used to seed the dashboard and merge saved data. */
export const defaultSettings: SiteSettings = {
  nameAr: siteConfig.nameAr,
  nameEn: siteConfig.nameEn,
  legalName: siteConfig.legalName,
  companyAr: siteConfig.companyAr,
  companyEn: siteConfig.companyEn,
  commercialRegistration: siteConfig.commercialRegistration,
  vatNumber: siteConfig.vatNumber,
  url: siteConfig.url,
  email: siteConfig.email,
  phoneDisplay: siteConfig.phoneDisplay,
  phoneHref: siteConfig.phoneHref,
  whatsapp: siteConfig.whatsapp,
  country: siteConfig.country,
  addressAr: siteConfig.addressAr,
  addressEn: siteConfig.addressEn,
  campaignMin: 10000,
  campaignMax: 15000,
  logoUrl: "/images/brand/art-energy-logo.webp",
  heroImage: "/images/hero/art-energy-hero.webp",
  ogImage: "/og-image.jpg",
  favicon: "/favicon-32.png",
  keywordsAr: [
    "ارت إنيرجي",
    "ART ENERGY",
    "وكالة دعاية وإعلان",
    "تسويق رقمي",
    "إنتاج إعلامي",
    "صناعة محتوى",
    "بناء علامات تجارية",
    "السعودية",
  ],
  keywordsEn: [
    "ART ENERGY",
    "advertising agency",
    "digital marketing",
    "media production",
    "content creation",
    "branding",
    "Saudi Arabia",
  ],
  social: {
    instagram: "",
    x: "",
    linkedin: "",
    tiktok: "",
    youtube: "",
    behance: "",
    facebook: "",
  },
};

/** Default flag values (still overridable from .env.local). */
export const defaultFlags: FeatureFlags = {
  work: featureFlags.work,
  clients: featureFlags.clients,
  team: featureFlags.team,
  journal: featureFlags.journal,
  packages: featureFlags.packages,
  packagePrices: featureFlags.packagePrices,
};

export function emptyHidden(): HiddenData {
  return { work: [], clients: [], team: [], journal: [] };
}

/**
 * Starter portfolio content so the public sections are never empty.
 * Everything below can be edited or replaced from /admin.
 */
export function seedHidden(): HiddenData {
  return {
    work: [
      {
        id: "seed-work-1",
        titleAr: "لوحة أداء تسويقي",
        titleEn: "Marketing performance dashboard",
        categoryAr: "التسويق الرقمي",
        categoryEn: "Digital marketing",
        descriptionAr:
          "لوحة تجمع مؤشرات الحملات في مكان واحد لاتخاذ قرارات أسرع وأدق.",
        descriptionEn:
          "A dashboard that brings campaign indicators together for faster, sharper decisions.",
        image: "/images/photos/work-1.webp",
        href: "",
        year: "2026",
      },
      {
        id: "seed-work-2",
        titleAr: "حملة إطلاق منتج جديد",
        titleEn: "Product launch campaign",
        categoryAr: "الحملات الإعلانية",
        categoryEn: "Advertising campaigns",
        descriptionAr:
          "فكرة إعلانية واحدة امتدت عبر الوسائط الرقمية والخارجية لصناعة لحظة إطلاق مميزة.",
        descriptionEn:
          "One campaign idea carried across digital and outdoor media to create a memorable launch moment.",
        image: "/images/photos/work-2.webp",
        href: "",
        year: "2026",
      },
      {
        id: "seed-work-3",
        titleAr: "فيلم تعريفي لشركة",
        titleEn: "Corporate brand film",
        categoryAr: "الإنتاج الإعلامي",
        categoryEn: "Media production",
        descriptionAr:
          "من كتابة المعالجة إلى المونتاج والتلوين، فيلم يقدّم الشركة بصوتها الحقيقي.",
        descriptionEn:
          "From treatment to edit and colour, a film that presents the company in its own voice.",
        image: "/images/photos/work-3.webp",
        href: "",
        year: "2025",
      },
      {
        id: "seed-work-4",
        titleAr: "تحسين أداء المحتوى",
        titleEn: "Content performance program",
        categoryAr: "المحتوى الرقمي",
        categoryEn: "Digital content",
        descriptionAr:
          "قراءة أرقام المحتوى وتحويلها إلى خطة تحسين شهرية واضحة.",
        descriptionEn:
          "Reading content numbers and turning them into a clear monthly improvement plan.",
        image: "/images/photos/work-4.webp",
        href: "",
        year: "2025",
      },
      {
        id: "seed-work-5",
        titleAr: "تغطية فعالية موسمية",
        titleEn: "Seasonal event coverage",
        categoryAr: "الإنتاج الإعلامي",
        categoryEn: "Media production",
        descriptionAr:
          "تغطية بصرية كاملة لفعالية جماهيرية من التخطيط إلى المونتاج.",
        descriptionEn:
          "Full visual coverage of a live event, from planning to final edit.",
        image: "/images/photos/work-5.webp",
        href: "",
        year: "2025",
      },
      {
        id: "seed-work-6",
        titleAr: "كواليس إنتاج إعلاني",
        titleEn: "Behind the scenes of a campaign",
        categoryAr: "الإنتاج الإعلامي",
        categoryEn: "Media production",
        descriptionAr:
          "يوم تصوير كامل يوثّق صناعة الإعلان من أول لقطة إلى آخرها.",
        descriptionEn:
          "A full shoot day documenting how an ad is made, from first take to last.",
        image: "/images/photos/work-6.webp",
        href: "",
        year: "2024",
      },
    ],
    clients: [
      { id: "seed-client-1", name: "بيت الريف", logo: "", url: "" },
      { id: "seed-client-2", name: "نُخبة", logo: "", url: "" },
      { id: "seed-client-3", name: "مسار", logo: "", url: "" },
      { id: "seed-client-4", name: "أفق", logo: "", url: "" },
      { id: "seed-client-5", name: "رواق", logo: "", url: "" },
      { id: "seed-client-6", name: "سِمة", logo: "", url: "" },
      { id: "seed-client-7", name: "واحة", logo: "", url: "" },
      { id: "seed-client-8", name: "مدار", logo: "", url: "" },
    ],
    team: [
      {
        id: "seed-team-1",
        nameAr: "سارة العتيبي",
        nameEn: "Sara Alotaibi",
        roleAr: "مديرة الاستراتيجية",
        roleEn: "Strategy Director",
        bioAr: "تبني خطط العلامات وتربط الفكرة بالجمهور والنتيجة.",
        bioEn: "Builds brand plans and connects the idea to audience and outcome.",
        image: "/images/photos/team-1.webp",
      },
      {
        id: "seed-team-2",
        nameAr: "خالد الحربي",
        nameEn: "Khalid Alharbi",
        roleAr: "المدير الإبداعي",
        roleEn: "Creative Director",
        bioAr: "يشرف على اللغة البصرية والفكرة الإبداعية في كل مشروع.",
        bioEn: "Leads the visual language and creative idea across every project.",
        image: "/images/photos/team-2.webp",
      },
      {
        id: "seed-team-3",
        nameAr: "ليان القحطاني",
        nameEn: "Layan Alqahtani",
        roleAr: "مديرة الإنتاج",
        roleEn: "Production Manager",
        bioAr: "تحوّل الخطط إلى أيام تصوير منظمة ونتائج في موعدها.",
        bioEn: "Turns plans into organised shoot days and on-time delivery.",
        image: "/images/photos/team-3.webp",
      },
      {
        id: "seed-team-4",
        nameAr: "عمر الشهري",
        nameEn: "Omar Alshehri",
        roleAr: "أخصائي تسويق رقمي",
        roleEn: "Digital Marketing Specialist",
        bioAr: "يدير الحملات الرقمية ويقرأ الأرقام لتحسين الأداء.",
        bioEn: "Runs digital campaigns and reads the numbers to improve performance.",
        image: "/images/photos/team-4.webp",
      },
    ],
    journal: [
      {
        id: "seed-journal-1",
        titleAr: "كيف تبني حملة تبدأ من فكرة واضحة؟",
        titleEn: "How to build a campaign that starts with a clear idea",
        excerptAr:
          "الفكرة الجيدة ليست شعارًا لامعًا، بل جملة واحدة يفهمها الجمهور وتصلح لكل قناة.",
        excerptEn:
          "A good idea is not a shiny slogan, but one sentence the audience understands and that works across every channel.",
        bodyAr: "",
        bodyEn: "",
        image: "/images/photos/journal-1.webp",
        date: "2026-09-12",
        href: "",
      },
      {
        id: "seed-journal-2",
        titleAr: "المحتوى الذي يبقى: من الترند إلى الأثر",
        titleEn: "Content that lasts: from trend to impact",
        excerptAr:
          "كيف تحوّل المحتوى السريع إلى أصل تراكمي يخدم العلامة على المدى الطويل.",
        excerptEn:
          "How to turn fast content into a cumulative asset that serves the brand over time.",
        bodyAr: "",
        bodyEn: "",
        image: "/images/photos/journal-2.webp",
        date: "2026-08-24",
        href: "",
      },
      {
        id: "seed-journal-3",
        titleAr: "خمس خطوات لاختيار هوية بصرية تعيش طويلًا",
        titleEn: "Five steps to a visual identity that lasts",
        excerptAr:
          "الهوية الناجحة ليست ما يعجبك اليوم، بل ما يظل صالحًا بعد عشر سنوات.",
        excerptEn:
          "A successful identity is not what you like today, but what still works ten years from now.",
        bodyAr: "",
        bodyEn: "",
        image: "/images/photos/journal-3.webp",
        date: "2026-07-30",
        href: "",
      },
      {
        id: "seed-journal-4",
        titleAr: "ما الذي يجعل الفيلم التعريفي فعّالًا؟",
        titleEn: "What makes a brand film effective?",
        excerptAr:
          "من أول ثانية إلى آخر لقطة: عناصر تصنع فيلمًا يشرح الشركة دون أن يبدو إعلانًا.",
        excerptEn:
          "From the first second to the last shot: the elements that make a film explain a company without feeling like an ad.",
        bodyAr: "",
        bodyEn: "",
        image: "/images/photos/journal-4.webp",
        date: "2026-06-18",
        href: "",
      },
    ],
  };
}

/**
 * Runtime content stored in Postgres / content/runtime.json.
 * `content/site.ts` remains the source of truth for defaults, so new fields
 * added later are filled automatically when old saved data is loaded.
 */
export type SiteData = {
  version: number;
  settings: SiteSettings;
  flags: FeatureFlags;
  content: Record<Locale, Dict>;
  hidden: HiddenData;
  media: MediaItem[];
  updatedAt: string;
};

export function createDefaultSiteData(): SiteData {
  return {
    version: 1,
    settings: {
      ...defaultSettings,
      keywordsAr: [...defaultSettings.keywordsAr],
      keywordsEn: [...defaultSettings.keywordsEn],
      social: { ...defaultSettings.social },
    },
    flags: { ...defaultFlags },
    content: JSON.parse(JSON.stringify({ ar, en })) as Record<Locale, Dict>,
    hidden: seedHidden(),
    media: [],
    updatedAt: "",
  };
}
