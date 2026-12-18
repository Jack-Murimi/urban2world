import { describe, expect, it } from 'vitest';
import { SITE_CONFIG } from '@/config/site';
import { getSocialMetadata } from './socialMetadata';

describe('social metadata', () => {
  it('keeps Open Graph and Twitter content aligned', () => {
    const metadata = getSocialMetadata({
      title: 'A specific tour',
      description: 'A specific tour description',
      path: '/tours/a-specific-tour',
      image: {
        url: '/images/tour.jpg',
        width: 1200,
        height: 630,
        alt: 'A descriptive tour image alt',
      },
    });

    expect(metadata.openGraph).toMatchObject({
      title: 'A specific tour',
      description: 'A specific tour description',
      url: '/tours/a-specific-tour',
      images: [
        {
          url: '/images/tour.jpg',
          width: 1200,
          height: 630,
          alt: 'A descriptive tour image alt',
        },
      ],
    });
    expect(metadata.twitter).toEqual({
      card: 'summary_large_image',
      title: metadata.openGraph?.title,
      description: metadata.openGraph?.description,
      images: metadata.openGraph?.images,
    });
  });

  it('uses the default social image when a page has no custom image', () => {
    const metadata = getSocialMetadata({
      title: 'About',
      description: 'About this business',
      path: '/about',
    });

    expect(metadata.openGraph?.images).toEqual([
      {
        url: SITE_CONFIG.defaultOgImage,
        width: SITE_CONFIG.defaultOgImageWidth,
        height: SITE_CONFIG.defaultOgImageHeight,
        alt: SITE_CONFIG.defaultOgImageAlt,
      },
    ]);
    expect(metadata.twitter?.images).toEqual(metadata.openGraph?.images);
  });
});
