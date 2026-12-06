import { InterviewSectionData } from '@/types';

/**
 * Interviews & Personal Perspectives Data
 *
 * Contributor: Kellen S.
 * To add completed interview findings later, append an InterviewFinding object
 * to the `findings` array below once participant permission is confirmed.
 */
export const interviewSectionData: InterviewSectionData = {
  contributor: 'Kellen S.',
  sectionTitle: 'Interviews & Personal Perspectives',
  intro:
    'Alongside song and visual analysis, our project asks how students and peers personally experience hip-hop in relation to schooling, classroom engagement, and self-expression. These conversations examine whether schools invite students’ cultural worlds into learning—or leave them outside the door.',
  statusNote:
    'Field interviews are currently in progress. Completed participant responses, quotations, and authorized recordings will be added to this section as our research continues.',
  questions: [
    {
      id: 'q1',
      number: 1,
      question:
        'Have you been taught or learned about hip-hop in any way in your high school classes?',
      inquiryFocus:
        'Examines whether hip-hop culture, history, or language appeared inside formal K–12 curricula or remained excluded from academic spaces.',
    },
    {
      id: 'q2',
      number: 2,
      question:
        'What assignments helped you feel more engaged in English class?',
      inquiryFocus:
        'Identifies classroom practices that build genuine student investment, providing a basis to compare effective English assignments with hip-hop literature and lyric analysis.',
    },
    {
      id: 'q3',
      number: 3,
      question:
        'If teachers were to implement short writing exercises to encourage students to write their feelings while being kept private, do you think this would help you?',
      inquiryFocus:
        'Explores the potential of private, reflective writing—parallel to how hip-hop artists process personal experiences—as a supportive outlet in school environments.',
    },
  ],
  // Add completed InterviewFinding objects below when ready.
  findings: [],
};
