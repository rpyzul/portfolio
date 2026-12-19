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
 * Physical layered editorial section:
 * - On desktop (>=1024px): pins at the exact height so taller sections remain
 *   100% scrollable, then smoothly recedes (scale + translateY + depth veil)
 *   as the next section physically glides up over it.
 * - On mobile (<1024px): keeps natural thumb scrolling (zero scroll traps)
 *   while preserving layered top shadows and multi-plane watermark parallax.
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
  const [stickyTop, setStickyTop] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [depth, setDepth] = useState(0); // 0 = active foreground, 1 = pushed back under next layer
  const [watermarkShift, setWatermarkShift] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    function measure() {
      const desktop = mq.matches;
      setIsDesktop(desktop);
      const node = sectionRef.current;
      if (!node) return;
      const vh = window.innerHeight || 1;
      const rectHeight = node.offsetHeight;
      // Pin at bottom edge if taller than viewport so user reads 100% of section first
      setStickyTop(rectHeight > vh ? -(rectHeight - vh) : 0);
    }

    function updateDepth() {
      if (reduced) {
        setDepth(0);
        setWatermarkShift(0);
        return;
      }
      const node = sectionRef.current;
      if (!node) return;
      const vh = window.innerHeight || 1;
      const next = node.nextElementSibling as HTMLElement | null;

      // Watermark parallax across viewport travel (works smoothly on mobile & desktop!)
      const rect = node.getBoundingClientRect();
      const centerNorm = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
      setWatermarkShift(centerNorm * (mq.matches ? -64 : -30));

      // Recede effect driven by how far the NEXT section has slid over this one
      if (next && next.hasAttribute('data-layered-section')) {
        const nextTop = next.getBoundingClientRect().top;
        const overlap = Math.max(0, Math.min(1, (vh - nextTop) / vh));
        setDepth(overlap);
      } else {
        setDepth(0);
      }
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDepth);
    }

    function onResize() {
      measure();
      onScroll();
    }

    measure();
    updateDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    mq.addEventListener('change', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onResize);
    };
  }, []);

  const recedeScale = isDesktop ? 1 - depth * 0.055 : 1 - depth * 0.025;
  const recedeY = isDesktop ? depth * -34 : depth * -12;
  const veilOpacity = depth * (isDesktop ? 0.58 : 0.35);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={ariaLabelledBy}
      data-layered-section="true"
      style={{
        zIndex: index * 10,
        position: isDesktop ? 'sticky' : 'relative',
        top: isDesktop ? `${stickyTop}px` : undefined,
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

      {/* Deep background watermark plane (true multi-plane parallax) */}
      {watermark ? (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-4 sm:right-10 lg:right-14 top-6 sm:top-8 z-0 will-change-transform"
          style={{ transform: `translate3d(0, ${watermarkShift.toFixed(1)}px, 0)` }}
        >
          <span className="font-display font-extrabold leading-none text-[var(--color-bone)]/[0.045] text-[clamp(7rem,22vw,18rem)]">
            {watermark}
          </span>
        </div>
      ) : null}

      {/* Receding content plane */}
      <div
        className={`relative z-10 origin-top will-change-transform ${className}`}
        style={{
          transform: `translate3d(0, ${recedeY.toFixed(1)}px, 0) scale(${recedeScale.toFixed(4)})`,
        }}
      >
        {children}
      </div>

      {/* Depth dimming veil when next physical layer slides on top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-black will-change-[opacity]"
        style={{ opacity: veilOpacity }}
      />
    </section>
  );
}
