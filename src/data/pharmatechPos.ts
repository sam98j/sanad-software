import type { Lang } from "./site";

export type ScreenVariant = { lang: Lang; src: string; alt: string };

export type ScreenGroup = {
  id: string;
  caption: string;
  variants: ScreenVariant[];
};

type Pillar = {
  id: string;
  icon: string;
  step: string;
  title: string;
  summary: string;
  points: { title: string; body: string }[];
  screens: ScreenGroup[];
};

type PharmatechPosCopy = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    badges: string[];
    primaryCta: string;
    secondaryCta: string;
    screen: ScreenGroup;
  };
  facts: { label: string; value: string }[];
  challenge: {
    eyebrow: string;
    title: string;
    body: string;
    items: { step: string; title: string; body: string }[];
  };
  pillarsIntro: { eyebrow: string; title: string; body: string };
  pillars: Pillar[];
  architecture: {
    eyebrow: string;
    title: string;
    body: string;
    items: { icon: string; title: string; body: string }[];
    tags: string[];
  };
  cta: { title: string; body: string; button: string };
  ui: {
    allProjects: string;
    previewLabel: string;
    previewEn: string;
    previewAr: string;
    challengeStep: string;
  };
};

const image = (name: string) => `/images/pharmatech-pos/${name}`;

