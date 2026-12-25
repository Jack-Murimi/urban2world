import {
  ACCOMMODATION_TIERS,
  CURRENCY_CONFIG,
  SAFARI_DESTINATIONS,
  SAFARI_PACKAGES,
  SAFARI_SEASONS,
  TRAVEL_MONTHS,
  type AccommodationTierId,
  type CurrencyCode,
  type SafariCountryId,
  type SafariPackage,
  type SafariSeasonId,
} from '@/data/safaris';

export function getSeasonForMonth(month: string): SafariSeasonId {
  const match = TRAVEL_MONTHS.find((item) => item.value === month);
  return match?.season ?? 'mid';
}

export function getSeasonMeta(season: SafariSeasonId) {
  return (
    SAFARI_SEASONS.find((item) => item.id === season) ?? SAFARI_SEASONS[1]
  );
}

export function formatSafariCurrency(
  amountUsd: number,
  currency: CurrencyCode = 'USD'
): string {
  const config = CURRENCY_CONFIG[currency];
  const converted = Math.round(amountUsd * config.rateFromUsd);
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(converted);
  return `${config.symbol}${formatted} ${config.code}`;
}

export function estimateSafariPerPersonUsd({
  safari,
  totalTravellers,
  season,
  tier,
}: {
  safari: SafariPackage;
  totalTravellers: number;
  season: SafariSeasonId;
  tier: AccommodationTierId;
}): number {
  const row =
    safari.seasonalPricing.find((entry) => entry.season === season) ??
    safari.seasonalPricing[0];

  const r2 = row.twoTravellersUsd;
  const r4 = Math.min(r2, row.fourTravellersUsd);
  const r6 = Math.min(r4, row.sixTravellersUsd);
  const count = Math.max(1, Math.floor(totalTravellers));

  let baseUsd: number;
  if (count === 1) {
    baseUsd = Math.round(r2 * 1.24);
  } else if (count === 2) {
    baseUsd = r2;
  } else if (count === 3) {
    baseUsd = Math.round((r2 + r4) / 2);
  } else if (count === 4) {
    baseUsd = r4;
  } else if (count === 5) {
    baseUsd = Math.round((r4 + r6) / 2);
  } else if (count === 6) {
    baseUsd = r6;
  } else {
    const extraGuests = Math.min(14, count - 6);
    baseUsd = Math.round(r6 * (1 - extraGuests * 0.01));
  }

  const tierMultiplier =
    tier === 'platinum' ? 1.28 : tier === 'gold' ? 1.14 : 1;

  return Math.round(baseUsd * tierMultiplier);
}

export interface SafariProposalInput {
  adults: number;
  children: number;
  travelMonth: string;
  destinationId: SafariCountryId;
  safariSlug?: string;
  accommodationTier: AccommodationTierId;
  interests: string[];
  notes: string;
  currency: CurrencyCode;
}

export function buildSafariProposalMessage(input: SafariProposalInput): string {
  const destination = SAFARI_DESTINATIONS.find(
    (item) => item.id === input.destinationId
  );
  const safari = input.safariSlug
    ? SAFARI_PACKAGES.find((item) => item.slug === input.safariSlug)
    : undefined;
  const tierInfo = ACCOMMODATION_TIERS.find(
    (item) => item.id === input.accommodationTier
  );
  const season = getSeasonForMonth(input.travelMonth);
  const seasonMeta = getSeasonMeta(season);
  const totalTravellers = Math.max(1, input.adults + input.children);

  const lines: string[] = [
    "Hello Urban 2 World! I'd love a tailor-made African Safari travel proposal:",
    `• Destination: ${destination?.name ?? input.destinationId}`,
  ];

  if (safari) {
    const perPersonUsd = estimateSafariPerPersonUsd({
      safari,
      totalTravellers,
      season,
      tier: input.accommodationTier,
    });
    lines.push(`• Sample Blueprint: ${safari.title} (${safari.days} days)`);
    lines.push(
      `• Indicative Guide Range: ~${formatSafariCurrency(perPersonUsd, input.currency)} p.p. (${tierInfo?.name ?? 'Silver'})`
    );
  }

  lines.push(
    `• Travellers: ${input.adults} adult${input.adults === 1 ? '' : 's'} (12+)${
      input.children > 0
        ? `, ${input.children} child${input.children === 1 ? '' : 'ren'} (0–11)`
        : ''
    }`
  );
  lines.push(
    `• Travel Period: ${input.travelMonth || 'Flexible'} (${seasonMeta.label})`
  );
  lines.push(
    `• Accommodation Comfort: ${tierInfo?.name ?? input.accommodationTier} (${tierInfo?.rangePerRoomUsd ?? ''})`
  );

  if (input.interests.length > 0) {
    lines.push(`• Special Interests: ${input.interests.join(', ')}`);
  }

  if (input.notes.trim()) {
    lines.push(`• Trip Notes & Wishes: ${input.notes.trim()}`);
  }

  lines.push(
    'Please share a custom day-by-day proposal, lodge options, and exact seasonal pricing.'
  );

  return lines.join('\n');
}
