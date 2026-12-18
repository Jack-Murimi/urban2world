import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/config/site';

interface SocialMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

export function getSocialMetadata({
  title,
  description,
  path,
  image,
}: SocialMetadataInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const images = [
    image ?? {
      url: SITE_CONFIG.defaultOgImage,
      width: SITE_CONFIG.defaultOgImageWidth,
      height: SITE_CONFIG.defaultOgImageHeight,
      alt: SITE_CONFIG.defaultOgImageAlt,
    },
  ];

  return {
    openGraph: {
      type: 'website',
      locale: SITE_CONFIG.locale,
      url: path,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  };
}
