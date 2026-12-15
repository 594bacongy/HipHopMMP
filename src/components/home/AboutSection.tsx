'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { projectOverview } from '@/data/projectInfo';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header + Completed abstract essay */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#E14B73]">About the project</p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
            >
              Bridging cultural expression and classroom literacy
            </h2>
            <div className="font-meta mt-5 space-y-1.5 border-l-2 border-[#302A30] pl-3.5 text-xs leading-relaxed text-[#B8B2B7]">
              <p className="font-medium text-[#F4F0EB]">
                {projectOverview.institution} · {projectOverview.college}
              </p>
              <p>{projectOverview.course}</p>
              <p>Instructor: {projectOverview.instructor}</p>
              <p>Semester: {projectOverview.semester}</p>
              <p className="pt-1 text-[#E14B73]">
                Presentations: {projectOverview.presentationDates.inClass} &middot;{' '}
                Research Showcase Dec 16, 2026
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {projectOverview.abstractSummary.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'text-lg leading-relaxed text-[#F4F0EB] sm:text-xl'
                    : 'text-base leading-relaxed text-[#B8B2B7]'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Five completed research components in a restrained ruled editorial list */}
        <div className="mt-16 border-t border-[#302A30] pt-12 sm:mt-20 sm:pt-14">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F0EB]">
              Completed research methodology
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#B8B2B7]">
              {projectOverview.methodologyIntro}
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#302A30] pt-8 md:grid-cols-2 lg:grid-cols-3">
            {projectOverview.approaches.map((method) => (
              <li
                key={method.number}
                className="flex flex-col justify-between border-b border-[#302A30] pb-6 md:border-b-0 md:border-l md:border-[#302A30] md:pb-0 md:pl-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-display text-lg font-semibold text-[#F4F0EB]">
                      {method.title}
                    </h4>
                    <span className="font-meta text-xs text-[#E14B73]">
                      {method.number}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8B2B7]">
                    {method.summary}
                  </p>
                </div>
                {method.contributorNote && (
                  <p className="font-meta mt-3 text-xs text-[#B8B2B7]">
                    {method.contributorNote}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Evidence-backed Thematic Synthesis (#themes preserved for shared links) */}
        <div
          id="themes"
          className="mt-16 scroll-mt-24 bg-[#1C1A1E] p-6 sm:mt-20 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#E14B73]">
                Thematic synthesis
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#F4F0EB]">
                Five threads grounded in our research
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7]">
                Each analytical theme below connects concrete evidence across Lil
                Baby’s lyrics, video frames, high school interviews, and course
                readings rather than functioning as abstract labels.
              </p>
            </div>

            <div className="divide-y divide-[#302A30] lg:col-span-8">
              {projectOverview.recurringThemes.map((theme) => (
                <div
                  key={theme.title}
                  className="grid grid-cols-1 gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-5">
                    <p className="font-meta text-[11px] text-[#E14B73]">
                      {theme.number}
                    </p>
                    <h4 className="mt-1 font-medium text-[#F4F0EB]">
                      {theme.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B8B2B7]">
                      {theme.description}
                    </p>
                  </div>
                  <ul className="space-y-2 border-l border-[#302A30] pl-4 text-xs leading-relaxed text-[#B8B2B7] sm:col-span-7">
                    {theme.evidenceConnections.map((evidence, idx) => (
                      <li key={idx}>{evidence}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contextual bridge to Music */}
        <div className="mt-10 flex justify-end">
          <a
            href="#music"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
          >
            <span>Music: Read the lyrical and cultural analysis</span>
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
