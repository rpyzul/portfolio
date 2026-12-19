'use client';

import Link from 'next/link';
import type { PointerEvent } from 'react';
import { useState } from 'react';
import { MotionReveal } from '@/components/MotionPrimitives';
import type { PortfolioProject } from '@/data/projects';

function CompactProjectCard({ project, delayMs }: { project: PortfolioProject; delayMs: number }) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) translateZ(0)');

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateZ(6px)`,
    );
  }

  function handleLeave() {
    setTransform('rotateX(0deg) rotateY(0deg) translateZ(0)');
  }

  const domainLabel = project.liveUrl.replace(/^https?:\/\//, '');

  return (
    <MotionReveal variant="scale" delayMs={delayMs} className="h-full">
      <div
        className="perspective-stage h-full"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <article
          style={{ transform }}
          className="group flex h-full flex-col justify-between border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] card-3d hover:border-[var(--color-brass)] active:scale-[0.985]"
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-hairline)] bg-[var(--color-void)] px-4 py-2.5 font-mono-meta text-[11px] uppercase tracking-[0.1em]">
              <span className="text-[var(--color-brass)]">
                {project.index} / {project.filterGroup}
              </span>
              <span className="text-[var(--color-ash)] truncate">{domainLabel}</span>
            </div>

            <Link href={project.caseStudyPath} className="block p-4 pb-0">
              <div className="overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-void)] aspect-[16/10]">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  width={1024}
                  height={640}
                  fetchPriority={project.featured ? 'high' : 'auto'}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
              </div>
            </Link>

            <div className="space-y-2.5 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[38px] leading-none text-[var(--color-bone)] group-hover:text-[var(--color-brass)] transition-colors">
                  <Link href={project.caseStudyPath}>
                    {project.name}
                    <span className="brass-dot">.</span>
                  </Link>
                </h3>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
                  {project.year}
                </span>
              </div>
              <p className="text-[14px] leading-[1.6] text-[var(--color-ash)]">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--color-hairline)] px-5 sm:px-6 py-3.5 text-[12px] font-mono-meta uppercase tracking-[0.1em]">
            <Link
              href={project.caseStudyPath}
              className="inline-flex min-h-[36px] items-center text-[var(--color-brass)] transition-transform duration-200 group-hover:translate-x-0.5 hover:underline underline-offset-4"
            >
              Case study
            </Link>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center text-[var(--color-ash)] hover:text-[var(--color-bone)] transition-colors"
            >
              Live site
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
        <CompactProjectCard key={project.slug} project={project} delayMs={idx * 90} />
      ))}
    </div>
  );
}
