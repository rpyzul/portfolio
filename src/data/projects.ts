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
    slug: 'receiptlens',
    name: 'ReceiptLens',
    tagline:
      'Multimodal AI receipt scanner and authenticated cloud expense ledger.',
    summary:
      'Turns receipt photos or pasted text into Zod-validated expense records in under 30 seconds, backed by per-user PostgreSQL Row Level Security and real-time AI cost observability.',
    liveUrl: 'https://receiptlens-seven.vercel.app',
    liveLabel: 'Try Live Demo',
    repoUrl: 'https://github.com/rpyzul/receiptlens',
    decisionNoteUrl:
      'https://github.com/rpyzul/receiptlens/blob/main/docs/PRODUCT_DECISION_NOTE.md',
    proofBadges: ['5/5 Eval Suite', '5/5 RLS Isolation', '21/21 Unit Tests'],
    highlights: [
      'Hybrid Try-First UX preserves guest drafts until sign-in while enforcing strict per-user PostgreSQL RLS on /api/expenses.',
      'Routes short text to gemini-3.5-flash-lite and photos to gemini-3.5-flash with automatic fallback and per-scan token/USD telemetry.',
      'Supports real-time Qty * Unit price line-item editing while keeping tax/fee adjustments intact, plus PII-scrubbed telemetry and Error Boundaries.',
    ],
    stack: [
      'Next.js 15',
      'TypeScript',
      'Gemini AI',
      'Supabase Auth & RLS',
      'Zod',
      'Vitest',
    ],
  },
  {
    index: '03',
    slug: 'pageaudit-ai',
    name: 'PageAudit AI',
    tagline:
      'Two-step SaaS landing page conversion auditor with n8n JSON webhooks.',
    summary:
      'Separates objective HTML extraction from conversion critique across four scoring pillars, then dispatches structured findings straight to n8n or any HTTPS webhook.',
    liveUrl: 'https://pageaudit-ai-five.vercel.app/',
    liveLabel: 'Try Live Demo',
    repoUrl: 'https://github.com/rpyzul/pageaudit-ai',
    decisionNoteUrl:
      'https://github.com/rpyzul/pageaudit-ai/blob/main/docs/PRODUCT_DECISION_NOTE.md',
    proofBadges: ['3/3 Live Eval', '$0.00035 Fast Run', '9/9 Security Tests'],
    highlights: [
      'Two-step AI pipeline (extract-structure -> conversion-audit) grounds 0-100 pillar scores and two Hero Rewrite options in factual page copy.',
      'Defense-in-depth SSRF guard validates protocols, IP literals, DNS resolution, and manual redirect hops to block internal targets (400 SSRF_BLOCKED).',
      'Dispatches pageaudit.completed envelopes with X-PageAudit-Event and optional X-PageAudit-Secret headers scrubbed from structured server logs.',
    ],
    stack: [
      'Next.js 15',
      'TypeScript',
      '2-Step Gemini',
      'SSRF Guard',
      'n8n Webhooks',
      'Vitest',
    ],
  },
];

export const PRINCIPLES: BuildPrinciple[] = [
  {
    number: '01',
    title: 'Mini-Spec Before Code',
    description:
      'Every product starts with a half-page spec defining the real user bottleneck, smallest testable MVP, explicit out-of-scope cuts, and measurable success criteria.',
  },
  {
    number: '02',
    title: 'Cost & Security Guardrails Early',
    description:
      'API keys remain strictly server-side, user inputs pass Zod schemas, public AI endpoints enforce tiered rate limits, and outbound URL fetchers enforce SSRF checks.',
  },
  {
    number: '03',
    title: 'Measured Evals Over Guesswork',
    description:
      'Prompt and parser updates are tested against golden datasets measuring schema accuracy, latency, and token unit cost rather than relying on one-off manual checks.',
  },
  {
    number: '04',
    title: 'Iterative QA & AGENTS.md Discipline',
    description:
      'AI tools accelerate decomposition and parallel execution inside strict workspace rules, backed by automated unit tests, live browser verification, and real user feedback.',
  },
];
