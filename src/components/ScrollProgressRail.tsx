'use client';

import { useEffect, useRef } from 'react';

/**
 * Direct-DOM lerped scroll progress rail (ZERO React re-renders on scroll).
 */
export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let target = 0;
    let smooth = 0;
    let rafId = 0;

    function measure() {
      const scrollTop = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, scrollTop / docHeight));
    }

    function tick() {
      smooth += (target - smooth) * 0.14;
      if (Math.abs(target - smooth) < 0.0005) smooth = target;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${smooth.toFixed(4)})`;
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
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[var(--color-brass)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
