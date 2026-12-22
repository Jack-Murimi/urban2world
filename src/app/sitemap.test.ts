import { describe, expect, it } from 'vitest';
import { SITE_CONFIG } from '@/config/site';
import { SAFARI_PACKAGES } from '@/data/safaris';
import sitemap from './sitemap';

describe('sitemap', () => {
  it('contains every public safari route exactly once without invented metadata', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(entries).toHaveLength(SAFARI_PACKAGES.length + 4);
    expect(new Set(urls).size).toBe(urls.length);

    for (const entry of entries) {
      expect(() => new URL(entry.url)).not.toThrow();
      expect(entry.url.startsWith(SITE_CONFIG.url)).toBe(true);
      expect(entry).not.toHaveProperty('lastModified');
      expect(entry).not.toHaveProperty('changeFrequency');
      expect(entry).not.toHaveProperty('priority');
    }
  });
});
