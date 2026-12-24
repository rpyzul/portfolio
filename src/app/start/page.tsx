import type { Metadata } from 'next';
import { ProjectBriefBuilder } from '@/components/ProjectBriefBuilder';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Start a Project | Arif Izzul',
  description:
    'Share your product goal, MVP scope, or role details with Arif Izzul.',
  alternates: {
    canonical: '/start',
  },
  openGraph: {
    title: 'Start a Project | Arif Izzul',
    description:
      'Share your product goal, MVP scope, or role details with Arif Izzul.',
    url: 'https://rifizul.xyz/start',
    type: 'website',
    images: [
      {
        url: '/images/og-home.png',
        width: 1200,
        height: 630,
        alt: 'Arif Izzul, Product Designer: Idea to launch',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Start a Project | Arif Izzul',
    description:
      'Share your product goal, MVP scope, or role details with Arif Izzul.',
    images: ['/images/og-home.png'],
  },
};

export default function StartPage() {
  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="w-full flex-1 px-6 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-24"
      >
        <div className="space-y-14">
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--color-hairline)] pb-12">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="font-display font-extrabold text-[clamp(3.6rem,8vw,7rem)] text-[var(--color-bone)]">
                Start a project
              </h1>
            </div>
            <p className="lg:col-span-4 text-[16px] leading-[1.6] text-[var(--color-ash)]">
              Pick the closest options. The summary updates as you go and opens in your email app.
            </p>
          </header>

          <ProjectBriefBuilder />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
