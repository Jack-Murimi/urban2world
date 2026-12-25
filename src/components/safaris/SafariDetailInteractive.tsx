'use client';

import React, { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import {
  CURRENCY_CONFIG,
  type AccommodationTierId,
  type CurrencyCode,
  type SafariPackage,
} from '@/data/safaris';
import { formatSafariCurrency } from '@/lib/safariProposal';

interface SafariDetailInteractiveProps {
  safari: SafariPackage;
}

export function SafariDetailInteractive({
  safari,
}: SafariDetailInteractiveProps) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [selectedTier, setSelectedTier] =
    useState<AccommodationTierId>('silver');

  const hasPerDayLodges = safari.itinerary.some((day) => day.accommodations);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Transparent Seasonal Pricing Matrix (2 / 4 / 6 Travellers × Low / Mid / High) */}
      <section aria-labelledby="seasonal-pricing-heading" className="space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2">
            <h2
              id="seasonal-pricing-heading"
              className="type-display text-[#1A1A1A]"
            >
              Seasonal &amp; group-size guide rates.
            </h2>
            <p className="max-w-[60ch] text-sm text-[#595651]">
              Indicative per-person pricing across Low, Mid, and High seasons.
            </p>
          </div>

          <div
            className="inline-flex rounded-[4px] border border-[#1A1A1A]/16 bg-[#F8F7F4] p-0.5"
            role="group"
            aria-label="Currency for pricing table"
          >
            {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                aria-pressed={currency === code}
                className={`min-h-[40px] cursor-pointer rounded-[3px] px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] transition-colors ${
                  currency === code
                    ? 'bg-[#183D35] text-[#F8F7F4]'
                    : 'text-[#595651] hover:text-[#1A1A1A]'
                }`}
              >
                {CURRENCY_CONFIG[code].symbol} {code}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile-native seasonal pricing cards (zero horizontal clipping) */}
        <div className="divide-y divide-[#1A1A1A]/14 rounded-[4px] border border-[#1A1A1A]/14 bg-[#F8F7F4] md:hidden">
          {safari.seasonalPricing.map((row) => (
            <div key={row.season} className="space-y-3.5 p-5">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">
                  {row.label}
                </h3>
                <p className="text-xs text-[#595651]">{row.months}</p>
              </div>
              <dl className="grid grid-cols-3 gap-2 border-t border-[#E8E2D8] pt-3">
                <div>
                  <dt className="text-[0.72rem] text-[#595651]">2 guests</dt>
                  <dd className="font-mono-num mt-0.5 text-sm font-medium text-[#1A1A1A]">
                    {formatSafariCurrency(row.twoTravellersUsd, currency)}*
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.72rem] text-[#595651]">4 guests</dt>
                  <dd className="font-mono-num mt-0.5 text-sm font-medium text-[#1A1A1A]">
                    {formatSafariCurrency(row.fourTravellersUsd, currency)}*
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.72rem] text-[#595651]">6 guests</dt>
                  <dd className="font-mono-num mt-0.5 text-sm font-medium text-[#183D35]">
                    {formatSafariCurrency(row.sixTravellersUsd, currency)}*
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Desktop & Tablet architectural pricing table */}
        <div className="hidden overflow-x-auto rounded-[4px] border border-[#1A1A1A]/14 bg-[#F8F7F4] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1A1A1A]/14 bg-[#E8E2D8]/60 text-xs tracking-[0.12em] uppercase text-[#1A1A1A]">
                <th scope="col" className="px-6 py-4 font-medium">
                  Season
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  2 Travellers
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  4 Travellers
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  6 Travellers
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A]/10">
              {safari.seasonalPricing.map((row) => (
                <tr key={row.season}>
                  <th scope="row" className="px-6 py-5 font-normal">
                    <p className="font-serif text-lg font-medium text-[#1A1A1A]">
                      {row.label}
                    </p>
                    <p className="text-xs text-[#595651]">{row.months}</p>
                  </th>
                  <td className="font-mono-num px-6 py-5 font-medium text-[#1A1A1A]">
                    {formatSafariCurrency(row.twoTravellersUsd, currency)}*
                  </td>
                  <td className="font-mono-num px-6 py-5 font-medium text-[#1A1A1A]">
                    {formatSafariCurrency(row.fourTravellersUsd, currency)}*
                  </td>
                  <td className="font-mono-num px-6 py-5 font-medium text-[#183D35]">
                    {formatSafariCurrency(row.sixTravellersUsd, currency)}*
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="max-w-[54ch] text-xs leading-relaxed text-[#595651]">
          * Indicative per-person guide rates based on Silver-tier comfort
          sharing double rooms and private 4×4 transport (excluding
          international flights). Upgrade to Gold or Platinum lodges, adjust
          travel dates, or travel solo—we confirm exact live rates in your
          tailor-made proposal.
        </p>
      </section>

      {/* 2. Included & Excluded Architectural Ledger */}
      <section
        aria-labelledby="inclusions-heading"
        className="grid gap-6 sm:gap-8 lg:grid-cols-12"
      >
        <div className="rounded-[4px] bg-[#183D35] p-6 text-[#F8F7F4] sm:p-10 lg:col-span-7">
          <h2 id="inclusions-heading" className="type-heading text-[#F8F7F4]">
            Included from arrival to departure
          </h2>
          <ul className="mt-6 space-y-3 border-t border-[#F8F7F4]/15 pt-6 text-sm text-[#F8F7F4]/88">
            {safari.included.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[4px] border border-[#1A1A1A]/14 bg-[#F8F7F4] p-6 text-[#1A1A1A] sm:p-10 lg:col-span-5">
          <h3 className="type-heading text-[#1A1A1A]">
            Budgeted separately (not included)
          </h3>
          <ul className="mt-6 space-y-3 border-t border-[#E8E2D8] pt-6 text-sm text-[#595651]">
            {safari.excluded.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Minus
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5F3A]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Day-by-Day Itinerary with Silver / Gold / Platinum Lodge Switcher */}
      <section aria-labelledby="day-by-day-heading" className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2
            id="day-by-day-heading"
            className="type-display text-[#1A1A1A]"
          >
            Day-by-day route across {safari.days} days.
          </h2>

          {hasPerDayLodges && (
            <div
              className="inline-flex rounded-[4px] border border-[#1A1A1A]/16 bg-[#F8F7F4] p-0.5"
              role="group"
              aria-label="Preview accommodation tier"
            >
              {(['silver', 'gold', 'platinum'] as AccommodationTierId[]).map(
                (tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    aria-pressed={selectedTier === tier}
                    className={`min-h-[40px] cursor-pointer rounded-[3px] px-3.5 py-1.5 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                      selectedTier === tier
                        ? 'bg-[#183D35] text-[#F8F7F4]'
                        : 'text-[#595651] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {tier}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        <ol className="divide-y divide-[#1A1A1A]/14 border-y border-[#1A1A1A]/14">
          {safari.itinerary.map((stop) => (
            <li
              key={`${stop.dayLabel}-${stop.title}`}
              className="grid gap-3 py-7 md:grid-cols-12 md:gap-10 md:py-8"
            >
              <div className="md:col-span-3">
                <span className="font-mono-num text-xs font-medium tracking-[0.16em] uppercase text-[#7A5F3A]">
                  {stop.dayLabel}
                </span>
              </div>

              <div className="space-y-3 md:col-span-9">
                <h3 className="type-heading text-[#1A1A1A]">{stop.title}</h3>
                <p className="max-w-[54ch] text-sm leading-relaxed text-[#595651] sm:text-base">
                  {stop.description}
                </p>

                {stop.highlights && stop.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {stop.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-[2px] border border-[#183D35]/20 bg-[#183D35]/5 px-2.5 py-1 text-xs text-[#183D35]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                )}

                {stop.accommodations && (
                  <p className="mt-3 border-t border-[#E8E2D8] pt-3 text-xs text-[#595651]">
                    <span className="font-medium tracking-[0.1em] uppercase text-[#7A5F3A]">
                      {selectedTier} stay:{' '}
                    </span>
                    <span className="font-medium text-[#1A1A1A]">
                      {stop.accommodations[selectedTier]}
                    </span>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
