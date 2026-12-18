import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { SITE_CONFIG } from '@/config/site';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { BookingProvider } from '@/components/booking/BookingContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BookingModal } from '@/components/booking/BookingModal';
import { FloatingWhatsAppBar } from '@/components/booking/FloatingWhatsAppBar';
import { getOrganizationSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const viewport: Viewport = {
  themeColor: '#0e0d0b',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'Urban 2 World — Nairobi Walking & Culture Tours',
    template: '%s | Urban 2 World',
  },
  description:
    'Local-led walking tours from KICC rooftop to Uhuru Park, historic monuments, National Museum, and guide-led matatu culture experiences.',
  keywords: [
    'Nairobi walking tour',
    'Urban 2 World',
    'Nairobi heritage tour',
    'KICC rooftop tour',
    'Nairobi matatu culture tour',
    'local Nairobi guide',
    'things to do in Nairobi',
  ],
  robots: {
    index: SITE_CONFIG.isIndexable,
    follow: SITE_CONFIG.isIndexable,
    googleBot: {
      index: SITE_CONFIG.isIndexable,
      follow: SITE_CONFIG.isIndexable,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  ...getSocialMetadata({
    title: 'Urban 2 World — Experience Nairobi Like a Local',
    description:
      'Walk Nairobi with calm confidence and local storytelling. From KICC rooftop to vibrant matatu culture.',
    path: '/',
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased selection:bg-amber-500/30 selection:text-stone-950">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-stone-950"
        >
          Skip to main content
        </a>
        <JsonLd data={getOrganizationSchema()} />
        <SmoothScrollProvider>
          <BookingProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <BookingModal />
            <FloatingWhatsAppBar />
          </BookingProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
