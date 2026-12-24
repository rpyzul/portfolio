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

interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string;
  relatedSlug: string;
}

interface SystemPillar {
  number: string;
  title: string;
  body: string;
  linkLabel: string;
  href: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface TimelineEntry {
  period: string;
  role: string;
  summary: string;
}

interface SocialLink {
  label: string;
  href: string;
}

export const PROFILE = {
  name: 'Arif Izzul',
  monogram: 'AI',
  role: 'Product Designer',
  location: 'Indonesia (UTC+7)',
  availability: 'Available for remote work',
  email: 'arifizzulmujahid@gmail.com',
  bio: 'Product designer with a background in UI/UX design (2022-2025) and B2B retail. I take ideas and business problems from scope to live web and Android products.',
  longBio:
    'From 2022 to 2025 I designed digital interfaces while running a B2B retail supply business. Working with shop owners and buyers taught me to cover the whole path: talk to users, write a short spec, design the interface, build it, and test it on shop phones.',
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
    headline: 'Offline bookkeeping for small shops.',
    summary:
      'An offline-first cash, stock, and customer credit app for small shop owners in Indonesia.',
    problem:
      'Small shop owners quit typical accounting apps because of confusing terms, slow data entry during rush hours, and unreliable mobile internet.',
    solution:
      'Pundia keeps data on the phone first, adds press-and-hold voice entry (PundiAssist) for fast logging, and backs up to the owner’s Google Drive.',
    outcomes: [
      'Voice entry and Google Drive backup designed for busy counter hours.',
      'Field-tested with shop owners via WhatsApp and covered by 143 automated checks.',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Capacitor 9', 'Dexie / IndexedDB', 'Java Plugins'],
    decisions: [
      {
        title: 'Voice entry for busy counters',
        body: 'Shop owners already use WhatsApp voice notes. PundiAssist borrows that press-and-hold gesture so logging a sale takes seconds.',
      },
      {
        title: 'Offline-first storage',
        body: 'Every sale, stock change, and credit entry saves on the phone without waiting for a server.',
      },
      {
        title: 'User-owned Google Drive backup',
        body: 'Owners restore from their own Google Drive after a phone is lost or upgraded. No mandatory cloud subscription.',
      },
      {
        title: 'Plain language and tested releases',
        body: 'Written for owners aged 30 to 55+, with everyday wording and larger text. 143 automated checks guard screens and copy before every build.',
      },
    ],
    technicalSnapshot: [
      { label: 'Platform', value: 'Android (Capacitor 9) + Website (pundia.my.id)' },
      { label: 'Core Stack', value: 'React 19, TypeScript, Tailwind CSS v4, Dexie / IndexedDB' },
      { label: 'Native Layer', value: '4 custom Java plugins (voice, Drive OAuth, biometrics, system UI)' },
      { label: 'Testing & CI', value: '143/143 Vitest tests across 20 suites + GitHub Actions APK/AAB builds' },
      { label: 'Stage', value: 'Private beta tested with shop owners via WhatsApp' },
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
    headline: 'Try-first wedding invitations with live preview.',
    summary:
      'A 6-step digital wedding invitation editor with 10 templates and flat pricing. No account needed to try.',
    problem:
      'Couples comparing invitation platforms hit a login wall before seeing how their own names, photos, and event details look on a mobile invite.',
    solution:
      'Sanding skips signup. Couples preview 10 templates with their own details, pay once through automated checkout, and share a private guest link.',
    outcomes: [
      'Couples preview their invitation on a phone before paying.',
      'Automated checkout, instant activation, and private guest links.',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Midtrans', 'Playwright & Vitest'],
    decisions: [
      {
        title: 'No-login try-first onboarding',
        body: 'Couples test all 10 templates with their own event details before making an account or paying.',
      },
      {
        title: '6-step phone-first editor',
        body: 'Split into focused mobile screens so a draft can be finished on a commute.',
      },
      {
        title: 'Automated checkout and activation',
        body: 'Midtrans webhooks activate invitations right after payment. Flat pricing, no manual invoices.',
      },
      {
        title: 'Private guest links',
        body: 'Couples control who can view event details and RSVP.',
      },
    ],
    technicalSnapshot: [
      { label: 'Platform', value: 'Full-stack Web Platform (sanding.web.id)' },
      { label: 'Editor Flow', value: '6-step guided builder with 10 mobile-first templates' },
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
    headline: 'Interactive 3D shelving for B2B buyers.',
    summary:
      'A 3D product site for a retail shelving supplier (5+ years, 700+ deliveries) with rack previews and a space estimator.',
    problem:
      'Buyers could not picture rack heights, layouts, and finishes from PDF price lists, so every order meant slow back-and-forth chats.',
    solution:
      'Buyers rotate 3D gondola racks, switch finishes, estimate room capacity, and send a structured quote request to WhatsApp.',
    outcomes: [
      'Buyers preview rack layouts and colors in the browser.',
      'Turns complex orders into ready-to-send WhatsApp quote requests.',
    ],
    stack: ['React 19', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Interactive Estimator'],
    decisions: [
      {
        title: '3D gondola preview in the browser',
        body: 'Buyers check geometry, dimensions, and finishes in the browser before asking for a quote.',
      },
      {
        title: 'Space estimator',
        body: 'Turns rough shop dimensions into practical rack counts so first-time owners avoid layout mistakes.',
      },
      {
        title: 'WhatsApp quote flow',
        body: 'The estimator compiles a clear itemized summary ready to send in one tap.',
      },
      {
        title: 'Track record beside the tool',
        body: 'Shows the business’s operating history (5+ years, 700+ deliveries) next to the configurator.',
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
    imageAlt: 'Wiro Rakindo homepage with an interactive 3D gondola rack viewer and estimator',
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
      'A short spec before any code: who it serves, what belongs in the MVP, and how we know it works.',
    deliverables: 'Problem framing, user flows, MVP scoping, product docs',
    relatedSlug: 'pundia',
  },
  {
    index: '(2)',
    title: 'Web Platforms',
    summary:
      'Full-stack Next.js and React sites with databases, checkout flows, and phone-first layouts.',
    deliverables: 'Next.js App Router, Supabase/Prisma, payment webhooks, Vercel deploy',
    relatedSlug: 'sanding',
  },
  {
    index: '(3)',
    title: 'Android & Offline-First',
    summary:
      'Mobile apps built for shop-floor conditions: local storage, voice input, and user-owned backups.',
    deliverables: 'Capacitor Android builds, IndexedDB/Dexie, native Java plugins',
    relatedSlug: 'pundia',
  },
  {
    index: '(4)',
    title: '3D & Interactive UI',
    summary:
      'Browser configurators that explain physical products instead of leaving buyers with PDFs.',
    deliverables: 'Three.js viewers, space estimators, scroll interactions',
    relatedSlug: 'wiro-rakindo',
  },
  {
    index: '(5)',
    title: 'Design & Delivery',
    summary:
      'Interface design and build in one pass, checked by automated tests and device runs before launch.',
    deliverables: 'UI design, component systems, Vitest/Playwright checks, release builds',
    relatedSlug: 'sanding',
  },
];

export const SYSTEM_PILLARS: SystemPillar[] = [
  {
    number: '01',
    title: 'Product',
    body: 'Every build starts from an operational problem. I separate what ships now from what waits for feedback.',
    linkLabel: 'How I work',
    href: '/about',
  },
  {
    number: '02',
    title: 'Interface',
    body: 'Grounded in UI/UX design (2022-2025). Clear hierarchy and tap-friendly mobile flows built for everyday users.',
    linkLabel: 'View work',
    href: '/work',
  },
  {
    number: '03',
    title: 'System',
    body: 'Clean backend boundaries, protected keys, automated Vitest/Playwright checks, and live deployments you can click.',
    linkLabel: 'Start a project',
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
      'Clear hierarchy, readable type, and smooth mobile flows for non-technical users.',
  },
  {
    number: '03',
    title: 'Safe by default',
    description:
      'Privacy, protected data, and reliable payments are planned from day one, not patched later.',
  },
  {
    number: '04',
    title: 'Ship and test with users',
    description:
      'Automated tests plus direct feedback from actual users before calling it done.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2022 to 2025',
    role: 'UI/UX Designer',
    summary:
      'Designed user flows, responsive websites, and mobile interfaces while learning what makes non-technical users trust a product.',
  },
  {
    period: 'Field Experience',
    role: 'B2B Retail Supply Operations',
    summary:
      'Worked with shop owners and retail buyers on bookkeeping, inventory, and store fixture quotes.',
  },
  {
    period: '2026',
    role: 'Product Designer',
    summary:
      'Scoped, designed, and built three live products end to end: Pundia, Sanding, and Wiro Rakindo.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What kind of roles or projects are you open to?',
    answer:
      'Remote product designer or product builder roles with startups and agencies, plus focused freelance MVP and redesign work.',
  },
  {
    question: 'Which time zones can you overlap with?',
    answer:
      'I am in Indonesia (UTC+7). Mornings overlap with Europe and Asia-Pacific; async updates work for US teams.',
  },
  {
    question: 'Do you use AI in your process?',
    answer:
      'As a drafting and coding aid. Specs, critical logic, keys, and privacy are checked by me and covered by automated tests.',
  },
  {
    question: 'Can you handle both design and implementation solo?',
    answer:
      'Yes. All three products on this site were scoped, designed, built, and deployed end to end.',
  },
  {
    question: 'What is the fastest way to start?',
    answer:
      'Use the brief builder on the Start page to pick your scope and timeline, or email arifizzulmujahid@gmail.com.',
  },
];
