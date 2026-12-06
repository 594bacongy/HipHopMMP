'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { researchSynthesisData } from '@/data/synthesis';

export function SynthesisSection() {
  const {
    sectionTitle,
    intro,
    preliminaryFindings,
    ongoingNote,
    individualConclusions,
    closingStatement,
  } = researchSynthesisData;

  return (
    <section
      id="synthesis"
      aria-labelledby="synthesis-heading"
      className="border-b border-[#302A30] bg-[#1C1A1E] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E14B73]">
              Research synthesis
            </p>
            <h2
              id="synthesis-heading"
              className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
            >
              {sectionTitle}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B8B2B7]">
              {intro}
            </p>

            <p className="mt-6 border-l-2 border-[#9B123D] pl-4 text-sm leading-relaxed text-[#B8B2B7]">
              {ongoingNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#302A30] border-t border-b border-[#302A30]">
              {preliminaryFindings.map((finding) => (
                <div
                  key={finding.label}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <h3 className="font-medium text-[#F4F0EB] sm:col-span-4">
                    {finding.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8B2B7] sm:col-span-8">
                    {finding.description}
                  </p>
                </div>
              ))}
            </div>

            {individualConclusions.length > 0 && (
              <div className="mt-8 space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#F4F0EB]">
                  Individual group conclusions
                </h3>
                {individualConclusions.map((item) => (
                  <div
                    key={item.contributor}
                    className="border-l border-[#302A30] pl-4"
                  >
                    <p className="font-meta text-xs text-[#E14B73]">
                      {item.contributor}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#B8B2B7]">
                      {item.statement}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Closing editorial statement */}
        <div className="mt-16 border-t border-[#302A30] pt-12 text-center">
          <p className="font-editorial mx-auto max-w-3xl text-3xl leading-snug text-[#F4F0EB] sm:text-4xl">
            &ldquo;{closingStatement}&rdquo;
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="#sources"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
            >
              <span>View our research sources and contributors</span>
              <ArrowRight
                className="h-4 w-4 text-[#E14B73] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
