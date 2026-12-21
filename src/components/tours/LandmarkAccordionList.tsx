'use client';

import React, { useId, useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import type { LandmarkChapter } from '@/data/tours';

interface LandmarkAccordionListProps {
  chapters: LandmarkChapter[];
}

export function LandmarkAccordionList({
  chapters,
}: LandmarkAccordionListProps) {
  const idPrefix = `landmark-list-${useId()}`;
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((previous) => ({ ...previous, [id]: !previous[id] }));
  };

  if (chapters.length === 0) {
    return <p role="status">No chapters are available for this experience.</p>;
  }

  return (
    <div className="divide-y divide-[#1A1A1A]/14 border-y border-[#1A1A1A]/14">
      {chapters.map((chapter) => {
        const isOpen = !!openIds[chapter.id];
        const buttonId = `${idPrefix}-button-${chapter.id}`;
        const panelId = `${idPrefix}-panel-${chapter.id}`;

        return (
          <article key={chapter.id} className="py-10 sm:py-12">
            <div className="grid gap-8 sm:grid-cols-12 sm:items-start lg:gap-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#1A1A1A] sm:col-span-4">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 32vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 sm:col-span-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-heading text-[#1A1A1A]">
                    {chapter.title}
                  </h3>
                  <span className="font-mono-num text-xs tracking-[0.18em] text-[#7A5F3A]">
                    STOP {String(chapter.stepNumber).padStart(2, '0')}
                  </span>
                </div>

                <p className="font-serif text-lg italic leading-snug text-[#183D35]">
                  {chapter.feelingHook}
                </p>

                <p className="border-l-2 border-[#B89B72] pl-4 text-sm leading-relaxed text-[#595651]">
                  <strong className="font-medium text-[#1A1A1A]">
                    What you leave with:{' '}
                  </strong>
                  {chapter.outcome}
                </p>

                <div className="pt-1">
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(chapter.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#183D35] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span>
                      {isOpen
                        ? 'Hide historical backstory'
                        : 'Read the historical backstory'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#7A5F3A] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="mt-4 space-y-3 border-t border-[#1A1A1A]/10 pt-4 text-sm leading-relaxed text-[#595651]"
                    >
                      {chapter.historicalStory.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
