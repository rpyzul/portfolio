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
  const sharedMorphRef = useRef<HTMLDivElement | null>(null);
  const sharedTextRef = useRef<HTMLParagraphElement | null>(null);
  const sharedButtonsRef = useRef<HTMLDivElement | null>(null);
  const projectStripRef = useRef<HTMLDivElement | null>(null);

  const sculptureGroupRef = useRef<HTMLDivElement | null>(null);
  const planeBackRef = useRef<HTMLDivElement | null>(null);
  const planeMidRef = useRef<HTMLDivElement | null>(null);
  const planeFrontRef = useRef<HTMLDivElement | null>(null);
  const planeTextRef = useRef<HTMLDivElement | null>(null);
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
    let morphProgress = 0; // 0 (Phase 1) -> 1 (Phase 2 fully settled)
    let exitOverlap = 0;   // 0 (work below fold) -> 1 (work completely covers Hero)
    let rafId = 0;

    function measureProgress() {
      const track = trackRef.current;
      if (!track) return;
      const vh = window.innerHeight || 1;
      const rect = track.getBoundingClientRect();

      // Phase 1 -> Phase 2 runs cleanly across the first 100vh of scrolling
      morphProgress = clamp(-rect.top / vh, 0, 1);

      // Exit overlap is driven directly by the next section (#work) sliding up over the Hero
      const next = track.nextElementSibling as HTMLElement | null;
      if (next) {
        const nextTop = next.getBoundingClientRect().top;
        exitOverlap = clamp((vh - nextTop) / vh, 0, 1);
      } else {
        exitOverlap = 0;
      }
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
      const p = morphProgress;
      const ex = exitOverlap; // 0 -> 1 smoothly ALL THE WAY as Selected Work covers Hero!

      const p1Out = easeInOutCubic(clamp(p / 0.52, 0, 1));
      const converge = easeInOutCubic(clamp(p / 0.78, 0, 1));
      const stripIn = easeOutCubic(clamp((p - 0.56) / 0.34, 0, 1));
      const textFadeIn = easeOutCubic(clamp((p - 0.5) / 0.36, 0, 1));
      const metaSwap = easeInOutCubic(clamp((p - 0.25) / 0.4, 0, 1));
      const spread = easeInOutCubic(ex); // smooth continuous spread until next section reaches top!

      // Subtle hover in Phase 1 (calm background grid), richer 3D tilt in Phase 2
      const hoverStrength = 0.28 + converge * 0.72;

      // Hero recede + dim veil as #work glides straight UP over it (matches every other LayeredSection!)
      if (recedeRef.current) {
        const scale = 1 - ex * 0.055;
        const y = ex * -32;
        recedeRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (veilRef.current) {
        veilRef.current.style.opacity = (ex * 0.58).toFixed(3);
      }

      // Top-left meta swap: AI Product Builder... -> From business bottleneck to launch
      if (metaPhase1Ref.current) {
        metaPhase1Ref.current.style.opacity = clamp(1 - metaSwap * 1.4, 0, 1).toFixed(3);
        metaPhase1Ref.current.style.transform = `translate3d(0, ${(metaSwap * -8).toFixed(1)}px, 0)`;
      }
      if (metaPhase2Ref.current) {
        metaPhase2Ref.current.style.opacity = clamp((metaSwap - 0.25) * 1.4, 0, 1).toFixed(3);
        metaPhase2Ref.current.style.transform = `translate3d(0, ${((1 - metaSwap) * 8).toFixed(1)}px, 0)`;
      }

      // 1) Phase 1 monumental headline — generous top breathing room, vanishes 100% before Phase 2 settles
      if (phase1TitleRef.current) {
        const y = p1Out * -58;
        const z = p1Out * -120;
        const rx = p1Out * 10 - smoothY * 1.2 * hoverStrength;
        const ry = smoothX * 1.5 * hoverStrength;
        const scale = 1 - p1Out * 0.08;
        const opacity = clamp(1 - p1Out * 1.25, 0, 1);
        phase1TitleRef.current.style.transform = `perspective(1400px) translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        phase1TitleRef.current.style.opacity = opacity.toFixed(3);
        phase1TitleRef.current.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      }

      // 2) SHARED description -> morphs left & becomes the Phase 2 headline, with the 2 buttons moving beneath it!
      if (sharedMorphRef.current && sharedTextRef.current && sharedButtonsRef.current) {
        const el = sharedMorphRef.current;
        const parent = el.parentElement;
        const parentW = parent ? parent.clientWidth : window.innerWidth;
        const elW = el.offsetWidth;
        const vh = stageRef.current ? stageRef.current.clientHeight : window.innerHeight;

        const startX = Math.max(0, (parentW - elW) * 0.5);
        const startY = isMobile ? vh * 0.13 : vh * 0.16;
        const endY = isMobile ? vh * -0.06 : vh * -0.04;

        const x = startX * (1 - converge);
        const y = startY + (endY - startY) * converge;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        el.dataset.phase = converge > 0.5 ? 'two' : 'one';

        // Smooth scale up so Phase 1 description becomes a crisp, bold editorial headline in Phase 2
        const textScale = 1 + converge * (isMobile ? 0.18 : 0.34);
        const textWeight = converge > 0.5 ? '600' : '400';
        sharedTextRef.current.style.transform = `scale(${textScale.toFixed(4)})`;
        sharedTextRef.current.style.transformOrigin = converge > 0.5 ? 'left top' : 'center top';
        sharedTextRef.current.style.fontWeight = textWeight;
        sharedTextRef.current.style.color =
          converge > 0.45 ? 'var(--color-bone)' : 'var(--color-ash)';
        sharedTextRef.current.style.textAlign = converge > 0.5 ? 'left' : 'center';

        // Push buttons cleanly downward so the scaled-up Phase 2 headline has generous spacing below it
        const btnOffsetY = converge * (isMobile ? 26 : 44);
        sharedButtonsRef.current.style.transform = `translate3d(0, ${btnOffsetY.toFixed(1)}px, 0)`;
        sharedButtonsRef.current.style.justifyContent = converge > 0.5 ? 'flex-start' : 'center';
      }

      // 3) 3-project quick-jump strip rises cleanly below the buttons in Phase 2
      if (projectStripRef.current) {
        const y = (1 - stripIn) * 32;
        projectStripRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        projectStripRef.current.style.opacity = stripIn.toFixed(3);
        projectStripRef.current.style.pointerEvents = stripIn > 0.4 ? 'auto' : 'none';
      }

      // 4) 3 Glass Planes:
      //    Phase 1: UPRIGHT (0° rotation!), scattered abstractly by LOCATION like architectural grid tiles
      //    Phase 2: Converge into the sleek unified 3D sculpture on the right
      //    Exit (driven by real #work overlap): Slowly, gracefully separate all the way until covered
      if (sculptureGroupRef.current) {
        const groupRx = converge * 9 - smoothY * 9 * hoverStrength - spread * 8;
        const groupRy = converge * -14 + smoothX * 12 * hoverStrength + spread * 14;
        const groupOpacity = isMobile
          ? 0.28 + converge * 0.14 - spread * 0.16
          : 0.46 + converge * 0.54 - spread * 0.15;
        const groupShiftX = isMobile ? 0 : (1 - converge) * -28 + spread * 3;
        const groupShiftY = isMobile ? (1 - converge) * -4 + spread * -8 : spread * -6;

        sculptureGroupRef.current.style.transform = `translate3d(${groupShiftX.toFixed(1)}%, ${groupShiftY.toFixed(1)}%, 0) perspective(1400px) rotateX(${groupRx.toFixed(2)}deg) rotateY(${groupRy.toFixed(2)}deg)`;
        sculptureGroupRef.current.style.opacity = clamp(groupOpacity, 0.14, 1).toFixed(3);
      }

      // Strictly upright (0° rotation!) in Phase 1 — pure location scatter like clean background grid boxes
      if (planeBackRef.current) {
        const scatterX = (1 - converge) * (isMobile ? -34 : -82);
        const scatterY = (1 - converge) * (isMobile ? -28 : -24);
        const z = (1 - converge) * -80 + converge * -54 - spread * 88;
        const spX = spread * -22;
        const spY = spread * -18;
        planeBackRef.current.style.transform = `translate3d(${(scatterX + spX).toFixed(1)}%, ${(scatterY + spY).toFixed(1)}%, ${z.toFixed(1)}px)`;
      }

      if (planeMidRef.current) {
        const scatterX = (1 - converge) * (isMobile ? 36 : 22);
        const scatterY = (1 - converge) * (isMobile ? 30 : 28);
        const z = converge * 0 + spread * 12;
        const spX = spread * 6;
        const spY = spread * -5;
        planeMidRef.current.style.transform = `translate3d(${(scatterX + spX).toFixed(1)}%, ${(scatterY + spY).toFixed(1)}%, ${z.toFixed(1)}px)`;
      }

      if (planeFrontRef.current) {
        const scatterX = (1 - converge) * (isMobile ? -24 : -132);
        const scatterY = (1 - converge) * (isMobile ? 42 : 18);
        const z = (1 - converge) * -30 + converge * 56 + spread * 96;
        const spX = spread * 22;
        const spY = spread * 16;
        planeFrontRef.current.style.transform = `translate3d(${(scatterX + spX).toFixed(1)}%, ${(scatterY + spY).toFixed(1)}%, ${z.toFixed(1)}px)`;
      }

      // Text inside the glass plate is STRICTLY opacity 0 during Phase 1!
      if (planeTextRef.current) {
        planeTextRef.current.style.opacity = textFadeIn.toFixed(3);
      }

      if (ringsRef.current) {
        const rot = p * 26 + spread * 24 + smoothX * 4 * hoverStrength;
        const scale = 0.94 + converge * 0.08 + spread * 0.14;
        ringsRef.current.style.transform = `translate3d(${(smoothX * -10 * hoverStrength).toFixed(1)}px, ${(p * -14 + spread * -26).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = clamp(1 - p * 3.5, 0, 1).toFixed(3);
      }

      if (depthBarRef.current) {
        const total = clamp((p + ex) / 2, 0, 1);
        depthBarRef.current.style.transform = `scaleX(${total.toFixed(4)})`;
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
    /* h-[300vh] + mb-[-100vh]:
       - 0..100vh: Hero morphs smoothly Phase 1 -> Phase 2
       - 100..200vh: Hero STAYS PINNED underneath while #work physically glides straight UP over it! */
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
        {/* Receding Hero content wrapper (matches LayeredSection behavior!) */}
        <div
          ref={recedeRef}
          className="relative flex h-full w-full flex-col justify-between editorial-guides px-5 sm:px-10 lg:px-14 xl:px-20 pt-24 sm:pt-28 pb-5 sm:pb-8 origin-top will-change-transform"
        >
          {/* Ambient architectural depth vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(212,169,85,0.09),transparent_44%),radial-gradient(circle_at_18%_82%,rgba(255,255,255,0.025),transparent_48%)]"
          />

          {/* Subtle rotating architectural ring */}
          <div
            ref={ringsRef}
            aria-hidden="true"
            className="pointer-events-none absolute right-[-18%] sm:right-[-10%] lg:right-[-4%] top-[16%] lg:top-[12%] flex h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:h-[560px] lg:w-[560px] items-center justify-center opacity-40 will-change-transform"
          >
            <div className="relative h-full w-full rounded-full border border-[var(--color-hairline-strong)]/55">
              <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-[var(--color-brass)]/25" />
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--color-hairline)]/50" />
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--color-hairline)]/50" />
              <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-brass)]" />
            </div>
          </div>

          {/* 3 Upright Glass Planes: Grid scatter (Phase 1, text hidden) -> United sculpture (Phase 2) -> Gentle spread (Exit) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-[7%] xl:right-[9%] top-1/2 -translate-y-1/2 z-[2] h-[250px] w-[250px] sm:h-[320px] sm:w-[320px] lg:h-[370px] lg:w-[370px] xl:h-[420px] xl:w-[420px]"
          >
            <div
              ref={sculptureGroupRef}
              className="relative h-full w-full will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'perspective(1400px) rotateX(0deg) rotateY(0deg)',
                opacity: 0.46,
              }}
            >
              {/* Back plane */}
              <div
                ref={planeBackRef}
                className="absolute inset-0 border border-[var(--color-hairline-strong)]/70 will-change-transform"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(255,255,255,0.025) 0%, rgba(5,5,5,0) 68%)',
                }}
              />
              {/* Mid plane */}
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
              {/* Front plane */}
              <div
                ref={planeFrontRef}
                className="absolute inset-11 sm:inset-16 border border-[var(--color-brass)]/50 p-4 sm:p-6 will-change-transform"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(255,255,255,0.06) 0%, rgba(5,5,5,0.18) 72%)',
                  boxShadow: '0 24px 64px rgba(0,0,0,0.46)',
                }}
              >
                {/* Hidden (opacity 0) in Phase 1 — smoothly appears in Phase 2 */}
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
          </div>

          {/* Top calm meta row: swaps smoothly to "From business bottleneck to launch" in Phase 2 */}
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

          {/* Center Interactive Stage */}
          <div className="relative z-10 flex-1 flex flex-col justify-center pt-6 sm:pt-10">
            {/* Phase 1 Headline — spacious breathing room from top edge, 100% gone before Phase 2 */}
            <div
              ref={phase1TitleRef}
              className="pointer-events-none absolute inset-x-0 top-[30%] sm:top-[29%] lg:top-[28%] -translate-y-1/2 text-center will-change-transform"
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

            {/* SHARED description -> glides left & becomes Phase 2's main headline; buttons follow cleanly below! */}
            <div
              ref={sharedMorphRef}
              data-phase="one"
              className="relative z-20 w-full max-w-[520px] lg:max-w-[490px] space-y-6 will-change-transform"
            >
              <p
                ref={sharedTextRef}
                className="text-[16px] sm:text-[18px] leading-[1.48] text-[var(--color-ash)] text-center transition-colors duration-300 will-change-transform"
              >
                I help businesses remove daily bottlenecks and turn ideas into practical products
                real customers actually enjoy using.
              </p>
              <div
                ref={sharedButtonsRef}
                className="flex flex-wrap items-center justify-center gap-3 will-change-transform"
              >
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
