'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

interface LayeredSectionProps {
  id?: string;
  ariaLabelledBy?: string;
  index: number;
  watermark?: string;
  surface?: 'void' | 'charcoal' | 'obsidian' | 'slate';
  children: ReactNode;
  className?: string;
  isFirst?: boolean;
}

const SURFACE_CLASS: Record<NonNullable<LayeredSectionProps['surface']>, string> = {
  void: 'bg-[#050505]',
  charcoal: 'bg-[#0c0c0f]',
  obsidian: 'bg-[#070709]',
  slate: 'bg-[#111115]',
};

/**
 * Physical layered editorial section — ZERO React re-renders during scroll:
 * Uses direct DOM ref mutations + smoothed exponential lerp inside rAF
 * for buttery 60-120fps card layering on both mobile and desktop.
 */
export function LayeredSection({
  id,
  ariaLabelledBy,
  index,
  watermark,
  surface = 'void',
  children,
  className = '',
  isFirst = false,
}: LayeredSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetDepth = 0;
    let smoothDepth = 0;
    let targetWatermark = 0;
    let smoothWatermark = 0;
    let rafId = 0;

    function measureSticky() {
      const node = sectionRef.current;
      if (!node) return;
      const vh = window.innerHeight || 1;
      const rectHeight = node.offsetHeight;
      setStickyTop(rectHeight > vh ? -(rectHeight - vh) : 0);
    }

    function measureTargets() {
      if (reduced) {
        targetDepth = 0;
        targetWatermark = 0;
        return;
      }
      const node = sectionRef.current;
      if (!node) return;
      const vh = window.innerHeight || 1;
      const next = node.nextElementSibling as HTMLElement | null;

      const rect = node.getBoundingClientRect();
      const centerNorm = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
      targetWatermark = centerNorm * -58;

      if (next && next.hasAttribute('data-layered-section')) {
        const nextTop = next.getBoundingClientRect().top;
        targetDepth = Math.max(0, Math.min(1, (vh - nextTop) / vh));
      } else {
        targetDepth = 0;
      }
    }

    function tick() {
      smoothDepth += (targetDepth - smoothDepth) * 0.12;
      smoothWatermark += (targetWatermark - smoothWatermark) * 0.1;

      if (Math.abs(targetDepth - smoothDepth) < 0.0005) smoothDepth = targetDepth;
      if (Math.abs(targetWatermark - smoothWatermark) < 0.05) smoothWatermark = targetWatermark;

      if (contentRef.current) {
        const scale = 1 - smoothDepth * 0.05;
        const y = smoothDepth * -28;
        contentRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `translate3d(0, ${smoothWatermark.toFixed(2)}px, 0)`;
      }
      if (veilRef.current) {
        veilRef.current.style.opacity = (smoothDepth * 0.55).toFixed(3);
      }

      rafId = requestAnimationFrame(tick);
    }

    function onResize() {
      measureSticky();
      measureTargets();
    }

    measureSticky();
    measureTargets();
    window.addEventListener('scroll', measureTargets, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', measureTargets);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={ariaLabelledBy}
      data-layered-section="true"
      style={{
        zIndex: index * 10,
        position: 'sticky',
        top: `${stickyTop}px`,
      }}
      className={`scroll-mt-16 ${SURFACE_CLASS[surface]} ${
        isFirst
          ? ''
          : 'border-t border-[var(--color-hairline-strong)] shadow-[0_-24px_64px_rgba(0,0,0,0.85)]'
      } overflow-x-clip`}
    >
      {/* Top brass architectural accent indicator on incoming layers */}
      {!isFirst ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between"
        >
          <span className="h-[2px] w-24 sm:w-36 bg-[var(--color-brass)]" />
          <span className="h-[1px] w-12 sm:w-20 bg-[var(--color-hairline-strong)]" />
        </div>
      ) : null}

      {/* Deep background watermark plane */}
      {watermark ? (
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-4 sm:right-10 lg:right-14 top-6 sm:top-8 z-0 will-change-transform"
        >
          <span className="font-display font-extrabold leading-none text-[var(--color-bone)]/[0.045] text-[clamp(7rem,22vw,18rem)]">
            {watermark}
          </span>
        </div>
      ) : null}

      {/* Receding content plane */}
      <div
        ref={contentRef}
        className={`relative z-10 origin-top will-change-transform ${className}`}
      >
        {children}
      </div>

      {/* Depth dimming veil when next physical layer slides on top */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-black will-change-[opacity]"
        style={{ opacity: 0 }}
      />
    </section>
  );
}
