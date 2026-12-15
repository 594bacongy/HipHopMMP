import { InterviewSectionData } from '@/types';

/**
 * Completed Qualitative Interviews Dataset
 *
 * Contributor: Kellen S. (Group Research Document, pp. 4–7)
 * Four anonymous participants representing three high schools across two states
 * (Massachusetts and New Jersey), responding to a standardized 3-question protocol.
 */
export const interviewSectionData: InterviewSectionData = {
  contributor: 'Kellen S.',
  sectionTitle: 'Interviews & Student Perspectives',
  intro:
    'To test how classroom realities compare with scholarly arguments about hip-hop and education, Kellen S. conducted four qualitative interviews with individuals reflecting on their high school experiences across three schools in Massachusetts and New Jersey.',
  completedSummary:
    'Completed across 4 participants, 3 high schools, and 2 states (12 total responses). Together, the transcripts reveal uneven classroom access to hip-hop, strong engagement with interactive or self-directed English assignments, and unanimous interest in short private reflective writing exercises.',
  privacyNote:
    'Participant identities remain strictly anonymous; responses are labeled exclusively by high school and state to protect privacy. Final public publication and school attribution remain subject to participant/group sign-off.',
  questions: [
    {
      id: 'q1',
      number: 1,
      question:
        'Have you been taught or learned about hip-hop in any way in your high school classes?',
      inquiryFocus:
        'Assesses whether hip-hop culture, literature, or historical impact appeared in required K–12 curricula, electives, or remained outside school walls.',
    },
    {
      id: 'q2',
      number: 2,
      question:
        'What assignments help you feel more engaged and connected in English classes?',
      inquiryFocus:
        'Identifies classroom formats, from group collaboration and opinion essays to free writing, that sustain authentic student investment.',
    },
    {
      id: 'q3',
      number: 3,
      question:
        'If teachers were to implement short private writing exercises to encourage students to write their feelings while being kept private, do you think this would help you?',
      inquiryFocus:
        'Examines whether brief, confidential reflection could nurture honesty, student-teacher trust, and deeper thinking without peer judgment.',
    },
  ],
  findings: [
    {
      id: 'interview-1',
      participantIdentifier: 'Interview 1',
      schoolLabel: 'Malden High School',
      stateLabel: 'Massachusetts',
      responses: [
        {
          questionId: 'q1',
          response:
            'Reported never taking a dedicated hip-hop class personally, though noted that Malden High School offered an English elective focused on hip-hop literature that peers took. In high school history classes, did learn about hip-hop’s cultural, political, and social influence from the late 1970s to the present.',
        },
        {
          questionId: 'q2',
          response:
            'Felt most engaged during opinion-driven writing assignments and group problem-solving discussions, preferring shorter analytical prompts and collective interpretation over multi-page formal essays.',
        },
        {
          questionId: 'q3',
          response:
            'Answered yes, specifically favoring brief five-minute continuous “quickwrites” without worrying about polish. Was comfortable either sharing with a teacher or keeping writing private, depending on the prompt.',
        },
      ],
      selectedQuotes: [
        'Preferred short five-minute continuous writing exercises (“quickwrites”) and collaborative group analysis over lengthy traditional essays.',
      ],
      interpretation:
        'Demonstrates that while hip-hop appeared in history coursework and an optional English elective, traditional essays often lowered engagement compared with concise, opinion-centered writing and collaborative group discussion.',
    },
    {
      id: 'interview-2',
      participantIdentifier: 'Interview 2',
      schoolLabel: 'South River High School',
      stateLabel: 'New Jersey',
      responses: [
        {
          questionId: 'q1',
          response:
            'Stated they were not taught hip-hop in general high school classes, though an elective class was available to students who actively chose to enroll.',
        },
        {
          questionId: 'q2',
          response:
            'Most engaged when working collaboratively in peer groups, discussing assigned texts, projects, and multiple viewpoints aloud rather than completing solo assignments quietly at a desk.',
        },
        {
          questionId: 'q3',
          response:
            'Answered yes, explaining that keeping short reflective writing private between student and teacher creates a foundation of trust and mutual understanding without fear of classmate scrutiny.',
        },
      ],
      selectedQuotes: [
        'Emphasized that confidential student–teacher writing establishes trust and helps educators genuinely know their students.',
      ],
      interpretation:
        'Highlights a dual need in classrooms: collaborative group dialogue for shared analytical energy alongside confidential teacher-student writing channels for vulnerable personal expression.',
    },
    {
      id: 'interview-3',
      participantIdentifier: 'Interview 3',
      schoolLabel: 'South River High School',
      stateLabel: 'New Jersey',
      responses: [
        {
          questionId: 'q1',
          response:
            'Reported never being taught or introduced to hip-hop in any high school classes.',
        },
        {
          questionId: 'q2',
          response:
            'Described “free writes” as the single most engaging English assignment because they allow students to choose topics that reflect their actual feelings and interests without performance pressure.',
        },
        {
          questionId: 'q3',
          response:
            'Strongly supported private short writing exercises, noting they build authentic student–teacher rapport by allowing students to express themselves openly without holding back.',
        },
      ],
      selectedQuotes: [
        'Highlighted free writing as a way for teachers to understand students’ character and thinking outside rigid, high-stakes prompts.',
      ],
      interpretation:
        'Illustrates how self-directed free writing functions as an accessible bridge between student identity and academic writing, echoing how hip-hop verse channels unfiltered experience.',
    },
    {
      id: 'interview-4',
      participantIdentifier: 'Interview 4',
      schoolLabel: 'Barnstable High School',
      stateLabel: 'Massachusetts',
      responses: [
        {
          questionId: 'q1',
          response:
            'Never encountered hip-hop in high school classes; engaged with hip-hop independently on free time and social media while learning across a culturally diverse peer group.',
        },
        {
          questionId: 'q2',
          response:
            'Remembered engaging deeply only with readings they genuinely cared about; felt standard high school literature often lacked cultural and generational relevance compared with contemporary student realities.',
        },
        {
          questionId: 'q3',
          response:
            'Responded strongly yes, recounting high school social anxiety over being called on or judged by peers, which previously led them to write “the most shared opinion” just to fit in. Emphasized that private teacher-only writing removes peer pressure, cultivates independent thought, and encourages deeper self-reflection.',
        },
      ],
      selectedQuotes: [
        'Recalled avoiding personal honesty under peer scrutiny by writing what seemed like “the most shared opinion,” which makes private teacher-only writing vital for independent critical thinking.',
      ],
      interpretation:
        'Provides crucial evidence linking social anxiety, conformity pressure, and classroom disengagement, showing why private reflective writing can protect intellectual honesty for quieter or anxious students.',
    },
  ],
  comparativeAnalysis: [
    {
      title: 'Limited direct hip-hop instruction (with elective/history nuances)',
      summary:
        'None of the four participants completed a core English literature class centered on hip-hop, though curricula varied subtly rather than excluding it identically.',
      detail:
        'Participants at South River (NJ) and Barnstable (MA) had no direct hip-hop coursework, though two interviewees noted optional electives existed (Malden’s hip-hop literature course taken by peers; South River’s elective option), and Interview 1 learned hip-hop’s cultural/political history since the 1970s inside history class.',
    },
    {
      title: 'Engagement tracks cultural relevance and choice',
      summary:
        'Across both states, students disengaged from rigid essays on disconnected texts and invested when assignments connected to lived perspective or timely questions.',
      detail:
        'Whether through Malden opinion prompts, South River free writes, or Barnstable’s call for culturally relevant literature, students asked for coursework that treats their real experiences as intellectually meaningful.',
    },
    {
      title: 'Distinct learning preferences: collaborative vs. reflective',
      summary:
        'Students do not all learn the same way, which makes flexible pedagogy essential.',
      detail:
        'Interviews 1 and 2 thrived in group discussion and collaborative problem-solving, whereas Interview 3 and Interview 4 prioritized individual free writing and low-anxiety reflection. A healthy classroom balances communal dialogue with private thinking.',
    },
    {
      title: 'Unanimous support for short private writing (4 of 4)',
      summary:
        'Every participant viewed brief reflective writing positively, while differing on privacy boundaries.',
      detail:
        'Participants agreed that short private or teacher-only prompts reduce social performance anxiety, prevent self-censorship (“writing the most shared opinion”), and help teachers understand who students are, although Interview 1 noted that privacy can be optional.',
    },
  ],
  limitationsNote:
    'Research limitations: This qualitative study draws on four participants across three high schools in two states (Massachusetts and New Jersey). While these twelve detailed responses reveal meaningful patterns regarding classroom engagement, privacy, and curriculum relevance, this small sample cannot represent every school district, demographic group, or national educational outcome.',
};
