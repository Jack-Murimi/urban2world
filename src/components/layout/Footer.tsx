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
    <footer className="border-t border-[#F8F7F4]/10 bg-[#1A1A1A] pb-[env(safe-area-inset-bottom)] text-[#F8F7F4]">
      <div className="editorial-container py-16 lg:py-24">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-5 sm:col-span-2 md:col-span-4">
            <p
              className="font-serif text-2xl font-medium tracking-[0.14em] uppercase [font-variant-numeric:lining-nums] text-[#F8F7F4]"
              translate="no"
            >
              {SITE_CONFIG.brandName}
            </p>
            <p className="max-w-[38ch] text-sm leading-relaxed text-[#F8F7F4]/76">
              Tailor-made private African safaris and Indian Ocean beach
              holidays across Kenya, Uganda, Tanzania, Botswana, Namibia, and
              South Africa.
            </p>
            <p className="text-xs text-[#D5BE9B]">
              Based in Nairobi, Kenya · East &amp; Southern Africa
            </p>
          </div>

          {/* Destinations Column */}
          <div className="space-y-4 md:col-span-2">
            <h2 className="type-label font-sans text-[#D5BE9B]">
              Destinations
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:block sm:space-y-1">
              {SAFARI_DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    href={`/safaris?destination=${dest.id}`}
                    className="editorial-link py-1.5 text-[#F8F7F4]/85 transition-colors hover:text-[#F8F7F4]"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Safaris Column */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="type-label font-sans text-[#D5BE9B]">
              Popular Safaris
            </h2>
            <ul className="space-y-1 text-sm">
              {featuredSafaris.map((safari) => (
                <li key={safari.slug}>
                  <Link
                    href={`/safaris/${safari.slug}`}
                    className="editorial-link py-1.5 text-[#F8F7F4]/85 transition-colors hover:text-[#F8F7F4]"
                  >
                    {safari.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/safaris"
                  className="editorial-link py-1.5 text-[#D5BE9B] transition-colors hover:text-[#F8F7F4]"
                >
                  <span>View All {SAFARI_PACKAGES.length} Safaris</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="type-label font-sans text-[#D5BE9B]">
              Safari Concierge
            </h2>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link py-1.5 font-medium text-[#D5BE9B] transition-colors hover:text-[#F8F7F4]"
                >
                  <span>WhatsApp ({SITE_CONFIG.contact.phoneDisplay})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="editorial-link font-mono-num py-1.5 text-[#F8F7F4]/80 transition-colors hover:text-[#F8F7F4]"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="editorial-link py-1.5 text-[#F8F7F4]/80 transition-colors hover:text-[#F8F7F4]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-6 pt-2 text-xs tracking-[0.12em] uppercase">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link py-2 text-[#F8F7F4]/78 hover:text-[#F8F7F4]"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link py-2 text-[#F8F7F4]/78 hover:text-[#F8F7F4]"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F8F7F4]/12 pt-8 text-xs text-[#F8F7F4]/68 sm:mt-16 sm:flex-row sm:flex-wrap sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Tailor-Made
            African Safaris &amp; Coastal Retreats.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/national-parks"
              className="py-1.5 transition-colors hover:text-[#F8F7F4]"
            >
              National Parks
            </Link>
            <Link
              href="/accommodations"
              className="py-1.5 transition-colors hover:text-[#F8F7F4]"
            >
              Accommodations
            </Link>
            <Link
              href="/activities"
              className="py-1.5 transition-colors hover:text-[#F8F7F4]"
            >
              Activities
            </Link>
            <Link
              href="/great-migration"
              className="py-1.5 transition-colors hover:text-[#F8F7F4]"
            >
              Great Migration
            </Link>
            <Link
              href="/gorilla-trekking"
              className="py-1.5 transition-colors hover:text-[#F8F7F4]"
            >
              Gorilla Trekking
            </Link>
            <Link
              href="/about"
              className="py-1.5 transition-colors hover:text-[#F8F7F4]"
            >
              Our Story
            </Link>
            <Link
              href="/contact"
              className="py-1.5 transition-colors hover:text-[#F8F7F4]"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
