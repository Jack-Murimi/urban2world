'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useBooking } from './BookingContext';
import { PricingEstimator } from './PricingEstimator';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';

export function BookingModal() {
  const { isOpen, selectedSlug, closeBooking } = useBooking();
  const { stopScroll, startScroll } = useSmoothScroll();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    stopScroll();

    if (!dialog.open) {
      dialog.showModal();
    }
    dialog.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = previousOverflow;
      startScroll();
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    };
  }, [isOpen, startScroll, stopScroll]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={isOpen ? 'booking-modal-title' : undefined}
      aria-describedby={isOpen ? 'booking-modal-description' : undefined}
      aria-modal={isOpen ? true : undefined}
      tabIndex={-1}
      className="fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-stone-950/80 p-4 text-stone-900 backdrop-blur-sm focus:outline-none"
      style={{ display: isOpen ? 'flex' : 'none' }}
      onCancel={(event) => {
        event.preventDefault();
        closeBooking();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeBooking();
      }}
    >
      {isOpen && (
        <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-stone-300 bg-[#f6f1e7] p-6 shadow-2xl sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4 border-b border-stone-300/80 pb-4">
            <div>
              <h2
                id="booking-modal-title"
                className="text-2xl font-bold text-stone-900 sm:text-3xl"
              >
                Plan Your Nairobi Walk
              </h2>
              <p
                id="booking-modal-description"
                className="mt-1 text-sm leading-relaxed text-stone-600"
              >
                No payment needed upfront—build your group estimate and confirm
                directly with a local guide on WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={closeBooking}
              aria-label="Close booking planner"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-200"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <PricingEstimator initialSlug={selectedSlug} compact />
        </div>
      )}
    </dialog>
  );
}
