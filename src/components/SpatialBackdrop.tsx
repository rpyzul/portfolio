'use client';

import { useEffect, useRef } from 'react';

export function SpatialBackdrop() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    function handleMove(event: PointerEvent) {
      targetX = event.clientX;
      targetY = event.clientY;
    }

    function tick() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (el) {
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle drifting monochrome spotlight for spatial depth */}
      <div
        ref={spotRef}
        className="absolute top-0 left-0 h-[760px] w-[760px] rounded-full opacity-[0.14] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 38%, rgba(2,2,2,0) 70%)',
          transform: 'translate3d(50vw, 30vh, 0) translate(-50%, -50%)',
        }}
      />
      {/* Subtle horizon depth vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,255,255,0.04) 0%, rgba(2,2,2,0) 65%)',
        }}
      />
    </div>
  );
}
