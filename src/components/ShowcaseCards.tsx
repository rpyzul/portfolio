'use client';

import Link from 'next/link';
import type { PointerEvent } from 'react';
import { useRef } from 'react';
import { MotionReveal } from '@/components/MotionPrimitives';
import type { PortfolioProject } from '@/data/projects';

function CompactProjectCard({
  project,
  delayMs,
  featuredTabletSpan,
}: {
  project: PortfolioProject;
  delayMs: number;
  featuredTabletSpan: boolean;
}) {
  const articleRef = useRef<HTMLElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width;
    const ry = (event.clientY - rect.top) / rect.height;
    const x = rx - 0.5;
    const y = ry - 0.5;

    if (articleRef.current) {
      articleRef.current.style.transform = `rotateX(${(-y * 5.8).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateZ(10px)`;
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = '1';
      spotRef.current.style.background = `radial-gradient(360px circle at ${(rx * 100).toFixed(1)}% ${(ry * 100).toFixed(1)}%, rgba(212,169,85,0.11), transparent 62%)`;
    }
  }

  function handleLeave() {
    if (articleRef.current) {
      articleRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = '0';
    }
  }

  const domainLabel = project.liveUrl.replace(/^https?:\/\//, '');

  return (
    <MotionReveal
      variant="scale"
      delayMs={delayMs}
      className={`h-full ${featuredTabletSpan ? 'md:col-span-2 lg:col-span-1' : ''}`}
      innerClassName="h-full"
    >
      <div
        className="perspective-stage h-full"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <article
          ref={articleRef}
          className="group relative flex h-full flex-col justify-between overflow-hidden border border-[var(--color-control-border)] bg-[#070709] card-3d hover:border-[var(--color-brass)] hover:shadow-[0_24px_56px_rgba(0,0,0,0.65)] active:scale-[0.985]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />

          <div
            ref={spotRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            style={{ opacity: 0 }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-hairline)] bg-[var(--color-void)] px-4 py-2.5 font-mono-meta text-[11px] uppercase tracking-[0.1em]">
              <span className="text-[var(--color-brass)]">
                {project.index} / {project.filterGroup}
              </span>
              <span className="text-[var(--color-ash)] truncate transition-colors group-hover:text-[var(--color-bone)]">
                {domainLabel}
              </span>
            </div>

            <Link href={project.caseStudyPath} className="block p-4 pb-0">
              <div className="relative overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-void)] aspect-[16/10] transition-colors duration-300 group-hover:border-[var(--color-brass)]/50">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  width={1024}
                  height={640}
                  loading="lazy"
                  className="h-full w-full object-cover object-top [@media(hover:hover)]:grayscale transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-focus-within:grayscale-0 [@media(hover:hover)]:group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            </Link>

            <div className="space-y-2.5 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[38px] leading-none text-[var(--color-bone)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-brass)]">
                  <Link href={project.caseStudyPath} className="inline-flex min-h-[44px] items-center">
                    {project.name}
                    <span className="brass-dot">.</span>
                  </Link>
                </h3>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
                  {project.year}
                </span>
              </div>
              <p className="text-[14px] leading-[1.6] text-[var(--color-ash)] transition-colors group-hover:text-[var(--color-bone)]/85">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-3 border-t border-[var(--color-hairline)] px-5 sm:px-6 py-2.5 text-[12px] font-mono-meta uppercase tracking-[0.1em]">
            <Link
              href={project.caseStudyPath}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 text-[var(--color-brass)] transition-transform duration-200 group-hover:translate-x-1 hover:underline underline-offset-4"
            >
              <span>Case study</span>
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center text-[var(--color-ash)] hover:text-[var(--color-bone)] transition-colors"
            >
              Live site ↗
            </a>
          </div>
        </article>
      </div>
    </MotionReveal>
  );
}

export function ShowcaseCards({ projects }: { projects: PortfolioProject[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, idx) => (
        <CompactProjectCard
          key={project.slug}
          project={project}
          delayMs={idx * 90}
          featuredTabletSpan={idx === 0}
        />
      ))}
    </div>
  );
}
