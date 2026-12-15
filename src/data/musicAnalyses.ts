import { SongAnalysis } from '@/types';

/**
 * Primary Song Analysis Dataset
 *
 * Contributor: Roy K. (Lyrical & thematic analysis from group PDF, pp. 2-4)
 * Supplemental observable audio/production note is clearly distinguished from the
 * original group research and verified against public credits.
 */
export const songAnalyses: SongAnalysis[] = [
  {
    id: 'the-bigger-picture-lil-baby',
    contributor: 'Roy K.',
    title: 'The Bigger Picture',
    artist: 'Lil Baby',
    releaseYear: 2020,
    youtubeUrl: 'https://www.youtube.com/watch?v=_VDGysJGNoI',
    youtubeId: '_VDGysJGNoI',
    editorialHeadline: 'The Bigger Picture: When Music Becomes Social Commentary',
    introduction:
      'Released on June 12, 2020 amid nationwide uprisings over the killings of George Floyd and Breonna Taylor, Lil Baby’s “The Bigger Picture” illustrates how a mainstream hip-hop record can operate far beyond entertainment. Combining first-person memory with public critique, the track links lived experience to systemic inequality, policing, incarceration, community solidarity, and political participation.',
    overallMessage: [
      'Demonstrates that hip-hop extends beyond entertainment and serves as a platform for political expression, social criticism, and education.',
      'Connects personal experiences to larger societal issues, including racial inequality, police brutality, and incarceration.',
      'Emphasizes the importance of collective action and acknowledges that societal change takes time.',
    ],
    lyricalInterpretations: [
      {
        id: 'systemic-inequality',
        theme: '1. Systemic inequality as a broader societal issue',
        excerpt: '“It’s bigger than black and white”',
        analysis:
          'Emphasizes that racial inequality is part of a broader societal problem rather than simply a conflict between racial groups.',
        significance:
          'Uses personal experiences to raise awareness of broader institutional and societal issues.',
      },
      {
        id: 'environmental-influence',
        theme: '2. Relationship between environment and individual behavior',
        excerpt: '“We just some products of our environment”',
        analysis:
          'Highlights how socioeconomic circumstances, upbringing, and limited opportunities can influence individual behavior.',
        significance:
          'Encourages critical thinking by allowing students to examine the relationship between personal experiences and larger societal issues.',
      },
      {
        id: 'fear-and-trauma',
        theme: '3. Fear and psychological responses to law enforcement',
        excerpt: '“I see blue lights, I get scared and start runnin’”',
        analysis:
          'Communicates the psychological effects of negative experiences with law enforcement.',
        significance:
          'Provides opportunities for classroom discussions about racial inequality, incarceration, activism, and socioeconomic conditions.',
      },
      {
        id: 'artistic-responsibility',
        theme: '4. The responsibility that accompanies cultural influence',
        excerpt: '“I got power, now I gotta say somethin’”',
        analysis:
          "Demonstrates Lil Baby's recognition of his influence and social responsibility as a successful artist.",
        significance:
          'Demonstrates how artists can use their cultural influence to participate in political discourse.',
      },
      {
        id: 'knowledge-and-education',
        theme: '5. Knowledge and education as sources of empowerment',
        excerpt: '“Knowledge is power”',
        analysis:
          'Emphasizes the importance of education and awareness in creating societal change.',
        significance:
          'Demonstrates how hip-hop can function as a form of informal education.',
      },
      {
        id: 'community-solidarity',
        theme: '6. Collective solidarity and mutual endurance',
        excerpt: '“They know that we can storm any weather”',
        analysis:
          'Highlights community solidarity and the strength of collective action.',
        significance:
          'Encourages civic engagement through voting, protesting, and collective action.',
      },
      {
        id: 'social-activism',
        theme: '7. Wordplay on legal testimony and political activism',
        excerpt: '“I won’t take the stand, but I’ll take a stand for what I believe”',
        analysis:
          'Uses wordplay to distinguish legal testimony from social activism.',
        significance:
          'Students can analyze literary techniques such as metaphors, symbolism, repetition, and wordplay through hip-hop lyrics.',
      },
    ],
    literaryTechniques: [
      {
        technique: 'Personal storytelling',
        detail:
          'Personal storytelling allows Lil Baby to communicate his lived experiences and establish credibility with his audience.',
      },
      {
        technique: 'Metaphor & simile',
        detail:
          'The comparison of incarcerated individuals to animals in cages communicates dehumanization.',
      },
      {
        technique: 'Symbolism',
        detail:
          'The symbolism of chains represents oppression and restricted freedom.',
      },
      {
        technique: 'Repetition',
        detail:
          'Repetition of the chorus reinforces the central message and encourages listeners to reflect on societal issues.',
      },
      {
        technique: 'Wordplay & contrast',
        detail:
          'The contrast between the expected protective role of police and his personal fear of law enforcement highlights contradictions within his lived experiences.',
      },
      {
        technique: 'Imagery of grieving families',
        detail:
          'References to grieving mothers humanize the consequences of violence and incarceration.',
      },
      {
        technique: 'Juxtaposition',
        detail:
          'The contrast between the expected protective role of police and his personal fear of law enforcement highlights contradictions within his lived experiences.',
      },
      {
        technique: 'Documentary news reporting audio',
        detail:
          'The news reports in the introduction establish historical context and connect the song to real-world events.',
      },
    ],
    complexitiesOfHipHop: {
      summary:
        'These contradictions demonstrate that hip-hop artists can critically reflect on their past experiences, develop their identities, and communicate complex perspectives.',
      points: [
        'Lil Baby acknowledges his previous lyrics about drugs and violence while encouraging younger generations to vote.',
        'He criticizes police corruption while acknowledging that not all police officers are corrupt.',
        'He expresses anger and frustration while recognizing the importance of peace.',
      ],
    },
    productionAnalysis: {
      producers: 'Produced by Section 8 and Noah (Noah Pettigrew)',
      releaseDate: 'Released June 12, 2020 (Quality Control Music / Motown / Capitol Records)',
      openingAudio:
        'The news reports in the introduction establish historical context and connect the song to real-world events.',
      instrumental:
        'Analyze its lyrics, beats, message, and cultural significance.',
      rhythmAndBeat:
        'Repetition of the chorus reinforces the central message and encourages listeners to reflect on societal issues.',
      vocalDelivery:
        'Personal storytelling allows Lil Baby to communicate his lived experiences and establish credibility with his audience.',
      scopeNote:
        'Explain how the artist uses music to communicate personal experiences or address larger social, cultural, or political issues.',
    },
    culturalAndPoliticalSignificance: [
      'Provides a platform for communicating experiences within marginalized communities.',
      'Uses personal experiences to raise awareness of broader institutional and societal issues.',
      'Encourages civic engagement through voting, protesting, and collective action.',
      'Demonstrates how artists can use their cultural influence to participate in political discourse.',
      'Creates opportunities for listeners from different backgrounds to understand perspectives outside their own lived experiences.',
    ],
    educationalSignificance: [
      'Demonstrates how hip-hop can function as a form of informal education.',
      'Students can analyze literary techniques such as metaphors, symbolism, repetition, and wordplay through hip-hop lyrics.',
      'Provides opportunities for classroom discussions about racial inequality, incarceration, activism, and socioeconomic conditions.',
      'Encourages critical thinking by allowing students to examine the relationship between personal experiences and larger societal issues.',
      "Incorporating hip-hop into classrooms can help bridge the gap between academic material and students' cultural experiences.",
    ],
    sourceNote:
      'MY ANALYSIS:',
  },
];
