import { formatKSh } from '@/config/site';
import {
  PRICING_TIERS,
  type PricingTier,
  type TourExperience,
} from '@/data/tours';

export const MAX_GUESTS_PER_TIER = 20;
export const CUSTOM_TIME_VALUE = 'custom';

export type GuestCounts = Record<string, number>;

export interface BookingEstimate {
  totalKSh: number;
  totalGuests: number;
  payingAdultGuests: number;
  summaryLines: string[];
}

export interface BookingMessageInput {
  tour: TourExperience;
  estimate: BookingEstimate;
  preferredDate: string;
  preferredTime: string;
  customTime: string;
}

export function getPricingTiersForTour(tour: TourExperience): PricingTier[] {
  const enabledIds = new Set(tour.pricingTierIds);
  return PRICING_TIERS.filter((tier) => enabledIds.has(tier.id));
}

export function createInitialGuestCounts(): GuestCounts {
  return Object.fromEntries(
    PRICING_TIERS.map((tier) => [tier.id, tier.id === 'intl-visitor' ? 2 : 0])
  );
}

function normalizedQuantity(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

function formatTierAmount(tier: PricingTier, amount: number): string {
  if (amount === 0 && tier.priceNote) return tier.priceNote;
  return formatKSh(amount);
}

export function calculateEstimate(
  counts: GuestCounts,
  tiers: PricingTier[] = PRICING_TIERS
): BookingEstimate {
  let totalKSh = 0;
  let totalGuests = 0;
  let payingAdultGuests = 0;
  const summaryLines: string[] = [];

  for (const tier of tiers) {
    const quantity = normalizedQuantity(counts[tier.id]);
    if (quantity === 0) continue;

    const subtotal = quantity * tier.priceKSh;
    totalGuests += quantity;
    totalKSh += subtotal;

    if (tier.category === 'adult' && tier.priceKSh > 0) {
      payingAdultGuests += quantity;
    }

    summaryLines.push(
      `${quantity} × ${tier.label} (${formatTierAmount(tier, subtotal)})`
    );
  }

  return { totalKSh, totalGuests, payingAdultGuests, summaryLines };
}

export function getLocalDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidDateInput(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isValidTimeInput(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function validateBooking({
  counts,
  tiers,
  estimate,
  preferredDate,
  preferredTime,
  customTime,
  today,
}: {
  counts: GuestCounts;
  tiers: PricingTier[];
  estimate: BookingEstimate;
  preferredDate: string;
  preferredTime: string;
  customTime: string;
  today: string;
}): string[] {
  const errors: string[] = [];

  if (
    tiers.some((tier) => {
      const quantity = counts[tier.id] ?? 0;
      return (
        !Number.isInteger(quantity) ||
        quantity < 0 ||
        quantity > MAX_GUESTS_PER_TIER
      );
    })
  ) {
    errors.push(
      `Guest counts must be whole numbers between 0 and ${MAX_GUESTS_PER_TIER}.`
    );
  }

  if (estimate.totalGuests === 0) {
    errors.push('Select at least one guest.');
  }

  const underSixCount = normalizedQuantity(counts['child-under-6']);
  const underSixTierIsAvailable = tiers.some(
    (tier) => tier.id === 'child-under-6'
  );
  if (
    underSixTierIsAvailable &&
    underSixCount > 0 &&
    estimate.payingAdultGuests === 0
  ) {
    errors.push('Children under 6 must be accompanied by a paying adult.');
  }

  if (preferredDate) {
    if (!isValidDateInput(preferredDate)) {
      errors.push('Enter a valid preferred date.');
    } else if (today && preferredDate < today) {
      errors.push('Choose today or a future date.');
    }
  }

  if (preferredTime === CUSTOM_TIME_VALUE) {
    if (!customTime) {
      errors.push('Enter your preferred custom start time.');
    } else if (!isValidTimeInput(customTime)) {
      errors.push('Enter a valid custom start time.');
    }
  }

  return [...new Set(errors)];
}

export function getPreferredTimeLabel(
  preferredTime: string,
  customTime: string
): string {
  if (preferredTime !== CUSTOM_TIME_VALUE) return preferredTime;
  return customTime ? `Custom time (${customTime})` : 'Custom time (not provided)';
}

export function buildBookingMessage({
  tour,
  estimate,
  preferredDate,
  preferredTime,
  customTime,
}: BookingMessageInput): string {
  return [
    "Hello Urban 2 World! I'd love to plan a Nairobi experience:",
    `• Experience: ${tour.name}`,
    `• Guests: ${estimate.summaryLines.join(', ')}`,
    `• Preferred Date: ${preferredDate || 'Flexible date'} (${getPreferredTimeLabel(preferredTime, customTime)})`,
    `• Estimated Guide Total: ${formatKSh(estimate.totalKSh)}`,
    'Please share availability and meeting pin.',
  ].join('\n');
}
