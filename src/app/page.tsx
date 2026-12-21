import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  EMOTIONAL_PILLARS,
  FAQS,
  LANDMARK_CHAPTERS,
  TOUR_EXPERIENCES,
  TRAVELER_OUTCOMES,
} from '@/data/tours';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { CinematicHero } from '@/components/home/CinematicHero';
import { Reveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { DestinationCard } from '@/components/tours/DestinationCard';
import { LandmarkExplorer } from '@/components/tours/LandmarkExplorer';
import { PricingEstimator } from '@/components/booking/PricingEstimator';
import { FaqAccordion } from '@/components/tours/FaqAccordion';
import { BookButton } from '@/components/booking/BookButton';
import { MatatuSculpture3DCanvas } from '@/components/three/ThreeCanvases';
import { getFaqSchema, JsonLd } from '@/components/seo/JsonLd';

export default function HomePage() {
  const directWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I would love to experience Nairobi like a local.'
  );

  return (
    <>
      <JsonLd data={getFaqSchema()} />

      {/* 1. FULL-SCREEN CINEMATIC HERO */}
      <CinematicHero />

      {/* 2. EDITORIAL PHILOSOPHY — ASYMMETRIC WARM IVORY SPREAD */}
      <section
        id="philosophy"
        className="section-space bg-[#F8F7F4] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-8 lg:col-span-5">
              <div className="flex items-center gap-3 text-[#7A5F3A]">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-7 bg-[#B89B72]"
                />
                <p className="type-label">The Urban 2 World Perspective</p>
              </div>

              <h2 className="type-display text-[#1A1A1A]">
                A city reveals itself only when you slow down to walk it.
              </h2>

              <p className="max-w-md text-base leading-relaxed text-[#595651]">
                Most visitors cross Nairobi behind tinted glass on the way to a
                national park. Walking beside someone who loves this city turns
                unfamiliar avenues into living memory—from twenty-eight floors
                above the skyline to the shade of Uhuru Park’s acacias.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#183D35] transition-colors hover:text-[#1A1A1A]"
                >
                  <span>Read Our Philosophy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <figure className="space-y-4">
                <ParallaxFrame className="aspect-[4/3] w-full rounded-[4px] bg-[#E8E2D8] sm:aspect-[16/11]">
                  <Image
                    src={IMAGE_CONTENT.localGuide.src}
                    alt={IMAGE_CONTENT.localGuide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </ParallaxFrame>
                <figcaption className="flex items-center justify-between gap-4 text-xs text-[#595651]">
                  <span>Guided morning walk along historic downtown Nairobi</span>
                  <span className="font-mono-num text-[#7A5F3A]">
                    Nairobi · Kenya
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Quiet Typographic Pillars — Zero Boxes, Zero Clutter */}
          <div className="mt-20 grid gap-10 border-t border-[#E8E2D8] pt-14 md:grid-cols-3 lg:mt-28 lg:gap-14">
            {EMOTIONAL_PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 0.08}
                className="space-y-4"
              >
                <span
                  aria-hidden="true"
                  className="block h-[1px] w-8 bg-[#B89B72]"
                />
                <h3 className="type-subhead text-[#1A1A1A]">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-[#595651]">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE EXPERIENCES — MAGAZINE-COVER GALLERY */}
      <section
        id="experiences"
        className="section-space bg-[#E8E2D8] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-3 text-[#7A5F3A]">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-7 bg-[#B89B72]"
                />
                <p className="type-label">Signature Journeys</p>
              </div>
              <h2 className="type-display text-[#1A1A1A]">
                Three curated ways to experience Nairobi.
              </h2>
            </Reveal>

            <Reveal
              delay={0.08}
              className="flex flex-col items-start justify-end gap-4 lg:col-span-5 lg:items-end"
            >
              <p className="max-w-sm text-sm leading-relaxed text-[#595651] lg:text-right">
                Each journey begins with the rhythm of the streets and unfolds
                at an unhurried, personal pace.
              </p>
              <Link
                href="/tours"
                className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#183D35] transition-colors hover:text-[#1A1A1A]"
              >
                <span>Compare All Experiences</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Mobile swipeable gallery -> Desktop asymmetrical editorial 3-column grid */}
          <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-20 lg:grid lg:grid-cols-3 lg:gap-10 lg:overflow-visible lg:px-0 lg:pb-0">
            {TOUR_EXPERIENCES.map((tour, index) => (
              <div
                key={tour.slug}
                className={`w-[82vw] shrink-0 snap-center sm:w-[60vw] lg:w-auto lg:shrink ${
                  index === 1 ? 'lg:mt-14' : ''
                }`}
              >
                <DestinationCard tour={tour} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 9-CHAPTER NAIROBI ROUTE ATLAS — DEEP FOREST GREEN */}
      <section
        id="route-atlas"
        className="section-space bg-[#183D35] text-[#F8F7F4]"
      >
        <div className="editorial-container">
          <Reveal className="mb-14 grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-3 text-[#D5BE9B]">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-7 bg-[#B89B72]"
                />
                <p className="type-label">Nine Chapters Across the Capital</p>
              </div>
              <h2 className="type-display text-[#F8F7F4]">
                Trace the route before you arrive.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F8F7F4]/78 lg:col-span-5 lg:justify-self-end">
              Select any landmark on the relief map or step through the
              chapters below. Each stop pairs lived atmosphere with the full
              historical backstory whenever curiosity calls.
            </p>
          </Reveal>

          <LandmarkExplorer chapters={LANDMARK_CHAPTERS} />
        </div>
      </section>

      {/* 5. EDITORIAL FEATURE SPREAD — MATATU STREET-ART CULTURE */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Wide cinematic photography + interactive sculpture study */}
            <Reveal className="space-y-6 lg:col-span-7">
              <ParallaxFrame className="aspect-[16/10] w-full rounded-[4px] bg-[#E8E2D8]">
                <Image
                  src={IMAGE_CONTENT.matatu.src}
                  alt={IMAGE_CONTENT.matatu.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                  loading="lazy"
                />
              </ParallaxFrame>

              <div className="grid items-center gap-6 border-t border-[#E8E2D8] pt-6 sm:grid-cols-12">
                <div className="h-[170px] overflow-hidden rounded-[4px] bg-[#1A1A1A] sm:col-span-6">
                  <MatatuSculpture3DCanvas />
                </div>
                <div className="space-y-2 sm:col-span-6">
                  <p className="type-label text-[#7A5F3A]">
                    Kinetic Street Art Study
                  </p>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    Move across the sculpture to inspect the silhouette of
                    Nairobi’s custom-painted transit icons—where urban music,
                    graffiti, and daily motion intersect.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Editorial narrative column */}
            <Reveal delay={0.1} className="space-y-8 lg:col-span-5">
              <div className="flex items-center gap-3 text-[#7A5F3A]">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-7 bg-[#B89B72]"
                />
                <p className="type-label">Cultural Spotlight</p>
              </div>

              <h2 className="type-display text-[#1A1A1A]">
                Inside Nairobi’s rolling galleries.
              </h2>

              <p className="text-base leading-relaxed text-[#595651]">
                From the pavement, Nairobi’s matatus pass in bursts of colour
                and bass. Guided by a local host who plans the daylight route
                and briefs you beforehand, you step inside the culture—decoding
                the iconography, music, and street craft up close.
              </p>

              <div className="grid gap-6 border-y border-[#E8E2D8] py-7 sm:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="type-subhead text-[#1A1A1A]">
                    Daylight Routes
                  </h3>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    Familiar stops and unhurried timing selected for calm
                    traveler comfort.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="type-subhead text-[#1A1A1A]">
                    Craft &amp; Sound Decoded
                  </h3>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    Context behind the graffiti artists, urban slang, and
                    contemporary music scene.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <BookButton
                  tourSlug="nairobi-matatu-culture"
                  label="Reserve Matatu Walk"
                  variant="primary"
                />
                <Link
                  href="/tours/nairobi-matatu-culture"
                  className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A] hover:text-[#183D35]"
                >
                  <span>Explore Full Itinerary</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. PERSPECTIVES — TRAVELER JOURNEY SHIFTS */}
      <section className="section-space bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <Reveal className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">How the City Stays With You</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              From hesitant arrival to quiet belonging.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-12 border-t border-[#1A1A1A]/15 pt-12 lg:grid-cols-3 lg:gap-14">
            {TRAVELER_OUTCOMES.map((story, index) => (
              <Reveal
                key={story.id}
                delay={index * 0.08}
                className="flex flex-col justify-between space-y-6"
              >
                <article className="space-y-5">
                  <p className="type-label text-[#7A5F3A]">
                    {story.travelerType}
                  </p>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    {story.beforeFeeling}
                  </p>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    <span className="font-medium text-[#183D35]">
                      The turning point:{' '}
                    </span>
                    {story.momentOfShift}
                  </p>
                </article>
                <p className="border-t border-[#1A1A1A]/12 pt-5 font-serif text-xl italic leading-snug text-[#183D35]">
                  {story.afterOutcome}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BESPOKE RATE CALCULATOR & CONCIERGE */}
      <section
        id="pricing"
        className="section-space bg-[#F8F7F4] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <Reveal className="mb-14 grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-3 text-[#7A5F3A]">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-7 bg-[#B89B72]"
                />
                <p className="type-label">Transparent Rates in KSh</p>
              </div>
              <h2 className="type-display text-[#1A1A1A]">
                Compose your walk and estimate in moments.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#595651] lg:col-span-5 lg:justify-self-end">
              Clear guide rates for Kenyan citizens, students, international
              visitors, seniors, and families. Venue entrance tickets, local
              transport, and meals remain separate.
            </p>
          </Reveal>

          <PricingEstimator />
        </div>
      </section>

      {/* 8. QUIET JOURNAL FAQS */}
      <section className="section-space bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-5 lg:col-span-4">
              <div className="flex items-center gap-3 text-[#7A5F3A]">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-7 bg-[#B89B72]"
                />
                <p className="type-label">Practical Notes</p>
              </div>
              <h2 className="type-display text-[#1A1A1A]">
                Questions before you step out.
              </h2>
              <p className="text-sm leading-relaxed text-[#595651]">
                Everything helpful to know about daylight pacing, venue
                tickets, combining journeys, and what to carry along the way.
              </p>
              <div className="pt-2">
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
                >
                  <span>Ask Your Guide Directly</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. CINEMATIC CLOSING INVITATION */}
      <section className="relative overflow-hidden bg-[#1A1A1A] py-28 text-[#F8F7F4] sm:py-36">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={IMAGE_CONTENT.uhuruPark.src}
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
          <Reveal className="mx-auto max-w-3xl space-y-7">
            <p className="type-label text-[#D5BE9B]">
              Begin Your Nairobi Story
            </p>
            <h2 className="type-display text-[#F8F7F4]">
              Leave knowing how Nairobi breathes, gathers, and welcomes you.
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-[#F8F7F4]/80">
              Share your preferred date and pace—we will reply directly with
              availability, your exact meeting pin, and current venue ticket
              guidance.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
              <BookButton
                label="Build Your Walk & Message Us"
                variant="ivory"
              />
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#F8F7F4]/45 px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4] transition-colors duration-400 hover:border-[#F8F7F4] hover:bg-[#F8F7F4]/10"
              >
                <span>Chat Directly on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="font-mono-num pt-2 text-xs text-[#D5BE9B]/90">
              {SITE_CONFIG.contact.phoneDisplay} · {SITE_CONFIG.contact.email}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
