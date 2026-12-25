import type { Press } from '../../game/edition.ts';

/** Rex is always furious, mostly about taxis. Penelope would never raise her voice. She raises an eyebrow, and people move house. */
export const NORMAL: Press = {
  titles: [
    { id: 'redLight', name: 'The Red Light', by: 'Rex Ruckus' },
    { id: 'gildedGazette', name: 'The Gilded Gazette', by: 'Penelope Worthington' },
  ],
  covers: {
    'Engine noise was a duck': [
      'The noise in a taxi’s engine turned out to be a duck, and the taxi went much faster without it.',
      'How many more taxis are hiding ducks? We demand a search of every engine!',
      'One knows the feeling. Every dinner party goes faster once a certain guest has left.',
    ],
  },
};
