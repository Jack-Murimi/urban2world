'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { TOUR_EXPERIENCES } from '@/data/tours';

interface BookingContextValue {
  isOpen: boolean;
  selectedSlug: string;
  openBooking: (tourSlug?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider.');
  }

  return context;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    TOUR_EXPERIENCES[0].slug
  );

  const openBooking = useCallback((tourSlug?: string) => {
    const nextSlug =
      tourSlug && TOUR_EXPERIENCES.some((tour) => tour.slug === tourSlug)
        ? tourSlug
        : TOUR_EXPERIENCES[0].slug;

    setSelectedSlug(nextSlug);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isOpen, selectedSlug, openBooking, closeBooking }),
    [isOpen, selectedSlug, openBooking, closeBooking]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}
