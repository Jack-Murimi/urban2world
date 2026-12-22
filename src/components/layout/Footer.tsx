import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { SAFARI_DESTINATIONS, SAFARI_PACKAGES } from '@/data/safaris';

export function Footer() {
  const quickWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I would like to request a tailor-made African safari proposal.'
  );

  const featuredSafaris = SAFARI_PACKAGES.filter((s) => s.featuredOnHome).slice(
    0,
    5
  );

  return (
    <footer className="border-t border-[#F8F7F4]/10 bg-[#1A1A1A] text-[#F8F7F4]">
      <div className="editorial-container py-20 lg:py-24">
        <div className="grid gap-14 md:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-6 md:col-span-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rotate-45 bg-[#B89B72]"
              />
              <p
                className="font-serif text-2xl font-medium tracking-[0.14em] uppercase [font-variant-numeric:lining-nums] text-[#F8F7F4]"
                translate="no"
              >
                {SITE_CONFIG.brandName}
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#F8F7F4]/72">
              Tailor-made private African safaris and Indian Ocean beach
              holidays across Kenya, Uganda, Tanzania, Botswana, Namibia, and
              South Africa.
            </p>
            <p className="type-label text-[#D5BE9B]">
              Based in Nairobi, Kenya · Designing Across Africa
            </p>
          </div>

          {/* Destinations Column */}
          <div className="space-y-5 md:col-span-2">
            <h2 className="type-label font-sans text-[#D5BE9B]">
              Destinations
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SAFARI_DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    href={`/safaris?destination=${dest.id}`}
                    className="editorial-link text-[#F8F7F4]/85 transition-colors hover:text-[#F8F7F4]"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Safaris Column */}
          <div className="space-y-5 md:col-span-3">
            <h2 className="type-label font-sans text-[#D5BE9B]">
              Popular Safaris
            </h2>
            <ul className="space-y-2.5 text-sm">
              {featuredSafaris.map((safari) => (
                <li key={safari.slug}>
                  <Link
                    href={`/safaris/${safari.slug}`}
                    className="editorial-link text-[#F8F7F4]/85 transition-colors hover:text-[#F8F7F4]"
                  >
                    {safari.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/safaris"
                  className="editorial-link text-[#D5BE9B] transition-colors hover:text-[#F8F7F4]"
                >
                  <span>View All 19 Safaris</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="space-y-5 md:col-span-3">
            <h2 className="type-label font-sans text-[#D5BE9B]">
              Safari Concierge
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-medium text-[#D5BE9B] transition-colors hover:text-[#F8F7F4]"
                >
                  <span>WhatsApp ({SITE_CONFIG.contact.phoneDisplay})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="editorial-link font-mono-num text-[#F8F7F4]/80 transition-colors hover:text-[#F8F7F4]"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="editorial-link text-[#F8F7F4]/80 transition-colors hover:text-[#F8F7F4]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-6 pt-3 text-xs tracking-[0.12em] uppercase">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#F8F7F4]/75 hover:text-[#F8F7F4]"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#F8F7F4]/75 hover:text-[#F8F7F4]"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#F8F7F4]/12 pt-8 text-xs text-[#F8F7F4]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Tailor-Made
            African Safaris &amp; Coastal Retreats.
          </p>
          <div className="flex items-center gap-8">
            <Link
              href="/about"
              className="transition-colors hover:text-[#F8F7F4]"
            >
              Our Story
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#F8F7F4]"
            >
              Contact &amp; Proposals
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
