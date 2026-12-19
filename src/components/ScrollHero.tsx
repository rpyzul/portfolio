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
  const phase1TitleRef = useRef<HTMLDivElement | null>(null);
  const phase2TitleRef = useRef<HTMLDivElement | null>(null);
  const sharedLeadRef = useRef<HTMLDivElement | null>(null);
  const projectStripRef = useRef<HTMLDivElement | null>(null);
  const sculptureGroupRef = useRef<HTMLDivElement | null>(null);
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
      smoothX += (pointerX - smoothX) * 0.065;
      smoothY += (pointerY - smoothY) * 0.065;

      const isMobile = window.innerWidth < 1024;
      const p = scrollProgress;

      // Timeline:
      // 0.00 -> 0.42: Phase 1 recedes & COMPLETELY vanishes (zero ghost!)
      // 0.00 -> 0.58: Glass planes converge from abstract scatter -> unified sculpture
      // 0.00 -> 0.58: Shared description + 2 CTAs glide from centered -> Phase 2 left slot
      // 0.40 -> 0.66: Phase 2 headline enters cleanly after Phase 1 is gone
      // 0.50 -> 0.74: 3-project quick-jump strip rises into place
      // 0.72 -> 1.00: United glass planes gradually expand / separate in depth toward next section
      const p1Out = easeInOutCubic(clamp(p / 0.36, 0, 1));
      const converge = easeInOutCubic(clamp(p / 0.56, 0, 1));
      const p2In = easeOutCubic(clamp((p - 0.38) / 0.28, 0, 1));
      const stripIn = easeOutCubic(clamp((p - 0.48) / 0.26, 0, 1));
      const spread = easeInOutCubic(clamp((p - 0.72) / 0.28, 0, 1));

      // Subtle hover strength: softer in Phase 1 (background feel), richer in Phase 2 (hero sculpture)
      const hoverStrength = 0.35 + converge * 0.65;

      // 1) Phase 1 Headline — centered, then vanishes completely before Phase 2 starts
      if (phase1TitleRef.current) {
        const y = p1Out * -56;
        const z = p1Out * -120;
        const rx = p1Out * 12 - smoothY * 1.4 * hoverStrength;
        const ry = smoothX * 1.8 * hoverStrength;
        const scale = 1 - p1Out * 0.08;
        const opacity = clamp(1 - p1Out * 1.15, 0, 1);
        phase1TitleRef.current.style.transform = `perspective(1400px) translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        phase1TitleRef.current.style.opacity = opacity.toFixed(3);
        phase1TitleRef.current.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      }

      // 2) Phase 2 Headline — appears cleanly after Phase 1 is completely gone
      if (phase2TitleRef.current) {
        const y = (1 - p2In) * 44;
        const opacity = p2In;
        phase2TitleRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        phase2TitleRef.current.style.opacity = opacity.toFixed(3);
        phase2TitleRef.current.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      }

      // 3) Shared Description + 2 CTAs — literally glides on GPU from EXACT CENTER (Phase 1) to LEFT (Phase 2)
      if (sharedLeadRef.current) {
        const el = sharedLeadRef.current;
        const parent = el.parentElement;
        const parentW = parent ? parent.clientWidth : window.innerWidth;
        const elW = el.offsetWidth;
        const vh = stageRef.current ? stageRef.current.clientHeight : window.innerHeight;
        const startX = Math.max(0, (parentW - elW) * 0.5);
        const startY = isMobile ? vh * 0.14 : vh * 0.13;
        const endY = isMobile ? vh * 0.04 : vh * 0.04;
        const x = startX * (1 - converge);
        const y = startY + (endY - startY) * converge;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        el.style.textAlign = converge > 0.52 ? 'left' : 'center';
        el.dataset.phase = converge > 0.52 ? 'two' : 'one';
      }

      // 4) 3-project strip rises smoothly in Phase 2
      if (projectStripRef.current) {
        const y = (1 - stripIn) * 34;
        projectStripRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        projectStripRef.current.style.opacity = stripIn.toFixed(3);
        projectStripRef.current.style.pointerEvents = stripIn > 0.4 ? 'auto' : 'none';
      }

      // 5) 3 Glass Planes:
      //    Phase 1: scattered abstractly across the viewport as subtle background
      //    Phase 2: united into the clean stacked 3D sculpture (like screenshot)
      //    Phase 2 -> Next Section: gradually separate / expand along Z & XY axes
      if (sculptureGroupRef.current) {
        const groupRx = 8 - smoothY * 11 * hoverStrength - spread * 12;
        const groupRy = -14 + smoothX * 15 * hoverStrength + spread * 22;
        const groupOpacity = isMobile ? 0.28 + converge * 0.14 - spread * 0.12 : 0.48 + converge * 0.52;
        const groupShiftX = isMobile ? 0 : (1 - converge) * -22 + spread * 4;
        const groupShiftY = isMobile ? (1 - converge) * -6 + spread * -8 : spread * -10;
        sculptureGroupRef.current.style.transform = `translate3d(${groupShiftX.toFixed(1)}%, ${groupShiftY.toFixed(1)}%, 0) perspective(1400px) rotateX(${groupRx.toFixed(2)}deg) rotateY(${groupRy.toFixed(2)}deg)`;
        sculptureGroupRef.current.style.opacity = clamp(groupOpacity, 0.15, 1).toFixed(3);
      }

      if (planeBackRef.current) {
        const scatterX = (1 - converge) * (isMobile ? -38 : -64);
        const scatterY = (1 - converge) * (isMobile ? -26 : -22);
        const scatterRot = (1 - converge) * -18;
        const z = (1 - converge) * -120 + converge * -58 - spread * 95;
        const spX = spread * -26;
        const spY = spread * -22;
        planeBackRef.current.style.transform = `translate3d(${(scatterX + spX).toFixed(1)}%, ${(scatterY + spY).toFixed(1)}%, ${z.toFixed(1)}px) rotate(${(scatterRot - spread * 6).toFixed(2)}deg)`;
      }

      if (planeMidRef.current) {
        const scatterX = (1 - converge) * (isMobile ? 34 : 18);
        const scatterY = (1 - converge) * (isMobile ? 32 : 28);
        const scatterRot = (1 - converge) * 14;
        const z = converge * 0 + spread * 14;
        const spX = spread * 6;
        const spY = spread * -4;
        planeMidRef.current.style.transform = `translate3d(${(scatterX + spX).toFixed(1)}%, ${(scatterY + spY).toFixed(1)}%, ${z.toFixed(1)}px) rotate(${(scatterRot + spread * 4).toFixed(2)}deg)`;
      }

      if (planeFrontRef.current) {
        const scatterX = (1 - converge) * (isMobile ? -28 : -118);
        const scatterY = (1 - converge) * (isMobile ? 42 : 24);
        const scatterRot = (1 - converge) * -11;
        const z = (1 - converge) * -40 + converge * 60 + spread * 105;
        const spX = spread * 24;
        const spY = spread * 18;
        planeFrontRef.current.style.transform = `translate3d(${(scatterX + spX).toFixed(1)}%, ${(scatterY + spY).toFixed(1)}%, ${z.toFixed(1)}px) rotate(${(scatterRot + spread * 8).toFixed(2)}deg)`;
      }

      if (ringsRef.current) {
        const rot = p * 42 + smoothX * 6 * hoverStrength;
        const scale = 0.92 + converge * 0.12 + spread * 0.18;
        ringsRef.current.style.transform = `translate3d(${(smoothX * -12 * hoverStrength).toFixed(1)}px, ${(p * -28).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = clamp(1 - p * 3.8, 0, 1).toFixed(3);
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
      className="relative z-10 h-[210vh] lg:h-[225vh] w-full bg-[var(--color-void)]"
    >
      {/* Unified Sticky 3D Stage — identical choreography on Mobile, Tablet & Desktop */}
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden editorial-guides px-5 sm:px-10 lg:px-14 xl:px-20 pt-20 sm:pt-24 pb-5 sm:pb-8"
      >
        {/* Ambient architectural vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(212,169,85,0.09),transparent_44%),radial-gradient(circle_at_18%_82%,rgba(255,255,255,0.025),transparent_48%)]"
        />

        {/* Deep rotating architectural ring */}
        <div
          ref={ringsRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-[-18%] sm:right-[-10%] lg:right-[-4%] top-[14%] lg:top-[10%] flex h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:h-[580px] lg:w-[580px] items-center justify-center opacity-45 will-change-transform"
        >
          <div className="relative h-full w-full rounded-full border border-[var(--color-hairline-strong)]/55">
            <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-[var(--color-brass)]/25" />
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--color-hairline)]/50" />
            <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--color-hairline)]/50" />
            <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-brass)]" />
          </div>
        </div>

        {/* 3 Architectural Glass Planes: Abstract background (Phase 1) -> Unified sculpture (Phase 2) -> Spreading (Exit) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-[7%] xl:right-[9%] top-1/2 -translate-y-1/2 z-[2] h-[250px] w-[250px] sm:h-[320px] sm:w-[320px] lg:h-[370px] lg:w-[370px] xl:h-[420px] xl:w-[420px]"
        >
          <div
            ref={sculptureGroupRef}
            className="relative h-full w-full will-change-transform"
            style={{
              transformStyle: 'preserve-3d',
              transform: 'perspective(1400px) rotateX(8deg) rotateY(-14deg)',
              opacity: 0.48,
            }}
          >
            {/* Back plane */}
            <div
              ref={planeBackRef}
              className="absolute inset-0 border border-[var(--color-hairline-strong)]/75 will-change-transform"
              style={{
                background:
                  'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(5,5,5,0) 68%)',
              }}
            />
            {/* Mid plane */}
            <div
              ref={planeMidRef}
              className="absolute inset-5 sm:inset-7 border border-[rgba(255,255,255,0.16)] will-change-transform"
              style={{
                background:
                  'linear-gradient(145deg, rgba(212,169,85,0.055) 0%, rgba(5,5,5,0.02) 60%)',
              }}
            >
              <span className="absolute -left-[1px] -top-[1px] h-4 sm:h-5 w-[2px] bg-[var(--color-brass)]" />
              <span className="absolute -left-[1px] -top-[1px] h-[2px] w-4 sm:w-5 bg-[var(--color-brass)]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-4 sm:h-5 w-[2px] bg-[var(--color-brass)]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-[2px] w-4 sm:w-5 bg-[var(--color-brass)]" />
            </div>
            {/* Front plane */}
            <div
              ref={planeFrontRef}
              className="absolute inset-11 sm:inset-16 border border-[var(--color-brass)]/50 flex flex-col justify-between p-4 sm:p-6 will-change-transform"
              style={{
                background:
                  'linear-gradient(155deg, rgba(255,255,255,0.065) 0%, rgba(5,5,5,0.2) 72%)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.48)',
              }}
            >
              <div className="flex items-center justify-between font-mono-meta text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
                <span>Live Work</span>
                <span>01—03</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-[1px] w-full bg-[var(--color-hairline-strong)]" />
                <p className="font-display text-[22px] sm:text-[28px] xl:text-[32px] leading-none text-[var(--color-bone)]/92">
                  Real Results
                </p>
                <p className="font-mono-meta text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
                  Built for people
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Top calm metadata */}
        <div className="relative z-10 flex items-center justify-between gap-4 pt-1">
          <p className="hero-settle-1 font-mono-meta text-[10px] sm:text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            {PROFILE.role} · {PROFILE.availability}
          </p>
          <p className="hero-settle-1 hidden sm:block font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
            {PROFILE.location}
          </p>
        </div>

        {/* Center Interactive Content Area */}
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          {/* Phase 1 Headline: Centered monumental statement (completely disappears before Phase 2!) */}
          <div
            ref={phase1TitleRef}
            className="pointer-events-none absolute inset-x-0 top-[26%] sm:top-[24%] lg:top-[22%] -translate-y-1/2 text-center will-change-transform"
          >
            <h1
              className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(3.3rem, 11.4vw, 9.6rem)', lineHeight: 0.85 }}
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

          {/* Phase 2 Headline: Left-aligned business statement (matches screenshot layout!) */}
          <div
            ref={phase2TitleRef}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute inset-x-0 top-[15%] sm:top-[16%] lg:top-[18%] max-w-full lg:max-w-[58%] space-y-2.5 sm:space-y-3 will-change-transform"
          >
            <p className="font-mono-meta text-[10px] sm:text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
              From business bottleneck to launch
            </p>
            <p className="font-display font-bold text-[clamp(2.35rem,6.2vw,4.5rem)] leading-[0.92] text-[var(--color-bone)]">
              One partner from problem to real results<span className="brass-dot">.</span>
            </p>
          </div>

          {/* SHARED Description + 2 CTAs — moves smoothly from CENTER (Phase 1) into Phase 2 slot! */}
          <div
            ref={sharedLeadRef}
            data-phase="one"
            className="relative z-20 w-full max-w-[540px] lg:max-w-[500px] space-y-5 sm:space-y-6 will-change-transform group"
          >
            <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[var(--color-ash)]">
              I help businesses remove daily bottlenecks and turn ideas into practical products real
              customers actually enjoy using.
            </p>
            <div className="flex flex-wrap items-center gap-3 justify-center group-data-[phase=two]:justify-start">
              <a href="#work" className="btn-brass">
                Explore live work
              </a>
              <Link href="/start" className="btn-outline">
                Start a brief
              </Link>
            </div>
          </div>

          {/* 3-Project Quick-Jump Strip — rises cleanly into Phase 2 */}
          <div
            ref={projectStripRef}
            style={{ opacity: 0, pointerEvents: 'none' }}
            className="absolute inset-x-0 bottom-[2%] sm:bottom-[5%] lg:bottom-[4%] max-w-full lg:max-w-[56%] will-change-transform"
          >
            <div className="grid grid-cols-3 border-y border-[var(--color-hairline-strong)] divide-x divide-[var(--color-hairline-strong)] bg-[var(--color-void)]/55 backdrop-blur-[2px]">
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

        {/* Bottom calm bar */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
              3 live products
            </span>
            <div aria-hidden="true" className="h-[1px] w-20 sm:w-28 bg-[var(--color-hairline-strong)] overflow-hidden">
              <div
                ref={depthBarRef}
                className="h-full w-full origin-left bg-[var(--color-brass)] will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>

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
    </section>
  );
}
