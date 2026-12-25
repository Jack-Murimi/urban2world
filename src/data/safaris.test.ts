import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_CONFIG } from '@/config/site';
import {
  SAFARI_DESTINATIONS,
  SAFARI_PACKAGES,
} from './safaris';

const projectRoot = process.cwd();

function publicFileUrl(publicPath: string): string {
  return path.join(projectRoot, 'public', publicPath.replace(/^\/+/, ''));
}

function readJpegDimensions(filePath: string) {
  const data = fs.readFileSync(filePath);
  const startOfFrameMarkers = new Set([
    0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb,
    0xcd, 0xce, 0xcf,
  ]);
  let offset = 2;

  while (offset < data.length - 8) {
    if (data[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    const marker = data[offset + 1];
    offset += 2;

    if (
      marker === 0xd8 ||
      marker === 0xd9 ||
      (marker >= 0xd0 && marker <= 0xd7)
    ) {
      continue;
    }

    const segmentLength = data.readUInt16BE(offset);
    if (startOfFrameMarkers.has(marker)) {
      return {
        height: data.readUInt16BE(offset + 3),
        width: data.readUInt16BE(offset + 5),
      };
    }

    offset += segmentLength;
  }

  throw new Error(`No JPEG dimensions found in ${filePath}`);
}

describe('safari data integrity', () => {
  it('has all 6 African destinations and unique safari slugs', () => {
    expect(SAFARI_DESTINATIONS).toHaveLength(6);
    expect(SAFARI_PACKAGES.length).toBeGreaterThanOrEqual(18);
    expect(new Set(SAFARI_PACKAGES.map((pkg) => pkg.slug)).size).toBe(
      SAFARI_PACKAGES.length
    );

    const countryIds = new Set(SAFARI_DESTINATIONS.map((d) => d.id));
    for (const pkg of SAFARI_PACKAGES) {
      expect(countryIds.has(pkg.countryId)).toBe(true);
      expect(pkg.days).toBeGreaterThan(0);
      expect(pkg.priceUsdFrom).toBeGreaterThan(0);
      expect(pkg.routeStops.length).toBeGreaterThan(0);
      expect(pkg.itinerary.length).toBeGreaterThan(0);
      expect(pkg.seasonalPricing).toHaveLength(3);

      const allTablePrices = pkg.seasonalPricing.flatMap((row) => [
        row.twoTravellersUsd,
        row.fourTravellersUsd,
        row.sixTravellersUsd,
      ]);
      expect(Math.min(...allTablePrices)).toBe(pkg.priceUsdFrom);

      for (const row of pkg.seasonalPricing) {
        expect(row.twoTravellersUsd).toBeGreaterThan(row.fourTravellersUsd);
        expect(row.fourTravellersUsd).toBeGreaterThan(row.sixTravellersUsd);
      }
    }

    for (const dest of SAFARI_DESTINATIONS) {
      const countryMin = Math.min(
        ...SAFARI_PACKAGES.filter((pkg) => pkg.countryId === dest.id).map(
          (pkg) => pkg.priceUsdFrom
        )
      );
      expect(dest.startingPriceUsd).toBe(countryMin);
    }
  });

  it('references existing local safari photography with exact dimensions', () => {
    for (const dest of SAFARI_DESTINATIONS) {
      expect(fs.existsSync(publicFileUrl(dest.image))).toBe(true);
      expect(dest.imageAlt.trim().length).toBeGreaterThan(10);
    }

    for (const pkg of SAFARI_PACKAGES) {
      expect(fs.existsSync(publicFileUrl(pkg.heroImage))).toBe(true);
      expect(pkg.heroAlt.trim().length).toBeGreaterThan(10);
      expect(readJpegDimensions(publicFileUrl(pkg.heroImage))).toEqual({
        width: pkg.heroImageWidth,
        height: pkg.heroImageHeight,
      });
    }

    expect(readJpegDimensions(publicFileUrl(SITE_CONFIG.defaultOgImage))).toEqual({
      width: SITE_CONFIG.defaultOgImageWidth,
      height: SITE_CONFIG.defaultOgImageHeight,
    });
  });
});
