'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { BookButton } from '@/components/booking/BookButton';
import { usePrefersReducedMotion } from '@/lib/useMediaQuery';

interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  location: string;
  coordinates: string;
  caption: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'kenya-savannah',
    src: IMAGE_CONTENT.safariKenyaMara.src,
    alt: IMAGE_CONTENT.safariKenyaMara.alt,
    location: 'Amboseli & Masai Mara · Kenya',
    coordinates: '2.6527° S, 37.2606° E',
    caption: 'Elephants beneath Mount Kilimanjaro at golden hour',
  },
  {
    id: 'uganda-bwindi',
    src: IMAGE_CONTENT.safariUgandaGorilla.src,
    alt: IMAGE_CONTENT.safariUgandaGorilla.alt,
    location: 'Bwindi Impenetrable Forest · Uganda',
    coordinates: '1.0500° S, 29.6167° E',
    caption: 'Quiet morning light among wild mountain gorillas',
  },
  {
    id: 'kenya-diani',
    src: IMAGE_CONTENT.safariKenyaCoast.src,
    alt: IMAGE_CONTENT.safariKenyaCoast.alt,
    location: 'Diani Beach · Indian Ocean, Kenya',
    coordinates: '4.3167° S, 39.5667° E',
    caption: 'Powder-white coral shores after days in the wild',
  },
];

const SLIDE_INTERVAL_MS = 7500;

export function CinematicHero() {
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced]);

  const activeSlide = HERO_SLIDES[activeIndex];

  const handlePrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Urban 2 World African Safari showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#1A1A1A] text-[#F8F7F4]"
    >
      {/* Full-bleed cross-fading safari photography */}
      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={prefersReduced ? false : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              quality={88}
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Layered atmospheric overlay for crisp legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/65 via-[#1A1A1A]/30 to-[#1A1A1A]/85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/75 via-[#1A1A1A]/25 to-transparent"
        />
      </div>

      {/* Main editorial composition */}
      <div className="editorial-container relative z-10 pb-14 pt-36 sm:pb-20 lg:pb-24">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Left editorial headline & CTAs */}
          <div className="space-y-7 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-[#D5BE9B]">
              <span aria-hidden="true" className="h-[1px] w-8 bg-[#B89B72]" />
              <p className="type-label" aria-live="polite">
                {activeSlide.location}
              </p>
            </div>

            <h1 className="type-hero max-w-4xl text-[#F8F7F4]">
              Beyond the Ordinary.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#F8F7F4]/86 sm:text-lg">
              Tailor-made private African safaris, iconic national parks, and
              Indian Ocean beach escapes—crafted around your dates, pace, and
              comfort tier.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/safaris"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#F8F7F4] px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A] transition-all duration-400 hover:bg-[#E8E2D8]"
              >
                Explore Safaris
              </Link>

              <BookButton label="Plan Your Safari" variant="secondary" />

              <Link
                href="/about"
                className="editorial-link ml-1 py-2 text-[0.82rem] font-medium tracking-[0.06em] text-[#F8F7F4]/90 transition-colors hover:text-[#D5BE9B]"
              >
                <span>Discover Our Journey</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right discreet slide counter & controls */}
          <div className="flex flex-col items-start gap-5 border-t border-[#F8F7F4]/18 pt-6 lg:col-span-4 lg:items-end lg:border-t-0 lg:pt-0">
            <div className="space-y-1.5 lg:text-right">
              <p className="font-mono-num text-[0.72rem] tracking-[0.16em] text-[#D5BE9B]">
                {activeSlide.coordinates}
              </p>
              <p className="text-sm text-[#F8F7F4]/80">{activeSlide.caption}</p>
            </div>

            <div className="flex w-full items-center justify-between gap-5 lg:w-auto lg:justify-end">
              <div className="flex items-center gap-3">
                <span className="font-mono-num text-xs tracking-[0.18em] text-[#F8F7F4]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Featured African safari scenes"
                >
                  {HERO_SLIDES.map((slide, index) => {
                    const isCurrent = index === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`View scene ${index + 1}: ${slide.location}`}
                        onClick={() => setActiveIndex(index)}
                        className="group cursor-pointer py-2"
                      >
                        <span
                          className={`block h-[2px] transition-all duration-500 ${
                            isCurrent
                              ? 'w-9 bg-[#B89B72]'
                              : 'w-4 bg-[#F8F7F4]/35 group-hover:bg-[#F8F7F4]/70'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono-num text-xs tracking-[0.18em] text-[#F8F7F4]/60">
                  {String(HERO_SLIDES.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous destination scene"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/25 text-[#F8F7F4]/85 transition-colors hover:border-[#F8F7F4] hover:text-[#F8F7F4]"
                >
                  <ChevronLeft
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next destination scene"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/25 text-[#F8F7F4]/85 transition-colors hover:border-[#F8F7F4] hover:text-[#F8F7F4]"
                >
                  <ChevronRight
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <a
        href="#safari-studio"
        aria-label="Scroll to tailor-made safari studio"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#F8F7F4]/70 transition-colors hover:text-[#F8F7F4] lg:flex"
      >
        <span className="text-[0.62rem] tracking-[0.26em] uppercase">
          Scroll
        </span>
        <span className="relative h-8 w-[1px] overflow-hidden bg-[#F8F7F4]/25">
          <span className="animate-scroll-line absolute inset-x-0 top-0 h-full bg-[#B89B72]" />
        </span>
      </a>
    </section>
  );
}
