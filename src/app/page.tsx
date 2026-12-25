import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ACCOMMODATION_TIERS,
  DISCOVER_AFRICA_PILLARS,
  SAFARI_CLIENT_BRIEF_CHECKLIST,
  SAFARI_DESTINATIONS,
  SAFARI_FAQS,
  SAFARI_PACKAGES,
} from '@/data/safaris';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { formatSafariCurrency } from '@/lib/safariProposal';
import { CinematicHero } from '@/components/home/CinematicHero';
import { Reveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { SafariTripCustomizer } from '@/components/safaris/SafariTripCustomizer';
import { SafariPackageCard } from '@/components/safaris/SafariPackageCard';
import { FaqAccordion } from '@/components/tours/FaqAccordion';
import { BookButton } from '@/components/booking/BookButton';
import { getFaqSchema, JsonLd } from '@/components/seo/JsonLd';

export default function HomePage() {
  const directWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I would love a free, tailor-made African safari proposal.'
  );
  const popularSafaris = SAFARI_PACKAGES.filter((item) => item.featuredOnHome);

  return (
    <>
      <JsonLd data={getFaqSchema()} />

      {/* 1. FULL-SCREEN CINEMATIC AFRICAN SAFARI HERO */}
      <CinematicHero />

      {/* 2. INTERACTIVE TAILOR-MADE SAFARI CUSTOMIZER (DEEP FOREST GREEN) */}
      <section
        id="safari-studio"
        className="section-space bg-[#183D35] text-[#F8F7F4]"
      >
        <div className="editorial-container">
          <Reveal className="mb-8 grid items-end gap-4 sm:mb-12 lg:grid-cols-12 lg:gap-6">
            <h2 className="type-display text-[#F8F7F4] lg:col-span-7">
              Compose your private safari in moments.
            </h2>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#F8F7F4]/80 lg:col-span-5 lg:justify-self-end">
              Every itinerary is 100% tailor-made. Pick your travellers, travel
              month, and preferred destination below to generate a clear
              proposal brief—completely free, no strings attached.
            </p>
          </Reveal>

          <SafariTripCustomizer compact />
        </div>
      </section>

      {/* 3. SIX ICONIC AFRICAN DESTINATIONS (WARM IVORY) */}
      <section
        id="destinations"
        className="section-space bg-[#F8F7F4] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-7">
              <h2 className="type-display text-[#1A1A1A]">
                Six extraordinary countries, one specialist team.
              </h2>
            </Reveal>

            <Reveal
              delay={0.08}
              className="flex flex-col items-start gap-2 lg:col-span-5 lg:items-end"
            >
              <p className="max-w-[42ch] text-sm leading-relaxed text-[#595651] lg:text-right">
                Explore East Africa’s Big Five savannahs and gorilla forests or
                Southern Africa’s delta waterways, crimson dunes, and coastal
                winelands.
              </p>
              <Link
                href="/safaris"
                className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
              >
                <span>Explore All {SAFARI_PACKAGES.length} Itineraries</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-14 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6 lg:gap-6">
            {SAFARI_DESTINATIONS.map((dest, index) => (
              <Reveal key={dest.id} delay={index * 0.04}>
                <Link
                  href={`/safaris?destination=${dest.id}`}
                  className="group block space-y-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B72]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] bg-[#1A1A1A]">
                    <Image
                      src={dest.image}
                      alt={dest.imageAlt}
                      fill
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 15vw"
                      className="editorial-photo object-cover"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/85 via-[#1A1A1A]/15 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                      <h3 className="font-serif text-xl font-medium text-[#F8F7F4] sm:text-2xl">
                        {dest.name}
                      </h3>
                      <p className="mt-0.5 text-[0.72rem] tracking-[0.1em] uppercase text-[#D5BE9B]">
                        {dest.region}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-num text-[#183D35]">
                      From {formatSafariCurrency(dest.startingPriceUsd)}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[#7A5F3A] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. POPULAR MULTI-DAY SAFARI & BEACH PLANS (SOFT SAND) */}
      <section
        id="popular-trips"
        className="section-space bg-[#E8E2D8] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-7">
              <h2 className="type-display text-[#1A1A1A]">
                Signature safari &amp; beach blueprints.
              </h2>
            </Reveal>

            <Reveal
              delay={0.08}
              className="flex flex-col items-start gap-2 lg:col-span-5 lg:items-end"
            >
              <p className="max-w-[42ch] text-sm leading-relaxed text-[#595651] lg:text-right">
                Compare exact starting rates, full national-park routes, and
                seasonal group-size tables—then tailor any itinerary to fit your
                dates.
              </p>
              <Link
                href="/safaris"
                className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
              >
                <span>View All {SAFARI_PACKAGES.length} Trips</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Mobile horizontal swipe gallery -> Desktop 3-col editorial grid */}
          <div className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:mt-14 sm:gap-6 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0">
            {popularSafaris.map((safari) => (
              <div
                key={safari.slug}
                className="w-[84vw] shrink-0 snap-center sm:w-[58vw] lg:w-auto lg:shrink"
              >
                <SafariPackageCard safari={safari} />
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center sm:mt-12">
            <Link
              href="/safaris"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-[4px] bg-[#183D35] px-8 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F7F4] transition-colors duration-300 hover:bg-[#112B25] sm:w-auto"
            >
              <span>View All {SAFARI_PACKAGES.length} Safari Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. DISCOVER AFRICA — CATEGORY SELECTOR CARDS */}
      <section
        id="discover-africa"
        className="section-space bg-[#F3EFE8] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <Reveal className="max-w-2xl">
            <h2 className="type-display text-[#1A1A1A]">Discover Africa</h2>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#595651]">
              Your adventure starts here — choose between safaris, national
              parks, accommodations, activities, and seasonal wildlife
              highlights.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-3.5 sm:mt-12 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DISCOVER_AFRICA_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 0.04}>
                <Link
                  href={pillar.href}
                  className="group flex min-h-[88px] items-center gap-4 overflow-hidden rounded-[4px] border border-[#1A1A1A]/12 bg-[#F8F7F4] pr-4 transition-colors duration-300 hover:border-[#183D35] sm:min-h-[96px] sm:gap-5 sm:pr-5"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-[#1A1A1A] sm:h-28 sm:w-28">
                    <Image
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fill
                      sizes="112px"
                      className="editorial-photo object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 flex-1 py-3">
                    <h3 className="font-serif text-xl font-medium text-[#1A1A1A] transition-colors group-hover:text-[#183D35] sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#595651]">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8E2D8] text-[#183D35] transition-colors duration-300 group-hover:bg-[#183D35] group-hover:text-[#F8F7F4]"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HANDPICKED WILDERNESS STAYS — SILVER, GOLD & PLATINUM (DEEP CHARCOAL) */}
      <section className="section-space bg-[#1A1A1A] text-[#F8F7F4]">
        <div className="editorial-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-5 lg:col-span-5">
              <h2 className="type-display text-[#F8F7F4]">
                Choose your level of wilderness comfort.
              </h2>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[#F8F7F4]/80 sm:text-base">
                Untamed tracks by day, warm hospitality and crisp linen by
                night. Every safari can be priced across Silver, Gold, or
                Platinum properties—matching your budget without sacrificing
                location.
              </p>
              <div className="pt-1">
                <Link
                  href="/accommodations"
                  className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4]"
                >
                  <span>Compare All Lodge Tiers</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <ParallaxFrame className="aspect-[16/10] w-full rounded-[4px] bg-[#262523]">
                <Image
                  src={IMAGE_CONTENT.safariLuxuryLodge.src}
                  alt={IMAGE_CONTENT.safariLuxuryLodge.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                  loading="lazy"
                />
              </ParallaxFrame>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 border-t border-[#F8F7F4]/14 pt-10 sm:mt-16 lg:grid-cols-3 lg:gap-12 lg:pt-12">
            {ACCOMMODATION_TIERS.map((tier) => (
              <div key={tier.id} className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="type-heading text-[#F8F7F4]">{tier.name}</h3>
                  <span className="font-mono-num text-xs text-[#D5BE9B]">
                    {tier.rangePerRoomUsd}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#F8F7F4]/78">
                  {tier.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT SAFARI BRIEFING CHECKLIST (WARM IVORY) */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-5 lg:col-span-4 lg:pt-1">
              <h2 className="type-display text-[#1A1A1A]">
                What to share for an exact proposal.
              </h2>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#595651]">
                Because safari rates depend on park fees, private 4×4 sharing,
                and seasonal lodge tiers, sharing these six details lets us
                design an accurate, transparent itinerary on the first draft.
              </p>
              <div className="pt-1">
                <BookButton
                  label="Start Your Safari Brief"
                  variant="primary"
                  className="w-full sm:w-auto"
                />
              </div>
            </Reveal>

            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
              {SAFARI_CLIENT_BRIEF_CHECKLIST.map((item, index) => (
                <Reveal
                  key={item.step}
                  delay={index * 0.04}
                  className="space-y-2 border-t border-[#E8E2D8] pt-5"
                >
                  <h3 className="type-subhead text-[#1A1A1A]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SAFARI PLANNING FAQS (SOFT SAND) */}
      <section className="section-space bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-4 lg:col-span-4">
              <h2 className="type-display text-[#1A1A1A]">
                Questions before you travel.
              </h2>
              <p className="max-w-[42ch] text-sm leading-relaxed text-[#595651]">
                Straightforward answers on daily safari costs, seasonal rates,
                beach extensions, private vehicles, and what is included.
              </p>
              <div className="pt-1">
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
                >
                  <span>Ask a Safari Specialist</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <FaqAccordion items={SAFARI_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. CINEMATIC CLOSING INVITATION */}
      <section className="relative overflow-hidden bg-[#1A1A1A] py-20 text-[#F8F7F4] sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={IMAGE_CONTENT.safariKenyaCoast.src}
            alt=""
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/70 to-[#1A1A1A]/80"
          />
        </div>

        <div className="editorial-container relative z-10 text-center">
          <Reveal className="mx-auto max-w-3xl space-y-6">
            <h2 className="type-display text-[#F8F7F4]">
              Let us craft your tailor-made safari &amp; coastal retreat.
            </h2>
            <p className="mx-auto max-w-[54ch] text-base leading-relaxed text-[#F8F7F4]/82">
              Receive a free, no-obligation itinerary with confirmed seasonal
              rates, handpicked lodges, and direct ground support from our
              Nairobi team.
            </p>
            <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
              <BookButton label="Request Travel Proposal" variant="ivory" />
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] border border-[#F8F7F4]/45 px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4] transition-colors duration-300 hover:border-[#F8F7F4] hover:bg-[#F8F7F4]/10"
              >
                <span>Chat Directly on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="font-mono-num pt-1 text-xs text-[#D5BE9B]/90">
              {SITE_CONFIG.contact.phoneDisplay} · {SITE_CONFIG.contact.email}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
