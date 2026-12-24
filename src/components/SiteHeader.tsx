'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollProgressRail } from '@/components/ScrollProgressRail';
import { SplitMenuDrawer } from '@/components/SplitMenuDrawer';
import { PROFILE } from '@/data/projects';
import { subscribeResize, subscribeScroll } from '@/lib/viewportEvents';

const SECTION_LABELS: Record<string, string> = {
  work: '01 / Selected Work',
  capabilities: '02 / Capabilities',
  system: '03 / System',
  builder: '04 / The Builder',
  faq: '05 / FAQ',
  contact: '06 / Contact',
};

const SECTION_IDS = Object.keys(SECTION_LABELS);

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const trackedSections = SECTION_IDS.map((id) => ({
      id,
      el: document.getElementById(id),
    })).filter((entry): entry is { id: string; el: HTMLElement } => entry.el !== null);

    let rafId = 0;

    function computeState() {
      rafId = 0;
      const sy = window.scrollY;
      setScrolled((prev) => {
        const next = sy > 36;
        return prev === next ? prev : next;
      });

      if (trackedSections.length === 0) {
        return;
      }

      if (sy < window.innerHeight * 0.42) {
        setActiveSection((prev) => (prev === '' ? prev : ''));
        return;
      }

      // Check un-sticky flow anchors so sticky layered sections report monotonic scroll order.
      const triggerY = window.innerHeight * 0.42;
      const nearBottom =
        window.innerHeight + sy >= document.documentElement.scrollHeight - 48;

      let current = '';
      for (const { id, el } of trackedSections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }
      if (nearBottom && trackedSections.some((entry) => entry.id === 'contact')) {
        current = 'contact';
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    }

    function onViewportChange() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeState);
      }
    }

    computeState();
    const unsubScroll = subscribeScroll(onViewportChange);
    const unsubResize = subscribeResize(onViewportChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubScroll();
      unsubResize();
    };
  }, []);

  const centerText = activeSection
    ? SECTION_LABELS[activeSection]
    : `${PROFILE.role} · ${PROFILE.location}`;

  return (
    <>
      <a href="#main-content" className="skip-link btn-brass">
        Skip to main content
      </a>

      <ScrollProgressRail />

      <header className="fixed inset-x-0 top-0 z-[100] bg-gradient-to-b from-[#050505]/85 to-transparent">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 border-b border-[var(--color-hairline)] bg-[var(--color-void)]/92 backdrop-blur-md transition-opacity duration-200 ease-[var(--ease-out)] ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="relative flex h-[72px] w-full items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-[14px] font-semibold tracking-[0.08em] uppercase text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors"
          >
            <span className="font-display text-[26px] leading-none tracking-[0.01em]">
              {PROFILE.name}
              <span className="brass-dot">.</span>
            </span>
          </Link>

          <p className="hidden lg:block whitespace-nowrap font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
            {activeSection ? (
              <span className="text-[var(--color-brass)]">{centerText}</span>
            ) : (
              centerText
            )}
          </p>

          <nav aria-label="Primary" className="flex shrink-0 items-center gap-3">
            <Link
              href="/start"
              className="hidden sm:inline-flex min-h-[44px] items-center whitespace-nowrap px-4 text-[12px] font-mono-meta uppercase tracking-[0.1em] text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors"
            >
              Start a project
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2.5 whitespace-nowrap border border-[var(--color-control-border)] bg-[var(--color-void)]/80 px-4 text-[12px] font-mono-meta uppercase tracking-[0.12em] text-[var(--color-bone)] transition-colors hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
            >
              <span>Menu</span>
              <span aria-hidden="true" className="flex flex-col gap-[4px]">
                <span className="block h-[1.5px] w-4 bg-current" />
                <span className="block h-[1.5px] w-4 bg-current" />
              </span>
            </button>
          </nav>
        </div>
      </header>

      <SplitMenuDrawer open={menuOpen} onClose={handleClose} triggerRef={menuButtonRef} />
    </>
  );
}
