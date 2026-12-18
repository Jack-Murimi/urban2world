import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      ...(SITE_CONFIG.isIndexable
        ? { allow: '/' }
        : { disallow: '/' }),
    },
    ...(SITE_CONFIG.isIndexable
      ? { sitemap: `${SITE_CONFIG.url}/sitemap.xml` }
      : {}),
  };
}
