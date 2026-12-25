import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NATIONAL_PARKS_GUIDE } from '@/data/discoverAfrica';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { SAFARI_PACKAGES } from '@/data/safaris';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { DiscoverCategoryBar } from '@/components/safaris/DiscoverCategoryBar';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'African National Parks & Reserves',
  description:
    'Explore twelve iconic national parks and conservancies across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa with best visiting seasons and signature wildlife.',
  alternates: {
    canonical: '/national-parks',
  },
  ...getSocialMetadata({
    title: 'African National Parks | Urban 2 World',
    description:
      'Compare Masai Mara, Amboseli, Samburu, Serengeti, Ngorongoro, Bwindi, Okavango Delta, Etosha, Sossusvlei, and Kruger National Park.',
    path: '/national-parks',
    image: {
      url: IMAGE_CONTENT.safariKenyaMara.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.safariKenyaMara.alt,
    },
  }),
};

export default function NationalParksPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'National Parks', path: '/national-parks' },
        ])}
      />

      {/* Dark Editorial Hero */}
      <section className="bg-[#1A1A1A] pb-16 pt-28 text-[#F8F7F4] sm:pb-24 sm:pt-40">
        <div className="editorial-container">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <h1 className="type-display text-[#F8F7F4]">
                Iconic national parks &amp; wild sanctuaries.
              </h1>
              <p className="max-w-[56ch] text-base leading-relaxed text-[#F8F7F4]/82 sm:text-lg">
                From East Africa’s Big Five savannahs and misty gorilla forests
                to Southern Africa’s delta waterways and crimson deserts—each
                reserve brings a distinct landscape, wildlife cast, and ideal
                travel window.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <BookButton label="Plan My Park Route" variant="ivory" />
              <Link
                href="/safaris"
                className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4]"
              >
                <span>Browse All {SAFARI_PACKAGES.length} Safaris</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DiscoverCategoryBar activePath="/national-parks" />

      {/* Parks Editorial Grid */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {NATIONAL_PARKS_GUIDE.map((park, index) => (
              <Reveal key={park.id} delay={(index % 3) * 0.04}>
                <article className="flex h-full flex-col space-y-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#1A1A1A]">
                    <Image
                      src={park.image}
                      alt={park.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="editorial-photo object-cover"
                      loading={index < 3 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <div className="flex flex-1 flex-col space-y-2.5 border-b border-[#E8E2D8] pb-5">
                    <div className="flex items-baseline justify-between gap-2 text-xs text-[#7A5F3A]">
                      <span className="font-medium tracking-[0.1em] uppercase">
                        {park.countryName}
                      </span>
                      <span className="text-[#595651]">{park.region}</span>
                    </div>
                    <h2 className="type-heading text-[#1A1A1A]">{park.name}</h2>
                    <p className="text-sm leading-relaxed text-[#595651]">
                      {park.description}
                    </p>
                    <dl className="mt-auto space-y-1.5 pt-3 text-xs">
                      <div className="flex gap-2">
                        <dt className="shrink-0 font-medium text-[#1A1A1A]">
                          Best time:
                        </dt>
                        <dd className="text-[#595651]">{park.bestMonths}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="shrink-0 font-medium text-[#1A1A1A]">
                          Highlights:
                        </dt>
                        <dd className="text-[#595651]">
                          {park.signatureWildlife}
                        </dd>
                      </div>
                    </dl>
                    <Link
                      href={`/safaris?destination=${park.countryId}`}
                      className="editorial-link mt-2 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
                    >
                      <span>View {park.countryName} Safaris</span>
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
