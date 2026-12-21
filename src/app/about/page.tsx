import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'Our Story & Local Nairobi Guides',
  description:
    'Meet Urban 2 World: why we guide travelers on foot through Nairobi’s skyline, parks, freedom monuments, museums, and matatu culture with local context.',
  alternates: {
    canonical: '/about',
  },
  ...getSocialMetadata({
    title: 'Our Story | Urban 2 World',
    description:
      'Discover why Urban 2 World exists: turning Nairobi from a quick layover into the emotional highlight of your Kenya journey.',
    path: '/about',
    image: {
      url: IMAGE_CONTENT.localGuide.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.localGuide.alt,
    },
  }),
};

const PRINCIPLES = [
  {
    title: 'Daylight Route Planning',
    description:
      'Every walking path and matatu route is planned for daylight hours, with your guide briefing you on street crossings, stops, and pacing before departure.',
  },
  {
    title: 'Storytelling Over Lectures',
    description:
      'We connect 1899 railway beginnings, Wangari Maathai’s stand for Uhuru Park, and contemporary street culture into one human narrative.',
  },
  {
    title: 'Honest, Upfront Clarity',
    description:
      'Transparent KSh rates for Kenyan citizens, students, and international visitors—with clear guidance on separate venue tickets before you confirm.',
  },
  {
    title: 'Memories Carried Home',
    description:
      'Unhurried photography pauses across KICC, historic stone avenues, and galleries so you return home with lived perspective—not glass-window glimpses.',
  },
];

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
                Nairobi is not a layover.
              </h1>
              <p className="text-base leading-relaxed text-[#F8F7F4]/80 sm:text-lg">
                Too many travelers touch down in Kenya’s capital and hurry
                straight out of the city without ever feeling its streets,
                architecture, or warmth. Urban 2 World exists to change that
                from your very first step.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <BookButton label="Walk With Our Guides" variant="ivory" />
                <Link
                  href="/tours"
                  className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/90 hover:text-[#D5BE9B]"
                >
                  <span>Explore All Experiences</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#262523]">
                <Image
                  src={IMAGE_CONTENT.localGuide.src}
                  alt={IMAGE_CONTENT.localGuide.alt}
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

      {/* Guiding Principles — Editorial Columns */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <Reveal className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#7A5F3A]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">How We Guide</p>
            </div>
            <h2 className="type-display text-[#1A1A1A]">
              Human, unhurried, and grounded in local care.
            </h2>
            <p className="text-base leading-relaxed text-[#595651]">
              Our walks pair Kenyan hospitality with thoughtful daylight
              navigation so every guest feels oriented, safe, and genuinely
              welcomed.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 border-t border-[#E8E2D8] pt-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {PRINCIPLES.map((item, index) => (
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
                  src={IMAGE_CONTENT.railway.src}
                  alt={IMAGE_CONTENT.railway.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                  loading="lazy"
                />
              </ParallaxFrame>
              <p className="text-xs text-[#595651]">
                Old Nairobi Railway heritage — where the capital began in 1899.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="space-y-4 lg:col-span-5">
              <ParallaxFrame className="aspect-[4/4.6] w-full rounded-[4px] bg-[#1A1A1A]">
                <Image
                  src={IMAGE_CONTENT.museum.src}
                  alt={IMAGE_CONTENT.museum.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  loading="lazy"
                />
              </ParallaxFrame>
              <p className="text-xs text-[#595651]">
                Nairobi Gallery &amp; National Museum — Kenya’s creative archive.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
