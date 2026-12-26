import React from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { CALENDLY_URL, hasCalendly } from '@/lib/booking';

export default function BookingSection() {
  return (
    <section className="bg-navy text-cream py-14">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <div className="gold-overline mb-4">BOOK A FREE CONSULTATION</div>
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight">Start with a kitchen or bathroom you love.</h2>
          <p className="mt-3 text-cream/60 text-base font-sans max-w-2xl">Book a free 30-minute consultation online. Pick a time that works for you and we'll talk through your project, timeline, and next steps.</p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          {hasCalendly ? (
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-gold text-navy px-8 py-4 text-sm font-sans uppercase tracking-wide hover:bg-gold/90 transition-colors">
              <CalendarDays className="w-4 h-4" /> Book a Consultation <ArrowRight className="w-4 h-4" />
            </a>
          ) : (
            <a href="/contact" className="inline-flex items-center gap-3 bg-gold text-navy px-8 py-4 text-sm font-sans uppercase tracking-wide hover:bg-gold/90 transition-colors">
              <CalendarDays className="w-4 h-4" /> Book a Consultation <ArrowRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
