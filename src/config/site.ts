export const SITE_CONFIG = {
  brandName: 'Urban 2 World',
  shortName: 'Urban 2 World',
  tagline: 'Experience Nairobi Like a Local',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://urban2world.com',
  locale: 'en_US',
  city: 'Nairobi',
  country: 'Kenya',
  coordinates: {
    lat: -1.2864,
    lng: 36.8172,
  },
  contact: {
    phoneDisplay: '+254 184 603 330',
    phoneHref: 'tel:+254184603330',
    // Note: The legacy Google Site displayed 254184603330 in text while its CTA linked to 254184603331.
    // Centralized here so updating the primary WhatsApp destination requires only a single-line change.
    whatsappNumber: '254184603330',
    email: 'Urban2World@gmail.com',
    emailHref: 'mailto:Urban2World@gmail.com',
    instagramHandle: '@urban2world',
    instagramUrl: 'https://instagram.com/urban2world',
    tiktokHandle: '@urban2world',
    tiktokUrl: 'https://tiktok.com/@urban2world',
  },
  defaultOgImage: '/images/og-urban2world.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}

export function formatKSh(amount: number): string {
  if (amount === 0) return 'Free';
  return `KSh ${new Intl.NumberFormat('en-KE').format(amount)}`;
}
