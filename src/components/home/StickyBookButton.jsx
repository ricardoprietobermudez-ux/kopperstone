import React from 'react';
import { CalendarDays } from 'lucide-react';
import { CALENDLY_URL } from '@/lib/booking';

export default function StickyBookButton() {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="fixed bottom-4 left-4 right-4 z-50 sm:hidden inline-flex items-center justify-center gap-2 bg-gold text-navy px-6 py-4 text-sm font-sans uppercase tracking-wide shadow-lg">
      <CalendarDays className="w-4 h-4" /> Book a free consultation
    </a>
  );
}
