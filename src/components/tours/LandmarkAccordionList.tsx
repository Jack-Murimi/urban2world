'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import type { LandmarkChapter } from '@/data/tours';

interface LandmarkAccordionListProps {
  chapters: LandmarkChapter[];
}

export function LandmarkAccordionList({ chapters }: LandmarkAccordionListProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {chapters.map((chapter) => {
        const isOpen = !!openIds[chapter.id];
        return (
          <article
            key={chapter.id}
            className="overflow-hidden rounded-2xl border border-stone-300/80 bg-white shadow-xs"
          >
            <div className="grid gap-6 p-5 sm:grid-cols-12 sm:items-center sm:p-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone-200 sm:col-span-4">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>

              <div className="space-y-3 sm:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-stone-900 sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <span className="font-mono-num rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                    Stop {chapter.stepNumber}
                  </span>
                </div>

                <p className="text-base font-medium text-stone-800">
                  {chapter.feelingHook}
                </p>

                <p className="rounded-xl bg-[#f6f1e7] px-3.5 py-2.5 text-sm text-stone-700">
                  <strong className="font-semibold text-emerald-900">
                    What you leave with:{' '}
                  </strong>
                  {chapter.outcome}
                </p>

                <div>
                  <button
                    type="button"
                    onClick={() => toggle(chapter.id)}
                    aria-expanded={isOpen}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-amber-800 transition-colors hover:text-amber-700"
                  >
                    <span>
                      {isOpen
                        ? 'Hide historical backstory'
                        : 'Read the historical backstory'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-3 space-y-2.5 border-t border-stone-200 pt-3 text-sm leading-relaxed text-stone-700">
                      {chapter.historicalStory.map((p) => (
                        <p key={p}>{p}</p>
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
