import { Contributor } from '@/types';

/**
 * Verified Research Contributors
 *
 * Strictly records verified contributions from the group research document (Dec 13)
 * without inventing unconfirmed individual roles or assigning the unattributed
 * collective conclusion to a single author.
 */
export const contributors: Contributor[] = [
  {
    id: 'roy-k',
    name: 'Roy K.',
    hasConfirmedRole: true,
    contributions: [
      'Primary song & lyrical analysis (“The Bigger Picture”)',
      'Music video & 10-frame visual/cinematographic analysis',
      'Website architecture, formatting, and content integration',
    ],
  },
  {
    id: 'kellen-s',
    name: 'Kellen S.',
    hasConfirmedRole: true,
    contributions: [
      'Interview protocol design & fieldwork across 3 high schools (MA & NJ)',
      'Documentation of all 4 transcripts and comparative interview analysis',
    ],
  },
  {
    id: 'sophia-s',
    name: 'Sophia S.',
    hasConfirmedRole: true,
    contributions: [
      'Course reading connections (Tricia Rose & Marc Lamont Hill)',
      'Theoretical synthesis linking lived struggle, vulnerability, and schooling',
    ],
  },
  {
    id: 'nicholas-s',
    name: 'Nicholas S.',
    hasConfirmedRole: false,
    contributions: ['EDUC 218 Multimodal Media Project group member'],
    verificationNote:
      'Specific individual task allocation pending final group confirmation prior to presentation.',
  },
];
