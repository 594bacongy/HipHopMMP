'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { abstractContent } from '@/data/abstractContent';

export function InterviewsSection() {
  return (
    <section id="interviews" aria-labelledby="interviews-heading" className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#E14B73]">{abstractContent.projectTitle}</p>
            <h2 id="interviews-heading" className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl">
              Interviews
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="font-editorial border-l-4 border-[#E14B73] bg-[#1C1A1E] px-6 py-6 text-2xl leading-snug text-[#F4F0EB] sm:text-3xl">
              {abstractContent.abstract[3]}
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-end border-t border-[#302A30] pt-8">
          <a href="#education" className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73]">
            <span>{abstractContent.courseTitle}</span>
            <ArrowRight className="h-4 w-4 text-[#E14B73]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
