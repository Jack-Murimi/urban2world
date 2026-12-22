import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { SAFARI_FAQS } from '@/data/safaris';
import { SafariTripCustomizer } from '@/components/safaris/SafariTripCustomizer';
import { FaqAccordion } from '@/components/tours/FaqAccordion';
import { getBreadcrumbSchema, getFaqSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Request a Safari Proposal & Contact Us',
  description: `Connect with Urban 2 World on WhatsApp (${SITE_CONFIG.contact.phoneDisplay}) or email ${SITE_CONFIG.contact.email} for a free, tailor-made African safari proposal.`,
  alternates: {
    canonical: '/contact',
  },
  ...getSocialMetadata({
    title: 'Contact & Safari Proposals | Urban 2 World',
    description:
      'Request a custom African safari proposal or speak directly with our specialists on WhatsApp, phone, or email.',
    path: '/contact',
  }),
};

export default function ContactPage() {
  const directWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I would like to ask about planning an African safari.'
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
      <section className="bg-[#183D35] pb-16 pt-28 text-[#F8F7F4] sm:pb-24 sm:pt-40">
        <div className="editorial-container">
          <div className="max-w-3xl space-y-5">
            <h1 className="type-hero text-[#F8F7F4]">
              Plan your safari or ask us anything.
            </h1>
            <p className="max-w-[54ch] text-base leading-relaxed text-[#F8F7F4]/84 sm:text-lg">
              Build your custom proposal brief below or write to us directly on
              WhatsApp. Every quote is free, transparent, and crafted around
              your dates and lodge preferences.
            </p>
          </div>

          {/* Direct Contact Strip */}
          <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[4px] border border-[#B89B72]/50 bg-[#112B25] p-5 transition-colors duration-300 hover:border-[#D5BE9B] sm:p-6"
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
              <div className="mt-6 sm:mt-8">
                <p className="type-label text-[#D5BE9B]">WhatsApp</p>
                <p className="font-mono-num mt-1.5 text-base font-medium text-[#F8F7F4]">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="group flex flex-col justify-between rounded-[4px] border border-[#F8F7F4]/16 bg-[#F8F7F4]/5 p-5 transition-colors duration-300 hover:border-[#D5BE9B]/60 sm:p-6"
            >
              <Phone
                className="h-5 w-5 text-[#D5BE9B]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="mt-6 sm:mt-8">
                <p className="type-label text-[#F8F7F4]/76">Telephone</p>
                <p className="font-mono-num mt-1.5 text-base font-medium text-[#F8F7F4]">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.contact.emailHref}
              className="group flex flex-col justify-between rounded-[4px] border border-[#F8F7F4]/16 bg-[#F8F7F4]/5 p-5 transition-colors duration-300 hover:border-[#D5BE9B]/60 sm:p-6"
            >
              <Mail
                className="h-5 w-5 text-[#D5BE9B]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="mt-6 sm:mt-8">
                <p className="type-label text-[#F8F7F4]/76">Email</p>
                <p className="mt-1.5 truncate text-base font-medium text-[#F8F7F4]">
                  {SITE_CONFIG.contact.email}
                </p>
              </div>
            </a>

            <div className="flex flex-col justify-between rounded-[4px] border border-[#F8F7F4]/16 bg-[#F8F7F4]/5 p-5 sm:p-6">
              <MapPin
                className="h-5 w-5 text-[#D5BE9B]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="mt-6 sm:mt-8">
                <p className="type-label text-[#F8F7F4]/76">
                  Nairobi · Socials
                </p>
                <div className="mt-2 flex items-center gap-5 text-sm text-[#D5BE9B]">
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link py-1.5 hover:text-[#F8F7F4]"
                  >
                    Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.contact.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link py-1.5 hover:text-[#F8F7F4]"
                  >
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safari Proposal Studio */}
      <section className="section-space-compact bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="mb-8 max-w-2xl space-y-3 sm:mb-12">
            <h2 className="type-display text-[#1A1A1A]">
              Build your custom safari brief.
            </h2>
            <p className="max-w-[52ch] text-sm leading-relaxed text-[#595651]">
              Share your travellers, travel month, destination, and lodge tier,
              then send your structured brief directly on WhatsApp.
            </p>
          </div>
          <SafariTripCustomizer />
        </div>
      </section>

      {/* FAQs */}
      <section className="section-space-compact bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-display text-[#1A1A1A]">
                Frequently asked questions.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={SAFARI_FAQS} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
