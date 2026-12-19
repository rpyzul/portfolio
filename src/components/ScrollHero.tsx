'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS } from '@/data/projects';

export function ScrollHero() {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(0);
      return;
    }

    let rafId = 0;
    function updateProgress() {
      const node = wrapperRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const scrollable = Math.max(1, node.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(raw);
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    }

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  function prevProject() {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  }

  function nextProject() {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
  }

  // Smooth stage transition curves (instant crisp Stage 1 at scroll = 0)
  const stageOneOpacity = Math.max(0, 1 - progress * 2.1);
  const stageOneScale = 1 + progress * 0.08;
  const stageTwoOpacity = Math.min(1, Math.max(0, (progress - 0.28) * 1.9));
  const stageTwoLift = (1 - stageTwoOpacity) * 32;

  return (
    <>
      {/* Desktop Sticky Scroll-Scrubbed Stage */}
      <section
        ref={wrapperRef}
        aria-label="Hero showcase"
        className="relative hidden lg:block h-[220vh] bg-[var(--color-void)]"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[var(--color-void)] editorial-guides">
          {/* STAGE 1: Monumental Poster Hero (visible immediately on paint) */}
          <div
            style={{
              opacity: stageOneOpacity,
              transform: `scale(${stageOneScale})`,
              pointerEvents: stageOneOpacity > 0.25 ? 'auto' : 'none',
            }}
            className="absolute inset-0 flex flex-col justify-between px-10 lg:px-14 pt-24 pb-8 transition-[opacity] duration-150 will-change-transform"
          >
            {/* Layered atmospheric product card behind giant typography */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative w-[min(640px,54vw)] aspect-[16/10] overflow-hidden border border-[var(--color-hairline-strong)]/60 shadow-2xl">
                <img
                  src={PROJECTS[0].imageSrc}
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={640}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top grayscale opacity-45 contrast-110 scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/35 to-[#050505]/55" />
              </div>
            </div>

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center">
              <h1
                className="font-display font-extrabold text-[var(--color-bone)] max-w-[1180px]"
                style={{ fontSize: 'clamp(4.8rem, 11.4vw, 10.6rem)', lineHeight: 0.84 }}
              >
                Real problems
                <span className="brass-dot">.</span>
                <br />
                Shipped fast
                <span className="brass-dot">.</span>
              </h1>
              <p className="mt-7 max-w-[540px] text-[17px] leading-[1.6] text-[var(--color-bone)]/85">
                {PROFILE.name} builds web, Android, and 3D products from spec to live launch using
                AI workflows grounded in real user feedback.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/work" className="btn-brass">
                  View live work
                </Link>
                <Link href="/start" className="btn-outline">
                  Start a project brief
                </Link>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[12px] font-mono-meta uppercase tracking-[0.14em] text-[var(--color-ash)]">
              <span>3 shipped products live</span>
              <span>Scroll to inspect showcase</span>
              <span>{PROFILE.location}, working globally</span>
            </div>
          </div>

          {/* STAGE 2: Interactive Featured Work Showcase Stage */}
          <div
            style={{
              opacity: stageTwoOpacity,
              transform: `translate3d(0, ${stageTwoLift}px, 0)`,
              pointerEvents: stageTwoOpacity > 0.35 ? 'auto' : 'none',
            }}
            className="absolute inset-0 flex flex-col justify-between px-10 lg:px-14 pt-24 pb-10 transition-[opacity] duration-200 will-change-transform"
          >
            {/* Blurred full-bleed atmospheric backdrop */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src={activeProject.imageSrc}
                alt=""
                aria-hidden="true"
                width={1024}
                height={640}
                className="h-full w-full object-cover scale-110 blur-2xl opacity-30 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-[#050505]/72" />
            </div>

            <div className="relative z-10 flex items-center justify-between text-[12px] font-mono-meta uppercase tracking-[0.16em] text-[var(--color-ash)]">
              <span>Featured showcase / {activeProject.index}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevProject}
                  aria-label="Previous featured project"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--color-hairline-strong)] bg-[var(--color-void)]/60 text-[var(--color-bone)] transition-colors hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={nextProject}
                  aria-label="Next featured project"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--color-hairline-strong)] bg-[var(--color-void)]/60 text-[var(--color-bone)] transition-colors hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
                >
                  →
                </button>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-12 gap-10 items-center">
              <div className="col-span-5 space-y-5">
                <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h2 className="font-display text-[clamp(3.6rem,6vw,5.8rem)] text-[var(--color-bone)]">
                  {activeProject.name}
                  <span className="brass-dot">.</span>
                </h2>
                <p className="text-[17px] leading-[1.6] text-[var(--color-bone)]/85">
                  {activeProject.headline} {activeProject.summary}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href={activeProject.caseStudyPath} className="btn-brass">
                    Read case study
                  </Link>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    {activeProject.liveLabel}
                  </a>
                </div>
              </div>

              <div className="col-span-7 perspective-stage">
                <Link
                  href={activeProject.caseStudyPath}
                  className="group block overflow-hidden border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] card-3d hover:border-[var(--color-brass)]"
                >
                  <img
                    src={activeProject.imageSrc}
                    alt={activeProject.imageAlt}
                    width={1024}
                    height={640}
                    className="h-auto w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 border-t border-[var(--color-hairline-strong)] pt-4">
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex min-h-[44px] items-center justify-between px-4 text-left transition-colors ${
                    idx === activeIndex
                      ? 'text-[var(--color-brass)]'
                      : 'text-[var(--color-ash)] hover:text-[var(--color-bone)]'
                  }`}
                >
                  <span className="font-mono-meta text-[12px] tracking-[0.12em]">
                    {project.index}
                  </span>
                  <span className="font-display text-[26px] tracking-[0.01em]">
                    {project.name}
                  </span>
                  <span className="hidden xl:inline font-mono-meta text-[11px] uppercase tracking-[0.1em]">
                    {project.filterGroup}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile / Tablet Reflowed Hero (clean, immediate, zero scroll trap) */}
      <section className="lg:hidden bg-[var(--color-void)] px-5 sm:px-10 pt-28 pb-16 space-y-10">
        <div className="space-y-5">
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1
            className="font-display font-extrabold text-[var(--color-bone)]"
            style={{ fontSize: 'clamp(3.6rem, 15vw, 5.8rem)', lineHeight: 0.86 }}
          >
            Real problems
            <span className="brass-dot">.</span>
            <br />
            Shipped fast
            <span className="brass-dot">.</span>
          </h1>
          <p className="max-w-[520px] text-[16px] leading-[1.6] text-[var(--color-ash)]">
            {PROFILE.name} builds web, Android, and 3D products from spec to live launch using AI
            workflows grounded in real user feedback.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/work" className="btn-brass">
              View live work
            </Link>
            <Link href="/start" className="btn-outline">
              Start a brief
            </Link>
          </div>
        </div>

        <Link
          href={PROJECTS[0].caseStudyPath}
          className="block overflow-hidden border border-[var(--color-hairline-strong)] bg-[var(--color-surface)]"
        >
          <img
            src={PROJECTS[0].imageSrc}
            alt={PROJECTS[0].imageAlt}
            width={1024}
            height={640}
            fetchPriority="high"
            className="h-auto w-full aspect-[16/10] object-cover object-top"
          />
          <div className="flex items-center justify-between gap-4 border-t border-[var(--color-hairline)] px-4 py-3 text-[12px] font-mono-meta uppercase tracking-[0.1em]">
            <span className="text-[var(--color-brass)]">01 Pundia</span>
            <span className="text-[var(--color-ash)]">Featured case study</span>
          </div>
        </Link>

        <div className="flex items-center justify-between border-t border-[var(--color-hairline)] pt-4 text-[11px] font-mono-meta uppercase tracking-[0.12em] text-[var(--color-ash)]">
          <span>3 shipped products</span>
          <span>Working globally</span>
        </div>
      </section>
    </>
  );
}
