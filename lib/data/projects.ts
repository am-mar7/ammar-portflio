import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: 'darb-mobile-app',
    slug: 'darb',
    title: 'Darb (دَرْب) — Full-Stack Mobile SaaS for Fitness Coaches',
    shortTitle: 'Darb (دَرْب)',
    category: 'mobile',
    deliverableType: 'Cross-Platform Mobile SaaS',
    badge: 'v2.0.1 Shipped · Android & Web',
    metric: 'Offline Sync · CI/CD · Billing',
    timeline: 'Production MVP',
    role: 'Product Architect & Full-Stack Engineer',
    status: 'working on',
    description:
      'Production mobile SaaS connecting personal trainers with clients. Features "5-Year-Old UX" dual-speed workout logging, offline execution queue, signed WhatsApp billing concierge, and automated EAS APK releases.',
    longDescription:
      'End-to-end fitness coaching ecosystem built with React Native (Expo), Next.js, and Supabase PostgreSQL. Solves coach chaos with deep-link client onboarding, offline-first workout execution with idempotency keys, real-time coach/client chat & photo updates, graduated usage billing with signed /billing/pay concierge flows, and automated GitHub Actions + EAS Android v2.0.1 builds.',
    architectureNotes:
      'Modular Supabase DB schema (tables, RPCs, RLS), offline workout queue with idempotent sync, Next.js SSR admin & billing dashboard, and non-blocking EAS CI/CD pipelines.',
    challenges:
      'Guaranteeing zero lost workout sets when athletes train in dead-zone gyms while keeping the UI effortless for 1-tap beginners and progressive-overload lifters.',
    technologies: ['React Native', 'Expo', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'GitHub Actions'],
    screenshots: ['/screenshots/darb.png', '/screenshots/darb_roster.png'],
    githubUrl: 'https://github.com/am-mar7/darb',
    sandboxType: 'mobile-sim',
    featured: true,
  },
  {
    id: 'polyvector-search',
    slug: 'polyvector',
    title: 'PolyVector — In-Engine PostgreSQL Hybrid Search Engine',
    shortTitle: 'PolyVector',
    category: 'deep-tech',
    deliverableType: 'Open-Source Python & TS Engine',
    badge: '3.2× Faster Than ES Hybrid',
    metric: '100k Records · Zero API Cost',
    timeline: 'Registry Ready',
    role: 'Creator & Systems Engineer',
    status: 'finished',
    description:
      'Standalone in-engine hybrid search for PostgreSQL fusing HNSW vector indexes with length-normalized BM25 full-text search in one parameterized SQL query—running 100% locally on CPU via ONNX.',
    longDescription:
      'Engineered publishable Python (polyvector) and TypeScript (@polyvector/core) libraries that eliminate external vector DBs and paid embedding APIs. Combines pgvector HNSW similarity with native ts_rank_cd(32) BM25 scoring and DISTINCT ON deduplication, beating Elasticsearch Hybrid by 3.2× on 100k-record benchmarks.',
    architectureNotes:
      'Local ONNX CPU inference (fastembed / @xenova/transformers) paired with single-roundtrip parameterized SQL fusion and automated benchmark harnesses up to 1M rows.',
    challenges:
      'Balancing semantic HNSW recall with exact-match BM25 precision inside a single PostgreSQL query plan without incurring external network hops.',
    technologies: ['PostgreSQL', 'pgvector', 'Python', 'TypeScript', 'ONNX', 'BM25', 'HNSW'],
    screenshots: [],
    githubUrl: 'https://github.com/am-mar7',
    sandboxType: 'hybrid-search',
    featured: true,
  },
  {
    id: 'activo-store',
    slug: 'activo-store',
    title: 'Activo Store — DTC Fashion E-Commerce',
    shortTitle: 'Activo Store',
    category: 'ecommerce',
    deliverableType: 'E-Commerce Storefront',
    badge: 'Live E-Commerce',
    metric: '5,000+ monthly shoppers',
    timeline: '2 weeks',
    role: 'Lead Frontend & Shopify Architect',
    status: 'finished',
    description:
      'High-converting apparel storefront engineered for the Egyptian market. Features bespoke bilingual typography (Bodoni Moda & IBM Plex Arabic), mobile-first navigation, and fast checkout flow.',
    longDescription:
      'Architected and customized for active commercial sales in Egypt. Optimized mobile layout to reduce bounce rates, styled bilingual typography for seamless Arabic and English reading, integrated WhatsApp direct ordering, and streamlined product collections for rapid discovery.',
    architectureNotes:
      'Custom Liquid section schema paired with modular Tailwind CSS utilities, Cloudflare edge caching, and dynamic RTL/LTR directional token switching.',
    challenges:
      'Maintaining sub-2s mobile LCP on image-heavy apparel lookbooks while keeping Arabic and English typographic rhythm balanced across viewports.',
    technologies: ['Shopify', 'Liquid', 'Tailwind CSS', 'JavaScript', 'Cloudflare', 'Bilingual UX'],
    screenshots: ['/screenshots/activo.png'],
    liveUrl: 'https://activostore.com/',
    sandboxType: 'bilingual-store',
    featured: true,
  },
  {
    id: '3fn-focus-app',
    slug: '3fn',
    title: '3fn — Arabic-First Android Focus & App Blocker',
    shortTitle: '3fn',
    category: 'mobile',
    deliverableType: 'Native Android Focus System',
    badge: 'Google Play Ready · 39/39 Tests',
    metric: '0-Accessibility Policy Safe',
    timeline: 'V1 Hardened',
    role: 'Android Systems & Product Engineer',
    status: 'finished',
    description:
      'Calm, honest digital boundaries for Android (Kotlin + Jetpack Compose). Built without AccessibilityService using a decoupled 400ms/15s Scout-Accountant loop, monotonic clock anti-tamper checks, and Arabic-first UX.',
    longDescription:
      'Engineered an Android digital-wellbeing & focus enforcement app (com.lab.afn) that passes strict Play Store review without Accessibility permissions. Features a 4-step reality-check onboarding, 08:00 daily limit reset boundary, uncancellable focus sessions, and OEM battery-kill survival across Android 8–15.',
    architectureNotes:
      'Kotlin + Jetpack Compose (Material 3) with Cairo typography, UsageStatsManager + SYSTEM_ALERT_WINDOW decoupled monitoring, and monotonic elapsedRealtime anti-tamper validation.',
    challenges:
      'Enforcing strict app-lock windows across aggressive OEM ROMs without triggering Play Store AccessibilityService rejections.',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose', 'UsageStatsManager', 'Monotonic Clock'],
    screenshots: ['/screenshots/3fn.png', '/screenshots/3fn_usage.png'],
    sandboxType: 'focus-lock',
    featured: true,
  },
  {
    id: 'busmora-ai-saas',
    slug: 'busmora',
    title: 'BusMora — AI Marketing Director SaaS',
    shortTitle: 'BusMora',
    category: 'saas',
    deliverableType: 'AI SaaS Product & GTM',
    badge: 'MVP Completed · Pre-GTM',
    metric: '~60% Gross Margin Model',
    timeline: 'MVP Complete',
    role: 'Co-Founder · PM & Systems Architect',
    status: 'working on',
    is_team: true,
    description:
      'Egyptian-market AI Marketing Director platform built for SMEs. Architected tiered SaaS pricing (685 / 1,305 / 2,900 EGP), top-up unit economics, and automated campaign workflows.',
    longDescription:
      'Co-founded and architected BusMora as Product Manager & Business Developer alongside two co-founders. Delivered the full MVP, 14-page business & 3-year financial model with ~60% gross-margin unit economics, and localized Egyptian-market AI marketing workflows.',
    architectureNotes:
      'Tiered subscription & top-up metering architecture calibrated for local EGP unit economics and LLM inference cost control.',
    challenges:
      'Designing localized Egyptian Arabic marketing intelligence that maintains ~60% gross margins at accessible SME price points.',
    technologies: ['Next.js', 'TypeScript', 'AI Workflows', 'SaaS Pricing', 'Product Strategy'],
    screenshots: [],
    sandboxType: 'kpi-customizer',
    featured: false,
  },
  {
    id: 'whispyr-ai-dashboard',
    slug: 'whispyr-ai',
    title: 'Whispyr AI — Dashboard Customization Feature',
    shortTitle: 'Whispyr AI',
    category: 'saas',
    deliverableType: 'Advanced SaaS Feature',
    badge: 'Live SaaS Feature',
    metric: 'Customization Engine',
    timeline: '2 weeks',
    role: 'Frontend SaaS Engineer',
    status: 'finished',
    is_team: true,
    description:
      'Engineered the dashboard customization engine for Whispyr AI, an AI real estate platform. Enables brokerages and agents to customize KPI widgets, pipeline metrics, and workspace views.',
    longDescription:
      'Engineered the modular dashboard customization feature for real estate brokerages. Allows teams to tailor their analytics workspace: configuring active KPI widgets, dynamic layout persistence, lead funnel filtering, and custom performance metrics suited to their specific sales workflow.',
    architectureNotes:
      'Composable widget registry with persisted user layout schemas, optimistic state updates, and role-aware KPI data fetching.',
    challenges:
      'Supporting arbitrary widget combinations and layout persistence without causing layout shifts or redundant API waterfalls.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'State Management', 'REST APIs'],
    screenshots: ['/screenshots/whispyr.png'],
    liveUrl: 'https://www.whispyrai.com/',
    sandboxType: 'kpi-customizer',
    featured: true,
  },
  {
    id: 'flexcode-landing',
    slug: 'flexcode',
    title: 'FlexCode Systems — Enterprise B2B Landing UI',
    shortTitle: 'FlexCode Systems',
    category: 'landing',
    deliverableType: 'High-Converting Landing Page',
    badge: 'Live B2B Web',
    metric: 'Odoo Silver Partner Germany',
    timeline: '1 week',
    role: 'Frontend Engineer & Conversion UI',
    status: 'finished',
    description:
      'Modern, high-conversion landing page UI engineered for an official Odoo ERP Silver Partner in Germany. Features clean conversion design, interactive ERP comparisons, and seamless booking integration.',
    longDescription:
      'Crafted a high-credibility corporate landing page for the European B2B market. Implemented interactive comparison matrices, structured 3-step efficiency workflow visualizers, mobile-first responsive layout, and direct appointment scheduling.',
    architectureNotes:
      'Next.js App Router static generation with strict Core Web Vitals optimization, modular comparison matrix components, and inline Calendly booking flow.',
    challenges:
      'Translating dense enterprise ERP migration offerings into a scannable, high-trust visual hierarchy that drives booked discovery calls.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI', 'Calendly Integration'],
    screenshots: ['/screenshots/flexcode.jpg'],
    liveUrl: 'https://flexcodesys.com/',
    sandboxType: 'b2b-funnel',
    featured: true,
  },
  {
    id: '3d-diagnotix-cbct',
    slug: '3d-diagnotix',
    title: '3D Diagnotix — Medical CBCT MPR Web Viewer',
    shortTitle: '3D Diagnotix Viewer',
    category: 'medical',
    deliverableType: 'Medical 3D Web System',
    badge: 'Production Medical 3D',
    metric: 'VTK.js & Cornerstone3D',
    timeline: 'Production Team',
    role: '3D Web & Full-Stack Engineer',
    status: 'finished',
    is_team: true,
    description:
      'Dental CBCT Multi-Planar Reconstruction (MPR) 3D viewer built on VTK.js and Cornerstone3D, rendering synchronized Axial, Coronal, and Sagittal viewports backed by Spring Boot & AWS S3.',
    longDescription:
      'Engineered interactive medical imaging viewports for dental diagnostics. Synchronized real-time crosshairs across orthogonal MPR planes (Axial, Coronal, Sagittal), integrated DICOM volume streaming from AWS S3 via Java Spring Boot microservices, and optimized GPU texture memory.',
    architectureNotes:
      'Cornerstone3D + VTK.js WebGL rendering pipelines coupled with shared world-coordinate crosshair state and chunked DICOM series loading.',
    challenges:
      'Keeping three simultaneous WebGL MPR viewports responsive at 60fps while streaming high-resolution volumetric CBCT scans.',
    technologies: ['Cornerstone3D', 'VTK.js', 'WebGL', 'TypeScript', 'Spring Boot', 'AWS S3'],
    screenshots: [],
    sandboxType: 'medical-3d',
    featured: true,
  },
];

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
