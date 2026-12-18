import React from 'react';
import { SITE_CONFIG } from '@/config/site';
import { FAQS, PRICING_TIERS, type TourExperience } from '@/data/tours';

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
          'Local-led guided walking tours, heritage storytelling, museum walks, and matatu culture experiences in Nairobi, Kenya.',
        telephone: SITE_CONFIG.contact.phoneDisplay,
        email: SITE_CONFIG.contact.email,
        image: `${SITE_CONFIG.url}${SITE_CONFIG.defaultOgImage}`,
        priceRange: 'KSh 500 - KSh 2,500',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nairobi',
          addressRegion: 'Nairobi County',
          addressCountry: 'KE',
        },
        areaServed: {
          '@type': 'City',
          name: 'Nairobi',
        },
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

export function getBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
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
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getTourSchema(tour: TourExperience) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.name,
    description: tour.seoDescription,
    image: `${SITE_CONFIG.url}${tour.heroImage}`,
    url: `${SITE_CONFIG.url}/tours/${tour.slug}`,
    touristType: tour.idealFor,
    provider: {
      '@type': 'TravelAgency',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.url,
    },
    offers: PRICING_TIERS.filter(
      (tier) => tour.pricingTierIds.includes(tier.id) && tier.priceKSh > 0
    ).map((tier) => ({
      '@type': 'Offer',
      name: tier.label,
      price: tier.priceKSh,
      priceCurrency: 'KES',
      url: `${SITE_CONFIG.url}/tours/${tour.slug}`,
    })),
  };
}
