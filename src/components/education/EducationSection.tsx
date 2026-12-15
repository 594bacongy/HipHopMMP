'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { abstractContent } from '@/data/abstractContent';

export function EducationSection() {
  const iCan = abstractContent.musicAnalysis[0];

  return (
    <section id="education" aria-labelledby="education-heading" className="border-b border-[#302A30] bg-[#1C1A1E] py-16 sm:py-24">
      <span id="pedagogy" className="sr-only" aria-hidden="true" />
      <span id="elements" className="sr-only" aria-hidden="true" />
      <span id="global" className="sr-only" aria-hidden="true" />
      <span id="classroom" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#E14B73]">{abstractContent.courseTitle}</p>
            <h2 id="education-heading" className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl">
              {iCan.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B8B2B7]">({iCan.detail})</p>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <p className="text-lg leading-relaxed text-[#F4F0EB]">{abstractContent.abstract[1]}</p>
            <p className="text-base leading-relaxed text-[#B8B2B7]">{abstractContent.abstract[5]}</p>
          </div>
        </div>

        <div className="mt-12 flex justify-end border-t border-[#302A30] pt-8">
          <a href="#synthesis" className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73]">
            <span>{abstractContent.projectTitle}</span>
            <ArrowRight className="h-4 w-4 text-[#E14B73]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
