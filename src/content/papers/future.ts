import type { Press } from '../../game/edition.ts';

/** Vera has never seen a failure. She’s seen a great many exciting transitions. Patch doesn’t believe a word of it, and that includes this. */
export const FUTURE: Press = {
  titles: [
    { id: 'optimisedTimes', name: 'The Optimised Times', by: 'Vera Voltage' },
    { id: 'nullSignal', name: 'Null Signal', by: 'Patch Null' },
  ],
  covers: {
    'Man with arrow is the mayor': [
      'A taxi gave a lift to a man with an arrow through his hat, and every light turned green, because he was the mayor.',
      'Traffic is now solved for every citizen who travels with a mayor.',
      'So the lights can all go green at once. They just don’t do it for you.',
    ],
    'Library book crime averted': [
      'Police stopped a passenger over a crime they would commit next week, which was keeping a library book.',
      'Crime is down next week. We thank everyone for not having done it yet.',
      'They know about the library book. So they know about the other book.',
    ],
    'Mint shared by 400 drones': [
      'Four hundred drones on strike shared one mint from a taxi passenger, and gave it back at the end.',
      'Every drone has had a mint, and the number of mints has not gone down.',
      'Nobody gives back a mint. Check it for a microphone.',
    ],
  },
};
