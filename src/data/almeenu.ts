import type { Lang } from "./site";

export type AlmeenuMedia = {
  id: string;
  landscape: string;
  portrait: string;
  alt: string;
};

export type AlmeenuScreen = AlmeenuMedia & {
  tag: string;
  title: string;
  description: string;
};

type Step = {
  number: string;
  kicker: string;
  title: string;
  body: string;
  screen: AlmeenuMedia;
};

type Pillar = {
  id: string;
  icon: string;
  step: string;
  title: string;
  summary: string;
  points: { title: string; body: string }[];
};

type AlmeenuCopy = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    badges: string[];
    primaryCta: string;
    secondaryCta: string;
    setupEyebrow: string;
    setupTitle: string;
    setupBody: string;
    steps: Step[];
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
  customers: {
    eyebrow: string;
    title: string;
    body: string;
    mobile: AlmeenuScreen[];
    wide: AlmeenuScreen[];
  };
  operations: {
    eyebrow: string;
    title: string;
    body: string;
    managementTitle: string;
    managementBody: string;
    management: AlmeenuScreen[];
    rolesTitle: string;
    rolesBody: string;
    roles: AlmeenuScreen[];
  };
  impact: {
    eyebrow: string;
    title: string;
    body: string;
    items: { icon: string; title: string; body: string }[];
  };
  highlights: {
    eyebrow: string;
    title: string;
    body: string;
    items: { icon: string; title: string; body: string }[];
    tags: string[];
  };
  cta: { title: string; body: string; button: string };
  ui: {
    allProjects: string;
    mobileMockup: string;
  };
};

const base = (id: string) => `/images/almeenu/${id}`;
const media = (id: string, alt: string): AlmeenuMedia => ({
  id,
  landscape: base(id),
  portrait: base(`${id}-mobile`),
  alt,
});
const screen = (
  id: string,
  alt: string,
  tag: string,
  title: string,
  description: string,
): AlmeenuScreen => ({ ...media(id, alt), tag, title, description });

