'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { TOUR_EXPERIENCES } from '@/data/tours';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';

interface BookingContextValue {
  isOpen: boolean;
  selectedSlug: string;
  openBooking: (tourSlug?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue>({
  isOpen: false,
  selectedSlug: TOUR_EXPERIENCES[0].slug,
  openBooking: () => {},
  closeBooking: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string>(TOUR_EXPERIENCES[0].slug);
  const { stopScroll, startScroll } = useSmoothScroll();

  const openBooking = useCallback(
    (tourSlug?: string) => {
      if (tourSlug) {
        setSelectedSlug(tourSlug);
      }
      setIsOpen(true);
      stopScroll();
    },
    [stopScroll]
  );

  const closeBooking = useCallback(() => {
    setIsOpen(false);
    startScroll();
  }, [startScroll]);

  return (
    <BookingContext.Provider value={{ isOpen, selectedSlug, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}
