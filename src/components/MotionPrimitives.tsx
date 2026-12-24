'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { damp, frameDelta } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { subscribeResize, subscribeScroll } from '@/lib/viewportEvents';

const PARALLAX_LAMBDA = 6.3;

function useInViewOnce<T extends HTMLElement>(rootMargin = '0px 0px 40px 0px') {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.04) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, reducedMotion]);

  return { ref, visible };
}

// Observe an unclipped outer wrapper so clip-path mask animations still fire IntersectionObserver in Chromium.
export function MotionReveal({
  children,
  variant = 'lift',
  delayMs = 0,
  className = '',
  innerClassName = '',
}: {
  children: ReactNode;
  variant?: 'lift' | 'mask' | 'scale' | 'left' | 'right';
  delayMs?: number;
  className?: string;
  innerClassName?: string;
}) {
  const { ref, visible } = useInViewOnce<HTMLDivElement>();

  return (
    <div ref={ref} className={className}>
      <div
        data-motion={variant}
        data-visible={visible ? 'true' : 'false'}
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`motion-reveal ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

export function EditorialRule() {
  const { ref, visible } = useInViewOnce<HTMLDivElement>('0px 0px -10px 0px');

  return (
    <div ref={ref} aria-hidden="true" className="relative h-[1px] w-full overflow-hidden bg-[var(--color-hairline)]/45">
      <div
        className={`h-full w-full origin-left bg-[var(--color-hairline-strong)] transition-[scale] duration-[520ms] ease-[var(--ease-out)] ${
          visible ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
      <div
        className={`absolute inset-y-0 left-0 w-24 origin-left bg-[var(--color-brass)] transition-[scale,opacity] duration-[680ms] delay-100 ease-[var(--ease-out)] ${
          visible ? 'scale-x-100 opacity-90' : 'scale-x-0 opacity-0'
        }`}
      />
    </div>
  );
}

export function ParallaxLayer({
  children,
  offset = 24,
  className = '',
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      if (ref.current) ref.current.style.transform = '';
      return;
    }

    let targetShift = 0;
    let smoothShift = 0;
    let lastTs = 0;
    let rafId = 0;

    function tick(now: number) {
      rafId = 0;
      const dt = frameDelta(now, lastTs);
      lastTs = now;
      smoothShift = damp(smoothShift, targetShift, PARALLAX_LAMBDA, dt);
      const settled = Math.abs(targetShift - smoothShift) < 0.05;
      if (settled) smoothShift = targetShift;

      if (ref.current) {
        ref.current.style.transform = `translate3d(0, ${smoothShift.toFixed(2)}px, 0)`;
      }

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function measure() {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const center = rect.top + rect.height * 0.5;
      const normalized = Math.max(-1, Math.min(1, (center - viewportH * 0.5) / viewportH));
      targetShift = normalized * offset;
      schedule();
    }

    measure();
    const unsubScroll = subscribeScroll(measure);
    const unsubResize = subscribeResize(measure);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubScroll();
      unsubResize();
    };
  }, [offset, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
