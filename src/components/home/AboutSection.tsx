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
        {/* Section header + Abstract essay */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#E14B73]">About the project</p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
            >
              Beyond entertainment: hip-hop as lived literacy
            </h2>
            <p className="font-meta mt-4 text-xs text-[#B8B2B7]">
              {projectOverview.course} &middot; {projectOverview.institution}
            </p>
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

        {/* Four complementary research approaches — restrained ruled editorial list */}
        <div className="mt-16 border-t border-[#302A30] pt-12 sm:mt-20 sm:pt-14">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F0EB]">
              Research methodology
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#B8B2B7]">
              {projectOverview.methodologyIntro}
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#302A30] pt-8 md:grid-cols-2">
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

        {/* Five recurring analytical concepts integrated across the publication */}
        <div className="mt-16 bg-[#1C1A1E] p-6 sm:mt-20 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#E14B73]">
                Core analytical concepts
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#F4F0EB]">
                Five threads running through our work
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7]">
                Rather than treating these topics in isolation, our group traces
                all five across lyrics, music video cinematography, interviews,
                and educational scholarship.
              </p>
            </div>

            <div className="divide-y divide-[#302A30] lg:col-span-8">
              {projectOverview.recurringThemes.map((theme) => (
                <div
                  key={theme.title}
                  className="grid grid-cols-1 gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                >
                  <h4 className="font-medium text-[#F4F0EB] sm:col-span-5">
                    {theme.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#B8B2B7] sm:col-span-7">
                    {theme.description}
                  </p>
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
