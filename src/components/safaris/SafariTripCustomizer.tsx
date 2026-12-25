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
  const [travelMonth, setTravelMonth] = useState('May');
  const [destinationId, setDestinationId] =
    useState<SafariCountryId>(initialDestination);
  const [safariSlug, setSafariSlug] = useState(initialSafariSlug);
  const [accommodationTier, setAccommodationTier] =
    useState<AccommodationTierId>('silver');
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
    return (
      destinationPackages.find((pkg) => pkg.days >= 6 && pkg.days <= 10) ??
      destinationPackages[0]
    );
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

  const twoGuestReferenceUsd = useMemo(() => {
    if (!activeSafari) return 0;
    return estimateSafariPerPersonUsd({
      safari: activeSafari,
      totalTravellers: 2,
      season,
      tier: accommodationTier,
    });
  }, [accommodationTier, activeSafari, season]);

  const savingsPerPersonUsd = Math.max(
    0,
    twoGuestReferenceUsd - indicativePerPersonUsd
  );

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
    setSafariSlug('');
  };

  const toggleInterest = (label: string) => {
    setInterests((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left: Flat, Hairline-Divided Planner Inputs (Zero Nested Cards) */}
      <div className="space-y-6 rounded-[4px] bg-[#112B25] p-5 text-[#F8F7F4] sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F8F7F4]/16 pb-5">
          <h3 className="type-heading text-[#F8F7F4]">
            Tailor your African journey
          </h3>

          {/* Currency Switcher */}
          <div
            className="inline-flex rounded-[4px] border border-[#F8F7F4]/25 p-0.5"
            role="group"
            aria-label="Display currency"
          >
            {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                aria-pressed={currency === code}
                className={`min-h-[40px] cursor-pointer rounded-[3px] px-3 py-1.5 text-xs font-medium tracking-[0.08em] transition-colors ${
                  currency === code
                    ? 'bg-[#F8F7F4] text-[#1A1A1A]'
                    : 'text-[#F8F7F4]/85 hover:text-[#F8F7F4]'
                }`}
              >
                {CURRENCY_CONFIG[code].symbol} {code}
              </button>
            ))}
          </div>
        </div>

        {/* Row 1: Travellers & Travel Period separated by hairlines (no inner cards) */}
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
          {/* Travellers */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="type-label flex items-center gap-2 text-[#D5BE9B]">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Travellers</span>
              </span>
              <span className="text-xs text-[#F8F7F4]/82">
                {adults} adult{adults === 1 ? '' : 's'} · {children} child
                {children === 1 ? '' : 'ren'}
              </span>
            </div>

            <div className="divide-y divide-[#F8F7F4]/12 border-y border-[#F8F7F4]/12">
              <div className="flex items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-sm font-medium text-[#F8F7F4]">Adults</p>
                  <p className="text-xs text-[#F8F7F4]/72">12 years and older</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAdults((v) => Math.max(1, v - 1))}
                    disabled={adults <= 1}
                    aria-label="Decrease safari adults count"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/30 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono-num w-7 text-center text-sm font-medium">
                    {adults}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAdults((v) => Math.min(12, v + 1))}
                    disabled={adults >= 12}
                    aria-label="Increase safari adults count"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/30 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-sm font-medium text-[#F8F7F4]">Children</p>
                  <p className="text-xs text-[#F8F7F4]/72">0 – 11 years</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setChildren((v) => Math.max(0, v - 1))}
                    disabled={children <= 0}
                    aria-label="Decrease safari children count"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/30 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono-num w-7 text-center text-sm font-medium">
                    {children}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChildren((v) => Math.min(8, v + 1))}
                    disabled={children >= 8}
                    aria-label="Increase safari children count"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#F8F7F4]/30 text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Travel Period & Destination */}
          <div className="space-y-4">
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
                className="min-h-[46px] w-full rounded-[4px] border border-[#F8F7F4]/28 bg-[#183D35] px-3.5 py-2.5 text-base text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] sm:text-sm"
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
                className="min-h-[46px] w-full rounded-[4px] border border-[#F8F7F4]/28 bg-[#183D35] px-3.5 py-2.5 text-base text-[#F8F7F4] transition-colors hover:border-[#D5BE9B] sm:text-sm"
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
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F8F7F4]/16 pt-4">
            <p className="text-xs text-[#F8F7F4]/80">
              Specify Silver / Gold / Platinum camps, interests, or a blueprint.
            </p>
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="editorial-link min-h-[44px] cursor-pointer py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4]"
            >
              Add Lodge Tier &amp; Trip Preferences
            </button>
          </div>
        ) : (
          <div className="space-y-6 border-t border-[#F8F7F4]/16 pt-6">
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
                className="min-h-[46px] w-full rounded-[4px] border border-[#F8F7F4]/28 bg-[#183D35] px-3.5 py-2.5 text-base text-[#F8F7F4] sm:text-sm"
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
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {ACCOMMODATION_TIERS.map((tier) => {
                  const selected = accommodationTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setAccommodationTier(tier.id)}
                      aria-pressed={selected}
                      className={`min-h-[56px] cursor-pointer rounded-[4px] border px-3 py-3 text-left transition-colors ${
                        selected
                          ? 'border-[#F8F7F4] bg-[#F8F7F4] text-[#1A1A1A]'
                          : 'border-[#F8F7F4]/25 bg-transparent text-[#F8F7F4] hover:border-[#D5BE9B]'
                      }`}
                    >
                      <p className="font-serif text-base font-medium sm:text-lg">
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
                      className={`min-h-[40px] cursor-pointer rounded-[4px] border px-3.5 py-2 text-xs transition-colors ${
                        selected
                          ? 'border-[#D5BE9B] bg-[#D5BE9B] font-medium text-[#1A1A1A]'
                          : 'border-[#F8F7F4]/25 bg-transparent text-[#F8F7F4]/86 hover:border-[#D5BE9B]'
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
                placeholder="E.g. Arriving in Nairobi on July 12, honeymoon trip, would love Diani Beach at the end..."
                className="w-full rounded-[4px] border border-[#F8F7F4]/28 bg-[#183D35] px-3.5 py-2.5 text-base text-[#F8F7F4] placeholder:text-[#F8F7F4]/72 sm:text-sm"
              />
            </div>
          </div>
        )}

        {/* 4 Promises */}
        <div className="grid grid-cols-2 gap-3 border-t border-[#F8F7F4]/16 pt-5">
          {SAFARI_PROMISES.map((promise) => (
            <div key={promise.title} className="flex items-start gap-2 text-xs">
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D5BE9B]"
                aria-hidden="true"
              />
              <span className="text-[#F8F7F4]/88">{promise.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Sibling Warm Ivory Proposal Sheet (NOT nested inside another card) */}
      <div className="flex flex-col justify-between rounded-[4px] border border-[#E8E2D8] bg-[#F8F7F4] p-5 text-[#1A1A1A] sm:p-8 lg:col-span-5">
        <div className="space-y-5">
          <div className="space-y-1.5 border-b border-[#E8E2D8] pb-5">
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
            <div className="space-y-2.5 border-b border-[#E8E2D8] pb-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#595651]">
                  Per Person ({seasonMeta.label})
                </span>
                <span
                  data-testid="customizer-per-person-price"
                  className="font-mono-num text-2xl font-medium text-[#183D35]"
                >
                  {formatSafariCurrency(indicativePerPersonUsd, currency)}{' '}
                  <span className="font-sans text-xs font-normal text-[#595651]">
                    p.p.
                  </span>
                </span>
              </div>
              <p className="max-w-[50ch] text-xs font-medium text-[#183D35]">
                {totalTravellers > 2 && savingsPerPersonUsd > 0
                  ? `Group sharing saves ${formatSafariCurrency(savingsPerPersonUsd, currency)} per person vs. 2 travellers.`
                  : totalTravellers === 1
                    ? 'Solo private 4×4 rate — adding a 2nd traveller lowers the per-person cost.'
                    : 'Sharing 1 private 4×4 — add travellers to lower the per-person rate.'}
              </p>
              <p className="max-w-[50ch] text-xs leading-relaxed text-[#595651]">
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

          <div className="space-y-2 text-xs text-[#595651]">
            <p className="font-medium tracking-[0.08em] uppercase text-[#7A5F3A]">
              Included in your WhatsApp brief
            </p>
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

        <div className="mt-6 space-y-3 sm:mt-8">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#183D35] px-6 py-3.5 text-center text-[0.76rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4] transition-colors duration-300 hover:bg-[#112B25]"
          >
            <span>Start Customizing on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <p className="text-center text-xs text-[#595651]">
            Completely free, no strings attached ·{' '}
            <span className="font-mono-num text-[#1A1A1A]">
              {SITE_CONFIG.contact.phoneDisplay}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
