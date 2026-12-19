'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { PROFILE, PROJECTS } from '@/data/projects';

export function ScrollHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const sculptureRef = useRef<HTMLDivElement | null>(null);
  const ringsRef = useRef<HTMLDivElement | null>(null);
  const footerDeckRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollY = window.scrollY;
    let rafId = 0;

    function onScroll() {
      scrollY = window.scrollY;
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    function tick() {
      smoothX += (pointerX - smoothX) * 0.065;
      smoothY += (pointerY - smoothY) * 0.065;

      const vh = window.innerHeight || 900;
      const progress = Math.max(0, Math.min(1, scrollY / vh));

      if (headlineRef.current) {
        const y = progress * -48;
        const rx = progress * 6 - smoothY * 1.8;
        const ry = smoothX * 2.2;
        const scale = 1 - progress * 0.045;
        const opacity = Math.max(0.32, 1 - progress * 0.6);
        headlineRef.current.style.transform = `perspective(1400px) translate3d(0, ${y.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        headlineRef.current.style.opacity = opacity.toFixed(3);
      }

      if (sculptureRef.current) {
        const ry = smoothX * 18 - 18 + progress * 22;
        const rx = -smoothY * 13 + 12 + progress * -14;
        const y = progress * -76;
        const scale = 1 + progress * 0.1;
        sculptureRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) perspective(1300px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      if (ringsRef.current) {
        const y = progress * 56;
        const rot = progress * 16 + smoothX * 5;
        ringsRef.current.style.transform = `translate3d(${(smoothX * -12).toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }

      if (footerDeckRef.current) {
        const y = progress * -18;
        footerDeckRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between bg-[var(--color-void)] editorial-guides px-6 sm:px-10 lg:px-16 pt-24 sm:pt-28 pb-5 sm:pb-7 overflow-hidden"
    >
      {/* Subtle architectural depth vignette focused behind the right 3D sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_46%,rgba(212,169,85,0.085),transparent_38%),radial-gradient(circle_at_15%_85%,rgba(255,255,255,0.025),transparent_45%)]"
      />

      {/* Deep subtle rotating architectural ring behind the sculpture */}
      <div
        ref={ringsRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex absolute right-[-60px] top-[14%] h-[480px] w-[480px] items-center justify-center will-change-transform opacity-45"
      >
        <div className="relative h-full w-full rounded-full border border-[var(--color-hairline-strong)]/55">
          <div className="absolute inset-9 rounded-full border border-dashed border-[var(--color-brass)]/25" />
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--color-hairline)]/55" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--color-hairline)]/55" />
          <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[var(--color-brass)]" />
        </div>
      </div>

      {/* Main spacious 2-zone stage: Headline + CTAs left, dedicated 3D sculpture right */}
      <div className="relative z-10 my-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8 py-6 sm:py-8">
        {/* Left zone: Clean monumental typography + lead + CTAs */}
        <div
          ref={headlineRef}
          className="lg:col-span-8 space-y-6 sm:space-y-7 will-change-transform origin-left"
        >
          <p className="hero-settle-1 font-mono-meta text-[11px] sm:text-[12px] uppercase tracking-[0.18em] text-[var(--color-brass)]">
            {PROFILE.role} · {PROFILE.availability}
          </p>

          <h1
            className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.028em]"
            style={{ fontSize: 'clamp(3.6rem, 8.6vw, 8.2rem)', lineHeight: 0.86 }}
          >
            <span className="block hero-curtain-1">
              Real problems
              <span className="brass-dot">.</span>
            </span>
            <span className="block hero-curtain-2">
              Shipped fast
              <span className="brass-dot">.</span>
            </span>
          </h1>

          <p className="hero-settle-2 max-w-[520px] text-[15px] sm:text-[17px] leading-[1.65] text-[var(--color-ash)]">
            I turn business bottlenecks into working web, Android, and 3D products. Built end to
            end with AI workflows and tested by real people.
          </p>

          <div className="hero-settle-2 flex flex-wrap items-center gap-3 pt-1">
            <a href="#work" className="btn-brass">
              See 3 live builds
            </a>
            <Link href="/start" className="btn-outline">
              Start a brief
            </Link>
          </div>
        </div>

        {/* Right zone: Dedicated breathing room for 3D Layered Architectural Planes */}
        <div
          aria-hidden="true"
          className="hidden lg:flex lg:col-span-4 items-center justify-end pr-2"
        >
          <div className="relative h-[320px] w-[320px] xl:h-[360px] xl:w-[360px]">
            <div
              ref={sculptureRef}
              className="relative h-full w-full will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'perspective(1300px) rotateX(12deg) rotateY(-18deg)',
              }}
            >
              {/* Back plate */}
              <div
                className="absolute inset-0 border border-[var(--color-hairline-strong)]/70"
                style={{
                  transform: 'translateZ(-72px)',
                  background:
                    'linear-gradient(145deg, rgba(255,255,255,0.025) 0%, rgba(5,5,5,0) 65%)',
                }}
              />
              {/* Mid plate with brass corner ticks */}
              <div
                className="absolute inset-6 border border-[rgba(255,255,255,0.14)]"
                style={{
                  transform: 'translateZ(0px)',
                  background:
                    'linear-gradient(145deg, rgba(212,169,85,0.05) 0%, rgba(5,5,5,0.02) 60%)',
                }}
              >
                <span className="absolute -left-[1px] -top-[1px] h-4 w-[2px] bg-[var(--color-brass)]" />
                <span className="absolute -left-[1px] -top-[1px] h-[2px] w-4 bg-[var(--color-brass)]" />
                <span className="absolute -bottom-[1px] -right-[1px] h-4 w-[2px] bg-[var(--color-brass)]" />
                <span className="absolute -bottom-[1px] -right-[1px] h-[2px] w-4 bg-[var(--color-brass)]" />
              </div>
              {/* Front floating plate */}
              <div
                className="absolute inset-14 border border-[var(--color-brass)]/45 flex flex-col justify-between p-5"
                style={{
                  transform: 'translateZ(72px)',
                  background:
                    'linear-gradient(155deg, rgba(255,255,255,0.055) 0%, rgba(5,5,5,0.18) 72%)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
                }}
              >
                <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
                  <span>SYS // 03</span>
                  <span>LIVE</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-[1px] w-full bg-[var(--color-hairline-strong)]" />
                  <p className="font-display text-[26px] leading-none text-[var(--color-bone)]/90">
                    AI PRODUCTS
                  </p>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
                    WEB · ANDROID · 3D
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom full-width quick-jump deck sized neatly inside 100dvh */}
      <div ref={footerDeckRef} className="relative z-10 space-y-3 will-change-transform">
        <div
          aria-hidden="true"
          className="hero-rule-draw h-[1px] w-full bg-[var(--color-hairline-strong)]"
        />
        <div className="hero-settle-2 grid grid-cols-1 sm:grid-cols-3 border-b border-[var(--color-hairline-strong)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-hairline-strong)]">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.caseStudyPath}
              className="group relative flex items-center justify-between gap-4 py-3 sm:px-5 first:sm:pl-0 last:sm:pr-0 overflow-hidden transition-colors hover:text-[var(--color-brass)] active:scale-[0.99]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <div className="flex items-baseline gap-3">
                <span className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--color-brass)]">
                  {project.index}
                </span>
                <div>
                  <p className="font-display text-[24px] sm:text-[26px] leading-none text-[var(--color-bone)] group-hover:text-[var(--color-brass)] transition-colors duration-200">
                    {project.name}
                  </p>
                  <p className="mt-1 font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
                    {project.filterGroup}
                  </p>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-ash)] transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[var(--color-brass)]"
              >
                Inspect →
              </span>
            </Link>
          ))}
        </div>

        <div className="hero-settle-2 flex items-center justify-between gap-4 font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
          <span>3 shipped products live · {PROFILE.location}</span>
          <a
            href="#work"
            className="inline-flex items-center gap-3 text-[var(--color-bone)]/80 hover:text-[var(--color-brass)] transition-colors"
          >
            <span>Scroll to explore</span>
            <span
              aria-hidden="true"
              className="relative h-4 w-[1px] overflow-hidden bg-[var(--color-hairline-strong)]"
            >
              <span className="scroll-cue-line absolute inset-x-0 top-0 h-full bg-[var(--color-brass)]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
