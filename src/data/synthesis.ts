import { ResearchSynthesisData } from '@/types';

/**
 * Research Synthesis & Conclusion Data
 *
 * Add individual team conclusions to `individualConclusions` as each member completes theirs.
 */
export const researchSynthesisData: ResearchSynthesisData = {
  sectionTitle: 'Emerging Synthesis',
  intro:
    'Bringing together lyrical analysis, visual documentation, interview design, and course scholarship points toward a shared preliminary finding: hip-hop operates far beyond entertainment when examined through the voices and media that sustain it.',
  preliminaryFindings: [
    {
      label: 'Personal expression',
      description:
        'Gives artists and students a direct language to articulate fear, vulnerability, resilience, and everyday reality.',
    },
    {
      label: 'Community identity',
      description:
        'Builds shared belonging through collective storytelling, visual solidarity, and recognition across lived struggles.',
    },
    {
      label: 'Social & political commentary',
      description:
        'Connects personal experiences to institutional issues including policing, inequality, incarceration, and civic participation.',
    },
    {
      label: 'Historical & media literacy',
      description:
        'Challenges audiences to read sound, lyrics, protest signs, clothing, and camera framing together across historical contexts.',
    },
    {
      label: 'Educational possibility',
      description:
        'Offers English, history, and media classrooms an engaging bridge between students’ lived knowledge and critical inquiry.',
    },
  ],
  ongoingNote:
    'Because interviews and individual group conclusions are still underway, this synthesis remains intentionally open. Final reflections from each team member will be incorporated as fieldwork concludes.',
  individualConclusions: [],
  closingStatement:
    'Hip-hop is not only something we listen to. It is something we can learn from.',
};
