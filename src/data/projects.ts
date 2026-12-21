import type { Lang } from "./site";

type CaseCard = {
  filter: "healthcare" | "hospitality";
  category: string;
  metric: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
  stats: { value: string; label: string; tone: "blue" | "green" }[];
};

type Projects = {
  header: {
    badge: string;
    title: string;
    description: string;
    filters: { key: string; label: string }[];
  };
  cards: CaseCard[];
  quote: { text: string; author: string };
  cta: { title: string; button: string };
};

export const projects: Record<Lang, Projects> = {
  en: {
    header: {
      badge: "Company Projects",
      title: "Software products we've designed, built, and scaled",
      description:
        "From pharmacy operations to hospitality QR menus, explore the systems we've designed, built, and scaled.",
      filters: [
        { key: "all", label: "All Projects" },
        { key: "healthcare", label: "Healthcare & SaaS" },
        { key: "hospitality", label: "Hospitality" },
      ],
    },
    cards: [
      {
        filter: "healthcare",
        category: "Pharmacy POS",
        metric: "Offline-first",
        name: "PharmaTech — Pharmacy POS & Clinical Inventory System",
        description:
          "An offline-first, bilingual (Arabic/English) desktop platform built for zero-downtime pharmacy counters—combining barcode POS, active-ingredient cataloging, supervisor PIN overrides, and shift cash reconciliation.",
        image: "/images/pharmatech-pos/cover-en.webp",
        alt: "PharmaTech point of sale counter in English",
        href: "pharmatech-pharmacy-management-pos",
        stats: [
          { value: "100%", label: "Offline operation", tone: "green" },
          { value: "2", label: "Native languages", tone: "blue" },
        ],
      },
      {
        filter: "hospitality",
        category: "Restaurant SaaS",
        metric: "3-step setup",
        name: "Almeenu — QR Digital Menu & Restaurant Management",
        description:
          "A bilingual (Arabic/English) QR menu platform that takes restaurants from setup to shareable QR in three steps—complete with Telegram management, WhatsApp ordering, timed offers, and role-based staff controls.",
        image: "/images/almeenu/cover-en.webp",
        alt: "Almeenu QR digital menu shown across a printed QR card and phone screen in English",
        href: "almeenu-digital-qr-menu",
        stats: [
          { value: "3", label: "Steps to go live", tone: "blue" },
          { value: "0", label: "App installs for diners", tone: "green" },
        ],
      },
    ],
    quote: {
      text: "Sanad Software shipped our multi-location pharmacy platform in eight weeks and migrated six stores over a single weekend without a single dropped order.",
      author: "Dr. Elena Vance, PharmD · Founder, Oakridge Apothecary Group",
    },
    cta: {
      title: "Let's build your next software product together.",
      button: "Compare engagement plans",
    },
  },
  ar: {
    header: {
      badge: "مشاريع الشركة",
      title: "منتجات برمجية صمّمناها وبنيناها ووسّعناها",
      description:
        "من عمليات الرعاية الصحية والصيدليات إلى منيو QR للمطاعم والضيافة، استكشف الأنظمة التي صمّمناها وبنيناها ووسّعناها.",
      filters: [
        { key: "all", label: "كل المشاريع" },
        { key: "healthcare", label: "الصحة وSaaS" },
        { key: "hospitality", label: "الضيافة" },
      ],
    },
    cards: [
      {
        filter: "healthcare",
        category: "نقاط بيع الصيدليات",
        metric: "يعمل دون إنترنت",
        name: "فارماتك (PharmaTech) — نظام إدارة الصيدليات ونقاط البيع",
        description:
          "نظام مكتبي ثنائي اللغة (عربي/إنجليزي) يعمل بكفاءة تامة دون إنترنت؛ يجمع بين سرعة البيع بالباركود، وإدارة الأدوية بالمادة الفعّالة، وموافقات المشرفين الفورية، وتصفية الصندوق بدقة في كل وردية.",
        image: "/images/pharmatech-pos/cover-ar.webp",
        alt: "واجهة نقطة البيع في نظام فارماتك باللغة العربية",
        href: "pharmatech-pharmacy-management-pos",
        stats: [
          { value: "100%", label: "عمل دون إنترنت", tone: "green" },
          { value: "2", label: "لغتان أصليتان", tone: "blue" },
        ],
      },
      {
        filter: "hospitality",
        category: "SaaS للمطاعم",
        metric: "إعداد في 3 خطوات",
        name: "المنيو (Almeenu) — منيو QR رقمي وإدارة المطاعم",
        description:
          "منصة منيو QR ثنائية اللغة (عربي/إنجليزي) تنقل المطعم من الإعداد إلى رابط ورمز QR جاهز للمشاركة في 3 خطوات—مع إدارة عبر تيليجرام، وطلبات واتساب، وعروض مؤقتة، وصلاحيات لفريق العمل.",
        image: "/images/almeenu/cover-ar.webp",
        alt: "منيو QR الرقمي من المنيو معروضاً على بطاقة QR مطبوعة وشاشة هاتف باللغة العربية",
        href: "almeenu-digital-qr-menu",
        stats: [
          { value: "3", label: "خطوات حتى النشر", tone: "blue" },
          { value: "0", label: "تحميل تطبيق للعميل", tone: "green" },
        ],
      },
    ],
    quote: {
      text: "أطلقت سَنَد للبرمجيات منصتنا للصيدليات متعددة الفروع في ثمانية أسابيع، ونقلت ستة فروع خلال عطلة واحدة دون فقدان أي طلب.",
      author: "د. إيلينا فانس · مؤسِّسة مجموعة أوكريدج للصيدلة",
    },
    cta: {
      title: "لنبنِ منتجك البرمجي القادم معًا.",
      button: "قارن خطط التعاقد",
    },
  },
};
