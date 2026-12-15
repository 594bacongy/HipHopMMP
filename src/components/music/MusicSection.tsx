'use client';

import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { songAnalyses } from '@/data/musicAnalyses';

const internalSections = [
  { href: '#music-overview', label: 'Overview' },
  { href: '#music-lyrics', label: 'Lyrical interpretations (7)' },
  { href: '#music-techniques', label: 'Literary & artistic craft' },
  { href: '#music-audio', label: 'Musical & vocal delivery' },
  { href: '#music-complexities', label: 'Complexities' },
  { href: '#music-significance', label: 'Cultural & classroom value' },
];

export function MusicSection() {
  const analysis = songAnalyses[0];
  const [expandedSignificance, setExpandedSignificance] = useState<
    Record<string, boolean>
  >({});

  if (!analysis) return null;

  const toggleSignificance = (id: string) => {
    setExpandedSignificance((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
              Primary song case study &middot; {analysis.title} ({analysis.releaseYear})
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
              Listen &amp; watch official video on YouTube
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Main featured article layout with lightweight internal contents navigation */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav
              aria-label="Music article contents"
              className="border-l border-[#302A30] pl-4 lg:sticky lg:top-24"
            >
              <p className="font-meta text-xs text-[#B8B2B7]">In this case study</p>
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
                Overall message:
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

            {/* 2. Lyrical analysis with 7 thematic interpretations */}
            <article id="music-lyrics" className="scroll-mt-24 border-t border-[#302A30] pt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#F4F0EB]">
                  Lyric Analysis:
                </h3>
                <p className="font-meta text-xs text-[#B8B2B7]">
                  Brief excerpts &middot; All 7 group interpretations
                </p>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8B2B7]">
                Brief excerpts from &ldquo;{analysis.title}&rdquo; paired with
                close literary interpretation rather than reproducing complete
                copyrighted lyrics.
              </p>

              <div className="mt-8 space-y-8">
                {analysis.lyricalInterpretations.map((item, idx) => {
                  const isFeatureSpread = idx === 0 || idx === 3 || idx === 6;
                  const isSigOpen = Boolean(expandedSignificance[item.id]);

                  const sigBlock = (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => toggleSignificance(item.id)}
                        aria-expanded={isSigOpen}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E14B73] transition-colors hover:text-[#F4F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
                      >
                        <span>
                          {isSigOpen ? 'Hide broader significance' : 'Broader significance'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            isSigOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isSigOpen && (
                        <p className="mt-2 border-l border-[#9B123D] pl-3 text-xs leading-relaxed text-[#F4F0EB]">
                          {item.significance}
                        </p>
                      )}
                    </div>
                  );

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
                          {item.excerpt}
                        </blockquote>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B8B2B7]">
                          {item.analysis}
                        </p>
                        {sigBlock}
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
                          {item.excerpt}
                        </blockquote>
                      </div>
                      <div className="md:col-span-7 md:pt-5">
                        <p className="text-sm leading-relaxed text-[#B8B2B7]">
                          {item.analysis}
                        </p>
                        {sigBlock}
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* 3. Literary & artistic techniques */}
            <article id="music-techniques" className="scroll-mt-24 border-t border-[#302A30] pt-12">
              <h3 className="font-display text-2xl font-semibold text-[#F4F0EB]">
                Literary and Artistic Techniques:
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8B2B7]">
                Demonstrating how hip-hop verse employs the same close-reading
                devices taught through canonical poetry and prose.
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
            </article>

            {/* 4. Musical & Audio Characteristics (explicitly separated supplemental analysis) */}
            <article id="music-audio" className="scroll-mt-24 border-t border-[#302A30] pt-12">
              <div className="border border-[#302A30] bg-[#1C1A1E] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#E14B73]">
                    Audio &amp; sonic profile
                  </p>
                  <span className="font-meta border border-[#302A30] px-2.5 py-0.5 text-[11px] text-[#B8B2B7]">
                    Supplemental observable notes
                  </span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                  Beats, sound atmosphere, and vocal delivery
                </h3>
                {analysis.productionAnalysis.producers && (
                  <p className="font-meta mt-2 text-xs text-[#B8B2B7]">
                    {analysis.productionAnalysis.producers} &middot;{' '}
                    {analysis.productionAnalysis.releaseDate}
                  </p>
                )}

                <dl className="mt-6 grid grid-cols-1 gap-6 border-t border-[#302A30] pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-[#F4F0EB]">
                      Opening documentary news audio
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#B8B2B7]">
                      {analysis.productionAnalysis.openingAudio}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#F4F0EB]">
                      Instrumental tone
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#B8B2B7]">
                      {analysis.productionAnalysis.instrumental}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#F4F0EB]">
                      Rhythmic structure &amp; beat space
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#B8B2B7]">
                      {analysis.productionAnalysis.rhythmAndBeat}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#F4F0EB]">
                      Vocal delivery &amp; cadence
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#B8B2B7]">
                      {analysis.productionAnalysis.vocalDelivery}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 border-l-2 border-[#9B123D] pl-3.5 text-xs leading-relaxed text-[#B8B2B7]">
                  {analysis.productionAnalysis.scopeNote}
                </p>
              </div>
            </article>

            {/* 5. Complexities and contradictions */}
            <article id="music-complexities" className="scroll-mt-24 border-t border-[#302A30] pt-12">
              <div className="border-l-2 border-[#9B123D] bg-[#1C1A1E] p-6 sm:p-8">
                <p className="text-xs font-medium text-[#E14B73]">
                  Nuance and contradictions
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                  Complexities of Hip-Hop:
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

            {/* 6. Cultural/political & Educational significance */}
            <div className="grid grid-cols-1 gap-10 border-t border-[#302A30] pt-12 md:grid-cols-2">
              <article id="music-significance" className="scroll-mt-24">
                <h3 className="font-display text-xl font-semibold text-[#F4F0EB]">
                  Cultural and Political Significance:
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
                  Educational Significance:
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
            <span>Visuals: Explore the 10-frame documentary analysis</span>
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
