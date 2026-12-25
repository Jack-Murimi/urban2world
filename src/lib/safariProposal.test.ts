import { describe, expect, it } from 'vitest';
import { SAFARI_PACKAGES } from '@/data/safaris';
import {
  buildSafariProposalMessage,
  estimateSafariPerPersonUsd,
  formatSafariCurrency,
  getSeasonForMonth,
} from './safariProposal';

describe('safariProposal helpers', () => {
  it('maps travel months to Low, Mid, and High seasons', () => {
    expect(getSeasonForMonth('April')).toBe('low');
    expect(getSeasonForMonth('June')).toBe('mid');
    expect(getSeasonForMonth('August')).toBe('high');
  });

  it('formats USD, EUR, and GBP cleanly', () => {
    expect(formatSafariCurrency(4345, 'USD')).toBe('$4,345 USD');
    expect(formatSafariCurrency(1000, 'EUR')).toBe('€920 EUR');
    expect(formatSafariCurrency(1000, 'GBP')).toBe('£790 GBP');
  });

  it('calculates exact seasonal rates for the 10-day Kenya package', () => {
    const completeKenya = SAFARI_PACKAGES.find(
      (item) => item.slug === '10-days-kenya-complete-safari-package'
    );
    expect(completeKenya).toBeDefined();

    expect(
      estimateSafariPerPersonUsd({
        safari: completeKenya!,
        totalTravellers: 6,
        season: 'low',
        tier: 'silver',
      })
    ).toBe(2554);

    expect(
      estimateSafariPerPersonUsd({
        safari: completeKenya!,
        totalTravellers: 2,
        season: 'high',
        tier: 'silver',
      })
    ).toBe(4470);
  });

  it('strictly reduces per-person price as travellers are added (1 -> 12) across every safari, season, and tier', () => {
    const seasons = ['low', 'mid', 'high'] as const;
    const tiers = ['silver', 'gold', 'platinum'] as const;

    for (const safari of SAFARI_PACKAGES) {
      for (const season of seasons) {
        for (const tier of tiers) {
          let previousRate = Infinity;
          for (let guests = 1; guests <= 12; guests += 1) {
            const rate = estimateSafariPerPersonUsd({
              safari,
              totalTravellers: guests,
              season,
              tier,
            });
            expect(rate).toBeLessThan(previousRate);
            previousRate = rate;
          }
        }
      }
    }
  });

  it('matches exact Africa Safari Trips seasonal benchmarks without artificial inflation', () => {
    const bySlug = (slug: string) =>
      SAFARI_PACKAGES.find((item) => item.slug === slug)!;

    expect(
      estimateSafariPerPersonUsd({
        safari: bySlug('18-days-kenya-big-five-spectacle-and-beach'),
        totalTravellers: 2,
        season: 'high',
        tier: 'silver',
      })
    ).toBe(6993);

    expect(
      estimateSafariPerPersonUsd({
        safari: bySlug('16-days-namibia-greatest-hits'),
        totalTravellers: 2,
        season: 'high',
        tier: 'silver',
      })
    ).toBe(6724);

    expect(
      estimateSafariPerPersonUsd({
        safari: bySlug('5-days-south-africa-kruger-adventures'),
        totalTravellers: 6,
        season: 'low',
        tier: 'silver',
      })
    ).toBe(1066);
  });

  it('builds a structured WhatsApp safari brief with all client details', () => {
    const message = buildSafariProposalMessage({
      adults: 2,
      children: 1,
      travelMonth: 'July',
      destinationId: 'kenya',
      safariSlug: '10-days-kenya-complete-safari-package',
      accommodationTier: 'gold',
      interests: ['Big Five Game Drives', 'Beach Extension'],
      notes: 'Honeymoon extension in Diani',
      currency: 'USD',
    });

    expect(message).toContain('Destination: Kenya');
    expect(message).toContain('10 Days Kenya: The Complete Safari Package');
    expect(message).toContain('2 adults (12+), 1 child (0–11)');
    expect(message).toContain('July (High Season)');
    expect(message).toContain('Gold Collection');
    expect(message).toContain('Honeymoon extension in Diani');
  });
});
