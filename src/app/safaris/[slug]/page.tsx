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
      <section className="relative flex min-h-[76svh] flex-col justify-end overflow-hidden bg-[#1A1A1A] pb-16 pt-36 text-[#F8F7F4] sm:pb-24">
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
            className="editorial-link mb-10 text-xs font-medium tracking-[0.14em] uppercase text-[#D5BE9B] hover:text-[#F8F7F4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All {safari.countryName} Safaris</span>
          </Link>

          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-[#D5BE9B]">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
                <p className="type-label">
                  {safari.countryName} · {safari.days} Days ·{' '}
                  {safari.highlightTag}
                </p>
              </div>

              <h1 className="type-hero text-[#F8F7F4]">{safari.title}</h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#F8F7F4]/84 sm:text-lg">
                {safari.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#customize-this-trip"
                  className="inline-flex items-center justify-center rounded-[4px] bg-[#F8F7F4] px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors hover:bg-[#E8E2D8]"
                >
                  Customize This Trip
                </a>
                <a
                  href="#seasonal-pricing-heading"
                  className="editorial-link text-[0.78rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4]/90 hover:text-[#D5BE9B]"
                >
                  <span>View Seasonal Pricing</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Architectural Summary Strip */}
            <div className="space-y-5 border-t border-[#F8F7F4]/20 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="type-label text-[#D5BE9B]">Indicative Rate</p>
                <p className="font-mono-num mt-1 text-3xl font-medium text-[#F8F7F4]">
                  From {formatSafariCurrency(safari.priceUsdFrom, 'USD')}
                </p>
                <p className="mt-0.5 text-xs text-[#F8F7F4]/72">
                  Per person · Excludes international flights
                </p>
              </div>

              <div className="space-y-3 border-t border-[#F8F7F4]/16 pt-4 text-xs text-[#F8F7F4]/85">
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
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-[#D5BE9B]">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#B89B72]" />
              <p className="type-label">Request This Trip</p>
            </div>
            <h2 className="type-display text-[#F8F7F4]">
              Tailor this {safari.days}-day {safari.countryName} safari.
            </h2>
            <p className="text-sm leading-relaxed text-[#F8F7F4]/78">
              Adjust travellers, travel month, accommodation tier, or beach
              extensions—we will reply directly with your custom proposal.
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
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="type-label text-[#7A5F3A]">Continue Exploring</p>
              <h2 className="type-display text-[#1A1A1A]">
                More {safari.countryName} &amp; African safaris.
              </h2>
            </div>
            <Link
              href="/safaris"
              className="editorial-link text-xs font-medium tracking-[0.14em] uppercase text-[#183D35]"
            >
              <span>View All 19 Itineraries</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((item) => (
              <SafariPackageCard key={item.slug} safari={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
