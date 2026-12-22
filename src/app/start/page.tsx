import type { Metadata } from 'next';
import { ProjectBriefBuilder } from '@/components/ProjectBriefBuilder';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Start a Project | Arif Izzul',
  description:
    'Share your product goal, MVP scope, or remote role details with Arif Izzul in under a minute.',
  alternates: {
    canonical: '/start',
  },
  openGraph: {
    title: 'Start a Project | Arif Izzul',
    description:
      'Share your product goal, MVP scope, or remote role details with Arif Izzul in under a minute.',
    url: 'https://rifizul.xyz/start',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Start a Project | Arif Izzul',
    description:
      'Share your product goal, MVP scope, or remote role details with Arif Izzul in under a minute.',
  },
};

export default function StartPage() {
  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="w-full flex-1 px-6 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-24 editorial-guides"
      >
        <div className="space-y-14">
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--color-hairline)] pb-12">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                Takes about 60 seconds
              </p>
              <h1 className="font-display font-extrabold text-[clamp(3.6rem,8vw,7rem)] text-[var(--color-bone)]">
                Scope a build or role<span className="brass-dot">.</span>
              </h1>
            </div>
            <p className="lg:col-span-4 text-[16px] leading-[1.6] text-[var(--color-ash)]">
              Pick the closest options below. Your brief updates live in the summary panel and
              opens ready to send with zero spam or lock-in.
            </p>
          </header>

          <ProjectBriefBuilder />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
