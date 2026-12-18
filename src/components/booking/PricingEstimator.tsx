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
        Math.min(
          MAX_GUESTS_PER_TIER,
          (previous[id] || 0) + delta
        )
      ),
    }));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div>
          <label
            htmlFor={tourSelectId}
            className="mb-2 block text-sm font-semibold text-stone-800"
          >
            1. Choose Your Nairobi Experience
          </label>
          <select
            id={tourSelectId}
            name="experience"
            value={selectedTour.slug}
            onChange={(event) => setSelectedSlug(event.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base font-medium text-stone-900 shadow-xs transition-colors hover:border-amber-600 focus-visible:border-amber-600"
          >
            {TOUR_EXPERIENCES.map((tour) => (
              <option key={tour.slug} value={tour.slug}>
                {tour.name} ({tour.duration})
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-stone-800">
            2. Select Your Group (Transparent Per-Person Rates)
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {pricingTiers.map((tier) => {
              const quantity = counts[tier.id] || 0;
              return (
                <div
                  key={tier.id}
                  className={`flex items-center justify-between rounded-xl border p-3.5 transition-colors ${
                    quantity > 0
                      ? 'border-amber-600/60 bg-amber-50/70'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-sm font-semibold text-stone-900">
                      {tier.label}
                    </p>
                    <p className="text-xs text-stone-600">{tier.subtitle}</p>
                    <p className="font-mono-num mt-0.5 text-sm font-semibold text-amber-800">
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
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span
                      className="font-mono-num w-6 text-center text-sm font-bold text-stone-900"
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
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-stone-600">
            Up to {MAX_GUESTS_PER_TIER} guests per tier. For a larger group, mention
            your total when you contact us.
          </p>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={dateId}
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-stone-800"
            >
              <Calendar className="h-4 w-4 text-amber-700" aria-hidden="true" />
              Preferred Date (Optional)
            </label>
            <input
              id={dateId}
              name="preferredDate"
              type="date"
              min={today || undefined}
              value={preferredDate}
              onChange={(event) => setPreferredDate(event.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900"
            />
          </div>
          <div>
            <label
              htmlFor={timeId}
              className="mb-1.5 block text-sm font-semibold text-stone-800"
            >
              Preferred Start Window
            </label>
            <select
              id={timeId}
              name="preferredTime"
              value={preferredTime}
              onChange={(event) => setPreferredTime(event.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900"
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
                className="mb-1.5 block text-sm font-semibold text-stone-800"
              >
                Custom Start Time
              </label>
              <input
                id={customTimeId}
                name="customTime"
                type="time"
                value={customTime}
                onChange={(event) => setCustomTime(event.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 sm:max-w-xs"
                required
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl bg-[#161412] p-6 text-stone-100 shadow-xl lg:col-span-5">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-amber-400">
              Your Instant Estimate
            </p>
            <h3 className="mt-1 text-2xl font-semibold text-white">
              {selectedTour.name}
            </h3>
            <p className="mt-1 text-sm text-stone-300">
              {selectedTour.duration} · {selectedTour.pace}
            </p>
          </div>

          <div className="rounded-xl border border-stone-700/70 bg-stone-900/80 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm text-stone-300">
                Guided Experience ({estimate.totalGuests}{' '}
                {estimate.totalGuests === 1 ? 'guest' : 'guests'})
              </span>
              <span
                className="font-mono-num text-3xl font-bold text-amber-400"
                aria-live="polite"
              >
                {formatKSh(estimate.totalKSh)}
              </span>
            </div>
            {estimate.summaryLines.length > 0 && (
              <ul className="mt-3 space-y-1 border-t border-stone-800 pt-2.5 text-xs text-stone-300">
                {estimate.summaryLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </div>

          {!compact && (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
                Included With Your Guide
              </p>
              <ul className="space-y-1.5 text-sm text-stone-200">
                {selectedTour.included.map((inclusion) => (
                  <li key={inclusion} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{inclusion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/20 bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-100/90">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
              aria-hidden="true"
            />
            <p>{selectedTour.pleaseNote}</p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {errors.length > 0 && (
            <div
              id={errorsId}
              role="alert"
              className="rounded-xl border border-red-300/30 bg-red-950/40 p-3 text-sm text-red-100"
            >
              <p className="font-semibold">Please complete your request:</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed">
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
              className="flex w-full items-center justify-center rounded-xl bg-amber-500 px-5 py-3.5 text-center text-base font-bold text-stone-950 shadow-md transition-colors hover:bg-amber-400"
            >
              Confirm on WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-describedby={errorsId}
              className="flex w-full cursor-not-allowed items-center justify-center rounded-xl bg-amber-500/50 px-5 py-3.5 text-center text-base font-bold text-stone-950/70"
            >
              Complete Details to Continue
            </button>
          )}
          <p className="text-center text-xs leading-relaxed text-stone-400">
            Prefer email or a quick call?{' '}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="text-amber-300 underline underline-offset-2 hover:text-amber-200"
            >
              {SITE_CONFIG.contact.email}
            </a>{' '}
            ·{' '}
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="text-amber-300 underline underline-offset-2 hover:text-amber-200"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
