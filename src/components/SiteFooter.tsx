'use client';

import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { PROFILE, PROJECTS, SOCIAL_LINKS } from '@/data/projects';

export function SiteFooter() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer
      id="contact"
      className="relative z-[80] border-t border-[var(--color-hairline-strong)] bg-[var(--color-void)] shadow-[0_-24px_64px_rgba(0,0,0,0.85)] px-6 sm:px-10 lg:px-14 pt-20 pb-12"
    >
      <div className="space-y-16">
        {/* Top Row: Monogram + Ready to build */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-[var(--color-hairline-strong)] text-center">
              <span className="font-display text-[30px] leading-none text-[var(--color-bone)]">
                {PROFILE.monogram}
                <span className="brass-dot">.</span>
              </span>
            </div>
            <p className="max-w-[340px] text-[14px] leading-[1.6] text-[var(--color-ash)]">
              {PROFILE.bio}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
              Ready to build?
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="block font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.95] text-[var(--color-bone)] transition-colors hover:text-[var(--color-brass)] break-all"
            >
              {PROFILE.email}
            </a>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/start" className="btn-brass">
                Start a project brief
              </Link>
              <CopyEmailButton />
            </div>
          </div>
        </div>

        {/* Middle Row: Columns grounded in real routes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 border-t border-[var(--color-hairline)] pt-12">
          <div className="space-y-4">
            <h2 className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
              Site
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link href="/" className="text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors">
                  All work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/start" className="text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors">
                  Start a project
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
              Case Studies
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={project.caseStudyPath}
                    className="text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
              Network
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-bone)] hover:text-[var(--color-brass)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col gap-3">
            <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] px-5 py-4">
              <p className="font-display text-[32px] leading-none text-[var(--color-bone)]">
                SPEC, DESIGN<span className="brass-dot">.</span>
              </p>
            </div>
            <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] px-5 py-4">
              <p className="font-display text-[32px] leading-none text-[var(--color-bone)]">
                BUILD, SHIP<span className="brass-dot">.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top (inline, never overlaps CTAs) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--color-hairline)] pt-8 text-[12px] font-mono-meta uppercase tracking-[0.1em] text-[var(--color-ash)]">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 self-start sm:self-auto border border-[var(--color-hairline-strong)] px-4 text-[var(--color-bone)] transition-colors hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
