'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] px-6 sm:px-10 lg:px-14 pt-32 sm:pt-40 pb-24 flex flex-col justify-center"
    >
      <div className="max-w-[680px] space-y-6">
        <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
          Error
        </p>
        <h1 className="font-display font-extrabold text-[clamp(3rem,7vw,5.6rem)] text-[var(--color-bone)]">
          Something went wrong
        </h1>
        <p className="max-w-lg text-[16px] sm:text-[18px] leading-[1.65] text-[var(--color-ash)]">
          This view hit an unexpected error. Try again or go back home.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button type="button" onClick={reset} className="btn-brass">
            Try again
          </button>
          <Link href="/" className="btn-outline">
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
