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
      'Demonstrates that hip-hop extends beyond commercial entertainment to serve as a platform for political expression, social criticism, and public education, revealing issues rooted across institutions rather than isolated moments.',
      'Connects personal lived experiences directly to systemic social problems, including racial inequality, police brutality, incarceration, and environmental pressures shaped by neighborhood inequality.',
      'Recognizes the urgency of collective action and social responsibility while remaining candid about how gradual and difficult lasting societal change is.',
      'Models how an artist can redirect mainstream visibility and cultural influence toward community advocacy and civic participation.',
    ],
    lyricalInterpretations: [
      {
        id: 'systemic-inequality',
        theme: '1. Systemic inequality as a broader societal issue',
        excerpt: '“It’s bigger than black and white”',
        analysis:
          'Reframes racial injustice not merely as isolated conflict between individuals or racial groups, but as a deeper structural condition embedded across institutions and everyday life.',
        significance:
          'Challenges listeners and classrooms to examine underlying systems rather than treating protests as disconnected incidents.',
      },
      {
        id: 'environmental-influence',
        theme: '2. Relationship between environment and individual behavior',
        excerpt: '“We just some products of our environment”',
        analysis:
          'Points to how socioeconomic conditions, neighborhood circumstances, upbringing, and unequal opportunity structures shape daily choices and survival strategies.',
        significance:
          'Counteracts simplistic moral blame by placing individual actions inside structural and economic context.',
      },
      {
        id: 'fear-and-trauma',
        theme: '3. Fear and psychological responses to law enforcement',
        excerpt: '“I see blue lights, I get scared and start runnin’”',
        analysis:
          'Captures the lasting emotional and psychological toll of negative interactions with police, which persists even after achieving wealth and commercial fame.',
        significance:
          'Demonstrates how trauma operates across time and class boundaries, anchoring political critique in bodily vulnerability.',
      },
      {
        id: 'artistic-responsibility',
        theme: '4. The responsibility that accompanies cultural influence',
        excerpt: '“I got power, now I gotta say somethin’”',
        analysis:
          'Marks an explicit shift toward public accountability: recognizing that wide reach brings a responsibility to address community struggle rather than remain silent.',
        significance:
          'Illustrates critical agency through an artist’s choice to repurpose commercial visibility as a civic platform.',
      },
      {
        id: 'knowledge-and-education',
        theme: '5. Knowledge and education as sources of empowerment',
        excerpt: '“Knowledge is power”',
        analysis:
          'Underscores education, awareness, and critical understanding as necessary tools for navigating society and demanding accountable change.',
        significance:
          'Connects directly to our project’s central argument that hip-hop values critical learning and informed empowerment.',
      },
      {
        id: 'community-solidarity',
        theme: '6. Collective solidarity and mutual endurance',
        excerpt: '“They know that we can storm any weather”',
        analysis:
          'Highlights collective resilience and unity, portraying shared endurance rather than isolated struggle as the foundation for confronting systemic hardship.',
        significance:
          'Reinforces community belonging (Echoing Theme 02 and Tricia Rose’s account of connection).',
      },
      {
        id: 'social-activism',
        theme: '7. Wordplay on legal testimony and political activism',
        excerpt: '“I won’t take the stand, but I’ll take a stand for what I believe”',
        analysis:
          'Uses sharp double-meaning wordplay on “take the stand” to contrast reluctance toward courtroom testimony with public commitment to civic justice.',
        significance:
          'Demonstrates compressed poetic craft that rewards close literary reading in English classrooms.',
      },
    ],
    literaryTechniques: [
      {
        technique: 'Personal storytelling',
        detail:
          'Drawing on firsthand experience establishes credibility and connects individual life to public injustice.',
      },
      {
        technique: 'Metaphor & simile',
        detail:
          'Comparing incarcerated people to animals kept in cages conveys the dehumanizing realities of mass incarceration.',
      },
      {
        technique: 'Symbolism',
        detail:
          'References to chains evoke histories of oppression, restricted freedom, and institutional control.',
      },
      {
        technique: 'Repetition',
        detail:
          'Repeating “It’s bigger than black and white” reinforces the song’s central thesis as a persistent moral refrain.',
      },
      {
        technique: 'Wordplay & contrast',
        detail:
          'Opposing legal versus civic meanings of “taking a stand” packs cultural code, skepticism toward institutions, and activist conviction into one line.',
      },
      {
        technique: 'Imagery of grieving families',
        detail:
          'Evoking grieving mothers shifts focus from abstract crime or protest statistics to intimate human and family loss.',
      },
      {
        technique: 'Juxtaposition',
        detail:
          'Placing the expected protective ideal of law enforcement alongside an automatic impulse to run exposes everyday tension.',
      },
      {
        technique: 'Documentary news reporting audio',
        detail:
          'Opening with broadcast news reports roots the track in real-world historical events rather than fictional entertainment.',
      },
    ],
    complexitiesOfHipHop: {
      summary:
        'Our analysis avoids portraying Lil Baby or hip-hop as simplistic or morally uniform. Much of the song’s honesty comes from openly voicing unresolved contradictions.',
      points: [
        'He acknowledges that his earlier catalog often focused on drugs and street violence, yet uses this track to urge listeners toward voter registration and civic awareness.',
        'He sharply criticizes police corruption and violence while explicitly avoiding painting every individual officer identically.',
        'Fury, disillusionment, and trauma coexist in the same verses alongside explicit calls for peace and patience through struggle.',
        'Rather than weakening its educational value, these tensions give teachers and students real material for nuanced critical discussion.',
      ],
    },
    productionAnalysis: {
      producers: 'Produced by Section 8 and Noah (Noah Pettigrew)',
      releaseDate: 'Released June 12, 2020 (Quality Control Music / Motown / Capitol Records)',
      openingAudio:
        'Opens with layered broadcast news audio clips documenting national protests and police violence before the primary verse enters, immediately establishing a documentary frame.',
      instrumental:
        'Built around somber, atmospheric minor-toned piano chords and restrained textures rather than celebratory club energy.',
      rhythmAndBeat:
        'Uses a steady, stripped-back trap drum cadence that leaves spacious headroom for spoken-word clarity and rhythmic emphasis.',
      vocalDelivery:
        'Delivered in an unhurried, direct, conversational cadence devoid of boastful vocal gloss, mirroring solemn testimonial storytelling while building urgency across the chorus.',
      scopeNote:
        'Gap note & supplemental attribution: While Roy K.’s primary PDF analysis focused on lyrics and visual cinematography, the observable audio summary above integrates verified recording credits and sonic listening observations without fabricating unverified key signatures, tempo/BPM measurements, or sample clearances.',
    },
    culturalAndPoliticalSignificance: [
      'Creates a high-visibility platform for articulating lived realities often excluded from mainstream civic commentary.',
      'Transforms personal fear and family grief into public discussion of incarceration, policing, and inequality.',
      'Encourages active political engagement, voter registration, and community solidarity.',
      'Shows how popular cultural figures participate in public debate alongside activists and journalists.',
      'Allows listeners outside affected communities to encounter firsthand testimonies of systemic pressure.',
    ],
    educationalSignificance: [
      'Literary analysis: practicing close reading of metaphor, symbolism, repetition, juxtaposition, and wordplay.',
      'Critical literacy: examining how language challenges institutional narratives and expresses power.',
      'Historical awareness: connecting the 2020 uprisings to longer U.S. civil rights struggles.',
      'Media literacy: comparing mainstream news excerpts opening the track against the artist’s first-person framing.',
      'Civic participation & social inequality: creating thoughtful, evidence-based classroom dialogue.',
    ],
    sourceNote:
      'Primary lyrical/thematic analysis by Roy K. (Group Research Document, pp. 2–4); sonic & production context labeled separately as supplemental metadata.',
  },
];
