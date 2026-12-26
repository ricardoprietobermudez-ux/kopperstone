import React from 'react';
import Hero from '@/components/home/Hero';
import BookingSection from '@/components/home/BookingSection';
import StickyBookButton from '@/components/home/StickyBookButton';
import WhoWeAre from '@/components/home/WhoWeAre';
import KitchenTeaser from '@/components/home/KitchenTeaser';
import ProcessSection from '@/components/home/ProcessSection';
import CtaSection from '@/components/home/CtaSection';

export default function Home() {
  return (
    <div>
      <Hero />
      <BookingSection />
      <KitchenTeaser />
      <WhoWeAre />
      <ProcessSection />
      <CtaSection />
      <StickyBookButton />
    </div>
  );
}
