'use client';

import { useState } from 'react';
import { FAQS } from '@/data/projects';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="border-t border-[var(--color-hairline)]">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="border-b border-[var(--color-hairline)]">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[var(--color-brass)]"
            >
              <span className="text-[17px] sm:text-[19px] font-medium text-[var(--color-bone)]">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center border font-mono-meta text-[16px] text-[var(--color-brass)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? 'border-[var(--color-brass)] rotate-180'
                    : 'border-[var(--color-hairline-strong)] rotate-0'
                }`}
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>

            <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
              <div>
                <p className="max-w-[680px] pb-6 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-ash)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
