import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { SAFARI_PACKAGES, SAFARI_PROMISES } from '@/data/safaris';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Our Story & African Safari Specialists',
  description:
    'Meet Urban 2 World: Nairobi-based African safari specialists designing private, tailor-made wildlife and beach journeys across East and Southern Africa.',
  alternates: {
    canonical: '/about',
  },
  ...getSocialMetadata({
    title: 'Our Story | Urban 2 World',
    description:
      'Discover how Urban 2 World crafts private, custom-paced African safaris across Kenya, Uganda, Tanzania, Botswana, Namibia, and South Africa.',
    path: '/about',
    image: {
      url: IMAGE_CONTENT.safariKenyaSamburu.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.safariKenyaSamburu.alt,
    },
  }),
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Story', path: '/about' },
        ])}
      />

      {/* Dark Editorial Hero */}
      <section className="bg-[#1A1A1A] pb-16 pt-28 text-[#F8F7F4] sm:pb-28 sm:pt-40">
        <div className="editorial-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <h1 className="type-display text-[#F8F7F4]">
                Private safaris designed from Africa, with care.
              </h1>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#F8F7F4]/82 sm:text-lg">
                Rooted in Nairobi, Urban 2 World designs private, unhurried
                safaris and coastal retreats across Kenya, Uganda, Tanzania,
                Botswana, Namibia, and South Africa—pairing authentic bush
                expertise with transparent seasonal pricing.
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <BookButton label="Request Travel Proposal" variant="ivory" />
                <Link
                  href="/safaris"
                  className="editorial-link min-h-[44px] py-2 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/90 hover:text-[#D5BE9B]"
                >
                  <span>Browse All {SAFARI_PACKAGES.length} Safaris</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#262523]">
                <Image
                  src={IMAGE_CONTENT.safariKenyaSamburu.src}
                  alt={IMAGE_CONTENT.safariKenyaSamburu.alt}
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

      {/* Guiding Principles */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <Reveal className="max-w-2xl space-y-4">
            <h2 className="type-display text-[#1A1A1A]">
              Private vehicles, local guides, and complete peace of mind.
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-[#595651]">
              On a private safari, your schedule belongs to you—linger beside a
              lion pride at sunrise, choose the lodges that suit your style, and
              let our team handle every permit, transfer, and bush flight.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 border-t border-[#E8E2D8] pt-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:pt-12">
            {SAFARI_PROMISES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="space-y-3">
                <h3 className="type-subhead text-[#1A1A1A]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#595651]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Photographic Diptych */}
      <section className="section-space bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <Reveal className="space-y-3 lg:col-span-7">
              <ParallaxFrame className="aspect-[16/10] w-full rounded-[4px] bg-[#1A1A1A]">
                <Image
                  src={IMAGE_CONTENT.safariBotswanaOkavango.src}
                  alt={IMAGE_CONTENT.safariBotswanaOkavango.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                  loading="lazy"
                />
              </ParallaxFrame>
              <p className="text-xs text-[#595651]">
                Okavango Delta, Botswana — fly-in waterways and secluded camps.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="space-y-3 lg:col-span-5">
              <ParallaxFrame className="aspect-[4/4.2] w-full rounded-[4px] bg-[#1A1A1A] sm:aspect-[4/4.6]">
                <Image
                  src={IMAGE_CONTENT.safariNamibiaSossusvlei.src}
                  alt={IMAGE_CONTENT.safariNamibiaSossusvlei.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  loading="lazy"
                />
              </ParallaxFrame>
              <p className="text-xs text-[#595651]">
                Deadvlei &amp; Sossusvlei, Namibia — sculptural dunes at dawn.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
