'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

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
    if (rect.top < window.innerHeight * 1.02) {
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
      { threshold: 0.06, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, visible };
}

export function MotionReveal({
  children,
  variant = 'lift',
  delayMs = 0,
  className = '',
}: {
  children: ReactNode;
  variant?: 'lift' | 'mask' | 'scale' | 'left' | 'right';
  delayMs?: number;
  className?: string;
}) {
  const { ref, visible } = useInViewOnce<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-motion={variant}
      data-visible={visible ? 'true' : 'false'}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`motion-reveal ${className}`}
    >
      {children}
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

/**
 * Direct-DOM smoothed parallax layer (ZERO React setState on scroll).
 */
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

    function measure() {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const center = rect.top + rect.height * 0.5;
      const normalized = Math.max(-1, Math.min(1, (center - viewportH * 0.5) / viewportH));
      targetShift = normalized * offset;
    }

    function tick() {
      smoothShift += (targetShift - smoothShift) * 0.1;
      if (Math.abs(targetShift - smoothShift) < 0.05) smoothShift = targetShift;
      if (ref.current) {
        ref.current.style.transform = `translate3d(0, ${smoothShift.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    }

    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [offset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
