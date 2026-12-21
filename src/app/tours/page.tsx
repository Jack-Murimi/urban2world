import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { LANDMARK_CHAPTERS, TOUR_EXPERIENCES } from '@/data/tours';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { Reveal } from '@/components/motion/Reveal';
import { LandmarkExplorer } from '@/components/tours/LandmarkExplorer';
import { PricingEstimator } from '@/components/booking/PricingEstimator';
import { BookButton } from '@/components/booking/BookButton';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Nairobi Walking, Art & Matatu Tours',
  description:
    'Explore Urban 2 World Nairobi tours: KICC rooftop and heritage walks, National Museum and Nairobi Gallery, and guide-led matatu culture experiences.',
  alternates: {
    canonical: '/tours',
  },
  ...getSocialMetadata({
    title: 'Our Nairobi Tours | Urban 2 World',
    description:
      'Compare our three guided Nairobi experiences: Heritage Walking Tour, Heritage Art & Culture, and Matatu Culture Experience.',
    path: '/tours',
  }),
};

export default function ToursPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Tours', path: '/tours' },
        ])}
      />

      {/* Editorial Page Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A] pb-20 pt-36 text-[#F8F7F4] sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={IMAGE_CONTENT.heritageMonuments.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/75 via-[#1A1A1A]/65 to-[#1A1A1A]"
          />
        </div>

        <div className="editorial-container relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-3 text-[#D5BE9B]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Curated Nairobi Experiences</p>
            </div>
            <h1 className="type-hero text-[#F8F7F4]">
              Walks crafted around how Nairobi feels.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#F8F7F4]/80 sm:text-lg">
              From panoramic clarity atop the KICC helipad to sunlit museum
              halls and the kinetic energy of matatu street art, each journey is
              paced for genuine connection.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <BookButton label="Plan Your Walk" variant="ivory" />
              <a
                href="#all-stops"
                className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/90 hover:text-[#D5BE9B]"
              >
                <span>Explore the 9-Stop Atlas</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three Experiences — Alternating Magazine Spreads */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container space-y-24 lg:space-y-32">
          {TOUR_EXPERIENCES.map((tour, index) => (
            <Reveal key={tour.slug}>
              <article className="grid items-center gap-10 border-t border-[#E8E2D8] pt-14 lg:grid-cols-12 lg:gap-16">
                <Link
                  href={`/tours/${tour.slug}`}
                  className={`group relative block aspect-[4/3] overflow-hidden rounded-[4px] bg-[#E8E2D8] sm:aspect-[16/11] lg:col-span-6 lg:aspect-[4/4.3] ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <Image
                    src={tour.heroImage}
                    alt={tour.heroAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="editorial-photo object-cover"
                    priority={index === 0}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 via-transparent to-transparent"
                  />
                  <span className="font-mono-num absolute left-6 top-6 text-xs tracking-[0.2em] text-[#F8F7F4]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </Link>

                <div className="space-y-7 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#595651]">
                    <span className="inline-flex items-center gap-2 font-medium tracking-[0.1em] uppercase text-[#7A5F3A]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {tour.duration}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin
                        className="h-3.5 w-3.5 text-[#7A5F3A]"
                        aria-hidden="true"
                      />
                      {tour.meetingPoint}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="type-display text-[#1A1A1A]">{tour.name}</h2>
                    <p className="font-serif text-xl italic leading-snug text-[#183D35]">
                      {tour.emotionalHeadline}
                    </p>
                  </div>

                  <p className="text-base leading-relaxed text-[#595651]">
                    {tour.outcomeSummary}
                  </p>

                  <div className="border-t border-[#E8E2D8] pt-6">
                    <p className="type-label mb-4 text-[#7A5F3A]">
                      What You Carry Home
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#1A1A1A]">
                      {tour.whatYouLeaveWith.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B89B72]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <BookButton
                      tourSlug={tour.slug}
                      label="Reserve This Walk"
                      variant="primary"
                    />
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A] hover:text-[#183D35]"
                    >
                      <span>Full Itinerary &amp; Stop Stories</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive 3D Route Atlas */}
      <section
        id="all-stops"
        className="section-space bg-[#183D35] text-[#F8F7F4]"
      >
        <div className="editorial-container">
          <div className="mb-12 max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#D5BE9B]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Interactive Route Atlas</p>
            </div>
            <h2 className="type-display text-[#F8F7F4]">
              All nine Nairobi stops at a glance.
            </h2>
            <p className="text-sm leading-relaxed text-[#F8F7F4]/78">
              Explore each landmark’s atmosphere first, then open its historical
              dossier whenever you want deeper context.
            </p>
          </div>
          <LandmarkExplorer chapters={LANDMARK_CHAPTERS} />
        </div>
      </section>

      {/* Pricing Estimator */}
      <section
        id="pricing"
        className="section-space bg-[#E8E2D8] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <div className="mb-12 max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Transparent Rates</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              Estimate your group in seconds.
            </h2>
            <p className="text-sm leading-relaxed text-[#595651]">
              Kenyan Citizens KSh 1,500 · International Students KSh 2,000 ·
              International Visitors KSh 2,500 · Seniors KSh 1,000 · Children
              6–12 KSh 500 · Under 6 Free.
            </p>
          </div>
          <PricingEstimator />
        </div>
      </section>
    </>
  );
}
