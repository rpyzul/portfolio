'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { PortfolioProject } from '@/data/projects';

const FILTERS = ['All', 'Android', 'Web Platform', '3D B2B'] as const;
type FilterOption = (typeof FILTERS)[number];

export function WorkFilterGrid({ projects }: { projects: PortfolioProject[] }) {
  const [selected, setSelected] = useState<FilterOption>('All');

  const visible =
    selected === 'All'
      ? projects
      : projects.filter((project) => project.filterGroup === selected);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--color-hairline)] pb-6">
        {FILTERS.map((filter) => {
          const isActive = selected === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setSelected(filter)}
              aria-pressed={isActive}
              className={`min-h-[44px] min-w-[44px] px-5 font-mono-meta text-[12px] uppercase tracking-[0.12em] border transition-colors ${
                isActive
                  ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-void)]'
                  : 'border-[var(--color-control-border)] bg-transparent text-[var(--color-ash)] hover:border-[var(--color-bone)] hover:text-[var(--color-bone)]'
              }`}
            >
              {filter}
            </button>
          );
        })}
        <span
          aria-live="polite"
          className="ml-auto font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-ash)]"
        >
          Showing {visible.length} of {projects.length}
        </span>
      </div>

      <div className="divide-y divide-[var(--color-hairline)]">
        {visible.map((project, idx) => {
          const domainLabel = project.liveUrl.replace(/^https?:\/\//, '');
          return (
            <article
              key={project.slug}
              className="filter-item grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-10 sm:py-12 items-center"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="lg:col-span-5">
                <Link
                  href={project.caseStudyPath}
                  className="group block max-w-[460px] border border-[var(--color-control-border)] bg-[var(--color-surface)] hover:border-[var(--color-brass)] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--color-hairline)] bg-[var(--color-void)] px-3.5 py-2 font-mono-meta text-[10px] uppercase tracking-[0.1em] text-[var(--color-ash)]">
                    <span className="text-[var(--color-brass)]">{project.index}</span>
                    <span>{domainLabel}</span>
                  </div>
                  <div className="p-3 bg-[var(--color-surface)]">
                    <div className="overflow-hidden border border-[var(--color-hairline)] aspect-[16/10] bg-[var(--color-void)]">
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        width={1024}
                        height={640}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover object-top [@media(hover:hover)]:grayscale transition-[scale,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-focus-within:grayscale-0 [@media(hover:hover)]:group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </Link>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                  {project.category} · {project.year}
                </p>
                <h2 className="font-display font-bold text-[clamp(2.6rem,4.6vw,4.1rem)] text-[var(--color-bone)]">
                  {project.name}
                  <span className="brass-dot">.</span>
                </h2>
                <p className="text-[17px] leading-[1.55] text-[var(--color-bone)]/90">
                  {project.headline}
                </p>
                <p className="max-w-[600px] text-[15px] leading-[1.65] text-[var(--color-ash)]">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--color-hairline-strong)] px-2.5 py-1 font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--color-ash)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href={project.caseStudyPath} className="btn-brass">
                    Read case study
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    {project.liveLabel}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
