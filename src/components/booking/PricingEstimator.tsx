'use client';

import React, {
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { Calendar, Check, Minus, Plus, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, formatKSh, SITE_CONFIG } from '@/config/site';
import { TOUR_EXPERIENCES } from '@/data/tours';
import {
  buildBookingMessage,
  calculateEstimate,
  createInitialGuestCounts,
  CUSTOM_TIME_VALUE,
  getLocalDateInputValue,
  getPricingTiersForTour,
  MAX_GUESTS_PER_TIER,
  validateBooking,
  type GuestCounts,
} from '@/lib/booking';

interface PricingEstimatorProps {
  initialSlug?: string;
  compact?: boolean;
}

const TIME_OPTIONS = [
  { value: 'Morning (9:00 AM)', label: 'Morning Walk (9:00 AM)' },
  { value: 'Midday (11:30 AM)', label: 'Midday Walk (11:30 AM)' },
  {
    value: 'Afternoon (2:30 PM)',
    label: 'Golden-Hour Afternoon (2:30 PM)',
  },
  { value: CUSTOM_TIME_VALUE, label: 'Flexible / Custom Time' },
];

function validInitialSlug(slug: string): string {
  return TOUR_EXPERIENCES.some((tour) => tour.slug === slug)
    ? slug
    : TOUR_EXPERIENCES[0].slug;
}

function subscribeToToday(): () => void {
  return () => {};
}

function getTodaySnapshot(): string {
  return getLocalDateInputValue(new Date());
}

function getServerTodaySnapshot(): string {
  return '';
}

export function PricingEstimator({
  initialSlug = TOUR_EXPERIENCES[0].slug,
  compact = false,
}: PricingEstimatorProps) {
  const idPrefix = `estimator-${useId()}`;
  const tourSelectId = `${idPrefix}-tour`;
  const dateId = `${idPrefix}-date`;
  const timeId = `${idPrefix}-time`;
  const customTimeId = `${idPrefix}-custom-time`;
  const errorsId = `${idPrefix}-errors`;

  const [selectedSlug, setSelectedSlug] = useState(() =>
    validInitialSlug(initialSlug)
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_OPTIONS[0].value);
  const [customTime, setCustomTime] = useState('');
  const [counts, setCounts] = useState<GuestCounts>(createInitialGuestCounts);
  const [previousInitialSlug, setPreviousInitialSlug] = useState(initialSlug);
  const today = useSyncExternalStore(
    subscribeToToday,
    getTodaySnapshot,
    getServerTodaySnapshot
  );

  if (previousInitialSlug !== initialSlug) {
    setPreviousInitialSlug(initialSlug);
    setSelectedSlug(validInitialSlug(initialSlug));
  }

  const selectedTour =
    TOUR_EXPERIENCES.find((tour) => tour.slug === selectedSlug) ||
    TOUR_EXPERIENCES[0];
  const pricingTiers = useMemo(
    () => getPricingTiersForTour(selectedTour),
    [selectedTour]
  );
  const estimate = useMemo(
    () => calculateEstimate(counts, pricingTiers),
    [counts, pricingTiers]
  );
  const errors = useMemo(
    () =>
      validateBooking({
        counts,
        tiers: pricingTiers,
        estimate,
        preferredDate,
        preferredTime,
        customTime,
        today,
      }),
    [
      counts,
      pricingTiers,
      estimate,
      preferredDate,
      preferredTime,
      customTime,
      today,
    ]
  );
  const isValid = errors.length === 0;

  const whatsappUrl = useMemo(() => {
    if (!isValid) return '#';

    return buildWhatsAppUrl(
      buildBookingMessage({
        tour: selectedTour,
        estimate,
        preferredDate,
        preferredTime,
        customTime,
      })
    );
  }, [
    customTime,
    estimate,
    isValid,
    preferredDate,
    preferredTime,
    selectedTour,
  ]);

  const updateCount = (id: string, delta: number) => {
    setCounts((previous) => ({
      ...previous,
      [id]: Math.max(
        0,
        Math.min(MAX_GUESTS_PER_TIER, (previous[id] || 0) + delta)
      ),
    }));
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left Selection Studio */}
      <div className="space-y-8 lg:col-span-7">
        <div>
          <label
            htmlFor={tourSelectId}
            className="type-label mb-2.5 block text-[#595651]"
          >
            01 · Choose Your Nairobi Experience
          </label>
          <select
            id={tourSelectId}
            name="experience"
            value={selectedTour.slug}
            onChange={(event) => setSelectedSlug(event.target.value)}
            className="w-full rounded-[4px] border border-[#1A1A1A]/18 bg-[#F8F7F4] px-4 py-3.5 text-sm font-medium text-[#1A1A1A] transition-colors hover:border-[#183D35] focus-visible:border-[#183D35]"
          >
            {TOUR_EXPERIENCES.map((tour) => (
              <option key={tour.slug} value={tour.slug}>
                {tour.name} ({tour.duration})
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="type-label mb-3.5 text-[#595651]">
            02 · Select Your Group (Transparent Per-Person Rates)
          </legend>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {pricingTiers.map((tier) => {
              const quantity = counts[tier.id] || 0;
              return (
                <div
                  key={tier.id}
                  className={`flex items-center justify-between rounded-[4px] border px-4 py-3.5 transition-colors duration-300 ${
                    quantity > 0
                      ? 'border-[#183D35] bg-[#E8E2D8]/55'
                      : 'border-[#1A1A1A]/14 bg-[#F8F7F4]'
                  }`}
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-sm font-medium text-[#1A1A1A]">
                      {tier.label}
                    </p>
                    <p className="text-xs text-[#595651]">{tier.subtitle}</p>
                    <p className="font-mono-num mt-1 text-xs font-medium text-[#183D35]">
                      {tier.priceKSh === 0 && tier.priceNote
                        ? tier.priceNote
                        : formatKSh(tier.priceKSh)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateCount(tier.id, -1)}
                      disabled={quantity === 0}
                      aria-label={`Decrease ${tier.label} count`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#1A1A1A]/18 bg-[#F8F7F4] text-[#1A1A1A] transition-colors hover:border-[#183D35] hover:bg-[#E8E2D8]/60 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span
                      className="font-mono-num w-6 text-center text-sm font-medium text-[#1A1A1A]"
                      aria-live="polite"
                      aria-label={`${tier.label} quantity`}
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCount(tier.id, 1)}
                      disabled={quantity >= MAX_GUESTS_PER_TIER}
                      aria-label={`Increase ${tier.label} count`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#1A1A1A]/18 bg-[#F8F7F4] text-[#1A1A1A] transition-colors hover:border-[#183D35] hover:bg-[#E8E2D8]/60 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-[#595651]">
            Up to {MAX_GUESTS_PER_TIER} guests per tier. For larger private
            groups, mention your total when you write to us.
          </p>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={dateId}
              className="type-label mb-2 flex items-center gap-1.5 text-[#595651]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#7A5F3A]" aria-hidden="true" />
              <span>Preferred Date (Optional)</span>
            </label>
            <input
              id={dateId}
              name="preferredDate"
              type="date"
              min={today || undefined}
              value={preferredDate}
              onChange={(event) => setPreferredDate(event.target.value)}
              className="w-full rounded-[4px] border border-[#1A1A1A]/18 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#1A1A1A] transition-colors hover:border-[#183D35]"
            />
          </div>
          <div>
            <label
              htmlFor={timeId}
              className="type-label mb-2 block text-[#595651]"
            >
              Preferred Start Window
            </label>
            <select
              id={timeId}
              name="preferredTime"
              value={preferredTime}
              onChange={(event) => setPreferredTime(event.target.value)}
              className="w-full rounded-[4px] border border-[#1A1A1A]/18 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#1A1A1A] transition-colors hover:border-[#183D35]"
            >
              {TIME_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          {preferredTime === CUSTOM_TIME_VALUE && (
            <div className="sm:col-span-2">
              <label
                htmlFor={customTimeId}
                className="type-label mb-2 block text-[#595651]"
              >
                Custom Start Time
              </label>
              <input
                id={customTimeId}
                name="customTime"
                type="time"
                value={customTime}
                onChange={(event) => setCustomTime(event.target.value)}
                className="w-full rounded-[4px] border border-[#1A1A1A]/18 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#1A1A1A] sm:max-w-xs"
                required
              />
            </div>
          )}
        </div>
      </div>

      {/* Right Summary Ledger */}
      <div className="flex flex-col justify-between rounded-[4px] bg-[#1A1A1A] p-7 text-[#F8F7F4] sm:p-9 lg:col-span-5">
        <div className="space-y-6">
          <div className="space-y-2 border-b border-[#F8F7F4]/12 pb-6">
            <p className="type-label text-[#D5BE9B]">Instant Estimate</p>
            <h3 className="type-heading text-[#F8F7F4]">
              {selectedTour.name}
            </h3>
            <p className="text-xs text-[#F8F7F4]/72">
              {selectedTour.duration} · {selectedTour.pace}
            </p>
          </div>

          <div className="border-b border-[#F8F7F4]/12 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm text-[#F8F7F4]/80">
                Guided Experience ({estimate.totalGuests}{' '}
                {estimate.totalGuests === 1 ? 'guest' : 'guests'})
              </span>
              <span
                className="font-mono-num text-3xl font-medium text-[#D5BE9B]"
                aria-live="polite"
              >
                {formatKSh(estimate.totalKSh)}
              </span>
            </div>
            {estimate.summaryLines.length > 0 && (
              <ul className="mt-4 space-y-1.5 text-xs text-[#F8F7F4]/72">
                {estimate.summaryLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </div>

          {!compact && (
            <div className="space-y-3">
              <p className="type-label text-[#D5BE9B]">
                Included With Your Guide
              </p>
              <ul className="space-y-2 text-sm text-[#F8F7F4]/84">
                {selectedTour.included.map((inclusion) => (
                  <li key={inclusion} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-[#B89B72]"
                      aria-hidden="true"
                    />
                    <span>{inclusion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-start gap-3 rounded-[4px] border border-[#B89B72]/30 bg-[#F8F7F4]/5 p-4 text-xs leading-relaxed text-[#F8F7F4]/80">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
              aria-hidden="true"
            />
            <p>{selectedTour.pleaseNote}</p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {errors.length > 0 && (
            <div
              id={errorsId}
              role="alert"
              className="rounded-[4px] border border-red-300/35 bg-red-950/50 p-3.5 text-sm text-red-100"
            >
              <p className="font-medium">Please complete your request:</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed">
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {isValid ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-[4px] bg-[#F8F7F4] px-5 py-3.5 text-center text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors duration-300 hover:bg-[#E8E2D8]"
            >
              Confirm on WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-describedby={errorsId}
              className="flex w-full cursor-not-allowed items-center justify-center rounded-[4px] bg-[#F8F7F4]/30 px-5 py-3.5 text-center text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/70"
            >
              Complete Details to Continue
            </button>
          )}

          <p className="text-center text-xs leading-relaxed text-[#F8F7F4]/68">
            Prefer email or a quick call?{' '}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="text-[#D5BE9B] underline underline-offset-4 hover:text-[#F8F7F4]"
            >
              {SITE_CONFIG.contact.email}
            </a>{' '}
            ·{' '}
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="text-[#D5BE9B] underline underline-offset-4 hover:text-[#F8F7F4]"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
