'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ScrollProgressRail } from '@/components/ScrollProgressRail';
import { SplitMenuDrawer } from '@/components/SplitMenuDrawer';
import { PROFILE } from '@/data/projects';

const SECTION_LABELS: Record<string, string> = {
  work: '01 / Selected Work',
  capabilities: '02 / Capabilities',
  system: '03 / System',
  builder: '04 / The Builder',
  faq: '05 / FAQ',
};

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 36);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = Object.keys(SECTION_LABELS);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const centerText = activeSection
    ? SECTION_LABELS[activeSection]
    : `${PROFILE.role} · ${PROFILE.location}`;

  return (
    <>
      <ScrollProgressRail />

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--color-void)]/92 backdrop-blur-md border-b border-[var(--color-hairline)]'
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

          <p
            key={centerText}
            className="hidden md:block font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-ash)] transition-opacity duration-300"
          >
            {activeSection ? (
              <span className="text-[var(--color-brass)]">{centerText}</span>
            ) : (
              centerText
            )}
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
