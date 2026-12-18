import { Locale } from '@/stores/localeStore';

export const COPY: Record<
  Locale,
  {
    dir: 'ltr' | 'rtl';
    brand: string;
    available: string;
    name: string;
    role: string;
    heroTagline: string;
    exploreWork: string;
    startProject: string;
    quickJump: string;
    readerView: string;
    osMode: string;
    preferScroll: string;
    cairo: string;
    searchPlaceholder: string;
    nav: {
      work: string;
      services: string;
      story: string;
      skills: string;
      resume: string;
      contact: string;
      whatsapp: string;
    };
    projects: {
      heading: string;
      sub: string;
      all: string;
      mobile: string;
      systems: string;
      ecommerce: string;
      saas: string;
      landing: string;
      medical: string;
      demo: string;
      screenshot: string;
      overview: string;
      architecture: string;
      challenge: string;
      roleLabel: string;
      stackLabel: string;
      liveSite: string;
      code: string;
    };
    services: {
      badge: string;
      heading: string;
      sub: string;
      bookCall: string;
      proofLabel: string;
      customTitle: string;
      customSub: string;
      sendMsg: string;
      whatsappDm: string;
      items: {
        title: string;
        tag: string;
        badge: string;
        desc: string;
        proof: string;
        timeline: string;
        deliverables: string[];
      }[];
    };
    about: {
      heading: string;
      sub: string;
      location: string;
      specialty: string;
      whatsappCta: string;
      trackHeading: string;
      foundationHeading: string;
      rulesHeading: string;
      exploreServices: string;
      highlights: { title: string; desc: string }[];
      foundations: { title: string; desc: string }[];
      invariants: { num: string; title: string; desc: string }[];
    };
    contact: {
      to: string;
      preferWa: string;
      from: string;
      name: string;
      subject: string;
      placeholderMsg: string;
      send: string;
      sent: string;
    };
    shipGraph: {
      title: string;
      hint: string;
    };
    featuredLabel: string;
    openDemo: string;
  }
