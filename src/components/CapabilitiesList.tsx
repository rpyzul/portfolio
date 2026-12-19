'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CAPABILITIES } from '@/data/projects';

export function CapabilitiesList() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="border-t border-[var(--color-hairline)]">
      {CAPABILITIES.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={item.title}
            className={`border-b border-[var(--color-hairline)] transition-colors duration-200 ${
              isActive ? 'bg-[var(--color-surface)]/80' : 'bg-transparent'
            }`}
          >
            <button
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              aria-expanded={isActive}
              className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 px-2 sm:px-4 py-6 sm:py-8 text-left"
            >
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span
                  className={`font-mono-meta text-[13px] transition-colors ${
                    isActive ? 'text-[var(--color-brass)]' : 'text-[var(--color-ash)]'
                  }`}
                >
                  {item.index}
                </span>
                <span
                  className={`font-display text-[clamp(2.2rem,4.4vw,3.8rem)] transition-colors duration-200 ${
                    isActive ? 'text-[var(--color-bone)]' : 'text-[var(--color-bone)]/42'
                  }`}
                >
                  {item.title}
                </span>
              </div>

              <div className="lg:col-span-4 space-y-2">
                <p
                  className={`text-[15px] leading-[1.55] transition-colors ${
                    isActive ? 'text-[var(--color-bone)]/90' : 'text-[var(--color-ash)]/75'
                  }`}
                >
                  {item.summary}
                </p>
                {isActive ? (
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--color-brass)]">
                    {item.deliverables}
                  </p>
                ) : null}
              </div>

              <div className="lg:col-span-3 flex items-center justify-start lg:justify-end">
                <div
                  className={`overflow-hidden border transition-all duration-300 w-[180px] sm:w-[210px] aspect-[16/10] ${
                    isActive
                      ? 'border-[var(--color-brass)] opacity-100 scale-100'
                      : 'border-[var(--color-hairline)] opacity-30 scale-[0.96] hidden lg:block'
                  }`}
                >
                  <img
                    src={item.previewImage}
                    alt={item.previewAlt}
                    width={1024}
                    height={640}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </button>

            {isActive ? (
              <div className="px-2 sm:px-4 pb-6 lg:hidden">
                <Link
                  href={`/work/${item.relatedSlug}`}
                  className="inline-flex min-h-[40px] items-center font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-brass)] underline underline-offset-4"
                >
                  Inspect related case study
                </Link>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
