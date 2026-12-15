// كل المحتوى هنا — عدّل الأرقام والنصوص من ملف واحد بس.
import img1 from "./img/testimonialsImg/img1.jpeg";
import img2 from "./img/testimonialsImg/img2.jpeg";
import img3 from "./img/testimonialsImg/img3.jpeg";
import img4 from "./img/testimonialsImg/img4.jpeg";
import img5 from "./img/testimonialsImg/img5.jpeg";
import img6 from "./img/testimonialsImg/img6.jpeg";
// transformmation pic
import before1 from "./img/transformations/before1.jpeg"
import after1 from "./img/transformations/after1.jpeg"
import before2 from "./img/transformations/before2.jpeg"
import after2 from "./img/transformations/after2.jpeg"
import before3 from "./img/transformations/before3.jpeg"
import after3 from "./img/transformations/after3.jpeg"

export const trainer = {
  name: "كابتن عمر",
  tagline: "حوّل جسمك في 12 أسبوع",
  subtitle:
    "برامج تدريب وتغذية مخصصة ليك، أونلاين أو حضوري، بمتابعة أسبوعية لحد ما توصل لهدفك.",
  whatsapp: "201063707750", // رقمك بصيغة دولية بدون + أو أصفار
  instagram:
    "https://www.instagram.com/omar_coaching?fqnt=MTh3OWwxOWVoOW9heA==",
  stats: [
    { value: "4+", label: "سنين خبرة" },
    { value: "80+", label: "عميل حقق نتيجته" },
    { value: "12", label: "أسبوع برنامج التحويل" },
  ],
  about: {
    title: "أنا كابتن عمر",
    text: "مدرب شخصي معتمد بخبرة أكتر من 4 سنين في تخسيس الدهون وبناء العضل والتأهيل بعد الإصابات. الجسم الصح بيتبني بخطة واضحة ومتابعة حقيقية، مش بحميات قاسية ولا وعود فاضية.",
    certs: [
      "شهادة مدرب شخصي معتمد",
      "شهادة مدرب لياقه بدنيه معتمد",
      "أخصائي في الحركة، وإصابات الصالات الرياضية، والتمارين التصحيحية",
      "إسعافات أولية وCPR",
    ],
  },
};

// الأونلاين: كارت واحد بنفس المميزات، والعميل بيختار المدة (شهر / 3 شهور / 6 شهور).
// price: null بيظهر "اطلب السعر". حط الرقم (بالجنيه) لما تحدد السعر.
// popular: true بيعمل المدة دي هي المختارة تلقائياً وعليها "الأكثر طلباً".
const onlineFeatures = [
  "جدول تمرين مخصص حسب نقاط الضعف والأجهزة المتوفرة عندك",
  "جدول تغذية مخصص حسب تفضيلاتك",
  "متابعة على مدار التمارين",
  "مراجعة أداء التمارين وتصحيح الأخطاء وتحسين شدة التمرين",
  "متابعة يومية",
  "فيديو كول لمراجعة البروتوكول أو الاستشارات",
  "مكالمات هاتفية",
];

export const onlinePlan = {
  id: "online",
  name: " online",
  features: onlineFeatures,
  durations: [
    { id: "1m", label: "شهر", price: 800 },
    { id: "3m", label: "3 شهور", price: 2200, popular: true },
    { id: "6m", label: "6 شهور", price: 4000 },
  ],
};

// باقات تانية (غير الأونلاين)
export const plans = [
  {
    id: "inperson",
    name: "private",
    price: 3000,
    period: "شهرياً",
    features: [
      "اشتراك شهر في جيم",
      "18 جلسة تدريب شخصي",
      "مراجعة أداء التمارين وتصحيح الأخطاء وتحسين شدة التمرين",
      "برنامج وتغذية مخصصين",
      "قياسات جسم شهرية",
      "متابعة يومية",
    ],
  },
];

export const transformations = [
  { id: 2, name: "ياسين", result: " ياسين 16 سنة عندو ضمور في المركز الحركي في المخ و مع ذالك قدرنا نوصل من 40 كجم الى 55 كجم في 6 شهور", before: before2, after: after2},
  { id: 3, name: "يوسف", result: "يوسف قدرنا نخسر اكتر من 10 كجم في شهرين فقط", before: before3, after:after3 },
  { id: 1, name: "ياسين", result: " ياسين كان 90 كجم نزل الى 65 كجم مع زيادة الكتلة العضلية في 6 شهور التزام", before: before1, after: after1 },
];

// آراء العملاء: صور سكرين شوت للرسائل.
// حط الصور في public/testimonials/ وضيف سطر لكل صورة هنا.
// غطّي أرقام التليفونات والبيانات الشخصية قبل الرفع.
export const testimonials = [
  { id: 1, src: img1, alt: "رسالة من عميل" },
  { id: 2, src: img2, alt: "رسالة من عميل" },
  { id: 3, src: img3, alt: "رسالة من عميل" },
  { id: 4, src: img4, alt: "رسالة من عميل" },
  { id: 5, src: img5, alt: "رسالة من عميل" },
  { id: 6, src: img6, alt: "رسالة من عميل" },
];

// استبيان التقييم: الإجابات بتوصل على الإيميل عن طريق Formspree.
// 1) اعمل حساب مجاني على formspree.io واعمل Form جديد بإيميلك
// 2) انسخ الرابط (مثال: https://formspree.io/f/abcdwxyz) وحطه هنا
export const assessment = {
  formEndpoint: "https://formspree.io/f/meakoyzk", // ← حط رابط Formspree هنا
};

export const faqs = [
  {
    q: "أنا مبتدئ، ينفع أبدأ؟",
    a: "أكيد. كل برنامج بيتصمم حسب مستواك الحالي وبنبدأ بتقييم مبدئي.",
  },
  {
    q: "ينفع أتمرن في البيت من غير أجهزة؟",
    a: "أيوه، عندنا برامج للتمرين المنزلي بأدوات بسيطة أو من غير أدوات.",
  },
  {
    q: "هتابعني ازاي في الأونلاين؟",
    a: "متابعة يومية على الواتساب مع مراجعة التقدم وتعديل الخطة، وفيديو كول ومكالمات هاتفية لمراجعة البروتوكول والاستشارات.",
  },
  {
    q: "امتى هشوف النتيجة؟",
    a: "أغلب العملاء بيلاحظوا فرق في أول 8 إلى 12 أسابيع مع الالتزام بالخطة.",
  },
  {
    q: "الدفع بيتم ازاي؟",
    a: "تحويل بنكي، محفظة إلكترونية، أو إنستاباي، وهنتفق على الطريقة المناسبة ليك.",
  },
];
