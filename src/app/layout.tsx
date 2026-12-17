import type { Metadata, Viewport } from 'next';
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/config/site';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { BookingProvider } from '@/components/booking/BookingContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BookingModal } from '@/components/booking/BookingModal';
import { FloatingWhatsAppBar } from '@/components/booking/FloatingWhatsAppBar';
import { getOrganizationSchema, JsonLd } from '@/components/seo/JsonLd';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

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
    'Feel Nairobi beyond the ordinary. Local-led walking tours from KICC rooftop to Uhuru Park, historic monuments, National Museum, and safe matatu culture.',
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
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title: 'Urban 2 World — Experience Nairobi Like a Local',
    description:
      'Discover Nairobi’s heartbeat with a trusted local guide. KICC sky views, Uhuru Park, freedom monuments, National Museum & safe matatu culture.',
    images: [
      {
        url: SITE_CONFIG.defaultOgImage,
        width: 1200,
        height: 675,
        alt: 'Golden-hour skyline of Nairobi featuring KICC tower and Uhuru Park',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Urban 2 World — Experience Nairobi Like a Local',
    description:
      'Walk Nairobi with calm confidence and local storytelling. From KICC rooftop to vibrant matatu culture.',
    images: [SITE_CONFIG.defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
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
