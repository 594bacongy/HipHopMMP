'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { interviewSectionData } from '@/data/interviews';

export function InterviewsSection() {
  const { contributor, sectionTitle, intro, statusNote, questions, findings } =
    interviewSectionData;

  return (
    <section
      id="interviews"
      aria-labelledby="interviews-heading"
      className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left editorial column: title, contributor & fieldwork status */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E14B73]">Interviews</p>
            <h2
              id="interviews-heading"
              className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
            >
              {sectionTitle}
            </h2>
            <p className="font-meta mt-3 text-xs text-[#B8B2B7]">
              Research contributor: {contributor}
            </p>

            <p className="mt-6 text-base leading-relaxed text-[#B8B2B7]">
              {intro}
            </p>

            {/* Transparent fieldwork status notice — zero fabricated quotes or waveforms */}
            <div className="mt-8 border-l-2 border-[#9B123D] bg-[#1C1A1E] p-5">
              <p className="text-sm font-medium text-[#F4F0EB]">
                Fieldwork status: In progress
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B8B2B7]">
                {statusNote}
              </p>
            </div>
          </div>

          {/* Right column: The three core interview questions */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#302A30]">
              {questions.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-[#302A30] py-8 first:pt-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-meta text-xs text-[#E14B73]">
                      Question {String(item.number).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl leading-snug text-[#F4F0EB] sm:text-[1.7rem]">
                    &ldquo;{item.question}&rdquo;
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7]">
                    {item.inquiryFocus}
                  </p>
                </div>
              ))}
            </div>

            {/* Structured findings view when participant responses are recorded */}
            {findings.length > 0 && (
              <div className="mt-10 space-y-6">
                <h3 className="font-display text-xl font-semibold text-[#F4F0EB]">
                  Recorded participant responses
                </h3>
                {findings.map((finding) => (
                  <article
                    key={finding.id}
                    className="border border-[#302A30] bg-[#1C1A1E] p-6"
                  >
                    <p className="font-meta text-xs text-[#E14B73]">
                      {finding.participantIdentifier}
                    </p>
                    <div className="mt-4 space-y-4">
                      {finding.responses.map((entry) => (
                        <p
                          key={entry.questionId}
                          className="text-sm leading-relaxed text-[#F4F0EB]"
                        >
                          {entry.response}
                        </p>
                      ))}
                    </div>
                    {finding.selectedQuotes && finding.selectedQuotes.length > 0 && (
                      <div className="mt-4 space-y-2 border-l-2 border-[#9B123D] pl-4">
                        {finding.selectedQuotes.map((quote, idx) => (
                          <blockquote
                            key={idx}
                            className="font-editorial text-lg text-[#F4F0EB]"
                          >
                            &ldquo;{quote}&rdquo;
                          </blockquote>
                        ))}
                      </div>
                    )}
                    <p className="mt-4 border-t border-[#302A30] pt-4 text-sm text-[#B8B2B7]">
                      {finding.interpretation}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Contextual bridge to Education */}
        <div className="mt-12 flex justify-end border-t border-[#302A30] pt-8">
          <a
            href="#education"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
          >
            <span>Education: Discover the educational connections</span>
            <ArrowRight
              className="h-4 w-4 text-[#E14B73] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