export const pharmatechPos: Record<Lang, PharmatechPosCopy> = {
  en: {
    hero: {
      eyebrow: "Healthcare Retail · Desktop Engineering Case Study",
      title: "Built for Zero-Downtime Pharmacy Counters",
      description:
        "PharmaTech streamlines high-volume pharmacy operations across the MENA region—uniting instant barcode checkout, clinical active-ingredient inventory, shift cash accountability, and native Arabic/English workflows in an offline-first desktop app.",
      badges: [
        "Offline-First POS",
        "Arabic RTL & English",
        "Shift & Cash Control",
        "Active Ingredient Search",
        "Supervisor PIN Override",
        "Local Audit Trail",
      ],
      primaryCta: "Request a live demo",
      secondaryCta: "Talk to our engineering team",
      screen: {
        id: "hero-pos",
        caption: "Point of Sale · English and Arabic layouts",
        variants: [
          {
            lang: "en",
            src: image("01-pos-counter-en"),
            alt: "PharmaTech Point of Sale counter in English with active medication cart, barcode search, and open shift bar",
          },
          {
            lang: "ar",
            src: image("02-pos-counter-ar"),
            alt: "PharmaTech Point of Sale counter mirrored in Arabic RTL with live cart totals and shift status",
          },
        ],
      },
    },
    facts: [
      { label: "Platforms", value: "Windows & Linux desktop" },
      { label: "Architecture", value: "Electron 41 · React 19 · SQLite" },
      { label: "Languages", value: "Native Arabic RTL & English" },
      { label: "Industry", value: "Pharmacy operations · MENA" },
    ],
    challenge: {
      eyebrow: "The challenge",
      title: "Four bottlenecks we set out to remove",
      body: "Pharmacies in the MENA region operate under intense counter pressure where every second—and every transaction—matters. Yet owners routinely hit the same four operational bottlenecks with generic cloud POS systems.",
      items: [
        {
          step: "01",
          title: "Internet outages halt sales",
          body: "Cloud-only web tills freeze when connectivity drops, creating queues and lost prescriptions at peak hours.",
        },
        {
          step: "02",
          title: "Cash drawer & void shrinkage",
          body: "Shared cashier logins make it difficult to control unauthorized discounts, voided receipts, or end-of-shift cash variances.",
        },
        {
          step: "03",
          title: "Clinical inventory gaps",
          body: "Standard retail systems track boxes by name alone, ignoring active ingredients, expiry dates, and supplier shipment markups critical to pharmacists.",
        },
        {
          step: "04",
          title: "Clunky bilingual workflows",
          body: "Many tools treat Arabic RTL as an afterthought, slowing down mixed Arabic/English pharmacy teams.",
        },
      ],
    },
    pillarsIntro: {
      eyebrow: "Our solution",
      title: "Four operational pillars",
      body: "Each pillar answers one of those bottlenecks, from the first barcode scan to the final cash-up of the night shift.",
    },
    pillars: [
      {
        id: "pos",
        icon: "point_of_sale",
        step: "Pillar 01",
        title: "Counter-Speed POS & Held Prescriptions",
        summary:
          "Designed keyboard- and scanner-first so pharmacists never take their hands off the counter workflow.",
        points: [
          {
            title: "Hardware barcode scanning",
            body: "Global scanner input with unique SKU enforcement—zero ambiguous scans—and instant stock deduction.",
          },
          {
            title: "Hold (F2) & resume (F3)",
            body: "Suspend and restore an invoice when a patient steps out to an ATM, waits on insurance pre-authorization, or verifies a dosage with a clinic.",
          },
          {
            title: "Multi-tender checkout",
            body: "Cash, card, and insurance payments in one flow, with transparent tax and discount calculation.",
          },
        ],
        screens: [
          {
            id: "pos-checkout",
            caption: "Complete transaction · cash, card, insurance",
            variants: [
              {
                lang: "en",
                src: image("03-pos-checkout-modal-en"),
                alt: "Complete Transaction modal supporting Credit Card, Cash, and Insurance payment methods",
              },
            ],
          },
          {
            id: "pos-held",
            caption: "Suspended invoices · resume with F3",
            variants: [
              {
                lang: "en",
                src: image("05-suspended-invoices-en"),
                alt: "Suspended Invoices screen listing held pharmacy orders awaiting insurance approval or customer return",
              },
            ],
          },
        ],
      },
      {
        id: "inventory",
        icon: "medication",
        step: "Pillar 02",
        title: "Clinical Inventory, Active Ingredients & Procurement",
        summary:
          "Purpose-built for medication cataloging rather than generic retail items.",
        points: [
          {
            title: "Active ingredient mapping",
            body: "Links branded medications to generic compounds such as Paracetamol or Metformin Hydrochloride, so pharmacists can find therapeutic alternatives when a brand runs low.",
          },
          {
            title: "Proactive reorder & expiry tracking",
            body: "Automated low-stock alerts against per-item minimum thresholds, alongside clear expiry visibility.",
          },
          {
            title: "Supplier & shipment intake",
            body: "A structured vendor directory with shipment logging that records unit cost, markup percentage, and selling price, then increments stock automatically.",
          },
        ],
        screens: [
          {
            id: "inventory-catalog",
            caption: "Clinical inventory · English and Arabic layouts",
            variants: [
              {
                lang: "en",
                src: image("06-inventory-catalog-en"),
                alt: "Clinical Inventory Management catalog showing active ingredients, SKUs, expiry dates, and low-stock alerts",
              },
              {
                lang: "ar",
                src: image("07-inventory-catalog-ar"),
                alt: "Clinical Inventory Management catalog in Arabic RTL highlighting reorder alerts and medication stock levels",
              },
            ],
          },
          {
            id: "inventory-ingredients",
            caption: "Active ingredients · therapeutic alternatives",
            variants: [
              {
                lang: "en",
                src: image("08-active-ingredients-en"),
                alt: "Active Ingredients mapping tab linking generic compounds to stocked pharmacy medications",
              },
            ],
          },
          {
            id: "inventory-suppliers",
            caption: "Suppliers & shipments · vendor directory",
            variants: [
              {
                lang: "en",
                src: image("09-suppliers-directory-en"),
                alt: "Regional pharmaceutical suppliers directory with partner ratings, contact info, and review status",
              },
            ],
          },
        ],
      },
      {
        id: "shifts",
        icon: "payments",
        step: "Pillar 03",
        title: "Shift Cash-Up & On-the-Spot Supervisor Overrides",
        summary:
          "Engineered to give pharmacy owners total financial visibility across morning, evening, and night shifts.",
        points: [
          {
            title: "Drawer reconciliation",
            body: "Every sale ties to an active shift—opening float, live expected drawer cash, payment method breakdown, counted cash at handover, and exact variance notes.",
          },
          {
            title: "In-place supervisor PIN approval",
            body: "Restricted actions such as voids, discounts, or closing another user's shift are approved on the spot with a single-use, 2-minute PIN grant—without logging the cashier out of their session.",
          },
          {
            title: "Sales & receipt ledger",
            body: "Searchable transaction history with instant receipt inspection, reprint tracking, and controlled voiding that restores stock automatically.",
          },
        ],
        screens: [
          {
            id: "shift-reconciliation",
            caption: "Shift & cash-up · English and Arabic layouts",
            variants: [
              {
                lang: "en",
                src: image("10-shift-reconciliation-en"),
                alt: "Shift and cash-up dashboard showing opening float, expected cash, payment split, and past shift variances",
              },
              {
                lang: "ar",
                src: image("11-shift-reconciliation-ar"),
                alt: "Shift and cash-up reconciliation screen in Arabic RTL",
              },
            ],
          },
          {
            id: "shift-override",
            caption: "Supervisor PIN approval · in-place void authorization",
            variants: [
              {
                lang: "en",
                src: image("04-supervisor-override-en"),
                alt: "Supervisor PIN approval dialog allowing a pharmacist to authorize a cashier sale void in-place",
              },
            ],
          },
          {
            id: "shift-ledger",
            caption: "Sales & receipts · completed and voided transactions",
            variants: [
              {
                lang: "en",
                src: image("12-sales-ledger-en"),
                alt: "Sales and Receipts ledger showing completed and supervisor-voided pharmacy transactions",
              },
            ],
          },
        ],
      },
      {
        id: "security",
        icon: "admin_panel_settings",
        step: "Pillar 04",
        title: "Zero-Default-Credential Security & Immutable Local Audit Trail",
        summary: "Defense-in-depth for shared counter terminals.",
        points: [
          {
            title: "Role-based staff access",
            body: "Distinct permission bundles for Admin, Pharmacist, and Cashier accounts, paired with a fast touch/numpad PIN switcher and brute-force lockout protection.",
          },
          {
            title: "Zero shipped credentials",
            body: "Production installers ship a clean, account-free database; a first-run wizard provisions the pharmacy owner and issues a hashed, single-use offline recovery code.",
          },
          {
            title: "Read-only audit log",
            body: "Records sign-ins, supervisor overrides, voids, price and stock edits, and shift closures with expandable before and after JSON snapshots stored locally on the device.",
          },
        ],
        screens: [
          {
            id: "security-roles",
            caption: "Users & access · role permission bundles",
            variants: [
              {
                lang: "en",
                src: image("13-staff-roles-en"),
                alt: "Users and Access management screen with Admin, Pharmacist, and Cashier roles",
              },
            ],
          },
          {
            id: "security-audit",
            caption: "Audit log · before and after snapshots",
            variants: [
              {
                lang: "en",
                src: image("14-audit-trail-en"),
                alt: "Read-only local Audit Log expanded to show before-and-after JSON details of a supervisor-approved void",
              },
            ],
          },
          {
            id: "security-switcher",
            caption: "Staff switcher · Arabic RTL",
            variants: [
              {
                lang: "ar",
                src: image("15-login-staff-switcher-ar"),
                alt: "Fast staff account selection screen in Arabic RTL for shared pharmacy counter terminals",
              },
            ],
          },
          {
            id: "security-pin",
            caption: "PIN pad · Arabic RTL",
            variants: [
              {
                lang: "ar",
                src: image("16-login-pin-pad-ar"),
                alt: "Touch-friendly Arabic RTL PIN pad login screen with password fallback and recovery option",
              },
            ],
          },
        ],
      },
    ],
    architecture: {
      eyebrow: "Technical architecture",
      title: "Engineered for uptime, security, and native bilingual UX",
      body: "Three decisions shape the product: run everything locally, keep privileged operations behind one guarded boundary, and treat Arabic as a first-class layout rather than a translation layer.",
      items: [
        {
          icon: "storage",
          title: "Offline-first core",
          body: "An Electron 41 desktop shell backed by an embedded SQLite database and Prisma 7 delivers sub-millisecond reads and writes with zero external server dependency.",
        },
        {
          icon: "shield_lock",
          title: "Strict IPC security boundary",
          body: "The React 19 + TypeScript + Zustand renderer has no direct database access; every privileged IPC channel passes through an authoritative permission guard and server-side price recalculation in the main process.",
        },
        {
          icon: "language",
          title: "Native RTL/LTR design system",
          body: "Tailwind CSS, Radix UI / Shadcn primitives, and component-scoped i18next bundles switch between English and Arabic instantly, with layout-accurate mirroring.",
        },
      ],
      tags: [
        "Electron 41",
        "React 19",
        "TypeScript",
        "SQLite",
        "Prisma 7",
        "Zustand",
        "Tailwind CSS",
        "Radix UI",
        "i18next",
      ],
    },
    cta: {
      title: "Need custom operational software for your pharmacy chain or retail business?",
      body: "We design and engineer reliable, bilingual, offline-capable systems tailored to your real-world counter and supply-chain workflows.",
      button: "Request a live demo",
    },
    ui: {
      allProjects: "All projects",
      previewLabel: "Preview the interface language",
      previewEn: "English",
      previewAr: "العربية",
      challengeStep: "Bottleneck",
    },
  },
  ar: {
    hero: {
      eyebrow: "قطاع الصيدليات والرعاية الصحية · دراسة حالة هندسية",
      title: "نظام صيدليات مُصمّم للعمل بلا توقف عند نقطة البيع",
      description:
        "يختصر فارماتك (PharmaTech) العمليات اليومية المتسارعة للصيدليات في منطقة الشرق الأوسط؛ حيث يجمع بين سرعة البيع بالباركود، وإدارة المخزون الدوائي بالمادة الفعّالة، وضبط النقدية والورديات، وتجربة ثنائية اللغة (عربي / إنجليزي) في تطبيق مكتبي يعمل بالكامل دون الحاجة لاتصال بالإنترنت.",
      badges: [
        "نقطة بيع تعمل دون إنترنت",
        "دعم كامل للعربية والإنجليزية",
        "إدارة الورديات وتصفية الصندوق",
        "البحث بالمادة الفعّالة",
        "موافقة المشرف الفورية",
        "سجل تدقيق محلي",
      ],
      primaryCta: "اطلب عرضاً حياً",
      secondaryCta: "تواصل مع فريقنا الهندسي",
      screen: {
        id: "hero-pos",
        caption: "نقطة البيع · تخطيط عربي وإنجليزي",
        variants: [
          {
            lang: "en",
            src: image("01-pos-counter-en"),
            alt: "واجهة نقطة البيع في نظام فارماتك بالإنجليزية مع سلة الأدوية وشريط الوردية المفتوحة",
          },
          {
            lang: "ar",
            src: image("02-pos-counter-ar"),
            alt: "واجهة نقطة البيع في نظام فارماتك باللغة العربية (RTL) مع تفاصيل الطلب الحالي وحالة الوردية",
          },
        ],
      },
    },
    facts: [
      { label: "المنصات", value: "تطبيق مكتبي لنظامي Windows وLinux" },
      { label: "البنية", value: "Electron 41 · React 19 · SQLite" },
      { label: "اللغات", value: "عربي RTL وإنجليزي أصلي" },
      { label: "القطاع", value: "تشغيل الصيدليات · الشرق الأوسط" },
    ],
    challenge: {
      eyebrow: "التحدي التشغيلي",
      title: "أربع مشكلات تشغيلية عملنا على إزالتها",
      body: "تعمل الصيدليات في أسواق الشرق الأوسط وشمال أفريقيا تحت ضغط تشغيلي عالٍ لا يحتمل التأخير أو الأخطاء الحسابية. ومع ذلك، يواجه ملاك ومديرو الصيدليات أربع مشكلات متكررة مع أنظمة السحابة التقليدية.",
      items: [
        {
          step: "01",
          title: "توقف المبيعات عند انقطاع الإنترنت",
          body: "الأنظمة المعتمدة كلياً على المتصفح تتجمد فور ضعف الشبكة، مما يعطل صرف الوصفات ويزيد طوابير الانتظار في أوقات الذروة.",
        },
        {
          step: "02",
          title: "عجز الصندوق وإلغاء الفواتير غير المنضبط",
          body: "مشاركة حسابات الكاشير تجعل من الصعب ضبط الخصومات الفردية أو عمليات إلغاء البيع أو فروقات النقدية بين الورديات.",
        },
        {
          step: "03",
          title: "قصور في المتابعة الدوائية للمخزون",
          body: "أنظمة التجزئة العامة تتعامل مع الدواء كسلعة عادية دون ربطه بالمواد الفعّالة أو تواريخ الصلاحية أو هوامش ربح شحنات الموردين.",
        },
        {
          step: "04",
          title: "ضعف دعم اللغة العربية (RTL)",
          body: "كثير من الأنظمة تضيف العربية كترجمة سطحية دون مراعاة اتجاه الواجهة وسرعة الاستخدام اليومي لفريق الصيدلية.",
        },
      ],
    },
    pillarsIntro: {
      eyebrow: "الحل الذي قدمناه",
      title: "أربع ركائز تشغيلية",
      body: "كل ركيزة تعالج واحدة من هذه المشكلات، من أول قراءة باركود حتى تصفية الصندوق في نهاية وردية الليل.",
    },
    pillars: [
      {
        id: "pos",
        icon: "point_of_sale",
        step: "الركيزة الأولى",
        title: "نقطة بيع فائقة السرعة وإدارة الفواتير المعلّقة",
        summary:
          "واجهة مُصمّمة للعمل الفوري عبر قارئ الباركود ولوحة المفاتيح دون تعقيد.",
        points: [
          {
            title: "قراءة فورية للباركود",
            body: "قراءة الباركود (SKU) من أي مكان في شاشة الكاشير مع منع تكرار الأكواد وخصم الكميات لحظياً من المخزون.",
          },
          {
            title: "تعليق الفاتورة (F2) واسترجاعها (F3)",
            body: "علّق الفاتورة واسترجعها عندما ينتظر المريض موافقة شركة التأمين، أو يتوجه للصراف الآلي، أو يراجع الطبيب لتأكيد الجرعة.",
          },
          {
            title: "دفع متعدد الطرق",
            body: "دعم الدفع نقداً أو بالبطاقة البنكية أو بالتأمين الطبي مع احتساب تلقائي للضريبة والخصومات.",
          },
        ],
        screens: [
          {
            id: "pos-checkout",
            caption: "إتمام عملية البيع · نقدي وبطاقة وتأمين",
            variants: [
              {
                lang: "en",
                src: image("03-pos-checkout-modal-en"),
                alt: "نافذة إتمام عملية البيع واختيار الدفع نقداً أو بالبطاقة أو عبر التأمين الطبي",
              },
            ],
          },
          {
            id: "pos-held",
            caption: "الفواتير المعلّقة · استرجاع باختصار F3",
            variants: [
              {
                lang: "en",
                src: image("05-suspended-invoices-en"),
                alt: "شاشة الفواتير المعلّقة لاسترجاع طلبات العملاء المنتظرين لموافقة التأمين",
              },
            ],
          },
        ],
      },
      {
        id: "inventory",
        icon: "medication",
        step: "الركيزة الثانية",
        title: "كتالوج دوائي ذكي بالمادة الفعّالة وإدارة الموردين",
        summary: "بنية مخزون مصممة خصيصاً لاحتياجات الصيدلي السريرية والتجارية.",
        points: [
          {
            title: "ربط الأدوية بالمواد الفعّالة",
            body: "ربط كل مستحضر بمادته العلمية الفعّالة (مثل Paracetamol وMetformin) لتمكين الصيدلي من إيجاد البدائل المتوفرة فوراً عند انخفاض مخزون صنف معين.",
          },
          {
            title: "تنبيهات إعادة الطلب وتواريخ الانتهاء",
            body: "مراقبة مستمرة للحد الأدنى للمخزون مع تنبيهات مرئية للأصناف التي قاربت على النفاد وعرض واضح لتواريخ الصلاحية.",
          },
          {
            title: "إدارة الموردين واستلام الشحنات",
            body: "سجل متكامل للموزعين ومستودعات الأدوية مع توثيق الشحنات الواردة (التكلفة، نسبة الربح، سعر البيع) وتحديث المخزون تلقائياً.",
          },
        ],
        screens: [
          {
            id: "inventory-catalog",
            caption: "المخزون الدوائي · تخطيط عربي وإنجليزي",
            variants: [
              {
                lang: "en",
                src: image("06-inventory-catalog-en"),
                alt: "شاشة إدارة المخزون الدوائي مع المواد الفعّالة وأكواد الباركود وتواريخ الصلاحية",
              },
              {
                lang: "ar",
                src: image("07-inventory-catalog-ar"),
                alt: "شاشة إدارة المخزون الدوائي باللغة العربية مع تنبيهات انخفاض المخزون وتواريخ الانتهاء",
              },
            ],
          },
          {
            id: "inventory-ingredients",
            caption: "المواد الفعّالة · البدائل العلاجية",
            variants: [
              {
                lang: "en",
                src: image("08-active-ingredients-en"),
                alt: "تبويب المواد الفعّالة لربط المركبات العلمية بالأدوية المتوفرة في الصيدلية",
              },
            ],
          },
          {
            id: "inventory-suppliers",
            caption: "الموردون والشحنات · دليل الموزعين",
            variants: [
              {
                lang: "en",
                src: image("09-suppliers-directory-en"),
                alt: "دليل موردي ومستودعات الأدوية مع التقييمات وبيانات التواصل وحالة الاعتماد",
              },
            ],
          },
        ],
      },
      {
        id: "shifts",
        icon: "payments",
        step: "الركيزة الثالثة",
        title: "ضبط الورديات وتصفية الصندوق وموافقات المشرف الفورية",
        summary:
          "رقابة مالية دقيقة تمنح مالك الصيدلية شفافية كاملة عند تسليم واستلام كل وردية.",
        points: [
          {
            title: "تصفية الصندوق والورديات",
            body: "ربط كل عملية بيع بوردية مفتوحة، مع تتبع الرصيد الافتتاحي، والنقدية المتوقعة في الدرج لحظياً، وتفصيل المدفوعات (نقدي / بطاقة / تأمين)، ومطابقة النقدية الفعلية عند الإغلاق لكشف أي عجز أو زيادة.",
          },
          {
            title: "موافقة المشرف برمز PIN دون قطع الجلسة",
            body: "عند محاولة أمين الصندوق إلغاء عملية بيع أو منح خصم مقيد، تظهر نافذة موافقة فورية يعتمدها الصيدلي المسؤول أو المدير برمز PIN بتفويض أحادي الاستخدام — دون الحاجة لتسجيل خروج الكاشير.",
          },
          {
            title: "سجل المبيعات والإيصالات",
            body: "أرشيف واضح للفواتير المكتملة والملغاة مع إمكانية عرض الإيصال، إعادة الطباعة، أو الإلغاء المنضبط الذي يعيد الأصناف للمخزون تلقائياً.",
          },
        ],
        screens: [
          {
            id: "shift-reconciliation",
            caption: "الوردية وتصفية الصندوق · تخطيط عربي وإنجليزي",
            variants: [
              {
                lang: "en",
                src: image("10-shift-reconciliation-en"),
                alt: "لوحة إدارة الورديات وتصفية الصندوق مع النقدية المتوقعة وتفصيل المدفوعات وسجل الفروقات",
              },
              {
                lang: "ar",
                src: image("11-shift-reconciliation-ar"),
                alt: "شاشة الوردية وتصفية الصندوق باللغة العربية مع سجل مطابقة النقدية",
              },
            ],
          },
          {
            id: "shift-override",
            caption: "موافقة المشرف برمز PIN · تفويض فوري",
            variants: [
              {
                lang: "en",
                src: image("04-supervisor-override-en"),
                alt: "نافذة موافقة المشرف برمز PIN لاعتماد إلغاء فاتورة دون إغلاق جلسة الكاشير",
              },
            ],
          },
          {
            id: "shift-ledger",
            caption: "سجل المبيعات والإيصالات · المكتملة والملغاة",
            variants: [
              {
                lang: "en",
                src: image("12-sales-ledger-en"),
                alt: "سجل المبيعات والإيصالات لعرض الفواتير المكتملة والملغاة وإعادة الطباعة",
              },
            ],
          },
        ],
      },
      {
        id: "security",
        icon: "admin_panel_settings",
        step: "الركيزة الرابعة",
        title: "صلاحيات دقيقة وسجل تدقيق محلي غير قابل للتلاعب",
        summary: "أمان مُدمج يناسب أجهزة الكاشير المشتركة بين موظفي الصيدلية.",
        points: [
          {
            title: "نظام أدوار وصلاحيات متكامل",
            body: "فصل واضح بين صلاحيات (مسؤول النظام Admin، صيدلي Pharmacist، أمين صندوق Cashier) مع شاشة تبديل سريعة ولوحة أرقام PIN وحماية تلقائية من المحاولات الخاطئة المتكررة.",
          },
          {
            title: "انعدام كلمات المرور الافتراضية",
            body: "تُسلّم النسخ الإنتاجية بقاعدة بيانات نظيفة تماماً، حيث ينشئ مالك الصيدلية حسابه الأول عند التشغيل الأول مع رمز استرداد مشفّر يُستخدم لمرة واحدة.",
          },
          {
            title: "سجل تدقيق محلي (Audit Log)",
            body: "توثيق غير قابل للتعديل لعمليات الدخول، تفويضات المشرفين، إلغاء المبيعات، تعديل المخزون، وإغلاق الورديات مع حفظ القيم قبل التعديل وبعده (before / after).",
          },
        ],
        screens: [
          {
            id: "security-roles",
            caption: "المستخدمون والصلاحيات · حزم الأدوار",
            variants: [
              {
                lang: "en",
                src: image("13-staff-roles-en"),
                alt: "شاشة إدارة المستخدمين والصلاحيات للأدوار المختلفة داخل الصيدلية",
              },
            ],
          },
          {
            id: "security-audit",
            caption: "سجل التدقيق · لقطات قبل وبعد",
            variants: [
              {
                lang: "en",
                src: image("14-audit-trail-en"),
                alt: "سجل التدقيق المحلي غير القابل للتعديل مع تفاصيل العملية قبل التعديل وبعده",
              },
            ],
          },
          {
            id: "security-switcher",
            caption: "تبديل الموظفين · عربي RTL",
            variants: [
              {
                lang: "ar",
                src: image("15-login-staff-switcher-ar"),
                alt: "شاشة اختيار حساب الموظف السريعة باللغة العربية لأجهزة الكاشير المشتركة",
              },
            ],
          },
          {
            id: "security-pin",
            caption: "لوحة PIN · عربي RTL",
            variants: [
              {
                lang: "ar",
                src: image("16-login-pin-pad-ar"),
                alt: "لوحة إدخال رمز PIN السريعة باللغة العربية لتسجيل دخول موظفي الصيدلية",
              },
            ],
          },
        ],
      },
    ],
    architecture: {
      eyebrow: "أبرز الملامح الهندسية والتقنية",
      title: "مصمّم للاستمرارية والأمان وتجربة ثنائية اللغة أصيلة",
      body: "ثلاثة قرارات تحكم المنتج: تشغيل كل شيء محلياً، وحصر العمليات الحساسة خلف طبقة تحقق واحدة، والتعامل مع العربية كتخطيط أصلي لا كطبقة ترجمة.",
      items: [
        {
          icon: "storage",
          title: "بنية Offline-First مستقلة",
          body: "تطبيق سطح مكتب مبني على Electron 41 مع قاعدة بيانات محلية SQLite وPrisma 7 لضمان استجابة فورية واستمرارية العمل بنسبة 100% دون خوادم خارجية.",
        },
        {
          icon: "shield_lock",
          title: "عزل أمني صارم (IPC Guard)",
          body: "لا تملك واجهة المستخدم صلاحية الوصول المباشر لقاعدة البيانات؛ بل تمر جميع العمليات عبر طبقة تحقق مركزية تعيد احتساب الأسعار وتتحقق من الصلاحيات في العملية الرئيسية.",
        },
        {
          icon: "language",
          title: "تصميم ثنائي اللغة أصيل (RTL / LTR)",
          body: "واجهات مبنية بـ React 19 وTypeScript وTailwind CSS ومكونات Shadcn UI مع تبديل لحظي متكامل الاتجاه بين العربية والإنجليزية.",
        },
      ],
      tags: [
        "Electron 41",
        "React 19",
        "TypeScript",
        "SQLite",
        "Prisma 7",
        "Zustand",
        "Tailwind CSS",
        "Radix UI",
        "i18next",
      ],
    },
    cta: {
      title: "هل تبحث عن نظام تشغيلي مخصص لصيدليتك أو سلسلة فروعك؟",
      body: "نصمّم ونطوّر أنظمة موثوقة ثنائية اللغة تعمل بكفاءة عالية مع الإنترنت أو بدونه، ومفصّلة وفق سير عملك الفعلي.",
      button: "اطلب عرضاً حياً للنظام",
    },
    ui: {
      allProjects: "كل المشاريع",
      previewLabel: "اختر لغة واجهة العرض",
      previewEn: "English",
      previewAr: "العربية",
      challengeStep: "المشكلة",
    },
  },
};
