export interface QuickSpecItem {
  id: string;
  label: string;
  value: string | null;
  icon: 'battery' | 'zap' | 'route' | 'gauge';
}

export interface TechnicalSpecRow {
  id: string;
  label: string;
  value: string | null;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string | null;
}

export const PRODUCT_CONFIG = {
  brand: 'WINNER SKY',
  model: 'E10',
  fullName: 'WINNER SKY E10',
  categoryLabel: 'السكوتر الكهربائي',

  // السعر الرسمي بالعملة المصرية — لا يتم إضافة سعر قديم أو خصم إلا عند ضبطه صراحة
  price: 24000,
  formattedPrice: '24,000',
  currency: 'جنيه',
  originalPrice: null as number | null,
  formattedOriginalPrice: null as string | null,

  hero: {
    headline: 'قوة في الأداء. حرية في الحركة.',
    subheadline: 'اكتشف تجربة تنقل مختلفة مع Winner Sky E10.',
    ctaLabel: 'اطلب الآن عبر واتساب',
  },

  whatsapp: {
    phoneInternational: '201007627721',
    displayPhone: '01007627721',
    defaultMessage:
      'مرحباً، أرغب في طلب السكوتر الكهربائي WINNER SKY E10 بسعر 24,000 جنيه والاستفسار عن التفاصيل.',
  },

  images: {
    hero: '/assets/scooter/hero-scooter.png',
    headlights: '/assets/scooter/headlights.png',
    suspension: '/assets/scooter/suspension.png',
    rearWheel: '/assets/scooter/rear-wheel.png',
    deck: '/assets/scooter/deck.png',
    handlebar: '/assets/scooter/handlebar.png',
    rider: '/assets/scooter/rider-sunset.png',
  },

  // المواصفات السريعة (4 بطاقات قابلة للتعديل — يتم إخفاء أي قيمة غير مؤكدة تلقائياً)
  quickSpecs: [
    {
      id: 'battery',
      label: 'البطارية',
      value: '48V - 13Ah',
      icon: 'battery',
    },
    {
      id: 'motor',
      label: 'قوة المحرك',
      value: '1200 وات',
      icon: 'zap',
    },
    {
      id: 'range',
      label: 'مدى القيادة',
      value: '40 - 50 كم',
      icon: 'route',
    },
    {
      id: 'speed',
      label: 'السرعة القصوى',
      value: 'حتى 60 كم/س',
      icon: 'gauge',
    },
  ] as QuickSpecItem[],

  // المميزات التحريرية المبنية على الصور الحقيقية للمنتج
  features: [
    {
      id: 'lighting',
      number: '01',
      title: 'منظومة إضاءة أمامية مزدوجة',
      subtitle: 'رؤية واضحة على الطريق',
      description:
        'مصباحان أماميان دائريان بإطار برتقالي مميز يتوسطهما كشاف علوي مركزي لإنارة المسار بوضوح أثناء التنقل المسائي والنهاري.',
      image: '/assets/scooter/headlights.png',
      imageAlt: 'الإضاءة الأمامية المزدوجة لسكوتر Winner Sky E10',
    },
    {
      id: 'suspension',
      number: '02',
      title: 'نظام تعليق أمامي بنوابض مزدوجة',
      subtitle: 'تصميم يمتص الصدمات',
      description:
        'مساعدان أماميان بنوابض حمراء سميكة مع دعم خلفي لتقليل اهتزازات الطريق وتعزيز التوازن على الأسطح غير المستوية.',
      image: '/assets/scooter/suspension.png',
      imageAlt: 'نظام التعليق الأمامي الأحمر لسكوتر Winner Sky E10',
    },
    {
      id: 'tires',
      number: '03',
      title: 'إطارات عريضة بنقشة بارزة',
      subtitle: 'ثبات وتماسك عملي',
      description:
        'إطارات عريضة مدعومة بإطار داخلي أحمر ونقشة عميقة مصممة للتعامل مع طرق الأسفلت والممرات الحضرية اليومية.',
      image: '/assets/scooter/rear-wheel.png',
      imageAlt: 'الإطار الخلفي العريض والمحور لسكوتر Winner Sky E10',
    },
    {
      id: 'dashboard',
      number: '04',
      title: 'مقود عملي ووحدة تحكم واضحة',
      subtitle: 'تحكم مباشر ومريح',
      description:
        'مقود متوازن بمقابض مريحة ومقابض فرامل مدمجة مع شاشة عرض دائرية لمتابعة بيانات القيادة بسهولة.',
      image: '/assets/scooter/handlebar.png',
      imageAlt: 'مقود ولوحة تحكم سكوتر Winner Sky E10',
    },
    {
      id: 'deck',
      number: '05',
      title: 'منصة وقوف عريضة مانعة للانزلاق',
      subtitle: 'حضور بصري أسود وأحمر',
      description:
        'سطح وقوف رحب بخطوط حمراء وتضليعات جانبية لثبات القدمين مع مسند جانبي عملي لركن السكوتر بثبات.',
      image: '/assets/scooter/deck.png',
      imageAlt: 'سطح الوقوف الأسود والأحمر لسكوتر Winner Sky E10',
    },
  ] as FeatureItem[],

  // جدول المواصفات الفنية الكامل (قابل للتعديل — أي قيمة null تُخفى تلقائياً)
  technicalSpecs: [
    { id: 'model', label: 'الموديل', value: 'Winner Sky E10' },
    { id: 'motor', label: 'قوة المحرك', value: '1200 وات' },
    { id: 'battery', label: 'البطارية', value: '48V - 13Ah' },
    { id: 'top-speed', label: 'السرعة القصوى', value: 'حتى 60 كم/س' },
    { id: 'range', label: 'مدى التشغيل', value: '40 - 50 كم' },
    { id: 'charge-time', label: 'زمن الشحن', value: '6 - 8 ساعات' },
    { id: 'max-load', label: 'الحمولة القصوى', value: 'حتى 120 كجم' },
    { id: 'colors', label: 'الألوان', value: 'أسود × أحمر' },
    { id: 'lighting', label: 'الإضاءة الأمامية', value: 'مصابيح أمامية مزدوجة + كشاف مركزي' },
    { id: 'suspension', label: 'نظام التعليق', value: 'تعليق أمامي مزدوج + خلفي' },
    // حقول إضافية مخفية افتراضياً لحين توفر بيانات مؤكدة لها
    { id: 'weight', label: 'الوزن الصافي', value: null },
    { id: 'brakes', label: 'نوع الفرامل', value: null },
    { id: 'tire-size', label: 'مقاس الإطارات', value: null },
    { id: 'fold-size', label: 'الأبعاد عند الطي', value: null },
  ] as TechnicalSpecRow[],

  gallery: [
    {
      id: 'g-hero',
      title: 'النظرة الكاملة',
      caption: 'التصميم الرياضي المتكامل باللونين الأسود والأحمر مع المسند الجانبي.',
      image: '/assets/scooter/hero-scooter.png',
      imageAlt: 'الشكل الكامل لسكوتر Winner Sky E10',
      aspect: 'tall',
    },
    {
      id: 'g-headlights',
      title: 'المصابيح الأمامية',
      caption: 'مصباحان مزدوجان مع كشاف علوي مركزي لوضوح المسار.',
      image: '/assets/scooter/headlights.png',
      imageAlt: 'تفاصيل المصابيح الأمامية لسكوتر Winner Sky E10',
      aspect: 'wide',
    },
    {
      id: 'g-suspension',
      title: 'التعليق الأمامي',
      caption: 'نوابض أمامية مزدوجة بلون أحمر بارز فوق الإطار الأمامي.',
      image: '/assets/scooter/suspension.png',
      imageAlt: 'النوابض الأمامية الحمراء لسكوتر Winner Sky E10',
      aspect: 'square',
    },
    {
      id: 'g-wheel',
      title: 'العجلة الخلفية والمحور',
      caption: 'إطار عريض بنقشة عميقة مع حلقة حمراء وواقي طين خلفي.',
      image: '/assets/scooter/rear-wheel.png',
      imageAlt: 'العجلة الخلفية لسكوتر Winner Sky E10',
      aspect: 'square',
    },
    {
      id: 'g-deck',
      title: 'منصة الوقوف',
      caption: 'سطح وقوف واسع بخطوط حمراء وتصميم مضلع لمزيد من الثبات.',
      image: '/assets/scooter/deck.png',
      imageAlt: 'منصة الوقوف لسكوتر Winner Sky E10',
      aspect: 'square',
    },
    {
      id: 'g-handlebar',
      title: 'المقود ولوحة القيادة',
      caption: 'توزيع عملي لعناصر التحكم والمكابح والشاشة الدائرية.',
      image: '/assets/scooter/handlebar.png',
      imageAlt: 'المقود والشاشة لسكوتر Winner Sky E10',
      aspect: 'wide',
    },
    {
      id: 'g-rider',
      title: 'التنقل اليومي',
      caption: 'حجم عملي متوازن يلائم التنقل اليومي داخل المدينة.',
      image: '/assets/scooter/rider-sunset.png',
      imageAlt: 'قيادة سكوتر Winner Sky E10 داخل المدينة',
      aspect: 'wide',
    },
  ] as GalleryItem[],

  whyChoose: [
    {
      id: 'practical-commute',
      number: '01',
      title: 'حل عملي للتنقل اليومي',
      description:
        'مصمم ليمنحك بديلاً مرناً للتنقل داخل المدينة بعيداً عن الازدحام اليومي، بتشغيل كهربائي هادئ ومباشر.',
    },
    {
      id: 'balanced-stance',
      number: '02',
      title: 'ثبات واضح على الطريق',
      description:
        'الجمع بين الإطارات العريضة ونظام التعليق الأمامي ومنصة الوقوف الواسعة يمنحك وضعية قيادة متوازنة.',
    },
    {
      id: 'visibility',
      number: '03',
      title: 'إضاءة أمامية بارزة',
      description:
        'منظومة الكشافات الأمامية المزدوجة تجعلك مرئياً بوضوح وتساعدك على قراءة الطريق أمامك في مختلف الأوقات.',
    },
    {
      id: 'transparent-pricing',
      number: '04',
      title: 'سعر واضح وطلب مباشر',
      description:
        'سعر واضح ومحدد 24,000 جنيه مع تواصل مباشر عبر واتساب للإجابة عن كافة استفساراتك قبل إتمام الطلب.',
    },
  ] as WhyChooseItem[],

  // الأسئلة الشائعة — إجابات قابلة للتعديل دون أي سياسات مختلقة
  faqs: [
    {
      id: 'specs',
      question: 'ما مواصفات Winner Sky E10؟',
      answer:
        'الموديل المعروض هو Winner Sky E10 بمحرك 1200 وات وبطارية 48V - 13Ah، مع مدى تشغيل 40 - 50 كم وسرعة قصوى حتى 60 كم/س وفق المواصفات المسجلة في هذه الصفحة. يمكنك مراجعة جدول المواصفات الفنية الكامل أعلاه أو طلب أي تفاصيل إضافية عبر واتساب.',
    },
    {
      id: 'how-to-order',
      question: 'ما طريقة الطلب؟',
      answer:
        'اضغط على زر "اطلب الآن عبر واتساب" في أي قسم بالصفحة ليتم تحويلك مباشرة إلى محادثة واتساب على الرقم 01007627721 مع رسالة جاهزة تتضمن اسم السكوتر والسعر (24,000 جنيه) لتأكيد التوفر وترتيب الاستلام.',
    },
    {
      id: 'payment',
      question: 'ما طرق الدفع المتاحة؟',
      answer:
        'تُحدَّد وسائل الدفع المتاحة (نقداً أو عبر التحويل) عند تأكيد الطلب عبر واتساب على الرقم 01007627721 حسب طريقة الاستلام المتفق عليها.',
    },
    {
      id: 'warranty',
      question: 'هل يوجد ضمان؟',
      answer:
        'يُرجى الاستفسار مباشرة عبر واتساب على الرقم 01007627721 لمعرفة تفاصيل الضمان أو الصيانة المتوفرة وقت الشراء قبل إتمام الطلب.',
    },
    {
      id: 'shipping',
      question: 'هل يوجد شحن للمحافظات؟',
      answer:
        'يمكنك التأكد من تغطية الشحن لمحافظتك وتكلفة وموعد التوصيل عبر التواصل المباشر على واتساب 01007627721 وتحديد عنوانك.',
    },
  ] as FaqItem[],

  contact: {
    whatsappDisplay: '01007627721',
    location: 'جمهورية مصر العربية',
    hours: 'التواصل والطلبات يومياً عبر واتساب',
    socials: [
      { id: 'facebook', label: 'فيسبوك', url: null },
      { id: 'instagram', label: 'إنستغرام', url: null },
    ] as SocialLinkItem[],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage ?? PRODUCT_CONFIG.whatsapp.defaultMessage;
  return `https://wa.me/${PRODUCT_CONFIG.whatsapp.phoneInternational}?text=${encodeURIComponent(msg)}`;
}
