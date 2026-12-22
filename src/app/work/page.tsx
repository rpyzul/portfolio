import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { WorkFilterGrid } from '@/components/WorkFilterGrid';
import { PROJECTS } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Work | Arif Izzul',
  description: 'Selected shipped products: Pundia, Sanding, and Wiro Rakindo.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Work | Arif Izzul',
    description: 'Selected shipped products: Pundia, Sanding, and Wiro Rakindo.',
    url: 'https://rifizul.xyz/work',
    type: 'website',
    images: [{ url: '/images/pundia.png', width: 1024, height: 640, alt: 'Pundia product preview' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Work | Arif Izzul',
    description: 'Selected shipped products: Pundia, Sanding, and Wiro Rakindo.',
    images: ['/images/pundia.png'],
  },
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="w-full flex-1 pt-28 sm:pt-36 pb-20 px-6 sm:px-10 lg:px-14 editorial-guides"
      >
        <div className="space-y-16">
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--color-hairline)] pb-12">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                Archive / 03 shipped products
              </p>
              <h1 className="font-display font-extrabold text-[clamp(3.6rem,8vw,7rem)] text-[var(--color-bone)]">
                Not just mockups<span className="brass-dot">.</span>
                <br />
                Live software<span className="brass-dot">.</span>
              </h1>
            </div>
            <p className="lg:col-span-4 text-[16px] leading-[1.6] text-[var(--color-ash)]">
              Every project here is deployed, clickable, and built to solve a real operational
              problem for everyday buyers or shop owners.
            </p>
          </header>

          <WorkFilterGrid projects={PROJECTS} />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
