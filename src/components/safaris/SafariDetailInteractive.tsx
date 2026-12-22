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
  const [selectedTier, setSelectedTier] = useState<AccommodationTierId>('gold');

  const hasPerDayLodges = safari.itinerary.some((day) => day.accommodations);

  return (
    <div className="space-y-20">
      {/* 1. Transparent Seasonal Pricing Matrix (2 / 4 / 6 Travellers × Low / Mid / High) */}
      <section aria-labelledby="seasonal-pricing-heading" className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Price Per Person</p>
            </div>
            <h2
              id="seasonal-pricing-heading"
              className="type-display text-[#1A1A1A]"
            >
              Seasonal &amp; group-size guide rates.
            </h2>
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
                className={`cursor-pointer rounded-[3px] px-3 py-1.5 text-xs font-medium tracking-[0.08em] transition-colors ${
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

        <div className="overflow-x-auto rounded-[4px] border border-[#1A1A1A]/14 bg-[#F8F7F4]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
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

        <p className="text-xs leading-relaxed text-[#595651]">
          * Indicative per-person guide rates based on Silver-tier comfort
          sharing double rooms and private 4×4 transport (excluding
          international flights). Upgrade to Gold or Platinum lodges, adjust
          travel dates, or travel solo—we will confirm exact live rates in your
          tailor-made proposal.
        </p>
      </section>

      {/* 2. Included & Excluded Architectural Ledger */}
      <section aria-labelledby="inclusions-heading" className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-[4px] bg-[#183D35] p-8 text-[#F8F7F4] sm:p-10 lg:col-span-7">
          <p className="type-label text-[#D5BE9B]">Included in Your Safari</p>
          <h2 id="inclusions-heading" className="type-heading mt-2 text-[#F8F7F4]">
            What’s taken care of from arrival to departure.
          </h2>
          <ul className="mt-7 space-y-3 border-t border-[#F8F7F4]/15 pt-6 text-sm text-[#F8F7F4]/88">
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

        <div className="rounded-[4px] border border-[#1A1A1A]/14 bg-[#F8F7F4] p-8 text-[#1A1A1A] sm:p-10 lg:col-span-5">
          <p className="type-label text-[#7A5F3A]">Budgeted Separately</p>
          <h3 className="type-heading mt-2 text-[#1A1A1A]">Not Included</h3>
          <ul className="mt-7 space-y-3 border-t border-[#E8E2D8] pt-6 text-sm text-[#595651]">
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
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Day-by-Day Blueprint</p>
            </div>
            <h2
              id="day-by-day-heading"
              className="type-display text-[#1A1A1A]"
            >
              Your route across {safari.days} days.
            </h2>
          </div>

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
                    className={`cursor-pointer rounded-[3px] px-3.5 py-1.5 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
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
              className="grid gap-6 py-8 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-3">
                <span className="font-mono-num text-xs font-medium tracking-[0.18em] uppercase text-[#7A5F3A]">
                  {stop.dayLabel}
                </span>
              </div>

              <div className="space-y-3 md:col-span-9">
                <h3 className="type-heading text-[#1A1A1A]">{stop.title}</h3>
                <p className="max-w-3xl text-sm leading-relaxed text-[#595651] sm:text-base">
                  {stop.description}
                </p>

                {stop.highlights && stop.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {stop.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-[2px] border border-[#183D35]/25 bg-[#183D35]/5 px-2.5 py-1 text-xs text-[#183D35]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                )}

                {stop.accommodations && (
                  <div className="mt-4 inline-flex flex-wrap items-center gap-2 border-l-2 border-[#B89B72] pl-4 text-xs text-[#595651]">
                    <span className="font-medium tracking-[0.1em] uppercase text-[#7A5F3A]">
                      {selectedTier} stay:
                    </span>
                    <span className="font-medium text-[#1A1A1A]">
                      {stop.accommodations[selectedTier]}
                    </span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
