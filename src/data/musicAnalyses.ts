import { SongAnalysis } from '@/types';

/**
 * Song Analysis Collection
 *
 * To add another song analysis later, append a new SongAnalysis object
 * to `songAnalyses`. Leave `productionAnalysis` undefined until
 * beat/instrumental findings are completed.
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
      'Released in June 2020 during nationwide protests against racial injustice and police violence, Lil Baby’s “The Bigger Picture” illustrates how a mainstream hip-hop record can operate far beyond entertainment. Combining first-person storytelling with public critique, the track links the artist’s own life to wider questions of inequality, policing, incarceration, community solidarity, and political participation.',
    overallMessage: [
      'Demonstrates that hip-hop extends beyond commercial entertainment to serve as a platform for political expression, social criticism, and public education.',
      'Connects personal lived experiences directly to systemic social problems, including racial inequality, police brutality, and mass incarceration.',
      'Recognizes the urgency of collective action while remaining realistic about how difficult and slow lasting social change can be.',
      'Models how an artist can redirect mainstream visibility and cultural influence toward public expression on issues affecting their community.',
    ],
    lyricalInterpretations: [
      {
        id: 'systemic-inequality',
        theme: 'Systemic inequality',
        excerpt: '“It’s bigger than black and white”',
        analysis:
          'Reframes racial injustice not merely as isolated conflict between individuals or racial groups, but as a deeper structural problem embedded across institutions and society.',
      },
      {
        id: 'environmental-influence',
        theme: 'Environmental influence',
        excerpt: '“We just some products of our environment”',
        analysis:
          'Points to how socioeconomic conditions, neighborhood circumstances, upbringing, and restricted opportunities shape everyday choices and outcomes.',
      },
      {
        id: 'fear-and-trauma',
        theme: 'Fear and psychological trauma',
        excerpt: '“I see blue lights, I get scared and start runnin’”',
        analysis:
          'Captures the visceral, ongoing psychological impact of negative encounters with law enforcement—even from someone who has achieved public success.',
      },
      {
        id: 'artistic-responsibility',
        theme: 'Artistic influence and responsibility',
        excerpt: '“I got power, now I gotta say somethin’”',
        analysis:
          'Marks a deliberate turn toward accountability: recognizing that commercial reach carries a responsibility to speak openly about community concerns.',
      },
      {
        id: 'knowledge-and-education',
        theme: 'Knowledge and education',
        excerpt: '“Knowledge is power”',
        analysis:
          'Underscores education, awareness, and critical understanding as essential tools for navigating society and building meaningful change.',
      },
      {
        id: 'community-solidarity',
        theme: 'Community solidarity',
        excerpt: '“They know that we can storm any weather”',
        analysis:
          'Emphasizes collective endurance and mutual support, framing community resilience as the foundation for facing systemic hardship together.',
      },
      {
        id: 'social-activism',
        theme: 'Social activism',
        excerpt: '“I won’t take the stand, but I’ll take a stand for what I believe”',
        analysis:
          'Uses sharp wordplay on the phrase “take the stand” to draw a distinction between cooperating with legal testimony and standing publicly for moral and social convictions.',
      },
    ],
    literaryTechniques: [
      {
        technique: 'Personal storytelling',
        detail:
          'Drawing on his own lived experiences allows Lil Baby to speak with immediacy and establish trust with listeners who recognize those realities.',
      },
      {
        technique: 'Metaphor & simile',
        detail:
          'Comparing incarcerated people to animals in cages conveys the dehumanizing weight of the carceral system in stark, unforgettable terms.',
      },
      {
        technique: 'Symbolism',
        detail:
          'References to chains evoke long histories of oppression, restricted freedom, and institutional control.',
      },
      {
        technique: 'Repetition',
        detail:
          'The returning chorus anchors the central thesis—that the struggle is larger than surface divisions—prompting listeners to reflect on the wider picture.',
      },
      {
        technique: 'Wordplay',
        detail:
          'Pivoting on legal versus civic meanings of “taking a stand” packs cultural code, skepticism toward courts, and activist resolve into a single line.',
      },
      {
        technique: 'Imagery',
        detail:
          'Portraying grieving mothers humanizes the toll of violence and incarceration, shifting focus from abstract statistics to family loss.',
      },
      {
        technique: 'Juxtaposition',
        detail:
          'Contrasting the expected protective role of policing with an instinctive fear of flashing blue lights exposes the contradiction within lived experience.',
      },
      {
        technique: 'Documentary news audio',
        detail:
          'Opening the track with broadcast news reports roots the lyrics in specific real-world events, blurring the line between journalism and song.',
      },
    ],
    complexitiesOfHipHop: {
      summary:
        'A serious reading of “The Bigger Picture” resists flattening the artist into an uncomplicated hero or villain. Part of the song’s honesty lies in holding contradictions together in public.',
      points: [
        'Lil Baby openly acknowledges his past music centered on drugs and street violence while still urging younger listeners to register and vote.',
        'He sharply criticizes police corruption and misconduct while recognizing that not every individual officer is corrupt.',
        'He expresses raw anger and frustration at systemic injustice while still affirming the value of peace.',
        'Taken together, these tensions show that hip-hop can serve as a space for artists to reflect critically on their past, evolve their identities, and voice complex, conflicting truths.',
      ],
    },
    // `productionAnalysis` is intentionally left undefined until beat, rhythm, and vocal delivery research is completed.
    culturalAndPoliticalSignificance: [
      'Creates a high-visibility platform for articulating experiences from marginalized communities.',
      'Translates personal memory and grief into broader awareness of institutional inequality.',
      'Encourages civic engagement through voting, public protest, and collective organizing.',
      'Demonstrates how popular music artists enter political discourse without waiting for traditional media permission.',
      'Invites listeners outside those communities to encounter perspectives absent from their own day-to-day lives.',
    ],
    educationalSignificance: [
      'Literary devices: examining metaphor, symbolism, repetition, juxtaposition, and wordplay through contemporary verse.',
      'Personal narrative: exploring how first-person testimony bridges individual life and structural analysis.',
      'Historical context: tracing connections between the 2020 protests and longer civil rights movements.',
      'Media literacy: analyzing how news clips and hip-hop lyrics frame the same public events differently.',
      'Social issues & critical thinking: opening informed classroom dialogue around inequality, incarceration, policing, and civic action.',
    ],
    sourceNote:
      'Analysis by Roy K., based on Lil Baby, “The Bigger Picture” (2020), Official Music Video.',
  },
];
