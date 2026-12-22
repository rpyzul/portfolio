'use client';

import { useState } from 'react';
import { MotionReveal } from '@/components/MotionPrimitives';
import { FAQS } from '@/data/projects';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="border-t border-[var(--color-hairline)]">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `faq-trigger-${idx}`;
        const panelId = `faq-panel-${idx}`;
        return (
          <MotionReveal key={item.question} variant="lift" delayMs={idx * 45}>
            <div
              className={`group relative border-b border-[var(--color-hairline)] transition-colors duration-250 ${
                isOpen ? 'bg-white/[0.025]' : 'hover:bg-white/[0.015]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top bg-[var(--color-brass)] transition-transform duration-300 ${
                  isOpen ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'
                }`}
              />
              <button
                id={triggerId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 pl-3 pr-1 sm:pl-4 text-left transition-colors"
              >
                <span
                  className={`text-[17px] sm:text-[19px] font-medium transition-all duration-200 ${
                    isOpen
                      ? 'text-[var(--color-brass)]'
                      : 'text-[var(--color-bone)] group-hover:translate-x-1 group-hover:text-[var(--color-bone)]'
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center border font-mono-meta text-[16px] text-[var(--color-brass)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? 'border-[var(--color-brass)] bg-[var(--color-brass)]/10 rotate-180'
                      : 'border-[var(--color-control-border)] rotate-0 group-hover:border-[var(--color-brass)]'
                  }`}
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
                className="accordion-panel"
                data-open={isOpen ? 'true' : 'false'}
              >
                <div>
                  <p className="max-w-[680px] pb-6 pl-3 sm:pl-4 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-ash)]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}
