import { describe, expect, it } from 'vitest';
import {
  buildWhatsAppUrl,
  formatKSh,
  normalizeSiteUrl,
  resolveIsIndexable,
  resolveSiteUrl,
} from './site';

describe('site configuration', () => {
  it('normalizes a valid origin and removes its trailing slash', () => {
    expect(normalizeSiteUrl(' https://example.com/ ')).toBe(
      'https://example.com'
    );
    expect(normalizeSiteUrl('http://localhost:3000')).toBe(
      'http://localhost:3000'
    );
  });

  it.each([
    'not a url',
    'ftp://example.com',
    'https://example.com/base',
    'https://example.com/?preview=true',
    'https://example.com/#fragment',
  ])('rejects an unsafe or ambiguous site URL: %s', (value) => {
    expect(() => normalizeSiteUrl(value)).toThrow(
      'NEXT_PUBLIC_SITE_URL'
    );
  });

  it('resolves site URL from explicit config or Vercel environment', () => {
    expect(
      resolveSiteUrl({
        NODE_ENV: 'production',
        NEXT_PUBLIC_SITE_URL: 'https://urban2world.com/',
        VERCEL_ENV: 'preview',
        VERCEL_URL: 'urban2world-preview.vercel.app',
      })
    ).toBe('https://urban2world.com');

    expect(
      resolveSiteUrl({
        NODE_ENV: 'production',
        VERCEL_ENV: 'production',
        VERCEL_PROJECT_PRODUCTION_URL: 'urban2world.vercel.app',
        VERCEL_URL: 'urban2world-deployment.vercel.app',
      })
    ).toBe('https://urban2world.vercel.app');

    expect(
      resolveSiteUrl({
        NODE_ENV: 'production',
        VERCEL_ENV: 'preview',
        VERCEL_URL: 'urban2world-preview.vercel.app',
      })
    ).toBe('https://urban2world-preview.vercel.app');

    expect(() => resolveSiteUrl({ NODE_ENV: 'production' })).toThrow(
      'NEXT_PUBLIC_SITE_URL'
    );

    expect(resolveSiteUrl({ NODE_ENV: 'development' })).toBe(
      'http://localhost:3000'
    );
  });

  it('marks only the canonical domain or Vercel production deployments as indexable', () => {
    expect(
      resolveIsIndexable('https://urban2world.com', { NODE_ENV: 'production' })
    ).toBe(true);
    expect(
      resolveIsIndexable('https://urban2world.vercel.app', {
        NODE_ENV: 'production',
        VERCEL_ENV: 'production',
      })
    ).toBe(true);
    expect(
      resolveIsIndexable('https://urban2world-preview.vercel.app', {
        NODE_ENV: 'production',
        VERCEL_ENV: 'preview',
      })
    ).toBe(false);
    expect(
      resolveIsIndexable('http://127.0.0.1:3000', { NODE_ENV: 'production' })
    ).toBe(false);
  });

  it('formats zero as KSh 0 rather than Free', () => {
    expect(formatKSh(0)).toBe('KSh 0');
    expect(formatKSh(1500)).toBe('KSh 1,500');
  });

  it('encodes the complete WhatsApp message', () => {
    const message = 'Hello\n• Two guests\nKSh 5,000';
    const url = buildWhatsAppUrl(message);
    const encodedMessage = url.split('?text=')[1];

    expect(url).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent(encodedMessage)).toBe(message);
  });
});
