import type { Lang } from "./site";

type PharmatechCopy = {
  hero: { eyebrow: string; title: string; description: string; tag: string; stat: string; statLabel: string };
  overview: { eyebrow: string; title: string; body: string };
  metrics: { value: string; label: string }[];
  modules: { icon: string; title: string; body: string }[];
  workflow: { step: string; title: string; body: string }[];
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
    quote: { text: "المعلومة المناسبة في الوقت المناسب تساعد فريق الصيدلية على العمل بثقة.", attribution: "مبدأ تصميم منتج Pharmatech" },
    cta: { title: "هل تبني منتجًا لقطاع معقّد؟", body: "نساعدك على تشكيل سير العمل والواجهة والبرمجيات وراء منصتك القادمة.", button: "استكشف خدماتنا" },
    ui: { workspace: "مساحة العمل", search: "ابحث عن وصفة أو مريض…", dashboard: "نظرة عامة", today: "اليوم، ١٢ يونيو", prescriptions: "وصفات اليوم", pending: "بانتظار المراجعة", inventory: "تنبيهات المخزون", lowStock: "مخزون منخفض", queue: "قائمة الوصفات", patient: "المريض", medication: "الدواء", status: "الحالة", ready: "جاهز للاستلام", review: "قيد المراجعة", view: "عرض القائمة", locations: "٤ فروع متصلة", locationsNav: "الفروع", systemsOk: "كل الأنظمة تعمل", mockupAlt: "نموذج توضيحي للوحة Pharmatech", workflowEyebrow: "سير العمل", workflowTitle: "من الاستلام إلى القرار.", allProjects: "كل المشاريع" },
  },
};
