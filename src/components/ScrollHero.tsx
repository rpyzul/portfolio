'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { PROFILE, PROJECTS } from '@/data/projects';

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const BUSINESS_LABELS: Record<string, string> = {
  pundia: 'Shop Bookkeeping',
  sanding: 'Wedding Invitations',
  'wiro-rakindo': 'Retail & Quotes',
};

export function ScrollHero() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const recedeRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);

  const metaPhase1Ref = useRef<HTMLSpanElement | null>(null);
  const metaPhase2Ref = useRef<HTMLSpanElement | null>(null);

  const phase1TitleRef = useRef<HTMLDivElement | null>(null);
  const sharedGroupRef = useRef<HTMLDivElement | null>(null);
  const sharedDescRef = useRef<HTMLParagraphElement | null>(null);
  const phase2HeadlineRef = useRef<HTMLParagraphElement | null>(null);
  const sharedButtonsRef = useRef<HTMLDivElement | null>(null);
  const projectStripRef = useRef<HTMLDivElement | null>(null);

  const sculptureGroupRef = useRef<HTMLDivElement | null>(null);
  const planeBackRef = useRef<HTMLDivElement | null>(null);
  const planeMidRef = useRef<HTMLDivElement | null>(null);
  const planeFrontRef = useRef<HTMLDivElement | null>(null);
  const planeTextRef = useRef<HTMLDivElement | null>(null);
  const ringsRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    let targetMorph = 0;
    let smoothMorph = 0;
    let targetExit = 0;
    let smoothExit = 0;
    let rafId = 0;

    function measureTargets() {
      const track = trackRef.current;
      if (!track) return;
      const vh = window.innerHeight || 1;
      const rect = track.getBoundingClientRect();

      // Phase 1 -> Phase 2 smoothly spans the first 100vh of scrolling
      targetMorph = clamp(-rect.top / vh, 0, 1);

      // Exit overlap is driven directly by #work gliding up over the pinned Hero
      const next = track.nextElementSibling as HTMLElement | null;
      if (next) {
        const nextTop = next.getBoundingClientRect().top;
        targetExit = clamp((vh - nextTop) / vh, 0, 1);
      } else {
        targetExit = 0;
      }
    }

    function onScroll() {
      measureTargets();
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    function tick() {
      // Smooth exponential damping eliminates ALL mouse-wheel stepping & jitter
      const scrollLerp = 0.1;
      smoothMorph += (targetMorph - smoothMorph) * scrollLerp;
      smoothExit += (targetExit - smoothExit) * scrollLerp;
      smoothX += (pointerX - smoothX) * 0.06;
      smoothY += (pointerY - smoothY) * 0.06;

      if (Math.abs(targetMorph - smoothMorph) < 0.0004) smoothMorph = targetMorph;
      if (Math.abs(targetExit - smoothExit) < 0.0004) smoothExit = targetExit;

      const isMobile = window.innerWidth < 1024;
      const p = smoothMorph;
      const ex = smoothExit;

      const p1Out = easeInOutCubic(clamp(p / 0.46, 0, 1));
      const converge = easeInOutCubic(clamp(p / 0.78, 0, 1));
      const p2In = easeOutCubic(clamp((p - 0.34) / 0.36, 0, 1));
      const stripIn = easeOutCubic(clamp((p - 0.5) / 0.34, 0, 1));
      const plateTextIn = easeOutCubic(clamp((p - 0.48) / 0.36, 0, 1));
      const metaSwap = easeInOutCubic(clamp((p - 0.22) / 0.38, 0, 1));
      const spread = easeInOutCubic(ex);

      const hoverStrength = 0.22 + converge * 0.78;

      // 1) Pinned Hero recede + dimming veil as #work glides UP over it
      if (recedeRef.current) {
        const scale = 1 - ex * 0.05;
        const y = ex * -28;
        recedeRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (veilRef.current) {
        veilRef.current.style.opacity = (ex * 0.55).toFixed(3);
      }

      // 2) Top-left meta swap
      if (metaPhase1Ref.current) {
        const op = clamp(1 - metaSwap * 1.4, 0, 1);
        metaPhase1Ref.current.style.opacity = op.toFixed(3);
        metaPhase1Ref.current.style.transform = `translate3d(0, ${(metaSwap * -8).toFixed(2)}px, 0)`;
      }
      if (metaPhase2Ref.current) {
        const op = clamp((metaSwap - 0.2) * 1.35, 0, 1);
        metaPhase2Ref.current.style.opacity = op.toFixed(3);
        metaPhase2Ref.current.style.transform = `translate3d(0, ${((1 - metaSwap) * 8).toFixed(2)}px, 0)`;
      }

      // 3) Phase 1 monumental centered headline — disappears 100% cleanly (zero ghosting)
      if (phase1TitleRef.current) {
        const y = p1Out * -52;
        const rx = p1Out * 10 - smoothY * 1.1 * hoverStrength;
        const ry = smoothX * 1.4 * hoverStrength;
        const scale = 1 - p1Out * 0.07;
        const op = clamp(1 - p1Out * 1.25, 0, 1);
        phase1TitleRef.current.style.transform = `perspective(1400px) translate3d(0, ${y.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        phase1TitleRef.current.style.opacity = op.toFixed(3);
        phase1TitleRef.current.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
      }

      // 4) Phase 1 centered description fades out cleanly as Phase 2 bold headline (exact same copy!) settles in on the left
      if (sharedDescRef.current) {
        const op = clamp(1 - p1Out * 1.25, 0, 1);
        const y = p1Out * -22;
        sharedDescRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        sharedDescRef.current.style.opacity = op.toFixed(3);
        sharedDescRef.current.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
      }

      // 5) Shared 2 CTA buttons glide smoothly via pure GPU translate3d (ZERO overlap, exact layout!)
      if (sharedButtonsRef.current && sharedGroupRef.current) {
        const containerW = sharedGroupRef.current.clientWidth;
        const btnW = sharedButtonsRef.current.offsetWidth;
        const startX = Math.max(0, (containerW - btnW) * 0.5);
        const x = isMobile ? startX * (1 - converge) : startX * (1 - converge);
        const y = (1 - converge) * (isMobile ? 22 : 24);
        sharedButtonsRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }

      // 6) Phase 2 headline (same business copy, crisp real typography — NO CSS scale distortion!)
      if (phase2HeadlineRef.current) {
        const y = (1 - p2In) * 32;
        phase2HeadlineRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        phase2HeadlineRef.current.style.opacity = p2In.toFixed(3);
        phase2HeadlineRef.current.style.visibility = p2In <= 0.01 ? 'hidden' : 'visible';
      }

      // 7) 3-project quick-jump strip rises smoothly below the buttons
      if (projectStripRef.current) {
        const y = (1 - stripIn) * 28;
        projectStripRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        projectStripRef.current.style.opacity = stripIn.toFixed(3);
        projectStripRef.current.style.pointerEvents = stripIn > 0.35 ? 'auto' : 'none';
      }

      // 8) 3 Upright Glass Planes with NON-CROSSING Z-strata (eliminates z-fighting & popping completely!)
      //    Back:  ALWAYS behind  (-96px -> -56px -> -132px)
      //    Mid:   ALWAYS middle  (  0px ->   0px ->    0px)
      //    Front: ALWAYS front   (+42px -> +56px -> +132px)
      if (sculptureGroupRef.current) {
        const groupRx = converge * 8 - smoothY * 8 * hoverStrength - spread * 7;
        const groupRy = converge * -12 + smoothX * 11 * hoverStrength + spread * 12;
        const groupOpacity = isMobile
          ? 0.24 + converge * 0.16 - spread * 0.14
          : 0.44 + converge * 0.56 - spread * 0.12;
        const shiftPxX = isMobile ? 0 : (1 - converge) * -190 + spread * 16;
        const shiftPxY = isMobile ? (1 - converge) * -16 - spread * 18 : -spread * 18;
        sculptureGroupRef.current.style.transform = `translate3d(${shiftPxX.toFixed(2)}px, ${shiftPxY.toFixed(2)}px, 0) perspective(1400px) rotateX(${groupRx.toFixed(2)}deg) rotateY(${groupRy.toFixed(2)}deg)`;
        sculptureGroupRef.current.style.opacity = clamp(groupOpacity, 0.12, 1).toFixed(3);
      }

      if (planeBackRef.current) {
        const x = (1 - converge) * (isMobile ? -68 : -210) - spread * (isMobile ? 28 : 54);
        const y = (1 - converge) * (isMobile ? -56 : -68) - spread * (isMobile ? 22 : 38);
        const z = -96 + converge * 40 - spread * 76;
        planeBackRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px)`;
      }

      if (planeMidRef.current) {
        const x = (1 - converge) * (isMobile ? 64 : 62) + spread * (isMobile ? 12 : 18);
        const y = (1 - converge) * (isMobile ? 54 : 66) - spread * (isMobile ? 6 : 10);
        const z = 0;
        planeMidRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px)`;
      }

      if (planeFrontRef.current) {
        const x = (1 - converge) * (isMobile ? -54 : -340) + spread * (isMobile ? 30 : 58);
        const y = (1 - converge) * (isMobile ? 74 : 44) + spread * (isMobile ? 24 : 36);
        const z = 42 + converge * 14 + spread * 76;
        planeFrontRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px)`;
      }

      // Plate text strictly hidden (opacity: 0) in Phase 1
      if (planeTextRef.current) {
        planeTextRef.current.style.opacity = plateTextIn.toFixed(3);
      }

      if (ringsRef.current) {
        const rot = p * 22 + spread * 20 + smoothX * 3.5 * hoverStrength;
        const scale = 0.94 + converge * 0.06 + spread * 0.12;
        ringsRef.current.style.transform = `translate3d(${(smoothX * -8 * hoverStrength).toFixed(2)}px, ${(p * -12 - spread * 24).toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = clamp(1 - p * 3.5, 0, 1).toFixed(3);
      }

      rafId = window.requestAnimationFrame(tick);
    }

    measureTargets();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureTargets, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureTargets);
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    /* h-[300vh] -mb-[100vh]:
       0..100vh  = smooth Phase 1 -> Phase 2 morph
       100..200vh = Hero stays pinned underneath while #work glides UP over it */
    <section
      ref={trackRef}
      aria-label="Introduction"
      data-layered-section="true"
      className="relative z-10 h-[300vh] -mb-[100vh] w-full bg-[var(--color-void)]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[var(--color-void)]"
      >
        {/* Receding Hero content wrapper */}
        <div
          ref={recedeRef}
          className="relative flex h-full w-full flex-col justify-between editorial-guides px-5 sm:px-10 lg:px-14 xl:px-20 pt-24 sm:pt-28 pb-6 sm:pb-9 origin-top will-change-transform"
        >
          {/* Subtle architectural vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(212,169,85,0.09),transparent_44%),radial-gradient(circle_at_18%_82%,rgba(255,255,255,0.025),transparent_48%)]"
          />

          {/* Subtle rotating architectural ring */}
          <div
            ref={ringsRef}
            aria-hidden="true"
            className="pointer-events-none absolute right-[-20%] sm:right-[-10%] lg:right-[-4%] top-[16%] lg:top-[12%] flex h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] lg:h-[540px] lg:w-[540px] items-center justify-center opacity-40 will-change-transform"
          >
            <div className="relative h-full w-full rounded-full border border-[var(--color-hairline-strong)]/55">
              <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-[var(--color-brass)]/25" />
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--color-hairline)]/50" />
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--color-hairline)]/50" />
              <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-brass)]" />
            </div>
          </div>

          {/* 3 Upright Glass Planes with fixed Z strata (zero crossing / zero jitter) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-[7%] xl:right-[9%] top-1/2 -translate-y-1/2 z-[2] h-[240px] w-[240px] sm:h-[310px] sm:w-[310px] lg:h-[360px] lg:w-[360px] xl:h-[400px] xl:w-[400px]"
          >
            <div
              ref={sculptureGroupRef}
              className="relative h-full w-full will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                opacity: 0.44,
              }}
            >
              {/* Back plane (always Z behind) */}
              <div
                ref={planeBackRef}
                className="absolute inset-0 border border-[var(--color-hairline-strong)]/70 will-change-transform"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(255,255,255,0.025) 0%, rgba(5,5,5,0) 68%)',
                }}
              />
              {/* Mid plane (always Z middle) */}
              <div
                ref={planeMidRef}
                className="absolute inset-5 sm:inset-7 border border-[rgba(255,255,255,0.16)] will-change-transform"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(212,169,85,0.05) 0%, rgba(5,5,5,0.02) 60%)',
                }}
              >
                <span className="absolute -left-[1px] -top-[1px] h-4 sm:h-5 w-[2px] bg-[var(--color-brass)]" />
                <span className="absolute -left-[1px] -top-[1px] h-[2px] w-4 sm:w-5 bg-[var(--color-brass)]" />
                <span className="absolute -bottom-[1px] -right-[1px] h-4 sm:h-5 w-[2px] bg-[var(--color-brass)]" />
                <span className="absolute -bottom-[1px] -right-[1px] h-[2px] w-4 sm:w-5 bg-[var(--color-brass)]" />
              </div>
              {/* Front plane (always Z front) */}
              <div
                ref={planeFrontRef}
                className="absolute inset-11 sm:inset-16 border border-[var(--color-brass)]/50 p-4 sm:p-6 will-change-transform"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(255,255,255,0.06) 0%, rgba(5,5,5,0.18) 72%)',
                  boxShadow: '0 24px 64px rgba(0,0,0,0.46)',
                }}
              >
                {/* Hidden in Phase 1 (opacity: 0), smoothly appears in Phase 2 */}
                <div
                  ref={planeTextRef}
                  style={{ opacity: 0 }}
                  className="flex h-full w-full flex-col justify-between will-change-[opacity]"
                >
                  <div className="flex items-center justify-between font-mono-meta text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
                    <span>Live Work</span>
                    <span>01—03</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-[1px] w-full bg-[var(--color-hairline-strong)]" />
                    <p className="font-display text-[22px] sm:text-[26px] xl:text-[30px] leading-none text-[var(--color-bone)]/92">
                      Real Results
                    </p>
                    <p className="font-mono-meta text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
                      Built for people
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top calm meta row */}
          <div className="relative z-10 flex items-center justify-between gap-4 pt-2 sm:pt-3">
            <div className="relative h-5 min-w-[260px] sm:min-w-[340px]">
              <span
                ref={metaPhase1Ref}
                className="absolute inset-y-0 left-0 flex items-center font-mono-meta text-[10px] sm:text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)] will-change-[opacity,transform]"
              >
                {PROFILE.role} · {PROFILE.availability}
              </span>
              <span
                ref={metaPhase2Ref}
                style={{ opacity: 0 }}
                className="absolute inset-y-0 left-0 flex items-center font-mono-meta text-[10px] sm:text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)] will-change-[opacity,transform]"
              >
                From business bottleneck to launch
              </span>
            </div>
            <p className="hero-settle-1 hidden sm:block font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
              {PROFILE.location}
            </p>
          </div>

          {/* Center Interactive Stage — clean, layout-honest spacing (ZERO overlapping transforms!) */}
          <div
            ref={sharedGroupRef}
            className="relative z-10 my-auto flex w-full flex-col justify-center gap-8 sm:gap-10 py-6"
          >
            {/* Headline slot: Phase 1 centered OR Phase 2 left (never collide!) */}
            <div className="relative w-full">
              {/* Phase 1 Headline (centered) */}
              <div
                ref={phase1TitleRef}
                className="pointer-events-none text-center will-change-transform"
              >
                <h1
                  className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(3.2rem, 10.6vw, 9rem)', lineHeight: 0.86 }}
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
              </div>

              {/* Phase 2 Headline (exact business description promoted to clean left-aligned heading!) */}
              <p
                ref={phase2HeadlineRef}
                style={{ opacity: 0, visibility: 'hidden' }}
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 max-w-[600px] text-[clamp(1.65rem,3.1vw,2.6rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--color-bone)] text-left will-change-[opacity,transform]"
              >
                I help businesses remove daily bottlenecks and turn ideas into practical products
                real customers actually enjoy using
                <span className="brass-dot">.</span>
              </p>
            </div>

            {/* Phase 1 centered short description (disappears smoothly with Phase 1 headline) */}
            <p
              ref={sharedDescRef}
              className="pointer-events-none mx-auto max-w-[520px] text-center text-[15px] sm:text-[17px] leading-[1.6] text-[var(--color-ash)] will-change-[opacity,transform]"
            >
              I help businesses remove daily bottlenecks and turn ideas into practical products real
              customers actually enjoy using.
            </p>

            {/* Shared 2 CTA buttons — glide cleanly from centered to left-aligned */}
            <div className="relative w-full">
              <div
                ref={sharedButtonsRef}
                className="inline-flex flex-wrap items-center gap-3 will-change-transform"
              >
                <a href="#work" className="btn-brass">
                  Explore live work
                </a>
                <Link href="/start" className="btn-outline">
                  Start a brief
                </Link>
              </div>
            </div>

            {/* Phase 2 3-Project Quick-Jump Strip — cleanly spaced below buttons */}
            <div
              ref={projectStripRef}
              style={{ opacity: 0, pointerEvents: 'none' }}
              className="w-full max-w-full lg:max-w-[56%] pt-2 sm:pt-4 will-change-[opacity,transform]"
            >
              <div className="grid grid-cols-3 border-y border-[var(--color-hairline-strong)] divide-x divide-[var(--color-hairline-strong)] bg-[var(--color-void)]/60 backdrop-blur-[2px]">
                {PROJECTS.map((project) => (
                  <Link
                    key={project.slug}
                    href={project.caseStudyPath}
                    className="group relative flex flex-col gap-1 py-3 px-2.5 sm:px-4 first:pl-0 last:pr-0 overflow-hidden transition-colors hover:text-[var(--color-brass)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                    <span className="font-mono-meta text-[9px] sm:text-[10px] tracking-[0.08em] text-[var(--color-brass)] truncate">
                      {project.index} / {BUSINESS_LABELS[project.slug] ?? project.filterGroup}
                    </span>
                    <span className="font-display text-[19px] sm:text-[26px] leading-none text-[var(--color-bone)] transition-colors group-hover:text-[var(--color-brass)]">
                      {project.name}
                    </span>
                    <span className="mt-0.5 font-mono-meta text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[var(--color-ash)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-brass)]">
                      View →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom calm bar — ONLY "Scroll to explore" (removed "3 live products" & bar!) */}
          <div className="relative z-10 flex items-center justify-end">
            <div
              ref={cueRef}
              className="flex items-center gap-2.5 sm:gap-3 font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[var(--color-bone)]/80"
            >
              <span>Scroll to explore</span>
              <span
                aria-hidden="true"
                className="relative h-5 w-[1px] overflow-hidden bg-[var(--color-hairline-strong)]"
              >
                <span className="scroll-cue-line absolute inset-x-0 top-0 h-full bg-[var(--color-brass)]" />
              </span>
            </div>
          </div>
        </div>

        {/* Depth dimming veil when #work glides straight UP on top of the pinned Hero */}
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-black will-change-[opacity]"
          style={{ opacity: 0 }}
        />
      </div>
    </section>
  );
}
