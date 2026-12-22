'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { SAFARI_PACKAGES } from '@/data/safaris';

interface BookingContextValue {
  isOpen: boolean;
  selectedSlug: string;
  openBooking: (safariSlug?: string) => void;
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
    SAFARI_PACKAGES[0].slug
  );

  const openBooking = useCallback((safariSlug?: string) => {
    const nextSlug =
      safariSlug && SAFARI_PACKAGES.some((item) => item.slug === safariSlug)
        ? safariSlug
        : SAFARI_PACKAGES[0].slug;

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
