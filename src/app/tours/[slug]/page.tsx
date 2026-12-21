import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import { LANDMARK_CHAPTERS, TOUR_EXPERIENCES } from '@/data/tours';
import { LandmarkAccordionList } from '@/components/tours/LandmarkAccordionList';
import { PricingEstimator } from '@/components/booking/PricingEstimator';
import { BookButton } from '@/components/booking/BookButton';
import { MatatuSculpture3DCanvas } from '@/components/three/ThreeCanvases';
import { getBreadcrumbSchema, getTourSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export function generateStaticParams() {
  return TOUR_EXPERIENCES.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = TOUR_EXPERIENCES.find((t) => t.slug === slug);
  if (!tour) {
    return { title: 'Experience Not Found' };
  }

  return {
    title: tour.seoTitle,
    description: tour.seoDescription,
    alternates: {
      canonical: `/tours/${tour.slug}`,
    },
    ...getSocialMetadata({
      title: tour.seoTitle,
      description: tour.seoDescription,
      path: `/tours/${tour.slug}`,
      image: {
        url: tour.heroImage,
        width: tour.heroImageWidth,
        height: tour.heroImageHeight,
        alt: tour.heroAlt,
      },
    }),
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = TOUR_EXPERIENCES.find((t) => t.slug === slug);

  if (!tour) {
    notFound();
  }

  const stops = LANDMARK_CHAPTERS.filter((c) => tour.stopIds.includes(c.id));

  return (
    <>
      <JsonLd data={getTourSchema(tour)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Tours', path: '/tours' },
          { name: tour.name, path: `/tours/${tour.slug}` },
        ])}
      />

      {/* Full-bleed Cinematic Tour Hero */}
      <section className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden bg-[#1A1A1A] pb-16 pt-36 text-[#F8F7F4] sm:pb-24">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={tour.heroImage}
            alt={tour.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/70 via-[#1A1A1A]/45 to-[#1A1A1A]/92"
          />
        </div>

        <div className="editorial-container relative z-10">
          <Link
            href="/tours"
            className="editorial-link mb-10 text-xs font-medium tracking-[0.14em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Experiences</span>
          </Link>

          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className="type-label text-[#D5BE9B]">Nairobi, Kenya</p>
              <h1 className="type-hero text-[#F8F7F4]">{tour.name}</h1>
              <p className="font-serif text-xl italic leading-snug text-[#F8F7F4]/90 sm:text-2xl">
                {tour.emotionalHeadline}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[#F8F7F4]/80">
                {tour.whatYouFeel}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <BookButton
                  tourSlug={tour.slug}
                  label="Reserve on WhatsApp"
                  variant="ivory"
                />
                <a
                  href="#tour-pricing"
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#F8F7F4]/45 px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4] transition-colors hover:border-[#F8F7F4] hover:bg-[#F8F7F4]/10"
                >
                  <span>Calculate Group Price</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Architectural Logistics Strip */}
            <div className="space-y-4 border-t border-[#F8F7F4]/20 pt-6 text-sm text-[#F8F7F4]/85 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                  aria-hidden="true"
                />
                <div>
                  <p className="type-label text-[#D5BE9B]">Duration</p>
                  <p className="mt-0.5">{tour.duration}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                  aria-hidden="true"
                />
                <div>
                  <p className="type-label text-[#D5BE9B]">Pace</p>
                  <p className="mt-0.5">{tour.pace}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                  aria-hidden="true"
                />
                <div>
                  <p className="type-label text-[#D5BE9B]">Meeting Point</p>
                  <p className="mt-0.5">{tour.meetingPoint}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Overview & Inclusions */}
      <section className="section-space-compact bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-7 lg:col-span-7">
              <div className="flex items-center gap-3 text-[#7A5F3A]">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
                <p className="type-label">The Experience</p>
              </div>
              <h2 className="type-display text-[#1A1A1A]">
                What you carry home from this journey.
              </h2>
              <p className="text-base leading-relaxed text-[#595651]">
                {tour.outcomeSummary}
              </p>

              <ul className="space-y-4 border-t border-[#E8E2D8] pt-7 text-base text-[#1A1A1A]">
                {tour.whatYouLeaveWith.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B89B72]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-l-2 border-[#B89B72] pl-5 text-sm leading-relaxed text-[#595651]">
                <strong className="font-medium text-[#1A1A1A]">
                  Ideal for:{' '}
                </strong>
                {tour.idealFor}
              </div>

              {tour.slug === 'nairobi-matatu-culture' && (
                <div className="pt-4">
                  <div className="h-[220px] overflow-hidden rounded-[4px] bg-[#1A1A1A]">
                    <MatatuSculpture3DCanvas />
                  </div>
                  <p className="mt-2.5 text-xs text-[#595651]">
                    Interactive 3D kinetic matatu sculpture · Move pointer to
                    inspect angles
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-[4px] bg-[#183D35] p-8 text-[#F8F7F4] sm:p-10 lg:col-span-5">
              <div className="space-y-6">
                <p className="type-label text-[#D5BE9B]">Guide Inclusions</p>
                <h2 className="type-heading text-[#F8F7F4]">What’s Included</h2>
                <ul className="space-y-3.5 border-t border-[#F8F7F4]/15 pt-6 text-sm leading-relaxed text-[#F8F7F4]/88">
                  {tour.included.map((item) => (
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

              <div className="mt-10 flex items-start gap-3 border-t border-[#F8F7F4]/15 pt-6 text-xs leading-relaxed text-[#F8F7F4]/78">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                  aria-hidden="true"
                />
                <p>{tour.pleaseNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stop-by-Stop Chapters */}
      <section className="section-space-compact bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="mb-12 max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Along the Route</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              Chapters on this walk.
            </h2>
            <p className="text-sm leading-relaxed text-[#595651]">
              Each chapter opens with the atmosphere you experience on foot—with
              full historical notes ready whenever you choose to read deeper.
            </p>
          </div>
          <LandmarkAccordionList chapters={stops} />
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="tour-pricing"
        className="section-space-compact bg-[#F8F7F4] text-[#1A1A1A]"
      >
        <div className="editorial-container">
          <div className="mb-12 max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Compose Your Booking</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              Estimate your {tour.name}.
            </h2>
            <p className="text-sm leading-relaxed text-[#595651]">
              Choose your guest mix and preferred window—your WhatsApp inquiry
              opens pre-filled with your exact estimate.
            </p>
          </div>
          <PricingEstimator initialSlug={tour.slug} />
        </div>
      </section>
    </>
  );
}
