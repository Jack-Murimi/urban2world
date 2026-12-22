import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { IMAGE_CONTENT } from '@/data/imageContent';
import {
  ACCOMMODATION_TIERS,
  SAFARI_CLIENT_BRIEF_CHECKLIST,
  SAFARI_FAQS,
  SAFARI_PROMISES,
} from '@/data/safaris';
import { Reveal } from '@/components/motion/Reveal';
import { SafarisCatalogClient } from '@/components/safaris/SafarisCatalogClient';
import { SafariTripCustomizer } from '@/components/safaris/SafariTripCustomizer';
import { FaqAccordion } from '@/components/tours/FaqAccordion';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'African Safaris & Multi-Day Expeditions',
  description:
    'Tailor-made private safaris across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa. Compare transparent seasonal USD rates, Silver/Gold/Platinum camps, and custom itineraries.',
  alternates: {
    canonical: '/safaris',
  },
  ...getSocialMetadata({
    title: 'African Safaris & Beach Expeditions | Urban 2 World',
    description:
      'Explore 19 tailor-made African safari and beach blueprints across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa with transparent seasonal pricing.',
    path: '/safaris',
    image: {
      url: IMAGE_CONTENT.safariKenyaMara.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.safariKenyaMara.alt,
    },
  }),
};

export default async function SafarisPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string; style?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'African Safaris', path: '/safaris' },
        ])}
      />

      {/* Full-bleed Safari Collection Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A] pb-20 pt-36 text-[#F8F7F4] sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={IMAGE_CONTENT.safariKenyaMara.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/75 via-[#1A1A1A]/55 to-[#1A1A1A]"
          />
        </div>

        <div className="editorial-container relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-3 text-[#D5BE9B]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">
                East &amp; Southern Africa · Tailor-Made Collection
              </p>
            </div>
            <h1 className="type-hero text-[#F8F7F4]">
              Tailor-Made African Safaris.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#F8F7F4]/82 sm:text-lg">
              Nineteen proven safari and coastal blueprints across Kenya,
              Uganda, Tanzania, Botswana, Namibia, and South Africa—each with
              transparent seasonal rates, Silver to Platinum lodge tiers, and
              complete freedom to customize every night.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#custom-proposal"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#F8F7F4] px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors hover:bg-[#E8E2D8]"
              >
                Start Customizing
              </a>
              <a
                href="#browse-safaris"
                className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/90 hover:text-[#D5BE9B]"
              >
                <span>Browse All 19 Itineraries</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Four Promises Strip */}
          <div className="mt-16 grid gap-8 border-t border-[#F8F7F4]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SAFARI_PROMISES.map((promise) => (
              <div key={promise.title} className="space-y-2">
                <p className="font-serif text-xl text-[#F8F7F4]">
                  {promise.title}
                </p>
                <p className="text-xs leading-relaxed text-[#F8F7F4]/72">
                  {promise.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Safari Plans Catalog */}
      <section
        id="browse-safaris"
        className="section-space bg-[#E8E2D8] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Sample Itineraries</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              Explore by country, duration, or travel style.
            </h2>
          </div>

          <SafarisCatalogClient
            initialDestination={params.destination}
            initialStyle={params.style}
          />
        </div>
      </section>

      {/* Accommodation Tiers: Silver, Gold, Platinum */}
      <section
        id="accommodation-tiers"
        className="section-space bg-[#1A1A1A] text-[#F8F7F4]"
      >
        <div className="editorial-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-5 lg:col-span-5">
              <div className="flex items-center gap-3 text-[#D5BE9B]">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
                <p className="type-label">Handpicked Stays</p>
              </div>
              <h2 className="type-display text-[#F8F7F4]">
                Silver, Gold, and Platinum wilderness camps.
              </h2>
              <p className="text-sm leading-relaxed text-[#F8F7F4]/78">
                Every itinerary can be tailored around your preferred comfort
                level—from charming bush lodges right outside park gates to
                intimate canvas suites inside private conservancies.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#262523]">
                <Image
                  src={IMAGE_CONTENT.safariLuxuryLodge.src}
                  alt={IMAGE_CONTENT.safariLuxuryLodge.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#F8F7F4]/14 pt-12 lg:grid-cols-3 lg:gap-12">
            {ACCOMMODATION_TIERS.map((tier) => (
              <div key={tier.id} className="space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="type-heading text-[#F8F7F4]">{tier.name}</h3>
                  <span className="font-mono-num text-xs text-[#D5BE9B]">
                    {tier.rangePerRoomUsd}
                  </span>
                </div>
                <p className="font-serif text-lg italic text-[#D5BE9B]">
                  {tier.tagline}
                </p>
                <p className="text-sm leading-relaxed text-[#F8F7F4]/76">
                  {tier.description}
                </p>
                <p className="border-t border-[#F8F7F4]/12 pt-4 text-xs text-[#F8F7F4]/68">
                  <strong className="font-medium text-[#F8F7F4]">
                    Examples:{' '}
                  </strong>
                  {tier.exampleProperties.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Safari Briefing Guide */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-4">
              <div className="flex items-center gap-3 text-[#7A5F3A]">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
                <p className="type-label">How Bespoke Planning Works</p>
              </div>
              <h2 className="type-display text-[#1A1A1A]">
                The six details that shape your exact quote.
              </h2>
              <p className="text-sm leading-relaxed text-[#595651]">
                Share these preferences once in our Safari Studio below and we
                will prepare a complete day-by-day proposal with confirmed camp
                availability and transparent per-person rates.
              </p>
              <div className="pt-2">
                <a
                  href="#custom-proposal"
                  className="editorial-link text-xs font-medium tracking-[0.14em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
                >
                  <span>Start Your Custom Safari Brief</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              {SAFARI_CLIENT_BRIEF_CHECKLIST.map((item) => (
                <div
                  key={item.step}
                  className="space-y-2.5 border-t border-[#E8E2D8] pt-6"
                >
                  <span className="font-mono-num text-xs tracking-[0.2em] text-[#7A5F3A]">
                    {item.step}
                  </span>
                  <h3 className="type-subhead text-[#1A1A1A]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Safari Proposal Studio */}
      <section
        id="custom-proposal"
        className="section-space bg-[#183D35] text-[#F8F7F4]"
      >
        <div className="editorial-container">
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-[#D5BE9B]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Free Proposal Builder</p>
            </div>
            <h2 className="type-display text-[#F8F7F4]">
              Design your private safari brief.
            </h2>
          </div>

          <SafariTripCustomizer />
        </div>
      </section>

      {/* Safari FAQs */}
      <section className="section-space-compact bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="type-label text-[#7A5F3A]">Safari Essentials</p>
              <h2 className="type-display text-[#1A1A1A]">
                Questions travellers ask before safari.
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
