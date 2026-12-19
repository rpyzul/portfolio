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
        const y = progress * -58;
        const rx = progress * 8 - smoothY * 2.2;
        const ry = smoothX * 2.8;
        const scale = 1 - progress * 0.055;
        const opacity = Math.max(0.28, 1 - progress * 0.65);
        headlineRef.current.style.transform = `perspective(1400px) translate3d(0, ${y.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        headlineRef.current.style.opacity = opacity.toFixed(3);
      }

      if (sculptureRef.current) {
        const ry = smoothX * 20 - 18 + progress * 24;
        const rx = -smoothY * 14 + 12 + progress * -16;
        const y = progress * -96;
        const scale = 1 + progress * 0.14;
        sculptureRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) perspective(1300px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      if (ringsRef.current) {
        const y = progress * 64;
        const rot = progress * 18 + smoothX * 6;
        ringsRef.current.style.transform = `translate3d(${(smoothX * -14).toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }

      if (footerDeckRef.current) {
        const y = progress * -24;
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
      className="relative flex min-h-[100dvh] w-full flex-col justify-between bg-[var(--color-void)] editorial-guides px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-7 sm:pb-10 overflow-hidden"
    >
      {/* Ambient architectural vignette for depth without colored AI glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,rgba(212,169,85,0.085),transparent_44%),radial-gradient(circle_at_20%_85%,rgba(255,255,255,0.03),transparent_50%)]"
      />

      {/* Deep rotating brass-hairline architectural frame (scroll + pointer depth) */}
      <div
        ref={ringsRef}
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex absolute -right-24 lg:-right-16 top-[10%] h-[340px] w-[340px] lg:h-[580px] lg:w-[580px] items-center justify-center will-change-transform opacity-60"
      >
        <div className="relative h-full w-full rounded-full border border-[var(--color-hairline-strong)]/60">
          <div className="absolute inset-8 rounded-full border border-dashed border-[var(--color-brass)]/25" />
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--color-hairline)]/60" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--color-hairline)]/60" />
          <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-[var(--color-brass)]" />
        </div>
      </div>

      {/* 3D Layered Architectural Planes (true preserve-3d sculpture) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute right-[6%] lg:right-[9%] top-[19%] lg:top-[16%] h-[280px] w-[280px] lg:h-[420px] lg:w-[420px] z-[1]"
      >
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
            className="absolute inset-0 border border-[var(--color-hairline-strong)]/80"
            style={{
              transform: 'translateZ(-90px)',
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(5,5,5,0) 65%)',
            }}
          />
          {/* Mid plate with brass corner tick */}
          <div
            className="absolute inset-7 border border-[rgba(255,255,255,0.16)]"
            style={{
              transform: 'translateZ(0px)',
              background:
                'linear-gradient(145deg, rgba(212,169,85,0.055) 0%, rgba(5,5,5,0.02) 55%)',
            }}
          >
            <span className="absolute -left-[1px] -top-[1px] h-5 w-[2px] bg-[var(--color-brass)]" />
            <span className="absolute -left-[1px] -top-[1px] h-[2px] w-5 bg-[var(--color-brass)]" />
            <span className="absolute -bottom-[1px] -right-[1px] h-5 w-[2px] bg-[var(--color-brass)]" />
            <span className="absolute -bottom-[1px] -right-[1px] h-[2px] w-5 bg-[var(--color-brass)]" />
          </div>
          {/* Front floating plate */}
          <div
            className="absolute inset-16 border border-[var(--color-brass)]/45 flex flex-col justify-between p-4 lg:p-6"
            style={{
              transform: 'translateZ(88px)',
              background:
                'linear-gradient(155deg, rgba(255,255,255,0.06) 0%, rgba(5,5,5,0.12) 70%)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
            }}
          >
            <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
              <span>SYS // 03</span>
              <span>LIVE</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-[1px] w-full bg-[var(--color-hairline-strong)]" />
              <p className="font-display text-[22px] lg:text-[28px] leading-none text-[var(--color-bone)]/85">
                AI PRODUCTS
              </p>
              <p className="font-mono-meta text-[9px] lg:text-[10px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
                WEB · ANDROID · 3D
              </p>
            </div>
          </div>
          {/* Extra Z-depth floating badge plane */}
          <div
            className="absolute -left-6 bottom-12 border border-[var(--color-hairline-strong)] bg-[var(--color-void)]/85 px-3 py-2 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-bone)]/90"
            style={{ transform: 'translateZ(132px)' }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-brass)] mr-2 align-middle" />
            3 LIVE BUILDS
          </div>
        </div>
      </div>

      {/* Top meta row */}
      <div className="relative z-10 flex items-center justify-between gap-4 pt-2 sm:pt-4">
        <p className="hero-settle-1 font-mono-meta text-[11px] sm:text-[12px] uppercase tracking-[0.18em] text-[var(--color-brass)]">
          {PROFILE.name} · {PROFILE.role}
        </p>
        <p className="hero-settle-1 hidden sm:block font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
          {PROFILE.location} · {PROFILE.availability}
        </p>
      </div>

      {/* Monumental full-width stacked hero centerpiece */}
      <div
        ref={headlineRef}
        className="relative z-10 my-auto py-8 sm:py-10 will-change-transform origin-left"
      >
        <h1
          className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.028em]"
          style={{ fontSize: 'clamp(3.9rem, 12.2vw, 11.4rem)', lineHeight: 0.84 }}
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

        <div className="hero-settle-2 mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-end justify-between gap-6 max-w-[1080px]">
          <p className="max-w-[540px] text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-ash)]">
            I turn business bottlenecks into working web, Android, and 3D products. Built end to
            end with AI workflows and tested by real people.
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a href="#work" className="btn-brass">
              See 3 live builds
            </a>
            <Link href="/start" className="btn-outline">
              Start a brief
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom full-width quick-jump deck anchored to the viewport floor */}
      <div ref={footerDeckRef} className="relative z-10 space-y-4 will-change-transform">
        <div
          aria-hidden="true"
          className="hero-rule-draw h-[1px] w-full bg-[var(--color-hairline-strong)]"
        />
        <div className="hero-settle-2 grid grid-cols-1 sm:grid-cols-3 border-b border-[var(--color-hairline-strong)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-hairline-strong)]">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.caseStudyPath}
              className="group relative flex items-center justify-between gap-4 py-3.5 sm:px-5 first:sm:pl-0 last:sm:pr-0 overflow-hidden transition-colors hover:text-[var(--color-brass)] active:scale-[0.99]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <div className="flex items-baseline gap-3">
                <span className="font-mono-meta text-[12px] tracking-[0.12em] text-[var(--color-brass)]">
                  {project.index}
                </span>
                <div>
                  <p className="font-display text-[26px] sm:text-[28px] leading-none text-[var(--color-bone)] group-hover:text-[var(--color-brass)] transition-colors duration-200">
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
          <span>3 shipped products live</span>
          <a
            href="#work"
            className="inline-flex items-center gap-3 text-[var(--color-bone)]/80 hover:text-[var(--color-brass)] transition-colors"
          >
            <span>Scroll to explore</span>
            <span aria-hidden="true" className="relative h-5 w-[1px] overflow-hidden bg-[var(--color-hairline-strong)]">
              <span className="scroll-cue-line absolute inset-x-0 top-0 h-full bg-[var(--color-brass)]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
