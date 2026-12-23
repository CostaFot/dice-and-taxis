import { brass, chip, cymbal, pitch, timpani } from './band.ts';
import { EFFECTS } from './effects.ts';
import { about, hiss, type Kit, knocks, type Sound, struck, through, tone } from './kit.ts';
import { coins, skid, thud, whoosh } from './props.ts';
import { goose } from './scenes.ts';

/** The boot with the perks in it. `Boot.tsx` knows when everything happens and asks for these as it does. */

/** Backs up to you, beeping, and puts the handbrake on. */
const parks: Sound = (k, t) => {
  const beeper = through(k, t, [['highpass', 600], ['lowpass', 5200]]);
  for (const at of [0, 0.25]) tone(k, t + at, { wave: 'square', hz: 1310, vol: [[0.004, 0.22], [0.13, 0.22], [0.145, 0]], to: beeper });
  skid(k, t + 0.43, 0.13, 0.2, 1250);
  thud(k, t + 0.54, 0.45, 130);
  hiss(k, t + 0.66, { vol: knocks([0, 0.05, 0.095, 0.135, 0.17].map((at, i) => [at, 0.4 + i * 0.09] as const), 0.016), pass: [['bandpass', 2100, 1]] });
  return 0.9;
};

/** Something in there would like a word. `n` is how many times it's asked already. */
const knocking: Sound = (k, t, n = 0) => {
  const shut = through(k, t, [['peaking', 260, 1.4, 8], ['lowpass', 1900]]);
  // The second one's always harder. It's the same in the drawing.
  for (const [at, loud] of [[0.04, 0.6], [0.45, 1]] as const) {
    thud({ ...k, out: shut }, t + at, loud * 0.8, 130);
    struck(k, t + at, about(430), [[1, 0.3, 0.17], [2.31, 0.3, 0.11], [3.87, 0.22, 0.07], [5.4, 0.12, 0.04]], loud * 0.7);
    // The springs, which weren't consulted.
    tone(k, t + at + 0.05, { wave: [1, 0.5, 0.3], hz: [[0, 690], [0.06, 860], [0.17, 620]], vol: [[0.015, loud * 0.07], [0.17, 0]] });
  }
  if (n % 2 === 0) return 0.75;
  goose({ ...k, out: through(k, t, [['lowpass', 950]]) }, t + 0.74, about(290), 0.9);
  return 1.05;
};

/** When each picture starts going round and when it stops, in seconds from the tap. */
export type Turns = readonly (readonly [starts: number, stops: number])[];

/** What the first one sounds like, for anybody who isn't in the middle of opening one. */
const USUAL: Turns = [[0.25, 1.18], [1.08, 1.98], [1.88, 3.08]];

/** When the lid's up. */
const LID = 0.13;

/** What they go round to: home, away, and nearly home. It gets there when the last one stops. */
const ROUND = [
  ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6'],
  ['A3', 'E4', 'A4', 'C5', 'E5', 'A5', 'C6'],
  ['G3', 'D4', 'G4', 'B4', 'D5', 'F5', 'G5', 'B5', 'D6', 'F6'],
] as const;

/** The whole show, because it's one tune: the lid, a ding for each picture as it stops, and what everybody came for. */
export function opening(k: Kit, t: number, turns: Turns): number {
  // The catch, and then a lid that's been looking forward to this.
  struck(k, t, 1500, [[1, 0.5, 0.03], [2.2, 0.3, 0.02]]);
  thud(k, t + 0.01, 0.5, 150);
  whoosh(k, t + LID - 0.05, 0.4, 0.55, 420, 3600);
  tone(k, t + LID, { wave: [1, 0.4, 0.25, 0.1], hz: [[0, 150], [0.07, 390], [0.5, 330]], wobble: [17, [[0, 4], [0.5, 0.5]]], vol: [[0.01, 0.35], [0.5, 0]] });
  for (const note of ['C4', 'G4', 'C5', 'E5'] as const) brass(k, t + LID, pitch(note), 0.2, 0.34);
  timpani(k, t + LID, pitch('C3'), 0, 0.8);
  cymbal(k, t + LID, 0, 1.1, 0.5);

  let from = 0;
  for (const [i, [starts, stops]] of [...turns].sort((a, b) => a[1] - b[1]).entries()) {
    const notes = ROUND[Math.min(i, ROUND.length - 1)] ?? ROUND[0];
    from = Math.max(from, starts);
    timpani(k, t + from, pitch(notes[0]) / 2, 0, 0.35);
    const long = stops - from;
    // They slow down before they stop, so this does too.
    for (let at = 0, n = 0; at < long - 0.05; at += 0.052 * (1 + 1.5 * (at / long) ** 2), n++) {
      const share = at / long;
      chip(k, t + from + at, pitch(notes[n % notes.length] ?? notes[0]), 0.06, 0.3 + share * 0.3);
      struck(k, t + from + at, 1900 + share * 500, [[1, 0.12, 0.02], [2.76, 0.08, 0.012]]);
    }
    EFFECTS.star(k, t + stops, i);
    thud(k, t + stops, 0.4, 170);
    from = stops + 0.05;
  }

  const last = Math.max(...turns.map(([, stops]) => stops));
  for (const note of ['C3', 'C4', 'E4', 'G4', 'C5', 'E5'] as const) brass(k, t + last, pitch(note), 0.95, 0.3);
  timpani(k, t + last, pitch('C3'), 0, 0.8);
  cymbal(k, t + last, 0, 1.4, 0.55);
  // What goes up. The second lot's from the last picture stopping.
  coins(k, t + LID + 0.75, 12, 1.1, 0.3);
  coins(k, t + last + 0.12, 16, 1.2, 0.45);
  return last + 1.4;
}

/** It was in there the whole time. */
const honk: Sound = (k, t) => {
  goose(k, t, about(300), 0.9);
  return 0.25;
};

export const BOOT = { parks, knocking, honk, opening: (k, t) => opening(k, t, USUAL) } satisfies Record<string, Sound>;

export type BootId = keyof typeof BOOT;
