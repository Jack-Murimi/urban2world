import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { TOUR_EXPERIENCES } from '@/data/tours';

export function Footer() {
  const quickWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I would like to ask about booking a Nairobi walking tour.'
  );

  return (
    <footer className="border-t border-stone-800 bg-[#0e0d0b] text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="space-y-4 md:col-span-5">
          <p className="font-serif text-2xl font-bold text-[#f6f1e7]" translate="no">
            {SITE_CONFIG.brandName}
          </p>
          <p className="max-w-md text-sm leading-relaxed text-stone-300">
            Experiencing Nairobi like a local. Intimate, safe, story-driven walking
            experiences across Kenya’s capital—turning unfamiliar streets into memories
            you carry home.
          </p>
          <p className="font-mono-num flex items-center gap-2 text-xs text-amber-400">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Nairobi CBD, Kenya · {SITE_CONFIG.coordinates.lat.toFixed(4)}° S,{' '}
              {SITE_CONFIG.coordinates.lng.toFixed(4)}° E
            </span>
          </p>
        </div>

        <div className="space-y-3 md:col-span-3">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-stone-400">
            Experiences
          </h2>
          <ul className="space-y-2.5 text-sm">
            {TOUR_EXPERIENCES.map((tour) => (
              <li key={tour.slug}>
                <Link
                  href={`/tours/${tour.slug}`}
                  className="text-stone-200 transition-colors hover:text-amber-300"
                >
                  {tour.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/tours"
                className="text-amber-400 transition-colors hover:text-amber-300"
              >
                Compare All Experiences
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 md:col-span-4">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-stone-400">
            Connect With Your Local Guide
          </h2>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-amber-400 transition-colors hover:text-amber-300"
              >
                <span>Message on WhatsApp ({SITE_CONFIG.contact.phoneDisplay})</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 text-stone-200 transition-colors hover:text-amber-300"
              >
                <Phone className="h-4 w-4 text-stone-400" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="inline-flex items-center gap-2 text-stone-200 transition-colors hover:text-amber-300"
              >
                <Mail className="h-4 w-4 text-stone-400" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </li>
            <li className="flex items-center gap-4 pt-1">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-300 underline underline-offset-4 hover:text-amber-300"
              >
                Instagram ({SITE_CONFIG.contact.instagramHandle})
              </a>
              <a
                href={SITE_CONFIG.contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-300 underline underline-offset-4 hover:text-amber-300"
              >
                TikTok ({SITE_CONFIG.contact.tiktokHandle})
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800/80 px-4 py-5 text-center text-xs text-stone-400 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Experiencing Nairobi Like a Local.
          </p>
          <div className="flex gap-5">
            <Link href="/about" className="hover:text-stone-200">
              Our Story & Safety
            </Link>
            <Link href="/contact" className="hover:text-stone-200">
              Booking & Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
