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
      'Dinner parties also improve once a certain guest has left.',
    ],
    'Robbers go back for pens': [
      'Bank robbers came out with the money, went back in for the pens, and waved to a taxi.',
      'The bank chains up its pens and not its money. Heads must roll!',
      'They waved as they left. One’s nephew takes far more, and never waves.',
    ],
    'Gang only has one horse’s head': [
      'A gang left a horse’s head in a taxi as a threat, and then asked for it back, because they only had one.',
      'One head between a whole gang? This is what cuts have done to crime!',
      'One never asks for a gift back. One waits to be invited, and takes it.',
    ],
  },
};
