'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  X,
} from 'lucide-react';
import { visualEssay } from '@/data/visualMedia';
import type { VisualFrame } from '@/types';

export function MediaSection() {
  const [expandedFrames, setExpandedFrames] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedFrames((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openLightbox = (frameId: string) => {
    const idx = visualEssay.frames.findIndex((f) => f.id === frameId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visualEssay.frames.length) % visualEssay.frames.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visualEssay.frames.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeFrame: VisualFrame | null =
    lightboxIndex !== null ? visualEssay.frames[lightboxIndex] ?? null : null;

  const getGroupFrames = (imageNumbers: number[]): VisualFrame[] =>
    imageNumbers
      .map((num) => visualEssay.frames.find((f) => f.imageNumber === num))
      .filter((f): f is VisualFrame => Boolean(f));

  const renderFrameFigure = (
    frame: VisualFrame,
    options?: {
      aspectClass?: string;
      reverseRow?: boolean;
      horizontal?: boolean;
    }
  ) => {
    const isExpanded = Boolean(expandedFrames[frame.id]);
    const extraCount = Math.max(0, frame.analysisPoints.length - 1);
    const aspectClass = options?.aspectClass ?? 'aspect-[16/10]';

    const imageBlock = (
      <div className="group relative overflow-hidden border border-[#302A30] bg-[#101012]">
        <button
          type="button"
          onClick={() => openLightbox(frame.id)}
          aria-label={`Enlarge Image ${frame.imageNumber}: ${frame.title}`}
          className={`relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73] ${aspectClass}`}
        >
          <Image
            src={frame.src}
            alt={frame.alt}
            fill
            unoptimized
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 600px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <span className="font-meta absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-[#101012]/90 px-2.5 py-1 text-[11px] text-[#F4F0EB] opacity-90 transition-opacity group-hover:opacity-100">
            <Expand className="h-3 w-3 text-[#E14B73]" aria-hidden="true" />
            Enlarge
          </span>
        </button>
      </div>
    );

    const captionBlock = (
      <div className="mt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-display text-lg font-semibold text-[#F4F0EB]">
            {frame.title}
          </h4>
          <span className="font-meta text-xs text-[#E14B73]">
            Image {frame.imageNumber}
            {frame.timestamp ? ` · ${frame.timestamp}` : ''}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#B8B2B7]">
          {frame.caption}
        </p>

        {frame.analysisPoints[0] && (
          <p className="mt-3 border-l border-[#302A30] pl-3 text-sm leading-relaxed text-[#F4F0EB]">
            {frame.analysisPoints[0]}
          </p>
        )}

        {extraCount > 0 && (
          <div className="mt-3">
            {isExpanded && (
              <ul className="mb-3 space-y-2 border-l border-[#9B123D] pl-3 text-sm leading-relaxed text-[#B8B2B7]">
                {frame.analysisPoints.slice(1).map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            )}
            <button
              type="button"
              onClick={() => toggleExpand(frame.id)}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E14B73] transition-colors hover:text-[#F4F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
            >
              <span>
                {isExpanded
                  ? 'Hide detailed notes'
                  : `Read ${extraCount} more visual ${
                      extraCount === 1 ? 'note' : 'notes'
                    }`}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    );

    if (options?.horizontal) {
      return (
        <figure
          key={frame.id}
          className="grid grid-cols-1 items-start gap-6 border-t border-[#302A30] pt-8 lg:grid-cols-12 lg:gap-10"
        >
          <div
            className={`lg:col-span-7 ${
              options.reverseRow ? 'lg:order-2' : ''
            }`}
          >
            {imageBlock}
          </div>
          <figcaption
            className={`lg:col-span-5 ${
              options.reverseRow ? 'lg:order-1' : ''
            }`}
          >
            <div className="-mt-4">{captionBlock}</div>
          </figcaption>
        </figure>
      );
    }

    return (
      <figure key={frame.id}>
        {imageBlock}
        <figcaption>{captionBlock}</figcaption>
      </figure>
    );
  };

  return (
    <section
      id="media"
      aria-labelledby="visuals-heading"
      className="relative border-b border-[#302A30] bg-[#1C1A1E] py-16 sm:py-24"
    >
      {/* Target anchor for #visuals links */}
      <span id="visuals" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-sm font-medium text-[#E14B73]">Visuals</p>
            <p className="font-meta text-xs text-[#B8B2B7]">
              Research contributor: {visualEssay.contributor}
            </p>
          </div>
          <h2
            id="visuals-heading"
            className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
          >
            {visualEssay.sectionTitle}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#B8B2B7] sm:text-lg">
            {visualEssay.intro}
          </p>
        </header>

        {/* Featured music video embed: non-autoplaying, responsive 16:9 */}
        <div
          id="featured-video"
          className="mt-12 scroll-mt-24 border border-[#302A30] bg-[#101012] p-4 sm:p-6"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${visualEssay.youtubeId}?rel=0`}
              title="Lil Baby - The Bigger Picture (Official Music Video)"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B8B2B7]">
            <span>{visualEssay.videoCaption}</span>
            <a
              href={visualEssay.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E14B73] transition-colors hover:text-[#F4F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
            >
              Open on YouTube
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Five thematic documentary photo-essay spreads */}
        <div className="mt-16 space-y-20">
          {visualEssay.groups.map((group, groupIndex) => {
            const frames = getGroupFrames(group.imageNumbers);
            if (frames.length === 0) return null;

            return (
              <div
                key={group.id}
                className="border-t border-[#302A30] pt-12 first:border-t-0 first:pt-0"
              >
                {/* Thematic group intro */}
                <div className="grid grid-cols-1 gap-4 pb-8 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-6">
                    <p className="font-meta text-xs text-[#E14B73]">
                      Sequence {String(groupIndex + 1).padStart(2, '0')}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#F4F0EB]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#B8B2B7] md:col-span-6">
                    {group.subtitle}
                  </p>
                </div>

                {/* Varied editorial compositions by group layoutHint */}
                {group.layoutHint === 'paired-lead' && (
                  <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                    {/* Render Image 5 wide and crisp (7 cols) and Image 1 compact (5 cols) */}
                    {frames[1] && (
                      <div className="lg:col-span-7">
                        {renderFrameFigure(frames[1], {
                          aspectClass: 'aspect-[16/10]',
                        })}
                      </div>
                    )}
                    {frames[0] && (
                      <div className="lg:col-span-5">
                        {renderFrameFigure(frames[0], {
                          aspectClass: 'aspect-[3/2]',
                        })}
                      </div>
                    )}
                  </div>
                )}

                {group.layoutHint === 'alternating' && (
                  <div className="space-y-10">
                    {frames.map((frame, i) =>
                      renderFrameFigure(frame, {
                        horizontal: true,
                        reverseRow: i % 2 === 1,
                        aspectClass: 'aspect-[16/9]',
                      })
                    )}
                  </div>
                )}

                {group.layoutHint === 'contrast' && (
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {frames.map((frame) =>
                      renderFrameFigure(frame, {
                        aspectClass: 'aspect-[16/9]',
                      })
                    )}
                  </div>
                )}

                {group.layoutHint === 'memory-pair' && (
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                    {frames[0] && (
                      <div className="md:col-span-6">
                        {renderFrameFigure(frames[0], {
                          aspectClass: 'aspect-[16/10]',
                        })}
                      </div>
                    )}
                    {frames[1] && (
                      <div className="md:col-span-6 md:pt-8">
                        {renderFrameFigure(frames[1], {
                          aspectClass: 'aspect-[16/10]',
                        })}
                      </div>
                    )}
                  </div>
                )}

                {group.layoutHint === 'generational' && (
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                    {frames[0] && (
                      <div className="md:col-span-5">
                        {renderFrameFigure(frames[0], {
                          aspectClass: 'aspect-[16/10]',
                        })}
                      </div>
                    )}
                    {frames[1] && (
                      <div className="md:col-span-7">
                        {renderFrameFigure(frames[1], {
                          aspectClass: 'aspect-[16/9]',
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Overall Cinematographic Analysis & Multimodal Literacy Conclusion */}
        <div className="mt-20 border-t border-[#302A30] pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#E14B73]">
                Cinematography and multimodal literacy
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                {visualEssay.cinematography.heading}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#B8B2B7] sm:text-base">
                {visualEssay.cinematography.intro}
              </p>

              <div className="mt-8 border-l-2 border-[#9B123D] bg-[#101012] p-5">
                <h4 className="font-medium text-[#F4F0EB]">
                  {visualEssay.cinematography.multimodalLiteracy.heading}
                </h4>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#B8B2B7]">
                  {visualEssay.cinematography.multimodalLiteracy.body.map(
                    (paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <dl className="divide-y divide-[#302A30] border-t border-b border-[#302A30]">
                {visualEssay.cinematography.techniques.map((item) => (
                  <div
                    key={item.aspect}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="font-medium text-[#F4F0EB] sm:col-span-4">
                      {item.aspect}
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#B8B2B7] sm:col-span-8">
                      {item.observation}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Contextual bridge to Interviews */}
        <div className="mt-12 flex justify-end border-t border-[#302A30] pt-8">
          <a
            href="#interviews"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
          >
            <span>Interviews: Explore lived listener perspectives</span>
            <ArrowRight
              className="h-4 w-4 text-[#E14B73] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Click-to-enlarge Accessible Lightbox Modal */}
      {activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${activeFrame.imageNumber}: ${activeFrame.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101012]/95 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto border border-[#302A30] bg-[#1C1A1E]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-[#302A30] px-5 py-3.5">
              <div className="flex items-baseline gap-3">
                <span className="font-meta text-xs text-[#E14B73]">
                  Image {activeFrame.imageNumber} of {visualEssay.frames.length}
                </span>
                <span className="text-sm font-medium text-[#F4F0EB]">
                  {activeFrame.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#302A30] text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-[#E14B73]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#302A30] text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-[#E14B73]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close enlarged view"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#302A30] text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-[#E14B73]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Clean full-size image with direct unoptimized rendering and explicit dimensions so flex never collapses it */}
            <div className="flex shrink-0 items-center justify-center bg-[#101012] p-2 sm:p-4">
              <Image
                key={activeFrame.id}
                src={activeFrame.src}
                alt={activeFrame.alt}
                width={activeFrame.width}
                height={activeFrame.height}
                unoptimized
                priority
                className="max-h-[48vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Full analysis notes & source attribution */}
            <div className="space-y-4 border-t border-[#302A30] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-xs font-medium text-[#E14B73]">
                  {activeFrame.themeGroup}
                </p>
                <p className="font-meta text-xs text-[#B8B2B7]">
                  {activeFrame.sourceAttribution}
                  {activeFrame.timestamp ? ` · ${activeFrame.timestamp}` : ''}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#F4F0EB] sm:text-base">
                {activeFrame.caption}
              </p>

              <ul className="space-y-2 border-l-2 border-[#9B123D] pl-4 text-sm leading-relaxed text-[#B8B2B7]">
                {activeFrame.analysisPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
