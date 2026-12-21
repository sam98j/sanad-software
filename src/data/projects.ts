import type { Lang } from "./site";

type CaseCard = {
  filter: "healthcare" | "fintech" | "mobile";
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
        "From healthcare and pharmacy operations to fintech ledgers and mobile logistics, explore the systems running in production today.",
      filters: [
        { key: "all", label: "All Projects" },
        { key: "healthcare", label: "Healthcare & SaaS" },
        { key: "fintech", label: "FinTech" },
        { key: "mobile", label: "Mobile Apps" },
      ],
    },
    cards: [
      {
        filter: "healthcare",
        category: "Healthcare SaaS",
        metric: "420+ stores",
        name: "Pharmatech Pharmacy Management",
        description:
          "Cloud e-prescribing, NDC lot inventory, and PBM margin auditing built for multi-location pharmacy owners.",
        image: "/images/pharmatech.jpg",
        alt: "Pharmatech Pharmacy Management System",
        href: "pharmatech",
        stats: [
          { value: "14.2s", label: "Avg verify time", tone: "blue" },
          { value: "99.4%", label: "Clean claims", tone: "green" },
        ],
      },
      {
        filter: "healthcare",
        category: "Pharmacy POS",
        metric: "Offline-first",
        name: "PharmaTech — Pharmacy POS & Clinical Inventory System",
        description:
          "An offline-first, bilingual (Arabic/English) desktop platform built for zero-downtime pharmacy counters—combining barcode POS, active-ingredient cataloging, supervisor PIN overrides, and shift cash reconciliation.",
        image: "/images/pharmatech-pos/01-pos-counter-en-1440.webp",
        alt: "PharmaTech point of sale counter in English",
        href: "pharmatech-pharmacy-management-pos",
        stats: [
          { value: "100%", label: "Offline operation", tone: "green" },
          { value: "2", label: "Native languages", tone: "blue" },
        ],
      },
      {
        filter: "fintech",
        category: "FinTech",
        metric: "$1.4B/yr",
        name: "VaultPay Merchant Ledger",
        description:
          "Automated bank statement reconciliation, multi-branch payout tracking, and one-click Excel exports.",
        image: "/images/vaultpay.jpg",
        alt: "VaultPay Merchant Ledger",
        stats: [
          { value: "3 min", label: "Daily close", tone: "blue" },
          { value: "99.98%", label: "Uptime SLA", tone: "green" },
        ],
      },
      {
        filter: "mobile",
        category: "Mobile Apps",
        metric: "18k drivers",
        name: "FleetPulse Dispatch",
        description:
          "Offline-first iOS and Android courier app with barcode capture, route batching, and live depot telemetry.",
        image: "/images/fleetpulse.jpg",
        alt: "FleetPulse Dispatch mobile app",
        stats: [
          { value: "2.4x", label: "Route speed", tone: "blue" },
          { value: "4.9 ★", label: "App Store", tone: "green" },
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
        "من عمليات الرعاية الصحية والصيدليات إلى دفاتر التقنية المالية ولوجستيات الجوال، استكشف الأنظمة التي تعمل في الإنتاج اليوم.",
      filters: [
        { key: "all", label: "كل المشاريع" },
        { key: "healthcare", label: "الصحة وSaaS" },
        { key: "fintech", label: "التقنية المالية" },
        { key: "mobile", label: "تطبيقات الجوال" },
      ],
    },
    cards: [
      {
        filter: "healthcare",
        category: "SaaS للرعاية الصحية",
        metric: "أكثر من 420 متجرًا",
        name: "Pharmatech لإدارة الصيدليات",
        description:
          "وصفات إلكترونية سحابية، ومخزون دفعات NDC، وتدقيق هوامش PBM مصمّم لأصحاب الصيدليات متعددة الفروع.",
        image: "/images/pharmatech.jpg",
        alt: "نظام Pharmatech لإدارة الصيدليات",
        href: "pharmatech",
        stats: [
          { value: "14.2 ثانية", label: "متوسط وقت التحقق", tone: "blue" },
          { value: "99.4%", label: "مطالبات سليمة", tone: "green" },
        ],
      },
      {
        filter: "healthcare",
        category: "نقاط بيع الصيدليات",
        metric: "يعمل دون إنترنت",
        name: "فارماتك (PharmaTech) — نظام إدارة الصيدليات ونقاط البيع",
        description:
          "نظام مكتبي ثنائي اللغة (عربي/إنجليزي) يعمل بكفاءة تامة دون إنترنت؛ يجمع بين سرعة البيع بالباركود، وإدارة الأدوية بالمادة الفعّالة، وموافقات المشرفين الفورية، وتصفية الصندوق بدقة في كل وردية.",
        image: "/images/pharmatech-pos/02-pos-counter-ar-1440.webp",
        alt: "واجهة نقطة البيع في نظام فارماتك باللغة العربية",
        href: "pharmatech-pharmacy-management-pos",
        stats: [
          { value: "100%", label: "عمل دون إنترنت", tone: "green" },
          { value: "2", label: "لغتان أصليتان", tone: "blue" },
        ],
      },
      {
        filter: "fintech",
        category: "تقنية مالية",
        metric: "1.4 مليار دولار/سنة",
        name: "VaultPay لدفاتر التجار",
        description:
          "مطابقة آلية لكشوف البنوك، وتتبّع مدفوعات الفروع، وتصدير إلى Excel بنقرة واحدة.",
        image: "/images/vaultpay.jpg",
        alt: "VaultPay لدفاتر التجار",
        stats: [
          { value: "3 دقائق", label: "إغلاق يومي", tone: "blue" },
          { value: "99.98%", label: "اتفاقية التوفّر", tone: "green" },
        ],
      },
      {
        filter: "mobile",
        category: "تطبيقات الجوال",
        metric: "18 ألف سائق",
        name: "FleetPulse للتوزيع",
        description:
          "تطبيق iOS وAndroid للمندوبين يعمل دون اتصال، مع مسح الباركود وتجميع المسارات وبيانات الأسطول الحيّة.",
        image: "/images/fleetpulse.jpg",
        alt: "تطبيق FleetPulse للتوزيع",
        stats: [
          { value: "2.4x", label: "سرعة المسارات", tone: "blue" },
          { value: "4.9 ★", label: "متجر التطبيقات", tone: "green" },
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
