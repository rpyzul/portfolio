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
        const panelId = `capability-panel-${idx}`;
        const triggerId = `capability-trigger-${idx}`;
        return (
          <MotionReveal key={item.title} variant="lift" delayMs={idx * 55}>
            <div
              className={`group border-b border-[var(--color-hairline)] transition-colors duration-300 ${
                isActive ? 'bg-[var(--color-surface)]/90' : 'bg-transparent hover:bg-[var(--color-surface)]/45'
              }`}
            >
              <button
                id={triggerId}
                type="button"
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setActiveIndex(idx);
                }}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                aria-controls={panelId}
                className="relative z-10 grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 px-3 sm:px-5 py-7 sm:py-9 text-left"
              >
                <div className="lg:col-span-6 flex items-baseline gap-4">
                  <span
                    className={`font-mono-meta text-[13px] ${
                      isActive ? 'text-[var(--color-brass)]' : 'text-[var(--color-ash)]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`font-display text-[clamp(2.2rem,4.4vw,3.8rem)] transition-colors duration-200 ${
                      isActive
                        ? 'text-[var(--color-bone)]'
                        : 'text-[var(--color-ash)] group-hover:text-[var(--color-bone)]'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <p
                    className={`text-[15px] leading-[1.6] transition-colors duration-200 max-w-[460px] ${
                      isActive ? 'text-[var(--color-bone)]/90' : 'text-[var(--color-ash)]'
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="disclosure-panel relative z-10"
                data-open={isActive ? 'true' : 'false'}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                <div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 px-3 sm:px-5 pb-6">
                    <div className="lg:col-start-7 lg:col-span-6 space-y-2.5">
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--color-brass)] max-w-[460px]">
                        {item.deliverables}
                      </p>
                      <Link
                        href={`/work/${item.relatedSlug}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-brass)] underline underline-offset-4 hover:text-[var(--color-bone)] transition-colors"
                      >
                        Read case study
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}
