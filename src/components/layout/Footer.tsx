import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { abstractContent } from '@/data/abstractContent';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#302A30] bg-[#101012] text-[#B8B2B7]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#302A30] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F0EB]">{abstractContent.projectTitle}</h2>
            <p className="font-meta mt-4 text-xs leading-relaxed text-[#B8B2B7]">
              {abstractContent.courseTitle}<br />
              {abstractContent.date}<br />
              {abstractContent.artist}
            </p>
          </div>
          <div id="team" className="scroll-mt-24 lg:col-span-7">
            <h3 className="font-display text-base font-semibold text-[#F4F0EB]">{abstractContent.authors}</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#B8B2B7]">{abstractContent.abstract[0]}</p>
          </div>
        </div>

        <div id="sources" className="scroll-mt-24 border-b border-[#302A30] py-10">
          <p className="text-sm font-medium text-[#E14B73]">Website link :</p>
          <a
            href="https://hip-hop-mmp.vercel.app/#about"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-sm text-[#F4F0EB] hover:text-[#E14B73]"
          >
            https://hip-hop-mmp.vercel.app/#about
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col justify-between gap-6 pt-8 text-sm sm:flex-row sm:items-center">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
            <a href="#about" className="transition-colors hover:text-[#F4F0EB]">About</a>
            <a href="#music" className="transition-colors hover:text-[#F4F0EB]">Music analysis</a>
            <a href="#media" className="transition-colors hover:text-[#F4F0EB]">Photos</a>
            <a href="#featured-video" className="transition-colors hover:text-[#F4F0EB]">Videos</a>
            <a href="#interviews" className="transition-colors hover:text-[#F4F0EB]">Interviews</a>
          </nav>
          <a href="#home" className="inline-flex items-center gap-2 text-[#F4F0EB] transition-colors hover:text-[#E14B73]">
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
};
