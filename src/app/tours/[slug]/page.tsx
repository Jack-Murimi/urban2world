import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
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

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0e0d0b] py-14 text-[#f6f1e7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/tours"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-amber-300 hover:text-amber-200"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Experiences</span>
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl">
                {tour.name}
              </h1>
              <p className="text-xl font-medium leading-snug text-amber-200">
                {tour.emotionalHeadline}
              </p>
              <p className="text-base leading-relaxed text-stone-300">
                {tour.whatYouFeel}
              </p>

              <div className="grid gap-3 pt-2 text-sm text-stone-200 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-stone-800 bg-stone-900/70 px-4 py-3">
                  <Clock className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-stone-800 bg-stone-900/70 px-4 py-3">
                  <Users className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{tour.pace}</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-stone-800 bg-stone-900/70 px-4 py-3 sm:col-span-2">
                  <MapPin className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{tour.meetingPoint}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <BookButton
                  tourSlug={tour.slug}
                  label="Reserve on WhatsApp"
                  variant="primary"
                />
                <a
                  href="#tour-pricing"
                  className="inline-flex items-center justify-center rounded-xl border border-stone-600 px-5 py-3.5 text-sm font-semibold text-stone-200 hover:border-amber-400 hover:text-amber-300"
                >
                  Calculate Group Price
                </a>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-stone-700/80 shadow-2xl">
                  <Image
                    src={tour.heroImage}
                    alt={tour.heroAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-stone-400">
                  {tour.heroImageCaption}
                </figcaption>
              </figure>

              {tour.slug === 'nairobi-matatu-culture' && (
                <div className="rounded-2xl border border-stone-800 bg-stone-950/90 p-3">
                  <div className="h-[190px] w-full">
                    <MatatuSculpture3DCanvas />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Outcomes & Inclusions */}
      <section className="bg-[#f6f1e7] py-14 text-stone-900 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-3xl border border-stone-300/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">
              What You Carry Home From This Experience
            </h2>
            <p className="mt-2 text-base text-stone-700">{tour.outcomeSummary}</p>
            <ul className="mt-5 space-y-3">
              {tour.whatYouLeaveWith.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-stone-800">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-[#f6f1e7] p-4 text-sm text-stone-700">
              <strong className="font-semibold text-stone-900">Ideal for: </strong>
              {tour.idealFor}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-stone-300/80 bg-[#171512] p-6 text-stone-100 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold text-white">What’s Included</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-200">
                {tour.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-950/30 p-4 text-xs leading-relaxed text-amber-100">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <p>{tour.pleaseNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stop-by-Stop Stories (Details Second Accordion) */}
      <section className="bg-[#ebe3d3] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Chapters Along This Route
            </h2>
            <p className="mt-2 text-base text-stone-700">
              Every stop starts with the feeling it creates—expand any chapter below when
              you’d like to read the full historical backstory.
            </p>
          </div>
          <LandmarkAccordionList chapters={stops} />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="tour-pricing" className="bg-[#f6f1e7] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Estimate Your {tour.name}
            </h2>
            <p className="mt-2 text-base text-stone-700">
              Pick your guest mix and preferred time—your WhatsApp confirmation opens
              pre-filled with your exact estimate.
            </p>
          </div>
          <PricingEstimator initialSlug={tour.slug} />
        </div>
      </section>
    </>
  );
}
