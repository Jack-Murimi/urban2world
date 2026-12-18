import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_CONFIG } from '@/config/site';
import {
  LANDMARK_CHAPTERS,
  PRICING_TIERS,
  TOUR_EXPERIENCES,
} from './tours';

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

describe('tour data integrity', () => {
  it('has nonempty collections with unique identifiers', () => {
    expect(TOUR_EXPERIENCES.length).toBeGreaterThan(0);
    expect(LANDMARK_CHAPTERS.length).toBeGreaterThan(0);
    expect(PRICING_TIERS.length).toBeGreaterThan(0);

    expect(new Set(TOUR_EXPERIENCES.map((tour) => tour.slug)).size).toBe(
      TOUR_EXPERIENCES.length
    );
    expect(
      new Set(LANDMARK_CHAPTERS.map((chapter) => chapter.id)).size
    ).toBe(LANDMARK_CHAPTERS.length);
    expect(new Set(PRICING_TIERS.map((tier) => tier.id)).size).toBe(
      PRICING_TIERS.length
    );
  });

  it('keeps stop, experience, and pricing references valid and consistent', () => {
    const landmarkIds = new Set(LANDMARK_CHAPTERS.map((chapter) => chapter.id));
    const tourSlugs = new Set(TOUR_EXPERIENCES.map((tour) => tour.slug));
    const pricingIds = new Set(PRICING_TIERS.map((tier) => tier.id));

    for (const chapter of LANDMARK_CHAPTERS) {
      expect(tourSlugs.has(chapter.experienceSlug)).toBe(true);
      expect(chapter.imageAlt).toMatch(/^Illustrative /);
      expect(chapter.imageCaption).toMatch(/^Illustrative /);
      expect(Number.isFinite(chapter.coordinates.lat)).toBe(true);
      expect(Number.isFinite(chapter.coordinates.lng)).toBe(true);
      expect(Math.abs(chapter.coordinates.lat)).toBeLessThanOrEqual(90);
      expect(Math.abs(chapter.coordinates.lng)).toBeLessThanOrEqual(180);
      expect(chapter.mapPosition).toHaveLength(3);
      expect(chapter.mapPosition.every(Number.isFinite)).toBe(true);
    }

    for (const tour of TOUR_EXPERIENCES) {
      expect(tour.stopIds.length).toBeGreaterThan(0);
      expect(new Set(tour.stopIds).size).toBe(tour.stopIds.length);
      expect(tour.pricingTierIds.length).toBeGreaterThan(0);
      expect(new Set(tour.pricingTierIds).size).toBe(
        tour.pricingTierIds.length
      );

      for (const stopId of tour.stopIds) {
        expect(landmarkIds.has(stopId)).toBe(true);
        const chapter = LANDMARK_CHAPTERS.find((item) => item.id === stopId);
        expect(chapter?.experienceSlug).toBe(tour.slug);
      }

      for (const pricingId of tour.pricingTierIds) {
        expect(pricingIds.has(pricingId)).toBe(true);
      }
    }
  });

  it('uses sequential stop numbers', () => {
    const stepNumbers = LANDMARK_CHAPTERS.map((chapter) => chapter.stepNumber);
    expect([...stepNumbers].sort((a, b) => a - b)).toEqual(
      LANDMARK_CHAPTERS.map((_, index) => index + 1)
    );
  });

  it('references existing local images with truthful alt text and visible disclosures', () => {
    const chaptersByImage = new Map<string, typeof LANDMARK_CHAPTERS>();

    for (const chapter of LANDMARK_CHAPTERS) {
      expect(fs.existsSync(publicFileUrl(chapter.image))).toBe(true);
      const chapters = chaptersByImage.get(chapter.image) ?? [];
      chapters.push(chapter);
      chaptersByImage.set(chapter.image, chapters);
    }

    for (const tour of TOUR_EXPERIENCES) {
      expect(fs.existsSync(publicFileUrl(tour.heroImage))).toBe(true);
      expect(tour.heroAlt).toMatch(/^Illustrative /);
      expect(tour.heroImageCaption).toMatch(/^Illustrative /);
    }

    for (const chapters of chaptersByImage.values()) {
      expect(new Set(chapters.map((chapter) => chapter.imageAlt)).size).toBe(1);
      if (chapters.length > 1) {
        expect(chapters.every((chapter) => chapter.imageCaption)).toBe(true);
      }
    }
  });

  it('declares the real dimensions of tour and default social images', () => {
    for (const tour of TOUR_EXPERIENCES) {
      expect(readJpegDimensions(publicFileUrl(tour.heroImage))).toEqual({
        width: tour.heroImageWidth,
        height: tour.heroImageHeight,
      });
    }

    expect(readJpegDimensions(publicFileUrl(SITE_CONFIG.defaultOgImage))).toEqual({
      width: SITE_CONFIG.defaultOgImageWidth,
      height: SITE_CONFIG.defaultOgImageHeight,
    });
  });
});
