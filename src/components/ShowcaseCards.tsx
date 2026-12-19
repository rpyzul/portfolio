'use client';

import Link from 'next/link';
import type { PointerEvent } from 'react';
import { useState } from 'react';
import type { PortfolioProject } from '@/data/projects';

function TiltProjectCard({ project, large = false }: { project: PortfolioProject; large?: boolean }) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) translateZ(0)');

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTransform(`rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateZ(6px)`);
  }

  function handleLeave() {
    setTransform('rotateX(0deg) rotateY(0deg) translateZ(0)');
  }

  return (
    <div
      className="perspective-stage"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <Link
        href={project.caseStudyPath}
        style={{ transform }}
        className="group block h-full border border-[var(--color-hairline)] bg-[var(--color-surface)] card-3d hover:border-[var(--color-brass)]"
      >
        <div className={`relative overflow-hidden bg-[var(--color-void)] ${large ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            width={1024}
            height={640}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505]/90 to-transparent" />
          <span className="absolute left-4 top-4 bg-[var(--color-void)]/85 border border-[var(--color-hairline-strong)] px-2.5 py-1 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-brass)]">
            {project.index} / {project.filterGroup}
          </span>
        </div>

        <div className="flex flex-col justify-between gap-4 p-6 sm:p-7">
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] text-[var(--color-bone)] group-hover:text-[var(--color-brass)] transition-colors">
                {project.name}
                <span className="brass-dot">.</span>
              </h3>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
                {project.year}
              </span>
            </div>
            <p className="text-[15px] leading-[1.6] text-[var(--color-ash)]">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-hairline)] pt-4 text-[12px] font-mono-meta uppercase tracking-[0.1em]">
            <span className="text-[var(--color-bone)]">{project.category}</span>
            <span className="text-[var(--color-brass)]">View case study</span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export function ShowcaseCards({ projects }: { projects: PortfolioProject[] }) {
  const [first, ...rest] = projects;

  return (
    <div className="space-y-6">
      {first ? <TiltProjectCard project={first} large /> : null}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rest.map((project) => (
          <TiltProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
