'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Check, Minus, Plus, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, formatKSh, SITE_CONFIG } from '@/config/site';
import { PRICING_TIERS, TOUR_DISCLAIMER, TOUR_EXPERIENCES, TOUR_INCLUSIONS } from '@/data/tours';

interface PricingEstimatorProps {
  initialSlug?: string;
  compact?: boolean;
}

export function PricingEstimator({
  initialSlug = TOUR_EXPERIENCES[0].slug,
  compact = false,
}: PricingEstimatorProps) {
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (9:00 AM)');
  const [counts, setCounts] = useState<Record<string, number>>({
    'kenyan-citizen': 0,
    'intl-student': 0,
    'intl-visitor': 2,
    senior: 0,
    'child-6-12': 0,
    'child-under-6': 0,
  });

  useEffect(() => {
    setSelectedSlug(initialSlug);
  }, [initialSlug]);

  const updateCount = (id: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(20, (prev[id] || 0) + delta)),
    }));
  };

  const { totalKSh, totalGuests, summaryLines } = useMemo(() => {
    let total = 0;
    let guests = 0;
    const lines: string[] = [];
    for (const tier of PRICING_TIERS) {
      const qty = counts[tier.id] || 0;
      if (qty > 0) {
        guests += qty;
        const subtotal = qty * tier.priceKSh;
        total += subtotal;
        lines.push(`${qty} × ${tier.label} (${formatKSh(subtotal)})`);
      }
    }
    return { totalKSh: total, totalGuests: guests, summaryLines: lines };
  }, [counts]);

  const selectedTour =
    TOUR_EXPERIENCES.find((t) => t.slug === selectedSlug) || TOUR_EXPERIENCES[0];

  const whatsappUrl = useMemo(() => {
    const dateLine = preferredDate ? preferredDate : 'Flexible date';
    const guestSummary =
      summaryLines.length > 0 ? summaryLines.join(', ') : '1 guest (details TBD)';
    const msg = [
      `Hello Urban 2 World! I'd love to plan a Nairobi experience:`,
      `• Experience: ${selectedTour.name}`,
      `• Guests: ${guestSummary}`,
      `• Preferred Date: ${dateLine} (${preferredTime})`,
      `• Estimated Guide Total: ${formatKSh(totalKSh)}`,
      `Please share availability and meeting pin.`,
    ].join('\n');
    return buildWhatsAppUrl(msg);
  }, [preferredDate, preferredTime, selectedTour.name, summaryLines, totalKSh]);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Experience + Guest Selector */}
      <div className="space-y-6 lg:col-span-7">
        <div>
          <label
            htmlFor="estimator-tour-select"
            className="mb-2 block text-sm font-semibold text-stone-800"
          >
            1. Choose Your Nairobi Experience
          </label>
          <select
            id="estimator-tour-select"
            name="experience"
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base font-medium text-stone-900 shadow-xs transition-colors hover:border-amber-600 focus-visible:border-amber-600"
          >
            {TOUR_EXPERIENCES.map((tour) => (
              <option key={tour.slug} value={tour.slug}>
                {tour.name} ({tour.duration})
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-stone-800">
            2. Select Your Group (Transparent Per-Person Rates)
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {PRICING_TIERS.map((tier) => {
              const qty = counts[tier.id] || 0;
              return (
                <div
                  key={tier.id}
                  className={`flex items-center justify-between rounded-xl border p-3.5 transition-colors ${
                    qty > 0
                      ? 'border-amber-600/60 bg-amber-50/70'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-sm font-semibold text-stone-900">
                      {tier.label}
                    </p>
                    <p className="text-xs text-stone-600">{tier.subtitle}</p>
                    <p className="font-mono-num mt-0.5 text-sm font-semibold text-amber-800">
                      {formatKSh(tier.priceKSh)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateCount(tier.id, -1)}
                      disabled={qty === 0}
                      aria-label={`Decrease ${tier.label} count`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span
                      className="font-mono-num w-6 text-center text-sm font-bold text-stone-900"
                      aria-live="polite"
                    >
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCount(tier.id, 1)}
                      aria-label={`Increase ${tier.label} count`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-100"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="estimator-date"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-stone-800"
            >
              <Calendar className="h-4 w-4 text-amber-700" aria-hidden="true" />
              Preferred Date (Optional)
            </label>
            <input
              id="estimator-date"
              name="preferredDate"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900"
            />
          </div>
          <div>
            <label
              htmlFor="estimator-time"
              className="mb-1.5 block text-sm font-semibold text-stone-800"
            >
              Preferred Start Window
            </label>
            <select
              id="estimator-time"
              name="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900"
            >
              <option value="Morning (9:00 AM)">Morning Walk (9:00 AM)</option>
              <option value="Midday (11:30 AM)">Midday Walk (11:30 AM)</option>
              <option value="Afternoon (2:30 PM)">Golden-Hour Afternoon (2:30 PM)</option>
              <option value="Custom Time">Flexible / Custom Time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Right: Summary & Conversion Card */}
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
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-stone-300">
                Guided Experience ({totalGuests} {totalGuests === 1 ? 'guest' : 'guests'})
              </span>
              <span
                className="font-mono-num text-3xl font-bold text-amber-400"
                aria-live="polite"
              >
                {formatKSh(totalKSh)}
              </span>
            </div>
            {summaryLines.length > 0 && (
              <ul className="mt-3 space-y-1 border-t border-stone-800 pt-2.5 text-xs text-stone-300">
                {summaryLines.map((line) => (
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
                {TOUR_INCLUSIONS.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{inc}</span>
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
            <p>{TOUR_DISCLAIMER}</p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-xl bg-amber-500 px-5 py-3.5 text-center text-base font-bold text-stone-950 shadow-md transition-colors hover:bg-amber-400"
          >
            Confirm on WhatsApp
          </a>
          <p className="text-center text-xs text-stone-400">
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
