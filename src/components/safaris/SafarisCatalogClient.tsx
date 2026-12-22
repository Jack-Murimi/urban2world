'use client';

import React, { useMemo, useState } from 'react';
import {
  CURRENCY_CONFIG,
  SAFARI_DESTINATIONS,
  SAFARI_PACKAGES,
  type CurrencyCode,
  type SafariCountryId,
} from '@/data/safaris';
import { SafariPackageCard } from './SafariPackageCard';

interface SafarisCatalogClientProps {
  initialDestination?: string;
  initialStyle?: string;
}

type DurationFilter = 'all' | 'short' | 'medium' | 'long';
type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'days-asc'
  | 'days-desc';

const STYLE_FILTERS = [
  'All Styles',
  'Private Guide',
  'Safari & Beach',
  'Big Five',
  'Honeymoon',
  'Family-Friendly',
  'Gorilla Trekking',
  'Fly-In Safari',
  'Self-Drive',
];

function validCountry(value?: string): SafariCountryId | 'all' {
  if (!value) return 'all';
  return SAFARI_DESTINATIONS.some((d) => d.id === value)
    ? (value as SafariCountryId)
    : 'all';
}

function validStyle(value?: string): string {
  if (!value) return 'All Styles';
  return STYLE_FILTERS.includes(value) ? value : 'All Styles';
}

