import { AiDisclosureData, SourceReference } from '@/types';

/**
 * Verified APA References & Mandatory Course AI-Use Disclosure
 *
 * Structured per EDUC 218 Fall 2026 syllabus requirements (Dr. Kofi-Charu Nat Turner).
 * Any unverified publication detail is explicitly flagged rather than fabricated.
 */
export const sourceReferences: SourceReference[] = [
  {
    id: 'lil-baby-bigger-picture-2020',
    category: 'Primary Media',
    apaCitation:
      'Lil Baby. (2020, June 12). The Bigger Picture [Song; Official Music Video]. Quality Control Music / Motown Records / Capitol Records.',
    url: 'https://www.youtube.com/watch?v=_VDGysJGNoI',
    usedIn: 'Hero, Song Analysis, & 10-Frame Visual Analysis',
  },
  {
    id: 'hill-beats-rhymes-2009',
    category: 'Course Scholarship',
    apaCitation:
      'Hill, M. L. (2009). Beats, rhymes, and classroom life: Hip-hop pedagogy and the politics of identity. Teachers College Press. (Chapter 4; quoting student participant Jay).',
    usedIn: 'About, Themes, & Education (Course Readings)',
    verificationFlag:
      'Syllabus notes Part 2 / Ch. 4 begins at p. 65; exact page number for Jay’s quotation flagged for group verification.',
  },
  {
    id: 'rose-hip-hop-wars-2008',
    category: 'Course Scholarship',
    apaCitation:
      'Rose, T. (2008). The Hip Hop wars: What we talk about when we talk about Hip Hop—and why it matters. BasicCivitas Books. (Chapter 12, p. 264).',
    usedIn: 'Themes & Education (Course Readings)',
  },
  {
    id: 'group-interviews-2026',
    category: 'Group Fieldwork',
    apaCitation:
      'Kellen S. (2026, Fall). Qualitative interviews on high school hip-hop exposure, assignment engagement, and private reflective writing (Interviews 1–4: Malden High School, South River High School, Barnstable High School) [Unpublished anonymous group research transcripts]. University of Massachusetts Amherst.',
    usedIn: 'Interviews, Classroom Recommendations, & Collective Conclusion',
    verificationFlag:
      'School-level attribution displayed with strict participant anonymity pending final group showcase approval.',
  },
  {
    id: 'turner-syllabus-2026',
    category: 'Supplemental Global & Syllabus',
    apaCitation:
      'Turner, K.-C. N. (2026, Fall). EDUC 218: Hip Hop Nation Language and Literacy Practices [Course syllabus]. College of Education, University of Massachusetts Amherst.',
    usedIn: 'Critical Pedagogy Framework, Five Elements, & AI Attribution Standards',
  },
  {
    id: 'alim-ibrahim-pennycook-2009',
    category: 'Supplemental Global & Syllabus',
    apaCitation:
      'Alim, H. S., Ibrahim, A., & Pennycook, A. (Eds.). (2009). Global linguistic flows: Hip Hop cultures, youth identities, and the politics of language. Routledge / Taylor & Francis.',
    usedIn: 'Supplemental Global Hip-Hop Context',
  },
  {
    id: 'osumare-africanist-aesthetic-2007',
    category: 'Supplemental Global & Syllabus',
    apaCitation:
      'Osumare, H. (2007). The Africanist aesthetic in global hip-hop: Power moves (1st ed.). Palgrave Macmillan.',
    usedIn: 'Supplemental Global Hip-Hop Context',
  },
  {
    id: 'condry-hip-hop-japan-2006',
    category: 'Supplemental Global & Syllabus',
    apaCitation:
      'Condry, I. (2006). Hip-Hop Japan: Rap and the paths of cultural globalization. Duke University Press.',
    usedIn: 'Supplemental Global Hip-Hop Context',
  },
  {
    id: 'magubane-post-apartheid-2006',
    category: 'Supplemental Global & Syllabus',
    apaCitation:
      'Magubane, Z. (2006). Globalization and gangster rap: Hip hop in the post-apartheid city. In D. Basu & S. J. Lemelle (Eds.), The vinyl ain’t final: Hip hop and the globalization of black popular culture. Pluto Press. (Featured alongside Black Noise / Heal the Hood, EDUC 218 Week 11).',
    usedIn: 'Supplemental Global Hip-Hop Context',
  },
  {
    id: 'ai-assistance-citation-2026',
    category: 'AI Attribution',
    apaCitation:
      'Antigravity / Large Language Model Coding & Editorial Assistant. (2026). Software engineering, accessibility formatting, and supplemental syllabus-aligned educational framing [AI assistance tool output used under student supervision for UMass Amherst EDUC 218 MMP website integration].',
    usedIn: 'Web Engineering, Structure, & Supplemental Context Scaffolding (Reviewed by Group)',
  },
];

export const aiDisclosure: AiDisclosureData = {
  policyReference:
    'Per Dr. Kofi-Charu Nat Turner’s EDUC 218 Fall 2026 Syllabus (“AI is allowed with attribution”): any AI-assisted material informing student coursework must be cited both in context and in the reference list.',
  disclosureStatement:
    'All primary analyses of “The Bigger Picture,” all ten selected screenshots, all four interview transcripts and comparative findings, and the core connections to Tricia Rose and Marc Lamont Hill originate directly from our group’s research document. AI assistance was used solely as a documented support tool to build the responsive Next.js/Tailwind website, organize existing group materials into accessible web layouts, copyedit surface grammar without altering meaning, and draft clearly labeled supplemental academic sections (Global Hip-Hop syllabus context, Five Elements mapping, observable song-audio notes, and Critical Pedagogy framing) for group review prior to final presentation.',
  specificUses: [
    'Full-stack Next.js, TypeScript, Tailwind CSS, and WCAG keyboard/responsive web formatting',
    'Integration of group research text and images without fabricating interview responses, page numbers, or findings',
    'Drafting clearly separated supplemental sections derived from verified EDUC 218 syllabus scholarship',
    'Surface grammar and editorial flow refinement pending final group sign-off',
  ],
  verificationStatus:
    'Pending final review and approval by all four group members (Roy K., Kellen S., Sophia S., Nicholas S.) before December 15–16, 2026 presentations.',
};
