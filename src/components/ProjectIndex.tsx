'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MagneticPill } from '@/components/MagneticPill';
import type { PortfolioProject } from '@/data/projects';

interface ProjectIndexProps {
  projects: PortfolioProject[];
}

export function ProjectIndex({ projects }: ProjectIndexProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const previewRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0, nx: 0, ny: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0, nx: 0, ny: 0 });

  const activeHover = projects.find((project) => project.slug === hoveredSlug) ?? null;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    function tick() {
      const t = pointerTarget.current;
      const c = pointerCurrent.current;

      c.x += (t.x - c.x) * 0.14;
      c.y += (t.y - c.y) * 0.14;
      c.nx += (t.nx - c.nx) * 0.12;
      c.ny += (t.ny - c.ny) * 0.12;

      const card = previewRef.current;
      if (card) {
        const rotateY = c.nx * 14;
        const rotateX = -c.ny * 10;
        card.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) translate(-50%, -50%) perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      }

      const sheen = sheenRef.current;
      if (sheen) {
        const sx = 50 + c.nx * 35;
        const sy = 50 + c.ny * 35;
        sheen.style.background = `radial-gradient(circle at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 60%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    // Offset slightly right of cursor so title stays readable
    const offsetX = Math.min(Math.max(x + 190, 240), Math.max(rect.width - 240, 240));
    const offsetY = Math.min(Math.max(y, 120), Math.max(rect.height - 120, 120));

    pointerTarget.current = {
      x: offsetX,
      y: offsetY,
      nx: (event.clientX / window.innerWidth - 0.5) * 2,
      ny: (event.clientY / window.innerHeight - 0.5) * 2,
    };
  }

  function handleToggle(slug: string) {
    setExpandedSlug((current) => (current === slug ? null : slug));
  }

  return (
    <div
      className="relative"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredSlug(null)}
    >
      {/* Floating 3D Hover Preview Card (desktop pointer only, max 460px keeps 1024px PNG razor-sharp) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-0 left-0 z-20 w-[440px] overflow-hidden border border-[rgba(255,255,255,0.22)] bg-[var(--color-surface-black)] will-change-transform transition-opacity duration-200"
        style={{
          opacity: activeHover && expandedSlug !== activeHover.slug ? 1 : 0,
          boxShadow: '0 28px 80px rgba(0, 0, 0, 0.72)',
        }}
      >
        {activeHover && (
          <div className="relative">
            <img
              src={activeHover.imageSrc}
              alt=""
              width={1024}
              height={640}
              className="w-full h-auto aspect-[16/10] object-cover object-top block"
            />
            <div ref={sheenRef} className="pointer-events-none absolute inset-0" />
            <div className="flex items-center justify-between border-t border-[var(--color-charcoal-hairline)] bg-[var(--color-void-black)] px-4 py-2.5 text-[13px] text-[var(--color-ash-gray)]">
              <span className="text-[var(--color-bone-white)]">{activeHover.name}</span>
              <span>Click to open</span>
            </div>
          </div>
        )}
      </div>

      {/* Minimalist Typographic Rows */}
      <ul className="border-t border-[var(--color-charcoal-hairline)] divide-y divide-[var(--color-charcoal-hairline)]">
        {projects.map((project) => {
          const isExpanded = expandedSlug === project.slug;
          const isDimmed = hoveredSlug !== null && hoveredSlug !== project.slug;

          return (
            <li
              key={project.slug}
              onPointerEnter={() => setHoveredSlug(project.slug)}
              className="transition-opacity duration-200"
              style={{ opacity: isDimmed ? 0.34 : 1 }}
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => handleToggle(project.slug)}
                className="group w-full text-left py-8 sm:py-11 flex items-baseline justify-between gap-6 transition-colors duration-150"
              >
                <div className="flex items-baseline gap-5 sm:gap-10 min-w-0">
                  <span className="text-[14px] sm:text-[15px] text-[var(--color-ash-gray)] tabular-nums shrink-0">
                    {project.index}
                  </span>
                  <span
                    className="font-normal tracking-[-0.03em] text-[var(--color-bone-white)] transition-transform duration-300 ease-out group-hover:translate-x-3"
                    style={{ fontSize: 'clamp(2rem, 5.2vw, 4.6rem)', lineHeight: 1.05 }}
                  >
                    {project.name}
                  </span>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                  <span className="hidden sm:inline text-[15px] text-[var(--color-ash-gray)]">
                    {project.category}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-charcoal-hairline)] text-[18px] text-[var(--color-bone-white)] transition-transform duration-300 group-hover:border-[var(--color-bone-white)]"
                    style={{ transform: isExpanded ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    +
                  </span>
                </div>
              </button>

              {/* Expandable Detail Drawer (works on both Desktop click & Mobile tap) */}
              <div
                className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                style={{
                  gridTemplateRows: isExpanded ? '1fr' : '0fr',
                  opacity: isExpanded ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  <div className="pb-10 sm:pb-14 pt-2 grid grid-cols-1 lg:grid-cols-[minmax(0,512px)_1fr] gap-8 lg:gap-14 items-start">
                    <a
                      href={project.caseStudyPath ?? project.liveUrl}
                      target={project.caseStudyPath ? undefined : '_blank'}
                      rel={project.caseStudyPath ? undefined : 'noopener noreferrer'}
                      className="block w-full max-w-[512px] overflow-hidden border border-[var(--color-charcoal-hairline)] bg-[var(--color-surface-black)]"
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        width={1024}
                        height={640}
                        loading="lazy"
                        className="w-full h-auto aspect-[16/10] object-cover object-top block transition-transform duration-500 ease-out hover:scale-[1.03]"
                      />
                    </a>

                    <div className="space-y-5 max-w-[580px]">
                      <p className="sm:hidden text-[14px] text-[var(--color-ash-gray)]">
                        {project.category}
                      </p>
                      <p className="text-[17px] sm:text-[18px] leading-[1.67] text-[var(--color-bone-white)]">
                        {project.summary}
                      </p>
                      <ul className="space-y-2 text-[16px] leading-[1.6] text-[var(--color-ash-gray)]">
                        {project.outcomes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {project.caseStudyPath && (
                          <Link href={project.caseStudyPath} className="opx-pill">
                            View case study
                          </Link>
                        )}
                        <MagneticPill
                          href={project.liveUrl}
                          variant={project.caseStudyPath ? 'muted' : 'primary'}
                          external
                        >
                          {project.liveLabel}
                        </MagneticPill>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="border-b border-[var(--color-charcoal-hairline)]" />
    </div>
  );
}
