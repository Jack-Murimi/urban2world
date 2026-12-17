'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useBooking } from './BookingContext';
import { PricingEstimator } from './PricingEstimator';

export function BookingModal() {
  const { isOpen, selectedSlug, closeBooking } = useBooking();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={closeBooking}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-stone-300 bg-[#f6f1e7] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-stone-300/80 pb-4">
          <div>
            <h2
              id="booking-modal-title"
              className="text-2xl font-bold text-stone-900 sm:text-3xl"
            >
              Plan Your Nairobi Walk
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              No payment needed upfront—build your group estimate and confirm directly with a local guide on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            aria-label="Close booking planner"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-200"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <PricingEstimator initialSlug={selectedSlug} compact />
      </div>
    </div>
  );
}
