export const CATEGORIES = {
  en: [
    "All Treatments",
    "General & Preventive",
    "Cosmetic",
    "Restorative & Implants",
    "Orthodontics",
  ],
  ar: [
    "جميع العلاجات",
    "العامة والوقائية",
    "التجميلية",
    "الترميم والزراعة",
    "التقويم",
  ],
};

export const TREATMENTS = [
  {
    id: "general-dentistry",
    categoryKey: "general",
    category: {
      en: "General & Preventive",
      ar: "العامة والوقائية",
    },
    title: {
      en: "General Dentistry",
      ar: "طب الأسنان العام",
    },
    badge: {
      en: "Core Wellness",
      ar: "العافية الأساسية",
    },
    description: {
      en: "Routine exams, gentle ultrasonic cleanings, digital decay screening, and gum health preservation delivered with meticulous clinical care.",
      ar: "فحوصات دورية، وتنظيف لطيف بالموجات فوق الصوتية، وكشف رقمي عن التسوس، والحفاظ على صحة اللثة برعاية سريرية دقيقة.",
    },
    image: "/images/treatment-general.jpg",
  },
  {
    id: "cosmetic-dentistry",
    categoryKey: "cosmetic",
    category: {
      en: "Cosmetic",
      ar: "التجميلية",
    },
    title: {
      en: "Cosmetic Dentistry",
      ar: "طب الأسنان التجميلي",
    },
    badge: {
      en: "Aesthetic Studio",
      ar: "الاستوديو الجمالي",
    },
    description: {
      en: "Custom porcelain veneers, aesthetic composite bonding, and smile contouring designed for balanced radiance and biological integrity.",
      ar: "قشور خزفية مخصصة (فينير)، وترميم تجميلي بالكومبوزيت، وإعادة تشكيل الابتسامة لتألق متوازن وسلامة بيولوجية.",
    },
    image: "/images/treatment-cosmetic.jpg",
  },
  {
    id: "teeth-whitening",
    categoryKey: "cosmetic",
    category: {
      en: "Cosmetic",
      ar: "التجميلية",
    },
    title: {
      en: "Teeth Whitening",
      ar: "تبييض الأسنان",
    },
    badge: {
      en: "Low Sensitivity",
      ar: "حساسية منخفضة",
    },
    description: {
      en: "Safe, in-office accelerated laser whitening and tailored take-home treatment kits for sensitive teeth with immediate luminous clarity.",
      ar: "تبييض بالليزر سريع وآمن داخل العيادة ومجموعات منزلية مخصصة للأسنان الحساسة لإشراقة ونقاء فوريين.",
    },
    image: "/images/treatment-whitening.jpg",
  },
  {
    id: "dental-implants",
    categoryKey: "restorative",
    category: {
      en: "Restorative & Implants",
      ar: "الترميم والزراعة",
    },
    title: {
      en: "Dental Implants",
      ar: "زراعة الأسنان",
    },
    badge: {
      en: "Restoration",
      ar: "ترميم الأسنان",
    },
    description: {
      en: "Precision-guided, biocompatible titanium implants and porcelain crowns that restore lasting natural chewing function and seamless facial aesthetics.",
      ar: "غرسات تيتانيوم متوافقة حيوياً وموجهة بدقة وتيجان بورسلين تعيد وظيفة المضغ الطبيعية وتناسق الوجه الدائم.",
    },
    image: "/images/treatment-implants.jpg",
  },
  {
    id: "orthodontics",
    categoryKey: "orthodontics",
    category: {
      en: "Orthodontics",
      ar: "التقويم",
    },
    title: {
      en: "Orthodontics",
      ar: "تقويم الأسنان",
    },
    badge: {
      en: "Clear Aligners",
      ar: "التقويم الشفاف",
    },
    description: {
      en: "Discreet clear aligner systems (Invisalign) and modern alignment therapies designed seamlessly around your professional and personal daily lifestyle.",
      ar: "أنظمة تقويم شفافة وسلسة (إنفزلاين) وعلاجات اصطفاف حديثة مصممة لتلائم نمط حياتك اليومي والمهني دون إزعاج.",
    },
    image: "/images/treatment-orthodontics.jpg",
  },
  {
    id: "preventive-care",
    categoryKey: "general",
    category: {
      en: "General & Preventive",
      ar: "العامة والوقائية",
    },
    title: {
      en: "Preventive Care",
      ar: "الرعاية الوقائية",
    },
    badge: {
      en: "Longevity Care",
      ar: "الرعاية المستدامة",
    },
    description: {
      en: "Protective fluorides, remineralizing therapy, personalized hygiene plans, and early periodontal defense to safeguard your oral microbiome for life.",
      ar: "فلورايد وقائي، وعلاج إعادة التمعدن، وخطط نظافة شخصية، ووقاية مبكرة للثة لحماية توازن ميكروبيوم الفم مدى الحياة.",
    },
    image: "/images/treatment-preventive.jpg",
  },
];
