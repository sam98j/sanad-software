import type { Lang } from "./site";

type Tier = {
  name: string;
  tagline: string;
  monthly: string;
  quarterly: string;
  priceSuffix: string;
  features: string[];
  cta: string;
  featured?: boolean;
  badge?: string;
};

type Pricing = {
  header: {
    badge: string;
    title: string;
    description: string;
    quarterly: string;
    monthly: string;
  };
  tiers: Tier[];
  comparison: {
    title: string;
    headers: string[];
    rows: { label: string; values: string[] }[];
  };
};

export const pricing: Record<Lang, Pricing> = {
  en: {
    header: {
      badge: "Transparent Engineering Pricing",
      title: "Flexible engagement models for MVPs and scaling teams",
      description:
        "Start with a fixed-scope MVP sprint or embed a dedicated senior product squad with predictable monthly billing.",
      quarterly: "Quarterly (Save 15%)",
      monthly: "Monthly",
    },
    tiers: [
      {
        name: "MVP Launch Squad",
        tagline: "For startups shipping v1 in 6–8 weeks",
        monthly: "$5,800",
        quarterly: "$4,900",
        priceSuffix: "/mo",
        features: [
          "1 Senior Full-Stack Engineer + UI/UX",
          "Weekly staging builds & demos",
          "Full source code & IP ownership",
        ],
        cta: "Select MVP Launch",
      },
      {
        name: "Dedicated Squad",
        tagline: "For growing SaaS & operational platforms",
        monthly: "$11,500",
        quarterly: "$9,800",
        priceSuffix: "/mo",
        features: [
          "2 Senior Engineers + Product Designer",
          "Web, mobile & third-party API integrations",
          "CI/CD, automated QA & cloud DevOps",
        ],
        cta: "Select Dedicated Squad",
        featured: true,
        badge: "Most popular",
      },
      {
        name: "Enterprise Partner",
        tagline: "For multi-system & regulated workloads",
        monthly: "Custom",
        quarterly: "Custom",
        priceSuffix: "fixed or retainer",
        features: [
          "Multi-squad engineering & Solutions Architect",
          "HIPAA, SOC 2 & legacy data migrations",
          "24/7 production SLA & on-call support",
        ],
        cta: "Request custom quote",
      },
    ],
    comparison: {
      title: "Compare engagement options",
      headers: ["Included", "MVP Launch", "Dedicated Squad", "Enterprise"],
      rows: [
        {
          label: "UI/UX Design & Prototyping",
          values: ["Included", "Included", "Included"],
        },
        {
          label: "100% Code & IP Ownership",
          values: ["Included", "Included", "Included"],
        },
        {
          label: "Mobile (iOS & Android)",
          values: ["Optional", "Included", "Included"],
        },
        {
          label: "24/7 Production SLA",
          values: ["—", "Business hours", "99.98% 24/7"],
        },
      ],
    },
  },
  ar: {
    header: {
      badge: "أسعار هندسية شفّافة",
      title: "نماذج تعاقد مرنة للفرق الناشئة والنامية",
      description:
        "ابدأ بدورة MVP بنطاق ثابت أو ضمّ فريق منتج مخصّصًا من المهندسين الكبار بفاتورة شهرية ثابتة.",
      quarterly: "ربع سنوي (وفّر 15%)",
      monthly: "شهري",
    },
    tiers: [
      {
        name: "فريق إطلاق MVP",
        tagline: "للشركات الناشئة التي تطلق نسختها الأولى خلال 6 إلى 8 أسابيع",
        monthly: "5,800 $",
        quarterly: "4,900 $",
        priceSuffix: "/شهريًا",
        features: [
          "مهندس واحد كبير متكامل + مصمّم تجربة مستخدم",
          "نسخ اختبار وعروض أسبوعية",
          "كود المصدر والملكية الفكرية كاملة",
        ],
        cta: "اختر إطلاق MVP",
      },
      {
        name: "فريق مخصّص",
        tagline: "لمنصات SaaS والأنظمة التشغيلية النامية",
        monthly: "11,500 $",
        quarterly: "9,800 $",
        priceSuffix: "/شهريًا",
        features: [
          "مهندسان كبيران + مصمّم منتج",
          "تكاملات الويب والجوال وواجهات الطرف الثالث",
          "CI/CD واختبار آلي وعمليات سحابية",
        ],
        cta: "اختر الفريق المخصّص",
        featured: true,
        badge: "الأكثر اختيارًا",
      },
      {
        name: "شريك مؤسسي",
        tagline: "للأنظمة المتعددة وأحمال العمل المنظّمة",
        monthly: "حسب الطلب",
        quarterly: "حسب الطلب",
        priceSuffix: "ثابت أو بعقد",
        features: [
          "فرق هندسية متعددة ومهندس حلول",
          "ترحيل بيانات HIPAA وSOC 2 والأنظمة القديمة",
          "اتفاقية خدمة إنتاجية 24/7 ودعم عند الطلب",
        ],
        cta: "اطلب عرض سعر",
      },
    ],
    comparison: {
      title: "قارن خيارات التعاقد",
      headers: ["المشمول", "إطلاق MVP", "فريق مخصّص", "مؤسسي"],
      rows: [
        {
          label: "تصميم تجربة المستخدم والنماذج",
          values: ["مشمول", "مشمول", "مشمول"],
        },
        {
          label: "ملكية الكود والملكية الفكرية 100%",
          values: ["مشمول", "مشمول", "مشمول"],
        },
        {
          label: "الجوال (iOS وAndroid)",
          values: ["اختياري", "مشمول", "مشمول"],
        },
        {
          label: "اتفاقية خدمة إنتاجية 24/7",
          values: ["—", "ساعات العمل", "99.98% على مدار الساعة"],
        },
      ],
    },
  },
};
