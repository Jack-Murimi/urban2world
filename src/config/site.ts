import { IMAGE_CONTENT } from '@/data/imageContent';

const LOCAL_SITE_URL = 'http://localhost:3000';
const PRODUCTION_CANONICAL_URL = 'https://urban2world.com';

function withHttps(value: string): string {
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function normalizeSiteUrl(value: string): string {
  let url: URL;

  try {
    url = new URL(value.trim());
  } catch {
    throw new Error('NEXT_PUBLIC_SITE_URL must be a valid absolute URL.');
  }

  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, query, or hash.'
    );
  }

  return url.origin;
}

export function resolveSiteUrl(env: NodeJS.ProcessEnv = process.env): string {
  const configuredUrl = env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configuredUrl) {
    return normalizeSiteUrl(configuredUrl);
  }

  const vercelProductionHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (env.VERCEL_ENV === 'production' && vercelProductionHost) {
    return normalizeSiteUrl(withHttps(vercelProductionHost));
  }

  const vercelHost = env.VERCEL_URL?.trim();
  if (vercelHost) {
    return normalizeSiteUrl(withHttps(vercelHost));
  }

  if (env.NODE_ENV === 'production') {
    throw new Error(
      'NEXT_PUBLIC_SITE_URL is required for production builds so canonical and structured-data URLs are correct.'
    );
  }

  return LOCAL_SITE_URL;
}

export function resolveIsIndexable(
  siteUrl: string,
  env: NodeJS.ProcessEnv = process.env
): boolean {
  return (
    siteUrl === PRODUCTION_CANONICAL_URL || env.VERCEL_ENV === 'production'
  );
}

const siteUrl = resolveSiteUrl();

export const SITE_CONFIG = {
  brandName: 'Urban 2 World',
  shortName: 'Urban 2 World',
  tagline: 'Experience Nairobi Like a Local',
  url: siteUrl,
  isIndexable: resolveIsIndexable(siteUrl),
  locale: 'en_US',
  city: 'Nairobi',
  country: 'Kenya',
  contact: {
    phoneDisplay: '+254 184 603 330',
    phoneHref: 'tel:+254184603330',
    // Verify this destination before every release. The legacy Google Site used
    // different display and CTA numbers, so a typo here can lose every booking.
    whatsappNumber: '254184603330',
    email: 'Urban2World@gmail.com',
    emailHref: 'mailto:Urban2World@gmail.com',
    instagramHandle: '@urban2world',
    instagramUrl: 'https://instagram.com/urban2world',
    tiktokHandle: '@urban2world',
    tiktokUrl: 'https://tiktok.com/@urban2world',
  },
  defaultOgImage: IMAGE_CONTENT.social.src,
  defaultOgImageWidth: 1344,
  defaultOgImageHeight: 756,
  defaultOgImageAlt: IMAGE_CONTENT.social.alt,
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}

const kshFormatter = new Intl.NumberFormat('en-KE', {
  maximumFractionDigits: 0,
});

export function formatKSh(amount: number): string {
  return `KSh ${kshFormatter.format(amount)}`;
}