export const almeenu: Record<Lang, AlmeenuCopy> = {
  en: {
    hero: {
      eyebrow: "Hospitality & Restaurants · Product Engineering Case Study",
      title: "From Paper Menu to Shareable QR in Three Simple Steps",
      description:
        "Almeenu is a bilingual (Arabic/English) digital QR menu platform built for MENA restaurants and cafés—helping owners publish a branded menu, manage updates from Telegram, and let customers browse, build an order, and contact the venue instantly from any phone.",
      badges: [
        "QR Digital Menu",
        "Telegram Management",
        "WhatsApp Ordering",
        "Timed Offers & Countdown",
        "Role-Based Staff Access",
        "Works on Every Screen",
      ],
      primaryCta: "Request a Live Demo",
      secondaryCta: "Talk to Our Team",
      setupEyebrow: "Setup in Minutes",
      setupTitle: "From menu setup to shareable QR",
      setupBody: "Three guided steps replace paper reprints and app downloads.",
      steps: [
        {
          number: "01",
          kicker: "Step 01",
          title: "Prepare Your Menu",
          body: "Add categories and items through a clear admin form and preview the menu page structure as you build.",
          screen: media(
            "01-step-1-menu",
            "Step 1 admin form for building menu categories and items with a live menu preview",
          ),
        },
        {
          number: "02",
          kicker: "Step 02",
          title: "Customize Your Identity",
          body: "Apply the restaurant's brand with logo, cover image, colors, and font—supporting distinct identities (e.g., multiple branches or concepts).",
          screen: media(
            "02-step-2-identity",
            "Step 2 branding settings for restaurant logo, cover, colors, and font customization",
          ),
        },
        {
          number: "03",
          kicker: "Step 03",
          title: "Share Link & QR",
          body: "Generate a shareable link and QR code; customers scan and the menu opens instantly in the browser (no app install).",
          screen: media(
            "03-step-3-qr",
            "Step 3 share screen showing menu link and QR code that opens the menu in browser",
          ),
        },
      ],
    },
    facts: [
      { label: "Platforms", value: "Mobile-first web + Telegram" },
      { label: "Industry", value: "Restaurants, cafés & hospitality · MENA" },
      { label: "Languages", value: "Native Arabic RTL & English" },
      { label: "Setup", value: "3 steps to a live QR menu" },
    ],
    challenge: {
      eyebrow: "The challenge",
      title: "Four daily frictions we set out to remove",
      body: "Restaurants and cafés need to update menus quickly, present a professional brand, and make ordering easy—but common approaches create daily friction:",
      items: [
        {
          step: "01",
          title: "Slow, Costly Menu Changes",
          body: "Printed menus are expensive to reprint for every price change, seasonal item, or sold-out dish.",
        },
        {
          step: "02",
          title: "No Brand Identity in Generic Tools",
          body: "Many QR menu tools look generic and fail to reflect the restaurant's real identity (logo, colors, cover, typography).",
        },
        {
          step: "03",
          title: "Operations Split Across Too Many Channels",
          body: "Owners manage menus in one place, receive customer requests in another, and struggle to keep staff aligned.",
        },
        {
          step: "04",
          title: "Friction for Diners",
          body: "Customers want to search, see offers, calculate totals, and send an order or call a waiter without downloading an app.",
        },
      ],
    },
    pillarsIntro: {
      eyebrow: "Our solution",
      title: "Four product pillars",
      body: "Four layers take Almeenu from a paper menu to a live, branded ordering channel—without adding operational complexity.",
    },
    pillars: [
      {
        id: "setup",
        icon: "qr_code_2",
        step: "Pillar 01",
        title: "Publish a Branded Menu in 3 Steps",
        summary: "A guided setup flow that takes a restaurant from zero to a live, shareable menu:",
        points: [
          {
            title: "Step 1 — Prepare Your Menu",
            body: "Add categories and items through a clear admin form and preview the menu page structure as you build.",
          },
          {
            title: "Step 2 — Customize Your Identity",
            body: "Apply the restaurant's brand with logo, cover image, colors, and font—supporting distinct identities (e.g., multiple branches or concepts).",
          },
          {
            title: "Step 3 — Share Link & QR",
            body: "Generate a shareable link and QR code; customers scan and the menu opens instantly in the browser (no app install).",
          },
        ],
      },
      {
        id: "ordering",
        icon: "restaurant_menu",
        step: "Pillar 02",
        title: "A Better Ordering Experience for Diners",
        summary: "The customer-facing menu is designed for fast decisions and real-world restaurant use:",
        points: [
          {
            title: "My List (Smart Cart)",
            body: "Customers can add items, adjust quantities with a counter, see the running total, add a note, and Show to Waiter or send via WhatsApp.",
          },
          {
            title: "Instant Search",
            body: "Find dishes quickly by name without scrolling long menus.",
          },
          {
            title: "Timed Offers with Countdown",
            body: "Highlight promotions with a visible countdown to create urgency and reduce expired-offer confusion.",
          },
          {
            title: "Works on All Screens",
            body: "Responsive experience optimized for phones, tablets, and desktop browsers.",
          },
        ],
      },
      {
        id: "telegram",
        icon: "send",
        step: "Pillar 03",
        title: "Telegram-Powered Restaurant Management",
        summary: "Almeenu fits how MENA restaurant teams actually communicate:",
        points: [
          {
            title: "Manage from Telegram",
            body: "Update and manage menu operations directly through Telegram, with a preview before confirm step to prevent accidental publishes.",
          },
          {
            title: "Delivery via WhatsApp",
            body: "Customers can send orders/requests through WhatsApp, meeting them on the channel they already use.",
          },
          {
            title: "Printable QR Cards in Sizes",
            body: "Ready-to-print QR cards in multiple sizes for tables, counters, packaging, and storefronts.",
          },
          {
            title: "Your Restaurant Identity",
            body: "Brand-consistent menu presentation (logo, colors, cover, font) so the digital menu feels like the venue—not a generic template.",
          },
        ],
      },
      {
        id: "roles",
        icon: "admin_panel_settings",
        step: "Pillar 04",
        title: "Team Roles, Control & Trust",
        summary: "Built for real restaurant teams, not just a single owner account:",
        points: [
          {
            title: "Role-Based Telegram Access",
            body: "Separate roles for Owner, Manager, and Staff so each person gets the right level of control.",
          },
          {
            title: "Safe Publishing Flow",
            body: "Preview-before-confirm management reduces mistakes during busy service hours.",
          },
          {
            title: "Data Security",
            body: "Designed with secure handling of restaurant data and operational controls.",
          },
          {
            title: "Always Accessible",
            body: "Browser-based menu means diners never need to download an app, and updates are reflected without reprinting.",
          },
        ],
      },
    ],
    customers: {
      eyebrow: "Customer Experience",
      title: "A better ordering flow—from search to WhatsApp",
      body: "Diners browse, build a list, catch timed offers, and send their order without installing an app.",
      mobile: [
        screen(
          "06-svc-mylist",
          "My List cart with item counter, total, note field, and Show to Waiter / WhatsApp actions",
          "My List",
          "My List (Smart Cart)",
          "Customers can add items, adjust quantities with a counter, see the running total, add a note, and Show to Waiter or send via WhatsApp.",
        ),
        screen(
          "09-svc-search",
          "Instant menu search returning matching dishes as the customer types",
          "Instant Search",
          "Instant Search",
          "Find dishes quickly by name without scrolling long menus.",
        ),
        screen(
          "10-svc-delivery",
          "Delivery and order request flow sending customer selections via WhatsApp",
          "WhatsApp",
          "Delivery via WhatsApp",
          "Customers can send orders/requests through WhatsApp, meeting them on the channel they already use.",
        ),
      ],
      wide: [
        screen(
          "07-svc-offers",
          "Timed offers section showing promotional menu items with a countdown timer",
          "Offers",
          "Timed Offers with Countdown",
          "Highlight promotions with a visible countdown to create urgency and reduce expired-offer confusion.",
        ),
        screen(
          "12-svc-screens",
          "Responsive digital menu displayed across phone, tablet, and desktop screens",
          "Responsive",
          "Works on All Screens",
          "Responsive experience optimized for phones, tablets, and desktop browsers.",
        ),
      ],
    },
    operations: {
      eyebrow: "Restaurant Operations & Roles",
      title: "Telegram-powered management with clear staff roles",
      body: "Menu updates, branded identity, printable QR cards, and security—controlled through Telegram with preview-before-confirm and role-based access.",
      managementTitle: "Operations controlled from Telegram",
      managementBody: "Everything the restaurant needs to publish and protect a live menu.",
      management: [
        screen(
          "04-svc-telegram",
          "Telegram management flow with preview-before-confirm for menu updates",
          "Telegram",
          "Manage from Telegram",
          "Update and manage menu operations directly through Telegram, with a preview before confirm step to prevent accidental publishes.",
        ),
        screen(
          "05-svc-brand",
          "Restaurant identity showcase displaying branded digital menu across multiple identities",
          "Branding",
          "Your Restaurant Identity",
          "Brand-consistent menu presentation (logo, colors, cover, font) so the digital menu feels like the venue—not a generic template.",
        ),
        screen(
          "08-svc-qr-print",
          "Printable QR card templates in multiple sizes for tables and counters",
          "QR Print",
          "Printable QR Cards in Sizes",
          "Ready-to-print QR cards in multiple sizes for tables, counters, packaging, and storefronts.",
        ),
        screen(
          "11-svc-security",
          "Data security and account protection screen for restaurant management",
          "Security",
          "Data Security",
          "Designed with secure handling of restaurant data and operational controls.",
        ),
      ],
      rolesTitle: "Role-Based Telegram Access",
      rolesBody:
        "Separate roles for Owner, Manager, and Staff so each person gets the right level of control.",
      roles: [
        screen(
          "13-role-owner",
          "Telegram owner role permissions and controls for full restaurant management",
          "Owner",
          "Owner",
          "Full control over menu, offers, brand settings, and team permissions.",
        ),
        screen(
          "14-role-manager",
          "Telegram manager role permissions for day-to-day menu and operations management",
          "Manager",
          "Manager",
          "Day-to-day menu and operations management for shift coordination.",
        ),
        screen(
          "15-role-staff",
          "Telegram staff role with limited permissions for safe operational assistance",
          "Staff",
          "Staff",
          "Limited permissions for safe operational assistance during service.",
        ),
      ],
    },
    impact: {
      eyebrow: "Business impact",
      title: "Value delivered to the restaurant",
      body: "What restaurants gain when the menu, ordering, and team controls live in one lightweight platform.",
      items: [
        {
          icon: "bolt",
          title: "Faster updates",
          body: "Change prices, items, and offers in minutes instead of reprinting menus.",
        },
        {
          icon: "palette",
          title: "Stronger brand presence",
          body: "A menu that looks and feels like the restaurant's own identity.",
        },
        {
          icon: "touch_app",
          title: "Lower ordering friction",
          body: "Search, cart totals, notes, WhatsApp delivery, and \"show to waiter\" in one flow.",
        },
        {
          icon: "groups",
          title: "Operational clarity",
          body: "Telegram-based control with role separation for owners, managers, and staff.",
        },
      ],
    },
    highlights: {
      eyebrow: "Technical & product highlights",
      title: "Engineered for real restaurant workflows",
      body: "Five product decisions keep the menu instant for diners, branded for owners, and safe for staff.",
      items: [
        {
          icon: "qr_code_2",
          title: "Mobile-First QR Menu",
          body: "Instant browser access from QR scan—no app download required for diners.",
        },
        {
          icon: "language",
          title: "Bilingual MENA UX",
          body: "Arabic/English-ready experience with RTL-friendly layouts for regional restaurant audiences.",
        },
        {
          icon: "smart_toy",
          title: "Telegram Bot Workflow",
          body: "Management actions with preview-before-confirm for safer day-to-day operations.",
        },
        {
          icon: "palette",
          title: "Flexible Brand Theming",
          body: "Custom logo, cover, colors, and font with support for multiple brand identities.",
        },
        {
          icon: "devices",
          title: "Responsive by Design",
          body: "Consistent experience across phones, tablets, and large screens.",
        },
      ],
      tags: [
        "Mobile-first web",
        "QR ordering",
        "Telegram Bot",
        "WhatsApp orders",
        "RTL & LTR",
        "Role-based access",
      ],
    },
    cta: {
      title: "Want a branded digital menu your customers can open in seconds?",
      body: "We build bilingual, mobile-first restaurant products—from QR menus and ordering flows to Telegram/WhatsApp operations tools tailored to your business.",
      button: "Request a Live Demo",
    },
    ui: {
      allProjects: "All projects",
      mobileMockup: "Mobile mockup",
    },
  },
  ar: {
    hero: {
      eyebrow: "المطاعم والضيافة · دراسة حالة هندسية لمنتج رقمي",
      title: "من المنيو الورقي إلى QR جاهز للمشاركة في 3 خطوات",
      description:
        "المنيو (Almeenu) منصة منيو QR رقمية ثنائية اللغة (عربي / إنجليزي) مصممة للمطاعم والكافيهات في منطقة الشرق الأوسط—تمكّن المالك من نشر منيو بعلامته التجارية، وإدارة التحديثات عبر تيليجرام، ومنح العملاء تجربة تصفح وطلب سهلة من أي هاتف دون تحميل تطبيق.",
      badges: [
        "منيو QR رقمي",
        "إدارة عبر تيليجرام",
        "طلب عبر واتساب",
        "عروض مؤقتة بعدّاد تنازلي",
        "صلاحيات لفريق العمل",
        "يعمل على كل الشاشات",
      ],
      primaryCta: "اطلب عرضاً حياً",
      secondaryCta: "تواصل مع فريقنا",
      setupEyebrow: "جاهز خلال دقائق",
      setupTitle: "من إعداد المنيو إلى QR جاهز للمشاركة",
      setupBody: "ثلاث خطوات موجّهة تغني عن إعادة طباعة المنيو وتحميل التطبيقات.",
      steps: [
        {
          number: "01",
          kicker: "الخطوة 01",
          title: "جهّز المنيو",
          body: "إضافة الأقسام والأصناف من خلال نموذج إدارة بسيط مع معاينة مباشرة لبنية المنيو.",
          screen: media(
            "01-step-1-menu",
            "الخطوة 1: تجهيز أقسام وأصناف المنيو عبر نموذج إدارة مع معاينة مباشرة",
          ),
        },
        {
          number: "02",
          kicker: "الخطوة 02",
          title: "خصّص الهوية",
          body: "ضبط شعار المطعم، صورة الغلاف، الألوان، والخط بما يعكس العلامة التجارية (مع دعم أكثر من هوية).",
          screen: media(
            "02-step-2-identity",
            "الخطوة 2: تخصيص هوية المطعم من الشعار والغلاف والألوان والخط",
          ),
        },
        {
          number: "03",
          kicker: "الخطوة 03",
          title: "شارك الرابط ورمز QR",
          body: "إنشاء رابط ورمز QR جاهزين للمشاركة؛ يمسح العميل الرمز وتُفتح المنيو فوراً في المتصفح دون تطبيق.",
          screen: media(
            "03-step-3-qr",
            "الخطوة 3: مشاركة رابط المنيو ورمز QR لفتحه فوراً في المتصفح",
          ),
        },
      ],
    },
    facts: [
      { label: "المنصات", value: "ويب للجوال + تيليجرام" },
      { label: "القطاع", value: "المطاعم والكافيهات والضيافة · الشرق الأوسط" },
      { label: "اللغات", value: "عربي RTL وإنجليزي أصلي" },
      { label: "الإعداد", value: "3 خطوات حتى منيو QR مباشر" },
    ],
    challenge: {
      eyebrow: "التحدي",
      title: "أربعة احتكاكات يومية عملنا على إزالتها",
      body: "تحتاج المطاعم والكافيهات إلى تحديث المنيو بسرعة، وإظهار هوية علامتها التجارية، وتسهيل الطلب على العملاء—لكن الحلول التقليدية تخلق احتكاكاً يومياً:",
      items: [
        {
          step: "01",
          title: "تعديل المنيو بطيء ومكلف",
          body: "إعادة طباعة المنيو الورقي عند كل تغيير سعر أو صنف موسمي أو نفاد منتج.",
        },
        {
          step: "02",
          title: "غياب الهوية البصرية",
          body: "أدوات المنيو الرقمية الجاهزة غالباً ما تبدو عامة ولا تعكس هوية المطعم (الشعار، الألوان، الغلاف، الخط).",
        },
        {
          step: "03",
          title: "تشتيت التشغيل بين قنوات متعددة",
          body: "إدارة المنيو في مكان، واستقبال الطلبات في مكان آخر، وصعوبة تنسيق فريق العمل.",
        },
        {
          step: "04",
          title: "تجربة طلب غير سلسة للعميل",
          body: "يحتاج العميل إلى البحث، ومعرفة العروض، وحساب الإجمالي، وإرسال الطلب أو مناداة النادل بسهولة.",
        },
      ],
    },
    pillarsIntro: {
      eyebrow: "الحل الذي قدمناه",
      title: "أربع ركائز للمنتج",
      body: "أربع طبقات تنقل \"المنيو\" من قائمة ورقية إلى قناة طلب رقمية حيّة بعلامة المطعم التجارية—دون تعقيد تشغيلي.",
    },
    pillars: [
      {
        id: "setup",
        icon: "qr_code_2",
        step: "الركيزة الأولى",
        title: "منيو بعلامتك التجارية في 3 خطوات",
        summary: "تجربة إعداد واضحة تنقل المطعم من البداية إلى منيو منشور وجاهز للمشاركة:",
        points: [
          {
            title: "الخطوة 1 — جهّز المنيو",
            body: "إضافة الأقسام والأصناف من خلال نموذج إدارة بسيط مع معاينة مباشرة لبنية المنيو.",
          },
          {
            title: "الخطوة 2 — خصّص الهوية",
            body: "ضبط شعار المطعم، صورة الغلاف، الألوان، والخط بما يعكس العلامة التجارية (مع دعم أكثر من هوية).",
          },
          {
            title: "الخطوة 3 — شارك الرابط ورمز QR",
            body: "إنشاء رابط ورمز QR جاهزين للمشاركة؛ يمسح العميل الرمز وتُفتح المنيو فوراً في المتصفح دون تطبيق.",
          },
        ],
      },
      {
        id: "ordering",
        icon: "restaurant_menu",
        step: "الركيزة الثانية",
        title: "تجربة طلب أسهل للعميل",
        summary: "واجهة منيو تركز على سرعة القرار وواقعية الاستخدام داخل المطعم:",
        points: [
          {
            title: "قائمتي (سلة ذكية)",
            body: "يضيف العميل الأصناف، يعدّل الكمية، يرى الإجمالي مباشرة، ويكتب ملاحظة، ثم يختار إظهارها للنادل أو الإرسال عبر واتساب.",
          },
          {
            title: "بحث فوري",
            body: "الوصول للصنف المطلوب بسرعة دون التمرير الطويل.",
          },
          {
            title: "عروض مؤقتة بعدّاد تنازلي",
            body: "إبراز العروض بوقت واضح لخلق الحماس ومنع الالتباس حول انتهاء العرض.",
          },
          {
            title: "يعمل على كل الشاشات",
            body: "تجربة متجاوبة تعمل بسلاسة على الجوال والتابلت والكمبيوتر.",
          },
        ],
      },
      {
        id: "telegram",
        icon: "send",
        step: "الركيزة الثالثة",
        title: "إدارة المطعم عبر تيليجرام",
        summary: "\"المنيو\" مصمم ليناسب طريقة تواصل فرق المطاعم في المنطقة:",
        points: [
          {
            title: "إدارة من تيليجرام",
            body: "تحديث المنيو وإدارة العمليات مباشرة عبر تيليجرام مع معاينة قبل التأكيد لتجنب النشر الخاطئ.",
          },
          {
            title: "توصيل وطلبات عبر واتساب",
            body: "إرسال الطلب أو التواصل عبر واتساب بالقناة التي يستخدمها العملاء يومياً.",
          },
          {
            title: "بطاقات QR جاهزة للطباعة",
            body: "تصميمات QR قابلة للطباعة بمقاسات متعددة للطاولات، الكاونتر، التغليف، والواجهة.",
          },
          {
            title: "هوية مطعمك كما هي",
            body: "عرض المنيو بنفس شخصية العلامة التجارية (الألوان، الشعار، الغلاف، الخط) بدل القوالب العامة.",
          },
        ],
      },
      {
        id: "roles",
        icon: "admin_panel_settings",
        step: "الركيزة الرابعة",
        title: "صلاحيات الفريق والتحكم والأمان",
        summary: "مبني لفرق المطاعم الحقيقية وليس لحساب واحد فقط:",
        points: [
          {
            title: "صلاحيات تيليجرام حسب الدور",
            body: "أدوار منفصلة لـ المالك والمدير والموظف لضمان الصلاحية المناسبة لكل شخص.",
          },
          {
            title: "نشر آمن",
            body: "خطوة المعاينة قبل التأكيد تقلل الأخطاء أثناء ضغط العمل.",
          },
          {
            title: "أمان البيانات",
            body: "تصميم يراعي حماية بيانات المطعم وضبط عمليات الإدارة.",
          },
          {
            title: "وصول دائم بدون تطبيق",
            body: "المنيو يفتح من المتصفح مباشرة بعد مسح QR، والتحديثات تظهر فوراً دون إعادة طباعة.",
          },
        ],
      },
    ],
    customers: {
      eyebrow: "تجربة العميل",
      title: "تجربة طلب أسهل—من البحث حتى واتساب",
      body: "يتصفّح العميل المنيو، ويبني قائمته، ويستفيد من العروض المؤقتة، ويرسل طلبه دون تحميل تطبيق.",
      mobile: [
        screen(
          "06-svc-mylist",
          "قائمة \"قائمتي\" مع عداد الأصناف والإجمالي والملاحظة وخيارات الإرسال للنادل أو واتساب",
          "قائمتي",
          "قائمتي (سلة ذكية)",
          "يضيف العميل الأصناف، يعدّل الكمية، يرى الإجمالي مباشرة، ويكتب ملاحظة، ثم يختار إظهارها للنادل أو الإرسال عبر واتساب.",
        ),
        screen(
          "09-svc-search",
          "بحث فوري داخل المنيو يعرض الأصناف المطابقة أثناء الكتابة",
          "بحث فوري",
          "بحث فوري",
          "الوصول للصنف المطلوب بسرعة دون التمرير الطويل.",
        ),
        screen(
          "10-svc-delivery",
          "تدفق الطلب والتوصيل عبر إرسال تفاصيل الطلب من خلال واتساب",
          "واتساب",
          "توصيل وطلبات عبر واتساب",
          "إرسال الطلب أو التواصل عبر واتساب بالقناة التي يستخدمها العملاء يومياً.",
        ),
      ],
      wide: [
        screen(
          "07-svc-offers",
          "قسم العروض المؤقتة مع عدّاد تنازلي للأصناف والعروض",
          "العروض",
          "عروض مؤقتة بعدّاد تنازلي",
          "إبراز العروض بوقت واضح لخلق الحماس ومنع الالتباس حول انتهاء العرض.",
        ),
        screen(
          "12-svc-screens",
          "عرض المنيو الرقمية بشكل متجاوب على الجوال والتابلت والكمبيوتر",
          "التجاوب",
          "يعمل على كل الشاشات",
          "تجربة متجاوبة تعمل بسلاسة على الجوال والتابلت والكمبيوتر.",
        ),
      ],
    },
    operations: {
      eyebrow: "تشغيل المطعم والأدوار",
      title: "إدارة عبر تيليجرام بأدوار واضحة لفريق العمل",
      body: "تحديثات المنيو، والهوية البصرية، وبطاقات QR القابلة للطباعة، والأمان—بتحكم عبر تيليجرام مع معاينة قبل التأكيد وصلاحيات حسب الدور.",
      managementTitle: "عمليات يُدار معظمها من تيليجرام",
      managementBody: "كل ما يحتاجه المطعم لنشر منيو حيّ وحمايته.",
      management: [
        screen(
          "04-svc-telegram",
          "إدارة المنيو عبر تيليجرام مع معاينة قبل التأكيد لتحديثات آمنة",
          "تيليجرام",
          "إدارة من تيليجرام",
          "تحديث المنيو وإدارة العمليات مباشرة عبر تيليجرام مع معاينة قبل التأكيد لتجنب النشر الخاطئ.",
        ),
        screen(
          "05-svc-brand",
          "عرض هوية المطعم الرقمية مع دعم أكثر من هوية للمنيو",
          "الهوية",
          "هوية مطعمك كما هي",
          "عرض المنيو بنفس شخصية العلامة التجارية (الألوان، الشعار، الغلاف، الخط) بدل القوالب العامة.",
        ),
        screen(
          "08-svc-qr-print",
          "بطاقات QR جاهزة للطباعة بمقاسات متعددة للطاولات والكاونتر",
          "طباعة QR",
          "بطاقات QR جاهزة للطباعة",
          "تصميمات QR قابلة للطباعة بمقاسات متعددة للطاولات، الكاونتر، التغليف، والواجهة.",
        ),
        screen(
          "11-svc-security",
          "شاشة أمان البيانات وحماية حساب المطعم وإعدادات الإدارة",
          "الأمان",
          "أمان البيانات",
          "تصميم يراعي حماية بيانات المطعم وضبط عمليات الإدارة.",
        ),
      ],
      rolesTitle: "صلاحيات تيليجرام حسب الدور",
      rolesBody: "أدوار منفصلة للمالك والمدير والموظف لضمان الصلاحية المناسبة لكل شخص.",
      roles: [
        screen(
          "13-role-owner",
          "دور المالك في تيليجرام مع صلاحيات التحكم الكاملة بإدارة المطعم",
          "المالك",
          "المالك",
          "تحكم كامل بالمنيو والعروض وإعدادات الهوية وصلاحيات الفريق.",
        ),
        screen(
          "14-role-manager",
          "دور المدير في تيليجرام لإدارة المنيو والعمليات اليومية",
          "المدير",
          "المدير",
          "إدارة يومية للمنيو والعمليات وتنسيق الورديات.",
        ),
        screen(
          "15-role-staff",
          "دور الموظف في تيليجرام بصلاحيات محدودة للمساعدة التشغيلية بأمان",
          "الموظف",
          "الموظف",
          "صلاحيات محدودة للمساعدة التشغيلية الآمنة أثناء الخدمة.",
        ),
      ],
    },
    impact: {
      eyebrow: "الأثر والقيمة",
      title: "القيمة التي يحصل عليها المطعم",
      body: "ما تكسبه المطاعم عندما تجتمع المنيو والطلب وصلاحيات الفريق في منصة خفيفة واحدة.",
      items: [
        {
          icon: "bolt",
          title: "تحديث أسرع",
          body: "تغيير الأسعار والأصناف والعروض خلال دقائق بدل إعادة الطباعة.",
        },
        {
          icon: "palette",
          title: "هوية أقوى",
          body: "منيو رقمي يعكس شخصية المطعم الحقيقية.",
        },
        {
          icon: "touch_app",
          title: "طلب أسهل",
          body: "بحث، سلة، إجمالي، ملاحظات، واتساب، و\"إظهار للنادل\" في تجربة واحدة.",
        },
        {
          icon: "groups",
          title: "تشغيل أوضح",
          body: "إدارة عبر تيليجرام مع فصل صلاحيات المالك والمدير والموظف.",
        },
      ],
    },
    highlights: {
      eyebrow: "أبرز الملامح التقنية والمنتج",
      title: "مصمّم ليتوافق مع طريقة عمل المطاعم فعلياً",
      body: "خمسة قرارات للمنتج تجعل المنيو فورياً للعملاء، ومعبّراً عن هوية المالك، وآمناً لفريق العمل.",
      items: [
        {
          icon: "qr_code_2",
          title: "منيو QR يعمل مباشرة من المتصفح",
          body: "بدون تحميل تطبيق للعميل.",
        },
        {
          icon: "language",
          title: "تجربة ثنائية اللغة مناسبة للمنطقة",
          body: "دعم العربية/الإنجليزية مع تصميم ملائم لاتجاه RTL.",
        },
        {
          icon: "smart_toy",
          title: "إدارة عبر تيليجرام مع معاينة قبل التأكيد",
          body: "تقليل الأخطاء في التحديثات اليومية.",
        },
        {
          icon: "palette",
          title: "تخصيص كامل للهوية",
          body: "شعار، غلاف، ألوان، وخط مع دعم أكثر من هوية.",
        },
        {
          icon: "devices",
          title: "تصميم متجاوب",
          body: "يعمل بكفاءة على جميع أحجام الشاشات.",
        },
      ],
      tags: [
        "ويب للجوال",
        "طلب عبر QR",
        "بوت تيليجرام",
        "طلبات واتساب",
        "RTL وLTR",
        "صلاحيات حسب الدور",
      ],
    },
    cta: {
      title: "هل تريد منيو رقمية تحمل هوية مطعمك ويصل إليها العميل خلال ثوانٍ؟",
      body: "نطوّر منتجات مطاعم ثنائية اللغة ومناسبة للجوال—من منيو QR وتدفقات الطلب إلى أدوات تشغيل عبر تيليجرام وواتساب مصممة حسب احتياج عملك.",
      button: "اطلب عرضاً حياً",
    },
    ui: {
      allProjects: "كل المشاريع",
      mobileMockup: "واجهة الجوال",
    },
  },
};
