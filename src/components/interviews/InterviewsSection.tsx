'use client';

import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { interviewSectionData } from '@/data/interviews';

export function InterviewsSection() {
  const {
    contributor,
    sectionTitle,
    intro,
    completedSummary,
    privacyNote,
    questions,
    findings,
    comparativeAnalysis,
    limitationsNote,
  } = interviewSectionData;

  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'interview-1': true,
    'interview-2': false,
    'interview-3': false,
    'interview-4': true,
  });

  const allExpanded = findings.every((f) => openIds[f.id]);

  const toggleInterview = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const nextState = !allExpanded;
    const mapped: Record<string, boolean> = {};
    for (const f of findings) mapped[f.id] = nextState;
    setOpenIds(mapped);
  };

  const getQuestionPrompt = (questionId: string) =>
    questions.find((q) => q.id === questionId);

  return (
    <section
      id="interviews"
      aria-labelledby="interviews-heading"
      className="border-b border-[#302A30] bg-[#101012] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top editorial row: intro + 3 core interview questions */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E14B73]">Interviews</p>
            <h2
              id="interviews-heading"
              className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
            >
              {sectionTitle}
            </h2>
            <p className="font-meta mt-3 text-xs text-[#B8B2B7]">
              Research contributor: {contributor}
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#B8B2B7]">
              {intro}
            </p>

            <div className="mt-7 border-l-2 border-[#9B123D] bg-[#1C1A1E] p-5">
              <p className="text-sm font-medium text-[#F4F0EB]">
                Completed qualitative fieldwork (4 interviews)
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B8B2B7]">
                {completedSummary}
              </p>
              <p className="mt-3 border-t border-[#302A30] pt-3 text-xs leading-relaxed text-[#B8B2B7]">
                {privacyNote}
              </p>
            </div>
          </div>

          {/* Right column: Standardized 3-question interview protocol */}
          <div className="lg:col-span-7">
            <p className="font-meta text-xs text-[#E14B73]">
              Consistent 3-question interview protocol
            </p>
            <div className="mt-3 border-t border-[#302A30]">
              {questions.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-[#302A30] py-6 first:pt-5"
                >
                  <span className="font-meta text-xs text-[#E14B73]">
                    Question {String(item.number).padStart(2, '0')}
                  </span>
                  <h3 className="font-editorial mt-2 text-xl leading-snug text-[#F4F0EB] sm:text-2xl">
                    &ldquo;{item.question}&rdquo;
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8B2B7]">
                    {item.inquiryFocus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All 4 completed Interview Transcripts & Summaries */}
        <div className="mt-16 border-t border-[#302A30] pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#E14B73]">
                Participant transcripts
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-[#F4F0EB]">
                Four high school perspectives across MA &amp; NJ
              </h3>
            </div>
            <button
              type="button"
              onClick={toggleAll}
              className="rounded-sm border border-[#302A30] px-3.5 py-2 text-xs font-medium text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
            >
              {allExpanded ? 'Collapse all transcripts' : 'Expand all 4 transcripts'}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            {findings.map((finding) => {
              const isOpen = Boolean(openIds[finding.id]);
              return (
                <article
                  key={finding.id}
                  className="border border-[#302A30] bg-[#1C1A1E] p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-meta text-xs text-[#E14B73]">
                        {finding.participantIdentifier} &middot; {finding.stateLabel}
                      </p>
                      <h4 className="font-display mt-1 text-xl font-semibold text-[#F4F0EB]">
                        {finding.schoolLabel}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleInterview(finding.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${finding.id}-panel`}
                      className="inline-flex shrink-0 items-center gap-1.5 border border-[#302A30] px-3 py-1.5 text-xs font-medium text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
                    >
                      <span>{isOpen ? 'Hide Q&A' : 'Read all 3 answers'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Key takeaway always visible even when collapsed */}
                  <p className="mt-4 border-l-2 border-[#9B123D] pl-3.5 text-sm leading-relaxed text-[#F4F0EB]">
                    {finding.interpretation}
                  </p>

                  {isOpen && (
                    <div
                      id={`${finding.id}-panel`}
                      className="mt-6 space-y-5 border-t border-[#302A30] pt-5"
                    >
                      {finding.responses.map((entry) => {
                        const q = getQuestionPrompt(entry.questionId);
                        return (
                          <div key={entry.questionId}>
                            <p className="font-meta text-xs text-[#E14B73]">
                              Q{q?.number}: {q?.question}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#B8B2B7]">
                              {entry.response}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Comparative Analysis + Research Limitations */}
        <div className="mt-16 border-t border-[#302A30] pt-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#E14B73]">
                Comparative analysis
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                Patterns &amp; tensions across responses
              </h3>
              <p className="mt-4 border-l-2 border-[#302A30] pl-4 text-xs leading-relaxed text-[#B8B2B7]">
                {limitationsNote}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {comparativeAnalysis.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-[#302A30] pt-5"
                >
                  <h4 className="font-display text-base font-semibold text-[#F4F0EB]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm font-medium text-[#F4F0EB]">
                    {item.summary}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8B2B7]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contextual bridge to Education */}
        <div className="mt-12 flex justify-end border-t border-[#302A30] pt-8">
          <a
            href="#education"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
          >
            <span>Education: Connect findings to course readings and practice</span>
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
