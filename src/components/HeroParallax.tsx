'use client';

import { useEffect, useRef } from 'react';
import { MagneticPill } from '@/components/MagneticPill';
import { PROFILE } from '@/data/projects';

interface HeroParallaxProps {
  linkedinUrl: string;
}

export function HeroParallax({ linkedinUrl }: HeroParallaxProps) {
  const headlineRef = useRef<HTMLDivElement>(null);
  const sculptureRef = useRef<HTMLDivElement>(null);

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
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    function tick() {
      smoothX += (pointerX - smoothX) * 0.06;
      smoothY += (pointerY - smoothY) * 0.06;

      const clampedScroll = Math.min(scrollY, 700);
      if (headlineRef.current) {
        const y = clampedScroll * 0.14;
        const opacity = Math.max(0.2, 1 - clampedScroll / 760);
        headlineRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        headlineRef.current.style.opacity = opacity.toFixed(3);
      }

      if (sculptureRef.current) {
        const ry = smoothX * 16 - 14;
        const rx = -smoothY * 12 + 10;
        const y = clampedScroll * -0.1;
        sculptureRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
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
      aria-labelledby="hero-heading"
      className="relative overflow-hidden px-6 sm:px-12 lg:px-20 pt-14 sm:pt-24 lg:pt-28 pb-20 sm:pb-28 lg:pb-36"
    >
      {/* Minimal 3D architectural glass planes (desktop only, monochrome) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-14 top-16 h-[420px] w-[420px]"
      >
        <div
          ref={sculptureRef}
          className="relative h-full w-full will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'perspective(1200px) rotateX(10deg) rotateY(-14deg)',
          }}
        >
          <div
            className="absolute inset-0 border border-[var(--color-charcoal-hairline)]"
            style={{
              transform: 'translateZ(-50px)',
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(2,2,2,0) 60%)',
            }}
          />
          <div
            className="absolute inset-8 border border-[rgba(255,255,255,0.14)]"
            style={{
              transform: 'translateZ(15px)',
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(2,2,2,0) 55%)',
            }}
          />
          <div
            className="absolute inset-20 border border-[rgba(255,255,255,0.22)]"
            style={{
              transform: 'translateZ(75px)',
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(2,2,2,0) 50%)',
            }}
          />
        </div>
      </div>

      <div
        ref={headlineRef}
        className="relative z-10 max-w-[1060px] space-y-8 sm:space-y-10 will-change-transform"
      >
        <h1
          id="hero-heading"
          className="font-normal text-[var(--color-bone-white)] tracking-[-0.03em]"
          style={{ fontSize: 'clamp(2.5rem, 6.8vw, 6.2rem)', lineHeight: 1.02 }}
        >
          I turn business problems into shipped products.
        </h1>

        <p className="max-w-[620px] text-[17px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
          {PROFILE.role} based in {PROFILE.location}. {PROFILE.bio}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <MagneticPill href="#work" variant="primary">
            View projects
          </MagneticPill>
          <MagneticPill href={linkedinUrl} variant="muted" external>
            LinkedIn
          </MagneticPill>
          <MagneticPill href={`mailto:${PROFILE.email}`} variant="muted">
            Email me
          </MagneticPill>
        </div>
      </div>
    </section>
  );
}
