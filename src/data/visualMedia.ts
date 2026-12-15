import { VisualEssay } from '@/types';

/**
 * Visual & Documentary Essay Data
 *
 * All ten frames are sourced from Lil Baby's "The Bigger Picture" official music video (2020).
 * Optional `timestamp` properties can be added to individual frames once exact video timecodes are logged.
 */
export const visualEssay: VisualEssay = {
  contributor: 'Roy K.',
  sectionTitle: 'The Bigger Picture: Reading Beyond the Lyrics',
  intro:
    'Music videos do not simply illustrate lyrics; they construct arguments through framing, color, gesture, clothing, and public space. Alongside the track’s audio and verse, the visuals in “The Bigger Picture” turn street demonstrations, protest signs, and everyday communities into a documentary record.',
  youtubeId: '_VDGysJGNoI',
  youtubeUrl: 'https://www.youtube.com/watch?v=_VDGysJGNoI',
  videoCaption: 'Lil Baby, “The Bigger Picture,” Official Music Video (2020).',
  groups: [
    {
      id: 'solidarity-and-identity',
      title: 'Solidarity and identity',
      subtitle:
        'Matching Black Lives Matter shirts, raised fists, and direct camera engagement anchor the video in collective expression rather than solo celebrity.',
      layoutHint: 'paired-lead',
      imageNumbers: [1, 5],
    },
    {
      id: 'community-activism',
      title: 'Community activism',
      subtitle:
        'Megaphones, wide street framing, and campus apparel connect everyday demonstrators to broader movements and educational institutions.',
      layoutHint: 'alternating',
      imageNumbers: [2, 4],
    },
    {
      id: 'authority-and-resistance',
      title: 'Authority and resistance',
      subtitle:
        'Juxtaposing uniformed law enforcement with armed demonstrators highlights institutional power, self-protection, and the competing tensions within protest spaces.',
      layoutHint: 'contrast',
      imageNumbers: [3, 6],
    },
    {
      id: 'civic-participation-and-public-memory',
      title: 'Civic participation and public memory',
      subtitle:
        'Handwritten signs, electoral calls to action, and smartphones turn street protest into civic communication and citizen documentation.',
      layoutHint: 'memory-pair',
      imageNumbers: [7, 8],
    },
    {
      id: 'historical-and-generational-connections',
      title: 'Historical and generational connections',
      subtitle:
        'References to civil rights history alongside children standing at the front of the march frame the movement as both inherited and ongoing.',
      layoutHint: 'generational',
      imageNumbers: [9, 10],
    },
  ],
  frames: [
    {
      id: 'image-1',
      imageNumber: 1,
      title: 'Raised Fists and Community Solidarity',
      themeGroup: 'Solidarity and identity',
      src: '/images/bigger-picture/image-01.jpg',
      width: 480,
      height: 320,
      alt: 'Black-and-white frame of a crowd of demonstrators wearing matching Black Lives Matter shirts with raised fists and a protest sign reading Defund the Police in the lower left.',
      caption:
        'Raised fists and matching Black Lives Matter shirts frame resistance as shared identity rather than an isolated personal statement.',
      analysisPoints: [
        'Raised fists operate as a widely recognized gesture of resistance, empowerment, and collective solidarity.',
        'Matching Black Lives Matter shirts visually reinforce shared identity and unified purpose across the crowd.',
        'Black-and-white color grading establishes a serious, documentary-style atmosphere.',
        'Demonstrates how hip-hop visuals communicate collective struggles rather than centering a solitary artist.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-2',
      imageNumber: 2,
      title: 'Activism and Community Participation',
      themeGroup: 'Community activism',
      src: '/images/bigger-picture/image-02.jpg',
      width: 2048,
      height: 1140,
      alt: 'Black-and-white street photograph from the music video showing Lil Baby holding a megaphone while marching alongside demonstrators wearing Black Lives Matter shirts in a downtown city square.',
      caption:
        'Carrying a megaphone inside a crowd of demonstrators ties the artist’s voice directly to grassroots street participation.',
      analysisPoints: [
        'The megaphone symbolizes the amplification of community voices in public space.',
        'Surrounding marchers emphasize collective participation in social movements rather than celebrity spectacle.',
        'Visually echoes the song’s lyrical theme of redirecting personal influence toward public issues.',
        'Illustrates the living relationship between hip-hop culture and real-world activism.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-3',
      imageNumber: 3,
      title: 'Police Presence',
      themeGroup: 'Authority and resistance',
      src: '/images/bigger-picture/image-03.jpg',
      width: 2048,
      height: 1139,
      alt: 'Color frame showing Atlanta Police patrol vehicles parked along a city street with uniformed officers standing together near the intersection.',
      caption:
        'Uniformed officers and patrol vehicles establish institutional authority in everyday urban space, establishing police presence without independently depicting police brutality.',
      analysisPoints: [
        'Police cruisers and uniformed officers visually represent institutional state authority.',
        'Grounds the song’s lyrics about law enforcement in recognizable, everyday city intersections.',
        'Creates a sharp visual contrast between uniformed authority and community protest footage.',
        'Invites viewers to examine the everyday relationship between law enforcement and local communities.',
        'Importantly, this frame establishes police presence without independently depicting police brutality.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-4',
      imageNumber: 4,
      title: 'Community March',
      themeGroup: 'Community activism',
      src: '/images/bigger-picture/image-04.jpg',
      width: 2044,
      height: 1126,
      alt: 'Wide black-and-white shot of demonstrators marching across a city bridge carrying protest signs, including a participant wearing a Morehouse College shirt.',
      caption:
        'A wide-angle lens captures demonstrators moving across public roads while a Morehouse College shirt links campus identity to civic action.',
      analysisPoints: [
        'Wide camera framing emphasizes the scale and breadth of collective participation across the street.',
        'Demonstrators reclaim public roadways to express political beliefs and carry handwritten messages.',
        'Morehouse College clothing introduces a direct visual connection between educational institutions, cultural identity, and activism.',
        'Reinforces how collective civic action extends far beyond individual experience.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-5',
      imageNumber: 5,
      title: 'Shared Identity and Cultural Expression',
      themeGroup: 'Solidarity and identity',
      src: '/images/bigger-picture/image-05.jpg',
      width: 2042,
      height: 1110,
      alt: 'Color medium shot of Lil Baby performing directly toward the camera surrounded by peers and demonstrators wearing matching Black Lives Matter T-shirts.',
      caption:
        'Performing shoulder-to-shoulder in matching shirts with direct eye contact turns style and group framing into an intimate public address.',
      analysisPoints: [
        'Matching Black Lives Matter shirts communicate solidarity through coordinated everyday clothing.',
        'Direct engagement with the camera lens creates an immediate personal connection with the viewer.',
        'Tight group framing keeps the visual focus on community presence rather than individual luxury or celebrity.',
        'Shows how fashion, performance, and framing work together as vehicles of hip-hop expression.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-6',
      imageNumber: 6,
      title: 'Armed Demonstrators',
      themeGroup: 'Authority and resistance',
      src: '/images/bigger-picture/image-06.jpg',
      width: 2048,
      height: 1128,
      alt: 'Low-angle color photograph of seven demonstrators standing in formation wearing black tactical vests, berets, and protective gear while raising their fists and holding firearms.',
      caption:
        'Shot from a low angle, raised fists alongside tactical gear and firearms surface the tension between peaceful protest and armed self-defense.',
      analysisPoints: [
        'Raised fists, protective gear, and firearms evoke visual traditions of organized resistance and self-defense.',
        'The low camera angle visually conveys resolve, strength, and collective authority.',
        'Connects directly to lyrical themes addressing fear, personal protection, and survival.',
        'Introduces the real complexities within protest movements, specifically the tension between peaceful demonstration and armed self-protection.',
        'Provides space to examine differing philosophies of political resistance from an analytical perspective.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-7',
      imageNumber: 7,
      title: 'Voting and Political Participation',
      themeGroup: 'Civic participation and public memory',
      src: '/images/bigger-picture/image-07.jpg',
      width: 1976,
      height: 1098,
      alt: 'Color frame of a masked demonstrator holding a handwritten sign on a wooden yardstick reading No More Police Brutality! Vote! in front of an iron fence and brick church.',
      caption:
        'A handmade yardstick sign reading “No More Police Brutality! Vote!” bridges street protest directly to electoral participation.',
      analysisPoints: [
        'The handwritten protest sign explicitly links opposition to police brutality with casting a ballot.',
        'Visually reinforces Lil Baby’s lyrical call encouraging younger generations to engage politically and vote.',
        'Shows how everyday citizens use accessible, handmade tools to broadcast clear political demands.',
        'Supports the song’s broader message about shared civic responsibility beyond passive spectatorship.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-8',
      imageNumber: 8,
      title: 'Breonna Taylor and Historical Awareness',
      themeGroup: 'Civic participation and public memory',
      src: '/images/bigger-picture/image-08.jpg',
      width: 2048,
      height: 1131,
      alt: 'Color street frame showing marchers holding a cardboard sign reading No Justice No Peace and a white poster reading #Breonna Taylor #Say Her Name #Black Lives Matter while a demonstrator records on a smartphone.',
      caption:
        'Named hashtags and a raised smartphone preserve public memory while documenting the moment from inside the crowd.',
      analysisPoints: [
        'The poster invokes Breonna Taylor and the Say Her Name movement, anchoring the video in specific real-world lives.',
        'Links the music video to concrete individuals and national public memory rather than abstract slogans.',
        'A marcher filming on a smartphone illustrates how everyday technology documents and circulates protest narratives.',
        'Demonstrates how hip-hop media preserves memory and opens classroom discussions around historical and media literacy.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-9',
      imageNumber: 9,
      title: 'Community Leadership and Historical Connections',
      themeGroup: 'Historical and generational connections',
      src: '/images/bigger-picture/image-09.jpg',
      width: 2030,
      height: 1110,
      alt: 'Black-and-white frame of marchers in Atlanta including a participant wearing a Spelman College shirt, Lil Baby holding a megaphone, and a background sign quoting Martin Luther King Jr. on injustice everywhere.',
      caption:
        'Spelman College apparel, a megaphone, and a Martin Luther King Jr. sign link 2020 street organizing to Atlanta’s civil rights lineage.',
      analysisPoints: [
        'The megaphone foregrounds the amplification of community leadership and marginalized voices.',
        'Spelman College clothing deepens the visual bridge between historically Black higher education and community activism.',
        'A background protest sign quoting Martin Luther King Jr. directly links contemporary marches to earlier civil rights struggles.',
        'Documentary-style black-and-white framing underscores the continuity between past movements and present experience.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
    {
      id: 'image-10',
      imageNumber: 10,
      title: 'Intergenerational Activism',
      themeGroup: 'Historical and generational connections',
      src: '/images/bigger-picture/image-10.jpg',
      width: 2048,
      height: 1132,
      alt: 'Black-and-white group composition showing a young child in the foreground beside adults in Black Lives Matter shirts holding signs reading You Cant Kill a God and Defund the Police.',
      caption:
        'A young child standing in the foreground alongside varied protest signs emphasizes what social change means across generations.',
      analysisPoints: [
        'Featuring both children and adults demonstrates the intergenerational stakes of community organizing.',
        'Distinct handwritten signs communicate diverse perspectives, demands, and expressions of resistance within one gathering.',
        'Placing a child in the foreground highlights that efforts for social change are carried out with future generations in mind.',
        'The collective grouping stresses shared responsibility and the transmission of cultural and political awareness across age groups.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
  ],
  cinematography: {
    heading: 'Cinematography and multimodal literacy',
    intro:
      'Viewed together, these ten frames reveal how deliberate visual choices shape meaning alongside the music. Rather than treating video as background decoration, “The Bigger Picture” composes an argument using camera distance, angle, color, and everyday artifacts.',
    techniques: [
      {
        aspect: 'Alternating black-and-white and color footage',
        observation:
          'Shifting between monochrome documentary framing and contemporary color brings historical gravity into direct conversation with the urgency of the present moment.',
      },
      {
        aspect: 'Wide shots vs. close-ups',
        observation:
          'Wide street angles capture the scale and public reach of collective marches, while tighter medium and close frames invite personal, emotional connection with individual participants.',
      },
      {
        aspect: 'Low camera angles',
        observation:
          'Shooting demonstrators from slightly below eye level visually communicates resolve, strength, and agency.',
      },
      {
        aspect: 'Visual literacy in everyday signs, dress, and gesture',
        observation:
          'Handwritten cardboard signs, HBCU and Black Lives Matter apparel, raised fists, and public intersections function as readable cultural texts in their own right.',
      },
    ],
    multimodalLiteracy: {
      heading: 'Why multimodal literacy matters',
      body: [
        'Traditional schooling often treats printed prose as the primary or only legitimate way to express complex ideas. Yet “The Bigger Picture” demonstrates that knowledge, critique, and historical memory move simultaneously across spoken lyrics, instrumental tone, camera framing, clothing, signage, and shared public space.',
        'Reading hip-hop through multimodal literacy trains students and viewers to analyze how sound, image, language, and media framing combine to shape public understanding.',
      ],
    },
  },
};
