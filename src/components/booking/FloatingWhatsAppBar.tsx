'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useBooking } from './BookingContext';

export function FloatingWhatsAppBar() {
  const { openBooking } = useBooking();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4 sm:justify-end sm:px-6">
      <button
        type="button"
        onClick={() => openBooking()}
        className="pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-full border border-amber-400/50 bg-[#171512]/95 px-5 py-3 text-sm font-bold text-[#f6f1e7] shadow-2xl backdrop-blur-md transition-transform hover:scale-[1.02] hover:bg-stone-900"
      >
        <MessageCircle className="h-4 w-4 text-amber-400" aria-hidden="true" />
        <span>Plan My Nairobi Walk</span>
      </button>
    </div>
  );
}
