export type Lang = 'en' | 'ar';

export const languages: Record<Lang, string> = {
  en: 'English',
  ar: 'العربية',
};

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'ar' : 'en');

export const dir = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/** Locale-aware path helper: path("ar", "services") -> "/ar/services/" */
export const path = (lang: Lang, page = '') => `/${lang}/${page ? `${page}/` : ''}`;

/** Page keys used by the layout and header, mapped to their locale-free route. */
export const routes = {
  '': '',
  services: 'services',
  pricing: 'pricing',
  projects: 'projects',
  'pharmatech-pos': 'projects/pharmatech-pharmacy-management-pos',
  almeenu: 'projects/almeenu-digital-qr-menu',
} as const;

export type PageKey = keyof typeof routes;

/** Localized brand name: short enough for the header, formal in Arabic copy. */
export const brand: Record<Lang, string> = {
  en: 'Sanad Software',
  ar: 'سَنَد للبرمجيات',
};

export const site = {
  name: 'Sanad Software',
  url: 'https://sanadsoftware.com',
  email: 'hello@sanadsoftware.com',
  phone: '(800) 555-0194',
  phoneHref: 'tel:+18005550194',
};

type NavCopy = {
  home: string;
  services: string;
  pricing: string;
  projects: string;
  startProject: string;
  viewProjects: string;
  language: string;
  theme: string;
  switchToDark: string;
  switchToLight: string;
  menu: string;
  close: string;
};

export const nav: Record<Lang, NavCopy> = {
  en: {
    home: 'Home',
    services: 'Services',
    pricing: 'Pricing',
    projects: 'Projects',
    startProject: 'Start a project',
    viewProjects: 'View projects',
    language: 'Language',
    theme: 'Theme',
    switchToDark: 'Switch to dark theme',
    switchToLight: 'Switch to light theme',
    menu: 'Open navigation menu',
    close: 'Close navigation menu',
  },
  ar: {
    home: 'الرئيسية',
    services: 'الخدمات',
    pricing: 'الأسعار',
    projects: 'المشاريع',
    startProject: 'ابدأ مشروعك',
    viewProjects: 'عرض المشاريع',
    language: 'اللغة',
    theme: 'المظهر',
    switchToDark: 'التبديل إلى الوضع الداكن',
    switchToLight: 'التبديل إلى الوضع الفاتح',
    menu: 'افتح قائمة التنقل',
    close: 'أغلق قائمة التنقل',
  },
};

type FooterCopy = {
  blurb: string;
  badges: string[];
  servicesTitle: string;
  services: { label: string; href: string }[];
  companyTitle: string;
  company: { label: string; href: string }[];
  contactTitle: string;
  contactCta: string;
  copyright: string;
  tagline: string;
};

export const footer: Record<Lang, FooterCopy> = {
  en: {
    blurb: 'Software engineering & product studio building reliable SaaS platforms, mobile apps, and operational tools.',
    badges: ['SOC 2 Type II', 'HIPAA Ready'],
    servicesTitle: 'Services',
    services: [
      { label: 'Product Design & UX', href: 'services' },
      { label: 'Web & SaaS Systems', href: 'services' },
      { label: 'Mobile & Cloud', href: 'services' },
    ],
    companyTitle: 'Company',
    company: [
      { label: 'Company Projects', href: 'projects' },
      { label: 'Engagement Pricing', href: 'pricing' },
      { label: 'Engineering Stack', href: '' },
    ],
    contactTitle: 'Get in Touch',
    contactCta: 'Start a project',
    copyright: '© 2026 Sanad Software, Inc. All rights reserved.',
    tagline: 'Custom Software & Cloud Engineering',
  },
  ar: {
    blurb: 'استوديو هندسة برمجيات ومنتجات يبني منصات SaaS وتطبيقات جوال وأدوات تشغيلية موثوقة.',
    badges: ['SOC 2 Type II', 'جاهزون لـ HIPAA'],
    servicesTitle: 'الخدمات',
    services: [
      { label: 'تصميم المنتج وتجربة المستخدم', href: 'services' },
      { label: 'أنظمة الويب وSaaS', href: 'services' },
      { label: 'الجوال والسحابة', href: 'services' },
    ],
    companyTitle: 'الشركة',
    company: [
      { label: 'مشاريع الشركة', href: 'projects' },
      { label: 'أسعار التعاقد', href: 'pricing' },
      { label: 'حزمة الهندسة', href: '' },
    ],
    contactTitle: 'تواصل معنا',
    contactCta: 'ابدأ مشروعك',
    copyright: '© 2026 سَنَد للبرمجيات. جميع الحقوق محفوظة.',
    tagline: 'برمجيات مخصّصة وهندسة سحابية',
  },
};

