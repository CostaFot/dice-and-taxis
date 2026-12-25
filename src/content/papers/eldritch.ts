import type { Press } from '../../game/edition.ts';

/**
 * Cordelia’s been telling everybody that it’s about to begin for thirty years, and she’s looking forward to it. Leonard’s
 * been over the whole city with a damp meter, and there’s never been anything there that wasn’t damp.
 */
export const ELDRITCH: Press = {
  titles: [
    { id: 'drownedHerald', name: 'The Drowned Herald', by: 'Cordelia Dredge' },
    { id: 'rationalObserver', name: 'The Rational Observer', by: 'Leonard Plinth' },
  ],
  covers: {
    'Plumber to need van': [
      'A plumber was looking for a leak, a passenger pointed at the sea, and she said that she would need the van.',
      'She mustn’t drain it yet. The people under the harbour aren’t dressed.',
      'It’s only a tap. Somebody left it on, and that’s where the sea came from.',
    ],
    'Passenger given blank copy to keep': [
      'A passenger signed a form to say that they had not seen anything, and was given a blank copy to keep.',
      'Ours isn’t blank. It’s an invitation, and you have to get it wet.',
      'The printer ran out of ink in 1974, and nobody has liked to say.',
    ],
  },
};
