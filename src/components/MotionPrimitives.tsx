'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

function useInViewOnce<T extends HTMLElement>(rootMargin = '0px 0px -36px 0px') {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Immediately show if reduced motion is enabled or element is already above/near viewport
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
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
  const [shift, setShift] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;

    function update() {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      // Normalized -1..1 as element travels across viewport
      const center = rect.top + rect.height * 0.5;
      const normalized = Math.max(-1, Math.min(1, (center - viewportH * 0.5) / viewportH));
      setShift(normalized * offset);
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [offset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`} style={{ transform: `translate3d(0, ${shift.toFixed(1)}px, 0)` }}>
      {children}
    </div>
  );
}
