import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { HeartHandshake, MapPinned, Shield, Sparkles } from 'lucide-react';
import { BookButton } from '@/components/booking/BookButton';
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

      <section className="bg-[#0e0d0b] py-16 text-[#f6f1e7] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-sm font-semibold text-amber-400">
              Our Philosophy — Urban 2 World
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              Nairobi isn’t a layover. It’s a living story waiting to welcome you.
            </h1>
            <p className="text-base leading-relaxed text-stone-300 sm:text-lg">
              Too many visitors land in Nairobi and rush straight to a national park
              without ever feeling the city’s pulse—or feeling confident enough to walk its
              historic streets. Urban 2 World exists to change that feeling from your very
              first step.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <BookButton label="Walk With Our Guides" variant="primary" />
              <Link
                href="/tours"
                className="inline-flex items-center justify-center rounded-xl border border-stone-600 px-5 py-3.5 text-sm font-semibold text-stone-200 hover:border-amber-400 hover:text-amber-300"
              >
                Explore All Tours
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-stone-700/70 shadow-2xl">
                <Image
                  src={IMAGE_CONTENT.localGuide.src}
                  alt={IMAGE_CONTENT.localGuide.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-stone-400">
                {IMAGE_CONTENT.localGuide.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f1e7] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              How we plan each walk
            </h2>
            <p className="mt-3 text-base text-stone-700">
              Our commitment blends real Kenyan hospitality with thoughtful urban planning.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-stone-300/80 bg-white p-6">
              <Shield className="h-6 w-6 text-emerald-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-stone-900">
                Daylight Route Planning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Routes and stops are selected in advance. Guides should review current
                conditions, road crossings, and pacing with guests before departure.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-300/80 bg-white p-6">
              <HeartHandshake className="h-6 w-6 text-amber-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-stone-900">
                Storytelling Over Lectures
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                We connect 1899 railway roots, Wangari Maathai’s green stand, and modern
                street culture into one living narrative.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-300/80 bg-white p-6">
              <MapPinned className="h-6 w-6 text-amber-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-stone-900">
                Honest, Upfront Clarity
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Transparent KSh rates for citizens, students, and international visitors—plus
                clear ticket estimates before you book.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-300/80 bg-white p-6">
              <Sparkles className="h-6 w-6 text-orange-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-stone-900">
                Memories You Carry Home
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Scenic photo pauses at KICC, monuments, and galleries so you bring home
                real portraits—not blurry bus windows.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
