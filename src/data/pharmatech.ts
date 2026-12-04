import type { Lang } from "./site";

type StatusTone = "warn" | "ok" | "info";

type PharmatechCopy = {
  hero: { eyebrow: string; title: string; description: string; tag: string; stat: string; statLabel: string };
  overview: { eyebrow: string; title: string; body: string };
  metrics: { value: string; label: string }[];
  modules: { icon: string; title: string; body: string }[];
  workflow: { step: string; title: string; body: string }[];
  study: {
    eyebrow: string;
    title: string;
    body: string;
    phases: { step: string; label: string; title: string; body: string }[];
    results: { value: string; label: string }[];
  };
  screens: {
    eyebrow: string;
    title: string;
    description: string;
    inventory: {
      title: string;
      caption: string;
      alt: string;
      columns: { item: string; onHand: string; expiry: string; status: string };
      rows: { item: string; onHand: string; expiry: string; status: string; tone: StatusTone }[];
      chips: { value: string; label: string }[];
    };
    performance: {
      title: string;
      caption: string;
      alt: string;
      rows: { name: string; value: number }[];
      stats: { value: string; label: string }[];
    };
  };
  timeline: {
    eyebrow: string;
    title: string;
    body: string;
    milestones: { period: string; title: string; body: string }[];
  };
  stack: {
    eyebrow: string;
    title: string;
    body: string;
    groups: { label: string; items: string[] }[];
  };
  quote: { text: string; attribution: string };
  cta: { title: string; body: string; button: string };
  ui: { workspace: string; search: string; dashboard: string; today: string; prescriptions: string; pending: string; inventory: string; lowStock: string; queue: string; patient: string; medication: string; status: string; ready: string; review: string; view: string; locations: string; locationsNav: string; systemsOk: string; mockupAlt: string; workflowEyebrow: string; workflowTitle: string; allProjects: string };
};

