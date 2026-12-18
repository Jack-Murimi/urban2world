'use client';

import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/data/tours';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const idPrefix = `faq-${useId()}`;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-stone-300/80 rounded-2xl border border-stone-300/80 bg-white">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${idPrefix}-button-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;

        return (
          <div key={item.question} className="px-5 py-4 sm:px-6">
            <h3>
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left font-serif text-lg font-semibold text-stone-900"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-amber-700 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="mt-2.5 pb-1 text-sm leading-relaxed text-stone-700 sm:text-base"
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
