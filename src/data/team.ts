import { Contributor } from '@/types';

/**
 * Research Contributors
 *
 * Only confirmed research contributions are listed here.
 * Update Nicholas S. or other members once additional sections are finalized.
 */
export const contributors: Contributor[] = [
  {
    id: 'roy-k',
    name: 'Roy K.',
    hasConfirmedRole: true,
    contributions: [
      'Song analysis (“The Bigger Picture”)',
      'Music video & visual analysis',
      'Website development, formatting, and content integration',
    ],
  },
  {
    id: 'kellen-s',
    name: 'Kellen S.',
    hasConfirmedRole: true,
    contributions: ['Interview questions and student perspective component'],
  },
  {
    id: 'sophia-s',
    name: 'Sophia S.',
    hasConfirmedRole: true,
    contributions: ['Academic course reading connections'],
  },
  {
    id: 'nicholas-s',
    name: 'Nicholas S.',
    hasConfirmedRole: false,
    contributions: ['Research group member'],
  },
];
