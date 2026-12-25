import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GREAT_MIGRATION_PHASES } from '@/data/discoverAfrica';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { SAFARI_PACKAGES } from '@/data/safaris';
import { SafariPackageCard } from '@/components/safaris/SafariPackageCard';
import { BookButton } from '@/components/booking/BookButton';
import { Reveal } from '@/components/motion/Reveal';
import { DiscoverCategoryBar } from '@/components/safaris/DiscoverCategoryBar';
import { getBreadcrumbSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export const metadata: Metadata = {
  title: 'The Great Migration — Month-by-Month Safari Guide',
  description:
    'Plan your Kenya and Tanzania safari around the Great Wildebeest Migration—from Southern Serengeti calving season (Jan–Mar) to dramatic Mara River crossings (Jul–Oct).',
  alternates: {
    canonical: '/great-migration',
  },
  ...getSocialMetadata({
    title: 'The Great Migration Guide | Urban 2 World',
    description:
      'Month-by-month seasonal guide to following the wildebeest herds across the Serengeti and Masai Mara.',
    path: '/great-migration',
    image: {
      url: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
      width: 1152,
      height: 864,
      alt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
    },
  }),
};

export default function GreatMigrationPage() {
  const migrationPackages = SAFARI_PACKAGES.filter(
    (pkg) =>
      pkg.slug === '9-days-tanzania-epic-mara-river-crossing' ||
      pkg.slug === '10-days-kenya-complete-safari-package' ||
      pkg.slug === '4-days-kenya-masai-mara-exploration'
  );

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Great Migration', path: '/great-migration' },
        ])}
      />

      <section className="bg-[#1A1A1A] pb-16 pt-28 text-[#F8F7F4] sm:pb-24 sm:pt-40">
        <div className="editorial-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <h1 className="type-display text-[#F8F7F4]">
                Follow the Great Wildebeest Migration.
              </h1>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#F8F7F4]/82 sm:text-lg">
                Each year, nearly two million wildebeest, zebras, and gazelles
                complete a continuous circuit between Tanzania’s Serengeti and
                Kenya’s Masai Mara. Timing the right region makes every game
                drive extraordinary.
              </p>
              <div className="pt-1">
                <BookButton label="Plan My Migration Safari" variant="ivory" />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#262523]">
                <Image
                  src={IMAGE_CONTENT.safariTanzaniaSerengeti.src}
                  alt={IMAGE_CONTENT.safariTanzaniaSerengeti.alt}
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

      <DiscoverCategoryBar activePath="/great-migration" />

      {/* Month-by-Month Timeline */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="type-display text-[#1A1A1A]">
              Where to be, season by season.
            </h2>
          </Reveal>

          <ol className="divide-y divide-[#1A1A1A]/14 border-y border-[#1A1A1A]/14">
            {GREAT_MIGRATION_PHASES.map((phase) => (
              <li
                key={phase.months}
                className="grid gap-4 py-8 md:grid-cols-12 md:gap-10"
              >
                <div className="space-y-1 md:col-span-4">
                  <p className="font-mono-num text-xs font-medium tracking-[0.14em] uppercase text-[#7A5F3A]">
                    {phase.months}
                  </p>
                  <p className="text-sm text-[#595651]">{phase.region}</p>
                </div>
                <div className="space-y-2.5 md:col-span-8">
                  <h3 className="type-heading text-[#1A1A1A]">{phase.title}</h3>
                  <p className="max-w-[58ch] text-sm leading-relaxed text-[#595651] sm:text-base">
                    {phase.description}
                  </p>
                  <Link
                    href={`/safaris/${phase.recommendedSafariSlug}`}
                    className="editorial-link inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35] hover:text-[#1A1A1A]"
                  >
                    <span>Explore Recommended Itinerary</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Recommended Migration Safaris */}
      <section className="section-space bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container space-y-10">
          <h2 className="type-display text-[#1A1A1A]">
            Featured Migration itineraries.
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {migrationPackages.map((safari) => (
              <SafariPackageCard key={safari.slug} safari={safari} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
