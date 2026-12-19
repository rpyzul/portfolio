export interface CaseStudyDecision {
  title: string;
  body: string;
}

export interface TechnicalFact {
  label: string;
  value: string;
}

export interface PortfolioProject {
  index: string;
  slug: string;
  featured?: boolean;
  name: string;
  year: string;
  category: string;
  filterGroup: 'Android' | 'Web Platform' | '3D B2B';
  headline: string;
  summary: string;
  problem: string;
  solution: string;
  outcomes: string[];
  stack: string[];
  decisions: CaseStudyDecision[];
  technicalSnapshot: TechnicalFact[];
  imageSrc: string;
  imageAlt: string;
  liveUrl: string;
  liveLabel: string;
  caseStudyPath: string;
}

export interface WorkPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string;
  previewImage: string;
  previewAlt: string;
  relatedSlug: string;
}

export interface SystemPillar {
  number: string;
  title: string;
  body: string;
  linkLabel: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  summary: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const PROFILE = {
  name: 'Arif Izzul',
  monogram: 'AI',
  role: 'AI Product Builder',
  location: 'Indonesia (UTC+7)',
  availability: 'Open to Global Remote',
  email: 'arifizzulmujahid@gmail.com',
  bio: 'With a background in UI/UX design (2022-2025) and B2B retail, I use AI workflows to go from idea and spec to live web and Android products.',
  longBio:
    'Most builders either design screens that never ship or write code that misses how customers actually behave. Running a B2B retail supply business while designing digital interfaces from 2022 to 2025 taught me to sit in the middle: talk to real users, write a tight scope, build the working product, and test it on actual phones before calling it done.',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arifizzul/' },
  {
    label: 'Upwork',
    href: 'https://www.upwork.com/freelancers/~01c415c6cff5330f60?mp_source=share',
  },
  { label: 'Contra', href: 'https://contra.com/arifizzul/' },
  { label: 'X', href: 'https://x.com/ripizul' },
  { label: 'GitHub', href: 'https://github.com/rpyzul' },
];

export const PROJECTS: PortfolioProject[] = [
  {
    index: '01',
    slug: 'pundia',
    featured: true,
    name: 'Pundia',
    year: '2026',
    category: 'Android App & Voice POS',
    filterGroup: 'Android',
    headline: 'Bookkeeping built for how small shops actually work.',
    summary:
      'An offline-first cash, stock, and customer credit app built for small shop owners in Indonesia.',
    problem:
      'Small shop owners quit typical accounting apps within days because of confusing accounting terms, slow form typing during rush hours, and unreliable mobile internet.',
    solution:
      'Pundia keeps everything local on the device first, replaces repetitive typing with a WhatsApp-style press-and-hold voice gesture (PundiAssist), and backs up data directly to the owner’s personal Google Drive.',
    outcomes: [
      'Press-and-hold voice entry and personal Google Drive backup designed for busy counter hours.',
      'Field-tested with real shop owners via WhatsApp and protected by 143 automated checks.',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Capacitor 9', 'Dexie / IndexedDB', 'Java Plugins'],
    decisions: [
      {
        title: 'Voice entry made for busy counters',
        body: 'Shop owners already send WhatsApp voice notes every day. PundiAssist borrows that press-and-hold gesture so logging sales or expenses takes seconds instead of tapping through forms.',
      },
      {
        title: 'Works completely offline first',
        body: 'Small kiosks deal with unstable mobile data. Every sale, stock change, and customer credit entry saves instantly on the phone without waiting for a server.',
      },
      {
        title: 'User-owned Google Drive backup',
        body: 'When a phone is lost or upgraded, owners restore their data directly from their own Google Drive account without paying for a mandatory cloud subscription.',
      },
      {
        title: 'Clear language and safe releases',
        body: 'Built for owners ages 30 to 55+ with plain everyday wording and comfortable text sizes. 143 automated checks guard critical screens and copy before every Android build.',
      },
    ],
    technicalSnapshot: [
      { label: 'Platform', value: 'Android (Capacitor 9) + Web Showcase (pundia.my.id)' },
      { label: 'Core Stack', value: 'React 19, TypeScript, Tailwind CSS v4, Dexie / IndexedDB' },
      { label: 'Native Layer', value: '4 custom Java plugins (voice, Drive OAuth, biometrics, system UI)' },
      { label: 'Testing & CI', value: '143/143 Vitest tests across 20 suites + GitHub Actions APK/AAB builds' },
      { label: 'Stage', value: 'Private beta tested with real shop owners via WhatsApp' },
    ],
    imageSrc: '/images/pundia.png',
    imageAlt: 'Pundia website showing voice entry card, mobile cash ledger, and WhatsApp receipt preview',
    liveUrl: 'https://pundia.my.id',
    liveLabel: 'Visit pundia.my.id',
    caseStudyPath: '/work/pundia',
  },
  {
    index: '02',
    slug: 'sanding',
    name: 'Sanding',
    year: '2026',
    category: 'Web Platform',
    filterGroup: 'Web Platform',
    headline: 'Try-first wedding invitations with instant live preview.',
    summary:
      'A 6-step, no-login digital wedding invitation editor with 10 curated templates and flat pricing.',
    problem:
      'Couples comparing digital invitation platforms often hit a login wall before seeing how their own names, photos, and event details actually look on a mobile invite.',
    solution:
      'Sanding drops the signup friction completely. Visitors step through a guided 6-step mobile editor with live preview across 10 curated templates, pay once through automated checkout, and share a privacy-first guest link.',
    outcomes: [
      'Couples build and preview on their phone before paying.',
      'Automated online checkout, instant activation, and privacy-first guest links.',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Midtrans', 'Playwright & Vitest'],
    decisions: [
      {
        title: 'No-login try-first onboarding',
        body: 'Couples can test all 10 templates with their real event information before creating an account or entering payment details.',
      },
      {
        title: '6-step phone-first editor',
        body: 'Broken down into focused mobile screens so busy couples can finish an invitation draft in one commute without fighting tiny desktop controls.',
      },
      {
        title: 'Automated checkout and activation',
        body: 'Midtrans payment webhooks activate invitations immediately with flat, transparent pricing instead of manual WhatsApp invoice confirmations.',
      },
      {
        title: 'Privacy-first guest links',
        body: 'Supports controlled guest access and clean sharing so couples decide who can view event details and RSVP.',
      },
    ],
    technicalSnapshot: [
      { label: 'Platform', value: 'Full-stack Web Platform (sanding.web.id)' },
      { label: 'Editor Flow', value: '6-step guided builder with 10 curated mobile-first templates' },
      { label: 'Data & Backend', value: 'Prisma ORM + Supabase PostgreSQL' },
      { label: 'Payments', value: 'Midtrans automated checkout with instant activation' },
      { label: 'Verification', value: 'End-to-end Playwright and unit Vitest coverage' },
    ],
    imageSrc: '/images/sanding.png',
    imageAlt: 'Sanding homepage showing the wedding invitation editor preview and mobile mockup',
    liveUrl: 'https://sanding.web.id',
    liveLabel: 'Visit sanding.web.id',
    caseStudyPath: '/work/sanding',
  },
  {
    index: '03',
    slug: 'wiro-rakindo',
    name: 'Wiro Rakindo',
    year: '2026',
    category: '3D B2B Storefront',
    filterGroup: '3D B2B',
    headline: 'Interactive 3D shelving config and fast B2B quotes.',
    summary:
      'An interactive retail shelving website (5+ years, 700+ deliveries) with 3D previews and a store space estimator.',
    problem:
      'Minimarket and retail buyers struggled to picture rack heights, layouts, and color options from static PDF price lists, causing slow back-and-forth chats before every order.',
    solution:
      'Built an interactive 3D storefront powered by Three.js where buyers rotate gondola racks, switch finishes, estimate room capacity, and send structured quotation requests directly to WhatsApp.',
    outcomes: [
      'Helps minimarket buyers preview rack layouts and colors online.',
      'Turns complex B2B orders into ready-to-send WhatsApp quotation requests.',
    ],
    stack: ['React 19', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Interactive Estimator'],
    decisions: [
      {
        title: 'Real-time 3D gondola preview',
        body: 'Buyers inspect shelving geometry, dimensions, and finishes directly in the browser before requesting a factory quote.',
      },
      {
        title: 'Space estimator for shop floors',
        body: 'Converts rough store dimensions into practical rack counts so first-time minimarket owners avoid costly layout mistakes.',
      },
      {
        title: 'WhatsApp-native quotation flow',
        body: 'Matches how Indonesian B2B buyers already negotiate: the estimator compiles a clear itemized summary ready to send in one tap.',
      },
      {
        title: 'Grounded in real track record',
        body: 'Pairs interactive tooling with the business’s verified operating history (5+ years, 700+ deliveries) to build immediate buyer confidence.',
      },
    ],
    technicalSnapshot: [
      { label: 'Platform', value: 'B2B Web Storefront & 3D Viewer (wirorakindo.com)' },
      { label: 'Core Stack', value: 'React 19, Three.js, TypeScript, Tailwind CSS' },
      { label: 'Key Tools', value: '3D rack configurator + floor space estimator' },
      { label: 'Conversion Flow', value: 'Structured order brief exported to WhatsApp' },
      { label: 'Track Record', value: '5+ years operating, 700+ retail deliveries completed' },
    ],
    imageSrc: '/images/wiro-rakindo.png',
    imageAlt: 'Wiro Rakindo homepage featuring an interactive 3D gondola rack viewer and estimator',
    liveUrl: 'https://wirorakindo.com',
    liveLabel: 'Visit wirorakindo.com',
    caseStudyPath: '/work/wiro-rakindo',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '(1)',
    title: 'Product & Spec',
    summary:
      'Sharp mini-specs before a single line of code: who it serves, what belongs in MVP, and how to measure whether it works.',
    deliverables: 'Problem framing, user flows, MVP scoping, English product docs',
    previewImage: '/images/pundia.png',
    previewAlt: 'Pundia product interface preview',
    relatedSlug: 'pundia',
  },
  {
    index: '(2)',
    title: 'Web Platforms',
    summary:
      'Full-stack Next.js and React platforms with real databases, clean checkout flows, and responsive phone-first layouts.',
    deliverables: 'Next.js App Router, Supabase/Prisma, payment webhooks, Vercel deploy',
    previewImage: '/images/sanding.png',
    previewAlt: 'Sanding web platform editor preview',
    relatedSlug: 'sanding',
  },
  {
    index: '(3)',
    title: 'Android & Offline-First',
    summary:
      'Mobile apps built for real-world conditions: instant local persistence, voice input gestures, and user-owned cloud backups.',
    deliverables: 'Capacitor Android builds, IndexedDB/Dexie, native Java plugins',
    previewImage: '/images/pundia.png',
    previewAlt: 'Pundia offline-first Android ledger preview',
    relatedSlug: 'pundia',
  },
  {
    index: '(4)',
    title: '3D & Interactive UI',
    summary:
      'Expressive browser experiences and B2B configurators that clarify complex physical products instead of burying them in PDFs.',
    deliverables: 'Three.js viewers, space estimators, scroll choreography, micro-interactions',
    previewImage: '/images/wiro-rakindo.png',
    previewAlt: 'Wiro Rakindo 3D rack viewer preview',
    relatedSlug: 'wiro-rakindo',
  },
  {
    index: '(5)',
    title: 'AI Workflows',
    summary:
      'Practical AI features wired on the backend with structured JSON validation, fallback handling, and clear cost guardrails.',
    deliverables: 'Gemini/LLM API routes, structured outputs, prompt evaluation, rate limits',
    previewImage: '/images/sanding.png',
    previewAlt: 'Structured web workflow preview',
    relatedSlug: 'pundia',
  },
];

export const SYSTEM_PILLARS: SystemPillar[] = [
  {
    number: '01',
    title: 'Product',
    body: 'Every build starts from a real operational bottleneck. I separate what ships now (MVP) from what waits for user feedback.',
    linkLabel: 'See how I scope',
    href: '/about',
  },
  {
    number: '02',
    title: 'Interface',
    body: 'Grounded in UI/UX design (2022-2025). High-contrast typography, clear hierarchy, and tap-friendly mobile flows built for real people.',
    linkLabel: 'Browse live work',
    href: '/work',
  },
  {
    number: '03',
    title: 'System',
    body: 'Clean backend boundaries, protected keys, automated Vitest/Playwright checks, and reliable live deployments you can actually click.',
    linkLabel: 'Start a brief',
    href: '/start',
  },
];

export const PRINCIPLES: WorkPrinciple[] = [
  {
    number: '01',
    title: 'Start with the problem',
    description:
      'A short spec before building: who it is for, the smallest MVP worth testing, and what success looks like.',
  },
  {
    number: '02',
    title: 'Keep it simple to use',
    description:
      'Clear hierarchy, comfortable reading size, and smooth mobile flows for everyday, non-technical users.',
  },
  {
    number: '03',
    title: 'Safe by default',
    description:
      'User privacy, protected data, and reliable payments are planned from day one instead of patched later.',
  },
  {
    number: '04',
    title: 'Ship and test with real people',
    description:
      'Fast AI-assisted builds checked by automated tests and direct feedback from actual users.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2022 to 2025',
    role: 'UI/UX Designer & Interface Practice',
    summary:
      'Designed user flows, responsive web interfaces, and mobile experiences while learning what makes non-technical users trust a product.',
  },
  {
    period: 'Field Experience',
    role: 'B2B Retail Supply Operations',
    summary:
      'Worked directly with shop owners and retail buyers, uncovering real operational friction around bookkeeping, inventory, and store fixture quotes.',
  },
  {
    period: '2026',
    role: 'AI Product Builder',
    summary:
      'Combined design, product scoping, and AI-assisted full-stack workflows to ship live products independently: Pundia, Sanding, and Wiro Rakindo.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What kind of roles or projects are you open to?',
    answer:
      'I am open to remote AI Product Builder, Product Engineer, or Junior/Associate AI PM roles with early-stage startups and agencies, plus focused freelance MVP builds or redesigns.',
  },
  {
    question: 'Which time zones can you overlap with?',
    answer:
      'I am based in Indonesia (UTC+7). I comfortably overlap mornings with Europe/UK and Asia-Pacific teams, and work async-first with US teams via short Loom walkthroughs and clear written specs.',
  },
  {
    question: 'How do you use AI in your engineering workflow?',
    answer:
      'I treat AI as a fast collaborator under clear specs and guardrails. Critical logic, API keys, data privacy, and user-facing flows are verified with automated tests (Vitest/Playwright) and manual device checks before deployment.',
  },
  {
    question: 'Can you handle both design and implementation solo?',
    answer:
      'Yes. All three flagship products on this site (Pundia, Sanding, and Wiro Rakindo) were scoped, designed, built, and deployed end to end, from interface layout to backend integrations and live domains.',
  },
  {
    question: 'What is the fastest way to start a conversation?',
    answer:
      'Use the interactive brief builder on the Start page to pick your scope and timeline in under a minute, or email arifizzulmujahid@gmail.com directly with what you are building.',
  },
];
