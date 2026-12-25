'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { DISCOVER_AFRICA_PILLARS } from '@/data/safaris';
import { useBooking } from '@/components/booking/BookingContext';
import { usePrefersReducedMotion } from '@/lib/useMediaQuery';

const SECONDARY_NAV_ITEMS = [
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
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const discoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !discoverOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setDiscoverOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, discoverOpen]);

  useEffect(() => {
    if (!discoverOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (
        discoverRef.current &&
        event.target instanceof Node &&
        !discoverRef.current.contains(event.target)
      ) {
        setDiscoverOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [discoverOpen]);

  const solidHeader = scrolled || mobileOpen;
  const safarisActive = pathname.startsWith('/safaris');
  const discoverActive = DISCOVER_AFRICA_PILLARS.some(
    (pillar) => pillar.href !== '/safaris' && pathname.startsWith(pillar.href)
  );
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
      <div className="editorial-container flex h-18 items-center justify-between sm:h-20">
        <Link
          href="/"
          onClick={() => {
            setMobileOpen(false);
            setDiscoverOpen(false);
          }}
          className="group inline-flex min-h-[44px] items-center py-2 transition-opacity duration-300 hover:opacity-80"
          translate="no"
        >
          <span className="whitespace-nowrap font-serif text-[1.12rem] font-medium tracking-[0.14em] uppercase [font-variant-numeric:lining-nums] sm:text-[1.32rem] sm:tracking-[0.16em]">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          <Link
            href="/safaris"
            aria-current={safarisActive ? 'page' : undefined}
            onClick={() => setDiscoverOpen(false)}
            className={`editorial-link whitespace-nowrap py-2 text-[0.84rem] font-medium tracking-[0.06em] transition-colors duration-300 ${
              solidHeader
                ? safarisActive
                  ? 'text-[#183D35]'
                  : 'text-[#1A1A1A]/85 hover:text-[#183D35]'
                : safarisActive
                  ? 'text-[#F8F7F4]'
                  : 'text-[#F8F7F4]/90 hover:text-[#F8F7F4]'
            }`}
          >
            Safaris
          </Link>

          <div ref={discoverRef} className="relative">
            <button
              type="button"
              aria-expanded={discoverOpen}
              aria-controls="desktop-discover-menu"
              onClick={() => setDiscoverOpen((open) => !open)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap py-2 text-[0.84rem] font-medium tracking-[0.06em] transition-colors duration-300 ${
                solidHeader
                  ? discoverActive || discoverOpen
                    ? 'text-[#183D35]'
                    : 'text-[#1A1A1A]/85 hover:text-[#183D35]'
                  : discoverActive || discoverOpen
                    ? 'text-[#F8F7F4]'
                    : 'text-[#F8F7F4]/90 hover:text-[#F8F7F4]'
              }`}
            >
              <span>Discover Africa</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  discoverOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {discoverOpen && (
                <motion.div
                  id="desktop-discover-menu"
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full mt-3 w-[340px] rounded-[4px] border border-[#1A1A1A]/14 bg-[#F8F7F4] p-2 text-[#1A1A1A] shadow-xl"
                >
                  {DISCOVER_AFRICA_PILLARS.map((pillar) => {
                    const isCurrent = pathname === pillar.href;
                    return (
                      <Link
                        key={pillar.id}
                        href={pillar.href}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={() => setDiscoverOpen(false)}
                        className={`flex items-center justify-between gap-3 rounded-[3px] px-3.5 py-2.5 transition-colors hover:bg-[#E8E2D8]/60 ${
                          isCurrent ? 'bg-[#E8E2D8]/70 text-[#183D35]' : ''
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-[#1A1A1A]">
                            {pillar.title}
                          </span>
                          <span className="block text-xs text-[#595651]">
                            {pillar.subtitle}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-[#7A5F3A]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {SECONDARY_NAV_ITEMS.map((item) => {
            const active =
              !item.href.includes('#') && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setDiscoverOpen(false)}
                className={`editorial-link whitespace-nowrap py-2 text-[0.84rem] font-medium tracking-[0.06em] transition-colors duration-300 ${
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
            onClick={() => {
              setDiscoverOpen(false);
              openBooking();
            }}
            className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-[4px] px-4 py-2.5 text-[0.78rem] font-medium tracking-[0.12em] uppercase transition-all duration-400 lg:px-5 ${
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
              setDiscoverOpen(false);
              openBooking();
            }}
            className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-[4px] px-3.5 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-300 ${
              solidHeader
                ? 'bg-[#183D35] text-[#F8F7F4]'
                : 'border border-[#F8F7F4]/60 bg-[#1A1A1A]/40 text-[#F8F7F4] backdrop-blur-xs'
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
                : 'border-[#F8F7F4]/35 bg-[#1A1A1A]/30 text-[#F8F7F4]'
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
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-[#E8E2D8] bg-[#F8F7F4] text-[#1A1A1A] md:hidden"
          >
            <div className="editorial-container py-6">
              <ul className="divide-y divide-[#E8E2D8]">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === '/' ? 'page' : undefined}
                    className={`flex items-center justify-between py-3.5 font-serif text-2xl transition-colors ${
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
                {SECONDARY_NAV_ITEMS.map((item) => {
                  const active =
                    !item.href.includes('#') && pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between py-3.5 font-serif text-2xl transition-colors ${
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

              <div className="mt-6 border-t border-[#E8E2D8] pt-5">
                <p className="type-label mb-3 text-[#7A5F3A]">
                  Discover Africa
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DISCOVER_AFRICA_PILLARS.map((pillar) => {
                    const isCurrent = pathname === pillar.href;
                    return (
                      <Link
                        key={pillar.id}
                        href={pillar.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-[4px] border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isCurrent
                            ? 'border-[#183D35] bg-[#183D35] text-[#F8F7F4]'
                            : 'border-[#1A1A1A]/14 bg-[#F8F7F4] text-[#1A1A1A] hover:border-[#183D35]'
                        }`}
                      >
                        <span className="truncate">{pillar.title}</span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isCurrent ? 'text-[#D5BE9B]' : 'text-[#7A5F3A]'
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#E8E2D8] pt-5">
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
