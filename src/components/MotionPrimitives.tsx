'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { subscribeResize, subscribeScroll } from '@/lib/viewportEvents';

function useInViewOnce<T extends HTMLElement>(rootMargin = '0px 0px 40px 0px') {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
  }, [rootMargin]);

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
        className={`h-full w-full origin-left bg-[var(--color-hairline-strong)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
      <div
        className={`absolute inset-y-0 left-0 w-24 origin-left bg-[var(--color-brass)] transition-transform duration-1000 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetShift = 0;
    let smoothShift = 0;
    let rafId = 0;

    function tick() {
      rafId = 0;
      smoothShift += (targetShift - smoothShift) * 0.1;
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
  }, [offset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
