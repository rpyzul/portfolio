'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { PROFILE, PROJECTS } from '@/data/projects';

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function ScrollHero() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const beatOneRef = useRef<HTMLDivElement | null>(null);
  const beatTwoRef = useRef<HTMLDivElement | null>(null);
  const sculptureRef = useRef<HTMLDivElement | null>(null);
  const planeBackRef = useRef<HTMLDivElement | null>(null);
  const planeMidRef = useRef<HTMLDivElement | null>(null);
  const planeFrontRef = useRef<HTMLDivElement | null>(null);
  const ringsRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const depthBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollProgress = 0;
    let rafId = 0;

    function measureProgress() {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      scrollProgress = clamp(-rect.top / scrollable, 0, 1);
    }

    function onScroll() {
      measureProgress();
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    function tick() {
      smoothX += (pointerX - smoothX) * 0.06;
      smoothY += (pointerY - smoothY) * 0.06;

      const p = scrollProgress;
      // Beat 1 (monumental title) owns 0 -> 0.52, then smoothly recedes in 3D Z-depth
      const b1 = clamp(p / 0.58, 0, 1);
      // Beat 2 (statement, CTAs, 3-project index) smoothly enters from 0.28 -> 0.72
      const b2 = clamp((p - 0.28) / 0.44, 0, 1);

      if (beatOneRef.current) {
        const y = b1 * -78;
        const z = b1 * -140;
        const rx = b1 * 14 - smoothY * 1.6;
        const ry = smoothX * 2.1;
        const scale = 1 - b1 * 0.1;
        const opacity = 1 - b1 * 0.88;
        beatOneRef.current.style.transform = `perspective(1400px) translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        beatOneRef.current.style.opacity = opacity.toFixed(3);
        beatOneRef.current.style.pointerEvents = opacity < 0.2 ? 'none' : 'auto';
      }

      if (beatTwoRef.current) {
        const eased = 1 - Math.pow(1 - b2, 3);
        const y = (1 - eased) * 64;
        const scale = 0.96 + eased * 0.04;
        beatTwoRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        beatTwoRef.current.style.opacity = eased.toFixed(3);
        beatTwoRef.current.style.pointerEvents = eased > 0.35 ? 'auto' : 'none';
      }

      if (sculptureRef.current) {
        const rx = 12 - smoothY * 14 - p * 18;
        const ry = -18 + smoothX * 20 + p * 36;
        const x = p * -12;
        const y = p * -24;
        const scale = 1 + p * 0.18;
        sculptureRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      // Dramatic Z-separation between glass planes as user scrolls
      if (planeBackRef.current) {
        planeBackRef.current.style.transform = `translateZ(${(-65 - p * 85).toFixed(1)}px)`;
      }
      if (planeMidRef.current) {
        planeMidRef.current.style.transform = `translateZ(${(0 + p * 15).toFixed(1)}px)`;
      }
      if (planeFrontRef.current) {
        planeFrontRef.current.style.transform = `translateZ(${(65 + p * 95).toFixed(1)}px)`;
      }

      if (ringsRef.current) {
        const rot = p * 38 + smoothX * 6;
        const scale = 1 + p * 0.16;
        ringsRef.current.style.transform = `translate3d(${(smoothX * -14).toFixed(1)}px, ${(p * -30).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = clamp(1 - p * 3.2, 0, 1).toFixed(3);
      }

      if (depthBarRef.current) {
        depthBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    }

    measureProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureProgress, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureProgress);
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      aria-label="Introduction"
      className="relative z-10 h-auto lg:h-[190vh] w-full bg-[var(--color-void)]"
    >
      {/* Desktop: Sticky full-screen 3D cinema viewport */}
      <div className="hidden lg:flex sticky top-0 h-[100dvh] w-full flex-col justify-between overflow-hidden editorial-guides px-14 xl:px-20 pt-24 pb-10">
        {/* Ambient architectural depth vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(212,169,85,0.095),transparent_42%),radial-gradient(circle_at_14%_82%,rgba(255,255,255,0.025),transparent_46%)]"
        />

        {/* Deep rotating architectural ring */}
        <div
          ref={ringsRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-[-4%] top-[10%] flex h-[580px] w-[580px] items-center justify-center opacity-50 will-change-transform"
        >
          <div className="relative h-full w-full rounded-full border border-[var(--color-hairline-strong)]/55">
            <div className="absolute inset-12 rounded-full border border-dashed border-[var(--color-brass)]/25" />
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--color-hairline)]/50" />
            <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--color-hairline)]/50" />
            <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-brass)]" />
          </div>
        </div>

        {/* Dedicated Right 3D Architectural Glass Sculpture (separates on Z axis during scroll!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] xl:right-[10%] top-1/2 -translate-y-1/2 z-[2] h-[360px] w-[360px] xl:h-[420px] xl:w-[420px]"
        >
          <div
            ref={sculptureRef}
            className="relative h-full w-full will-change-transform"
            style={{
              transformStyle: 'preserve-3d',
              transform: 'perspective(1400px) rotateX(12deg) rotateY(-18deg)',
            }}
          >
            {/* Back plane */}
            <div
              ref={planeBackRef}
              className="absolute inset-0 border border-[var(--color-hairline-strong)]/70 will-change-transform"
              style={{
                transform: 'translateZ(-65px)',
                background:
                  'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(5,5,5,0) 68%)',
              }}
            />
            {/* Mid plane */}
            <div
              ref={planeMidRef}
              className="absolute inset-7 border border-[rgba(255,255,255,0.16)] will-change-transform"
              style={{
                transform: 'translateZ(0px)',
                background:
                  'linear-gradient(145deg, rgba(212,169,85,0.055) 0%, rgba(5,5,5,0.02) 60%)',
              }}
            >
              <span className="absolute -left-[1px] -top-[1px] h-5 w-[2px] bg-[var(--color-brass)]" />
              <span className="absolute -left-[1px] -top-[1px] h-[2px] w-5 bg-[var(--color-brass)]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-5 w-[2px] bg-[var(--color-brass)]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-[2px] w-5 bg-[var(--color-brass)]" />
            </div>
            {/* Front plane */}
            <div
              ref={planeFrontRef}
              className="absolute inset-16 border border-[var(--color-brass)]/50 flex flex-col justify-between p-6 will-change-transform"
              style={{
                transform: 'translateZ(65px)',
                background:
                  'linear-gradient(155deg, rgba(255,255,255,0.065) 0%, rgba(5,5,5,0.18) 72%)',
                boxShadow: '0 26px 68px rgba(0,0,0,0.48)',
              }}
            >
              <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
                <span>SYS // 03</span>
                <span>LIVE</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-[1px] w-full bg-[var(--color-hairline-strong)]" />
                <p className="font-display text-[28px] xl:text-[32px] leading-none text-[var(--color-bone)]/92">
                  AI PRODUCTS
                </p>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
                  WEB · ANDROID · 3D
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Top calm meta line */}
        <div className="relative z-10 flex items-center justify-between">
          <p className="hero-settle-1 font-mono-meta text-[12px] uppercase tracking-[0.18em] text-[var(--color-brass)]">
            {PROFILE.role} · {PROFILE.availability}
          </p>
          <p className="hero-settle-1 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
            {PROFILE.location}
          </p>
        </div>

        {/* Centerpiece Stage: Beat 1 (Opening) cross-fades in 3D to Beat 2 (Details + 3 Live Builds) */}
        <div className="relative z-10 flex-1 flex items-center">
          {/* Beat 1: Ultra-spacious monumental headline ONLY (owns frame 1!) */}
          <div
            ref={beatOneRef}
            className="w-full max-w-[66%] will-change-transform origin-left"
          >
            <h1
              className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(5.2rem, 9.8vw, 9.6rem)', lineHeight: 0.85 }}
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
            <p className="hero-settle-2 mt-8 max-w-[460px] text-[18px] leading-[1.6] text-[var(--color-ash)]">
              End-to-end web, Android, and 3D products built with AI workflows and tested by real users.
            </p>
          </div>

          {/* Beat 2: Spacious action deck that rises into spotlight as you scroll */}
          <div
            ref={beatTwoRef}
            style={{ opacity: 0, pointerEvents: 'none', transform: 'translate3d(0, 64px, 0)' }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 max-w-[62%] space-y-9 will-change-transform"
          >
            <div className="space-y-4">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.18em] text-[var(--color-brass)]">
                From bottleneck to shipped product
              </p>
              <p className="font-display text-[clamp(3rem,5vw,4.4rem)] leading-[0.94] text-[var(--color-bone)]">
                One builder across product, interface, and system<span className="brass-dot">.</span>
              </p>
              <p className="max-w-[520px] text-[17px] leading-[1.65] text-[var(--color-ash)]">
                Every project below runs live in production today — click any build to inspect the
                product decisions, architecture, and real outcomes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-brass">
                Explore selected work
              </a>
              <Link href="/start" className="btn-outline">
                Start a brief
              </Link>
            </div>

            <div className="grid grid-cols-3 border-y border-[var(--color-hairline-strong)] divide-x divide-[var(--color-hairline-strong)]">
              {PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  href={project.caseStudyPath}
                  className="group relative flex flex-col gap-1.5 py-4 px-5 first:pl-0 last:pr-0 overflow-hidden transition-colors hover:text-[var(--color-brass)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--color-brass)]">
                    {project.index} / {project.filterGroup}
                  </span>
                  <span className="font-display text-[26px] leading-none text-[var(--color-bone)] transition-colors group-hover:text-[var(--color-brass)]">
                    {project.name}
                  </span>
                  <span className="mt-1 font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--color-ash)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-brass)]">
                    Inspect →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom calm bar: minimal scroll cue + live depth progress hairline */}
        <div className="relative z-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
              3 shipped products live
            </span>
            <div aria-hidden="true" className="h-[1px] w-28 bg-[var(--color-hairline-strong)] overflow-hidden">
              <div
                ref={depthBarRef}
                className="h-full w-full origin-left bg-[var(--color-brass)] will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>

          <div ref={cueRef} className="flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-bone)]/80">
            <span>Scroll to explore</span>
            <span
              aria-hidden="true"
              className="relative h-6 w-[1px] overflow-hidden bg-[var(--color-hairline-strong)]"
            >
              <span className="scroll-cue-line absolute inset-x-0 top-0 h-full bg-[var(--color-brass)]" />
            </span>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (<1024px): Clean, spacious natural flow (zero scroll traps) */}
      <div className="flex lg:hidden min-h-[100dvh] flex-col justify-between px-6 sm:px-10 pt-28 pb-10 editorial-guides">
        <div className="space-y-2">
          <p className="hero-settle-1 font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[var(--color-brass)]">
            {PROFILE.role} · {PROFILE.availability}
          </p>
        </div>

        <div className="my-auto py-10 space-y-6">
          <h1
            className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.028em]"
            style={{ fontSize: 'clamp(3.6rem, 13.5vw, 6.2rem)', lineHeight: 0.86 }}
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
          <p className="max-w-[480px] text-[16px] leading-[1.65] text-[var(--color-ash)]">
            End-to-end web, Android, and 3D products built with AI workflows and tested by real users.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="#work" className="btn-brass">
              See 3 live builds
            </a>
            <Link href="/start" className="btn-outline">
              Start a brief
            </Link>
          </div>
        </div>

        <div className="space-y-3 border-t border-[var(--color-hairline-strong)] pt-4">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.caseStudyPath}
              className="flex items-center justify-between py-2 border-b border-[var(--color-hairline)] last:border-b-0"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono-meta text-[11px] text-[var(--color-brass)]">
                  {project.index}
                </span>
                <span className="font-display text-[24px] leading-none text-[var(--color-bone)]">
                  {project.name}
                </span>
              </div>
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
                {project.filterGroup} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