export function SafarisCatalogClient({
  initialDestination,
  initialStyle,
}: SafarisCatalogClientProps) {
  const [country, setCountry] = useState<SafariCountryId | 'all'>(() =>
    validCountry(initialDestination)
  );
  const [duration, setDuration] = useState<DurationFilter>('all');
  const [style, setStyle] = useState<string>(() => validStyle(initialStyle));
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const filtered = useMemo(() => {
    const items = SAFARI_PACKAGES.filter((pkg) => {
      if (country !== 'all' && pkg.countryId !== country) return false;
      if (duration === 'short' && pkg.days > 5) return false;
      if (duration === 'medium' && (pkg.days < 6 || pkg.days > 11)) return false;
      if (duration === 'long' && pkg.days < 12) return false;
      if (style !== 'All Styles' && !pkg.travelStyles.includes(style)) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...items].sort((a, b) => a.priceUsdFrom - b.priceUsdFrom);
    }
    if (sortBy === 'price-desc') {
      return [...items].sort((a, b) => b.priceUsdFrom - a.priceUsdFrom);
    }
    if (sortBy === 'days-asc') {
      return [...items].sort((a, b) => a.days - b.days);
    }
    if (sortBy === 'days-desc') {
      return [...items].sort((a, b) => b.days - a.days);
    }
    return items;
  }, [country, duration, sortBy, style]);

  const resetFilters = () => {
    setCountry('all');
    setDuration('all');
    setStyle('All Styles');
    setSortBy('featured');
  };

  return (
    <div className="space-y-8">
      {/* Destination Country Tabs — Horizontal swipe rail on mobile, clean wrap on desktop */}
      <div className="flex flex-col gap-4 border-b border-[#1A1A1A]/12 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="group"
          aria-label="Filter safaris by destination"
        >
          <button
            type="button"
            onClick={() => setCountry('all')}
            aria-pressed={country === 'all'}
            className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
              country === 'all'
                ? 'bg-[#183D35] text-[#F8F7F4]'
                : 'border border-[#1A1A1A]/16 bg-[#F8F7F4] text-[#1A1A1A] hover:border-[#183D35]'
            }`}
          >
            All Destinations ({SAFARI_PACKAGES.length})
          </button>
          {SAFARI_DESTINATIONS.map((dest) => {
            const count = SAFARI_PACKAGES.filter(
              (p) => p.countryId === dest.id
            ).length;
            const active = country === dest.id;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => setCountry(dest.id)}
                aria-pressed={active}
                className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                  active
                    ? 'bg-[#183D35] text-[#F8F7F4]'
                    : 'border border-[#1A1A1A]/16 bg-[#F8F7F4] text-[#1A1A1A] hover:border-[#183D35]'
                }`}
              >
                {dest.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Currency Switcher */}
        <div
          className="inline-flex w-fit rounded-[4px] border border-[#1A1A1A]/16 bg-[#F8F7F4] p-0.5"
          role="group"
          aria-label="Select price display currency"
        >
          {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              aria-pressed={currency === code}
              className={`min-h-[40px] cursor-pointer rounded-[3px] px-3 py-1.5 text-xs font-medium tracking-[0.08em] transition-colors ${
                currency === code
                  ? 'bg-[#1A1A1A] text-[#F8F7F4]'
                  : 'text-[#595651] hover:text-[#1A1A1A]'
              }`}
            >
              {CURRENCY_CONFIG[code].symbol} {code}
            </button>
          ))}
        </div>
      </div>

      {/* Secondary Filters Bar: Duration, Style, Sort */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:items-end">
        <div>
          <label
            htmlFor="safari-duration-filter"
            className="type-label mb-1.5 block text-[#595651]"
          >
            Travel Time
          </label>
          <select
            id="safari-duration-filter"
            value={duration}
            onChange={(event) =>
              setDuration(event.target.value as DurationFilter)
            }
            className="min-h-[46px] w-full rounded-[4px] border border-[#1A1A1A]/16 bg-[#F8F7F4] px-3.5 py-2.5 text-base text-[#1A1A1A] sm:text-sm"
          >
            <option value="all">All Durations</option>
            <option value="short">1 to 5 Days (Short Escape)</option>
            <option value="medium">6 to 11 Days (Classic Safari)</option>
            <option value="long">12+ Days (Grand Safari &amp; Beach)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="safari-style-filter"
            className="type-label mb-1.5 block text-[#595651]"
          >
            Travel Style
          </label>
          <select
            id="safari-style-filter"
            value={style}
            onChange={(event) => setStyle(event.target.value)}
            className="min-h-[46px] w-full rounded-[4px] border border-[#1A1A1A]/16 bg-[#F8F7F4] px-3.5 py-2.5 text-base text-[#1A1A1A] sm:text-sm"
          >
            {STYLE_FILTERS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="safari-sort"
            className="type-label mb-1.5 block text-[#595651]"
          >
            Sort By
          </label>
          <select
            id="safari-sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortOption)}
            className="min-h-[46px] w-full rounded-[4px] border border-[#1A1A1A]/16 bg-[#F8F7F4] px-3.5 py-2.5 text-base text-[#1A1A1A] sm:text-sm"
          >
            <option value="featured">Featured Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="days-asc">Duration: Shortest First</option>
            <option value="days-desc">Duration: Longest First</option>
          </select>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#595651]">
        <p>
          Showing <strong className="text-[#1A1A1A]">{filtered.length}</strong>{' '}
          sample {filtered.length === 1 ? 'itinerary' : 'itineraries'} · All
          routes are 100% tailor-made and customisable.
        </p>
        {(country !== 'all' ||
          duration !== 'all' ||
          style !== 'All Styles') && (
          <button
            type="button"
            onClick={resetFilters}
            className="editorial-link min-h-[40px] cursor-pointer py-1 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35]"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Package Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[4px] border border-[#1A1A1A]/14 bg-[#F8F7F4] p-10 text-center">
          <p className="font-serif text-2xl text-[#1A1A1A]">
            No sample itineraries match that exact combination.
          </p>
          <p className="mt-2 text-sm text-[#595651]">
            Every trip is custom-designed—reset the filters or tell us your
            preferred parks in the Safari Studio below.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 cursor-pointer rounded-[4px] bg-[#183D35] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F7F4]"
          >
            Show All Itineraries
          </button>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((safari) => (
            <SafariPackageCard
              key={safari.slug}
              safari={safari}
              currency={currency}
            />
          ))}
        </div>
      )}
    </div>
  );
}
