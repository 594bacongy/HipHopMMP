import { ProjectOverview } from '@/types';

/**
 * Core project metadata, verified UMass Amherst EDUC 218 course details,
 * completed five-part methodology, and evidence-grounded thematic synthesis.
 */
export const projectOverview: ProjectOverview = {
  title: 'Cultural Hip Hop',
  courseCode: 'EDUC 218',
  courseTitle: 'Hip Hop Nation Language and Literacy Practices',
  course: 'EDUC 218: Hip Hop Nation Language and Literacy Practices',
  instructor: 'Dr. Kofi-Charu Nat Turner',
  semester: 'Fall 2026',
  college: 'College of Education',
  institution: 'University of Massachusetts Amherst',
  projectType: 'Final Multimodal Media Project (MMP)',
  presentationDates: {
    inClass: 'December 15, 2026',
    conference: 'College of Education Research Showcase / TECS / LLC Conference, December 16, 2026',
  },
  projectLabel:
    'University of Massachusetts Amherst · College of Education · EDUC 218 (Fall 2026)',
  heroHeadline: 'More than music.',
  heroSupportingTitle: 'Why Hip-Hop Belongs in Education',
  heroDescription:
    'Hip-hop is a cultural movement where communities communicate lived experience, build belonging, critique inequality, and practice multiple forms of literacy. Our Multimodal Media Project examines how culturally grounded music, visuals, and student perspectives can strengthen classroom engagement without sacrificing academic rigor.',
  heroComplexityNote:
    'This research explores both the educational promise and the real complexities of bringing hip-hop into schools while recognizing that students engage with culture differently and no single genre speaks for everyone.',
  centralResearchQuestion:
    'How can hip-hop bridge students’ lived experiences and formal academic learning while honoring critical reflection, diverse voices, and multiple forms of literacy?',
  researchAtAGlance: [
    {
      value: '4',
      label: 'Interviews',
      detail: 'Students across 3 high schools in 2 states (MA & NJ)',
    },
    {
      value: '12',
      label: 'Responses',
      detail: '3 consistent questions examining classroom engagement & private writing',
    },
    {
      value: '1 + 10',
      label: 'Song & visuals',
      detail: '1 primary song study & 10 analyzed screenshots from The Bigger Picture',
    },
    {
      value: '2',
      label: 'Core readings',
      detail: 'Marc Lamont Hill (2009) and Tricia Rose (2008), plus syllabus global context',
    },
  ],
  abstractSummary: [
    'Traditional school curricula often overlook the intellectual, artistic, and civic depth of hip-hop, reducing it to commercial entertainment. Yet for millions of young people, hip-hop operates as a living literacy practice that weaves together personal narrative, poetic craft, political critique, and visual storytelling.',
    'Completed for EDUC 218 at UMass Amherst, our group research pairs close textual and cinematographic analysis of Lil Baby’s “The Bigger Picture” (2020) with four original high school perspective interviews across Massachusetts and New Jersey and core course scholarship by Tricia Rose and Marc Lamont Hill.',
    'Rather than arguing that hip-hop should replace canonical literature or be required uniformly for every student, our findings demonstrate how offering hip-hop alongside traditional coursework helps students examine complex social realities, practice analytical rigor, and connect school writing to lived life.',
  ],
  methodologyIntro:
    'Our project integrates five completed research components into one connected argument linking artistic analysis, student experience, educational theory, and classroom practice.',
  approaches: [
    {
      number: '01',
      title: 'Song and lyrical analysis',
      summary:
        'Close reading of Lil Baby’s “The Bigger Picture” across seven lyrical excerpts, eight literary devices, and the artist’s own public contradictions.',
      contributorNote: 'Led by Roy K.',
    },
    {
      number: '02',
      title: 'Qualitative student interviews',
      summary:
        'Four structured interviews across three high schools in Massachusetts and New Jersey examining classroom exposure to hip-hop, assignment engagement, and private reflective writing.',
      contributorNote: 'Led by Kellen S.',
    },
    {
      number: '03',
      title: 'Music video & visual analysis',
      summary:
        'Frame-by-frame analysis of ten screenshots from the official music video alongside documentary cinematography, protest signage, and multimodal literacy.',
      contributorNote: 'Led by Roy K.',
    },
    {
      number: '04',
      title: 'Course reading connections',
      summary:
        'Theoretical synthesis connecting Marc Lamont Hill’s Beats, Rhymes, and Classroom Life (Ch. 4) and Tricia Rose’s The Hip Hop Wars (Ch. 12, p. 264) to lived struggle and pedagogy.',
      contributorNote: 'Led by Sophia S.',
    },
    {
      number: '05',
      title: 'Collective synthesis & classroom design',
      summary:
        'Cross-study synthesis turning literary findings, visual evidence, student preferences, and EDUC 218 critical pedagogy into practical, choice-based recommendations.',
      contributorNote: 'Research group synthesis',
    },
  ],
  recurringThemes: [
    {
      number: 'Theme 01',
      title: 'Identity and self-expression',
      description:
        'Hip-hop gives artists and students language to articulate fear, environment, and personal growth in their own voices.',
      evidenceConnections: [
        'Hill (2009, Ch. 4) highlights how honest storytelling helps youth make sense of complex personal realities.',
        'Interview 3 and Interview 4 emphasized free writing and private reflection as essential spaces to express authentic thoughts without social pressure.',
      ],
    },
    {
      number: 'Theme 02',
      title: 'Community and belonging',
      description:
        'Shared music, coordinated protest imagery, and honest vulnerability reduce personal isolation and build mutual recognition.',
      evidenceConnections: [
        'Rose (2008, p. 264) explains that vulnerability opens up “our greatest places of connection”; Jay in Hill notes feeling relief that “it’s not just you.”',
        'Visual frames (Images 1, 5, and 10) and Interviews 1–2 show belonging through shared dress, intergenerational solidarity, and collaborative peer discussion.',
      ],
    },
    {
      number: 'Theme 03',
      title: 'Critical literacy and education',
      description:
        'Examining lyrics as literature develops close reading, structural thinking, and historical inquiry inside English and history classrooms.',
      evidenceConnections: [
        'Roy’s song study identifies metaphor, symbolism, juxtaposition, and double-meaning wordplay in “The Bigger Picture.”',
        'Interview 1 documented hip-hop’s political and social history appearing productively in high school history coursework.',
      ],
    },
    {
      number: 'Theme 04',
      title: 'Political expression and social justice',
      description:
        'Hip-hop connects personal grief and policing fears directly to public debate over inequality, incarceration, and civic voting.',
      evidenceConnections: [
        'Images 3, 6, 7, 8, and 9 trace policing presence, armed vs. peaceful demonstration tensions, Breonna Taylor posters, voter calls, and Martin Luther King Jr. signage.',
        'Global syllabus case studies (South Africa and Japan) demonstrate localized resistance across varied political contexts.',
      ],
    },
    {
      number: 'Theme 05',
      title: 'Multimodal cultural expression',
      description:
        'Meaning in hip-hop moves simultaneously through beat, vocal cadence, written lyric, photography, fashion, gesture, and public space.',
      evidenceConnections: [
        'News broadcast audio opening “The Bigger Picture” pairs with alternating monochrome and color cinematography (Images 1–10) to build layered public arguments beyond printed prose.',
      ],
    },
  ],
};
