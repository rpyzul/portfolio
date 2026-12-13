'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/projects';

export function SiteHeader() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === 'dark' || current === 'light') {
      setTheme(current);
    }
  }, []);

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('arifizzul-portfolio-theme', next);
    } catch {
      // Ignore blocked storage
    }
  }

  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
        >
          {PROFILE.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          <Link
            href="/#work"
            className="min-h-[44px] inline-flex items-center rounded-[6px] px-3 py-2 text-sm font-medium text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] transition-colors duration-150"
          >
            Work
          </Link>
          <Link
            href="/pundia"
            className="min-h-[44px] inline-flex items-center rounded-[6px] px-3 py-2 text-sm font-medium text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] transition-colors duration-150"
          >
            Pundia
          </Link>
          <Link
            href="/#contact"
            className="min-h-[44px] inline-flex items-center rounded-[6px] px-3 py-2 text-sm font-medium text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] transition-colors duration-150"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === 'dark'}
            className="min-h-[44px] rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-3 py-2 text-xs sm:text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </nav>
      </div>
    </header>
  );
}
