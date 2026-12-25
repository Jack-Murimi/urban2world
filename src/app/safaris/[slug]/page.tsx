import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Compass, MapPin, ShieldCheck } from 'lucide-react';
import { SAFARI_PACKAGES } from '@/data/safaris';
import { formatSafariCurrency } from '@/lib/safariProposal';
import { SafariDetailInteractive } from '@/components/safaris/SafariDetailInteractive';
import { SafariTripCustomizer } from '@/components/safaris/SafariTripCustomizer';
import { SafariPackageCard } from '@/components/safaris/SafariPackageCard';
import { getBreadcrumbSchema, getSafariSchema, JsonLd } from '@/components/seo/JsonLd';
import { getSocialMetadata } from '@/lib/socialMetadata';

export function generateStaticParams() {
  return SAFARI_PACKAGES.map((safari) => ({ slug: safari.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const safari = SAFARI_PACKAGES.find((item) => item.slug === slug);
  if (!safari) {
    return { title: 'Safari Itinerary Not Found' };
  }

  return {
    title: safari.seoTitle,
    description: safari.seoDescription,
    alternates: {
      canonical: `/safaris/${safari.slug}`,
    },
    ...getSocialMetadata({
      title: safari.seoTitle,
      description: safari.seoDescription,
      path: `/safaris/${safari.slug}`,
      image: {
        url: safari.heroImage,
        width: safari.heroImageWidth,
        height: safari.heroImageHeight,
        alt: safari.heroAlt,
      },
    }),
  };
}

export default async function SafariDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const safari = SAFARI_PACKAGES.find((item) => item.slug === slug);

  if (!safari) {
    notFound();
  }

  const related = SAFARI_PACKAGES.filter(
    (item) => item.slug !== safari.slug && item.countryId === safari.countryId
  ).slice(0, 3);

  const fallbackRelated =
    related.length > 0
      ? related
      : SAFARI_PACKAGES.filter((item) => item.slug !== safari.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={getSafariSchema(safari)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'African Safaris', path: '/safaris' },
          { name: safari.title, path: `/safaris/${safari.slug}` },
        ])}
      />

      {/* Full-bleed Safari Detail Hero */}
      <section className="relative flex min-h-[70svh] flex-col justify-end overflow-hidden bg-[#1A1A1A] pb-12 pt-28 text-[#F8F7F4] sm:min-h-[76svh] sm:pb-24 sm:pt-36">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={safari.heroImage}
            alt={safari.heroAlt}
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
            href={`/safaris?destination=${safari.countryId}`}
            className="editorial-link mb-6 min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4] sm:mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All {safari.countryName} Safaris</span>
          </Link>

          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-8">
              <h1 className="type-hero text-[#F8F7F4]">{safari.title}</h1>

              <p className="max-w-[58ch] text-base leading-relaxed text-[#F8F7F4]/86 sm:text-lg">
                {safari.summary}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <a
                  href="#customize-this-trip"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-[#F8F7F4] px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors hover:bg-[#E8E2D8]"
                >
                  Customize This Trip
                </a>
                <a
                  href="#seasonal-pricing-heading"
                  className="editorial-link min-h-[44px] py-2 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/90 hover:text-[#D5BE9B]"
                >
                  <span>View Seasonal Pricing</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Architectural Summary Strip */}
            <div className="space-y-5 border-t border-[#F8F7F4]/20 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="font-mono-num text-3xl font-medium text-[#F8F7F4]">
                  From {formatSafariCurrency(safari.priceUsdFrom, 'USD')}
                </p>
                <p className="mt-1 text-xs text-[#D5BE9B]">
                  {safari.countryName} · {safari.days} Days · Per person
                  (excl. flights)
                </p>
              </div>

              <div className="space-y-2.5 border-t border-[#F8F7F4]/16 pt-4 text-xs text-[#F8F7F4]/85">
                <div className="flex items-start gap-2.5">
                  <Compass
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                    aria-hidden="true"
                  />
                  <span>{safari.transportMode}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                    aria-hidden="true"
                  />
                  <span>{safari.routeStops.join(' · ')}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BE9B]"
                    aria-hidden="true"
                  />
                  <span>100% private &amp; customisable to your dates</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Matrix, Inclusions & Day-by-Day Blueprint */}
      <section className="section-space bg-[#F8F7F4] text-[#1A1A1A]">
        <div className="editorial-container">
          <SafariDetailInteractive safari={safari} />
        </div>
      </section>

      {/* Pre-Filled Safari Proposal Studio */}
      <section
        id="customize-this-trip"
        className="section-space bg-[#183D35] text-[#F8F7F4]"
      >
        <div className="editorial-container">
          <div className="mb-8 max-w-2xl space-y-3 sm:mb-12">
            <h2 className="type-display text-[#F8F7F4]">
              Tailor this {safari.days}-day {safari.countryName} safari.
            </h2>
            <p className="max-w-[54ch] text-sm leading-relaxed text-[#F8F7F4]/80">
              Adjust travellers, travel month, accommodation tier, or beach
              extensions—we reply directly with your custom proposal.
            </p>
          </div>

          <SafariTripCustomizer
            initialDestination={safari.countryId}
            initialSafariSlug={safari.slug}
          />
        </div>
      </section>

      {/* Related Safaris */}
      <section className="section-space-compact bg-[#E8E2D8] text-[#1A1A1A]">
        <div className="editorial-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <h2 className="type-display text-[#1A1A1A]">
              More {safari.countryName} &amp; African safaris.
            </h2>
            <Link
              href="/safaris"
              className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#183D35]"
            >
              <span>View All {SAFARI_PACKAGES.length} Itineraries</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((item) => (
              <SafariPackageCard key={item.slug} safari={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
