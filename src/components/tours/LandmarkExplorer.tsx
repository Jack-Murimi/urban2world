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
      <p
        role="status"
        className="rounded-[4px] border border-[#F8F7F4]/20 p-6 text-sm text-[#F8F7F4]"
      >
        No landmark chapters are available yet.
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Left Interactive 3D Relief Map & Chapter Index */}
      <div className="flex flex-col justify-between rounded-[4px] border border-[#F8F7F4]/14 bg-[#112B25] p-5 sm:p-7 lg:col-span-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="type-label text-[#D5BE9B]">Interactive Relief Map</p>
            <p className="mt-1 text-sm text-[#F8F7F4]/76">
              Select a landmark monument or step through the nine stops.
            </p>
          </div>
          <span className="font-mono-num rounded-[4px] border border-[#F8F7F4]/18 px-3 py-1 text-xs text-[#D5BE9B]">
            {String(active.stepNumber).padStart(2, '0')} /{' '}
            {String(chapters.length).padStart(2, '0')}
          </span>
        </div>

        <div className="h-[310px] w-full overflow-hidden rounded-[4px] bg-[#0D211C] sm:h-[380px]">
          <NairobiRoute3DCanvas
            chapters={chapters}
            activeId={active.id}
            onSelect={handleSelect}
          />
        </div>

        <div
          className="mt-6 flex flex-wrap gap-2"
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
                className={`cursor-pointer rounded-[4px] px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors duration-300 ${
                  isActive
                    ? 'bg-[#F8F7F4] text-[#1A1A1A]'
                    : 'border border-[#F8F7F4]/18 bg-transparent text-[#F8F7F4]/85 hover:border-[#D5BE9B] hover:text-[#F8F7F4]'
                }`}
              >
                <span className="font-mono-num mr-1.5 opacity-70">
                  {String(chapter.stepNumber).padStart(2, '0')}
                </span>
                {chapter.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Warm Ivory Editorial Chapter Dossier */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-tab-${active.id}`}
        tabIndex={0}
        className="flex flex-col justify-between rounded-[4px] bg-[#F8F7F4] p-6 text-[#1A1A1A] sm:p-8 lg:col-span-5"
      >
        <div className="space-y-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#E8E2D8]">
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/75 via-transparent to-transparent"
            />
            <div className="font-mono-num absolute bottom-3 left-3 flex items-center gap-1.5 rounded-[4px] bg-[#1A1A1A]/80 px-3 py-1 text-[0.7rem] text-[#F8F7F4] backdrop-blur-xs">
              <MapPin className="h-3 w-3 text-[#D5BE9B]" aria-hidden="true" />
              <span>
                {Math.abs(active.coordinates.lat).toFixed(4)}° S,{' '}
                {active.coordinates.lng.toFixed(4)}° E
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="type-label text-[#7A5F3A]">
              Chapter {String(active.stepNumber).padStart(2, '0')}
            </p>
            <h3 className="type-heading text-[#1A1A1A]">{active.title}</h3>
            <p className="font-serif text-lg italic leading-snug text-[#183D35]">
              {active.feelingHook}
            </p>
          </div>

          <div className="border-l-2 border-[#B89B72] pl-4">
            <p className="type-label text-[#7A5F3A]">What You Carry Away</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#595651]">
              {active.outcome}
            </p>
          </div>

          <div className="border-t border-[#E8E2D8] pt-4">
            <button
              id={storyButtonId}
              type="button"
              onClick={() => setStoryOpen((previous) => !previous)}
              aria-expanded={storyOpen}
              aria-controls={storyPanelId}
              className="flex w-full cursor-pointer items-center justify-between py-1 text-left text-sm font-medium text-[#1A1A1A] transition-colors hover:text-[#183D35]"
            >
              <span>Read the full historical story</span>
              <ChevronDown
                className={`h-4 w-4 text-[#7A5F3A] transition-transform duration-300 ${
                  storyOpen ? 'rotate-180' : ''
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
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3 pb-2 pt-3 text-sm leading-relaxed text-[#595651]">
                    {active.historicalStory.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-8 pt-2">
          <BookButton
            tourSlug={active.experienceSlug}
            label="Walk This Chapter With Us"
            variant="primary"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
