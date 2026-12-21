import type { Metadata, Viewport } from 'next';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource-variable/manrope';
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
  themeColor: '#183D35',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'Urban 2 World — Curated Nairobi Walking & Cultural Journeys',
    template: '%s | Urban 2 World',
  },
  description:
    'Local-led walking journeys across Nairobi—from KICC rooftop panoramas and Uhuru Park to heritage architecture, art galleries, and guided matatu culture.',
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
      'Discover Nairobi on foot with a local storyteller—from KICC rooftop panoramas and Uhuru Park to Kenyan art and vibrant matatu culture.',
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
      <body className="min-h-screen bg-[#F8F7F4] text-[#1A1A1A] antialiased selection:bg-[#B89B72]/30 selection:text-[#1A1A1A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[#183D35] focus:px-4 py-2.5 focus:text-sm focus:font-medium focus:text-[#F8F7F4]"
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
