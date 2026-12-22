'use client';

import React, { useId, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import {
  ACCOMMODATION_TIERS,
  CURRENCY_CONFIG,
  SAFARI_DESTINATIONS,
  SAFARI_PACKAGES,
  SAFARI_PROMISES,
  TRAVEL_MONTHS,
  type AccommodationTierId,
  type CurrencyCode,
  type SafariCountryId,
} from '@/data/safaris';
import {
  buildSafariProposalMessage,
  estimateSafariPerPersonUsd,
  formatSafariCurrency,
  getSeasonForMonth,
  getSeasonMeta,
} from '@/lib/safariProposal';

interface SafariTripCustomizerProps {
  initialDestination?: SafariCountryId;
  initialSafariSlug?: string;
  compact?: boolean;
}

const INTEREST_OPTIONS = [
  'Big Five Game Drives',
  'Great Migration',
  'Beach Extension',
  'Gorilla Trekking',
  'Honeymoon',
  'Family-Friendly',
  'Hot-Air Balloon',
  'Cultural Village Visit',
];

export function SafariTripCustomizer({
  initialDestination = 'kenya',
  initialSafariSlug = '',
  compact = false,
}: SafariTripCustomizerProps) {
  const idPrefix = `safari-customizer-${useId()}`;
  const destinationSelectId = `${idPrefix}-destination`;
  const monthSelectId = `${idPrefix}-month`;
  const blueprintSelectId = `${idPrefix}-blueprint`;
  const notesId = `${idPrefix}-notes`;

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [travelMonth, setTravelMonth] = useState('July');
  const [destinationId, setDestinationId] =
    useState<SafariCountryId>(initialDestination);
  const [safariSlug, setSafariSlug] = useState(initialSafariSlug);
  const [accommodationTier, setAccommodationTier] =
    useState<AccommodationTierId>('gold');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [interests, setInterests] = useState<string[]>(['Big Five Game Drives']);
  const [notes, setNotes] = useState('');
  const [expanded, setExpanded] = useState(!compact);

  const destinationPackages = useMemo(
    () => SAFARI_PACKAGES.filter((item) => item.countryId === destinationId),
    [destinationId]
  );

  const activeSafari = useMemo(() => {
    if (safariSlug) {
      return SAFARI_PACKAGES.find((item) => item.slug === safariSlug);
    }
    return destinationPackages[0];
  }, [destinationPackages, safariSlug]);

  const season = getSeasonForMonth(travelMonth);
  const seasonMeta = getSeasonMeta(season);
  const totalTravellers = adults + children;

  const indicativePerPersonUsd = useMemo(() => {
    if (!activeSafari) return 0;
    return estimateSafariPerPersonUsd({
      safari: activeSafari,
      totalTravellers,
      season,
      tier: accommodationTier,
    });
  }, [accommodationTier, activeSafari, season, totalTravellers]);

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppUrl(
        buildSafariProposalMessage({
          adults,
          children,
          travelMonth,
          destinationId,
          safariSlug: activeSafari?.slug,
          accommodationTier,
          interests,
          notes,
          currency,
        })
      ),
    [
      accommodationTier,
      activeSafari?.slug,
      adults,
      children,
      currency,
      destinationId,
      interests,
      notes,
      travelMonth,
    ]
  );

  const handleDestinationChange = (nextDestination: SafariCountryId) => {
    setDestinationId(nextDestination);
    const firstMatch = SAFARI_PACKAGES.find(
      (item) => item.countryId === nextDestination
    );
    setSafariSlug(firstMatch?.slug ?? '');
  };

  const toggleInterest = (label: string) => {
    setInterests((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );
  };

  return (
    <div className="rounded-[4px] border border-[#F8F7F4]/14 bg-[#112B25] p-6 text-[#F8F7F4] sm:p-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Core Planner Inputs */}
        <div className="space-y-7 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F8F7F4]/14 pb-5">
            <div className="space-y-1">
              <p className="type-label text-[#D5BE9B]">
                Tailor-Made Safari Studio
              </p>
              <h3 className="type-heading text-[#F8F7F4]">
                Let’s plan your dream African journey together.
              </h3>
            </div>

            {/* Currency Switcher */}
            <div
              className="inline-flex rounded-[4px] border border-[#F8F7F4]/20 p-0.5"
              role="group"
              aria-label="Display currency"
            >
              {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  aria-pressed={currency === code}
                  className={`cursor-pointer rounded-[3px] px-2.5 py-1 text-xs font-medium tracking-[0.08em] transition-colors ${
                    currency === code
                      ? 'bg-[#F8F7F4] text-[#1A1A1A]'
                      : 'text-[#F8F7F4]/80 hover:text-[#F8F7F4]'
                  }`}
                >
                  {CURRENCY_CONFIG[code].symbol} {code}
                </button>
              ))}
            </div>
          </div>

          {/* Row 1: Travellers & Travel Period */}
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Travellers */}
            <div className="space-y-3 rounded-[4px] border border-[#F8F7F4]/15 bg-[#183D35]/70 p-4">
              <div className="flex items-center justify-between">
                <span className="type-label flex items-center gap-2 text-[#D5BE9B]">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Travellers</span>
                </span>
                <span className="text-xs text-[#F8F7F4]/80">
                  {adults} adult{adults === 1 ? '' : 's'} · {children} child
                  {children === 1 ? '' : 'ren'}
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[#F8F7F4]">Adults</p>
                    <p className="text-xs text-[#F8F7F4]/68">12 years and older</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      disabled={adults <= 1}
                      aria-label="Decrease safari adults count"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/25 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono-num w-6 text-center text-sm font-medium">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.min(12, v + 1))}
                      disabled={adults >= 12}
                      aria-label="Increase safari adults count"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/25 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#F8F7F4]/10 pt-2.5">
                  <div>
                    <p className="text-sm font-medium text-[#F8F7F4]">Children</p>
                    <p className="text-xs text-[#F8F7F4]/68">0 – 11 years</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.max(0, v - 1))}
                      disabled={children <= 0}
                      aria-label="Decrease safari children count"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/25 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono-num w-6 text-center text-sm font-medium">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.min(8, v + 1))}
                      disabled={children >= 8}
                      aria-label="Increase safari children count"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/25 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Travel Period & Destination */}
            <div className="space-y-4 rounded-[4px] border border-[#F8F7F4]/15 bg-[#183D35]/70 p-4">
              <div>
                <label
                  htmlFor={monthSelectId}
                  className="type-label mb-2 flex items-center gap-2 text-[#D5BE9B]"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Travel Period</span>
                </label>
                <select
                  id={monthSelectId}
                  value={travelMonth}
                  onChange={(event) => setTravelMonth(event.target.value)}
                  className="w-full rounded-[4px] border border-[#F8F7F4]/25 bg-[#112B25] px-3.5 py-2.5 text-sm text-[#F8F7F4] transition-colors hover:border-[#D5BE9B]"
                >
                  {TRAVEL_MONTHS.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label} ({month.season.toUpperCase()} SEASON)
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-[#D5BE9B]">
                  {seasonMeta.label}: {seasonMeta.note}
                </p>
              </div>

              <div>
                <label
                  htmlFor={destinationSelectId}
                  className="type-label mb-2 block text-[#D5BE9B]"
                >
                  Destination Country
                </label>
                <select
                  id={destinationSelectId}
                  value={destinationId}
                  onChange={(event) =>
                    handleDestinationChange(
                      event.target.value as SafariCountryId
                    )
                  }
                  className="w-full rounded-[4px] border border-[#F8F7F4]/25 bg-[#112B25] px-3.5 py-2.5 text-sm text-[#F8F7F4] transition-colors hover:border-[#D5BE9B]"
                >
                  {SAFARI_DESTINATIONS.map((dest) => (
                    <option key={dest.id} value={dest.id}>
                      {dest.name} ({dest.region})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Expandable Deeper Brief Details */}
          {compact && !expanded ? (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F8F7F4]/14 pt-5">
              <p className="text-xs text-[#F8F7F4]/76">
                Want to specify Silver / Gold / Platinum camps, interests, or a
                sample blueprint?
              </p>
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="editorial-link cursor-pointer text-xs font-medium tracking-[0.14em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4]"
              >
                Add Lodge Tier &amp; Trip Preferences
              </button>
            </div>
          ) : (
            <div className="space-y-6 border-t border-[#F8F7F4]/14 pt-6">
              {/* Sample Itinerary Blueprint */}
              <div>
                <label
                  htmlFor={blueprintSelectId}
                  className="type-label mb-2 block text-[#D5BE9B]"
                >
                  Starting Itinerary Blueprint (100% Customisable)
                </label>
                <select
                  id={blueprintSelectId}
                  value={activeSafari?.slug ?? ''}
                  onChange={(event) => setSafariSlug(event.target.value)}
                  className="w-full rounded-[4px] border border-[#F8F7F4]/25 bg-[#183D35] px-3.5 py-2.5 text-sm text-[#F8F7F4]"
                >
                  {destinationPackages.map((pkg) => (
                    <option key={pkg.slug} value={pkg.slug}>
                      {pkg.title} — From{' '}
                      {formatSafariCurrency(pkg.priceUsdFrom, currency)} p.p.
                    </option>
                  ))}
                </select>
              </div>

              {/* Accommodation Tier */}
              <fieldset>
                <legend className="type-label mb-3 text-[#D5BE9B]">
                  Accommodation Comfort Tier
                </legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {ACCOMMODATION_TIERS.map((tier) => {
                    const selected = accommodationTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setAccommodationTier(tier.id)}
                        aria-pressed={selected}
                        className={`cursor-pointer rounded-[4px] border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-[#F8F7F4] bg-[#F8F7F4] text-[#1A1A1A]'
                            : 'border-[#F8F7F4]/20 bg-[#183D35]/60 text-[#F8F7F4] hover:border-[#D5BE9B]'
                        }`}
                      >
                        <p className="font-serif text-lg font-medium">
                          {tier.name.replace(' Collection', '')}
                        </p>
                        <p
                          className={`font-mono-num mt-0.5 text-[0.7rem] ${
                            selected ? 'text-[#183D35]' : 'text-[#D5BE9B]'
                          }`}
                        >
                          {tier.rangePerRoomUsd}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Trip Interests */}
              <fieldset>
                <legend className="type-label mb-3 text-[#D5BE9B]">
                  Experiences &amp; Occasions to Include
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((interest) => {
                    const selected = interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        aria-pressed={selected}
                        className={`cursor-pointer rounded-[4px] border px-3 py-1.5 text-xs transition-colors ${
                          selected
                            ? 'border-[#D5BE9B] bg-[#D5BE9B] font-medium text-[#1A1A1A]'
                            : 'border-[#F8F7F4]/20 bg-transparent text-[#F8F7F4]/82 hover:border-[#D5BE9B]'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Additional Wishes */}
              <div>
                <label
                  htmlFor={notesId}
                  className="type-label mb-2 block text-[#D5BE9B]"
                >
                  Flight Dates, Must-See Parks, or Special Notes (Optional)
                </label>
                <textarea
                  id={notesId}
                  rows={2}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="E.g. Arriving in Nairobi on July 12, celebrating our honeymoon, would love Diani Beach at the end..."
                  className="w-full rounded-[4px] border border-[#F8F7F4]/25 bg-[#183D35] px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder:text-[#F8F7F4]/50"
                />
              </div>
            </div>
          )}

          {/* 4 Promises matching africasafaritrips.com */}
          <div className="grid gap-3 border-t border-[#F8F7F4]/14 pt-5 sm:grid-cols-2">
            {SAFARI_PROMISES.map((promise) => (
              <div key={promise.title} className="flex items-start gap-2.5 text-xs">
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D5BE9B]"
                  aria-hidden="true"
                />
                <span className="text-[#F8F7F4]/86">{promise.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Live Proposal Summary Ledger */}
        <div className="flex flex-col justify-between rounded-[4px] bg-[#F8F7F4] p-6 text-[#1A1A1A] sm:p-8 lg:col-span-5">
          <div className="space-y-6">
            <div className="space-y-1.5 border-b border-[#E8E2D8] pb-5">
              <p className="type-label text-[#7A5F3A]">
                Free Custom Proposal Brief
              </p>
              <h4 className="type-heading text-[#1A1A1A]">
                {activeSafari?.title ?? 'Tailor-Made African Safari'}
              </h4>
              {activeSafari && (
                <p className="text-xs text-[#595651]">
                  {activeSafari.days} days · {activeSafari.transportMode}
                </p>
              )}
            </div>

            {activeSafari && (
              <div className="space-y-3 border-b border-[#E8E2D8] pb-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium tracking-[0.1em] uppercase text-[#595651]">
                    Indicative Rate ({seasonMeta.label})
                  </span>
                  <span className="font-mono-num text-2xl font-medium text-[#183D35]">
                    {formatSafariCurrency(indicativePerPersonUsd, currency)}
                  </span>
                </div>
                <p className="text-xs text-[#595651]">
                  Estimated per person for {totalTravellers}{' '}
                  {totalTravellers === 1 ? 'traveller' : 'travellers'} in{' '}
                  <strong className="font-medium text-[#1A1A1A]">
                    {accommodationTier.charAt(0).toUpperCase() +
                      accommodationTier.slice(1)}
                  </strong>{' '}
                  accommodation. Excludes international flights.
                </p>
              </div>
            )}

            <div className="space-y-2.5 text-xs text-[#595651]">
              <p className="type-label text-[#7A5F3A]">Your Brief Includes</p>
              <ul className="space-y-1.5 text-[#1A1A1A]">
                <li>
                  • {adults} adult{adults === 1 ? '' : 's'}
                  {children > 0
                    ? `, ${children} child${children === 1 ? '' : 'ren'}`
                    : ''}
                </li>
                <li>
                  • {travelMonth} ({seasonMeta.label})
                </li>
                <li>
                  •{' '}
                  {
                    ACCOMMODATION_TIERS.find((t) => t.id === accommodationTier)
                      ?.name
                  }
                </li>
                {interests.length > 0 && (
                  <li>• {interests.slice(0, 3).join(' · ')}</li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-8 space-y-3.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#183D35] px-6 py-4 text-center text-[0.76rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4] transition-colors duration-300 hover:bg-[#112B25]"
            >
              <span>Start Customizing on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-center text-xs text-[#595651]">
              Completely free, no strings attached · Direct reply from{' '}
              <span className="font-mono-num text-[#1A1A1A]">
                {SITE_CONFIG.contact.phoneDisplay}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
