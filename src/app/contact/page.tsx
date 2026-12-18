import type { Metadata } from 'next';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { FAQS } from '@/data/tours';
import { PricingEstimator } from '@/components/booking/PricingEstimator';
import { FaqAccordion } from '@/components/tours/FaqAccordion';
import { getBreadcrumbSchema, getFaqSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Book Your Nairobi Walk & Contact Us',
  description:
    `Book your Urban 2 World Nairobi tour directly on WhatsApp (${SITE_CONFIG.contact.phoneDisplay}) or email ${SITE_CONFIG.contact.email}. Build your group estimate in KSh instantly.`,
  alternates: {
    canonical: '/contact',
  },
  ...getSocialMetadata({
    title: 'Book & Contact | Urban 2 World',
    description:
      'Connect with Urban 2 World on WhatsApp, phone, email, Instagram, or TikTok to schedule your Nairobi walking tour.',
    path: '/contact',
  }),
};

export default function ContactPage() {
  const directWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I have a question about booking a Nairobi tour.'
  );

  return (
    <>
      <JsonLd data={getFaqSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <section className="bg-[#0e0d0b] py-16 text-[#f6f1e7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-amber-400">
              Direct Connection With Your Guide
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              Book your Nairobi walk or ask us anything
            </h1>
            <p className="text-base leading-relaxed text-stone-300 sm:text-lg">
              Ready to experience Nairobi like a local? Use the instant estimator below or
              message us directly. Your place is confirmed only after the guide replies.
            </p>
          </div>

          {/* Direct Clickable Contact Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 transition-colors hover:bg-amber-500/20"
            >
              <MessageCircle className="h-6 w-6 text-amber-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-amber-300">WhatsApp</p>
              <p className="font-mono-num mt-1 text-base font-bold text-white">
                {SITE_CONFIG.contact.phoneDisplay}
              </p>
            </a>

            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="rounded-2xl border border-stone-800 bg-stone-900/70 p-5 transition-colors hover:border-amber-400/50"
            >
              <Phone className="h-6 w-6 text-emerald-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-stone-300">Call Us</p>
              <p className="font-mono-num mt-1 text-base font-bold text-white">
                {SITE_CONFIG.contact.phoneDisplay}
              </p>
            </a>

            <a
              href={SITE_CONFIG.contact.emailHref}
              className="rounded-2xl border border-stone-800 bg-stone-900/70 p-5 transition-colors hover:border-amber-400/50"
            >
              <Mail className="h-6 w-6 text-amber-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-stone-300">Email</p>
              <p className="mt-1 truncate text-base font-bold text-white">
                {SITE_CONFIG.contact.email}
              </p>
            </a>

            <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-5">
              <MapPin className="h-6 w-6 text-orange-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-stone-300">
                Socials &amp; Base
              </p>
              <div className="mt-1 flex gap-3 text-sm font-semibold text-amber-300">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-amber-200"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-amber-200"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#ebe3d3] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Build Your Tour Request
            </h2>
            <p className="mt-2 text-base text-stone-700">
              Select your experience, group mix, and preferred date—then tap Confirm on
              WhatsApp.
            </p>
          </div>
          <PricingEstimator />
        </div>
      </section>

      <section className="bg-[#f6f1e7] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center text-3xl font-bold text-stone-900">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </>
  );
}
