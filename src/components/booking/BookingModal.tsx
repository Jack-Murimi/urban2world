'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useBooking } from './BookingContext';
import { SafariTripCustomizer } from '@/components/safaris/SafariTripCustomizer';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';
import { SAFARI_PACKAGES } from '@/data/safaris';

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

  const matchedSafari = selectedSlug
    ? SAFARI_PACKAGES.find((item) => item.slug === selectedSlug)
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={isOpen ? 'booking-modal-title' : undefined}
      aria-describedby={isOpen ? 'booking-modal-description' : undefined}
      aria-modal={isOpen ? true : undefined}
      tabIndex={-1}
      className="fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-[#1A1A1A]/75 p-4 text-[#1A1A1A] backdrop-blur-sm focus:outline-none sm:p-6"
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
        <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-[6px] border border-[#E8E2D8] bg-[#F8F7F4] p-6 shadow-2xl sm:p-10">
          <div className="mb-8 flex items-start justify-between gap-6 border-b border-[#E8E2D8] pb-6">
            <div className="space-y-1.5">
              <p className="type-label text-[#7A5F3A]">
                Tailor-Made Safari Concierge
              </p>
              <h2
                id="booking-modal-title"
                className="type-heading text-[#1A1A1A]"
              >
                Plan Your African Safari
              </h2>
              <p
                id="booking-modal-description"
                className="max-w-xl text-sm leading-relaxed text-[#595651]"
              >
                Completely free, no commitment—share your travellers, season,
                and comfort preferences to receive a custom proposal on
                WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={closeBooking}
              aria-label="Close safari planner"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#1A1A1A]/16 bg-[#F8F7F4] text-[#1A1A1A] transition-colors hover:border-[#183D35] hover:bg-[#E8E2D8]/60"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <SafariTripCustomizer
            initialDestination={matchedSafari?.countryId ?? 'kenya'}
            initialSafariSlug={matchedSafari?.slug ?? ''}
          />
        </div>
      )}
    </dialog>
  );
}
