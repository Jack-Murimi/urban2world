'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useBooking } from '@/components/booking/BookingContext';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/tours', label: 'Our Tours' },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-800/70 bg-[#0e0d0b]/90 text-[#f6f1e7] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 font-serif text-xl font-bold tracking-tight text-[#f6f1e7]"
          translate="no"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500 text-xs font-extrabold text-stone-950"
          >
            U2W
          </span>
          <span>{SITE_CONFIG.brandName}</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-amber-400'
                    : 'text-stone-200 hover:text-amber-300'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-400"
          >
            Book on WhatsApp
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-stone-950"
          >
            Book Walk
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-stone-700 text-stone-200"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-stone-800 bg-[#141210] px-4 py-4 md:hidden"
        >
          <ul className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`block rounded-xl px-3.5 py-2.5 text-base font-medium ${
                      active
                        ? 'bg-amber-500/15 text-amber-400'
                        : 'text-stone-200 hover:bg-stone-800/70'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
