import React from 'react';
import { SITE_CONFIG } from '@/config/site';
import { SAFARI_FAQS, type SafariPackage } from '@/data/safaris';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['TravelAgency', 'LocalBusiness'],
        '@id': `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.url,
        description:
          'Tailor-made private African safaris and beach holidays across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa.',
        telephone: SITE_CONFIG.contact.phoneDisplay,
        email: SITE_CONFIG.contact.email,
        image: `${SITE_CONFIG.url}${SITE_CONFIG.defaultOgImage}`,
        priceRange: '$700 - $6,906 USD',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nairobi',
          addressRegion: 'Nairobi County',
          addressCountry: 'KE',
        },
        areaServed: [
          { '@type': 'Country', name: 'Kenya' },
          { '@type': 'Country', name: 'Uganda' },
          { '@type': 'Country', name: 'Tanzania' },
          { '@type': 'Country', name: 'Botswana' },
          { '@type': 'Country', name: 'Namibia' },
          { '@type': 'Country', name: 'South Africa' },
        ],
        sameAs: [
          SITE_CONFIG.contact.instagramUrl,
          SITE_CONFIG.contact.tiktokUrl,
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.contact.phoneDisplay,
          contactType: 'reservations',
          availableLanguage: ['English', 'Swahili'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.url}/#website`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.url,
        publisher: {
          '@id': `${SITE_CONFIG.url}/#organization`,
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function getFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SAFARI_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getSafariSchema(safari: SafariPackage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: safari.title,
    description: safari.seoDescription,
    image: `${SITE_CONFIG.url}${safari.heroImage}`,
    url: `${SITE_CONFIG.url}/safaris/${safari.slug}`,
    touristType: safari.travelStyles.join(', '),
    provider: {
      '@type': 'TravelAgency',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.url,
    },
    offers: {
      '@type': 'Offer',
      name: `${safari.title} (Per Person Starting Rate)`,
      price: safari.priceUsdFrom,
      priceCurrency: 'USD',
      url: `${SITE_CONFIG.url}/safaris/${safari.slug}`,
    },
  };
}
