'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { PROFILE, PROJECTS } from '@/data/projects';
import { damp, frameDelta, hasFineHoverPointer } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { findNextLayeredSection, subscribeResize, subscribeScroll } from '@/lib/viewportEvents';

const MORPH_LAMBDA = 6.6;
const POINTER_LAMBDA = 4.2;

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
  pundia: 'Bookkeeping',
  sanding: 'Invitations',
  'wiro-rakindo': '3D Shelving',
};

export function ScrollHero() {
  const reduced = usePrefersReducedMotion();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const recedeRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);

  const metaPhase1Ref = useRef<HTMLSpanElement | null>(null);
  const metaPhase2Ref = useRef<HTMLSpanElement | null>(null);

  const stageInnerRef = useRef<HTMLDivElement | null>(null);
  const phase1TitleRef = useRef<HTMLDivElement | null>(null);
  const phase2HeadlineRef = useRef<HTMLParagraphElement | null>(null);
  const sharedButtonsRef = useRef<HTMLDivElement | null>(null);
  const projectStripRef = useRef<HTMLDivElement | null>(null);

  const planeBackRef = useRef<HTMLDivElement | null>(null);
  const planeMidRef = useRef<HTMLDivElement | null>(null);
  const planeFrontRef = useRef<HTMLDivElement | null>(null);
  const planeTextRef = useRef<HTMLDivElement | null>(null);
  const ringsRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced) return;

    let active = true;

    // Cache layout metrics on mount, resize, and font load to avoid reflow reads inside rAF.
    const layout = {
      isMobile: window.innerWidth < 1024,
      innerW: 0,
      innerH: 0,
      p1H: 0,
      p2H: 0,
      btnW: 0,
      btnH: 0,
      stripH: 0,
    };

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    let targetMorph = 0;
    let smoothMorph = 0;
    let targetExit = 0;
    let smoothExit = 0;
    let lastTs = 0;
    let rafId = 0;

    function tick(now: number) {
      rafId = 0;
      const dt = frameDelta(now, lastTs);
      lastTs = now;
      smoothMorph = damp(smoothMorph, targetMorph, MORPH_LAMBDA, dt);
      smoothExit = damp(smoothExit, targetExit, MORPH_LAMBDA, dt);
      smoothX = damp(smoothX, pointerX, POINTER_LAMBDA, dt);
      smoothY = damp(smoothY, pointerY, POINTER_LAMBDA, dt);

      const morphSettled = Math.abs(targetMorph - smoothMorph) < 0.0004;
      const exitSettled = Math.abs(targetExit - smoothExit) < 0.0004;
      const xSettled = Math.abs(pointerX - smoothX) < 0.001;
      const ySettled = Math.abs(pointerY - smoothY) < 0.001;

      if (morphSettled) smoothMorph = targetMorph;
      if (exitSettled) smoothExit = targetExit;
      if (xSettled) smoothX = pointerX;
      if (ySettled) smoothY = pointerY;

      const { isMobile, innerW, innerH, p1H, p2H, btnW, btnH, stripH } = layout;
      const p = smoothMorph;
      const ex = smoothExit;

      const p1Out = easeInOutCubic(clamp(p / 0.46, 0, 1));
      const converge = easeInOutCubic(clamp(p / 0.78, 0, 1));
      const p2In = easeOutCubic(clamp((p - 0.34) / 0.36, 0, 1));
      const stripIn = easeOutCubic(clamp((p - 0.5) / 0.34, 0, 1));
      const plateTextIn = easeOutCubic(clamp((p - 0.52) / 0.34, 0, 1));
      const metaSwap = easeInOutCubic(clamp((p - 0.22) / 0.38, 0, 1));
      const spread = easeInOutCubic(ex);

      const hoverStrength = 0.2 + converge * 0.8;

      if (recedeRef.current) {
        const scale = 1 - ex * 0.05;
        const y = ex * -28;
        recedeRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (veilRef.current) {
        veilRef.current.style.opacity = (ex * 0.55).toFixed(3);
      }

      if (metaPhase1Ref.current) {
        const op = clamp(1 - metaSwap * 1.4, 0, 1);
        metaPhase1Ref.current.style.opacity = op.toFixed(3);
        metaPhase1Ref.current.style.transform = `translate3d(0, ${(metaSwap * -8).toFixed(2)}px, 0)`;
        metaPhase1Ref.current.setAttribute('aria-hidden', op <= 0.05 ? 'true' : 'false');
      }
      if (metaPhase2Ref.current) {
        const op = clamp((metaSwap - 0.2) * 1.35, 0, 1);
        metaPhase2Ref.current.style.opacity = op.toFixed(3);
        metaPhase2Ref.current.style.transform = `translate3d(0, ${((1 - metaSwap) * 8).toFixed(2)}px, 0)`;
        metaPhase2Ref.current.setAttribute('aria-hidden', op <= 0.05 ? 'true' : 'false');
      }

      const p1El = phase1TitleRef.current;
      const p2El = phase2HeadlineRef.current;
      const btnEl = sharedButtonsRef.current;
      const stripEl = projectStripRef.current;

      if (p1El && p2El && btnEl && stripEl && innerW > 0) {
        const btnGap = isMobile ? 22 : 28;
        const stripGap = isMobile ? 24 : 36;

        const p1TotalH = p1H + btnGap + btnH;
        const p1Top = Math.max(12, (innerH - p1TotalH) * 0.46);
        const p1BtnY = p1Top + p1H + btnGap;
        const p1BtnX = Math.max(0, (innerW - btnW) * 0.5);

        const p2TotalH = p2H + btnGap + btnH + stripGap + stripH;
        const p2Top = Math.max(12, (innerH - p2TotalH) * 0.48);
        const p2BtnY = p2Top + p2H + btnGap;
        const p2StripY = p2BtnY + btnH + stripGap;

        const p1Y = p1Top - p1Out * 42;
        const p1Scale = 1 - p1Out * 0.055;
        const p1Op = clamp(1 - p1Out * 1.25, 0, 1);
        p1El.style.transform = `translate3d(0, ${p1Y.toFixed(2)}px, 0) scale(${p1Scale.toFixed(4)})`;
        p1El.style.opacity = p1Op.toFixed(3);
        p1El.style.visibility = p1Op <= 0.01 ? 'hidden' : 'visible';

        const p2Y = p2Top + (1 - p2In) * 24;
        p2El.style.transform = `translate3d(0, ${p2Y.toFixed(2)}px, 0)`;
        p2El.style.opacity = p2In.toFixed(3);
        p2El.style.visibility = p2In <= 0.01 ? 'hidden' : 'visible';
        p2El.setAttribute('aria-hidden', p2In <= 0.1 ? 'true' : 'false');

        const btnX = p1BtnX * (1 - converge);
        const btnY = p1BtnY + (p2BtnY - p1BtnY) * converge;
        btnEl.style.transform = `translate3d(${btnX.toFixed(2)}px, ${btnY.toFixed(2)}px, 0)`;

        const stripY = p2StripY + (1 - stripIn) * 22;
        stripEl.style.transform = `translate3d(0, ${stripY.toFixed(2)}px, 0)`;
        stripEl.style.opacity = stripIn.toFixed(3);
        stripEl.style.pointerEvents = stripIn > 0.35 ? 'auto' : 'none';
        stripEl.setAttribute('aria-hidden', stripIn <= 0.35 ? 'true' : 'false');
      }

      const groupShiftX = isMobile ? 0 : (1 - converge) * -170 + spread * 14;
      const groupShiftY = isMobile ? (1 - converge) * -12 - spread * 16 : -spread * 16;
      const tiltX = converge * 7 - smoothY * 7 * hoverStrength - spread * 6;
      const tiltY = converge * -11 + smoothX * 10 * hoverStrength + spread * 10;

      if (planeBackRef.current) {
        const bx = groupShiftX + (1 - converge) * (isMobile ? -62 : -200) - spread * (isMobile ? 28 : 56);
        const by = groupShiftY + (1 - converge) * (isMobile ? -52 : -62) - spread * (isMobile ? 20 : 34);
        const px = smoothX * -6 * hoverStrength;
        const py = smoothY * -5 * hoverStrength;
        const sc = 0.94 + converge * 0.04 + spread * 0.08;
        const op = isMobile ? 0.22 + converge * 0.14 - spread * 0.14 : 0.42 + converge * 0.44 - spread * 0.18;
        planeBackRef.current.style.transform = `translate3d(${(bx + px).toFixed(2)}px, ${(by + py).toFixed(2)}px, 0) perspective(1100px) rotateX(${(tiltX * 0.7).toFixed(2)}deg) rotateY(${(tiltY * 0.7).toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        planeBackRef.current.style.opacity = clamp(op, 0.1, 0.9).toFixed(3);
      }

      if (planeMidRef.current) {
        const mx = groupShiftX + (1 - converge) * 58 + spread * (isMobile ? 10 : 14);
        const my = groupShiftY + (1 - converge) * (isMobile ? 48 : 60) - spread * (isMobile ? 6 : 8);
        const px = smoothX * 2 * hoverStrength;
        const py = smoothY * 2 * hoverStrength;
        const sc = 0.97 + converge * 0.03 + spread * 0.05;
        const op = isMobile ? 0.24 + converge * 0.15 - spread * 0.14 : 0.46 + converge * 0.48 - spread * 0.16;
        planeMidRef.current.style.transform = `translate3d(${(mx + px).toFixed(2)}px, ${(my + py).toFixed(2)}px, 0) perspective(1100px) rotateX(${(tiltX * 0.9).toFixed(2)}deg) rotateY(${(tiltY * 0.9).toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        planeMidRef.current.style.opacity = clamp(op, 0.12, 0.96).toFixed(3);
      }

      if (planeFrontRef.current) {
        const fx = groupShiftX + (1 - converge) * (isMobile ? -48 : -310) + spread * (isMobile ? 28 : 58);
        const fy = groupShiftY + (1 - converge) * (isMobile ? 68 : 42) + spread * (isMobile ? 22 : 34);
        const px = smoothX * 9 * hoverStrength;
        const py = smoothY * 7 * hoverStrength;
        const sc = 0.98 + converge * 0.04 + spread * 0.08;
        const op = isMobile ? 0.25 + converge * 0.16 - spread * 0.14 : 0.48 + converge * 0.52 - spread * 0.12;
        planeFrontRef.current.style.transform = `translate3d(${(fx + px).toFixed(2)}px, ${(fy + py).toFixed(2)}px, 0) perspective(1100px) rotateX(${(tiltX * 1.1).toFixed(2)}deg) rotateY(${(tiltY * 1.1).toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        planeFrontRef.current.style.opacity = clamp(op, 0.14, 1).toFixed(3);
      }

      if (planeTextRef.current) {
        planeTextRef.current.style.opacity = plateTextIn.toFixed(3);
      }

      if (ringsRef.current) {
        const rot = p * 20 + spread * 18 + smoothX * 3 * hoverStrength;
        const sc = 0.94 + converge * 0.06 + spread * 0.12;
        ringsRef.current.style.transform = `translate3d(${(smoothX * -8 * hoverStrength).toFixed(2)}px, ${(p * -10 - spread * 22).toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = clamp(1 - p * 3.5, 0, 1).toFixed(3);
      }

      if (!morphSettled || !exitSettled || !xSettled || !ySettled) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function measureLayout() {
      layout.isMobile = window.innerWidth < 1024;
      const inner = stageInnerRef.current;
      const p1El = phase1TitleRef.current;
      const p2El = phase2HeadlineRef.current;
      const btnEl = sharedButtonsRef.current;
      const stripEl = projectStripRef.current;

      if (!inner || !p1El || !p2El || !btnEl || !stripEl) return;
      layout.innerW = inner.clientWidth;
      layout.innerH = inner.clientHeight;
      layout.p1H = p1El.offsetHeight;
      layout.p2H = p2El.offsetHeight;
      layout.btnW = btnEl.offsetWidth;
      layout.btnH = btnEl.offsetHeight;
      layout.stripH = stripEl.offsetHeight;
    }

    function measureScroll() {
      const track = trackRef.current;
      if (!track) return;
      const vh = window.innerHeight || 1;
      const rect = track.getBoundingClientRect();

      targetMorph = clamp(-rect.top / vh, 0, 1);

      const next = findNextLayeredSection(track);
      if (next) {
        const nextTop = next.getBoundingClientRect().top;
        targetExit = clamp((vh - nextTop) / vh, 0, 1);
      } else {
        targetExit = 0;
      }

      schedule();
    }

    function onResize() {
      measureLayout();
      measureScroll();
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || targetExit >= 1) return;
      if (!hasFineHoverPointer()) return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    }

    measureLayout();
    measureScroll();
    document.fonts?.ready.then(() => {
      if (!active) return;
      measureLayout();
      schedule();
    });

    const unsubScroll = subscribeScroll(measureScroll);
    const unsubResize = subscribeResize(onResize);
    const pointerFine = hasFineHoverPointer();
    if (pointerFine) {
      window.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      active = false;
      unsubScroll();
      unsubResize();
      if (pointerFine) {
        window.removeEventListener('pointermove', onMove);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  if (reduced) {
    return (
      <section
        aria-label="Introduction"
        data-layered-section="true"
        className="relative z-10 w-full bg-[var(--color-void)] editorial-guides px-5 sm:px-10 lg:px-14 xl:px-20 pt-28 sm:pt-32 pb-16 sm:pb-20"
      >
        <div className="mx-auto flex min-h-[calc(100dvh-160px)] max-w-[1120px] flex-col justify-between gap-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-meta text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
              {PROFILE.role} · {PROFILE.availability}
            </span>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
              {PROFILE.location}
            </span>
          </div>

          <div className="flex flex-col items-center gap-6 text-center py-6">
            <h1
              className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(3.15rem, 10.4vw, 8.8rem)', lineHeight: 0.86 }}
            >
              <span className="block">
                Real problems
                <span className="brass-dot">.</span>
              </span>
              <span className="block">
                Shipped fast
                <span className="brass-dot">.</span>
              </span>
            </h1>
            <p className="max-w-[540px] text-[15px] sm:text-[17px] leading-[1.6] text-[var(--color-ash)]">
              I help businesses remove daily bottlenecks and turn ideas into practical products real
              customers actually enjoy using.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a href="#work" className="btn-brass">
                View live work
              </a>
              <Link href="/start" className="btn-outline">
                Start a brief
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--color-hairline-strong)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-hairline-strong)] bg-[#050505]/85">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={project.caseStudyPath}
                className="group flex min-h-[64px] flex-col justify-center gap-1 py-4 px-3 sm:px-5 transition-colors hover:text-[var(--color-brass)]"
              >
                <span className="font-mono-meta text-[10px] tracking-[0.08em] text-[var(--color-brass)]">
                  {project.index} / {BUSINESS_LABELS[project.slug] ?? project.filterGroup}
                </span>
                <span className="font-display text-[24px] sm:text-[26px] leading-none text-[var(--color-bone)] transition-colors group-hover:text-[var(--color-brass)]">
                  {project.name}
                </span>
                <span className="mt-0.5 font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--color-ash)] group-hover:text-[var(--color-brass)]">
                  View case study →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    // 300vh track with -100vh bottom overlap: 0..100vh morphs hero, 100..200vh holds hero under incoming #work.
    <section
      ref={trackRef}
      aria-label="Introduction"
      data-layered-section="true"
      className="relative z-10 h-[300vh] -mb-[100vh] w-full bg-[var(--color-void)]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[var(--color-void)]">
        <div
          ref={recedeRef}
          className="relative flex h-full w-full flex-col justify-between editorial-guides px-5 sm:px-10 lg:px-14 xl:px-20 pt-24 sm:pt-28 pb-6 sm:pb-9 origin-top"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(212,169,85,0.09),transparent_44%),radial-gradient(circle_at_18%_82%,rgba(255,255,255,0.025),transparent_48%)]"
          />

          <div
            ref={ringsRef}
            aria-hidden="true"
            className="pointer-events-none absolute right-[-20%] sm:right-[-10%] lg:right-[-4%] top-[16%] lg:top-[12%] flex h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] lg:h-[540px] lg:w-[540px] items-center justify-center opacity-40"
          >
            <div className="relative h-full w-full rounded-full border border-[var(--color-hairline-strong)]/55">
              <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-[var(--color-brass)]/25" />
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--color-hairline)]/50" />
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--color-hairline)]/50" />
              <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-brass)]" />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-[7%] xl:right-[9%] top-1/2 -translate-y-1/2 z-[2] h-[240px] w-[240px] sm:h-[310px] sm:w-[310px] lg:h-[360px] lg:w-[360px] xl:h-[400px] xl:w-[400px]"
          >
            <div
              ref={planeBackRef}
              className="absolute inset-0 z-[1] border border-[var(--color-hairline-strong)]/75"
              style={{
                opacity: 0.42,
                background:
                  'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(5,5,5,0) 68%)',
              }}
            />
            <div
              ref={planeMidRef}
              className="absolute inset-5 sm:inset-7 z-[2] border border-[rgba(255,255,255,0.18)]"
              style={{
                opacity: 0.46,
                background:
                  'linear-gradient(145deg, rgba(212,169,85,0.055) 0%, rgba(5,5,5,0.02) 60%)',
              }}
            >
              <span className="absolute -left-[1px] -top-[1px] h-4 sm:h-5 w-[2px] bg-[var(--color-brass)]" />
              <span className="absolute -left-[1px] -top-[1px] h-[2px] w-4 sm:w-5 bg-[var(--color-brass)]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-4 sm:h-5 w-[2px] bg-[var(--color-brass)]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-[2px] w-4 sm:w-5 bg-[var(--color-brass)]" />
            </div>
            <div
              ref={planeFrontRef}
              className="absolute inset-11 sm:inset-16 z-[3] border border-[var(--color-brass)]/55 p-4 sm:p-6"
              style={{
                opacity: 0.48,
                background:
                  'linear-gradient(155deg, rgba(255,255,255,0.065) 0%, rgba(5,5,5,0.22) 72%)',
                boxShadow: '0 22px 52px rgba(0,0,0,0.42)',
              }}
            >
              <div
                ref={planeTextRef}
                style={{ opacity: 0 }}
                className="hidden lg:flex h-full w-full flex-col justify-between"
              >
                <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
                  <span>Live Work</span>
                  <span>01 / 03</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-[1px] w-full bg-[var(--color-hairline-strong)]" />
                  <p className="font-display text-[26px] xl:text-[30px] leading-none text-[var(--color-bone)]/92">
                    Real Results
                  </p>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-ash)]">
                    Built for people
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4 pt-2 sm:pt-3">
            <div className="relative min-h-6 flex-1 min-w-0">
              <span
                ref={metaPhase1Ref}
                className="block whitespace-nowrap truncate font-mono-meta text-[10px] sm:text-[12px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[var(--color-brass)]"
              >
                {PROFILE.role} · {PROFILE.availability}
              </span>
              <span
                ref={metaPhase2Ref}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-y-0 left-0 flex items-center whitespace-nowrap font-mono-meta text-[10px] sm:text-[12px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[var(--color-brass)]"
              >
                From business bottleneck to launch
              </span>
            </div>
            <p className="hero-settle-1 hidden sm:block shrink-0 whitespace-nowrap font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash)]">
              {PROFILE.location}
            </p>
          </div>

          <div ref={stageInnerRef} className="relative z-10 flex-1 w-full">
            <div
              ref={phase1TitleRef}
              className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center gap-5 sm:gap-6 text-center"
            >
              <h1
                className="font-display font-extrabold text-[var(--color-bone)] tracking-[-0.03em]"
                style={{ fontSize: 'clamp(3.15rem, 10.4vw, 8.8rem)', lineHeight: 0.86 }}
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
              <p className="max-w-[500px] text-[15px] sm:text-[17px] leading-[1.6] text-[var(--color-ash)]">
                I help businesses remove daily bottlenecks and turn ideas into practical products
                real customers actually enjoy using.
              </p>
            </div>

            <p
              ref={phase2HeadlineRef}
              aria-hidden="true"
              style={{ opacity: 0, visibility: 'hidden' }}
              className="pointer-events-none absolute left-0 top-0 max-w-[560px] text-[clamp(1.5rem,2.9vw,2.4rem)] font-semibold leading-[1.24] tracking-[-0.02em] text-[var(--color-bone)] text-left"
            >
              I help businesses remove daily bottlenecks and turn ideas into practical products real
              customers actually enjoy using
              <span className="brass-dot">.</span>
            </p>

            <div
              ref={sharedButtonsRef}
              className="absolute left-0 top-0 z-20 inline-flex flex-wrap items-center justify-center gap-3"
            >
              <a href="#work" className="btn-brass">
                View live work
              </a>
              <Link href="/start" className="btn-outline">
                Start a brief
              </Link>
            </div>

            <div
              ref={projectStripRef}
              aria-hidden="true"
              style={{ opacity: 0, pointerEvents: 'none' }}
              className="absolute left-0 top-0 w-full max-w-full lg:max-w-[56%]"
            >
              <div className="grid grid-cols-3 border-y border-[var(--color-hairline-strong)] divide-x divide-[var(--color-hairline-strong)] bg-[#050505]/90">
                {PROJECTS.map((project) => (
                  <Link
                    key={project.slug}
                    href={project.caseStudyPath}
                    className="group relative flex min-h-[68px] flex-col justify-center gap-1 py-3 px-2 sm:px-4 first:pl-1 last:pr-1 overflow-hidden transition-colors duration-200 hover:text-[var(--color-brass)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--color-brass)] transition-[scale] duration-300 ease-[var(--ease-out)] group-hover:scale-x-100"
                    />
                    <span className="font-mono-meta text-[9px] sm:text-[10px] tracking-[0.06em] text-[var(--color-brass)]">
                      {project.index} / {BUSINESS_LABELS[project.slug] ?? project.filterGroup}
                    </span>
                    <span className="font-display text-[19px] sm:text-[26px] leading-none text-[var(--color-bone)] transition-colors group-hover:text-[var(--color-brass)]">
                      {project.name}
                    </span>
                    <span className="mt-0.5 font-mono-meta text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[var(--color-ash)] transition-[translate,color] duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:text-[var(--color-brass)]">
                      View →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-end">
            <div
              ref={cueRef}
              className="flex items-center gap-2.5 sm:gap-3 font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[var(--color-bone)]/80"
            >
              <span>Scroll to work</span>
              <span
                aria-hidden="true"
                className="relative h-5 w-[1px] overflow-hidden bg-[var(--color-control-border)]"
              >
                <span className="scroll-cue-line absolute inset-x-0 top-0 h-full bg-[var(--color-brass)]" />
              </span>
            </div>
          </div>
        </div>

        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-black"
          style={{ opacity: 0 }}
        />
      </div>
    </section>
  );
}
