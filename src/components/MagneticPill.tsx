'use client';

import { useRef } from 'react';

interface MagneticPillProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'muted';
  external?: boolean;
  className?: string;
}

export function MagneticPill({
  href,
  children,
  variant = 'primary',
  external = false,
  className = '',
}: MagneticPillProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(event: React.PointerEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate3d(${(x * 0.16).toFixed(2)}px, ${(y * 0.22).toFixed(2)}px, 0)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  }

  const baseClass = variant === 'primary' ? 'opx-pill' : 'opx-pill-muted';

  return (
    <a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`${baseClass} magnetic-pill ${className}`.trim()}
    >
      {children}
    </a>
  );
}
