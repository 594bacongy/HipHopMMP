'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowDownRight, Play } from 'lucide-react';
import { projectOverview } from '@/data/projectInfo';

export function Hero() {
  return (
    <section id="top" className="border-b border-[#302A30] bg-[#101012]">
      {/* Main editorial cover fold — balanced height so primary content fits on standard laptops */}
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-6">
            <p className="font-meta text-xs tracking-wide text-[#B8B2B7]">
              {projectOverview.projectLabel}
            </p>

            <h1 className="font-display mt-5 text-4xl leading-[1.04] font-bold tracking-tight text-[#F4F0EB] sm:text-5xl lg:text-[3.5rem]">
              {projectOverview.heroHeadline}
            </h1>

            <p className="font-editorial mt-2 text-3xl leading-tight text-[#E14B73] italic sm:text-4xl">
              {projectOverview.heroSupportingTitle}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B2B7] sm:text-lg">
              {projectOverview.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-sm bg-[#9B123D] px-6 py-3 text-sm font-medium text-[#F4F0EB] transition-colors hover:bg-[#E14B73] hover:text-[#101012] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
              >
                Explore our research
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#featured-video"
                className="group inline-flex items-center gap-2 border-b border-[#302A30] pb-1 text-sm font-medium text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
              >
                <Play
                  className="h-3.5 w-3.5 text-[#E14B73] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                Watch the featured music video
              </a>
            </div>
          </div>

          {/* Documentary Photography Column — clean, full-color visual without artificial filters */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden border border-[#302A30] bg-[#1C1A1E]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/bigger-picture/image-05.jpg"
                  alt="Street protest still from Lil Baby's The Bigger Picture music video showing demonstrators gathered in black attire with protest signs"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#302A30] px-4 py-3 text-xs text-[#B8B2B7]">
                <span>
                  Still from Lil Baby, &ldquo;The Bigger Picture&rdquo; (2020)
                </span>
                <span className="font-meta text-[#B8B2B7]">
                  Image 5 &middot; Visual study
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Central Research Question band beneath the hero */}
        <div className="mt-12 border-t border-[#302A30] pt-8 sm:mt-14 sm:pt-10">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
            <div className="md:col-span-3">
              <p className="text-sm font-medium text-[#E14B73]">
                Central research question
              </p>
            </div>
            <div className="md:col-span-9">
              <p className="font-editorial text-2xl leading-snug text-[#F4F0EB] sm:text-[1.75rem]">
                &ldquo;{projectOverview.centralResearchQuestion}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
