import React from 'react';
import Link from 'next/link';
import { DISCOVER_AFRICA_PILLARS } from '@/data/safaris';

interface DiscoverCategoryBarProps {
  activePath: string;
}

export function DiscoverCategoryBar({ activePath }: DiscoverCategoryBarProps) {
  return (
    <div className="border-b border-[#E8E2D8] bg-[#F8F7F4]">
      <div className="editorial-container">
        <nav
          aria-label="Discover Africa sections"
          className="no-scrollbar -mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 py-3.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-4"
        >
          {DISCOVER_AFRICA_PILLARS.map((pillar) => {
            const isActive = activePath === pillar.href;
            return (
              <Link
                key={pillar.id}
                href={pillar.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[4px] border px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                  isActive
                    ? 'border-[#183D35] bg-[#183D35] text-[#F8F7F4]'
                    : 'border-[#1A1A1A]/16 bg-[#F8F7F4] text-[#1A1A1A] hover:border-[#183D35] hover:text-[#183D35]'
                }`}
              >
                {pillar.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
