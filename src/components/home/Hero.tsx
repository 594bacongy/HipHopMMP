'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowDownRight, Play } from 'lucide-react';
import { abstractContent } from '@/data/abstractContent';

export function Hero() {
  return (
    <section id="home" className="relative border-b border-[#302A30] bg-[#101012]">
      <span id="top" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-meta text-xs tracking-wide text-[#B8B2B7]">
              {abstractContent.authors} · {abstractContent.date}
            </p>
            <h1 className="font-display mt-4 text-4xl leading-[1.04] font-bold tracking-tight text-[#F4F0EB] sm:text-5xl lg:text-[3.5rem]">
              {abstractContent.projectTitle}
            </h1>
            <p className="font-editorial mt-2 text-3xl leading-tight text-[#E14B73] italic sm:text-4xl">
              {abstractContent.courseTitle}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F4F0EB] sm:text-lg">
              {abstractContent.abstract[0]}
            </p>
            <p className="mt-3 max-w-xl border-l-2 border-[#9B123D] pl-3.5 text-sm leading-relaxed text-[#B8B2B7]">
              {abstractContent.abstract[1]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-sm bg-[#9B123D] px-6 py-3 text-sm font-medium text-[#F4F0EB] transition-colors hover:bg-[#E14B73] hover:text-[#101012] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
              >
                About the project
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#featured-video"
                className="group inline-flex items-center gap-2 border-b border-[#302A30] pb-1 text-sm font-medium text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
              >
                <Play className="h-3.5 w-3.5 text-[#E14B73]" aria-hidden="true" />
                Videos
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden border border-[#302A30] bg-[#1C1A1E]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/bigger-picture/image-05.jpg"
                  alt="Hip-hop visual"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-[#302A30] px-4 py-3 text-xs text-[#B8B2B7]">
                <span className="font-medium text-[#F4F0EB]">Photos: </span>
                {abstractContent.photos}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#302A30] pt-7 lg:grid-cols-4">
          {['Photos', 'Videos', 'Interviews', 'Music analysis'].map((label) => (
            <div key={label} className="border-l border-[#302A30] pl-4">
              <p className="font-display text-lg font-bold text-[#E14B73] sm:text-xl">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-[#302A30] pt-7">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-baseline">
            <div className="md:col-span-3">
              <p className="text-sm font-medium text-[#E14B73]">The goal of our website</p>
            </div>
            <div className="md:col-span-9">
              <p className="font-editorial border-l-4 border-[#E14B73] bg-[#1C1A1E] px-5 py-4 text-2xl leading-snug text-[#F4F0EB] sm:px-6 sm:py-5 sm:text-[1.75rem]">
                {abstractContent.abstract[2]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
