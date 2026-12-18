import { Project } from '@/types/project';
import { Locale } from '@/stores/localeStore';

export const projects: Project[] = [
  {
    id: 'darb-mobile-app',
    slug: 'darb',
    title: 'Darb (دَرْب) — Fitness Coaching SaaS',
    shortTitle: 'Darb (دَرْب)',
    category: 'mobile',
    deliverableType: 'Mobile SaaS',
    badge: 'v2.0.1 Shipped',
    metric: 'Offline Sync · CI/CD',
    timeline: 'Production MVP',
    role: 'Product Architect & Full-Stack',
    status: 'working on',
    description:
      'Mobile SaaS for coaches & athletes: 1-tap or lifter workout logging, offline queue, and WhatsApp billing.',
    longDescription:
      'Built with React Native (Expo), Next.js, and Supabase. Includes offline-first workout sync, coach/client chat, signed WhatsApp billing concierge, and automated EAS Android v2.0.1 builds.',
    architectureNotes:
      'Modular Supabase RLS schema, idempotent offline workout queue, and GitHub Actions EAS CI/CD.',
    challenges:
      'Zero lost sets in dead-zone gyms while keeping logging effortless for beginners and lifters.',
    technologies: ['React Native', 'Expo', 'Next.js', 'Supabase', 'TypeScript'],
    screenshots: ['/screenshots/darb.png', '/screenshots/darb_roster.png'],
    githubUrl: 'https://github.com/am-mar7/darb',
    sandboxType: 'mobile-sim',
    featured: true,
    ar: {
      title: 'دَرْب (Darb) — تطبيق تدريب للكباتن',
      shortTitle: 'دَرْب',
      deliverableType: 'تطبيق موبايل SaaS',
      badge: 'نسخة v2.0.1',
      metric: 'مزامنة أوفلاين · CI/CD',
      description:
        'تطبيق بيربط الكباتن بالمتدربين: تسجيل تمرين بضغطة واحدة أو بالأوزان، أوفلاين، وفواتير واتساب.',
      longDescription:
        'مبني بـ React Native و Next.js و Supabase. فيه مزامنة أوفلاين للتمرين، شات مباشر، فواتير واتساب موثقة، وإصدارات أندرويد أوتوماتيكية.',
      architectureNotes: 'قواعد بيانات Supabase محمية بـ RLS مع طابور مزامنة أوفلاين و CI/CD.',
      challenges: 'حفظ بيانات التمرين جوه الجيم من غير نت مع واجهة سهلة لأي متدرب.',
    },
  },
  {
    id: 'polyvector-search',
    slug: 'polyvector',
    title: 'PolyVector — PostgreSQL Hybrid Search',
    shortTitle: 'PolyVector',
    category: 'deep-tech',
    deliverableType: 'Python & TS Engine',
    badge: '3.2× vs ES Hybrid',
    metric: '100k Rows · $0 API',
    timeline: 'Registry Ready',
    role: 'Creator & Systems Engineer',
    status: 'finished',
    description:
      'In-engine PostgreSQL HNSW + BM25 search in one SQL query. 100% local CPU ONNX embeddings, beating ES by 3.2×.',
    longDescription:
      'Publishable Python and TypeScript libraries fusing pgvector HNSW with native BM25 (ts_rank_cd) inside one parameterized SQL query—zero external vector DBs or paid API tokens.',
    architectureNotes:
      'Local ONNX CPU embeddings (fastembed / transformers.js) + single-roundtrip SQL fusion.',
    challenges:
      'Balancing semantic recall and exact lexical precision inside one PostgreSQL query plan.',
    technologies: ['PostgreSQL', 'pgvector', 'Python', 'TypeScript', 'ONNX'],
    screenshots: [],
    githubUrl: 'https://github.com/am-mar7',
    sandboxType: 'hybrid-search',
    featured: true,
    ar: {
      title: 'PolyVector — محرك بحث هجين جوه PostgreSQL',
      shortTitle: 'PolyVector',
      deliverableType: 'مكتبة Python و TS',
      badge: 'أسرع 3.2× من ES',
      metric: '100 ألف سجل · مجاني 100%',
      description:
        'دمج بحث المتجهات HNSW مع BM25 في استعلام SQL واحد محلي على البروسيسور من غير API مدفوع.',
      longDescription:
        'مكتبات جاهزة للـ Python والـ TypeScript بتشغل البحث الدلالي والنصي جوه PostgreSQL مباشرة بأداء أسرع 3.2 مرة من Elasticsearch Hybrid.',
      architectureNotes: 'تشغيل ONNX محلي على CPU مع استعلام SQL موحد.',
      challenges: 'تحقيق توازن بين البحث بالمعنى والبحث بالكلمة في استعلام واحد سريع.',
    },
  },
  {
    id: '3fn-focus-app',
    slug: '3fn',
    title: '3fn — Arabic-First Android Focus Blocker',
    shortTitle: '3fn',
    category: 'mobile',
    deliverableType: 'Android Focus App',
    badge: 'Play Ready · 39/39',
    metric: '0-Accessibility Safe',
    timeline: 'V1 Hardened',
    role: 'Android Systems Engineer',
    status: 'finished',
    description:
      'Calm digital boundaries on Android (Kotlin). 400ms/15s Scout loop & anti-tamper clock without Accessibility permissions.',
    longDescription:
      'Play-Store-compliant focus app (com.lab.afn) built in Kotlin & Jetpack Compose with Cairo typography, 08:00 daily limit boundary, uncancellable focus locks, and monotonic anti-tamper checks.',
    architectureNotes:
      'Kotlin + Jetpack Compose, UsageStatsManager + overlay lockout, and monotonic clock checks.',
    challenges:
      'Enforcing hard app locks across strict OEM ROMs without AccessibilityService rejections.',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose', 'UsageStatsManager'],
    screenshots: ['/screenshots/3fn.png', '/screenshots/3fn_usage.png'],
    sandboxType: 'focus-lock',
    featured: true,
    ar: {
      title: '3fn — تطبيق أندرويد للتركيز وحظر الملهيات',
      shortTitle: '3fn',
      deliverableType: 'تطبيق أندرويد أصلي',
      badge: 'جاهز لـ Play · 39/39',
      metric: 'آمن بدون Accessibility',
      description:
        'حدود رقمية هادية بواجهة عربية أصيلة: مراقبة 400ms ومنع تلاعب بالوقت من غير صلاحية Accessibility.',
      longDescription:
        'تطبيق أندرويد بـ Kotlin و Jetpack Compose بيحسب استخدامك الحقيقي، بيقفل السوشيال في جلسات التركيز، وبيمنع التحايل بتغيير ساعة الموبايل.',
      architectureNotes: 'Kotlin و Jetpack Compose مع UsageStatsManager وساعة نظام مقاومة للتلاعب.',
      challenges: 'ضمان استمرار الحظر على أجهزة أندرويد الصينية من غير رفض جوجل بلاي.',
    },
  },
  {
    id: 'activo-store',
    slug: 'activo-store',
    title: 'Activo Store — DTC Fashion E-Commerce',
    shortTitle: 'Activo Store',
    category: 'ecommerce',
    deliverableType: 'Shopify Storefront',
    badge: 'Live Store',
    metric: '5,000+ shoppers/mo',
    timeline: '2 weeks',
    role: 'Lead Shopify Architect',
    status: 'finished',
    description:
      'High-speed Egyptian apparel store with bilingual EN/AR typography and 1-click WhatsApp checkout.',
    longDescription:
      'Engineered for commercial scale in Egypt with Bodoni Moda & IBM Plex Arabic typography, Cloudflare edge caching, and mobile-first WhatsApp ordering.',
    architectureNotes: 'Custom Shopify Liquid sections, Tailwind utilities, and RTL/LTR token switching.',
    challenges: 'Keeping mobile LCP under 2s on image-heavy apparel lookbooks.',
    technologies: ['Shopify', 'Liquid', 'Tailwind CSS', 'Cloudflare', 'RTL/LTR'],
    screenshots: ['/screenshots/activo.png'],
    liveUrl: 'https://activostore.com/',
    sandboxType: 'bilingual-store',
    featured: true,
    ar: {
      title: 'Activo Store — متجر ملابس إلكتروني',
      shortTitle: 'Activo Store',
      deliverableType: 'متجر Shopify',
      badge: 'شغال لايف',
      metric: '+5,000 متسوق/شهر',
      description:
        'متجر ملابس مصري سريع بواجهة عربي وإنجليزي وطلب مباشر بضغطة واحدة على واتساب.',
      longDescription:
        'متجر تجاري متكامل بخطوط مخصصة للعربي والإنجليزي وتجربة موبايل سريعة تقلل الارتداد وتزود الطلبات.',
      architectureNotes: 'قوالب Shopify Liquid مخصصة مع Tailwind ودعم RTL/LTR.',
      challenges: 'تحقيق سرعة تحميل تحت ثانيتين رغم صور المنتجات الكتير.',
    },
  },
  {
    id: 'busmora-ai-saas',
    slug: 'busmora',
    title: 'BusMora — AI Marketing Director SaaS',
    shortTitle: 'BusMora',
    category: 'saas',
    deliverableType: 'AI SaaS & GTM',
    badge: 'MVP Complete',
    metric: '~60% Gross Margin',
    timeline: 'Pre-GTM',
    role: 'Co-Founder · PM & Architect',
    status: 'working on',
    is_team: true,
    description:
      'Egyptian-market AI Marketing Director for SMEs with tiered EGP pricing and ~60% gross-margin unit economics.',
    longDescription:
      'Co-founded and architected the MVP, 14-page financial model, tiered subscription & top-up metering, and localized Egyptian Arabic campaign workflows.',
    architectureNotes: 'Metered AI top-up architecture calibrated for local EGP unit economics.',
    challenges: 'Delivering Egyptian Arabic marketing intelligence while protecting ~60% margins.',
    technologies: ['Next.js', 'TypeScript', 'AI Workflows', 'SaaS Pricing'],
    screenshots: [],
    sandboxType: 'kpi-customizer',
    featured: false,
    ar: {
      title: 'BusMora — مدير تسويق بالذكاء الاصطناعي',
      shortTitle: 'BusMora',
      deliverableType: 'منتج SaaS للـ AI',
      badge: 'الـ MVP جاهز',
      metric: 'هامش ربح ~60%',
      description:
        'منصة تسويق بالذكاء الاصطناعي للشركات المصرية بباقات وتسعير مدروس بهامش ربح 60%.',
      longDescription:
        'شاركت في تأسيسه وبناء الـ MVP وخطة العمل والباقات الشهرية وحملات التسويق بالعامية المصرية.',
      architectureNotes: 'نظام باقات ورصيد إضافي محسوب بدقة على تكلفة الـ AI.',
      challenges: 'تقديم محتوى تسويقي مصري مقنع مع الحفاظ على هامش ربح قوي.',
    },
  },
  {
    id: 'whispyr-ai-dashboard',
    slug: 'whispyr-ai',
    title: 'Whispyr AI — Modular Dashboard Engine',
    shortTitle: 'Whispyr AI',
    category: 'saas',
    deliverableType: 'SaaS Feature',
    badge: 'Live SaaS',
    metric: 'Widget Engine',
    timeline: '2 weeks',
    role: 'Frontend SaaS Engineer',
    status: 'finished',
    is_team: true,
    description:
      'Customizable KPI & pipeline workspace built for Whispyr AI real-estate brokerages.',
    longDescription:
      'Modular dashboard customization engine letting real-estate teams toggle KPI widgets, persist layouts, and filter lead funnels.',
    architectureNotes: 'Composable widget registry with persisted layout schemas and optimistic state.',
    challenges: 'Supporting arbitrary widget layouts with zero layout shift or API waterfalls.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    screenshots: ['/screenshots/whispyr.png'],
    liveUrl: 'https://www.whispyrai.com/',
    sandboxType: 'kpi-customizer',
    featured: true,
    ar: {
      title: 'Whispyr AI — محرك تخصيص لوحة التحكم',
      shortTitle: 'Whispyr AI',
      deliverableType: 'ميزة SaaS متقدمة',
      badge: 'شغال لايف',
      metric: 'تخصيص الودجات',
      description:
        'نظام مرن لشركات العقارات لتخصيص مؤشرات الأداء وترتيب لوحة التحكم حسب شغل كل فريق.',
      longDescription:
        'بناء نظام ودجات قابل للتخصيص مع حفظ الترتيب وفلترة العملاء المحتملين في منصة Whispyr AI.',
      architectureNotes: 'معمارية ودجات مرنة مع حفظ التخطيط وتحديث فوري.',
      challenges: 'دعم تركيبات متعددة للودجات من غير بطء أو اهتزاز في الواجهة.',
    },
  },
  {
    id: 'flexcode-landing',
    slug: 'flexcode',
    title: 'FlexCode Systems — B2B Landing UI',
    shortTitle: 'FlexCode',
    category: 'landing',
    deliverableType: 'B2B Landing Page',
    badge: 'Live B2B',
    metric: 'Odoo Silver DE',
    timeline: '1 week',
    role: 'Frontend & Conversion UI',
    status: 'finished',
    description:
      'High-conversion B2B site for an official Odoo Silver Partner in Germany with Calendly booking.',
    longDescription:
      'Enterprise landing architecture with interactive ERP comparison matrices, 3-step workflow visualizers, and direct Calendly scheduling.',
    architectureNotes: 'Static Next.js App Router with modular comparison matrices and Calendly embed.',
    challenges: 'Turning dense ERP migration specs into a clean, bookable funnel.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Calendly'],
    screenshots: ['/screenshots/flexcode.jpg'],
    liveUrl: 'https://flexcodesys.com/',
    sandboxType: 'b2b-funnel',
    featured: true,
    ar: {
      title: 'FlexCode — واجهة شركات B2B بألمانيا',
      shortTitle: 'FlexCode',
      deliverableType: 'صفحة هبوط B2B',
      badge: 'شغال لايف',
      metric: 'شريك Odoo ألمانيا',
      description:
        'صفحة هبوط عالية التحويل لشريك Odoo فضي في ألمانيا مع مقارنات تفاعلية وحجز مباشر.',
      longDescription:
        'تصميم وبناء واجهة احترافية للسوق الأوروبي بمصفوفة مقارنة للأنظمة وحجز مواعيد عبر Calendly.',
      architectureNotes: 'Next.js سريع مع مكونات مقارنة تفاعلية وربط حجز مباشر.',
      challenges: 'تبسيط تفاصيل أنظمة الـ ERP في واجهة واضحة تشجع على حجز المكالمات.',
    },
  },
  {
    id: '3d-diagnotix-cbct',
    slug: '3d-diagnotix',
    title: '3D Diagnotix — Medical CBCT 3D Viewer',
    shortTitle: '3D Diagnotix',
    category: 'medical',
    deliverableType: 'Medical 3D Web',
    badge: 'Medical 3D',
    metric: 'VTK.js & Cornerstone3D',
    timeline: 'Production',
    role: '3D Web & Full-Stack',
    status: 'finished',
    is_team: true,
    description:
      'Synchronized Axial, Coronal & Sagittal dental CBCT 3D viewports backed by Spring Boot & AWS S3.',
    longDescription:
      'Built real-time crosshair-synchronized MPR viewports using VTK.js and Cornerstone3D with chunked DICOM streaming from AWS S3.',
    architectureNotes: 'Cornerstone3D + VTK.js WebGL pipelines with shared world-coordinate crosshairs.',
    challenges: 'Keeping three 3D WebGL viewports at 60fps during volumetric DICOM streaming.',
    technologies: ['Cornerstone3D', 'VTK.js', 'WebGL', 'Spring Boot', 'AWS S3'],
    screenshots: [],
    sandboxType: 'medical-3d',
    featured: true,
    ar: {
      title: '3D Diagnotix — عارض أشعة أسنان 3D',
      shortTitle: '3D Diagnotix',
      deliverableType: 'نظام طبي 3D',
      badge: 'إنتاج فعلي',
      metric: 'VTK.js و Cornerstone3D',
      description:
        'عارض أشعة CBCT ثلاثي الأبعاد متزامن في 3 محاور مع بث ملفات DICOM من AWS S3.',
      longDescription:
        'تطوير 3 شاشات عرض متزامنة للمحاور الطبية في المتصفح بـ WebGL و VTK.js متصلة بـ Spring Boot.',
      architectureNotes: 'خط معالجة WebGL مع مزامنة إحداثيات ثلاثية الأبعاد في الوقت الفعلي.',
      challenges: 'الحفاظ على سلاسة 60fps لثلاث شاشات 3D مع ملفات أشعة كبيرة.',
    },
  },
];

export function localizeProject(p: Project, locale: Locale): Project {
  if (locale === 'en' || !p.ar) return p;
  return {
    ...p,
    title: p.ar.title,
    shortTitle: p.ar.shortTitle ?? p.shortTitle,
    deliverableType: p.ar.deliverableType ?? p.deliverableType,
    badge: p.ar.badge ?? p.badge,
    metric: p.ar.metric ?? p.metric,
    description: p.ar.description,
    longDescription: p.ar.longDescription,
    architectureNotes: p.ar.architectureNotes ?? p.architectureNotes,
    challenges: p.ar.challenges ?? p.challenges,
  };
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export const featuredProjects: Project[] = projects.filter((p) => p.featured);

const ACCENTS = [
  'from-sky-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-amber-500 to-rose-600',
  'from-fuchsia-500 to-purple-600',
  'from-cyan-500 to-blue-600',
];

export function getProjectAccent(id: string): string {
  const i = Math.abs([...id].reduce((acc, c) => acc + c.charCodeAt(0), 0)) % ACCENTS.length;
  return ACCENTS[i];
}
