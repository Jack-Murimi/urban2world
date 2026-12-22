'use client';

import React from 'react';
import { useBooking } from './BookingContext';

interface BookButtonProps {
  tourSlug?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'dark' | 'ivory';
  className?: string;
}

export function BookButton({
  tourSlug,
  label = 'Plan Your Safari',
  variant = 'primary',
  className = '',
}: BookButtonProps) {
  const { openBooking } = useBooking();

  const variantClasses =
    variant === 'ivory'
      ? 'bg-[#F8F7F4] text-[#1A1A1A] hover:bg-[#E8E2D8]'
      : variant === 'dark'
        ? 'bg-[#1A1A1A] text-[#F8F7F4] hover:bg-[#183D35]'
        : variant === 'secondary'
          ? 'border border-[#F8F7F4]/55 bg-transparent text-[#F8F7F4] hover:border-[#F8F7F4] hover:bg-[#F8F7F4]/10'
          : 'bg-[#183D35] text-[#F8F7F4] hover:bg-[#112B25]';

  return (
    <button
      type="button"
      onClick={() => openBooking(tourSlug)}
      className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[4px] px-7 py-3.5 text-[0.78rem] font-medium tracking-[0.14em] uppercase transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${variantClasses} ${className}`}
    >
      {label}
    </button>
  );
}
