import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Clock, Compass, MapPin } from 'lucide-react';
import { LANDMARK_CHAPTERS, TOUR_EXPERIENCES } from '@/data/tours';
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

      {/* Page Hero */}
      <section className="bg-[#0e0d0b] py-16 text-[#f6f1e7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Our Nairobi Experiences</span>
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              Nairobi walking &amp; culture tours built around how you want to feel
            </h1>
            <p className="text-base leading-relaxed text-stone-300 sm:text-lg">
              Whether you want panoramic clarity from the KICC rooftop, quiet awe inside
              Kenya’s finest art collections, or the pulse of matatu street art, every walk
              is paced for genuine human connection—with history details ready whenever
              you want them.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <BookButton label="Plan Your Walk" variant="primary" />
              <a
                href="#all-stops"
                className="inline-flex items-center justify-center rounded-xl border border-stone-600 px-5 py-3.5 text-sm font-semibold text-stone-200 hover:border-amber-400 hover:text-amber-300"
              >
                Explore 3D Stop Map
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three Experiences Deep Comparison */}
      <section className="bg-[#f6f1e7] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {TOUR_EXPERIENCES.map((tour, index) => (
            <article
              key={tour.slug}
              className="grid overflow-hidden rounded-3xl border border-stone-300/90 bg-white shadow-sm lg:grid-cols-12"
            >
              <figure
                className={`flex flex-col bg-stone-100 lg:col-span-5 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="relative min-h-[260px] flex-1 bg-stone-200">
                  <Image
                    src={tour.heroImage}
                    alt={tour.heroAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
                <figcaption className="p-3 text-xs leading-relaxed text-stone-600">
                  {tour.heroImageCaption}
                </figcaption>
              </figure>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-stone-600">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-900">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {tour.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                      {tour.meetingPoint}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">
                    {tour.name}
                  </h2>

                  <p className="text-base font-semibold text-amber-900">
                    {tour.emotionalHeadline}
                  </p>

                  <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
                    {tour.outcomeSummary}
                  </p>

                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-900">
                      Tourist Outcome Highlights
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {tour.whatYouLeaveWith.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-stone-800"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5">
                  <BookButton
                    tourSlug={tour.slug}
                    label="Book This Walk"
                    variant="dark"
                  />
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="inline-flex items-center justify-center rounded-xl border border-stone-300 px-5 py-3.5 text-sm font-semibold text-stone-800 transition-colors hover:border-amber-700 hover:text-amber-900"
                  >
                    Full Itinerary &amp; Stop Stories
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive 3D Route Explorer */}
      <section id="all-stops" className="bg-[#0e0d0b] py-16 text-[#f6f1e7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Interactive 3D Map of All 9 Nairobi Stops
            </h2>
            <p className="mt-2 text-base text-stone-300">
              Preview each stop’s feeling and outcome first, then expand the historical
              story drawer whenever you’d like deeper context.
            </p>
          </div>
          <LandmarkExplorer chapters={LANDMARK_CHAPTERS} />
        </div>
      </section>

      {/* Pricing Estimator */}
      <section id="pricing" className="bg-[#ebe3d3] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Transparent Rates &amp; Group Calculator
            </h2>
            <p className="mt-2 text-base text-stone-700">
              Kenyan Citizens from KSh 1,500 · International Students KSh 2,000 ·
              International Visitors KSh 2,500 · Seniors KSh 1,000 · Children 6–12 KSh 500
              · Under 6 Free.
            </p>
          </div>
          <PricingEstimator />
        </div>
      </section>
    </>
  );
}
