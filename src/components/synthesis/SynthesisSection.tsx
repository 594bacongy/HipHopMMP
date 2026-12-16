'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { researchSynthesisData } from '@/data/synthesis';

export function SynthesisSection() {
  const {
    sectionTitle,
    intro,
    collectiveConclusionAttributionNote,
    collectiveConclusionParagraphs,
    synthesizedPillars,
    limitationsAndCaveats,
    closingStatement,
  } = researchSynthesisData;

  return (
    <section
      id="synthesis"
      aria-labelledby="synthesis-heading"
      className="relative border-b border-[#302A30] bg-[#1C1A1E] py-16 sm:py-24"
    >
      {/* Target anchor for #conclusion links */}
      <span id="conclusion" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E14B73]">
              Final conclusion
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

            <div className="mt-6 space-y-3 border-l-2 border-[#9B123D] pl-4">
              <p className="font-meta text-[11px] text-[#E14B73]">
                Scope &amp; balanced caveats
              </p>
              {limitationsAndCaveats.map((caveat, idx) => (
                <p key={idx} className="text-xs leading-relaxed text-[#B8B2B7]">
                  {caveat}
                </p>
              ))}
            </div>

            <div className="mt-8 space-y-6">
              <article className="border border-[#302A30] bg-[#101012] p-3">
                <div className="grid grid-cols-2 gap-3">
                  <figure>
                    <div className="relative aspect-[2/3] overflow-hidden bg-[#1C1A1E]">
                      <Image
                        src="/images/readings/beats-rhymes-classroom-life.jpg"
                        alt="Cover of Beats, Rhymes, and Classroom Life"
                        fill
                        sizes="(max-width: 1024px) 45vw, 15vw"
                        className="object-contain"
                      />
                    </div>
                    <figcaption className="mt-2 text-[11px] leading-snug text-[#B8B2B7]">
                      Beats, Rhymes, and Classroom Life
                    </figcaption>
                  </figure>
                  <figure>
                    <div className="relative aspect-[2/3] overflow-hidden bg-[#1C1A1E]">
                      <Image
                        src="/images/readings/marc-lamont-hill.jpg"
                        alt="Marc Lamont Hill speaking into a microphone"
                        fill
                        sizes="(max-width: 1024px) 45vw, 15vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-[11px] leading-snug text-[#B8B2B7]">
                      Marc Lamont Hill
                    </figcaption>
                  </figure>
                </div>
                <p className="mt-3 border-t border-[#302A30] pt-3 text-xs leading-relaxed text-[#F4F0EB]">
                  Marc Lamont Hill: author of Beats, Rhymes, and Classroom Life.
                </p>
              </article>

              <article className="border border-[#302A30] bg-[#101012] p-3">
                <div className="grid grid-cols-2 gap-3">
                  <figure>
                    <div className="relative aspect-[2/3] overflow-hidden bg-[#1C1A1E]">
                      <Image
                        src="/images/readings/hip-hop-wars.webp"
                        alt="Cover of The Hip Hop Wars"
                        fill
                        sizes="(max-width: 1024px) 45vw, 15vw"
                        className="object-contain"
                      />
                    </div>
                    <figcaption className="mt-2 text-[11px] leading-snug text-[#B8B2B7]">
                      The Hip Hop Wars
                    </figcaption>
                  </figure>
                  <figure>
                    <div className="relative aspect-[2/3] overflow-hidden bg-[#1C1A1E]">
                      <Image
                        src="/images/readings/tricia-rose.jpg"
                        alt="Portrait of Tricia Rose"
                        fill
                        sizes="(max-width: 1024px) 45vw, 15vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-[11px] leading-snug text-[#B8B2B7]">
                      Tricia Rose
                    </figcaption>
                  </figure>
                </div>
                <p className="mt-3 border-t border-[#302A30] pt-3 text-xs leading-relaxed text-[#F4F0EB]">
                  Tricia Rose: author of The Hip Hop Wars.
                </p>
              </article>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Group Collective Conclusion Narrative */}
            <div className="space-y-4 border-b border-[#302A30] pb-8">
              <p className="font-meta text-xs text-[#E14B73]">
                {collectiveConclusionAttributionNote}
              </p>
              {collectiveConclusionParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-base leading-relaxed text-[#F4F0EB] sm:text-lg'
                      : 'text-sm leading-relaxed text-[#B8B2B7] sm:text-base'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Synthesized Pillars */}
            <div className="divide-y divide-[#302A30] border-b border-[#302A30]">
              {synthesizedPillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <h3 className="font-medium text-[#F4F0EB] sm:col-span-4">
                    {pillar.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8B2B7] sm:col-span-8">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Closing editorial statement */}
        <div className="mt-16 border-t border-[#302A30] pt-12 text-center">
          <p className="font-editorial mx-auto max-w-3xl text-3xl leading-snug text-[#F4F0EB] sm:text-4xl">
            {closingStatement}
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="#sources"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
            >
              <span>View APA references and contributors</span>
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
