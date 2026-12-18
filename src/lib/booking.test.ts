import { describe, expect, it } from 'vitest';
import { formatKSh } from '@/config/site';
import { PRICING_TIERS, TOUR_EXPERIENCES } from '@/data/tours';
import {
  buildBookingMessage,
  calculateEstimate,
  CUSTOM_TIME_VALUE,
  getLocalDateInputValue,
  getPricingTiersForTour,
  MAX_GUESTS_PER_TIER,
  validateBooking,
  type GuestCounts,
} from './booking';

function emptyCounts(overrides: GuestCounts = {}): GuestCounts {
  return {
    ...Object.fromEntries(PRICING_TIERS.map((tier) => [tier.id, 0])),
    ...overrides,
  };
}

function validate({
  counts = emptyCounts(),
  tiers = PRICING_TIERS,
  preferredDate = '',
  preferredTime = 'Morning (9:00 AM)',
  customTime = '',
  today = '2026-12-18',
}: {
  counts?: GuestCounts;
  tiers?: typeof PRICING_TIERS;
  preferredDate?: string;
  preferredTime?: string;
  customTime?: string;
  today?: string;
} = {}) {
  const estimate = calculateEstimate(counts, tiers);
  return validateBooking({
    counts,
    tiers,
    estimate,
    preferredDate,
    preferredTime,
    customTime,
    today,
  });
}

describe('calculateEstimate', () => {
  it('calculates mixed-group totals and identifies paying adults', () => {
    const estimate = calculateEstimate(
      emptyCounts({
        'kenyan-citizen': 1,
        'intl-visitor': 2,
        'child-6-12': 1,
        'child-under-6': 2,
      })
    );

    expect(estimate).toMatchObject({
      totalKSh: 7000,
      totalGuests: 6,
      payingAdultGuests: 3,
    });
    expect(estimate.summaryLines).toContain(
      '2 × Children Under 6 (Free)'
    );
  });

  it('uses only pricing tiers enabled for the selected tour', () => {
    const tour = {
      ...TOUR_EXPERIENCES[0],
      pricingTierIds: ['kenyan-citizen'],
    };
    const tiers = getPricingTiersForTour(tour);
    const estimate = calculateEstimate(
      emptyCounts({ 'kenyan-citizen': 1, 'intl-visitor': 4 }),
      tiers
    );

    expect(tiers.map((tier) => tier.id)).toEqual(['kenyan-citizen']);
    expect(estimate.totalKSh).toBe(1500);
    expect(estimate.totalGuests).toBe(1);
  });

  it('does not format an empty estimate as a free tour', () => {
    const estimate = calculateEstimate(emptyCounts());
    expect(estimate.totalKSh).toBe(0);
    expect(formatKSh(estimate.totalKSh)).toBe('KSh 0');
  });
});

describe('validateBooking', () => {
  it('rejects an empty group', () => {
    expect(validate()).toContain('Select at least one guest.');
  });

  it('requires a paying adult when an under-6 child is included', () => {
    expect(
      validate({ counts: emptyCounts({ 'child-under-6': 1 }) })
    ).toContain('Children under 6 must be accompanied by a paying adult.');

    expect(
      validate({
        counts: emptyCounts({
          'child-under-6': 1,
          'child-6-12': 1,
        }),
      })
    ).toContain('Children under 6 must be accompanied by a paying adult.');

    expect(
      validate({
        counts: emptyCounts({
          'child-under-6': 1,
          'kenyan-citizen': 1,
        }),
      })
    ).toEqual([]);
  });

  it('rejects past and impossible dates but accepts today', () => {
    const counts = emptyCounts({ 'intl-visitor': 1 });

    expect(validate({ counts, preferredDate: '2026-12-17' })).toContain(
      'Choose today or a future date.'
    );
    expect(validate({ counts, preferredDate: '2026-02-31' })).toContain(
      'Enter a valid preferred date.'
    );
    expect(validate({ counts, preferredDate: '2026-12-18' })).toEqual([]);
  });

  it('requires a valid custom time when custom scheduling is selected', () => {
    const counts = emptyCounts({ 'intl-visitor': 1 });

    expect(
      validate({ counts, preferredTime: CUSTOM_TIME_VALUE })
    ).toContain('Enter your preferred custom start time.');
    expect(
      validate({
        counts,
        preferredTime: CUSTOM_TIME_VALUE,
        customTime: '25:90',
      })
    ).toContain('Enter a valid custom start time.');
    expect(
      validate({
        counts,
        preferredTime: CUSTOM_TIME_VALUE,
        customTime: '14:30',
      })
    ).toEqual([]);
  });

  it('rejects invalid quantities and enforces the per-tier maximum', () => {
    expect(
      validate({
        counts: emptyCounts({
          'intl-visitor': MAX_GUESTS_PER_TIER + 1,
        }),
      })
    ).toContain('Guest counts must be whole numbers between 0 and 20.');

    expect(
      validate({ counts: emptyCounts({ 'intl-visitor': 1.5 }) })
    ).toContain('Guest counts must be whole numbers between 0 and 20.');
  });
});

describe('booking messages and dates', () => {
  it('builds a complete message without inventing a guest fallback', () => {
    const counts = emptyCounts({
      'kenyan-citizen': 1,
      'child-under-6': 1,
    });
    const estimate = calculateEstimate(counts);
    const message = buildBookingMessage({
      tour: TOUR_EXPERIENCES[0],
      estimate,
      preferredDate: '2026-12-20',
      preferredTime: CUSTOM_TIME_VALUE,
      customTime: '14:30',
    });

    expect(message).toContain(`Experience: ${TOUR_EXPERIENCES[0].name}`);
    expect(message).toContain('1 × Kenyan Citizens (KSh 1,500)');
    expect(message).toContain('1 × Children Under 6 (Free)');
    expect(message).toContain('2026-12-20 (Custom time (14:30))');
    expect(message).toContain('Estimated Guide Total: KSh 1,500');
    expect(message).not.toContain('details TBD');
  });

  it('formats a date using local calendar fields', () => {
    expect(getLocalDateInputValue(new Date(2026, 0, 2, 23, 30))).toBe(
      '2026-01-02'
    );
  });
});
