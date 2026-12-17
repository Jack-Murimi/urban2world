import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';
import { TOUR_EXPERIENCES } from '@/data/tours';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-17');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/tours`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  const tourRoutes: MetadataRoute.Sitemap = TOUR_EXPERIENCES.map((tour) => ({
    url: `${SITE_CONFIG.url}/tours/${tour.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...tourRoutes];
}
