'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { useBooking } from '@/components/booking/BookingContext';
import { usePrefersReducedMotion } from '@/lib/useMediaQuery';

const NAV_ITEMS = [
  { href: '/safaris', label: 'Safaris' },
  { href: '/#destinations', label: 'Destinations' },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const prefersReduced = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const solidHeader = scrolled || mobileOpen;
  const directWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I would like to request a tailor-made African safari proposal.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        solidHeader
          ? 'border-b border-[#E8E2D8] bg-[#F8F7F4]/95 text-[#1A1A1A] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent text-[#F8F7F4]'
      }`}
    >
      <div className="editorial-container flex h-20 items-center justify-between">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-3 py-1 transition-opacity duration-300 hover:opacity-80"
          translate="no"
        >
          <span
            aria-hidden="true"
            className={`inline-block h-2 w-2 rotate-45 transition-colors duration-500 ${
              solidHeader ? 'bg-[#B89B72]' : 'bg-[#D5BE9B]'
            }`}
          />
          <span className="whitespace-nowrap font-serif text-[1.02rem] font-medium tracking-[0.12em] uppercase [font-variant-numeric:lining-nums] sm:text-[1.32rem] sm:tracking-[0.16em]">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              !item.href.includes('#') && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`editorial-link text-[0.84rem] font-medium tracking-[0.06em] transition-colors duration-300 ${
                  solidHeader
                    ? active
                      ? 'text-[#183D35]'
                      : 'text-[#1A1A1A]/85 hover:text-[#183D35]'
                    : active
                      ? 'text-[#F8F7F4]'
                      : 'text-[#F8F7F4]/90 hover:text-[#F8F7F4]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => openBooking()}
            className={`cursor-pointer whitespace-nowrap rounded-[4px] px-5 py-2.5 text-[0.78rem] font-medium tracking-[0.12em] uppercase transition-all duration-400 ${
              solidHeader
                ? 'bg-[#183D35] text-[#F8F7F4] hover:bg-[#112B25]'
                : 'border border-[#F8F7F4]/60 bg-[#F8F7F4]/10 text-[#F8F7F4] backdrop-blur-xs hover:border-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#1A1A1A]'
            }`}
          >
            Plan My Trip
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openBooking();
            }}
            className={`cursor-pointer whitespace-nowrap rounded-[4px] px-3 py-2 text-[0.68rem] font-medium tracking-[0.1em] uppercase transition-colors duration-300 ${
              solidHeader
                ? 'bg-[#183D35] text-[#F8F7F4]'
                : 'border border-[#F8F7F4]/60 bg-[#1A1A1A]/35 text-[#F8F7F4] backdrop-blur-xs'
            }`}
          >
            Plan Trip
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border transition-colors duration-300 ${
              solidHeader
                ? 'border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#E8E2D8]/50'
                : 'border-[#F8F7F4]/35 bg-[#1A1A1A]/25 text-[#F8F7F4]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E8E2D8] bg-[#F8F7F4] text-[#1A1A1A] md:hidden"
          >
            <div className="editorial-container py-8">
              <ul className="divide-y divide-[#E8E2D8]">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === '/' ? 'page' : undefined}
                    className={`flex items-center justify-between py-4 font-serif text-3xl transition-colors ${
                      pathname === '/' ? 'text-[#183D35]' : 'text-[#1A1A1A]'
                    }`}
                  >
                    <span>Home</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#7A5F3A]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => {
                  const active =
                    !item.href.includes('#') && pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between py-4 font-serif text-3xl transition-colors ${
                          active ? 'text-[#183D35]' : 'text-[#1A1A1A]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#7A5F3A]"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 space-y-4 border-t border-[#E8E2D8] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBooking();
                  }}
                  className="w-full cursor-pointer rounded-[4px] bg-[#183D35] px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F7F4] transition-colors hover:bg-[#112B25]"
                >
                  Request Free Safari Proposal
                </button>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#595651]">
                  <span>Nairobi, Kenya · Africa Specialists</span>
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-num text-[#183D35] underline underline-offset-4"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
