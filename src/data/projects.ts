export interface PortfolioProject {
  index: string;
  slug: string;
  featured?: boolean;
  name: string;
  tagline: string;
  summary: string;
  liveUrl: string;
  liveLabel: string;
  repoUrl?: string;
  decisionNoteUrl?: string;
  caseStudyPath?: string;
  proofBadges: string[];
  flagshipMetrics?: Array<{ value: string; label: string }>;
  highlights: string[];
  stack: string[];
}

export interface BuildPrinciple {
  number: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Arif Izzul',
  role: 'AI Product Builder',
  location: 'Indonesia (UTC+7)',
  availability: 'Open to Global Remote',
  email: 'arifizzulmujahid@gmail.com',
  githubUrl: 'https://github.com/rpyzul',
  githubHandle: 'rpyzul',
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    index: '01',
    slug: 'pundia',
    featured: true,
    name: 'Pundia',
    tagline:
      'Flagship offline-first Android fintech & voice-assisted POS built for small shop owners (UMKM).',
    summary:
      'Full-featured React 19 + Capacitor 9 Android app with 4 custom Java plugins, WhatsApp-style PundiAssist voice capture, verified Google Drive OAuth backup, 143 automated tests across 20 suites, and an interactive 5-engine conversion website.',
    liveUrl: 'https://pundia.my.id',
    liveLabel: 'Visit pundia.my.id',
    caseStudyPath: '/pundia',
    proofBadges: [
      '143/143 Tests (20 Suites)',
      '4 Native Android Plugins',
      'Voice PundiAssist',
      'Google Drive OAuth',
    ],
    flagshipMetrics: [
      { value: '143/143', label: 'Vitest Gates (20 Suites)' },
      { value: '4 Java', label: 'Custom Android Plugins' },
      { value: '4 Presets', label: '1-Min UMKM Onboarding' },
      { value: '5 Engines', label: 'Interactive Web Sandbox' },
    ],
    highlights: [
      'Built PundiAssist (custom VoiceInputPlugin.java + Android SpeechRecognizer) modeled on WhatsApp press-and-hold voice notes with slide-to-cancel, slide-to-lock, and 1-tap review for fast stock sales and expense capture.',
      'Engineered offline-first multi-pocket cash, inventory cards, DP/Tempo installments, 6 Business Radars, and verified personal Google Drive OAuth backup (drive.appdata) with pre-restore safety archives.',
      'Enforced production safety via 143/143 Vitest tests (AST Rules-of-Hooks check + automated jargon-free copywriting gates for 30-55+ users), GitHub Actions APK/AAB CI/CD, and WhatsApp APK testing with real UMKM owners.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Tailwind v4',
      'Dexie / IndexedDB',
      'Capacitor 9 (Java)',
      'Framer Motion',
      'Google Drive OAuth',
      'Vitest',
    ],
  },
  {
    index: '02',
    slug: 'sanding',
    name: 'Sanding',
    tagline:
      'DIY digital wedding invitation platform with a 6-step no-login editor, 10 Living Multi-Room templates, and Midtrans checkout.',
    summary:
      'Full-stack Next.js 15 + Prisma + Supabase platform letting Indonesian couples design, preview, and publish personal wedding invitations from mobile or desktop at a flat Rp89,000 fee for 6 months, with zero drag-and-drop clutter.',
    liveUrl: 'https://sanding.web.id',
    liveLabel: 'Visit sanding.web.id',
    proofBadges: [
      '10 Curated Templates',
      '6-Step Try-First Editor',
      'Midtrans Snap Webhook',
      'Vitest + Playwright E2E',
    ],
    highlights: [
      'Built a Try-First 6-step guided editor with localStorage autosave, client-side image compression, 30 WCAG AA curated palettes (no free color picker), and 8 built-in audio tracks plus custom uploads.',
      'Engineered Shared Living Stage multi-room templates with 60fps material transitions, ambient motion obeying prefers-reduced-motion, and noindex/nofollow privacy on guest invitation routes (/u/[slug]).',
      'Integrated timing-safe SHA-512 Midtrans Snap payment webhook verification, idempotent PAID activation, Open Graph PNG generation (/api/og/[slug]), and mobile/desktop Playwright E2E tests.',
    ],
    stack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind v4',
      'Prisma',
      'Supabase',
      'GSAP',
      'Zod',
      'Midtrans',
      'Playwright',
      'Vitest',
    ],
  },
  {
    index: '03',
    slug: 'wiro-rakindo',
    name: 'Wiro Rakindo',
    tagline:
      'B2B retail equipment website with interactive 3D gondola previews, store area estimator, and WhatsApp quotation builder.',
    summary:
      'Commercial React 19 + Three.js storefront and configurator for a Surakarta retail fixtures supplier (5+ years, 700+ deliveries, 20+ provinces), turning complex gondola shelving specs into instant, structured quotation requests.',
    liveUrl: 'https://wirorakindo.com',
    liveLabel: 'Visit wirorakindo.com',
    proofBadges: [
      '3D Three.js Viewers',
      '700+ Deliveries',
      '20+ Provinces',
      'Unit-Tested Pricing',
    ],
    highlights: [
      'Built interactive 3D gondola and miniature store viewers (Three.js) alongside a store area estimator, powder-coat color picker, and interactive POS demo modal for minimarket and wholesale buyers.',
      'Engineered structured quotation previews and WhatsApp checkout handoffs backed by unit-tested pricing, checkout, quotation, and SEO modules.',
      'Enforced strict readability and accessibility rules: zero sub-12px text, 44x44px minimum touch targets, visible keyboard focus outlines, skip-to-content navigation, and zero placeholder clients.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind v4',
      'Three.js',
      'Lucide Icons',
      'Node Test Runner',
    ],
  },
];

export const PRINCIPLES: BuildPrinciple[] = [
  {
    number: '01',
    title: 'Product Spec Before Code',
    description:
      'Every build starts with a focused PRD or mini-spec defining the real user bottleneck, smallest testable MVP, explicit non-goals, and clear success criteria.',
  },
  {
    number: '02',
    title: 'Security & Privacy Guardrails Early',
    description:
      'API keys stay server-side, user inputs pass Zod schemas, payment webhooks verify SHA-512 signatures, and personal invitation routes enforce noindex privacy.',
  },
  {
    number: '03',
    title: 'Accessibility & Readability First',
    description:
      'Interfaces enforce crisp contrast, comfortable typography floors, 44x44px touch targets, reduced-motion support, and frictionless mobile-first workflows.',
  },
  {
    number: '04',
    title: 'Iterative QA & AGENTS.md Discipline',
    description:
      'AI tools accelerate decomposition and execution inside strict workspace rules, backed by automated unit tests, Playwright E2E checks, and real user feedback.',
  },
];
