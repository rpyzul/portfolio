'use client';

import Link from 'next/link';
import type { RefObject } from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS, SOCIAL_LINKS } from '@/data/projects';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const DRAWER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Start a project', href: '/start' },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SplitMenuDrawer({
  open,
  onClose,
  triggerRef,
}: {
  open: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}) {
  const [activePreview, setActivePreview] = useState(0);
  const [rendered, setRendered] = useState(open);
  const [entered, setEntered] = useState(false);
  const reduced = usePrefersReducedMotion();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  if (open && !rendered) {
    setRendered(true);
  }

  useEffect(() => {
    if (!open) {
      setEntered(false);
      if (!rendered) return;
      if (reduced) {
        setRendered(false);
        return;
      }
      const timer = window.setTimeout(() => setRendered(false), 340);
      return () => window.clearTimeout(timer);
    }
    if (!rendered) return;
    if (reduced) {
      setEntered(true);
      return;
    }
    const raf = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(raf);
  }, [open, rendered, reduced]);

  useLayoutEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    function getFocusable(): HTMLElement[] {
      const dialog = dialogRef.current;
      if (!dialog) return [];
      return Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null,
      );
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !dialogRef.current?.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !dialogRef.current?.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      const restoreTarget = triggerRef?.current ?? previouslyFocused;
      restoreTarget?.focus();
    };
  }, [open, onClose, triggerRef]);

  if (!rendered) return null;

  const preview = PROJECTS[activePreview] ?? PROJECTS[0];

  return (
    <div
      ref={dialogRef}
      id="site-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[120] grid grid-cols-1 lg:grid-cols-2 ${open ? '' : 'pointer-events-none'}`}
    >
      <div
        onClick={(event) => {
          if (!(event.target as HTMLElement).closest('button, a')) {
            onClose();
          }
        }}
        className="drawer-dark-panel relative hidden lg:flex flex-col justify-between overflow-hidden bg-[var(--color-void)] p-12 border-r border-[var(--color-hairline)]"
        data-open={entered ? 'true' : 'false'}
      >
        <div className="pointer-events-none absolute inset-0">
          <img
            key={preview.slug}
            src={preview.imageSrc}
            alt=""
            aria-hidden="true"
            width={1024}
            height={640}
            className="drawer-preview h-full w-full object-cover object-top opacity-25 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/50" />
        </div>

        <div className="relative z-10 flex items-center justify-between text-[12px] font-mono-meta uppercase tracking-[0.14em] text-[var(--color-ash)]">
          <span>{PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </div>

        <div key={preview.slug} className="drawer-preview relative z-10 space-y-6">
          <div className="space-y-2">
            <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
              Featured preview / {preview.index}
            </p>
            <p className="font-display text-[64px] text-[var(--color-bone)]">
              {preview.name}
            </p>
            <p className="max-w-[420px] text-[15px] leading-[1.6] text-[var(--color-ash)]">
              {preview.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((project, idx) => (
              <button
                key={project.slug}
                type="button"
                aria-pressed={idx === activePreview}
                onClick={() => setActivePreview(idx)}
                className={`min-h-[44px] px-4 text-[12px] font-mono-meta uppercase tracking-[0.1em] border transition-colors ${
                  idx === activePreview
                    ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-void)]'
                    : 'border-[var(--color-control-border)] text-[var(--color-bone)] hover:border-[var(--color-bone)]'
                }`}
              >
                {project.index} {project.name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[12px] font-mono-meta uppercase tracking-[0.14em] text-[var(--color-ash)]">
          <span>Spec, design.</span>
          <span>Build, ship.</span>
        </div>
      </div>

      <div
        className="surface-cream drawer-light-panel flex flex-col justify-between bg-[var(--color-cream)] text-[var(--color-ink)] p-6 sm:p-10 lg:p-14 overflow-y-auto"
        data-open={entered ? 'true' : 'false'}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
            Pages
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-[var(--color-ink)] px-4 text-[12px] font-mono-meta uppercase tracking-[0.12em] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)]"
          >
            <span>Close</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav aria-label="Drawer navigation" className="my-10 space-y-1">
          {DRAWER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="group flex min-h-[56px] items-baseline justify-between border-b border-[var(--color-ink)]/15 py-3 sm:py-4 transition-colors hover:border-[var(--color-ink)]"
            >
              <span className="font-display text-[clamp(3rem,7.5vw,5.5rem)] text-[var(--color-ink)] transition-[translate] duration-200 ease-[var(--ease-out)] group-hover:translate-x-2">
                {item.label}
                <span className="text-[var(--color-brass-deep)]">.</span>
              </span>
              <span
                aria-hidden="true"
                className="font-mono-meta text-[14px] text-[var(--color-ink-muted)] opacity-0 transition-opacity group-hover:opacity-100"
              >
                Open
              </span>
            </Link>
          ))}
        </nav>

        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-1">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                Get in touch
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center text-[16px] sm:text-[18px] font-medium text-[var(--color-ink)] underline underline-offset-4 hover:opacity-70 break-all"
              >
                {PROFILE.email}
              </a>
            </div>
            <Link href="/start" onClick={onClose} className="btn-ink">
              Start a brief
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-2 gap-y-2 border-t border-[var(--color-ink)]/15 pt-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 font-mono-meta text-[12px] uppercase tracking-[0.1em] text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
