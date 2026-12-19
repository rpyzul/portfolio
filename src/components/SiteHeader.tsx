'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SplitMenuDrawer } from '@/components/SplitMenuDrawer';
import { PROFILE } from '@/data/projects';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 36);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[var(--color-void)]/90 backdrop-blur-md border-b border-[var(--color-hairline)]'
            : 'bg-gradient-to-b from-[#050505]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="flex h-[72px] w-full items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold tracking-[0.08em] uppercase text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors"
          >
            <span className="font-display text-[26px] leading-none tracking-[0.01em]">
              {PROFILE.name}
              <span className="brass-dot">.</span>
            </span>
          </Link>

          <p className="hidden md:block font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
            {PROFILE.role} · {PROFILE.location}
          </p>

          <div className="flex items-center gap-3">
            <Link
              href="/start"
              className="hidden sm:inline-flex min-h-[44px] items-center px-4 text-[12px] font-mono-meta uppercase tracking-[0.1em] text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors"
            >
              Start a project
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--color-hairline-strong)] bg-[var(--color-void)]/80 px-4 text-[12px] font-mono-meta uppercase tracking-[0.12em] text-[var(--color-bone)] transition-colors hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
            >
              <span>Menu</span>
              <span aria-hidden="true" className="flex flex-col gap-[4px]">
                <span className="block h-[1.5px] w-4 bg-current" />
                <span className="block h-[1.5px] w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <SplitMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
