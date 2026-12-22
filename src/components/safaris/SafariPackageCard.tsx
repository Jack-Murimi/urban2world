import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CurrencyCode, SafariPackage } from '@/data/safaris';
import { formatSafariCurrency } from '@/lib/safariProposal';

interface SafariPackageCardProps {
  safari: SafariPackage;
  currency?: CurrencyCode;
  className?: string;
}

export function SafariPackageCard({
  safari,
  currency = 'USD',
  className = '',
}: SafariPackageCardProps) {
  const visibleStops = safari.routeStops.slice(0, 6);
  const remainingStops = safari.routeStops.length - visibleStops.length;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#1A1A1A]/10 bg-[#F8F7F4] transition-colors duration-300 hover:border-[#B89B72] ${className}`}
    >
      <Link
        href={`/safaris/${safari.slug}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B89B72]"
      >
        {/* Clean full-bleed destination photograph */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1A1A]">
          <Image
            src={safari.heroImage}
            alt={safari.heroAlt}
            fill
            sizes="(max-width: 768px) 84vw, (max-width: 1200px) 46vw, 31vw"
            className="editorial-photo object-cover"
            loading="lazy"
          />
        </div>

        {/* Editorial Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-3 border-b border-[#E8E2D8] pb-2.5 text-xs">
              <span className="font-medium text-[#7A5F3A]">
                {safari.countryName} · {safari.days} Days
              </span>
              <span className="font-mono-num shrink-0 font-medium text-[#183D35]">
                From {formatSafariCurrency(safari.priceUsdFrom, currency)} p.p.*
              </span>
            </div>

            <h3 className="type-subhead text-[#1A1A1A] transition-colors group-hover:text-[#183D35]">
              {safari.title}
            </h3>

            <p className="text-xs leading-relaxed text-[#595651]">
              {visibleStops.join(' · ')}
              {remainingStops > 0 ? ` · +${remainingStops}\u00A0more` : ''}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#E8E2D8] pt-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35]">
            <span>View Full Itinerary</span>
            <ArrowRight
              className="h-4 w-4 text-[#7A5F3A] transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
