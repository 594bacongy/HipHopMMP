'use client';

import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { songAnalyses } from '@/data/musicAnalyses';

const internalSections = [
  { href: '#music-overview', label: 'Overview' },
  { href: '#music-lyrics', label: 'Lyrics' },
  { href: '#music-techniques', label: 'Artistic techniques' },
  { href: '#music-complexities', label: 'Complexities' },
  { href: '#music-significance', label: 'Cultural significance' },
  { href: '#music-classroom', label: 'Classroom applications' },
];

export function MusicSection() {
  const analysis = songAnalyses[0];
  if (!analysis) return null;

  return (
    <section
      id="music"
      aria-labelledby="music-heading"
      className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial article masthead */}
        <header className="border-b border-[#302A30] pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#E14B73]">
              Music analysis &middot; {analysis.title} ({analysis.releaseYear})
            </p>
            <p className="font-meta text-xs text-[#B8B2B7]">
              Research contributor: {analysis.contributor}
            </p>
          </div>

          <h2
            id="music-heading"
            className="font-display mt-4 max-w-4xl text-3xl leading-[1.12] font-bold tracking-tight text-[#F4F0EB] sm:text-5xl"
          >
            {analysis.editorialHeadline}
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#B8B2B7]">
            {analysis.introduction}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
            <span className="text-[#F4F0EB]">
              Artist: <span className="text-[#B8B2B7]">{analysis.artist}</span>
            </span>
            <a
              href={analysis.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E14B73] transition-colors hover:text-[#F4F0EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
            >
              Watch official music video on YouTube
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Main featured article layout with lightweight internal contents navigation */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Lightweight internal contents menu */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Music article contents"
              className="border-l border-[#302A30] pl-4 lg:sticky lg:top-24"
            >
              <p className="font-meta text-xs text-[#B8B2B7]">In this article</p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {internalSections.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block text-[#B8B2B7] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Article body */}
          <div className="space-y-16 lg:col-span-9">
            {/* 1. Overall message */}
            <article id="music-overview" className="scroll-mt-24">
              <h3 className="font-display text-2xl font-semibold text-[#F4F0EB]">
                Overall message
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                {analysis.overallMessage.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'text-base leading-relaxed text-[#F4F0EB] md:col-span-2 md:text-lg'
                        : 'border-t border-[#302A30] pt-4 text-sm leading-relaxed text-[#B8B2B7]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            {/* 2. Lyrical analysis — varied editorial composition with ruby pull quotes */}
            <article id="music-lyrics" className="scroll-mt-24 border-t border-[#302A30] pt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#F4F0EB]">
                  Lyrical analysis
                </h3>
                <p className="font-meta text-xs text-[#B8B2B7]">
                  Selected excerpts &middot; 7 thematic readings
                </p>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8B2B7]">
                Short lyrical excerpts from &ldquo;{analysis.title}&rdquo; paired
                with close interpretive commentary examining how personal experience
                connects to collective reality.
              </p>

              <div className="mt-8 space-y-8">
                {analysis.lyricalInterpretations.map((item, idx) => {
                  // Alternate visual emphasis so not every quotation sits in an identical box
                  const isFeatureSpread = idx === 0 || idx === 3 || idx === 6;

                  if (isFeatureSpread) {
                    return (
                      <div
                        key={item.id}
                        className="border-l-2 border-[#9B123D] bg-[#1C1A1E] px-6 py-6 sm:px-8"
                      >
                        <p className="text-xs font-medium text-[#E14B73]">
                          {item.theme}
                        </p>
                        <blockquote className="font-editorial mt-3 text-2xl leading-snug text-[#F4F0EB] sm:text-[1.65rem]">
                          &ldquo;{item.excerpt}&rdquo;
                        </blockquote>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B8B2B7]">
                          {item.analysis}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 gap-4 border-t border-[#302A30] pt-6 md:grid-cols-12 md:gap-8"
                    >
                      <div className="md:col-span-5">
                        <p className="text-xs font-medium text-[#E14B73]">
                          {item.theme}
                        </p>
                        <blockquote className="font-editorial mt-2 border-l-2 border-[#9B123D] pl-4 text-xl leading-snug text-[#F4F0EB]">
                          &ldquo;{item.excerpt}&rdquo;
                        </blockquote>
                      </div>
                      <p className="text-sm leading-relaxed text-[#B8B2B7] md:col-span-7 md:pt-5">
                        {item.analysis}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* 3. Literary & artistic techniques */}
            <article id="music-techniques" className="scroll-mt-24 border-t border-[#302A30] pt-12">
              <h3 className="font-display text-2xl font-semibold text-[#F4F0EB]">
                Artistic and literary techniques
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8B2B7]">
                How the song blends personal storytelling with political persuasion
                through deliberate poetic craft.
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                {analysis.literaryTechniques.map((item) => (
                  <div
                    key={item.technique}
                    className="border-b border-[#302A30] pb-5"
                  >
                    <dt className="font-medium text-[#F4F0EB]">{item.technique}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#B8B2B7]">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Dedicated slot for sonic/production observations when confirmed */}
              {analysis.productionAnalysis ? (
                <div className="mt-8 bg-[#1C1A1E] p-6">
                  <h4 className="font-medium text-[#F4F0EB]">
                    Production and vocal delivery
                  </h4>
                  <div className="mt-3 space-y-2 text-sm text-[#B8B2B7]">
                    {analysis.productionAnalysis.instrumental && (
                      <p>{analysis.productionAnalysis.instrumental}</p>
                    )}
                    {analysis.productionAnalysis.rhythmAndBeat && (
                      <p>{analysis.productionAnalysis.rhythmAndBeat}</p>
                    )}
                    {analysis.productionAnalysis.vocalDelivery && (
                      <p>{analysis.productionAnalysis.vocalDelivery}</p>
                    )}
                    {analysis.productionAnalysis.productionNotes && (
                      <p>{analysis.productionAnalysis.productionNotes}</p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="mt-6 text-xs text-[#B8B2B7]">
                  Note: Detailed instrumental and beat-level production measurements
                  remain separate from this lyrical inquiry and will be incorporated
                  only if added during group revision.
                </p>
              )}
            </article>

            {/* 4. Complexities and contradictions */}
            <article id="music-complexities" className="scroll-mt-24 border-t border-[#302A30] pt-12">
              <div className="bg-[#1C1A1E] p-6 sm:p-8">
                <p className="text-xs font-medium text-[#E14B73]">
                  Nuance and debate
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                  Complexities of hip-hop
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#F4F0EB]">
                  {analysis.complexitiesOfHipHop.summary}
                </p>
                <ul className="mt-5 space-y-3 border-t border-[#302A30] pt-5 text-sm leading-relaxed text-[#B8B2B7]">
                  {analysis.complexitiesOfHipHop.points.map((point, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E14B73]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* 5 & 6. Cultural/political & Educational significance */}
            <div className="grid grid-cols-1 gap-10 border-t border-[#302A30] pt-12 md:grid-cols-2">
              <article id="music-significance" className="scroll-mt-24">
                <h3 className="font-display text-xl font-semibold text-[#F4F0EB]">
                  Cultural and political significance
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#B8B2B7]">
                  {analysis.culturalAndPoliticalSignificance.map((item, i) => (
                    <li key={i} className="border-l border-[#302A30] pl-4">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article id="music-classroom" className="scroll-mt-24">
                <h3 className="font-display text-xl font-semibold text-[#F4F0EB]">
                  Classroom and literacy relevance
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#B8B2B7]">
                  {analysis.educationalSignificance.map((item, i) => (
                    <li key={i} className="border-l border-[#9B123D] pl-4">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <p className="font-meta border-t border-[#302A30] pt-6 text-xs text-[#B8B2B7]">
              {analysis.sourceNote}
            </p>
          </div>
        </div>

        {/* Contextual bridge to Visuals */}
        <div className="mt-14 flex justify-end border-t border-[#302A30] pt-8">
          <a
            href="#media"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
          >
            <span>Visuals: Explore the visual storytelling</span>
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
