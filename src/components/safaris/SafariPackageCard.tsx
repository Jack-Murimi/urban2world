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
      className={`group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#1A1A1A]/10 bg-[#F8F7F4] transition-colors duration-400 hover:border-[#B89B72] ${className}`}
    >
      <Link
        href={`/safaris/${safari.slug}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B89B72]"
      >
        {/* Full-bleed destination photograph */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1A1A]">
          <Image
            src={safari.heroImage}
            alt={safari.heroAlt}
            fill
            sizes="(max-width: 768px) 86vw, (max-width: 1200px) 46vw, 31vw"
            className="editorial-photo object-cover"
            loading="lazy"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/45 via-transparent to-[#1A1A1A]/55"
          />

          {/* Top editorial tags: Country + Exact Starting Price */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
            <span className="rounded-[2px] bg-[#F8F7F4]/95 px-2.5 py-1 text-[0.68rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A]">
              {safari.countryName}
            </span>
            <span className="font-mono-num rounded-[2px] bg-[#1A1A1A]/88 px-3 py-1 text-xs font-medium text-[#D5BE9B] backdrop-blur-xs">
              From {formatSafariCurrency(safari.priceUsdFrom, currency)} p.p.*
            </span>
          </div>

          <div className="absolute bottom-3.5 left-4">
            <span className="font-mono-num text-[0.7rem] tracking-[0.16em] uppercase text-[#F8F7F4]/92">
              {safari.days} Days · {safari.region}
            </span>
          </div>
        </div>

        {/* Editorial Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div className="space-y-3">
            <p className="type-label text-[#7A5F3A]">{safari.highlightTag}</p>
            <h3 className="type-subhead text-[#1A1A1A] transition-colors group-hover:text-[#183D35]">
              {safari.title}
            </h3>
            <p className="text-xs leading-relaxed text-[#595651]">
              {visibleStops.join(' · ')}
              {remainingStops > 0 ? ` · +${remainingStops} more` : ''}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#E8E2D8] pt-4 text-[0.74rem] font-medium tracking-[0.14em] uppercase text-[#183D35]">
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
