import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { contributors } from '@/data/team';
import { sourceReferences } from '@/data/sources';
import { projectOverview } from '@/data/projectInfo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1C1A1E] border-t border-[#302A30] text-[#B8B2B7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Contributors & Sources Publication Endmatter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#302A30]">
          {/* Publication Identity */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#F4F0EB] tracking-tight">
              {projectOverview.title}
            </h2>
            <p className="text-sm text-[#B8B2B7] leading-relaxed">
              A student-led multimodal research publication examining how hip-hop connects personal experience, community identity, civic commentary, and classroom learning.
            </p>
            <div className="pt-2 space-y-1 text-xs font-meta text-[#B8B2B7]">
              <p className="text-[#F4F0EB] font-medium">{projectOverview.institution}</p>
              <p>{projectOverview.course}</p>
            </div>
          </div>

          {/* Research Contributors */}
          <div id="team" className="lg:col-span-4 scroll-mt-24 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#F4F0EB] tracking-wide">
              Research contributors
            </h3>
            <ul className="space-y-4">
              {contributors.map((member) => (
                <li key={member.id} className="text-sm">
                  <span className="font-medium text-[#F4F0EB]">{member.name}</span>
                  <ul className="mt-1 space-y-0.5 text-xs text-[#B8B2B7]">
                    {member.contributions.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          {/* Research Sources */}
          <div id="sources" className="lg:col-span-4 scroll-mt-24 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#F4F0EB] tracking-wide">
              Sources & references
            </h3>
            <ul className="space-y-4">
              {sourceReferences.map((source) => (
                <li key={source.id} className="text-xs leading-relaxed">
                  <p className="text-[#F4F0EB] font-medium">
                    {source.creatorOrAuthor} — <span className="italic">{source.title}</span>
                  </p>
                  <p className="text-[#B8B2B7] mt-0.5">
                    {source.context} · Used in {source.usedIn}
                  </p>
                  {source.url && (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#E14B73] hover:underline mt-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] rounded-sm"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navigation & Return to Top */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-sm">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#about" className="hover:text-[#F4F0EB] transition-colors">
              About
            </a>
            <a href="#music" className="hover:text-[#F4F0EB] transition-colors">
              Music
            </a>
            <a href="#media" className="hover:text-[#F4F0EB] transition-colors">
              Visuals
            </a>
            <a href="#interviews" className="hover:text-[#F4F0EB] transition-colors">
              Interviews
            </a>
            <a href="#education" className="hover:text-[#F4F0EB] transition-colors">
              Education
            </a>
          </nav>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#E14B73] hover:text-[#F4F0EB] transition-colors self-start sm:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] rounded-sm"
          >
            <span>Return to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
