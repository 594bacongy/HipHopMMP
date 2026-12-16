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
  heroHeadline: 'More than music:',
  heroSupportingTitle: 'Why Hip-Hop Belongs in Education',
  heroDescription:
    'For our multimodal media project, we wanted to make a digital website using videos, interviews, music analysis, and photos to demonstrate how Hip-hop is not simply entertainment.',
  heroComplexityNote:
    "We believe it's a cultural movement that allows all kinds of people to express themselves creatively and be able to feel a sense of belonging and pride in their community.",
  centralResearchQuestion:
    'Our goal is to demonstrate how Hip Hop extends beyond entertainment and serves as a cultural movement that allows people to express themselves, develop a sense of identity and belonging, and address social and political issues that are often overlooked by mainstream media.',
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
    'Each group member will complete the following five components independently. We will then combine our findings into one cohesive website.',
  approaches: [
    {
      number: '01',
      title: 'Song and lyrical analysis',
      summary:
        'Select one song from a well-known or local Hip Hop artist. Analyze its lyrics, beats, message, and cultural significance. Explain how the artist uses music to communicate personal experiences or address larger social, cultural, or political issues.',
      contributorNote: 'Led by Roy K.',
    },
    {
      number: '02',
      title: 'Qualitative student interviews',
      summary:
        'Through conducting interviews with individuals from 2 different states and experiences, we hoped to better understand how students and the youth experience hip hop in education and how personal background influences their perspectives on learning and self-expression.',
      contributorNote: 'Led by Kellen S.',
    },
    {
      number: '03',
      title: 'Music video & visual analysis',
      summary:
        'Select one music video, album cover, photograph, or relevant video. Analyze its message, symbolism, and cultural significance. Explain how the visual communicates ideas or experiences that may be overlooked by mainstream media.',
      contributorNote: 'Led by Roy K.',
    },
    {
      number: '04',
      title: 'Course reading connections',
      summary:
        'We selected two distinct academic readings from our course: Beats, Rhymes, and Classroom Life by Marc Lamont Hill and The Hip Hop Wars by Tricia Rose (Chapter 12). We identified relevant concepts and quotations with proper citations.',
      contributorNote: 'Led by Sophia S.',
    },
    {
      number: '05',
      title: 'Collective synthesis & classroom design',
      summary:
        'Summarize your main findings. Explain how your research demonstrates that Hip Hop is more than entertainment. Discuss its influence on individuals, communities, and larger social or political issues.',
      contributorNote: 'Led by Nicholas S.',
    },
  ],
  recurringThemes: [
    {
      number: 'Theme 01',
      title: 'Identity and self-expression',
      description:
        'Hip Hop extends beyond entertainment and serves as a cultural movement that allows people to express themselves, develop a sense of identity and belonging, and address social and political issues that are often overlooked by mainstream media.',
      evidenceConnections: [
        "Being able to relate to someone or understand someone else's struggles helps people feel less alone in their own experiences.",
        'Hip hop frequently revolves around communicating personal experiences, social issues, identity and cultural perspectives, all of which are in the “classic” English class.',
      ],
    },
    {
      number: 'Theme 02',
      title: 'Community and belonging',
      description:
        "We believe it's a cultural movement that allows all kinds of people to express themselves creatively and be able to feel a sense of belonging and pride in their community.",
      evidenceConnections: [
        'Our place of weakness makes us vulnerable but also opens us up to our greatest places of connection.This is why music must be revered not discarded.',
        'You don’t be happy ‘cause they going through it but it feel good to know it’s not just you.',
      ],
    },
    {
      number: 'Theme 03',
      title: 'Critical literacy and education',
      description:
        'Demonstrates how hip-hop can function as a form of informal education.',
      evidenceConnections: [
        'Students can analyze literary techniques such as metaphors, symbolism, repetition, and wordplay through hip-hop lyrics.',
        "Incorporating hip-hop into classrooms can help bridge the gap between academic material and students' cultural experiences.",
      ],
    },
    {
      number: 'Theme 04',
      title: 'Political expression and social justice',
      description:
        'Demonstrates that hip-hop extends beyond entertainment and serves as a platform for political expression, social criticism, and education.',
      evidenceConnections: [
        'Connects personal experiences to larger societal issues, including racial inequality, police brutality, and incarceration.',
        'Encourages civic engagement through voting, protesting, and collective action.',
      ],
    },
    {
      number: 'Theme 05',
      title: 'Multimodal cultural expression',
      description:
        'The combination of music, language, symbolism, and documentary footage demonstrates the multimodal nature of hip-hop.',
      evidenceConnections: [
        'Protest signs, clothing, gestures, and public spaces function as visual forms of literacy.',
      ],
    },
  ],
};
