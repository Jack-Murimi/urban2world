import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { FAQS } from '@/data/tours';
import { PricingEstimator } from '@/components/booking/PricingEstimator';
import { FaqAccordion } from '@/components/tours/FaqAccordion';
import { getBreadcrumbSchema, getFaqSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Book Your Nairobi Walk & Contact Us',
  description: `Book your Urban 2 World Nairobi tour directly on WhatsApp (${SITE_CONFIG.contact.phoneDisplay}) or email ${SITE_CONFIG.contact.email}. Build your group estimate in KSh instantly.`,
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

      {/* Deep Forest Green Concierge Header */}
      <section className="bg-[#183D35] pb-20 pt-36 text-[#F8F7F4] sm:pb-28 sm:pt-44">
        <div className="editorial-container">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-3 text-[#D5BE9B]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Direct Connection With Your Guide</p>
            </div>
            <h1 className="type-hero text-[#F8F7F4]">
              Plan your walk or ask anything.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#F8F7F4]/80 sm:text-lg">
              Use the instant rate studio below or write to us directly. Your
              place and meeting pin are confirmed personally once your guide
              replies.
            </p>
          </div>

          {/* Direct Contact Strip */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[4px] border border-[#B89B72]/50 bg-[#112B25] p-6 transition-colors duration-300 hover:border-[#D5BE9B]"
            >
              <div className="flex items-center justify-between">
                <MessageCircle
                  className="h-5 w-5 text-[#D5BE9B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <ArrowUpRight
                  className="h-4 w-4 text-[#D5BE9B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-8">
                <p className="type-label text-[#D5BE9B]">WhatsApp</p>
                <p className="font-mono-num mt-1.5 text-base font-medium text-[#F8F7F4]">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="group flex flex-col justify-between rounded-[4px] border border-[#F8F7F4]/16 bg-[#F8F7F4]/5 p-6 transition-colors duration-300 hover:border-[#D5BE9B]/60"
            >
              <Phone
                className="h-5 w-5 text-[#D5BE9B]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="mt-8">
                <p className="type-label text-[#F8F7F4]/70">Telephone</p>
                <p className="font-mono-num mt-1.5 text-base font-medium text-[#F8F7F4]">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.contact.emailHref}
              className="group flex flex-col justify-between rounded-[4px] border border-[#F8F7F4]/16 bg-[#F8F7F4]/5 p-6 transition-colors duration-300 hover:border-[#D5BE9B]/60"
            >
              <Mail
                className="h-5 w-5 text-[#D5BE9B]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="mt-8">
                <p className="type-label text-[#F8F7F4]/70">Email</p>
                <p className="mt-1.5 truncate text-base font-medium text-[#F8F7F4]">
                  {SITE_CONFIG.contact.email}
                </p>
              </div>
            </a>

            <div className="flex flex-col justify-between rounded-[4px] border border-[#F8F7F4]/16 bg-[#F8F7F4]/5 p-6">
              <MapPin
                className="h-5 w-5 text-[#D5BE9B]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="mt-8">
                <p className="type-label text-[#F8F7F4]/70">
                  Nairobi · Socials
                </p>
                <div className="mt-2 flex items-center gap-5 text-sm text-[#D5BE9B]">
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link hover:text-[#F8F7F4]"
                  >
                    Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.contact.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link hover:text-[#F8F7F4]"
                  >
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Studio */}
      <section className="section-space-compact bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="mb-12 max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Request Studio</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              Build your tour request.
            </h2>
            <p className="text-sm leading-relaxed text-[#595651]">
              Select your experience, guest mix, and preferred window—then send
              your pre-filled summary on WhatsApp.
            </p>
          </div>
          <PricingEstimator />
        </div>
      </section>

      {/* FAQs */}
      <section className="section-space-compact bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="type-label text-[#7A5F3A]">Good to Know</p>
              <h2 className="type-display text-[#1A1A1A]">
                Frequently asked questions.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
