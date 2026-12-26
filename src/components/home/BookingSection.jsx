import React, { useEffect } from 'react';
import { CALENDLY_URL } from '@/lib/booking';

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
        <div className="calendly-inline-widget bg-white rounded overflow-hidden" data-url={CALENDLY_URL} style={{ minWidth: '320px', height: '700px' }} />
      </div>
    </section>
  );
}
