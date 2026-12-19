'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MotionReveal } from '@/components/MotionPrimitives';
import { CAPABILITIES } from '@/data/projects';

export function CapabilitiesList() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="border-t border-[var(--color-hairline)]">
      {CAPABILITIES.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <MotionReveal key={item.title} variant="lift" delayMs={idx * 55}>
            <div
              className={`group relative border-b border-[var(--color-hairline)] transition-colors duration-300 ${
                isActive ? 'bg-[var(--color-surface)]/90' : 'bg-transparent hover:bg-[var(--color-surface)]/45'
              }`}
            >
              {/* Animated left brass indicator rail */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top bg-[var(--color-brass)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'scale-y-100' : 'scale-y-0'
                }`}
              />

              <button
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 px-3 sm:px-5 py-6 sm:py-8 text-left"
              >
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span
                    className={`font-mono-meta text-[13px] transition-all duration-300 ${
                      isActive ? 'text-[var(--color-brass)] translate-x-1' : 'text-[var(--color-ash)]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`font-display text-[clamp(2.2rem,4.4vw,3.8rem)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'text-[var(--color-bone)] translate-x-2'
                        : 'text-[var(--color-bone)]/42 group-hover:text-[var(--color-bone)]/75 group-hover:translate-x-1'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>

                <div className="lg:col-span-4 space-y-2">
                  <p
                    className={`text-[15px] leading-[1.55] transition-colors duration-300 ${
                      isActive ? 'text-[var(--color-bone)]/90' : 'text-[var(--color-ash)]/75'
                    }`}
                  >
                    {item.summary}
                  </p>
                  <p
                    className={`font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--color-brass)] transition-all duration-300 ${
                      isActive
                        ? 'opacity-100 translate-y-0 max-h-12'
                        : 'opacity-0 -translate-y-1 max-h-0 overflow-hidden'
                    }`}
                  >
                    {item.deliverables}
                  </p>
                </div>

                <div className="lg:col-span-3 flex items-center justify-start lg:justify-end">
                  <div
                    className={`relative overflow-hidden border transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] w-[180px] sm:w-[220px] aspect-[16/10] ${
                      isActive
                        ? 'border-[var(--color-brass)] opacity-100 scale-100 shadow-[0_14px_32px_rgba(0,0,0,0.55)] -rotate-[0.6deg]'
                        : 'border-[var(--color-hairline)] opacity-28 scale-[0.94] hidden lg:block'
                    }`}
                  >
                    <img
                      src={item.previewImage}
                      alt={item.previewAlt}
                      width={1024}
                      height={640}
                      loading="lazy"
                      className={`h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'scale-[1.04]' : 'scale-100'
                      }`}
                    />
                  </div>
                </div>
              </button>

              {isActive ? (
                <div className="px-3 sm:px-5 pb-6 lg:hidden">
                  <Link
                    href={`/work/${item.relatedSlug}`}
                    className="inline-flex min-h-[40px] items-center font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-brass)] underline underline-offset-4"
                  >
                    Inspect related case study →
                  </Link>
                </div>
              ) : null}
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}
