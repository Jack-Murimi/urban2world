import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { ACCOMMODATION_TIERS, SAFARI_PACKAGES } from '@/data/safaris';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { DiscoverCategoryBar } from '@/components/safaris/DiscoverCategoryBar';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Safari Accommodations — Silver, Gold & Platinum Lodges',
  description:
    'Compare Silver, Gold, and Platinum safari lodges, tented camps, and coastal retreats handpicked across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa.',
  alternates: {
    canonical: '/accommodations',
  },
  ...getSocialMetadata({
    title: 'Safari Accommodations | Urban 2 World',
    description:
      'Choose your comfort level across Silver, Gold, and Platinum wilderness camps and Indian Ocean beach resorts.',
    path: '/accommodations',
    image: {
      url: IMAGE_CONTENT.safariLuxuryLodge.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.safariLuxuryLodge.alt,
    },
  }),
};

const STAY_STYLES = [
  {
    title: 'Canvas Tented Camps',
    detail:
      'Fall asleep to the distant chorus of lions and hyenas inside spacious en-suite canvas suites with warm timber decks and private verandas.',
  },
  {
    title: 'Waterhole & Cliffside Lodges',
    detail:
      'Elevated stone-and-thatch architecture overlooking active rivers, salt pans, and sweeping Rift Valley horizons.',
  },
  {
    title: 'Indian Ocean Beach Retreats',
    detail:
      'Swahili-inspired coastal sanctuaries in Diani Beach, Watamu, and Zanzibar—ideal for three to six unhurried nights after safari.',
  },
];

export default function AccommodationsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Accommodations', path: '/accommodations' },
        ])}
      />

      {/* Hero */}
      <section className="bg-[#1A1A1A] pb-16 pt-28 text-[#F8F7F4] sm:pb-24 sm:pt-40">
        <div className="editorial-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <h1 className="type-display text-[#F8F7F4]">
                Handpicked lodges &amp; tented camps.
              </h1>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#F8F7F4]/82 sm:text-lg">
                Every Urban 2 World itinerary can be tailored across Silver,
                Gold, or Platinum accommodation collections—matching your exact
                comfort preference without compromising wildlife location.
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:gap-5">
                <BookButton label="Match My Lodge Tier" variant="ivory" />
                <Link
                  href="/safaris"
                  className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4]"
                >
                  <span>Browse All {SAFARI_PACKAGES.length} Safaris</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ParallaxFrame className="aspect-[16/10] w-full rounded-[4px] bg-[#262523]">
                <Image
                  src={IMAGE_CONTENT.safariLuxuryLodge.src}
                  alt={IMAGE_CONTENT.safariLuxuryLodge.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      <DiscoverCategoryBar activePath="/accommodations" />

      {/* Tier Comparison Ledger */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <Reveal className="mb-10 max-w-2xl space-y-3 sm:mb-14">
            <h2 className="type-display text-[#1A1A1A]">
              Three collections, one consistent standard.
            </h2>
            <p className="max-w-[58ch] text-sm leading-relaxed text-[#595651] sm:text-base">
              Published sample prices on our website use the Silver tier as a
              transparent baseline. Upgrade individual nights or your entire
              route to Gold or Platinum in your custom proposal.
            </p>
          </Reveal>

          <div className="grid gap-8 border-t border-[#E8E2D8] pt-10 lg:grid-cols-3 lg:gap-10">
            {ACCOMMODATION_TIERS.map((tier, index) => (
              <Reveal key={tier.id} delay={index * 0.05}>
                <article className="flex h-full flex-col space-y-4 border-b border-[#E8E2D8] pb-8 lg:border-b-0 lg:pb-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="type-heading text-[#1A1A1A]">{tier.name}</h3>
                    <span className="font-mono-num text-xs font-medium text-[#7A5F3A]">
                      {tier.rangePerRoomUsd}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#183D35]">
                    {tier.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    {tier.description}
                  </p>
                  <div className="mt-auto space-y-2 border-t border-[#E8E2D8] pt-4">
                    <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#7A5F3A]">
                      Example Properties
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#1A1A1A]">
                      {tier.exampleProperties.map((property) => (
                        <li key={property} className="flex items-center gap-2">
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[#183D35]"
                            aria-hidden="true"
                          />
                          <span>{property}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stay Styles Band */}
      <section className="section-space bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            {STAY_STYLES.map((style, index) => (
              <Reveal key={style.title} delay={index * 0.05} className="space-y-2.5">
                <h2 className="type-subhead text-[#1A1A1A]">{style.title}</h2>
                <p className="text-sm leading-relaxed text-[#595651]">
                  {style.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
