import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="w-full flex-1 px-6 sm:px-10 lg:px-14 pt-32 sm:pt-40 pb-24 flex flex-col justify-center"
      >
        <div className="max-w-[680px] space-y-6">
          <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            404
          </p>
          <h1 className="font-display font-extrabold text-[clamp(3.2rem,8vw,6.4rem)] text-[var(--color-bone)]">
            Page not found
          </h1>
          <p className="max-w-[520px] text-[16px] sm:text-[17px] leading-[1.65] text-[var(--color-ash)]">
            This page does not exist or has moved. Go home or view work.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/" className="btn-brass">
              Back home
            </Link>
            <Link href="/work" className="btn-outline">
              View work
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
