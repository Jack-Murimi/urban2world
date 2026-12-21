'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { TourExperience } from '@/data/tours';
import { useBooking } from '@/components/booking/BookingContext';

interface DestinationCardProps {
  tour: TourExperience;
  index: number;
  className?: string;
}

export function DestinationCard({
  tour,
  index,
  className = '',
}: DestinationCardProps) {
  const { openBooking } = useBooking();

  return (
    <article
      className={`flex flex-col ${className}`}
    >
      <Link
        href={`/tours/${tour.slug}`}
        className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B72]"
      >
        <Image
          src={tour.heroImage}
          alt={tour.heroAlt}
          fill
          sizes="(max-width: 768px) 84vw, (max-width: 1024px) 46vw, 31vw"
          className="editorial-photo object-cover"
          loading="lazy"
        />

        {/* Subtle editorial magazine scrim (top + bottom for universal readability) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/50 via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/28 to-transparent transition-opacity duration-500 group-hover:from-[#1A1A1A]/85"
        />

        {/* Minimal magazine cover composition */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 text-[#F8F7F4]/85">
          <span className="font-mono-num text-[0.7rem] tracking-[0.2em] text-[#D5BE9B]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="type-label text-[#F8F7F4]/85">
            Nairobi, Kenya
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <p className="type-label text-[#D5BE9B]">{tour.duration}</p>
          <h3 className="type-heading mt-2 text-[#F8F7F4]">{tour.name}</h3>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#F8F7F4]/80">
            {tour.outcomeSummary}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-[#F8F7F4]/20 pt-4 text-[0.74rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]">
            <span>Explore Experience</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#D5BE9B] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>

      {/* Quiet below-cover caption & direct inquiry */}
      <div className="mt-4 flex items-center justify-between gap-4 px-0.5">
        <p className="text-xs text-[#595651]">{tour.pace}</p>
        <button
          type="button"
          onClick={() => openBooking(tour.slug)}
          className="editorial-link shrink-0 cursor-pointer text-xs font-medium tracking-[0.12em] uppercase text-[#183D35] transition-colors hover:text-[#1A1A1A]"
        >
          Reserve
        </button>
      </div>
    </article>
  );
}
