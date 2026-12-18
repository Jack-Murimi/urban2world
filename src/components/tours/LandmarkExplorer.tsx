'use client';

import React, { useId, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/useMediaQuery';
import type { LandmarkChapter } from '@/data/tours';
import { NairobiRoute3DCanvas } from '@/components/three/ThreeCanvases';
import { BookButton } from '@/components/booking/BookButton';

interface LandmarkExplorerProps {
  chapters: LandmarkChapter[];
}

export function LandmarkExplorer({ chapters }: LandmarkExplorerProps) {
  const idPrefix = `landmark-explorer-${useId()}`;
  const panelId = `${idPrefix}-panel`;
  const storyButtonId = `${idPrefix}-story-button`;
  const storyPanelId = `${idPrefix}-story-panel`;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeId, setActiveId] = useState(() => chapters[0]?.id ?? '');
  const [storyOpen, setStoryOpen] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  const active =
    chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    setStoryOpen(false);
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (index + 1) % chapters.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (index - 1 + chapters.length) % chapters.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = chapters.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextChapter = chapters[nextIndex];
    handleSelect(nextChapter.id);
    tabRefs.current[nextIndex]?.focus();
  };

  if (!active) {
    return (
      <p role="status" className="rounded-2xl border border-stone-700 p-6">
        No landmark chapters are available yet.
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      <div className="flex flex-col justify-between rounded-3xl border border-stone-800 bg-[#141210] p-4 sm:p-6 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              Interactive 3D Route Map
            </p>
            <p className="text-sm text-stone-300">
              Select a monument or pick a stop to explore Nairobi’s story.
            </p>
          </div>
          <span className="font-mono-num rounded-full border border-stone-700 bg-stone-900 px-3 py-1 text-xs text-stone-300">
            Stop {active.stepNumber} of {chapters.length}
          </span>
        </div>

        <div className="h-[320px] w-full overflow-hidden rounded-2xl bg-[#0e0d0b] sm:h-[380px]">
          <NairobiRoute3DCanvas
            chapters={chapters}
            activeId={active.id}
            onSelect={handleSelect}
          />
        </div>

        <div
          className="mt-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Nairobi walking tour stops"
          aria-orientation="horizontal"
        >
          {chapters.map((chapter, index) => {
            const isActive = chapter.id === active.id;
            return (
              <button
                key={chapter.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`${idPrefix}-tab-${chapter.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleSelect(chapter.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-amber-500 text-stone-950'
                    : 'border border-stone-700 bg-stone-900 text-stone-200 hover:border-amber-500/50 hover:text-amber-300'
                }`}
              >
                {chapter.stepNumber}. {chapter.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-tab-${active.id}`}
        tabIndex={0}
        className="flex flex-col justify-between rounded-3xl border border-stone-800 bg-[#171512] p-6 text-stone-100 focus-visible:outline-amber-400 lg:col-span-5"
      >
        <div className="space-y-5">
          <figure>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-stone-900">
              <Image
                src={active.image}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"
              />
              <div className="font-mono-num absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-stone-950/80 px-3 py-1 text-xs text-amber-300 backdrop-blur-xs">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {Math.abs(active.coordinates.lat).toFixed(4)}° S,{' '}
                  {active.coordinates.lng.toFixed(4)}° E
                </span>
              </div>
            </div>
            {active.imageCaption && (
              <figcaption className="mt-2 text-xs text-stone-400">
                {active.imageCaption}
              </figcaption>
            )}
          </figure>

          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-amber-200">
              {active.feelingHook}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-700/30 bg-emerald-950/30 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              What You Carry Away
            </p>
            <p className="mt-1 text-sm leading-relaxed text-stone-200">
              {active.outcome}
            </p>
          </div>

          <div className="border-t border-stone-800 pt-3">
            <button
              id={storyButtonId}
              type="button"
              onClick={() => setStoryOpen((previous) => !previous)}
              aria-expanded={storyOpen}
              aria-controls={storyPanelId}
              className="flex w-full cursor-pointer items-center justify-between py-2 text-left text-sm font-semibold text-stone-200 transition-colors hover:text-amber-300"
            >
              <span>Read the full historical story</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  storyOpen ? 'rotate-180 text-amber-400' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {storyOpen && (
                <motion.div
                  id={storyPanelId}
                  role="region"
                  aria-labelledby={storyButtonId}
                  initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2.5 pb-2 pt-1 text-sm leading-relaxed text-stone-300">
                    {active.historicalStory.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 pt-2">
          <BookButton
            tourSlug={active.experienceSlug}
            label="Walk This Chapter With Us"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
