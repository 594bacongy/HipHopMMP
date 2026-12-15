import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { BackToTop } from '@/components/layout/BackToTop';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { AboutSection } from '@/components/home/AboutSection';
import { MusicSection } from '@/components/music/MusicSection';
import { MediaSection } from '@/components/media/MediaSection';
import { InterviewsSection } from '@/components/interviews/InterviewsSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#101012] text-[#F4F0EB] antialiased">
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <MediaSection />
        <InterviewsSection />
        <MusicSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
