import type { Lang } from "./site";

type Trust = { icon: string; label: string };

type ShowcaseProject = { name: string; meta: string; badge: string; tone: "green" | "lime" };

type StackItem = { name: string; sub: string };

type ProjectCard = {
  category: string;
  metric: string;
  name: string;
  description: string;
  image: string;
  alt: string;
};

type Home = {
  hero: {
    titleLead: string;
    titleMid: string;
    titleTail: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    trust: Trust[];
    showcase: {
      title: string;
      years: string;
      sla: string;
      statLabel: string;
      bigStat: string;
      subStats: { value: string; label: string }[];
      projects: ShowcaseProject[];
    };
  };
  stack: { label: string; items: StackItem[] };
  projects: {
    badge: string;
    title: string;
    description: string;
    tabs: { label: string; icon: string }[];
    cards: ProjectCard[];
    spotlights: {
      eyebrow: string;
      title: string;
      description: string;
      link: string;
      image: string;
      alt: string;
    }[];
    browseAll: string;
  };
  process: {
    eyebrow: string;
    title: string;
    link: string;
    headers: string[];
    rows: { phase: string; deliverables: string; timeline: string; status: string }[];
  };
  cta: { title: string; description: string; button: string };
};

const images = {
  rxflow: "/images/rxflow.jpg",
  vaultpay: "/images/vaultpay.jpg",
  fleetpulse: "/images/fleetpulse.jpg",
};

