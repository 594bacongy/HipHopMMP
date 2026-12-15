'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { abstractContent } from '@/data/abstractContent';

export function MusicSection() {
  return (
    <section id="music" aria-labelledby="music-heading" className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="border-b border-[#302A30] pb-10">
          <p className="text-sm font-medium text-[#E14B73]">{abstractContent.projectTitle}</p>
          <h2 id="music-heading" className="font-display mt-4 text-3xl leading-[1.12] font-bold tracking-tight text-[#F4F0EB] sm:text-5xl">
            Music analysis:
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#B8B2B7]">
            {abstractContent.abstract[4]}
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {abstractContent.musicAnalysis.map((item, index) => (
            <article key={item.title} className="border-l-2 border-[#9B123D] bg-[#1C1A1E] p-6">
              <p className="font-meta text-xs text-[#E14B73]">0{index + 1}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[#F4F0EB]">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-[#B8B2B7]">({item.detail})</p>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-end border-t border-[#302A30] pt-8">
          <a href="#media" className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73]">
            <span>Photos and videos</span>
            <ArrowRight className="h-4 w-4 text-[#E14B73]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
