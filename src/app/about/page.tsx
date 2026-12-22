import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { SAFARI_PROMISES } from '@/data/safaris';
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
      <section className="bg-[#1A1A1A] pb-20 pt-36 text-[#F8F7F4] sm:pb-28 sm:pt-44">
        <div className="editorial-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-7 lg:col-span-6">
              <div className="flex items-center gap-3 text-[#D5BE9B]">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
                <p className="type-label">Our Philosophy · Urban 2 World</p>
              </div>
              <h1 className="type-hero text-[#F8F7F4]">
                Private safaris designed from Africa, with care.
              </h1>
              <p className="text-base leading-relaxed text-[#F8F7F4]/80 sm:text-lg">
                Rooted in Nairobi, Urban 2 World designs private, unhurried
                safaris and coastal retreats across Kenya, Uganda, Tanzania,
                Botswana, Namibia, and South Africa—pairing authentic bush
                expertise with transparent seasonal pricing.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <BookButton label="Request Travel Proposal" variant="ivory" />
                <Link
                  href="/safaris"
                  className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/90 hover:text-[#D5BE9B]"
                >
                  <span>Browse All 19 Safaris</span>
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
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Why Travel With Us</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              Private vehicles, local guides, and complete peace of mind.
            </h2>
            <p className="text-base leading-relaxed text-[#595651]">
              On a private safari, your schedule belongs to you—linger beside a
              lion pride at sunrise, choose the lodges that suit your style, and
              let our team handle every permit, transfer, and bush flight.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 border-t border-[#E8E2D8] pt-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {SAFARI_PROMISES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="space-y-4">
                <span className="font-mono-num text-xs tracking-[0.2em] text-[#7A5F3A]">
                  {String(index + 1).padStart(2, '0')}
                </span>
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
            <Reveal className="space-y-4 lg:col-span-7">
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

            <Reveal delay={0.1} className="space-y-4 lg:col-span-5">
              <ParallaxFrame className="aspect-[4/4.6] w-full rounded-[4px] bg-[#1A1A1A]">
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
