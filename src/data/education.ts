import { EducationSectionData } from '@/types';

/**
 * Education, Course Readings, Critical Pedagogy, Hip-Hop Elements,
 * Supplemental Global Hip-Hop Context, and Classroom Recommendations.
 *
 * Core reading connections: Sophia S. (Rose, 2008; Hill, 2009)
 * Critical Pedagogy, 5 Elements, Global Hip-Hop, & Classroom Recommendations:
 * Structured directly from EDUC 218 Fall 2026 syllabus criteria and verified scholarship.
 */
export const educationSectionData: EducationSectionData = {
  contributor: 'Sophia S.',
  sectionTitle: 'Why Hip Hop Belongs in the Classroom',
  intro:
    'Bringing hip-hop into academic spaces does not mean abandoning traditional literature or forcing a single genre on every student. Grounded in Sophia S.’s connections to Tricia Rose and Marc Lamont Hill and aligned with the EDUC 218 critical pedagogy framework, this section shows how culturally responsive teaching builds academic rigor through lived experience, critical questioning, and multimodal inquiry.',
  readings: [
    {
      id: 'tricia-rose-hip-hop-wars',
      author: 'Tricia Rose',
      year: '2008',
      bookTitle: 'The Hip Hop Wars: What We Talk About When We Talk About Hip Hop and Why It Matters',
      publisher: 'BasicCivitas Books',
      chapter: 'Chapter 12',
      page: '264',
      quote:
        'Our place of weakness makes us vulnerable but also opens us up to our greatest places of connection. This is why music must be revered not discarded.',
      quoteSpeaker: 'Tricia Rose',
      speakerAttributionNote:
        'Tricia Rose, The Hip Hop Wars (2008), Chapter 12, p. 264',
      interpretation:
        'Applying hip-hop literacy in classrooms allows students to examine both themselves and their broader communities. Rather than discarding hip-hop because mainstream commercial markets frequently amplify violence or stereotypes, Rose argues that artistic vulnerability invites shared recognition and empathy, giving students a critical lens to link personal struggle to historical and contemporary social structures.',
      connectionToProject: [
        'Illuminates why Lil Baby’s open expression of fear (“I see blue lights, I get scared and start runnin’”), trauma, and civic responsibility in “The Bigger Picture” resonates across audiences rather than registering merely as commercial spectacle.',
        'Challenges commercial caricatures of hip-hop by pairing cultural advocacy with candid examination of the contradictions inside the music itself.',
        'Supports Kellen’s interview findings on private writing: students value spaces where vulnerability deepens connection without inviting peer ridicule.',
      ],
    },
    {
      id: 'marc-lamont-hill-beats-rhymes',
      author: 'Marc Lamont Hill',
      year: '2009',
      bookTitle: 'Beats, Rhymes, and Classroom Life: Hip-Hop Pedagogy and the Politics of Identity',
      publisher: 'Teachers College Press',
      chapter: 'Chapter 4',
      pageVerificationFlag:
        'Group research notes cite Chapter 4 (chapter section opens p. 65 in the course syllabus); the exact page number for Jay’s quotation remains flagged for final verification against the printed text.',
      quote:
        'You don’t be happy ‘cause they going through it but it feel good to know it’s not just you',
      quoteSpeaker: 'Jay (student quoted in Marc Lamont Hill)',
      speakerAttributionNote:
        'Jay, a student participant quoted in Marc Lamont Hill’s Beats, Rhymes, and Classroom Life (2009), Chapter 4',
      interpretation:
        'Recognizing that others navigate comparable pressures eases the isolation young people frequently feel inside traditional schooling. As Sophia’s analysis emphasizes, adults often underestimate how thoughtfully teenagers process their social environments. When classrooms engage stories rooted in students’ worlds, young people gain room to reflect critically on identity, circumstance, and belonging.',
      connectionToProject: [
        'Connects directly to Lil Baby’s first-person verse in “The Bigger Picture,” transforming solitary distress into collective witness (“we can storm any weather”).',
        'Reinforces Interviews 2, 3, and 4: students consistently reported higher investment when English assignments connected to their personal identities and contemporary realities rather than feeling disconnected.',
        'Shows how trusting student voice builds mutual recognition between classmates and educators.',
      ],
    },
  ],
  readingsSynthesis: {
    heading: 'Connecting Rose and Hill across our research',
    paragraphs: [
      'Read together, Tricia Rose (2008) and Marc Lamont Hill (2009) form the theoretical backbone of our project. Rose explains from a cultural-criticism standpoint why emotional honesty in music fosters human solidarity and why dismissing hip-hop as mere entertainment overlooks its intellectual gravity. Hill demonstrates from an ethnographic classroom perspective what happens when educators act on that insight: students like Jay feel less isolated when curricula validate their lived experiences.',
      'Comparing their scholarship against our original fieldwork sharpens both arguments. In Kellen’s interviews, students reported rarely seeing hip-hop in English classes, yet consistently asked for relevant texts, collaborative dialogue (Interviews 1 & 2), and safe private writing spaces (Interviews 2, 3, & 4). Pairing Hill’s classroom trust with Rose’s critical refusal to romanticize commercial tropes offers an approach where student vulnerability and rigorous critique strengthen one another.',
    ],
  },
  criticalPedagogy: {
    heading: 'Critical literacy & critical pedagogy in practice',
    criticalLiteracyDef:
      'Critical literacy trains students to read all texts, including lyrics, poems, photographs, news clips, and school textbooks, by asking who speaks, how framing shapes meaning, and whose power or lived conditions are represented or erased.',
    criticalPedagogyDef:
      'Critical pedagogy invites learners to treat their own cultural knowledge as a starting point for inquiry while subjecting both personal experience and dominant narratives to collective questioning.',
    syllabusQuestions: [
      {
        number: 1,
        question:
          'How can language be used to resist, redefine, and possibly reverse the perpetuation of existing power relations?',
        response:
          'In “The Bigger Picture,” wordplay such as “I won’t take the stand, but I’ll take a stand for what I believe” reclaims courtroom vocabulary to assert moral agency while pairing news audio and personal testimony to question unequal policing rather than passively accepting headlines.',
        projectLink: 'Music analysis & lyrical readings',
      },
      {
        number: 2,
        question:
          'How can critical educators bring student-based and student-produced knowledge into the classroom to be critically engaged and deconstructed?',
        response:
          'As Interviews 1–4 show, practices like five-minute quickwrites, interest-driven free writes, and optional private teacher-only journals invite student realities into English class without turning personal disclosure into a graded performance.',
        projectLink: 'Interviews 1–4 & comparative findings',
      },
      {
        number: 3,
        question:
          'How do we acknowledge previous student experience as legitimate content and challenge it at the same time?',
        response:
          'Validating students’ attachment to hip-hop does not mean accepting every lyric uncritically. Examining Lil Baby’s own tension between past street verses, nuanced police critique, and voting advocacy alongside Image 6’s contrast of peaceful protest and armed self-defense lets students examine complexity with evidence.',
        projectLink: 'Complexities of hip-hop & Image 6 analysis',
      },
      {
        number: 4,
        question:
          'How do we avoid the conservatism inherent in simply celebrating personal experience and confirming what people already know?',
        response:
          'Educators avoid uncritical celebration by pairing personal reflection with comparative literature, historical lineage (such as linking 2020 Atlanta protests in Image 9 to Martin Luther King Jr. and Spelman/Morehouse history), media framing debates, and global perspectives.',
        projectLink: 'Visual history & Classroom recommendations',
      },
    ],
  },
  hipHopElements: {
    heading: 'Hip-hop’s five cultural elements & ways of being',
    intro:
      'In EDUC 218, hip-hop is studied not simply as recorded rap music, but as five interconnected cultural elements. These ways of knowing, doing, and being turn lived social conditions into disciplined art and community practice.',
    elements: [
      {
        name: 'Overstanding (Knowledge & Hip-Hop Wisdom)',
        coverageStatus: 'Directly studied',
        description:
          'Critical self-awareness, historical consciousness, and the ability to read social and political reality beneath surface appearances.',
        relationToProject:
          'Central across our entire study: Lil Baby’s call that “Knowledge is power,” Breonna Taylor & MLK protest memory in Images 8–9, and Hill & Rose’s emphasis on critical awareness.',
      },
      {
        name: 'Emceeing (Lyricism, Rhythm & Spoken Testimony)',
        coverageStatus: 'Directly studied',
        description:
          'Storytelling, poetic device mastery (metaphor, wordplay, cadence), and public oratory that transforms personal memory into communal critique.',
        relationToProject:
          'Analyzed in depth through Roy K.’s study of Lil Baby’s verse, rhetorical devices, vocal urgency, and public contradictions.',
      },
      {
        name: 'Visual Culture & Multimodal Expression',
        coverageStatus: 'Visual multimodal tie-in',
        description:
          'Using photography, fashion, public space, signage, and documentary framing to construct arguments alongside music.',
        relationToProject:
          'Examined across 10 screenshots of “The Bigger Picture.” Note: protest signs and video framing represent civic and visual literacy rather than aerosol graffiti.',
      },
      {
        name: 'DJing, Graffiti / Aerosol Art, and B-Girl / B-Boy Dance',
        coverageStatus: 'Supplemental syllabus context',
        description:
          'Sound curation and sonic layering (DJing), public visual typography in urban space (aerosol art), and kinetic physical dialogue rooted in Africanist polyrhythm (breaking/dance).',
        relationToProject:
          'Our group did not conduct primary fieldwork on turntablism, graffiti writing, or breaking, yet situating them alongside Overstanding and Emceeing underscores why hip-hop operates as a multi-sensory literacy system (Turner, 2026 Syllabus, Week 2).',
      },
    ],
  },
  globalHipHop: {
    heading: 'Global Hip-Hop: Localizing cultural practices worldwide',
    supplementalNotice:
      'Supplemental Syllabus Context. Note: While our group’s original interviews and song study examine U.S. contexts (Massachusetts, New Jersey, and Atlanta), this section integrates verified EDUC 218 course readings to connect our findings to the Global Hip Hop Nation (GHHN).',
    intro:
      'Hip-hop originated in African American, Afro-Caribbean, and Latinx youth communities in the South Bronx, yet it has become a global movement not because international youth passively copy American media, but because local communities adapt hip-hop’s aesthetic and critical literacy to confront their own histories, languages, and inequalities.',
    caseStudies: [
      {
        id: 'global-linguistic-flows',
        regionOrFocus: 'Global Hip Hop Nation & Multilingual Literacies',
        scholarship: 'Alim, Ibrahim, & Pennycook (2009), Global Linguistic Flows',
        keyConcept: 'Localization through language crossing & translanguaging',
        summary:
          'Examines how youth across Europe, Africa, Asia, Latin America, and Australia blend African American Hip Hop Nation Language with local dialects, code-switching, and vernaculars to negotiate identity and critique state power.',
        connectionToProject:
          'Mirrors our classroom argument: just as global artists refuse one-size-fits-all language templates, U.S. classrooms thrive when multilingual and culturally varied students can draw on authentic linguistic repertoires.',
      },
      {
        id: 'africanist-connective-marginalities',
        regionOrFocus: 'Cross-Cultural Solidarity & Diasporic Roots',
        scholarship: 'Osumare (2007), The Africanist Aesthetic in Global Hip-Hop',
        keyConcept: 'Connective marginalities',
        summary:
          'Defines “connective marginalities” as the shared resonance marginalized youth recognize across geographic borders, linking African diasporic musical traditions (call-and-response, polyrhythm, kinetic storytelling) to local struggles against racism, class exclusion, or displacement.',
        connectionToProject:
          'Deepens Tricia Rose’s and Jay’s (Hill, Ch. 4) insights on vulnerability and shared struggle, extending “it’s not just you” from an American classroom to a global network of youth expression.',
      },
      {
        id: 'south-africa-case',
        regionOrFocus: 'South Africa: Cape Flats Youth Organizing',
        scholarship: 'Magubane (2006) & Black Noise / Heal the Hood (Course Syllabus Week 11)',
        keyConcept: 'Post-apartheid civic education & youth workshops',
        summary:
          'On Cape Town’s Cape Flats, pioneering crew Black Noise and founder Emile YX?’s nonprofit Heal the Hood paired emceeing, breaking, and community education to confront post-apartheid spatial segregation, poverty, and youth violence.',
        connectionToProject:
          'Demonstrates how hip-hop functions simultaneously as grassroots activism and alternative education, echoing the civic engagement photographed in Images 2, 4, and 10.',
      },
      {
        id: 'japan-case',
        regionOrFocus: 'Japan: Genba Globalism in Tokyo',
        scholarship: 'Condry (2006), Hip-Hop Japan (Course Syllabus Week 12)',
        keyConcept: 'Genba (“actual site”) cultural production',
        summary:
          'Shows that hip-hop took root in Japan not solely through corporate export, but in genba, the late-night clubs and studios where Japanese emcees reworked rap rhythms into Japanese syntax to address local school pressures, employment insecurity, and youth alienation.',
        connectionToProject:
          'Confirms Interview 4’s insight from another angle: meaningful literacy takes root in local spaces where young people actively remake culture rather than passively consuming distant norms.',
      },
    ],
  },
  classroomSectionHeading: 'Bringing Hip-Hop Into the Classroom',
  classroomApplicationsIntro:
    'Drawing on our song study, visual essay, four student interviews, and EDUC 218 scholarship, these six educator recommendations translate our findings into flexible, rigorous classroom practices. (Note: These are research-grounded recommendations rather than classroom trials conducted by our group.)',
  classroomRecommendations: [
    {
      title: '1. Lyrical Analysis as Close Reading',
      focusAreas: ['Metaphor', 'Symbolism', 'Repetition', 'Wordplay'],
      description:
        'Guide students to annotate a song verse line by line just like formal poetry, unpacking double meanings (“take the stand”), juxtaposition, and structural arguments backed by textual evidence.',
      academicSkill: 'Evidence-based textual analysis & rhetorical awareness',
      projectEvidenceLink: 'Roy K.’s analysis of “The Bigger Picture” (7 interpretations)',
    },
    {
      title: '2. Comparative Literature Pairing',
      focusAreas: ['Canonical Poetry', 'Historical Essays', 'Form & Voice'],
      description:
        'Place contemporary hip-hop lyrics beside canonical poems or speeches (for example, Martin Luther King Jr. or Harlem Renaissance verse) to study shared literary craft across eras rather than replacing traditional curricula.',
      academicSkill: 'Cross-text comparison & historical continuity',
      projectEvidenceLink: 'Collective Conclusion & Syllabus Week 5–6 readings (Morrell)',
    },
    {
      title: '3. Visual & Media Literacy',
      focusAreas: ['Cinematography', 'Protest Signage', 'News Framing'],
      description:
        'Compare broadcast news clips, camera angles, monochrome vs. color grading, clothing choices, and handmade signs to teach students how framing across media shapes public interpretation.',
      academicSkill: 'Multimodal critical reading & media source evaluation',
      projectEvidenceLink: 'Images 1–10 visual essay & Image 3/8 news framing study',
    },
    {
      title: '4. Private Reflective Quickwrites',
      focusAreas: ['Low-Anxiety Writing', 'Optional Sharing', 'Trust Building'],
      description:
        'Incorporate brief 5-minute continuous quickwrites or teacher-only private prompts where students can test honest ideas without fear of peer judgment or grading penalties.',
      academicSkill: 'Writing fluency, independent thought, & personal voice',
      projectEvidenceLink: 'Unanimous support across Interviews 1–4 (especially Interviews 3 & 4)',
    },
    {
      title: '5. Collaborative Seminar Discussion',
      focusAreas: ['Small Group Inquiry', 'Perspective Taking', 'Structured Debate'],
      description:
        'Pair quiet writing with small-group problem solving where students weigh artistic contradictions, such as the tension between peaceful demonstration and self-defense or between commercialism and activism.',
      academicSkill: 'Collaborative reasoning & respectful disagreement',
      projectEvidenceLink: 'Preferences expressed in Interviews 1 & 2; Complexities analysis',
    },
    {
      title: '6. Student Choice & Cultural Opt-In',
      focusAreas: ['Text Choice', 'Multiple Genres', 'Non-Coercive Design'],
      description:
        'Offer hip-hop as one serious analytical pathway alongside rock, folk, journalism, visual art, or traditional literature, ensuring students never feel forced into a single assumed taste.',
      academicSkill: 'Self-directed inquiry & inclusive classroom agency',
      projectEvidenceLink: 'Interview 4 & Collective Conclusion caution against one-size-fits-all pedagogy',
    },
  ],
  pedagogicalDisclaimer:
    'Scope and rigor note: Because our qualitative interview sample includes four participants and our group did not run controlled classroom experiments, these practices represent informed educational possibilities for increasing engagement and critical thinking, not guaranteed claims of standardized test gains.',
};
