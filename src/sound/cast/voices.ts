import type { DriverId } from '../../game/types.ts';
import { crunch, hiss, judder, type Kit, level, through } from '../kit.ts';
import type { Voice } from '../speech.ts';
import { LODGE_VOICES } from './lodge.ts';
import { ONAIR_VOICES } from './onair.ts';
import { MOVIE_VOICES } from './movie.ts';
import { SCIFI_VOICES } from './scifi.ts';

/** How the newer drivers talk. The first thirteen are in `cast.ts`. */

/** In a church, mostly. */
export const echo = (k: Kit): AudioNode => {
  const both = level(k, 0.75);
  both.connect(level(k, 0.4, k.hall));
  return both;
};

/** The same again, this much later and this much quieter. */
function again(k: Kit, from: AudioNode, seconds: number, loud: number, to: AudioNode = k.out): void {
  const late = k.ctx.createDelay(1);
  late.delayTime.value = seconds;
  from.connect(late);
  late.connect(level(k, loud, to));
}

export const CAST_VOICES = {
  /* From round here */

  // The suspension's in it as well.
  cardboard: { hz: 128, range: 6, speed: 1.12, size: 1.03, breath: 0.34, shake: 0.9, via: (k, t, seconds) => judder(k, t, seconds, 23, 0.3) },
  // He's never had to raise it.
  vito: { hz: 82, range: 2.2, speed: 0.78, size: 1.14, breath: 0.42, loud: 1.2 },
  stavros: { hz: 118, range: 5.6, speed: 0.94, size: 1.08, breath: 0.2 },
  // To the back row.
  missBehave: { hz: 142, range: 9, speed: 0.96, size: 0.94, breath: 0.16, wobble: [5.6, 0.4], loud: 1.15, via: echo },
  // It goes round twice before it lands.
  alex: {
    hz: 172, range: 3.5, speed: 0.76, size: 0.92, breath: 0.5,
    via: (k) => {
      const mouth = level(k, 0.8);
      again(k, mouth, 0.31, 0.4);
      again(k, mouth, 0.62, 0.18);
      return mouth;
    },
  },
  teddy: { hz: 96, range: 4.6, speed: 0.9, size: 1.16, breath: 0.26, loud: 1.15 },
  // Thirty years at the front of every gig.
  roxie: { hz: 146, range: 5, speed: 1.12, size: 0.93, breath: 0.2, shake: 1.4, via: (k) => crunch(k, 2.2) },
  tanaka: { hz: 188, range: 1.7, speed: 1.15, size: 0.87, breath: 0.09, shake: 0.15 },
  // On her headset, to you and to two other people.
  priya: { hz: 204, range: 6, speed: 1.42, size: 0.86, breath: 0.12, via: (k, t) => through(k, t, [['highpass', 260], ['peaking', 2600, 1, 6]]) },
  kenji: { hz: 108, range: 4, speed: 0.86, size: 1, breath: 0.22, shake: 0.9 },
  singh: { hz: 92, range: 5.6, speed: 0.74, size: 1.1, breath: 0.18, wobble: [4.2, 0.15] },
  // Muted, in every sense but one.
  jiyoon: { hz: 214, range: 2.8, speed: 1.4, size: 0.87, breath: 0.1, via: (k, t) => through(k, t, [['highpass', 340], ['peaking', 1900, 1.2, 6], ['lowpass', 5200]]) },
  influencer: { hz: 164, range: 8.6, speed: 1.32, size: 0.93, breath: 0.2, shake: 1.2 },
  // They could be listening. They could be listening to how loud she whispers.
  cassandra: { hz: 188, range: 5, speed: 1.42, size: 0.87, breath: 0.8, shake: 0.5, loud: 1.7 },
  mortimer: { hz: 79, range: 2.6, speed: 0.72, size: 1.15, breath: 0.16 },
  // From the flight deck, wherever he happens to be sitting.
  altitude: {
    hz: 104, range: 3.8, speed: 0.9, size: 1.05, breath: 0.2,
    via: (k, t, seconds) => {
      for (const at of [0, seconds]) hiss(k, t + at, { vol: [[0.003, 0.3], [0.05, 0]], pass: [['bandpass', 1500, 1]] });
      return crunch(k, 1.8, through(k, t, [['highpass', 330], ['peaking', 1150, 1.2, 7], ['lowpass', 3300]]));
    },
  },
  // Into the headrest.
  snooze: { hz: 132, range: 4.2, speed: 0.64, size: 1.02, breath: 0.5, loud: 1.5, via: (k, t) => through(k, t, [['lowpass', 1700, 1], ['peaking', 500, 1, 5]]) },
  // Through the nose, and on to a form.
  examiner: { hz: 172, range: 1.3, speed: 1.02, size: 0.88, breath: 0.05, shake: 0.15, via: (k, t) => through(k, t, [['highpass', 380], ['peaking', 1050, 3, 10], ['peaking', 2700, 2, 6]]) },
  pablo: { hz: 122, range: 7, speed: 0.78, size: 1.03, breath: 0.38, wobble: [4.8, 0.3] },

  /* Champions and warriors */

  zip: { hz: 352, range: 6, speed: 1.95, size: 0.64, breath: 0.1 },
  xandria: { hz: 168, range: 6.6, speed: 0.98, size: 0.9, breath: 0.1, loud: 1.2, via: echo },
  // Inside a helmet.
  maximus: {
    hz: 94, range: 3.4, speed: 0.86, size: 1.12, breath: 0.1, loud: 1.2,
    via: (k, t) => {
      const helmet = through(k, t, [['peaking', 640, 4, 11], ['peaking', 1900, 4, 7]]);
      again(k, helmet, 0.022, 0.5);
      return helmet;
    },
  },
  // Some of it gets here early.
  chronos: {
    hz: 192, range: 7.6, speed: 1.22, size: 0.88, breath: 0.14,
    via: (k) => {
      const now = level(k, 0.28);
      const before = k.ctx.createGain();
      before.connect(now);
      again(k, before, 0.17, 0.95);
      return before;
    },
  },
  // He's brought his own loudspeakers.
  rex: {
    hz: 134, range: 8.4, speed: 1.14, size: 1, breath: 0.12, loud: 1.1,
    via: (k, t) => {
      const stand = through(k, t, [['highpass', 300], ['peaking', 1500, 1, 7], ['lowpass', 4600]]);
      again(k, stand, 0.24, 0.35, k.hall);
      return stand;
    },
  },
  blur: { hz: 236, range: 6, speed: 2.2, size: 0.85, breath: 0.14 },
  momentum: { hz: 262, range: 7, speed: 1.5, size: 0.7, breath: 0.1, shake: 1.2, wave: [1, 0.9, 0.8, 0.9, 0.7, 0.6, 0.5, 0.4, 0.3] },
  // Fifty times a second.
  voltage: { hz: 182, range: 6.6, speed: 1.3, size: 0.88, breath: 0.12, via: (k, t, seconds) => judder(k, t, seconds, 50, 0.65, k.out, 'square') },
  flashstep: { hz: 114, range: 2.6, speed: 0.82, size: 1, breath: 0.72, shake: 0.7, loud: 1.5 },

  /* The ones who aren't quite people, or are quite a lot of person */

  grit: { hz: 66, range: 1.8, speed: 0.78, size: 1.2, breath: 0.34, shake: 1.1, loud: 1.4 },
  burst: { hz: 162, range: 8.6, speed: 1.2, size: 0.96, breath: 0.14, loud: 1.35 },
  // There's something saying it with her. It's nearly in time.
  madoria: {
    hz: 252, range: 5.6, speed: 1, size: 0.76, breath: 0.32, wobble: [5.4, 0.25],
    via: (k, t) => {
      const sweet = level(k, 0.9);
      sweet.connect(level(k, 0.25, k.hall));
      again(k, sweet, 0.085, 0.8, through(k, t, [['lowpass', 520, 2]]));
      return sweet;
    },
  },
  // A very small mouth, in a very big place.
  hexa: { hz: 296, range: 6, speed: 0.94, size: 0.66, breath: 0.2, via: echo },
  // It's a lovely voice. It's just coming out of a wing.
  gearshift: { hz: 102, range: 2.6, speed: 1, size: 1.1, breath: 0.04, shake: 0.1, via: (k, t, seconds) => judder(k, t, seconds, 84, 0.45, through(k, t, [['peaking', 480, 5, 9], ['peaking', 1650, 5, 9], ['peaking', 3100, 4, 6]])) },
  // To all decks. There's one deck.
  overdrive: {
    hz: 174, range: 4.2, speed: 1.05, size: 0.92, breath: 0.1, loud: 1.1,
    via: (k, t) => {
      const bridge = through(k, t, [['highpass', 260], ['peaking', 1300, 1, 6], ['lowpass', 4800]]);
      again(k, bridge, 0.12, 0.3, k.hall);
      return bridge;
    },
  },
  pompom: { hz: 392, range: 8, speed: 1.2, size: 0.56, breath: 0.16 },

  /* From Eldritch City */

  // Personnel. There's a bit of water in it, and it's gone before you're sure.
  evelyn: {
    hz: 190, range: 3.4, speed: 1.04, size: 0.85, breath: 0.14,
    via: (k, t, seconds) => {
      const mouth = level(k, 0.85);
      mouth.connect(through(k, t, [['bandpass', 900, 0.8]], judder(k, t, seconds + 0.1, 6.5, 0.8, level(k, 0.5, k.hall))));
      return mouth;
    },
  },
  // There's a lot of him, and it doesn't all get there at once.
  shoggoth: {
    hz: 86, range: 5.5, speed: 0.8, size: 1.3, breath: 0.24, shake: 0.5, loud: 1.2,
    via: (k) => {
      const mouth = level(k, 0.8);
      again(k, mouth, 0.045, 0.4);
      again(k, mouth, 0.09, 0.22);
      return mouth;
    },
  },

  /* On the air */

  ...LODGE_VOICES,
  ...ONAIR_VOICES,
  ...SCIFI_VOICES,
  ...MOVIE_VOICES,
} satisfies Partial<Record<DriverId, Voice>>;
