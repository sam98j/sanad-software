import type { Lang } from "./site";

type Service = { icon: string; title: string; description: string };

type Services = {
  header: { badge: string; title: string; description: string };
  tabs: string[];
  panels: Service[][];
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: { step: string; title: string; description: string }[];
  };
  cta: { title: string; button: string };
};

export const services: Record<Lang, Services> = {
  en: {
    header: {
      badge: "Engineering Services",
      title:
        "End-to-end software design, engineering, and cloud operations",
      description:
        "Whether you are launching a new SaaS product or modernizing legacy operations, our senior squads own the full lifecycle.",
    },
    tabs: ["Web & SaaS", "Mobile Apps", "Cloud & Integrations"],
    panels: [
      [
        {
          icon: "design_services",
          title: "UI/UX & Design Systems",
          description:
            "Interactive prototypes, component libraries, and accessible responsive interfaces tailored to your users.",
        },
        {
          icon: "web",
          title: "Multi-Tenant SaaS",
          description:
            "Role-based access, Stripe billing, audit logs, and real-time dashboards engineered with TypeScript and PostgreSQL.",
        },
        {
          icon: "speed",
          title: "Legacy Modernization",
          description:
            "Zero-downtime migration from slow desktop or on-premise systems to fast browser-based cloud workspaces.",
        },
      ],
      [
        {
          icon: "smartphone",
          title: "iOS & Android Apps",
          description:
            "Smooth cross-platform React Native and native mobile apps with biometric auth and push notifications.",
        },
        {
          icon: "wifi_off",
          title: "Offline-First Sync",
          description:
            "Field and courier apps that queue scans, photos, and signatures offline and sync automatically.",
        },
        {
          icon: "qr_code_scanner",
          title: "Hardware & Camera SDKs",
          description:
            "Barcode scanning, OCR receipt capture, and Bluetooth thermal printer integrations.",
        },
      ],
      [
        {
          icon: "hub",
          title: "EDI, HL7 & Payment APIs",
          description:
            "Reliable connectors for Surescripts, Stripe, Plaid, and enterprise ERP/wholesaler feeds.",
        },
        {
          icon: "cloud_done",
          title: "AWS & GCP Architecture",
          description:
            "Terraform infrastructure-as-code, automated backups, and multi-region failover.",
        },
        {
          icon: "security",
          title: "HIPAA & SOC 2 Compliance",
          description:
            "End-to-end encryption, automated vulnerability scanning, and audit-ready logging.",
        },
      ],
    ],
    process: {
      eyebrow: "How We Work",
      title: "Predictable sprint delivery from kickoff to launch",
      description:
        "Every engagement includes direct Slack access to your engineers, weekly staging demos, and clean documentation.",
      steps: [
        {
          step: "Step 1 · Weeks 1–2",
          title: "Architecture & Prototype",
          description:
            "We map user flows, database schemas, and clickable UI screens before writing production code.",
        },
        {
          step: "Step 2 · Weeks 3–8",
          title: "Weekly Staging Builds",
          description:
            "Ship tested features every Friday to a live staging environment you can click through and validate.",
        },
        {
          step: "Step 3 · Launch & Beyond",
          title: "Production & SLA Support",
          description:
            "Smooth production rollout, team handoff or ongoing retainer for continuous feature iteration.",
        },
      ],
    },
    cta: {
      title: "See how we've solved similar problems in production.",
      button: "Explore company projects",
    },
  },
  ar: {
    header: {
      badge: "خدمات هندسية",
      title: "تصميم وهندسة وتشغيل سحابي متكامل للبرمجيات",
      description:
        "سواء كنت تطلق منتج SaaS جديدًا أو تحدّث أنظمة قديمة، تتولّى فرقنا الهندسية الكبيرة دورة الحياة كاملة.",
    },
    tabs: ["الويب وSaaS", "تطبيقات الجوال", "السحابة والتكاملات"],
    panels: [
      [
        {
          icon: "design_services",
          title: "تجربة المستخدم وأنظمة التصميم",
          description:
            "نماذج تفاعلية، ومكتبات مكوّنات، وواجهات متجاوبة سهلة الوصول مصمّمة لمستخدميك.",
        },
        {
          icon: "web",
          title: "منصات SaaS متعددة المستأجرين",
          description:
            "صلاحيات حسب الدور، وفوترة Stripe، وسجلات تدقيق، ولوحات بيانات لحظية مبنية بـ TypeScript وPostgreSQL.",
        },
        {
          icon: "speed",
          title: "تحديث الأنظمة القديمة",
          description:
            "ترحيل دون توقف من أنظمة سطح المكتب أو الأنظمة المحلية البطيئة إلى مساحات عمل سحابية سريعة في المتصفح.",
        },
      ],
      [
        {
          icon: "smartphone",
          title: "تطبيقات iOS وAndroid",
          description:
            "تطبيقات React Native أصلية وسلسة مع مصادقة حيوية وإشعارات فورية.",
        },
        {
          icon: "wifi_off",
          title: "مزامنة تعمل دون اتصال",
          description:
            "تطبيقات ميدانية للمندوبين تصفّ المسحات والصور والتوقيعات دون اتصال وتزامنها تلقائيًا.",
        },
        {
          icon: "qr_code_scanner",
          title: "حزم الأجهزة والكاميرا",
          description:
            "مسح الباركود، والتقاط الإيصالات بالتعرف الضوئي، وتكامل طابعات البلوتوث الحرارية.",
        },
      ],
      [
        {
          icon: "hub",
          title: "واجهات EDI وHL7 والدفع",
          description:
            "موصّلات موثوقة لـ Surescripts وStripe وPlaid وتغذيات أنظمة ERP وتجار الجملة.",
        },
        {
          icon: "cloud_done",
          title: "بنية AWS وGCP",
          description:
            "بنية تحتية ككود عبر Terraform، ونسخ احتياطي آلي، وتجاوز فشل متعدد المناطق.",
        },
        {
          icon: "security",
          title: "الامتثال لـ HIPAA وSOC 2",
          description:
            "تشفير من طرف إلى طرف، وفحص آلي للثغرات، وسجلات جاهزة للتدقيق.",
        },
      ],
    ],
    process: {
      eyebrow: "كيف نعمل",
      title: "تسليم دورات متوقّع من الانطلاق إلى الإطلاق",
      description:
        "كل تعاقد يشمل وصولًا مباشرًا لمهندسيك عبر Slack، وعروضًا أسبوعية على بيئة الاختبار، وتوثيقًا واضحًا.",
      steps: [
        {
          step: "الخطوة 1 · الأسبوعان الأول والثاني",
          title: "البنية والنموذج الأولي",
          description:
            "نرسم مسارات المستخدم ومخططات قواعد البيانات وشاشات واجهة قابلة للنقر قبل كتابة كود الإنتاج.",
        },
        {
          step: "الخطوة 2 · من الأسبوع 3 إلى 8",
          title: "نسخ اختبار أسبوعية",
          description:
            "نسلّم ميزات مختبَرة كل جمعة إلى بيئة اختبار حيّة يمكنك تصفّحها والتحقق منها.",
        },
        {
          step: "الخطوة 3 · الإطلاق وما بعده",
          title: "الإنتاج ودعم اتفاقية الخدمة",
          description:
            "إطلاق إنتاجي سلس، وتسليم للفريق أو عقد استمراري لتطوير الميزات باستمرار.",
        },
      ],
    },
    cta: {
      title: "شاهد كيف حللنا مشكلات مشابهة في بيئة الإنتاج.",
      button: "استكشف مشاريع الشركة",
    },
  },
};
