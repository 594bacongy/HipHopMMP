'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { educationSectionData } from '@/data/education';

const sectionNavPills = [
  { href: '#education-readings', label: 'Course readings' },
  { href: '#pedagogy', label: 'Critical pedagogy' },
  { href: '#elements', label: 'Five elements' },
  { href: '#global', label: 'Global Hip-Hop' },
  { href: '#classroom', label: 'Classroom guide' },
];

export function EducationSection() {
  const {
    contributor,
    sectionTitle,
    intro,
    readings,
    readingsSynthesis,
    criticalPedagogy,
    hipHopElements,
    globalHipHop,
    classroomSectionHeading,
    classroomApplicationsIntro,
    classroomRecommendations,
    pedagogicalDisclaimer,
  } = educationSectionData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-b border-[#302A30] bg-[#101012] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header + lightweight sub-anchor strip */}
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-sm font-medium text-[#E14B73]">
              Education &amp; theory
            </p>
            <p className="font-meta text-xs text-[#B8B2B7]">
              Core reading connections: {contributor}
            </p>
          </div>
          <h2
            id="education-heading"
            className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#F4F0EB] sm:text-4xl"
          >
            {sectionTitle}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#B8B2B7] sm:text-lg">
            {intro}
          </p>

          <nav
            aria-label="Education section guide"
            className="mt-7 flex flex-wrap gap-2"
          >
            {sectionNavPills.map((pill) => (
              <a
                key={pill.href}
                href={pill.href}
                className="rounded-sm border border-[#302A30] bg-[#1C1A1E] px-3 py-1.5 text-xs font-medium text-[#B8B2B7] transition-colors hover:border-[#E14B73] hover:text-[#F4F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E14B73]"
              >
                {pill.label}
              </a>
            ))}
          </nav>
        </header>

        {/* 1. Core Course Reading Connections (Rose & Hill) */}
        <div id="education-readings" className="mt-12 scroll-mt-24 space-y-12">
          {readings.map((reading, index) => (
            <article
              key={reading.id}
              className={
                index === 0
                  ? 'border-t border-[#302A30] pt-10'
                  : 'bg-[#1C1A1E] p-6 sm:p-10'
              }
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Citation & verbatim quotation */}
                <div className="lg:col-span-6">
                  <p className="font-meta text-xs text-[#B8B2B7]">
                    {reading.author} ({reading.year}) &middot;{' '}
                    <span className="italic">{reading.bookTitle}</span> (
                    {reading.chapter}
                    {reading.page ? `, p. ${reading.page}` : ''})
                  </p>

                  <blockquote className="font-editorial mt-4 border-l-2 border-[#9B123D] pl-5 text-2xl leading-snug text-[#F4F0EB] sm:text-[1.65rem]">
                    &ldquo;{reading.quote}&rdquo;
                  </blockquote>

                  <p className="mt-4 text-xs text-[#E14B73]">
                    Speaker: {reading.quoteSpeaker}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8B2B7]">
                    {reading.speakerAttributionNote}
                  </p>
                  {reading.pageVerificationFlag && (
                    <p className="mt-3 border border-[#302A30] bg-[#101012] p-3 text-xs leading-relaxed text-[#B8B2B7]">
                      Verification note: {reading.pageVerificationFlag}
                    </p>
                  )}
                </div>

                {/* Analysis & connection to project */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F4F0EB]">
                      Analytical interpretation
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7] sm:text-base">
                      {reading.interpretation}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#302A30] pt-5">
                    <p className="text-xs font-medium text-[#F4F0EB]">
                      Connection to our research
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#B8B2B7]">
                      {reading.connectionToProject.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E14B73]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Theoretical Synthesis of Both Readings */}
          <div className="border-l-2 border-[#9B123D] bg-[#1C1A1E] p-6 sm:p-8">
            <p className="text-xs font-medium text-[#E14B73]">
              Theoretical synthesis
            </p>
            <h3 className="font-display mt-2 text-xl font-semibold text-[#F4F0EB] sm:text-2xl">
              {readingsSynthesis.heading}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              {readingsSynthesis.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-[#B8B2B7]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Critical Literacy & Critical Pedagogy (Syllabus 4 Questions) */}
        <div
          id="pedagogy"
          className="mt-16 scroll-mt-24 border-t border-[#302A30] pt-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#E14B73]">
                EDUC 218 framework
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                {criticalPedagogy.heading}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="border-l border-[#9B123D] pl-3.5">
                  <h4 className="text-xs font-semibold text-[#F4F0EB]">
                    Critical literacy
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8B2B7]">
                    {criticalPedagogy.criticalLiteracyDef}
                  </p>
                </div>
                <div className="border-l border-[#302A30] pl-3.5">
                  <h4 className="text-xs font-semibold text-[#F4F0EB]">
                    Critical pedagogy
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8B2B7]">
                    {criticalPedagogy.criticalPedagogyDef}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {criticalPedagogy.syllabusQuestions.map((item) => (
                <div
                  key={item.number}
                  className="border border-[#302A30] bg-[#1C1A1E] p-5"
                >
                  <p className="font-meta text-[11px] text-[#E14B73]">
                    Syllabus question 0{item.number}
                  </p>
                  <h4 className="mt-2 text-sm font-medium leading-snug text-[#F4F0EB]">
                    {item.question}
                  </h4>
                  <p className="mt-3 text-xs leading-relaxed text-[#B8B2B7]">
                    {item.response}
                  </p>
                  <p className="font-meta mt-3 border-t border-[#302A30] pt-2.5 text-[11px] text-[#B8B2B7]">
                    Grounded in: {item.projectLink}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Hip-Hop's Five Elements & Cultural Practices */}
        <div
          id="elements"
          className="mt-16 scroll-mt-24 border-t border-[#302A30] pt-12"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#E14B73]">
              Cultural practices &amp; ways of being
            </p>
            <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
              {hipHopElements.heading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7]">
              {hipHopElements.intro}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {hipHopElements.elements.map((el) => (
              <div
                key={el.name}
                className="border-t border-[#302A30] pt-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg font-semibold text-[#F4F0EB]">
                    {el.name}
                  </h4>
                  <span className="font-meta text-[11px] text-[#E14B73]">
                    {el.coverageStatus}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B2B7]">
                  {el.description}
                </p>
                <p className="mt-2.5 border-l border-[#302A30] pl-3 text-xs leading-relaxed text-[#F4F0EB]">
                  {el.relationToProject}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Supplemental Global Hip-Hop Section */}
        <div
          id="global"
          className="mt-16 scroll-mt-24 bg-[#1C1A1E] p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#E14B73]">
              Global Hip-Hop perspective
            </p>
            <span className="font-meta border border-[#9B123D] px-2.5 py-0.5 text-[11px] text-[#E14B73]">
              Supplemental Syllabus Context
            </span>
          </div>
          <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB] sm:text-3xl">
            {globalHipHop.heading}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B8B2B7]">
            {globalHipHop.intro}
          </p>
          <p className="mt-3 border-l-2 border-[#9B123D] pl-3.5 text-xs leading-relaxed text-[#F4F0EB]">
            {globalHipHop.supplementalNotice}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {globalHipHop.caseStudies.map((study) => (
              <article
                key={study.id}
                className="border border-[#302A30] bg-[#101012] p-5"
              >
                <p className="font-meta text-[11px] text-[#E14B73]">
                  {study.keyConcept}
                </p>
                <h4 className="font-display mt-1.5 text-lg font-semibold text-[#F4F0EB]">
                  {study.regionOrFocus}
                </h4>
                <p className="font-meta mt-1 text-xs text-[#B8B2B7]">
                  {study.scholarship}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7]">
                  {study.summary}
                </p>
                <p className="mt-3 border-t border-[#302A30] pt-3 text-xs leading-relaxed text-[#F4F0EB]">
                  {study.connectionToProject}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 5. Bringing Hip-Hop Into the Classroom (Practical Recommendations) */}
        <div
          id="classroom"
          className="mt-16 scroll-mt-24 border-t border-[#302A30] pt-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#E14B73]">
                Educator guide
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F0EB]">
                {classroomSectionHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B2B7]">
                {classroomApplicationsIntro}
              </p>
              <p className="mt-4 border-l-2 border-[#302A30] pl-3 text-xs leading-relaxed text-[#B8B2B7]">
                {pedagogicalDisclaimer}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {classroomRecommendations.map((rec) => (
                <div
                  key={rec.title}
                  className="border-t border-[#302A30] pt-5"
                >
                  <h4 className="font-display text-lg font-semibold text-[#F4F0EB]">
                    {rec.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B2B7]">
                    {rec.description}
                  </p>
                  <p className="mt-3 text-xs text-[#F4F0EB]">
                    <span className="font-medium text-[#E14B73]">Skill developed:</span>{' '}
                    {rec.academicSkill}
                  </p>
                  <p className="font-meta mt-1.5 text-[11px] text-[#B8B2B7]">
                    {rec.focusAreas.join(' · ')} &middot; {rec.projectEvidenceLink}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contextual bridge to Collective Conclusion */}
        <div className="mt-12 flex justify-end border-t border-[#302A30] pt-8">
          <a
            href="#synthesis"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E14B73]"
          >
            <span>Conclusion: Read our collective synthesis and takeaways</span>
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
