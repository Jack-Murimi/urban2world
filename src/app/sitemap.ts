import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';
import { SAFARI_PACKAGES } from '@/data/safaris';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_CONFIG.url },
    { url: `${SITE_CONFIG.url}/safaris` },
    { url: `${SITE_CONFIG.url}/about` },
    { url: `${SITE_CONFIG.url}/contact` },
  ];

  const safariRoutes: MetadataRoute.Sitemap = SAFARI_PACKAGES.map((safari) => ({
    url: `${SITE_CONFIG.url}/safaris/${safari.slug}`,
  }));

  return [...staticRoutes, ...safariRoutes];
}
