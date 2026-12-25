import type { Metadata } from 'next';
import Image from 'next/image';
import { Check } from 'lucide-react';
import {
  GORILLA_PACKING_ESSENTIALS,
  GORILLA_TREKKING_SECTORS,
} from '@/data/discoverAfrica';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { SAFARI_PACKAGES } from '@/data/safaris';
import { SafariPackageCard } from '@/components/safaris/SafariPackageCard';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { DiscoverCategoryBar } from '@/components/safaris/DiscoverCategoryBar';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Uganda Gorilla Trekking — Bwindi Permits & Guide',
  description:
    'Everything you need to plan mountain gorilla trekking in Uganda’s Bwindi Impenetrable Forest—sectors, trekking duration, age requirements, packing checklist, and custom itineraries.',
  alternates: {
    canonical: '/gorilla-trekking',
  },
  ...getSocialMetadata({
    title: 'Uganda Gorilla Trekking | Urban 2 World',
    description:
      'Permit-secured mountain gorilla trekking in Bwindi paired with Kibale chimpanzees and Queen Elizabeth National Park.',
    path: '/gorilla-trekking',
    image: {
      url: IMAGE_CONTENT.safariUgandaGorilla.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.safariUgandaGorilla.alt,
    },
  }),
};

export default function GorillaTrekkingPage() {
  const ugandaSafaris = SAFARI_PACKAGES.filter(
    (pkg) => pkg.countryId === 'uganda'
  );

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gorilla Trekking', path: '/gorilla-trekking' },
        ])}
      />

      <section className="bg-[#1A1A1A] pb-16 pt-28 text-[#F8F7F4] sm:pb-24 sm:pt-40">
        <div className="editorial-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <h1 className="type-display text-[#F8F7F4]">
                Face to face with mountain gorillas in Bwindi.
              </h1>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#F8F7F4]/82 sm:text-lg">
                Step into Uganda’s ancient emerald rainforest with an expert
                tracker and ranger. Permits are strictly capped each day—we
                secure your permits, forest lodges, and private 4×4 routing far
                in advance.
              </p>
              <div className="pt-1">
                <BookButton label="Reserve My Gorilla Trek" variant="ivory" />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#262523]">
                <Image
                  src={IMAGE_CONTENT.safariUgandaGorilla.src}
                  alt={IMAGE_CONTENT.safariUgandaGorilla.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <DiscoverCategoryBar activePath="/gorilla-trekking" />

      {/* Sectors & Packing */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="type-display text-[#1A1A1A]">
              Key primate trekking sectors.
            </h2>
            <div className="divide-y divide-[#E8E2D8] border-y border-[#E8E2D8]">
              {GORILLA_TREKKING_SECTORS.map((sector) => (
                <div key={sector.name} className="space-y-2 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="type-heading text-[#1A1A1A]">
                      {sector.name}
                    </h3>
                    <span className="font-mono-num text-xs text-[#7A5F3A]">
                      {sector.trekDuration}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#595651]">
                    {sector.character}
                  </p>
                  <p className="text-xs text-[#183D35]">
                    Minimum trekking age: {sector.minimumAge} · Maximum 8 guests
                    per gorilla family
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="rounded-[4px] bg-[#183D35] p-6 text-[#F8F7F4] sm:p-8 lg:col-span-5 lg:self-start">
            <h2 className="type-heading text-[#F8F7F4]">What to pack</h2>
            <ul className="mt-5 space-y-3 border-t border-[#F8F7F4]/16 pt-5 text-sm text-[#F8F7F4]/88">
              {GORILLA_PACKING_ESSENTIALS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Uganda Itineraries */}
      <section className="section-space bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container space-y-10">
          <h2 className="type-display text-[#1A1A1A]">
            Uganda gorilla &amp; primate itineraries.
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ugandaSafaris.map((safari) => (
              <SafariPackageCard key={safari.slug} safari={safari} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
