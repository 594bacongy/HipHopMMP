import { ResearchSynthesisData } from '@/types';

/**
 * Completed Collective Conclusion & Research Synthesis Data
 *
 * Integrates the collective conclusion from the group document (pp. 16–18),
 * preserving anonymous/collective authorship without inventing unconfirmed
 * individual attribution.
 */
export const researchSynthesisData: ResearchSynthesisData = {
  sectionTitle: 'Collective Conclusion & Synthesis',
  intro:
    'Across four complementary angles, including song and lyrical analysis, documentary video interpretation, student perspective interviews across Massachusetts and New Jersey, and EDUC 218 course scholarship, our group reached a clear, nuanced conclusion about the role hip-hop can play inside education.',
  collectiveConclusionAttributionNote:
    'Collective Group Synthesis (adapted from Group Research Document, pp. 16–18; compiled across group members without altering unattributed group authorship).',
  collectiveConclusionParagraphs: [
    'Looking across “The Bigger Picture,” its music video imagery, four high school perspective interviews, and readings by Tricia Rose and Marc Lamont Hill, our research shows that hip-hop holds far deeper intellectual, emotional, and civic substance than commercial stereotypes suggest. Through literary craft, documentary cinematography, and candid personal storytelling, hip-hop gives listeners and students a vocabulary to examine racism, inequality, grief, identity, and collective action.',
    'Equally important, our interviews show a persistent gap between students’ cultural lives and traditional school classrooms. Participants at Malden, South River, and Barnstable high schools varied in how they preferred to learn. Some thrived in collaborative group discussions, while others preferred private reflective writing. All pointed toward greater engagement when assignments connected respectfully to their real experiences and removed fear of peer judgment.',
    'Bringing hip-hop into education does not mean replacing classic literature or assuming every student connects to hip-hop in the same way. Instead, offering hip-hop alongside canonical texts, paired with critical media literacy, open examination of artistic contradictions, and private reflective space, expands how schools recognize student intelligence and multimodal literacy.',
  ],
  synthesizedPillars: [
    {
      label: 'Beyond entertainment',
      description:
        'Song lyrics, broadcast news audio, and documentary street visuals demonstrate that hip-hop operates as public journalism, historical memory, and social criticism.',
    },
    {
      label: 'Balanced classroom bridge',
      description:
        'Connecting lyrics with canonical poetry, history coursework, and private writing prompts helps bridge personal experience and formal academic standards.',
    },
    {
      label: 'Choice over uniformity',
      description:
        'Interviews remind educators that students differ: combining group dialogue, confidential quickwrites, and choice of cultural texts avoids forcing a single mold.',
    },
    {
      label: 'Critical complexity',
      description:
        'Examining both empowering civic messages and tensions around commercialism, fear, or armed protest develops honest critical thinking rather than shallow praise.',
    },
  ],
  limitationsAndCaveats: [
    'Qualitative scope: Our four interviews represent insightful student perspectives across three schools in two states, not a comprehensive national survey.',
    'Realistic educational claims: Our findings identify promising pathways for student engagement, trust, and critical literacy without claiming experimental proof of higher grades or test scores.',
    'Traditional academics remain vital: Hip-hop pedagogy expands curriculum choices and analytical entry points alongside, rather than in place of, canonical literature and foundational writing skills.',
  ],
  individualConclusions: [],
  closingStatement:
    'Hip-hop is not only something we listen to. It is something we can learn from.',
};
