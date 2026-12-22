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
    default: 'Urban 2 World — Tailor-Made African Safaris & Beach Holidays',
    template: '%s | Urban 2 World',
  },
  description:
    'Private, tailor-made African safaris and Indian Ocean beach holidays across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa.',
  keywords: [
    'African safari',
    'Urban 2 World',
    'Kenya safari packages',
    'Masai Mara safari',
    'Uganda gorilla trekking',
    'Tanzania Serengeti safari',
    'Botswana Okavango Delta safari',
    'Namibia Sossusvlei safari',
    'South Africa Kruger Cape Town',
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
    title: 'Urban 2 World — Tailor-Made African Safaris & Beach Holidays',
    description:
      'Private safaris across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa with transparent seasonal rates and handpicked lodges.',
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
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[#183D35] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#F8F7F4]"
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
