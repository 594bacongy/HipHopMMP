import { VisualEssay } from '@/types';

/**
 * Visual & Documentary Essay Data
 *
 * All ten frames are sourced from Lil Baby's "The Bigger Picture" official music video (2020).
 * Optional `timestamp` properties can be added to individual frames once exact video timecodes are logged.
 */
export const visualEssay: VisualEssay = {
  contributor: 'Roy K.',
  sectionTitle: 'Visual or Video Analysis - Roy',
  intro:
    'Select one music video, album cover, photograph, or relevant video. Analyze its message, symbolism, and cultural significance. Explain how the visual communicates ideas or experiences that may be overlooked by mainstream media.',
  youtubeId: '_VDGysJGNoI',
  youtubeUrl: 'https://www.youtube.com/watch?v=_VDGysJGNoI',
  videoCaption: 'the bigger picture MV',
  groups: [
    {
      id: 'solidarity-and-identity',
      title: 'Solidarity and identity',
      subtitle:
        'Raised fists symbolize resistance, empowerment, and collective solidarity. Matching Black Lives Matter shirts reinforce a shared identity and common purpose.',
      layoutHint: 'paired-lead',
      imageNumbers: [1, 5],
    },
    {
      id: 'community-activism',
      title: 'Community activism',
      subtitle:
        'The megaphone symbolizes the amplification of community voices. The wide camera angle emphasizes the scale of collective participation.',
      layoutHint: 'alternating',
      imageNumbers: [2, 4],
    },
    {
      id: 'authority-and-resistance',
      title: 'Authority and resistance',
      subtitle:
        'Police vehicles and uniformed officers visually represent institutional authority. Raised fists, protective clothing, and firearms create imagery associated with resistance and self-defense.',
      layoutHint: 'contrast',
      imageNumbers: [3, 6],
    },
    {
      id: 'civic-participation-and-public-memory',
      title: 'Civic participation and public memory',
      subtitle:
        'The protest sign explicitly connects opposition to police brutality with voting. The protest sign references Breonna Taylor and the Say Her Name movement.',
      layoutHint: 'memory-pair',
      imageNumbers: [7, 8],
    },
    {
      id: 'historical-and-generational-connections',
      title: 'Historical and generational connections',
      subtitle:
        'The protest sign referencing Martin Luther King Jr. connects contemporary activism to earlier civil rights struggles. The presence of children and adults demonstrates the intergenerational nature of the movement.',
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
        'Raised fists symbolize resistance, empowerment, and collective solidarity.',
      analysisPoints: [
        'Raised fists symbolize resistance, empowerment, and collective solidarity.',
        'Matching Black Lives Matter shirts reinforce a shared identity and common purpose.',
        'Black-and-white color grading creates a serious, documentary-like atmosphere.',
        'Demonstrates how hip-hop can communicate collective struggles rather than exclusively individual experiences.',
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
        'The megaphone symbolizes the amplification of community voices.',
      analysisPoints: [
        'The megaphone symbolizes the amplification of community voices.',
        'The surrounding protesters emphasize collective participation in social movements.',
        "Connects to the song's message about using personal influence to address societal issues.",
        'Demonstrates the relationship between hip-hop culture and real-world activism.',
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
        'Police vehicles and uniformed officers visually represent institutional authority.',
      analysisPoints: [
        'Police vehicles and uniformed officers visually represent institutional authority.',
        "The footage connects the song's discussion of law enforcement to everyday public environments.",
        'Provides a visual contrast between institutional authority and community activism.',
        'Encourages viewers to critically examine relationships between law enforcement and communities.',
        'The image establishes police presence without independently depicting police brutality.',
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
        'The wide camera angle emphasizes the scale of collective participation.',
      analysisPoints: [
        'The wide camera angle emphasizes the scale of collective participation.',
        'Protesters use public spaces to express their beliefs and communicate political messages.',
        'Morehouse College clothing introduces a connection between educational institutions, cultural identity, and activism.',
        'Demonstrates how collective action extends beyond individual experiences.',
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
        'Matching Black Lives Matter shirts communicate solidarity through clothing.',
      analysisPoints: [
        'Matching Black Lives Matter shirts communicate solidarity through clothing.',
        'Direct engagement with the camera creates a personal connection with the audience.',
        'Group framing places the emphasis on community rather than individual celebrity.',
        "Demonstrates how fashion, performance, and visual storytelling contribute to hip-hop's expressive capabilities.",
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
        'Raised fists, protective clothing, and firearms create imagery associated with resistance and self-defense.',
      analysisPoints: [
        'Raised fists, protective clothing, and firearms create imagery associated with resistance and self-defense.',
        'The low camera angle visually emphasizes strength and authority.',
        'Connects to the lyrics discussing fear, protection, and survival.',
        'Introduces the complexities of activism, particularly the tension between peaceful resistance and armed self-protection.',
        'Provides an opportunity to critically examine different approaches to social and political resistance.',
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
        'The protest sign explicitly connects opposition to police brutality with voting.',
      analysisPoints: [
        'The protest sign explicitly connects opposition to police brutality with voting.',
        "Reinforces Lil Baby's lyrical encouragement of civic participation.",
        'Demonstrates how people can express political beliefs through accessible forms of communication.',
        "Supports the chorus's broader message about collective responsibility.",
        'Illustrates how hip-hop can encourage political awareness rather than simply provide entertainment.',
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
        'The protest sign references Breonna Taylor and the Say Her Name movement.',
      analysisPoints: [
        'The protest sign references Breonna Taylor and the Say Her Name movement.',
        'Connects the music video to specific individuals and real-world events.',
        'The presence of a smartphone demonstrates how technology can document and distribute social messages.',
        'Shows how hip-hop can preserve public memory and draw attention to social issues.',
        'Provides opportunities for historical and media literacy discussions in classrooms.',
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
        'The megaphone represents the amplification of marginalized voices.',
      analysisPoints: [
        'The megaphone represents the amplification of marginalized voices.',
        'Spelman College clothing creates another connection between educational identity and community activism.',
        'The protest sign referencing Martin Luther King Jr. connects contemporary activism to earlier civil rights struggles.',
        'Documentary-style cinematography emphasizes the relationship between artistic expression and real-world events.',
        'Demonstrates how hip-hop can connect historical movements with contemporary cultural experiences.',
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
        'The presence of children and adults demonstrates the intergenerational nature of the movement.',
      analysisPoints: [
        'The presence of children and adults demonstrates the intergenerational nature of the movement.',
        'Protest signs communicate different perspectives, demands, and expressions of resistance.',
        'The placement of a child in the foreground can symbolize the importance of social change for future generations.',
        'The group composition emphasizes collective identity and shared responsibility.',
        'Demonstrates how political awareness and cultural knowledge can be communicated across generations.',
      ],
      sourceAttribution: 'Lil Baby, The Bigger Picture, official music video (2020).',
    },
  ],
  cinematography: {
    heading: 'Overall Cinematographic Analysis',
    intro:
      'The combination of music, language, symbolism, and documentary footage demonstrates the multimodal nature of hip-hop.',
    techniques: [
      {
        aspect: 'Alternating black-and-white and color footage',
        observation:
          'Alternating between black-and-white and color footage creates visual variation and a documentary-like aesthetic.',
      },
      {
        aspect: 'Wide shots vs. close-ups',
        observation:
          'Wide shots emphasize collective participation and the scale of the movement. Close-up shots create emotional and personal connections with individual participants.',
      },
      {
        aspect: 'Low camera angles',
        observation:
          'Low-angle shots emphasize empowerment, strength, and resistance.',
      },
      {
        aspect: 'Visual literacy in everyday signs, dress, and gesture',
        observation:
          'Protest signs, clothing, gestures, and public spaces function as visual forms of literacy.',
      },
    ],
    multimodalLiteracy: {
      heading: 'Educational Significance',
      body: [
        'Students can analyze visual symbolism alongside lyrical content. The music video provides opportunities to discuss history, political participation, cultural identity, and media literacy.',
        'Demonstrates how individuals communicate knowledge through multiple mediums rather than traditional academic texts alone. Supports the argument that hip-hop belongs in educational environments as a resource for critical thinking and cultural understanding.',
      ],
    },
  },
};
