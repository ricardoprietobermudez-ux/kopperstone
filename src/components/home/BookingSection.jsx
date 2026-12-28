import React, { useEffect } from 'react';
import { CALENDLY_URL, SANTIAGO_PHONE_DISPLAY, SANTIAGO_PHONE_HREF } from '@/lib/booking'; import { Phone } from 'lucide-react';

export default function BookingSection() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);
  return (
    <section id="book" className="bg-navy text-cream py-14">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="gold-overline mb-4">BOOK A FREE CONSULTATION</div>
        <h2 className="font-serif text-3xl md:text-4xl tracking-tight">Start with a kitchen or bathroom you love.</h2>
        <p className="mt-3 mb-8 text-cream/70 text-base font-sans max-w-2xl">Pick a time below. Free 30-minute consultation, online.</p>
        <p className="mb-6 text-cream/70 text-base font-sans">Prefer to talk? Call Santiago at <a href={SANTIAGO_PHONE_HREF} aria-label={`Call Santiago at ${SANTIAGO_PHONE_DISPLAY}`} className="inline-flex items-center gap-1.5 text-gold underline underline-offset-4 hover:text-gold/80 transition-colors"><Phone className="w-4 h-4" />{SANTIAGO_PHONE_DISPLAY}</a></p><div className="calendly-inline-widget bg-white rounded overflow-hidden" data-url={CALENDLY_URL} style={{ minWidth: '320px', height: '700px' }} />
      </div>
    </section>
  );
}
