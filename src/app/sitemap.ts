import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';
import { TOUR_EXPERIENCES } from '@/data/tours';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_CONFIG.url },
    { url: `${SITE_CONFIG.url}/tours` },
    { url: `${SITE_CONFIG.url}/about` },
    { url: `${SITE_CONFIG.url}/contact` },
  ];

  const tourRoutes: MetadataRoute.Sitemap = TOUR_EXPERIENCES.map((tour) => ({
    url: `${SITE_CONFIG.url}/tours/${tour.slug}`,
  }));

  return [...staticRoutes, ...tourRoutes];
}
