'use client';

import React, { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/useMediaQuery';

export interface AccordionFaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: AccordionFaqItem[] }) {
  const idPrefix = `faq-${useId()}`;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = usePrefersReducedMotion();

  return (
    <div className="divide-y divide-[#1A1A1A]/15 border-y border-[#1A1A1A]/15">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${idPrefix}-button-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;

        return (
          <div key={item.question} className="py-5 sm:py-6">
            <h3>
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-6 text-left font-serif text-xl font-medium leading-snug text-[#1A1A1A] transition-colors hover:text-[#183D35] sm:text-2xl"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-[#7A5F3A]"
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[54ch] pt-3.5 text-sm leading-relaxed text-[#595651] sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