export const home: Record<Lang, Home> = {
  en: {
    hero: {
      titleLead: "Custom software",
      titleMid: "designed, engineered, and shipped",
      titleTail: "for scale.",
      description:
        "Sanad Software is a full-cycle software company building SaaS platforms, mobile apps, and operational systems for healthcare, fintech, and logistics teams.",
      primaryCta: "Explore company projects",
      secondaryCta: "View our services",
      trust: [
        { icon: "verified_user", label: "SOC 2 & HIPAA Ready" },
        { icon: "schedule", label: "6–10 week MVP delivery" },
        { icon: "groups", label: "Dedicated senior engineers" },
      ],
      showcase: {
        title: "Sanad Software Engineering · Production Track Record",
        years: "2021–2026",
        sla: "99.98% SLA",
        statLabel: "Products Shipped",
        bigStat: "28+ Systems",
        subStats: [
          { value: "14", label: "SaaS platforms" },
          { value: "6–10 wks", label: "Avg v1 launch" },
        ],
        projects: [
          {
            name: "RxFlow Pharmacy Management",
            meta: "Healthcare SaaS · 420+ pharmacies",
            badge: "Live",
            tone: "green",
          },
          {
            name: "VaultPay Merchant Ledger",
            meta: "FinTech · Bank & POS Reconciliation",
            badge: "$1.4B/yr",
            tone: "lime",
          },
          {
            name: "FleetPulse Dispatch App",
            meta: "Logistics · iOS, Android & Web",
            badge: "Live",
            tone: "green",
          },
        ],
      },
    },
    stack: {
      label: "Core Engineering Stack",
      items: [
        { name: "TypeScript", sub: "React & Next.js" },
        { name: "Node & Python", sub: "APIs & Workers" },
        { name: "React Native", sub: "iOS & Android" },
        { name: "PostgreSQL", sub: "High-Availability" },
        { name: "AWS & GCP", sub: "Cloud DevOps" },
        { name: "HL7 & Stripe", sub: "Integrations" },
      ],
    },
    projects: {
      badge: "Company Projects",
      title: "Selected software products we've built and shipped",
      description:
        "Filter our portfolio by category or explore the full project archive.",
      tabs: [
        { label: "Featured Projects", icon: "apps" },
        { label: "Healthcare & Rx", icon: "prescriptions" },
        { label: "FinTech & Ops", icon: "account_balance" },
      ],
      cards: [
        {
          category: "Healthcare SaaS",
          metric: "420+ stores",
          name: "RxFlow Pharmacy Management",
          description:
            "Cloud e-prescribing, NDC inventory, and PBM margin auditing built for independent and multi-location pharmacies.",
          image: images.rxflow,
          alt: "RxFlow Pharmacy Management System",
        },
        {
          category: "FinTech",
          metric: "$1.4B/yr",
          name: "VaultPay Merchant Ledger",
          description:
            "Automated bank statement reconciliation, multi-branch payout tracking, and one-click Excel accounting exports.",
          image: images.vaultpay,
          alt: "VaultPay Merchant Ledger dashboard",
        },
        {
          category: "Mobile & Web",
          metric: "18k drivers",
          name: "FleetPulse Dispatch",
          description:
            "Cross-platform courier routing, offline proof-of-delivery capture, and live depot telemetry.",
          image: images.fleetpulse,
          alt: "FleetPulse Dispatch mobile and web app",
        },
      ],
      spotlights: [
        {
          eyebrow: "Flagship Healthcare Project",
          title: "RxFlow Pharmacy Management System",
          description:
            "Engineered from the ground up for independent and multi-location pharmacy owners—cutting prescription verification to 14.2 seconds with built-in DIR fee protection.",
          link: "Read full project breakdown",
          image: images.rxflow,
          alt: "RxFlow Pharmacy Management System in production",
        },
        {
          eyebrow: "Flagship FinTech Project",
          title: "VaultPay Merchant & Bank Reconciliation",
          description:
            "Processes $1.4B in annual merchant volume, matching branch POS receipts to bank statements in seconds and flagging duplicate transfers automatically.",
          link: "Read full project breakdown",
          image: images.vaultpay,
          alt: "VaultPay Merchant Ledger",
        },
      ],
      browseAll: "Browse all company projects",
    },
    process: {
      eyebrow: "How We Deliver",
      title: "Transparent milestones from discovery to production",
      link: "Explore engineering services",
      headers: ["Phase", "Deliverables", "Timeline", "Status"],
      rows: [
        {
          phase: "01 · Product & UX Blueprint",
          deliverables: "Interactive Figma/HTML prototype, data schema & scope",
          timeline: "Weeks 1–2",
          status: "Fixed Scope",
        },
        {
          phase: "02 · Core Engineering Sprints",
          deliverables: "Weekly staging builds, automated tests & API integrations",
          timeline: "Weeks 3–8",
          status: "Weekly Demo",
        },
        {
          phase: "03 · Production Launch & SLA",
          deliverables: "Cloud deployment, monitoring & ongoing feature roadmap",
          timeline: "Week 9+",
          status: "99.98% SLA",
        },
      ],
    },
    cta: {
      title: "Have a software product or system you want to build?",
      description:
        "Share your goals and our lead architect will map out timeline, team structure, and fixed-scope pricing within 48 hours.",
      button: "Compare engagement plans",
    },
  },
  ar: {
    hero: {
      titleLead: "برمجيات مخصّصة",
      titleMid: "نصمّمها ونبنيها ونطلقها",
      titleTail: "لتكبر معك.",
      description:
        "سَنَد للبرمجيات شركة برمجيات متكاملة تبني منصات SaaS وتطبيقات جوال وأنظمة تشغيلية لفرق الرعاية الصحية والتقنية المالية والخدمات اللوجستية.",
      primaryCta: "استكشف مشاريع الشركة",
      secondaryCta: "تعرّف على خدماتنا",
      trust: [
        { icon: "verified_user", label: "جاهزون لـ SOC 2 وHIPAA" },
        { icon: "schedule", label: "تسليم MVP خلال 6 إلى 10 أسابيع" },
        { icon: "groups", label: "مهندسون كبار مخصّصون" },
      ],
      showcase: {
        title: "هندسة سَنَد للبرمجيات · سجل إنتاج موثّق",
        years: "2021–2026",
        sla: "اتفاقية خدمة 99.98%",
        statLabel: "المنتجات المُسلّمة",
        bigStat: "أكثر من 28 نظامًا",
        subStats: [
          { value: "14", label: "منصة SaaS" },
          { value: "6 إلى 10 أسابيع", label: "متوسط إطلاق النسخة الأولى" },
        ],
        projects: [
          {
            name: "RxFlow لإدارة الصيدليات",
            meta: "SaaS للرعاية الصحية · أكثر من 420 صيدلية",
            badge: "مباشر",
            tone: "green",
          },
          {
            name: "VaultPay لدفاتر التجار",
            meta: "تقنية مالية · مطابقة البنوك ونقاط البيع",
            badge: "1.4 مليار دولار/سنة",
            tone: "lime",
          },
          {
            name: "FleetPulse لتوزيع الأسطول",
            meta: "لوجستيات · iOS وAndroid والويب",
            badge: "مباشر",
            tone: "green",
          },
        ],
      },
    },
    stack: {
      label: "حزمة الهندسة الأساسية",
      items: [
        { name: "TypeScript", sub: "React & Next.js" },
        { name: "Node & Python", sub: "واجهات برمجية وعمّال" },
        { name: "React Native", sub: "iOS & Android" },
        { name: "PostgreSQL", sub: "توفّر عالٍ" },
        { name: "AWS & GCP", sub: "عمليات سحابية" },
        { name: "HL7 & Stripe", sub: "تكاملات" },
      ],
    },
    projects: {
      badge: "مشاريع الشركة",
      title: "منتجات برمجية مختارة بنيناها وأطلقناها",
      description: "صفِّ أعمالنا حسب الفئة أو تصفّح أرشيف المشاريع الكامل.",
      tabs: [
        { label: "مشاريع مميّزة", icon: "apps" },
        { label: "الصحة والأدوية", icon: "prescriptions" },
        { label: "التقنية المالية والعمليات", icon: "account_balance" },
      ],
      cards: [
        {
          category: "SaaS للرعاية الصحية",
          metric: "أكثر من 420 متجرًا",
          name: "RxFlow لإدارة الصيدليات",
          description:
            "وصفات إلكترونية سحابية، ومخزون NDC، وتدقيق هوامش PBM مصمّم للصيدليات المستقلة ومتعددة الفروع.",
          image: images.rxflow,
          alt: "نظام RxFlow لإدارة الصيدليات",
        },
        {
          category: "تقنية مالية",
          metric: "1.4 مليار دولار/سنة",
          name: "VaultPay لدفاتر التجار",
          description:
            "مطابقة آلية لكشوف البنوك، وتتبّع مدفوعات الفروع، وتصدير محاسبي إلى Excel بنقرة واحدة.",
          image: images.vaultpay,
          alt: "لوحة تحكم VaultPay لدفاتر التجار",
        },
        {
          category: "جوال وويب",
          metric: "18 ألف سائق",
          name: "FleetPulse للتوزيع",
          description:
            "توجيه مندوبين عبر المنصات، وإثبات تسليم دون اتصال، وبيانات أسطول حيّة.",
          image: images.fleetpulse,
          alt: "تطبيق FleetPulse للتوزيع على الجوال والويب",
        },
      ],
      spotlights: [
        {
          eyebrow: "مشروع الرعاية الصحية الرائد",
          title: "نظام RxFlow لإدارة الصيدليات",
          description:
            "بُني من الصفر لأصحاب الصيدليات المستقلة ومتعددة الفروع — يقلّص وقت التحقق من الوصفة إلى 14.2 ثانية مع حماية مدمجة من رسوم DIR.",
          link: "اقرأ تفاصيل المشروع كاملة",
          image: images.rxflow,
          alt: "نظام RxFlow في بيئة الإنتاج",
        },
        {
          eyebrow: "مشروع التقنية المالية الرائد",
          title: "VaultPay لمطابقة التجار والبنوك",
          description:
            "يعالج 1.4 مليار دولار من حجم التجار سنويًا، ويطابق إيصالات نقاط البيع مع كشوف البنوك في ثوانٍ ويكشف التحويلات المكرّرة تلقائيًا.",
          link: "اقرأ تفاصيل المشروع كاملة",
          image: images.vaultpay,
          alt: "VaultPay لدفاتر التجار",
        },
      ],
      browseAll: "تصفّح جميع مشاريع الشركة",
    },
    process: {
      eyebrow: "كيف نسلّم",
      title: "مراحل واضحة من الاكتشاف إلى الإنتاج",
      link: "استكشف خدمات الهندسة",
      headers: ["المرحلة", "المخرجات", "الجدول الزمني", "الحالة"],
      rows: [
        {
          phase: "01 · مخطط المنتج وتجربة المستخدم",
          deliverables: "نموذج تفاعلي Figma/HTML، ومخطط البيانات، ونطاق العمل",
          timeline: "الأسبوعان الأول والثاني",
          status: "نطاق ثابت",
        },
        {
          phase: "02 · دورات الهندسة الأساسية",
          deliverables: "نسخ تجريبية أسبوعية، واختبارات آلية، وتكاملات API",
          timeline: "من الأسبوع 3 إلى 8",
          status: "عرض أسبوعي",
        },
        {
          phase: "03 · الإطلاق والإنتاج واتفاقية الخدمة",
          deliverables: "نشر سحابي، ومراقبة، وخطة ميزات مستمرة",
          timeline: "الأسبوع 9 فما بعد",
          status: "اتفاقية 99.98%",
        },
      ],
    },
    cta: {
      title: "لديك منتج برمجي أو نظام تريد بناءه؟",
      description:
        "شاركنا أهدافك وسيرسم لك مهندسنا الرئيسي الجدول الزمني وهيكل الفريق وسعر النطاق الثابت خلال 48 ساعة.",
      button: "قارن خطط التعاقد",
    },
  },
};
