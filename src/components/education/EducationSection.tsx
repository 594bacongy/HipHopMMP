'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { educationSectionData } from '@/data/education';

export function EducationSection() {
  const {
    contributor,
    sectionTitle,
    intro,
    readings,
    classroomApplicationsIntro,
    classroomApplications,
    pedagogicalDisclaimer,
  } = educationSectionData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-b border-[#302A30] bg-[#101012] py-16 sm:py-24"
    >
      {/* Legacy anchor compatibility for previously shared #themes links */}
      <span id="themes" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-sm font-medium text-[#E14B73]">Education</p>
            <p className="font-meta text-xs text-[#B8B2B7]">
              Research contributor: {contributor}
            </p>
          </div>
          <h2
            id="education-heading"
            className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
          >
            {sectionTitle}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#B8B2B7] sm:text-lg">
            {intro}
          </p>
        </header>

        {/* Course reading connections */}
        <div className="mt-14 space-y-12">
          {readings.map((reading, index) => (
            <article
              key={reading.id}
              className={
                index === 0
                  ? 'border-t border-[#302A30] pt-10'
                  : 'bg-[#1C1A1E] p-6 sm:p-10'
              }
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Citation & verbatim quotation */}
                <div className="lg:col-span-6">
                  <p className="font-meta text-xs text-[#B8B2B7]">
                    {reading.author} &middot;{' '}
                    <span className="italic">{reading.bookTitle}</span> (
                    {reading.chapter}
                    {reading.page ? `, ${reading.page}` : ''})
                  </p>

                  <blockquote className="font-editorial mt-4 border-l-2 border-[#9B123D] pl-5 text-2xl leading-snug text-[#F4F0EB] sm:text-[1.65rem]">
                    &ldquo;{reading.quote}&rdquo;
                  </blockquote>

                  <p className="mt-4 text-xs text-[#E14B73]">
                    Speaker: {reading.quoteSpeaker}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8B2B7]">
                    {reading.speakerAttributionNote}
                  </p>
                </div>

                {/* Analysis & connection to project */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F4F0EB]">
                      Analytical interpretation
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7] sm:text-base">
                      {reading.interpretation}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#302A30] pt-5">
                    <p className="text-xs font-medium text-[#F4F0EB]">
                      Connection to our research
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#B8B2B7]">
                      {reading.connectionToProject.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E14B73]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pedagogical possibilities across classrooms */}
        <div className="mt-16 border-t border-[#302A30] pt-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#E14B73]">
                Classroom applications
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                Hip-hop across academic subjects
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7]">
                {classroomApplicationsIntro}
              </p>
              <p className="mt-4 border-l border-[#302A30] pl-3 text-xs leading-relaxed text-[#B8B2B7]">
                {pedagogicalDisclaimer}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {classroomApplications.map((app) => (
                <div
                  key={app.subject}
                  className="border-t border-[#302A30] pt-5"
                >
                  <h4 className="font-display text-lg font-semibold text-[#F4F0EB]">
                    {app.subject}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B2B7]">
                    {app.description}
                  </p>
                  <p className="font-meta mt-3 text-xs text-[#E14B73]">
                    {app.focusAreas.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contextual bridge to Synthesis */}
        <div className="mt-12 flex justify-end border-t border-[#302A30] pt-8">
          <a
            href="#synthesis"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
          >
            <span>Synthesis: Read our preliminary research findings</span>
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
