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
    <div className="space-y-12">
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--color-hairline)] pb-6">
        {FILTERS.map((filter) => {
          const isActive = selected === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setSelected(filter)}
              aria-pressed={isActive}
              className={`min-h-[44px] px-5 font-mono-meta text-[12px] uppercase tracking-[0.12em] border transition-colors ${
                isActive
                  ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-void)]'
                  : 'border-[var(--color-hairline-strong)] bg-transparent text-[var(--color-ash)] hover:border-[var(--color-bone)] hover:text-[var(--color-bone)]'
              }`}
            >
              {filter}
            </button>
          );
        })}
        <span className="ml-auto font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
          Showing {visible.length} of {projects.length}
        </span>
      </div>

      <div className="space-y-10">
        {visible.map((project) => (
          <article
            key={project.slug}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-b border-[var(--color-hairline)] pb-12 items-center"
          >
            <div className="lg:col-span-6">
              <Link
                href={project.caseStudyPath}
                className="group block overflow-hidden border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] hover:border-[var(--color-brass)] transition-colors"
              >
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  width={1024}
                  height={640}
                  className="h-auto w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                {project.index} / {project.category} · {project.year}
              </p>
              <h2 className="font-display font-bold text-[clamp(2.8rem,5vw,4.5rem)] text-[var(--color-bone)]">
                {project.name}
                <span className="brass-dot">.</span>
              </h2>
              <p className="text-[17px] leading-[1.6] text-[var(--color-bone)]/90">
                {project.headline}
              </p>
              <p className="text-[15px] leading-[1.65] text-[var(--color-ash)]">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--color-hairline-strong)] px-3 py-1 font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[var(--color-ash)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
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
        ))}
      </div>
    </div>
  );
}
