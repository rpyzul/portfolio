export interface PortfolioProject {
  index: string;
  slug: string;
  featured?: boolean;
  name: string;
  category: string;
  summary: string;
  outcomes: string[];
  imageSrc: string;
  imageAlt: string;
  liveUrl: string;
  liveLabel: string;
  caseStudyPath?: string;
}

export interface WorkPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const PROFILE = {
  name: 'Arif Izzul',
  role: 'AI Product Builder',
  location: 'Indonesia (UTC+7)',
  availability: 'Open to Global Remote',
  email: 'arifizzulmujahid@gmail.com',
  bio: 'With a background in UI/UX design (2022-2025) and B2B retail, I use AI workflows to go from idea and spec to live web and Android products.',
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
    category: 'Android App & Voice POS',
    summary:
      'An offline-first cash, stock, and customer credit app built for small shop owners in Indonesia.',
    outcomes: [
      'Press-and-hold voice entry and personal Google Drive backup designed for busy counter hours.',
      'Field-tested with real shop owners via WhatsApp and protected by 143 automated checks.',
    ],
    imageSrc: '/images/pundia.png',
    imageAlt: 'Pundia website showing voice entry card, mobile cash ledger, and WhatsApp receipt preview',
    liveUrl: 'https://pundia.my.id',
    liveLabel: 'Visit live site',
    caseStudyPath: '/pundia',
  },
  {
    index: '02',
    slug: 'sanding',
    name: 'Sanding',
    category: 'Web Platform',
    summary:
      'A 6-step, no-login digital wedding invitation editor with 10 curated templates and flat pricing.',
    outcomes: [
      'Couples build and preview on their phone before paying.',
      'Automated online checkout, instant activation, and privacy-first guest links.',
    ],
    imageSrc: '/images/sanding.png',
    imageAlt: 'Sanding homepage showing the wedding invitation editor preview and mobile mockup',
    liveUrl: 'https://sanding.web.id',
    liveLabel: 'Visit live site',
  },
  {
    index: '03',
    slug: 'wiro-rakindo',
    name: 'Wiro Rakindo',
    category: '3D B2B Storefront',
    summary:
      'An interactive retail shelving website (5+ years, 700+ deliveries) with 3D previews and a store space estimator.',
    outcomes: [
      'Helps minimarket buyers preview rack layouts and colors online.',
      'Turns complex B2B orders into ready-to-send WhatsApp quotation requests.',
    ],
    imageSrc: '/images/wiro-rakindo.png',
    imageAlt: 'Wiro Rakindo homepage featuring an interactive 3D gondola rack viewer and estimator',
    liveUrl: 'https://wirorakindo.com',
    liveLabel: 'Visit live site',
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
