import { describe, expect, it } from 'vitest';
import {
  buildWhatsAppUrl,
  formatKSh,
  normalizeSiteUrl,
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
