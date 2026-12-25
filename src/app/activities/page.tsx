import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SAFARI_ACTIVITIES_GUIDE } from '@/data/discoverAfrica';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { DiscoverCategoryBar } from '@/components/safaris/DiscoverCategoryBar';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Safari Activities & Experiences Beyond the Game Drive',
  description:
    'Add hot-air balloon flights, mountain gorilla trekking, boat safaris, guided walking safaris, mokoro excursions, dhow cruises, and dune drives to your African itinerary.',
  alternates: {
    canonical: '/activities',
  },
  ...getSocialMetadata({
    title: 'Safari Activities | Urban 2 World',
    description:
      'Discover signature African safari activities across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa.',
    path: '/activities',
    image: {
      url: IMAGE_CONTENT.safariKenyaCoast.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.safariKenyaCoast.alt,
    },
  }),
};

export default function ActivitiesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Activities', path: '/activities' },
        ])}
      />

      <section className="bg-[#1A1A1A] pb-16 pt-28 text-[#F8F7F4] sm:pb-24 sm:pt-40">
        <div className="editorial-container">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <h1 className="type-display text-[#F8F7F4]">
                Unforgettable moments beyond the game drive.
              </h1>
              <p className="max-w-[56ch] text-base leading-relaxed text-[#F8F7F4]/82 sm:text-lg">
                Layer sunrise hot-air balloons, silent canoe glides, guided bush
                walks, gorilla permits, and Indian Ocean dhow sails into any
                private safari blueprint.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <BookButton label="Customize My Activities" variant="ivory" />
            </div>
          </div>
        </div>
      </section>

      <DiscoverCategoryBar activePath="/activities" />

      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {SAFARI_ACTIVITIES_GUIDE.map((activity, index) => (
              <Reveal key={activity.id} delay={(index % 2) * 0.05}>
                <article className="flex h-full flex-col gap-5 border-b border-[#E8E2D8] pb-8 sm:flex-row sm:items-start">
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[4px] bg-[#1A1A1A] sm:w-44">
                    <Image
                      src={activity.image}
                      alt={activity.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 176px"
                      className="editorial-photo object-cover"
                      loading={index < 2 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <div className="flex flex-1 flex-col space-y-2">
                    <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#7A5F3A]">
                      {activity.location}
                    </p>
                    <h2 className="type-heading text-[#1A1A1A]">
                      {activity.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#595651]">
                      {activity.description}
                    </p>
                    <p className="pt-1 text-xs text-[#595651]">
                      <strong className="font-medium text-[#1A1A1A]">
                        Duration:
                      </strong>{' '}
                      {activity.duration} ·{' '}
                      <strong className="font-medium text-[#1A1A1A]">
                        Ideal for:
                      </strong>{' '}
                      {activity.bestFor}
                    </p>
                    <Link
                      href={`/safaris?destination=${activity.destinationId}`}
                      className="editorial-link mt-1 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
                    >
                      <span>See Matching Itineraries</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
