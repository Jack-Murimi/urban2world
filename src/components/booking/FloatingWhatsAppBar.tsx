'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useBooking } from './BookingContext';

export function FloatingWhatsAppBar() {
  const { openBooking } = useBooking();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 640);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4 md:hidden">
      <button
        type="button"
        onClick={() => openBooking()}
        className="pointer-events-auto flex cursor-pointer items-center gap-3 rounded-[4px] border border-[#B89B72]/50 bg-[#183D35]/95 px-5 py-3 text-[0.75rem] font-medium tracking-[0.14em] uppercase text-[#F8F7F4] shadow-lg shadow-black/20 backdrop-blur-md transition-all duration-400 hover:-translate-y-0.5 hover:bg-[#112B25]"
      >
        <MessageCircle
          className="h-4 w-4 text-[#D5BE9B]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>Plan My Nairobi Walk</span>
      </button>
    </div>
  );
}
