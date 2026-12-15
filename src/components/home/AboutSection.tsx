'use client';

import React from 'react';
import { abstractContent } from '@/data/abstractContent';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#E14B73]">{abstractContent.projectTitle}</p>
            <h2 id="about-heading" className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl">
              {abstractContent.courseTitle}
            </h2>
            <div className="font-meta mt-5 space-y-1.5 border-l-2 border-[#302A30] pl-3.5 text-xs leading-relaxed text-[#B8B2B7]">
              <p className="font-medium text-[#F4F0EB]">{abstractContent.authors}</p>
              <p>{abstractContent.date}</p>
              <p>{abstractContent.artist}</p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {abstractContent.abstract.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'text-lg leading-relaxed text-[#F4F0EB] sm:text-xl' : 'text-base leading-relaxed text-[#B8B2B7]'}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