> = {
  en: {
    dir: 'ltr',
    brand: 'AmmarOS',
    available: 'Available for Q4 Builds',
    name: 'Ammar Alaa',
    role: 'Product Engineer & Software Architect',
    heroTagline: 'Shipping fast storefronts, mobile SaaS, AI search & 3D web systems.',
    exploreWork: 'Selected Work',
    startProject: 'Start a Project',
    quickJump: '⌘K Quick Jump',
    readerView: 'Reader View',
    osMode: 'OS Mode',
    preferScroll: 'Scroll View →',
    cairo: 'Cairo',
    searchPlaceholder: 'Search projects, stack, or actions…',
    nav: {
      work: 'Selected Work',
      services: 'Services',
      story: 'Story & Proof',
      skills: 'Terminal',
      resume: 'Resume.pdf',
      contact: 'Message',
      whatsapp: 'WhatsApp',
    },
    projects: {
      heading: 'Selected Work',
      sub: 'Click any card to open its case study & interactive demo.',
      all: 'All',
      mobile: 'Mobile',
      systems: 'Systems & AI',
      ecommerce: 'E-Commerce',
      saas: 'SaaS',
      landing: 'Landing',
      medical: '3D Medical',
      demo: 'Interactive Demo',
      screenshot: 'Screens',
      overview: 'Outcome',
      architecture: 'Architecture',
      challenge: 'Key Challenge',
      roleLabel: 'Role',
      stackLabel: 'Stack',
      liveSite: 'Live Site',
      code: 'Code',
    },
    services: {
      badge: 'Freelance & Contract',
      heading: 'Services & Deliverables',
      sub: 'Fast execution, clean code, zero bloat.',
      bookCall: 'Book a Call',
      proofLabel: 'Proof:',
      customTitle: 'Custom scope?',
      customSub: 'Scope & timeline aligned in under 24h.',
      sendMsg: 'Send Message',
      whatsappDm: 'WhatsApp DM',
      items: [
        {
          title: 'E-Commerce Storefronts',
          tag: 'Shopify · Next.js · RTL/LTR',
          badge: 'Fastest ROI',
          desc: 'Sub-2s bilingual stores built to convert.',
          proof: 'Activo Store (5k+ shoppers/mo)',
          timeline: '1–2 wks',
          deliverables: ['Custom Shopify / Next.js UI', '1-Click WhatsApp checkout', 'Paymob / Stripe setup'],
        },
        {
          title: 'Mobile Apps (iOS & Android)',
          tag: 'React Native · Kotlin · Supabase',
          badge: 'Store Ready',
          desc: 'Offline-first native apps with zero friction.',
          proof: 'Darb v2.0.1 & 3fn Android',
          timeline: '3–4 wks',
          deliverables: ['Expo / Native builds', 'Offline sync & push alerts', 'Supabase RLS backend'],
        },
        {
          title: 'B2B Landing Pages',
          tag: 'Next.js · Tailwind · SEO',
          badge: 'Lead Gen',
          desc: 'High-trust conversion pages for B2B teams.',
          proof: 'FlexCode (Odoo Silver DE)',
          timeline: '5–7 days',
          deliverables: ['Conversion copy & UI', 'Interactive pricing/matrices', 'Calendly booking flow'],
        },
        {
          title: 'SaaS & 3D Web Systems',
          tag: 'React · PostgreSQL · WebGL',
          badge: 'Deep Tech',
          desc: 'Modular dashboards, hybrid search & 3D viewers.',
          proof: 'Whispyr AI · PolyVector · 3DDX',
          timeline: '1–2 wks',
          deliverables: ['Custom KPI widgets', 'PostgreSQL hybrid search', 'WebGL / VTK.js viewports'],
        },
      ],
    },
    about: {
      heading: 'Ammar Alaa',
      sub: 'Product Engineer & Software Architect',
      location: 'Cairo, Egypt (GMT+2)',
      specialty: 'Mobile · Web · AI Systems · 3D',
      whatsappCta: 'WhatsApp DM',
      trackHeading: 'Shipped Highlights',
      foundationHeading: 'Engineering Foundation',
      rulesHeading: 'Working Standards',
      exploreServices: 'View Services',
      highlights: [
        { title: 'Darb (دَرْب) v2.0.1', desc: 'Full-stack fitness coach SaaS with offline sync & WhatsApp billing.' },
        { title: 'PolyVector (3.2× ES)', desc: 'In-engine PostgreSQL HNSW + BM25 search with local ONNX embeddings.' },
        { title: '3fn Android (39/39 tests)', desc: '0-Accessibility focus blocker with monotonic anti-tamper clock.' },
        { title: 'Activo Store (5k+/mo)', desc: 'Bilingual EN/AR Shopify storefront with fast mobile checkout.' },
      ],
      foundations: [
        { title: '3D Medical Web (3D Diagnotix)', desc: 'CBCT MPR 3D viewports using VTK.js, Cornerstone3D, Spring Boot & AWS S3.' },
        { title: 'Algorithms (A2SV · Codeforces)', desc: 'A2SV-trained problem solver focused on clean, high-performance systems.' },
      ],
      invariants: [
        { num: '01.', title: 'Zero Bloat', desc: 'Clean TypeScript & sub-2s loads.' },
        { num: '02.', title: 'Daily Visibility', desc: 'Live preview links every milestone.' },
        { num: '03.', title: 'ROI First', desc: 'Every line serves users or revenue.' },
      ],
    },
    contact: {
      to: 'To',
      preferWa: 'WhatsApp?',
      from: 'From',
      name: 'Name',
      subject: 'Subject',
      placeholderMsg: 'What are we building? (min 10 chars)',
      send: 'Send',
      sent: 'Delivered — I will reply shortly.',
    },
    shipGraph: {
      title: 'Live Ship Graph',
      hint: 'Click to inspect',
    },
    featuredLabel: 'FEATURED',
    openDemo: 'Open Demo →',
  },
  ar: {
    dir: 'rtl',
    brand: 'AmmarOS',
    available: 'متاح لمشاريع جديدة',
    name: 'عمّار علاء',
    role: 'مهندس برمجيات ومعماري منتجات',
    heroTagline: 'ببني متاجر سريعة، تطبيقات موبايل، محركات بحث AI، وأنظمة ويب 3D.',
    exploreWork: 'شغلي المختار',
    startProject: 'ابدأ مشروع',
    quickJump: '⌘K بحث سريع',
    readerView: 'وضع القراءة',
    osMode: 'وضع النظام',
    preferScroll: 'تصفح عادي ←',
    cairo: 'القاهرة',
    searchPlaceholder: 'ابحث عن مشروع أو تقنية…',
    nav: {
      work: 'شغلي',
      services: 'الخدمات',
      story: 'نبذة عني',
      skills: 'الترمينال',
      resume: 'السيرة الذاتية',
      contact: 'ابعت رسالة',
      whatsapp: 'واتساب',
    },
    projects: {
      heading: 'شغلي المختار',
      sub: 'اضغط على أي مشروع لتجربة الديمو التفاعلي.',
      all: 'الكل',
      mobile: 'موبايل',
      systems: 'أنظمة وAI',
      ecommerce: 'متاجر',
      saas: 'SaaS',
      landing: 'صفحات هبوط',
      medical: 'طب 3D',
      demo: 'ديمو تفاعلي',
      screenshot: 'الشاشات',
      overview: 'النتيجة',
      architecture: 'البنية التقنية',
      challenge: 'أهم تحدي',
      roleLabel: 'الدور',
      stackLabel: 'التقنيات',
      liveSite: 'الموقع',
      code: 'الكود',
    },
    services: {
      badge: 'عمل حر وعقود',
      heading: 'الخدمات والتسليمات',
      sub: 'تنفيذ سريع، كود نضيف، ومن غير تعقيد.',
      bookCall: 'احجز مكالمة',
      proofLabel: 'سابقة أعمال:',
      customTitle: 'عندك فكرة مخصصة؟',
      customSub: 'بنحدد الخطة والوقت في أقل من 24 ساعة.',
      sendMsg: 'ابعت رسالة',
      whatsappDm: 'واتساب مباشر',
      items: [
        {
          title: 'متاجر إلكترونية سريعة',
          tag: 'Shopify · Next.js · عربي/إنجليزي',
          badge: 'أسرع عائد',
          desc: 'متاجر ثنائية اللغة بتحميل تحت ثانيتين ومبيعات أعلى.',
          proof: 'Activo Store (+5 آلاف زائر/شهر)',
          timeline: '1–2 أسبوع',
          deliverables: ['تصميم مخصص Shopify / Next.js', 'طلب مباشر عبر واتساب', 'ربط Paymob / Stripe'],
        },
        {
          title: 'تطبيقات موبايل (iOS و Android)',
          tag: 'React Native · Kotlin · Supabase',
          badge: 'جاهز للنشر',
          desc: 'تطبيقات سريعة بتشتغل أوفلاين من غير أي تعقيد.',
          proof: 'Darb v2.0.1 و 3fn Android',
          timeline: '3–4 أسابيع',
          deliverables: ['بناء Expo أو Native', 'مزامنة أوفلاين وإشعارات', 'باك إند Supabase محمي'],
        },
        {
          title: 'صفحات هبوط للشركات (B2B)',
          tag: 'Next.js · Tailwind · SEO',
          badge: 'جذب عملاء',
          desc: 'واجهات احترافية تقنع العميل وتزود الحجوزات.',
          proof: 'FlexCode (شريك Odoo ألمانيا)',
          timeline: '5–7 أيام',
          deliverables: ['صياغة وتصميم تحويلي', 'جداول مقارنة تفاعلية', 'ربط حجز Calendly'],
        },
        {
          title: 'ميزات SaaS وأنظمة 3D',
          tag: 'React · PostgreSQL · WebGL',
          badge: 'أنظمة متقدمة',
          desc: 'لوحات تحكم مرنة، بحث هجين، وعارض أشعة 3D.',
          proof: 'Whispyr AI · PolyVector · 3DDX',
          timeline: '1–2 أسبوع',
          deliverables: ['ودجات KPI قابلة للتخصيص', 'بحث PostgreSQL محلي', 'عارض WebGL / VTK.js'],
        },
      ],
    },
    about: {
      heading: 'عمّار علاء',
      sub: 'مهندس برمجيات ومعماري منتجات',
      location: 'القاهرة، مصر (GMT+2)',
      specialty: 'موبايل · ويب · أنظمة AI · 3D',
      whatsappCta: 'تواصل واتساب',
      trackHeading: 'أبرز الأنظمة اللي اتبنت',
      foundationHeading: 'الأساس الهندسي',
      rulesHeading: 'مبادئ الشغل',
      exploreServices: 'شوف الخدمات',
      highlights: [
        { title: 'دَرْب (Darb v2.0.1)', desc: 'منصة متكاملة للكباتن بمزامنة أوفلاين وفواتير واتساب.' },
        { title: 'PolyVector (أسرع 3.2×)', desc: 'محرك بحث هجين جوه PostgreSQL بتشغيل محلي 100%.' },
        { title: '3fn Android (39/39 اختبار)', desc: 'تطبيق تركيز عربي-أول مانع للتلاعب من غير Accessibility.' },
        { title: 'Activo Store (+5k/شهر)', desc: 'متجر ملابس عربي/إنجليزي بواجهة موبايل سريعة.' },
      ],
      foundations: [
        { title: 'أنظمة طبية 3D (3D Diagnotix)', desc: 'عارض أشعة CBCT ثلاثي الأبعاد بـ VTK.js و Cornerstone3D و AWS S3.' },
        { title: 'خوارزميات (A2SV · Codeforces)', desc: 'تدريب A2SV وحل مئات المسائل لكود سريع ومستقر.' },
      ],
      invariants: [
        { num: '01.', title: 'صفر تعقيد', desc: 'كود نضيف وتحميل تحت ثانيتين.' },
        { num: '02.', title: 'متابعة يومية', desc: 'روابط معاينة حية في كل خطوة.' },
        { num: '03.', title: 'التركيز على العائد', desc: 'كل ميزة بتخدم البيع أو الكفاءة.' },
      ],
    },
    contact: {
      to: 'إلى',
      preferWa: 'واتساب أسرع؟',
      from: 'من',
      name: 'الاسم',
      subject: 'الموضوع',
      placeholderMsg: 'احكيلي عن مشروعك باختصار (10 حروف على الأقل)…',
      send: 'إرسال',
      sent: 'وصلت رسالتك — هرد عليك قريب.',
    },
    shipGraph: {
      title: 'خريطة المشاريع الحية',
      hint: 'اضغط للمعاينة',
    },
    featuredLabel: 'مختار',
    openDemo: 'جرب الديمو ←',
  },
};
