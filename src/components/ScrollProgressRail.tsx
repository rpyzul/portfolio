'use client';

import { useEffect, useRef } from 'react';
import { damp, frameDelta } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { subscribeResize, subscribeScroll } from '@/lib/viewportEvents';

const RAIL_LAMBDA = 10.6;

export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let target = 0;
    let smooth = 0;
    let lastTs = 0;
    let rafId = 0;

    function render(value: number) {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${value.toFixed(4)})`;
      }
    }

    function tick(now: number) {
      rafId = 0;
      const dt = frameDelta(now, lastTs);
      lastTs = now;
      smooth = damp(smooth, target, RAIL_LAMBDA, dt);
      const settled = Math.abs(target - smooth) < 0.0005;
      if (settled) smooth = target;
      render(smooth);
      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function measure() {
      const scrollTop = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, scrollTop / docHeight));

      if (reduced) {
        smooth = target;
        render(smooth);
        return;
      }

      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    measure();
    const unsubScroll = subscribeScroll(measure);
    const unsubResize = subscribeResize(measure);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubScroll();
      unsubResize();
    };
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[var(--color-brass)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
