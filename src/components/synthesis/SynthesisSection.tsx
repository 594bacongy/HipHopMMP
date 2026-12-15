'use client';

import React from 'react';
import { abstractContent } from '@/data/abstractContent';

export function SynthesisSection() {
  return (
    <section id="synthesis" aria-labelledby="synthesis-heading" className="relative border-b border-[#302A30] bg-[#101012] py-16 sm:py-24">
      <span id="conclusion" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#E14B73]">{abstractContent.courseTitle}</p>
            <h2 id="synthesis-heading" className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl">
              {abstractContent.projectTitle}
            </h2>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <p className="text-lg leading-relaxed text-[#F4F0EB]">{abstractContent.abstract[2]}</p>
            <p className="text-base leading-relaxed text-[#B8B2B7]">{abstractContent.abstract[4]}</p>
          </div>
        </div>

        <div className="mt-16 border-t border-[#302A30] pt-12 text-center">
          <p className="font-editorial mx-auto max-w-4xl text-3xl leading-snug text-[#F4F0EB] sm:text-4xl">
            {abstractContent.abstract[5]}
          </p>
        </div>
      </div>
    </section>
  );
}
