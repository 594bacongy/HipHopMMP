import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { contributors } from '@/data/team';
import { aiDisclosure, sourceReferences } from '@/data/sources';
import { projectOverview } from '@/data/projectInfo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#302A30] bg-[#101012] text-[#B8B2B7]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        {/* Top publication identity + Contributors row */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#302A30] pb-14 lg:grid-cols-12">
          {/* Publication Identity */}
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F0EB]">
              {projectOverview.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#B8B2B7]">
              Final Multimodal Media Project examining how hip-hop operates as
              cultural expression, critical literacy, visual journalism, and a
              bridge into equitable education.
            </p>
            <div className="font-meta space-y-1 pt-2 text-xs text-[#B8B2B7]">
              <p className="font-medium text-[#F4F0EB]">
                {projectOverview.institution} · {projectOverview.college}
              </p>
              <p>{projectOverview.course}</p>
              <p>
                Instructor: {projectOverview.instructor} ({projectOverview.semester})
              </p>
              <p className="pt-1 text-[#E14B73]">
                In-class presentation: {projectOverview.presentationDates.inClass}
              </p>
              <p className="text-[#E14B73]">
                {projectOverview.presentationDates.conference}
              </p>
            </div>
          </div>

          {/* Research Contributors */}
          <div id="team" className="scroll-mt-24 space-y-4 lg:col-span-7">
            <h3 className="font-display text-base font-semibold text-[#F4F0EB]">
              Research contributors (Group members)
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {contributors.map((member) => (
                <div
                  key={member.id}
                  className="border border-[#302A30] bg-[#1C1A1E] p-4 text-sm"
                >
                  <p className="font-medium text-[#F4F0EB]">{member.name}</p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#B8B2B7]">
                    {member.contributions.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                  {member.verificationNote && (
                    <p className="mt-2 border-t border-[#302A30] pt-2 text-[11px] text-[#E14B73]">
                      {member.verificationNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full APA References & Mandatory AI-Use Attribution */}
        <div
          id="sources"
          className="scroll-mt-24 border-b border-[#302A30] py-14"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Academic Integrity & AI-Use Disclosure */}
            <div
              id="ai-disclosure"
              className="scroll-mt-24 border-l-2 border-[#9B123D] bg-[#1C1A1E] p-6 lg:col-span-5"
            >
              <p className="font-meta text-xs text-[#E14B73]">
                Academic integrity &amp; AI attribution
              </p>
              <h3 className="font-display mt-2 text-lg font-semibold text-[#F4F0EB]">
                AI-Use Disclosure (EDUC 218 Policy)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#F4F0EB]">
                {aiDisclosure.policyReference}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#B8B2B7]">
                {aiDisclosure.disclosureStatement}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-[#302A30] pt-3 text-xs text-[#B8B2B7]">
                {aiDisclosure.specificUses.map((use, idx) => (
                  <li key={idx}>&bull; {use}</li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] font-medium text-[#E14B73]">
                {aiDisclosure.verificationStatus}
              </p>
            </div>

            {/* Verified APA Reference List */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-[#F4F0EB]">
                References (APA 7th edition format)
              </h3>
              <ul className="mt-5 space-y-4">
                {sourceReferences.map((source) => (
                  <li
                    key={source.id}
                    className="border-b border-[#302A30] pb-4 text-xs leading-relaxed last:border-b-0 last:pb-0"
                  >
                    <p className="font-meta text-[11px] text-[#E14B73]">
                      {source.category} &middot; Used in {source.usedIn}
                    </p>
                    <p className="mt-1 text-[#F4F0EB]">{source.apaCitation}</p>
                    {source.verificationFlag && (
                      <p className="mt-1 text-[11px] text-[#B8B2B7]">
                        Note: {source.verificationFlag}
                      </p>
                    )}
                    {source.url && (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-[#E14B73] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] rounded-sm"
                      >
                        <span>{source.url}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation & Return to Top */}
        <div className="flex flex-col justify-between gap-6 pt-8 text-sm sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm"
          >
            <a href="#about" className="transition-colors hover:text-[#F4F0EB]">
              About
            </a>
            <a href="#themes" className="transition-colors hover:text-[#F4F0EB]">
              Themes
            </a>
            <a href="#music" className="transition-colors hover:text-[#F4F0EB]">
              Music
            </a>
            <a href="#media" className="transition-colors hover:text-[#F4F0EB]">
              Visuals
            </a>
            <a
              href="#interviews"
              className="transition-colors hover:text-[#F4F0EB]"
            >
              Interviews
            </a>
            <a
              href="#education"
              className="transition-colors hover:text-[#F4F0EB]"
            >
              Readings
            </a>
            <a
              href="#global"
              className="transition-colors hover:text-[#F4F0EB]"
            >
              Global
            </a>
            <a
              href="#classroom"
              className="transition-colors hover:text-[#F4F0EB]"
            >
              Classroom
            </a>
            <a
              href="#synthesis"
              className="transition-colors hover:text-[#F4F0EB]"
            >
              Conclusion
            </a>
          </nav>

          <a
            href="#home"
            className="inline-flex items-center gap-2 self-start rounded-sm text-xs font-medium text-[#E14B73] transition-colors hover:text-[#F4F0EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] sm:self-auto"
          >
            <span>Return to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
