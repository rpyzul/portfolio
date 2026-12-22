'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { findNextLayeredSection, subscribeResize, subscribeScroll } from '@/lib/viewportEvents';

interface LayeredSectionProps {
  id?: string;
  ariaLabelledBy?: string;
  index: number;
  watermark?: string;
  surface?: 'void' | 'charcoal' | 'obsidian' | 'slate';
  children: ReactNode;
  className?: string;
}

const SURFACE_CLASS: Record<NonNullable<LayeredSectionProps['surface']>, string> = {
  void: 'bg-[#050505]',
  charcoal: 'bg-[#0c0c0f]',
  obsidian: 'bg-[#070709]',
  slate: 'bg-[#111115]',
};

export function LayeredSection({
  id,
  ariaLabelledBy,
  index,
  watermark,
  surface = 'void',
  children,
  className = '',
}: LayeredSectionProps) {
  const anchorRef = useRef<HTMLDivElement | null>(null);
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
      const nextTop = rectHeight > vh ? -(rectHeight - vh) : 0;
      setStickyTop((prev) => (prev === nextTop ? prev : nextTop));
    }

    function tick() {
      rafId = 0;
      smoothDepth += (targetDepth - smoothDepth) * 0.12;
      smoothWatermark += (targetWatermark - smoothWatermark) * 0.1;

      const depthSettled = Math.abs(targetDepth - smoothDepth) < 0.0005;
      const watermarkSettled = Math.abs(targetWatermark - smoothWatermark) < 0.05;
      if (depthSettled) smoothDepth = targetDepth;
      if (watermarkSettled) smoothWatermark = targetWatermark;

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

      if (!depthSettled || !watermarkSettled) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (!reduced && rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function measureTargets() {
      if (reduced) return;
      const node = sectionRef.current;
      if (!node) return;
      const vh = window.innerHeight || 1;
      const next = findNextLayeredSection(node);

      const rect = node.getBoundingClientRect();
      const centerNorm = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
      targetWatermark = centerNorm * -58;

      if (next) {
        const nextTop = next.getBoundingClientRect().top;
        targetDepth = Math.max(0, Math.min(1, (vh - nextTop) / vh));
      } else {
        targetDepth = 0;
      }

      schedule();
    }

    function onResize() {
      measureSticky();
      measureTargets();
    }

    // Scroll back up to the un-sticky anchor when keyboard focus enters a section occluded by a later sticky layer.
    function onFocusIn(event: FocusEvent) {
      const node = sectionRef.current;
      const target = event.target as HTMLElement | null;
      if (!node || !target) return;
      const next = findNextLayeredSection(node);
      if (!next) return;

      const nextTop = next.getBoundingClientRect().top;
      const targetRect = target.getBoundingClientRect();
      if (nextTop < targetRect.bottom + 16) {
        const anchor = anchorRef.current;
        if (anchor) {
          const anchorY = anchor.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top: Math.max(0, anchorY), behavior: reduced ? 'auto' : 'smooth' });
        }
      }
    }

    measureSticky();
    measureTargets();

    const unsubScroll = reduced ? () => {} : subscribeScroll(measureTargets);
    const unsubResize = subscribeResize(onResize);

    const node = sectionRef.current;
    let resizeObserver: ResizeObserver | null = null;
    if (node && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        measureSticky();
        measureTargets();
      });
      resizeObserver.observe(node);
    }

    node?.addEventListener('focusin', onFocusIn);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubScroll();
      unsubResize();
      resizeObserver?.disconnect();
      node?.removeEventListener('focusin', onFocusIn);
    };
  }, []);

  return (
    <>
      {id ? (
        <div
          ref={anchorRef}
          id={id}
          data-section-anchor={id}
          aria-hidden="true"
          className="pointer-events-none h-0 w-full scroll-mt-[72px]"
        />
      ) : null}

      <section
        ref={sectionRef}
        data-section-id={id}
        aria-labelledby={ariaLabelledBy}
        data-layered-section="true"
        style={{
          zIndex: index * 10,
          position: 'sticky',
          top: `${stickyTop}px`,
        }}
        className={`${SURFACE_CLASS[surface]} border-t border-[var(--color-hairline-strong)] shadow-[0_-24px_64px_rgba(0,0,0,0.85)] overflow-x-clip`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between"
        >
          <span className="h-[2px] w-24 sm:w-36 bg-[var(--color-brass)]" />
          <span className="h-[1px] w-12 sm:w-20 bg-[var(--color-hairline-strong)]" />
        </div>

        {watermark ? (
          <div
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-4 sm:right-10 lg:right-14 top-6 sm:top-8 z-0"
          >
            <span className="font-display font-extrabold leading-none text-[var(--color-bone)]/[0.045] text-[clamp(7rem,22vw,18rem)]">
              {watermark}
            </span>
          </div>
        ) : null}

        <div ref={contentRef} className={`relative z-10 origin-top ${className}`}>
          {children}
        </div>

        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-black"
          style={{ opacity: 0 }}
        />
      </section>
    </>
  );
}
