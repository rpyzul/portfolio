'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-[var(--color-void-black)] text-[var(--color-bone-white)] px-6 sm:px-12 py-24 flex flex-col justify-center gap-6">
      <h1 className="text-[35px] font-normal tracking-[-0.02em]">
        Something went wrong.
      </h1>
      <p className="max-w-lg text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
        The page hit an unexpected error. Try reloading or return to the homepage.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={reset} className="opx-pill">
          Try again
        </button>
        <Link href="/" className="opx-pill-muted">
          Back home
        </Link>
      </div>
    </main>
  );
}
