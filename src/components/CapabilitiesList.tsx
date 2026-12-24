'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MotionReveal } from '@/components/MotionPrimitives';
import { CAPABILITIES } from '@/data/projects';

function CapabilityVector({ index, isActive }: { index: number; isActive: boolean }) {
  const common = `h-[118px] w-[118px] sm:h-[136px] sm:w-[136px] transition-[color,opacity,scale,translate] duration-300 ease-[var(--ease-out)] ${
    isActive
      ? 'text-[var(--color-brass)] opacity-85 scale-105 -translate-x-2'
      : 'text-[var(--color-bone)] opacity-[0.14] scale-95 group-hover:opacity-[0.32] group-hover:-translate-x-1'
  }`;

  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={common}>
          <rect x="20" y="18" width="58" height="74" stroke="currentColor" strokeWidth="1.5" />
          <path d="M32 36H64M32 48H56M32 60H64M32 72H48" stroke="currentColor" strokeWidth="1.5" />
          <rect x="44" y="34" width="58" height="68" stroke="currentColor" strokeWidth="1.5" opacity="0.55" strokeDasharray="4 4" />
          <circle cx="82" cy="82" r="14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M82 74V90M74 82H90" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={common}>
          <rect x="14" y="24" width="92" height="68" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 40H106" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="25" cy="32" r="2.2" fill="currentColor" />
          <circle cx="34" cy="32" r="2.2" fill="currentColor" opacity="0.6" />
          <circle cx="43" cy="32" r="2.2" fill="currentColor" opacity="0.35" />
          <rect x="26" y="52" width="32" height="28" stroke="currentColor" strokeWidth="1.5" />
          <path d="M68 54H94M68 65H88M68 76H92" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={common}>
          <rect x="34" y="14" width="52" height="92" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M48 24H72" stroke="currentColor" strokeWidth="1.5" />
          <path d="M54 96H66" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="58" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M46 46C54 39 66 39 74 46" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <path d="M49 71C55 77 65 77 71 71" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={common}>
          <polygon points="60,16 100,38 100,82 60,104 20,82 20,38" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 16V60M60 60L100 38M60 60L20 38M60 60V104" stroke="currentColor" strokeWidth="1.5" opacity="0.75" />
          <polygon points="60,34 84,47 84,73 60,86 36,73 36,47" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.55" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={common}>
          <circle cx="26" cy="60" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="30" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="90" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="94" cy="60" r="10" stroke="currentColor" strokeWidth="1.5" />
          <path d="M34 53L52 37M34 67L52 83M68 37L86 53M68 83L86 67M36 60H84" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
          <circle cx="94" cy="60" r="3.5" fill="currentColor" />
        </svg>
      );
  }
}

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
              className={`group relative overflow-hidden border-b border-[var(--color-hairline)] transition-colors duration-300 ${
                isActive ? 'bg-[var(--color-surface)]/90' : 'bg-transparent hover:bg-[var(--color-surface)]/45'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 z-20 w-[2px] origin-top bg-[var(--color-brass)] transition-[scale] duration-300 ease-[var(--ease-out)] ${
                  isActive ? 'scale-y-100' : 'scale-y-0'
                }`}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-0 items-center justify-center"
              >
                <CapabilityVector index={idx} isActive={isActive} />
              </div>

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
                className="relative z-10 grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 px-3 sm:px-5 py-7 sm:py-9 sm:pr-40 lg:pr-48 text-left"
              >
                <div className="lg:col-span-6 flex items-baseline gap-4">
                  <span
                    className={`font-mono-meta text-[13px] transition-[color,translate] duration-200 ease-[var(--ease-out)] ${
                      isActive ? 'text-[var(--color-brass)] translate-x-1' : 'text-[var(--color-ash)]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`font-display text-[clamp(2.2rem,4.4vw,3.8rem)] transition-[color,translate] duration-200 ease-[var(--ease-out)] ${
                      isActive
                        ? 'text-[var(--color-bone)] translate-x-2'
                        : 'text-[var(--color-bone)]/42 group-hover:text-[var(--color-bone)]/75 group-hover:translate-x-1'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <p
                    className={`text-[15px] leading-[1.6] transition-colors duration-200 max-w-[460px] ${
                      isActive ? 'text-[var(--color-bone)]/90' : 'text-[var(--color-ash)]/75'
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
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 px-3 sm:px-5 pb-6 sm:pr-40 lg:pr-48">
                    <div className="lg:col-start-7 lg:col-span-6 space-y-2.5">
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--color-brass)] max-w-[460px]">
                        {item.deliverables}
                      </p>
                      <div className="flex items-center justify-between gap-4">
                        <Link
                          href={`/work/${item.relatedSlug}`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-brass)] underline underline-offset-4 hover:text-[var(--color-bone)] transition-colors"
                        >
                          Inspect related case study →
                        </Link>
                        <div className="sm:hidden -mr-2">
                          <CapabilityVector index={idx} isActive />
                        </div>
                      </div>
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
