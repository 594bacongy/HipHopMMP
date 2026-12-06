import { EducationSectionData } from '@/types';

/**
 * Education & Course Reading Connections Data
 *
 * Contributor: Sophia S.
 * Connects course scholarship from Tricia Rose and Marc Lamont Hill
 * to song analysis, visual storytelling, and classroom practice.
 */
export const educationSectionData: EducationSectionData = {
  contributor: 'Sophia S.',
  sectionTitle: 'Why Hip Hop Belongs in the Classroom',
  intro:
    'Bringing hip-hop into academic spaces is not a distraction from rigorous learning—it is a way to connect literacy, critical analysis, and personal reflection to the cultural worlds students already inhabit. Paired with our analysis of “The Bigger Picture,” two foundational course readings clarify why music and lived experience matter in education.',
  readings: [
    {
      id: 'tricia-rose-hip-hop-wars',
      author: 'Tricia Rose',
      bookTitle: 'The Hip Hop Wars',
      chapter: 'Chapter 12',
      page: '264',
      quote:
        '“Our place of weakness makes us vulnerable but also opens us up to our greatest places of connection. This is why music must be revered not discarded.”',
      quoteSpeaker: 'Tricia Rose',
      speakerAttributionNote: 'Tricia Rose, The Hip Hop Wars, Chapter 12 (p. 264)',
      interpretation:
        'Learning to apply hip-hop literacy in everyday life helps students build a deeper understanding of themselves and the communities around them. Rather than dismissing difficult emotions in music as inappropriate for school, Rose points to how vulnerability creates meaningful connection—and invites students to analyze songs alongside both historical context and current social realities.',
      connectionToProject: [
        'Directly illuminates why Lil Baby’s expression of fear, grief, frustration, and vulnerability in “The Bigger Picture” resonates so deeply with audiences.',
        'Shows how acknowledging fear or struggle opens space for empathy, shared community understanding, and critical reflection rather than isolation.',
      ],
    },
    {
      id: 'marc-lamont-hill-beats-rhymes',
      author: 'Marc Lamont Hill',
      bookTitle: 'Beats, Rhymes, and Classroom Life',
      chapter: 'Chapter 4',
      quote:
        '“You don’t be happy ‘cause they going through it but it feel good to know it’s not just you”',
      quoteSpeaker: 'Jay (student quoted in Marc Lamont Hill)',
      speakerAttributionNote:
        'Jay, a student speaking in Marc Lamont Hill’s Beats, Rhymes, and Classroom Life (Chapter 4)',
      interpretation:
        'Being able to recognize your own struggles inside someone else’s story helps students feel less isolated in what they are navigating. For young people especially—whose nuanced perspectives on their surroundings are often underestimated by adults—hearing honest voices from people facing similar realities can help them make sense of their own lives and identities.',
      connectionToProject: [
        'Connects to Lil Baby’s personal storytelling as a space for identity development, recognition, and critical self-reflection.',
        'Demonstrates why culturally relevant music in classrooms builds emotional resonance and belonging for students who rarely see their lived experiences reflected in traditional texts.',
      ],
    },
  ],
  classroomApplicationsIntro:
    'Integrating hip-hop alongside traditional coursework creates opportunities for active engagement, analytical depth, and personal voice across multiple disciplines.',
  classroomApplications: [
    {
      subject: 'English & Literature',
      focusAreas: ['Metaphor', 'Repetition', 'Symbolism', 'Narrative', 'Wordplay'],
      description:
        'Students can practice close textual analysis using contemporary verses alongside canonical poetry—examining how wordplay, double meaning, imagery, and recurring refrains construct persuasive arguments.',
    },
    {
      subject: 'History & Social Studies',
      focusAreas: ['Historical context', 'Protest movements', 'Civil rights lineage'],
      description:
        'Music videos and lyrics invite students to trace continuities between past organizing—such as Martin Luther King Jr. and earlier civil rights marches—and contemporary movements for civic participation and justice.',
    },
    {
      subject: 'Media Literacy',
      focusAreas: ['Lyrical vs. visual framing', 'Cinematography', 'News coverage'],
      description:
        'By comparing song lyrics, documentary-style cinematography, handmade protest signs, and broadcast news clips, students learn how framing choices across different media shape public interpretation.',
    },
    {
      subject: 'Personal Expression',
      focusAreas: ['Reflective writing', 'Culturally relevant storytelling', 'Multimodal voice'],
      description:
        'Short reflective writing exercises and multimodal projects allow students to process personal experiences thoughtfully and communicate ideas across written, visual, and spoken forms.',
    },
  ],
  pedagogicalDisclaimer:
    'While our research highlights strong theoretical and qualitative reasons for bringing hip-hop into classrooms, this project treats those possibilities as promising avenues for engagement and critical thinking rather than claiming finished empirical proof of academic outcomes.',
};