export const meta: Record<
  Lang,
  {
    home: { title: string; description: string };
    services: { title: string; description: string };
    pricing: { title: string; description: string };
    projects: { title: string; description: string };
    'pharmatech-pos': { title: string; description: string };
    almeenu: { title: string; description: string };
  }
> = {
  en: {
    home: {
      title: 'Sanad Software — Custom Software & Product Engineering',
      description:
        'Sanad Software is a full-cycle software company building SaaS platforms, mobile apps, and operational systems for healthcare, fintech, and logistics teams.',
    },
    services: {
      title: 'Services — Sanad Software',
      description:
        'End-to-end software design, engineering, and cloud operations: web & SaaS, mobile apps, cloud architecture, and compliance-ready integrations.',
    },
    pricing: {
      title: 'Pricing — Sanad Software',
      description:
        'Flexible engagement models for MVPs and scaling teams: fixed-scope MVP squads, dedicated product teams, and enterprise partnerships.',
    },
    projects: {
      title: 'Projects — Sanad Software',
      description: 'Software products we have designed, built, and scaled across healthcare, fintech, and mobile logistics.',
    },
    'pharmatech-pos': {
      title: 'PharmaTech — Offline-First Pharmacy POS & Operations System | Case Study',
      description:
        'How we engineered an offline-first, bilingual (Arabic/English) desktop POS, clinical inventory, and cash-control platform tailored for high-volume MENA pharmacies.',
    },
    almeenu: {
      title: 'Almeenu — Bilingual QR Digital Menu & Telegram Restaurant Management | Case Study',
      description:
        'How we built Almeenu, a bilingual QR digital menu platform that lets restaurants publish a branded menu in minutes, manage it from Telegram, and receive orders via WhatsApp.',
    },
  },
  ar: {
    home: {
      title: 'سَنَد للبرمجيات — برمجيات مخصّصة وهندسة منتجات',
      description:
        'سَنَد للبرمجيات شركة برمجيات متكاملة تبني منصات SaaS وتطبيقات جوال وأنظمة تشغيلية لفرق الرعاية الصحية والتقنية المالية والخدمات اللوجستية.',
    },
    services: {
      title: 'الخدمات — سَنَد للبرمجيات',
      description:
        'تصميم وهندسة وتشغيل سحابي متكامل للبرمجيات: الويب وSaaS، تطبيقات الجوال، البنية السحابية، والتكاملات الجاهزة للامتثال.',
    },
    pricing: {
      title: 'الأسعار — سَنَد للبرمجيات',
      description: 'نماذج تعاقد مرنة للفرق الناشئة والنامية: فرق MVP بنطاق ثابت، فرق منتج مخصّصة، وشراكات مؤسسية.',
    },
    projects: {
      title: 'المشاريع — سَنَد للبرمجيات',
      description: 'منتجات برمجية صمّمناها وبنيناها ووسّعناها في الرعاية الصحية والتقنية المالية والخدمات اللوجستية.',
    },
    'pharmatech-pos': {
      title: 'فارماتك (PharmaTech) — نظام نقاط البيع وإدارة الصيدليات دون اتصال بالإنترنت | دراسة حالة',
      description:
        'دراسة حالة لتطوير نظام مكتبي ثنائي اللغة (عربي/إنجليزي) يعمل دون إنترنت لإدارة نقاط البيع، المخزون الدوائي بالمادة الفعّالة، وتصفية الصندوق والورديات لصيدليات الشرق الأوسط.',
    },
    almeenu: {
      title: 'المنيو (Almeenu) — منيو QR رقمي ثنائي اللغة وإدارة المطاعم عبر تيليجرام | دراسة حالة',
      description:
        'دراسة حالة لتطوير "المنيو"، منصة منيو QR رقمية ثنائية اللغة تمكّن المطاعم من نشر منيو بعلامتها التجارية خلال دقائق، وإدارته عبر تيليجرام، واستقبال الطلبات عبر واتساب.',
    },
  },
};
