'use client';

import React from 'react';
import { abstractContent } from '@/data/abstractContent';

export function MusicSection() {
  return (
    <section id="music" aria-labelledby="music-heading" className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="border-b border-[#302A30] pb-10">
          <h2 id="music-heading" className="font-display mt-4 text-3xl leading-[1.12] font-bold tracking-tight text-[#F4F0EB] sm:text-5xl">
            Music analysis:
          </h2>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {abstractContent.musicAnalysis.map((item) => (
            <article key={item.title} className="border-l-2 border-[#9B123D] bg-[#1C1A1E] p-6">
              <h3 className="font-display text-2xl font-semibold text-[#F4F0EB]">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-[#B8B2B7]">({item.detail})</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
