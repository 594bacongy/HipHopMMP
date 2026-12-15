'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { abstractContent } from '@/data/abstractContent';

export function MediaSection() {
  return (
    <section id="media" aria-labelledby="media-heading" className="border-b border-[#302A30] bg-[#1C1A1E] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E14B73]">Photos:</p>
            <h2 id="media-heading" className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl">
              {abstractContent.photos}
            </h2>
            <figure className="mt-8 overflow-hidden border border-[#302A30] bg-[#101012]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/bigger-picture/image-05.jpg"
                  alt="Hip-hop visual"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-[#302A30] px-4 py-3 text-xs text-[#B8B2B7]">
                {abstractContent.photos}
              </figcaption>
            </figure>
          </div>

          <div id="featured-video" className="scroll-mt-24 lg:col-span-7">
            <p className="text-sm font-medium text-[#E14B73]">Videos:</p>
            <h3 className="font-display mt-3 text-3xl font-semibold text-[#F4F0EB]">{abstractContent.videoLabel}</h3>
            <div className="mt-6 overflow-hidden border border-[#302A30] bg-[#101012]">
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${abstractContent.videoId}`}
                  title={abstractContent.videoLabel}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <a
              href={abstractContent.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-[#E14B73] transition-colors hover:text-[#F4F0EB]"
            >
              {abstractContent.videoUrl}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex justify-end border-t border-[#302A30] pt-8">
          <a href="#interviews" className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73]">
            <span>Interviews</span>
            <ArrowRight className="h-4 w-4 text-[#E14B73]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
