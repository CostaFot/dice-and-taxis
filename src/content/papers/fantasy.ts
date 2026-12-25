import type { Press } from '../../game/edition.ts';

/** Marnie went to see for herself, and came back with a different question. Barnaby has been disappointed in this city since 1388. */
export const FANTASY: Press = {
  titles: [
    { id: 'bentQuill', name: 'The Bent Quill', by: 'Marnie Thistle' },
    { id: 'royalChronicle', name: 'The Royal Chronicle', by: 'Barnaby Scribble' },
  ],
  covers: {
    'Troll brings out whiteboard': [
      'A passenger got the bridge troll’s riddle wrong, and the troll explained why on a whiteboard.',
      'If you are wrong beside a whiteboard for long enough, that is a school.',
      'In 1304 a wrong answer got you eaten. People studied harder.',
    ],
    'Horse never told about handbrake': [
      'A cart had broken down because its handbrake was on, and nobody had told the horse that it had one.',
      'Horses have one too, but it’s inside, and only the horse can reach it.',
      'We wrote to the horse about it in 1402. It has not been opening its post.',
    ],
    'Certificate for not moving sword': [
      'A passenger could not pull the sword out of the stone, and was given a small certificate.',
      'If you collect ten of those certificates, the sword has to come to you.',
      'In 1388 nobody got a certificate. They got the stone, to carry home.',
    ],
  },
};
