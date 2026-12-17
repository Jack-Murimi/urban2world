'use client';

import React from 'react';
import { useBooking } from './BookingContext';

interface BookButtonProps {
  tourSlug?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'dark';
  className?: string;
}

export function BookButton({
  tourSlug,
  label = 'Plan Your Walk',
  variant = 'primary',
  className = '',
}: BookButtonProps) {
  const { openBooking } = useBooking();

  const variantClasses =
    variant === 'primary'
      ? 'bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-lg shadow-amber-950/20'
      : variant === 'dark'
        ? 'bg-[#171512] text-[#f6f1e7] hover:bg-stone-800 shadow-md'
        : 'border border-stone-300 bg-white/10 text-white hover:bg-white/20 backdrop-blur-xs';

  return (
    <button
      type="button"
      onClick={() => openBooking(tourSlug)}
      className={`inline-flex cursor-pointer items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold tracking-tight transition-colors sm:text-base ${variantClasses} ${className}`}
    >
      {label}
    </button>
  );
}
