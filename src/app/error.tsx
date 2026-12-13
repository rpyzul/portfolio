'use client';

import Link from 'next/link';

export default function RouteError({ reset }: { reset: () => void }) {
  return (
    <main className="min-h-screen bg-[var(--bg)] px-4 py-12 text-[var(--ink)] flex items-center justify-center">
      <section className="w-full max-w-md rounded-[10px] border border-[var(--border-control)] bg-[var(--surface)] p-6 space-y-4">
        <h1 className="font-display text-2xl font-semibold text-[var(--ink)]">
          Something went wrong
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          An unexpected rendering error occurred. Try reloading the page or
          returning to the portfolio home view.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="min-h-[44px] rounded-[6px] bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors duration-150"
          >
            Try again
          </button>
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
