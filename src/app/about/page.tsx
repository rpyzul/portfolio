import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { PRINCIPLES, PROFILE, TIMELINE } from '@/data/projects';

export const metadata: Metadata = {
  title: 'About | Arif Izzul',
  description:
    'Background, timeline, and product principles behind Arif Izzul, AI Product Builder.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About | Arif Izzul',
    description:
      'Background, timeline, and product principles behind Arif Izzul, AI Product Builder.',
    url: 'https://rifizul.xyz/about',
    type: 'profile',
  },
  twitter: {
    card: 'summary',
    title: 'About | Arif Izzul',
    description:
      'Background, timeline, and product principles behind Arif Izzul, AI Product Builder.',
  },
};

const CORE_STACK = [
  { group: 'Interface', items: 'React 19, Next.js, TypeScript, Tailwind CSS, Three.js' },
  { group: 'Mobile & Local', items: 'Capacitor 9, Dexie / IndexedDB, Java Android plugins' },
  { group: 'Backend & Data', items: 'Supabase PostgreSQL, Prisma ORM, Midtrans webhooks' },
  { group: 'AI & Guardrails', items: 'Gemini / LLM API routes, structured JSON validation, Vitest, Playwright' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main id="main-content" className="w-full flex-1">
        <section className="px-6 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-16 sm:pb-24 editorial-guides">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-[var(--color-hairline)] pb-14">
            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                About / {PROFILE.name}
              </p>
              <h1 className="font-display font-extrabold text-[clamp(3.6rem,8vw,7rem)] text-[var(--color-bone)]">
                It&apos;s about what ships<span className="brass-dot">.</span>
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-3 text-[15px] leading-[1.6] text-[var(--color-ash)]">
              <p>{PROFILE.role}</p>
              <p>{PROFILE.location}</p>
              <p className="text-[var(--color-bone)]">{PROFILE.availability}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-14">
            <div className="lg:col-span-4">
              <h2 className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                Background
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <p className="text-[20px] sm:text-[24px] leading-[1.45] text-[var(--color-bone)]">
                {PROFILE.bio}
              </p>
              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--color-ash)]">
                {PROFILE.longBio}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/work" className="btn-brass">
                  Inspect shipped work
                </Link>
                <Link href="/start" className="btn-outline">
                  Start a project brief
                </Link>
              </div>
            </div>
          </div>
        </section>

        <hr className="editorial-rule" />

        <section className="bg-[var(--color-surface)] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-12">
          <h2 className="font-display font-bold text-[clamp(2.8rem,5.4vw,4.8rem)] text-[var(--color-bone)]">
            Track so far<span className="brass-dot">.</span>
          </h2>
          <div className="divide-y divide-[var(--color-hairline-strong)] border-t border-b border-[var(--color-hairline-strong)]">
            {TIMELINE.map((entry) => (
              <div
                key={entry.period}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start"
              >
                <p className="md:col-span-3 font-mono-meta text-[12px] uppercase tracking-[0.14em] text-[var(--color-brass)] pt-1">
                  {entry.period}
                </p>
                <h3 className="md:col-span-4 font-display text-[36px] text-[var(--color-bone)]">
                  {entry.role}
                </h3>
                <p className="md:col-span-5 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-ash)]">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="editorial-rule" />

        <section className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-12">
          <h2 className="font-display font-bold text-[clamp(2.8rem,5.4vw,4.8rem)] text-[var(--color-bone)]">
            How I work<span className="brass-dot">.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="space-y-3 border-t border-[var(--color-hairline-strong)] pt-6"
              >
                <p className="font-mono-meta text-[12px] tracking-[0.14em] text-[var(--color-brass)]">
                  {item.number}
                </p>
                <h3 className="font-display text-[38px] text-[var(--color-bone)]">
                  {item.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-ash)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="editorial-rule" />

        <section className="bg-[var(--color-surface)] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-10">
          <h2 className="font-display font-bold text-[clamp(2.5rem,4.8vw,4rem)] text-[var(--color-bone)]">
            Tools I ship with<span className="brass-dot">.</span>
          </h2>
          <dl className="divide-y divide-[var(--color-hairline-strong)] border-t border-b border-[var(--color-hairline-strong)]">
            {CORE_STACK.map((row) => (
              <div
                key={row.group}
                className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 sm:gap-6 py-5"
              >
                <dt className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-brass)]">
                  {row.group}
                </dt>
                <dd className="text-[16px] sm:text-[17px] text-[var(--color-bone)]">
                  {row.items}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