export const pharmatech: Record<Lang, PharmatechCopy> = {
  en: {
    hero: {
      eyebrow: "Pharmacy operations platform",
      title: "A clearer way to run every pharmacy day.",
      description: "Pharmatech brings prescriptions, inventory, and store performance into one calm, connected workspace—so teams can spend less time chasing updates and more time caring for people.",
      tag: "Product design · SaaS · Healthcare",
      stat: "One workspace",
      statLabel: "from prescription to replenishment",
    },
    overview: { eyebrow: "The product", title: "Built around the rhythm of a pharmacy.", body: "A pharmacy shift moves quickly. Pharmatech gives pharmacists and operators a shared view of what needs attention now, what is ready to move, and what each location needs next." },
    metrics: [
      { value: "01", label: "Connected workspace" },
      { value: "03", label: "Core operating flows" },
      { value: "All locations", label: "One shared view" },
    ],
    modules: [
      { icon: "prescriptions", title: "Prescription queue", body: "See each prescription move from intake to pharmacist review and patient-ready pickup." },
      { icon: "inventory_2", title: "Inventory health", body: "Spot low stock, monitor expiring items, and make replenishment decisions with context." },
      { icon: "store", title: "Multi-location view", body: "Compare store activity and surface the work that needs support across the network." },
    ],
    workflow: [
      { step: "01", title: "Bring work into focus", body: "A live queue gathers new prescriptions, reviews, and pickup status in one place." },
      { step: "02", title: "Keep shelves ready", body: "Inventory signals help the team prioritize low-stock and soon-to-expire products." },
      { step: "03", title: "Coordinate every store", body: "A shared operations view helps managers spot changes and support each location." },
    ],
    study: {
      eyebrow: "The engagement",
      title: "A pharmacy platform designed around a real shift.",
      body: "We worked with pharmacists and store managers to replace disconnected tools with one workspace, then rolled it out store by store without pausing operations.",
      phases: [
        { step: "01", label: "Challenge", title: "Too many hand-offs.", body: "Prescriptions, stock counts, and store reports lived in separate tools. Every shift began with reconciling spreadsheets before the first patient arrived." },
        { step: "02", label: "Approach", title: "Designed on the floor.", body: "We shadowed teams through intake, review, and pickup, then prototyped the busiest screens with pharmacists before writing production code." },
        { step: "03", label: "Outcome", title: "One shared picture.", body: "Verification, replenishment, and store performance now sit in the same workspace, so a manager can see where a shift needs help before it falls behind." },
      ],
      results: [
        { value: "8 weeks", label: "Kickoff to first live shift" },
        { value: "6 stores", label: "Migrated over one weekend" },
        { value: "14.2s", label: "Average verification time" },
      ],
    },
    screens: {
      eyebrow: "Inside the workspace",
      title: "The screens that carry the day.",
      description: "Two views do most of the work: knowing what is on the shelf, and knowing how each store is running.",
      inventory: {
        title: "Inventory health",
        caption: "Replenishment · 4 stores",
        alt: "Pharmatech inventory health screen",
        columns: { item: "Item", onHand: "On hand", expiry: "Expiry", status: "Status" },
        rows: [
          { item: "Amoxicillin 500mg", onHand: "12", expiry: "08/2026", status: "Low stock", tone: "warn" },
          { item: "Metformin 850mg", onHand: "48", expiry: "11/2026", status: "Healthy", tone: "ok" },
          { item: "Salbutamol inhaler", onHand: "06", expiry: "09/2026", status: "Reorder", tone: "info" },
        ],
        chips: [
          { value: "06", label: "Low stock" },
          { value: "03", label: "Expiring soon" },
          { value: "12", label: "Reorders" },
        ],
      },
      performance: {
        title: "Store performance",
        caption: "This week",
        alt: "Pharmatech store performance screen",
        rows: [
          { name: "Oakridge Central", value: 92 },
          { name: "Maple West", value: 86 },
          { name: "Riverside", value: 78 },
          { name: "Northgate", value: 71 },
        ],
        stats: [
          { value: "14.2s", label: "Avg verify" },
          { value: "99.4%", label: "Clean claims" },
        ],
      },
    },
    timeline: {
      eyebrow: "How it came together",
      title: "Eight weeks, three steady moves.",
      body: "A short, staged rollout kept every store live while the platform changed underneath it.",
      milestones: [
        { period: "Weeks 1–2", title: "Discovery in the aisles", body: "Observation shifts and interviews mapped the real prescription, stock, and reporting loops across four stores." },
        { period: "Weeks 3–5", title: "Prototype under pressure", body: "Interactive screens were tested during peak hours, and the queue and inventory views were reshaped around what pharmacists actually reached for." },
        { period: "Weeks 6–8", title: "Pilot, then rollout", body: "Two pilot stores ran the platform in parallel for a week before six locations moved over a single weekend with no dropped orders." },
      ],
    },
    stack: {
      eyebrow: "Under the surface",
      title: "A stack built for uptime and change.",
      body: "Plain where it matters, modern where it helps: predictable services, typed interfaces, and integrations that keep pharmacy data moving.",
      groups: [
        { label: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
        { label: "Backend", items: ["Node.js", "PostgreSQL", "Redis"] },
        { label: "Integrations", items: ["NDC catalog", "PBM claims", "Barcode scanning"] },
        { label: "Delivery", items: ["Docker", "CI/CD", "Observability"] },
      ],
    },
    quote: { text: "The right information, at the right moment, helps a pharmacy team move with confidence.", attribution: "Pharmatech product principle" },
    cta: { title: "Building a product for a complex industry?", body: "We can help shape the workflow, interface, and software behind your next platform.", button: "Explore our services" },
    ui: { workspace: "Workspace", search: "Search prescriptions, patients…", dashboard: "Overview", today: "Today, 12 June", prescriptions: "Prescriptions today", pending: "Awaiting review", inventory: "Inventory alerts", lowStock: "Low stock", queue: "Prescription queue", patient: "Patient", medication: "Medication", status: "Status", ready: "Ready for pickup", review: "In review", view: "View queue", locations: "4 locations online", locationsNav: "Locations", systemsOk: "All systems operational", mockupAlt: "Pharmatech dashboard product mockup", workflowEyebrow: "The workflow", workflowTitle: "From intake to action.", allProjects: "All projects" },
  },
  ar: {
    hero: {
      eyebrow: "منصة تشغيل الصيدليات",
      title: "إدارة يوم الصيدلية برؤية أوضح.",
      description: "تجمع Pharmatech الوصفات والمخزون وأداء الفروع في مساحة عمل مترابطة وهادئة، ليقلّ انشغال الفرق بمتابعة التحديثات ويتفرغوا أكثر لرعاية الناس.",
      tag: "تصميم المنتج · SaaS · الرعاية الصحية",
      stat: "مساحة عمل واحدة",
      statLabel: "من الوصفة إلى إعادة التوريد",
    },
    overview: { eyebrow: "المنتج", title: "مصمّمة على إيقاع يوم الصيدلية.", body: "يسير العمل في الصيدلية بسرعة. تمنح Pharmatech الصيادلة والفرق التشغيلية رؤية مشتركة لما يحتاج إلى اهتمام الآن، وما أصبح جاهزًا، وما يحتاجه كل فرع لاحقًا." },
    metrics: [
      { value: "01", label: "مساحة عمل مترابطة" },
      { value: "03", label: "مسارات تشغيل أساسية" },
      { value: "كل الفروع", label: "رؤية مشتركة" },
    ],
    modules: [
      { icon: "prescriptions", title: "قائمة الوصفات", body: "تابع انتقال كل وصفة من الاستلام إلى مراجعة الصيدلي ثم جاهزيتها للاستلام." },
      { icon: "inventory_2", title: "حالة المخزون", body: "اكتشف الأصناف المنخفضة، وتابع المنتجات القريبة من انتهاء الصلاحية، وخطّط للتوريد." },
      { icon: "store", title: "رؤية متعددة الفروع", body: "قارن نشاط الفروع وحدد الأعمال التي تحتاج إلى دعم عبر شبكة الصيدليات." },
    ],
    workflow: [
      { step: "01", title: "ركّز على العمل", body: "تجمع قائمة مباشرة الوصفات الجديدة والمراجعات وحالة الاستلام في مكان واحد." },
      { step: "02", title: "حافظ على جاهزية الرفوف", body: "تساعد مؤشرات المخزون الفريق على ترتيب الأصناف المنخفضة والقريبة من انتهاء الصلاحية." },
      { step: "03", title: "نسّق العمل بين الفروع", body: "تساعد لوحة التشغيل المشتركة المديرين على ملاحظة التغييرات ومساندة كل فرع." },
    ],
    study: {
      eyebrow: "مسار التعاون",
      title: "منصة صيدليات مصمّمة حول يوم عمل حقيقي.",
      body: "عملنا مع الصيادلة ومديري الفروع لاستبدال الأدوات المتفرقة بمساحة عمل واحدة، ثم أطلقناها فرعًا بعد فرع دون إيقاف التشغيل.",
      phases: [
        { step: "01", label: "التحدي", title: "تسليمات كثيرة.", body: "كانت الوصفات وجرد المخزون وتقارير الفروع موزعة على أدوات منفصلة، فتبدأ كل وردية بمطابقة الجداول قبل وصول أول مريض." },
        { step: "02", label: "المقاربة", title: "تصميم من داخل الصيدلية.", body: "رافقنا الفرق خلال الاستلام والمراجعة والاستلام النهائي، ثم اختبرنا أكثر الشاشات انشغالًا مع الصيادلة قبل كتابة كود الإنتاج." },
        { step: "03", label: "النتيجة", title: "صورة مشتركة واحدة.", body: "أصبح التحقق وإعادة التوريد وأداء الفروع في مساحة عمل واحدة، فيرى المدير أين تحتاج الوردية إلى دعم قبل أن تتأخر." },
      ],
      results: [
        { value: "٨ أسابيع", label: "من الانطلاق إلى أول وردية مباشرة" },
        { value: "٦ فروع", label: "انتقلت خلال عطلة واحدة" },
        { value: "١٤.٢ ثانية", label: "متوسط وقت التحقق" },
      ],
    },
    screens: {
      eyebrow: "داخل مساحة العمل",
      title: "الشاشات التي تحمل يوم العمل.",
      description: "عرضان ينجزان معظم العمل: معرفة ما على الرف، ومعرفة كيف يسير كل فرع.",
      inventory: {
        title: "حالة المخزون",
        caption: "إعادة التوريد · ٤ فروع",
        alt: "شاشة حالة المخزون في Pharmatech",
        columns: { item: "الصنف", onHand: "المتوفر", expiry: "الصلاحية", status: "الحالة" },
        rows: [
          { item: "Amoxicillin 500mg", onHand: "١٢", expiry: "٠٨/٢٠٢٦", status: "مخزون منخفض", tone: "warn" },
          { item: "Metformin 850mg", onHand: "٤٨", expiry: "١١/٢٠٢٦", status: "سليم", tone: "ok" },
          { item: "Salbutamol inhaler", onHand: "٠٦", expiry: "٠٩/٢٠٢٦", status: "إعادة طلب", tone: "info" },
        ],
        chips: [
          { value: "٠٦", label: "مخزون منخفض" },
          { value: "٠٣", label: "قريب الانتهاء" },
          { value: "١٢", label: "إعادة طلب" },
        ],
      },
      performance: {
        title: "أداء الفروع",
        caption: "هذا الأسبوع",
        alt: "شاشة أداء الفروع في Pharmatech",
        rows: [
          { name: "أوكريدج المركزي", value: 92 },
          { name: "مابل الغربي", value: 86 },
          { name: "ريفرسايد", value: 78 },
          { name: "نورثغيت", value: 71 },
        ],
        stats: [
          { value: "١٤.٢ ثانية", label: "متوسط التحقق" },
          { value: "٩٩.٤٪", label: "مطالبات سليمة" },
        ],
      },
    },
    timeline: {
      eyebrow: "كيف اكتمل العمل",
      title: "ثمانية أسابيع، وثلاث خطوات ثابتة.",
      body: "أبقى الإطلاق المتدرّج كل فرع يعمل بينما تتغيّر المنصة تحته.",
      milestones: [
        { period: "الأسبوعان ١–٢", title: "الاستكشاف بين الرفوف", body: "رسمت ورديات الملاحظة والمقابلات حلقات الوصفات والمخزون والتقارير الفعلية عبر أربعة فروع." },
        { period: "الأسابيع ٣–٥", title: "نموذج تحت الضغط", body: "اختُبرت الشاشات التفاعلية في ساعات الذروة، وأُعيد تشكيل عرضي القائمة والمخزون وفق ما يصل إليه الصيادلة فعلًا." },
        { period: "الأسابيع ٦–٨", title: "تجربة ثم تعميم", body: "شغّل فرعان تجريبيان المنصة بالتوازي لأسبوع قبل انتقال ستة فروع خلال عطلة واحدة دون فقدان أي طلب." },
      ],
    },
    stack: {
      eyebrow: "تحت السطح",
      title: "بنية مصمّمة للاستمرارية والتغيير.",
      body: "بسيطة حيث يلزم، وحديثة حيث تنفع: خدمات متوقعة، وواجهات مُعرّفة الأنواع، وتكاملات تُبقي بيانات الصيدلية في حركة.",
      groups: [
        { label: "الواجهة الأمامية", items: ["React", "TypeScript", "Tailwind CSS"] },
        { label: "الخادم", items: ["Node.js", "PostgreSQL", "Redis"] },
        { label: "التكاملات", items: ["NDC catalog", "PBM claims", "Barcode scanning"] },
        { label: "التشغيل", items: ["Docker", "CI/CD", "Observability"] },
      ],
    },
    quote: { text: "المعلومة المناسبة في الوقت المناسب تساعد فريق الصيدلية على العمل بثقة.", attribution: "مبدأ تصميم منتج Pharmatech" },
    cta: { title: "هل تبني منتجًا لقطاع معقّد؟", body: "نساعدك على تشكيل سير العمل والواجهة والبرمجيات وراء منصتك القادمة.", button: "استكشف خدماتنا" },
    ui: { workspace: "مساحة العمل", search: "ابحث عن وصفة أو مريض…", dashboard: "نظرة عامة", today: "اليوم، ١٢ يونيو", prescriptions: "وصفات اليوم", pending: "بانتظار المراجعة", inventory: "تنبيهات المخزون", lowStock: "مخزون منخفض", queue: "قائمة الوصفات", patient: "المريض", medication: "الدواء", status: "الحالة", ready: "جاهز للاستلام", review: "قيد المراجعة", view: "عرض القائمة", locations: "٤ فروع متصلة", locationsNav: "الفروع", systemsOk: "كل الأنظمة تعمل", mockupAlt: "نموذج توضيحي للوحة Pharmatech", workflowEyebrow: "سير العمل", workflowTitle: "من الاستلام إلى القرار.", allProjects: "كل المشاريع" },
  },
};
