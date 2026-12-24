import type { DriverId } from '../game/types.ts';
import {
  bass, brass, chip, clap, clarinet, cowbell, donk, flute, guitar, harpsichord, hat, kazoo, keys, kick, musicBox, openHat, organ, piano, pipes, pizzicato, type Player,
  rave, rim, shaker, snare, squeezebox, strings, tambourine, timpani, tom, tuba, wah,
} from './band.ts';
import { CAST_RADIO } from './cast/radios.ts';
import { snore } from './fantasy.ts';
import { about, hiss, judder, type Points, tone, through, up } from './kit.ts';
import { beep, hum, slam, static_ } from './oddities.ts';
import { clang, hoot, raspberry, shutter, slurp } from './props.ts';
import { comp, oom, pah, part, rest, type Tune } from './score.ts';
import { speak } from './speech.ts';

export type { Part, Tune } from './score.ts';

/**
 * The app's hold music, and what's on every driver's radio. Everything's either ours or old
 * enough that nobody minds: the newest thing here is from 1900.
 */

/* The app */

const BOSSA_A = 'A3+C4+E4 | A3+C4+E4 | Bb3+D4+F4 | Bb3+C4+E4 | A3+C4+E4 | F#3+C4+D4 | Bb3+D4+F4 | Bb3+C4+E4';
const BOSSA_B = 'A3+D4+F4 | A3+D4+F4 | G3+C4+E4 | F#3+C4+D4 | Bb3+D4+F4 | Bb3+D4+F4 | Bb3+C4+E4 | Bb3+C4+E4';

/** Your ride is important to us. */
export const LOUNGE: Tune = {
  step: 0.227,
  parts: [
    part(
      keys,
      0.42,
      `C5 . A4 C5 - - E5 - | D5 - C5 . A4 - - - | D5 . Bb4 D5 - - F5 - | E5 - D5 . C5 - - - |
       A5 . G5 F5 - - E5 - | F5 - D5 . F#5 - - - | G5 . F5 D5 - - Bb4 - | C5 - D5 . E5 - - - |
       ${'. . . . . . . . | '.repeat(8)}`,
    ),
    part(
      flute,
      0.3,
      `${'. . . . . . . . | '.repeat(8)}
       D5 - - - - - F5 - | A5 - - - G5 - F5 - | E5 - - - - - G5 - | F#5 - - - A5 - - - |
       Bb5 - - A5 - - G5 - | F5 - - - D5 - - - | E5 . G5 . Bb5 . G5 . | E5 - C5 - - - . .`,
    ),
    part(guitar, 0.17, comp(`${BOSSA_A} | ${BOSSA_B}`, 'x - . x - . x - | . . x - . x - .')),
    part(
      bass,
      0.5,
      `F2 - - C3 C3 - - F2 | F2 - - C3 C3 - - G2 | G2 - - D3 D3 - - G2 | C3 - - G2 G2 - - C3 |
       F2 - - C3 C3 - - D3 | D3 - - A2 A2 - - D3 | G2 - - D3 D3 - - G2 | C3 - - G2 G2 - - C3 |
       Bb2 - - F2 F2 - - Bb2 | Bb2 - - F2 F2 - - A2 | A2 - - E3 E3 - - A2 | D3 - - A2 A2 - - D3 |
       G2 - - D3 D3 - - G2 | G2 - - D3 D3 - - G2 | C3 - - G2 G2 - - C3 | C3 - - G2 G2 - C3 E2`,
    ),
    part(shaker, 0.2, 'X x x X x x X x'),
    part(rim, 0.2, 'X . . X . . X . | . . X . . X . .'),
  ],
};

/** In the Hall of the Mountain King, for when it's too late to be polite. Grieg, 1875. */
export const LATE: Tune = {
  step: 0.2,
  parts: [
    part(
      pizzicato,
      0.6,
      `B3 C#4 D4 E4 F#4 D4 F#4 - | F4 C#4 F4 - E4 C4 E4 - | B3 C#4 D4 E4 F#4 D4 F#4 B4 | A4 F#4 D4 F#4 A4 - - - |
       B3 C#4 D4 E4 F#4 D4 F#4 - | F4 C#4 F4 - E4 C4 E4 - | B3 C#4 D4 E4 F#4 D4 F#4 B4 | A4 F#4 D4 F#4 A4 - - - |
       F#4 G#4 A#4 B4 C#5 A#4 C#5 - | D5 A#4 D5 - C#5 A#4 C#5 - | F#4 G#4 A#4 B4 C#5 A#4 C#5 - | D5 A#4 D5 - C#5 - - - |
       B3 C#4 D4 E4 F#4 D4 F#4 - | F4 C#4 F4 - E4 C4 E4 - | B3 C#4 D4 E4 F#4 D4 F#4 B4 | A4 F#4 D4 F#4 B4 - - -`,
    ),
    part(
      clarinet,
      0.2,
      `${'. . . . . . . . | '.repeat(4)}
       B4 C#5 D5 E5 F#5 D5 F#5 - | F5 C#5 F5 - E5 C5 E5 - | B4 C#5 D5 E5 F#5 D5 F#5 B5 | A5 F#5 D5 F#5 A5 - - - |
       F#5 G#5 A#5 B5 C#6 A#5 C#6 - | D6 A#5 D6 - C#6 A#5 C#6 - | F#5 G#5 A#5 B5 C#6 A#5 C#6 - | D6 A#5 D6 - C#6 - - - |
       B4 C#5 D5 E5 F#5 D5 F#5 - | F5 C#5 F5 - E5 C5 E5 - | B4 C#5 D5 E5 F#5 D5 F#5 B5 | A5 F#5 D5 F#5 B5 - - -`,
    ),
    part(tuba, 0.42, `${'B2 . F#2 . B2 . F#2 . | '.repeat(8)} ${'F#2 . C#3 . F#2 . C#3 . | '.repeat(4)} ${'B2 . F#2 . B2 . F#2 . | '.repeat(4)}`),
    part(
      strings,
      0.13,
      `${'. B3+D4 . B3+D4 . B3+D4 . B3+D4 | '.repeat(8)} ${'. A#3+C#4 . A#3+C#4 . A#3+C#4 . A#3+C#4 | '.repeat(4)} ${'. B3+D4 . B3+D4 . B3+D4 . B3+D4 | '.repeat(4)}`,
    ),
    part(rim, 0.34, 'X . x . X . x .'),
    part(timpani, 0.4, `${'. . . . . . . . | '.repeat(3)} . . . . B2 . B2 B2`),
  ],
};

/* The radios */

/** Somebody's reading numbers out. Nobody's ever said why. */
const digit: Player = (k, t, _hz, _seconds, loud) =>
  void speak(k, t, ['zeero', 'wun', 'too', 'thuree', 'fower', 'fife', 'siks', 'seven', 'ayt', 'niner'][Math.floor(Math.random() * 10)] ?? 'niner', { hz: 205, range: 0.6, speed: 0.75, size: 0.86, loud, via: (kit, at) => through(kit, at, [['highpass', 600], ['lowpass', 2300]]) });

/** The rest of the air, behind the numbers. */
const ether: Player = (k, t, _hz, seconds, loud) => hiss(k, t, { vol: [[0.1, loud], [seconds, loud], [seconds + 0.1, 0]], pass: [['bandpass', 1500, 0.5]], to: judder(k, t, seconds + 0.1, 0.7, 0.6) });

const hooter: Player = (k, t, hz, seconds, loud) => hoot(k, t, [hz, up(hz, 4)], Math.min(seconds, 0.22), loud);
const snap: Player = (k, t, _hz, _seconds, loud) => shutter(k, t, loud);
const pong: Player = (k, t, hz, _seconds, loud) => raspberry(k, t, 0.16, loud, about(hz / 2, 0.05));
/** With a pea in it. */
const whistle: Player = (k, t, hz, _seconds, loud) => {
  const pea = judder(k, t, 0.36, 31, 0.6);
  for (const off of [0, 0.9]) tone(k, t, { wave: [1, 0.12], hz: [[0, up(hz, off - 2)], [0.03, up(hz, off)], [0.32, up(hz, off)]], vol: [[0.012, loud * 0.5], [0.28, loud * 0.45], [0.34, 0]], to: pea });
};
/** Something large and in no hurry, coming the other way. */
const passing: Player = (k, t, hz, seconds, loud) => {
  const swell: Points = [[seconds * 0.5, loud], [seconds, 0]];
  tone(k, t, { wave: 'sawtooth', hz: [[0, up(hz, -5)], [seconds * 0.45, up(hz, -5)], [seconds * 0.6, up(hz, -8)], [seconds, up(hz, -8.5)]], shake: 0.4, vol: swell, to: through(k, t, [['lowpass', [[0, 500], [seconds * 0.5, 1700], [seconds, 420]], 1]]) });
  hiss(k, t, { vol: [[seconds * 0.5, loud * 0.5], [seconds, 0]], pass: [['bandpass', [[0, 500], [seconds * 0.5, 1500], [seconds, 450]], 0.8]] });
};
const asleep: Player = (k, t, _hz, _seconds, loud) => void snore(k, t, loud);
/** Something of his, coming off. */
const armour: Player = (k, t, hz, _seconds, loud) => clang(k, t, hz, 0.35, loud);
const sip: Player = (k, t, _hz, seconds, loud) => slurp(k, t, seconds, loud);

const GREEN = 'C5 - - - D5 - E5 - - F#5 E5 - | D5 - - - B4 - G4 - - A4 B4 - | C5 - - - A4 - A4 - - G#4 A4 -';
const SLEEVES = 'G5 - - - - - G5 - - F#5 E5 - | D5 - - - B4 - G4 - - A4 B4 - | C5 - - - A4 - A4 - - G#4 A4 -';
const HOME = 'C5 - - B4 A4 - G#4 - - F#4 G#4 -';

export const RADIO: Record<DriverId, Tune> = {
  /** The Blue Danube, on an accordion that's been rained on. Strauss, 1866. */
  doris: {
    step: 0.35,
    bend: (step) => Math.sin(step / 3.1) * 0.22 + Math.sin(step / 7.7) * 0.14,
    parts: [
      part(
        squeezebox,
        0.4,
        `D4 | D4 F#4 A4 | A4 - A5 | A5 . F#5 | F#5 . D4 | D4 F#4 A4 | A4 - A5 | A5 . G5 | G5 . C#4 |
         C#4 E4 B4 | B4 - B5 | B5 . G5 | G5 . C#4 | C#4 E4 B4 | B4 - B5 | B5 . F#5 | F#5 . D4 |
         D4 F#4 A4 | D5 - D6 | D6 . A5 | A5 . D4 | D4 F#4 A4 | D5 - D6 | D6 . B5 | B5 . E4 |
         E4 G4 B4 | B4 - - | - G#4 A4 | F#5 - - | - D5 F#4 | F#4 - E4 | B4 - A4 | D4 .`,
      ),
      part(tuba, 0.4, `. | ${oom('D3 A2 D3 A2 D3 A2 A2 E3 A2 E3 A2 E3 A2 E3 D3 A2 D3 A2 D3 A2 D3 A2 G2 D3 E3 B2 A2 D3 B2 E3 A2')} D3 .`),
      part(
        squeezebox,
        0.12,
        `. | ${pah('F#3+A3+D4', 6)} ${pah('G3+A3+C#4', 8)} ${pah('F#3+A3+D4', 8)} ${pah('G3+B3+D4', 2)} ${pah('G3+B3+E4', 2)} ${pah('F#3+A3+D4', 2)} ${pah('G3+B3+E4', 1)} ${pah('G3+A3+C#4', 2)} . .`,
      ),
    ],
  },
  /** William Tell, with a donk on it. Rossini, 1829. The donk is newer. */
  kev: {
    step: 0.098,
    parts: [
      part(
        rave,
        0.4,
        `G4 . G4 G4 G4 . G4 G4 | C5 . D5 . E5 . G4 G4 | G4 . G4 G4 C5 . E5 E5 | D5 . B4 . G4 . G4 G4 |
         G4 . G4 G4 G4 . G4 G4 | C5 . D5 . E5 . C5 E5 | G5 - - - - F5 E5 D5 | C5 . E5 . C5 . G4 G4 |
         G5 . G5 G5 G5 . G5 G5 | C6 . D6 . E6 . G5 G5 | G5 . G5 G5 C6 . E6 E6 | D6 . B5 . G5 . G5 G5 |
         G5 . G5 G5 G5 . G5 G5 | C6 . D6 . E6 . C6 E6 | G6 - - - - F6 E6 D6 | C6 . E6 . C6 . G4 G4`,
      ),
      part(kick, 0.75, 'X . . . X . . .'),
      part(donk, 0.75, '. . C3 . . . C3 . | . . C3 . . . C3 C3 | . . C3 . . . C3 . | . . G2 . . . G2 G2'),
      part(clap, 0.4, '. . . . X . . .'),
      part(hat, 0.35, '. x . x . x . x'),
    ],
  },
  /** Ours, unfortunately. */
  norman: {
    step: 0.22,
    bend: (step) => Math.sin(step / 11) * 0.35,
    parts: [
      part(musicBox, 0.4, `E5 . B4 . C5 . G#4 . | A4 - - - . . . . | E5 . B4 . C5 . G#4 . | F4 - - - . . . . | ${'. . . . . . . . | '.repeat(8)}`),
      part(digit, 0.9, `${'. . . . . . . . | '.repeat(4)} ${'X . . . X . . . | X . . . X . . . | X . . . . . . . | . . . . . . . . | '.repeat(2)}`),
      part(ether, 0.16, `E4${' -'.repeat(31)}`),
      part(beep, 0.05, `. . . . . . . . | . . . . . . A6 . | ${'. . . . . . . . | '.repeat(3)} . . . B6 - - - -`),
    ],
  },
  /** When the Saints Go Marching In, and they're driving. */
  bernadette: {
    step: 0.158,
    swing: 0.3,
    parts: [
      part(
        organ,
        0.36,
        `. . C4+E4 - E4+G4 - F4+A4 - | G4+C5 - - - - - - - | . . C4+E4 - E4+G4 - F4+A4 - | G4+C5 - - - - - - - |
         . . C4+E4 - E4+G4 - F4+A4 - | G4+C5 - - - E4+G4 - - - | C4+E4 - - - E4+G4 - - - | D4+F4 - - - - - - - |
         . . E4+G4 - E4+G4 - D4+F4 - | C4+E4 - - - - - C4+E4 - | E4+G4 - - - G4+Bb4 - - - | G4+Bb4 - F4+A4 - - - - - |
         . . . . E4+G4 - F4+A4 - | G4+C5 - - - E4+G4 - - - | C4+E4 - - - D4+F4 - - - | C4+E4 - - - - - - -`,
      ),
      part(
        bass,
        0.6,
        `C3 - G2 - C3 - E3 - | C3 - G2 - A2 - B2 - | C3 - G2 - C3 - E3 - | C3 - G2 - A2 - B2 - |
         C3 - G2 - C3 - E3 - | C3 - B2 - A2 - G2 - | C3 - E3 - D3 - F#2 - | G2 - D3 - G2 - B2 - |
         C3 - G2 - C3 - E3 - | C3 - D3 - E3 - C3 - | F2 - A2 - C3 - A2 - | F2 - A2 - F#2 - A2 - |
         G2 - C3 - G2 - B2 - | C3 - G2 - A2 - E3 - | D3 - A2 - G2 - B2 - | C3 - G2 - C3 - G2 -`,
      ),
      part(clap, 0.42, '. . X . . . X .'),
      part(tambourine, 0.3, 'x . X x x . X x'),
      part(kick, 0.5, 'X . . . X . . .'),
    ],
  },
  /** Hot Cross Buns, on a tuba. He requested it. */
  barry: {
    step: 0.23,
    parts: [
      part(tuba, 0.62, 'E3 - D3 - C3 - - . | E3 - D3 - C3 - - . | C3 C3 C3 C3 D3 D3 D3 D3 | E3 - D3 - C3 - - . | '.repeat(2)),
      part(kazoo, 0.3, `${'. . . . . . . . | '.repeat(4)} G4 - F4 - E4 - - . | G4 - F4 - E4 - - . | E4 E4 E4 E4 F4 F4 F4 F4 | G4 - F4 - E4 - - .`),
      part(kick, 0.45, 'X . . . X . . .'),
      part(cowbell, 0.16, '. . X . . . X .'),
      part(sip, 0.45, `${'. . . . . . . . | '.repeat(3)} . . . . . . A3 -`),
      part(pong, 0.5, `${'. . . . . . . . | '.repeat(7)} . . . . . . . E3`),
    ],
  },
  /** Ours. The hand claps are photographers. */
  gloria: {
    step: 0.122,
    parts: [
      part(
        strings,
        0.3,
        `A4 . . A4 C5 . B4 A4 . . E5 - - - . . | . . D5 . C5 . B4 . C5 . . G4 - - - . | A4 . . A4 C5 . D5 C5 . . F5 - - - . . | E5 - - - . . D5 . B4 - - - G#4 . B4 . |
         A5 . . A5 C6 . B5 A5 . . E6 - - - . . | . . D6 . C6 . B5 . C6 . . G5 - - - . | A5 . . A5 C6 . D6 C6 . . F6 - - - . . | E6 - - - . . D6 . E5 - G#5 - B5 - D6 -`,
      ),
      part(bass, 0.62, 'A2 . A3 . A2 . A3 . A2 . A3 . A2 . A3 . | C3 . C4 . C3 . C4 . C3 . C4 . C3 . G3 . | F2 . F3 . F2 . F3 . F2 . F3 . F2 . F3 . | E2 . E3 . E2 . E3 . E2 . E3 . G#2 . E3 .'),
      part(wah, 0.24, comp('A3+C4+E4 | C4+E4+G4 | A3+C4+F4 | G#3+B3+E4', '. . x x . . x . . x . . x . x .')),
      part(kick, 0.7, 'X . . . X . . . X . . . X . . .'),
      part(openHat, 0.3, '. . X . . . X . . . X . . . X .'),
      part(snap, 0.7, '. . . . X . . . . . . . X . . x'),
    ],
  },
  /** Traffic. He wrote it in this. */
  handbrake: {
    step: 0.115,
    parts: [
      part(kick, 0.85, 'X . . . X . . . X . . . X . . .'),
      part(slam, 0.55, '. . . . X . . . . . . . X . . .'),
      part(rim, 0.3, '. . X . . . X . . . X . . . X x'),
      part(hooter, 0.5, `E4 . . E4 . . G4 . . E4 . . D4 . E4 . | . . . . . . . . . . . . . . . . | E4 . . E4 . . G4 . . A4 . . Bb4 . A4 . | . . . . . . . . . . G4 . D4 . . .`),
      part(rave, 0.24, 'E2 . E2 E2 . E2 . E2 . E2 E2 . E2 . G2 . | E2 . E2 E2 . E2 . E2 . E2 E2 . D2 . D2 .'),
      part(beep, 0.12, `. . . . . . . . . . . . . . . . | D6 - . . D6 - . . D6 - . . D6 - . .`),
      part(static_, 0.3, `${'. . . . . . . . . . . . . . . . | '.repeat(3)} . . . . . . . . . . . . E4 - - .`),
    ],
  },
  /** Ours. It's what a normal person would listen to. */
  steve: {
    step: 0.14,
    parts: [
      part(bass, 0.7, 'E2 . . E2 . . G2 . A2 . Bb2 B2 . . D3 . | E2 . . E2 . . G2 . A2 . G2 . E2 . D2 .'),
      part(wah, 0.32, comp('E4+G4+B4 | E4+G4+B4 | E4+G4+B4 | F4+A4+C5', '. . x . x x . x . . x . x x . x')),
      part(brass, 0.3, `${'. . . . . . . . . . . . . . . . | '.repeat(2)} E4+G4+D5 . . E4+G4+D5 - - - - . . . . . . . . | . . . . . . . . F4+A4+Eb5 . F#4+A#4+E5 . G4+B4+F5 - - .`),
      part(flute, 0.24, `B5 - . A5 . G5 . E5 - - - - . . . . | . . . . . . . . . . . . . . . . | . . . . . . . . . . E5 G5 A5 . Bb5 A5 | G5 . E5 - - - . . . . . . . . . .`),
      part(kick, 0.6, 'X . . . . . X . X . . . . x . .'),
      part(snare, 0.4, '. . . . X . . x . x . . X . . .'),
      part(hat, 0.34, 'X x x x X x x x X x x x X x x x'),
    ],
  },
  /** Brahms’ Lullaby, 1868. The humming’s live. */
  tiny: {
    step: 0.3,
    parts: [
      part(
        musicBox,
        0.42,
        `E5 E5 | G5 - - - E5 E5 | G5 - - - E5 G5 | C6 - B5 - - A5 | A5 - G5 - D5 E5 | F5 - D5 - D5 E5 | F5 - - - D5 F5 | B5 A5 G5 - B5 - | C6 - - - C5 C5 |
         C6 - - - A5 F5 | G5 - - - E5 C5 | F5 - G5 - A5 - | G5 - - - C5 C5 | C6 - - - A5 F5 | G5 - - - E5 C5 | F5 - E5 - D5 - | C5 - - -`,
      ),
      part(
        hum,
        0.34,
        `. . | . . . . . . | . . . . . . | . . . . . . | . . . . . . | . . . . . . | . . . . . . | . . . . . . | . . . . C3 C3 |
         C4 - - - A3 F3 | G3 - - - E3 C3 | F3 - G3 - A3 - | G3 - - - C3 C3 | C4 - - - A3 F3 | G3 - - - E3 C3 | F3 - E3 - D3 - | C3 - - -`,
      ),
      part(
        harpsichord,
        0.13,
        `. . | C3 . G3 . E3 . | C3 . G3 . E3 . | C3 . G3 . E3 . | C3 . G3 . E3 . | G2 . F3 . B3 . | G2 . F3 . B3 . | G2 . F3 . B3 . | C3 . G3 . E3 . |
         F2 . C3 . A3 . | C3 . G3 . E3 . | G2 . F3 . B3 . | C3 . G3 . E3 . | F2 . C3 . A3 . | C3 . G3 . E3 . | G2 . F3 . B3 . | C3 . G3 .`,
      ),
    ],
  },
  /** Ours. He's stable. He's stable. He's — */
  voss: {
    step: 0.13,
    pace: (step) => (step % 128 < 96 ? 1 + (step % 128) / 300 : 1),
    parts: [
      part(beep, 0.3, `${'A5 . . . . . . . A5 . . . . . . . | '.repeat(2)} ${'A5 . . . . . A5 . . . . . A5 . . . | '.repeat(2)} ${'A5 . . . A5 . . . A5 . . . A5 . . . | '.repeat(1)} A5 . A5 . A5 . A5 . A5 . A5 . A5 . A5 . | A5${' -'.repeat(15)} | ${'. '.repeat(16)}`),
      part(kick, 0.7, `${'X . x . . . . . X . x . . . . . | '.repeat(4)} ${'X . x . X . x . X . x . X . x . | '.repeat(2)} ${'. '.repeat(16)} | . . . . . . X . . . . . X . . .`),
      part(bass, 0.55, `${'A2 . . A2 . . C3 . . . A2 . G2 . . . | '.repeat(6)} ${'. '.repeat(32)}`),
      part(hat, 0.3, `${'. . x . . . x . . . x . . . x x | '.repeat(6)} ${'. '.repeat(32)}`),
      part(keys, 0.22, `${'. '.repeat(32)} . . . . E4+A4+C5 . . . . . . . E4+G4+B4 . . . | . . . . E4+A4+C5 . . . . . . . . . . . | . . . . E4+A4+C5 . . . . . . . E4+G4+B4 . . . | . . . . D4+F4+A4 . . . E4+G#4+B4 . . . . . . . | ${'. '.repeat(32)}`),
    ],
  },
  /** Für Elise (Beethoven, 1810), and what Keith would rather have on. */
  dunmores: {
    step: 0.155,
    parts: [
      part(
        piano,
        0.42,
        `E5 D#5 E5 D#5 E5 B4 D5 C5 | A4 - . C4 E4 A4 B4 - | . E4 G#4 . . . . . | ${'. . . . . . . . | '.repeat(3)}
         E5 D#5 E5 D#5 E5 B4 D5 C5 | A4 - . . . . . . | ${'. . . . . . . . | '.repeat(2)} E5 D#5 E5 D#5 . . . . | . . . . E5 D#5 E5 D#5`,
      ),
      part(piano, 0.26, `. . . . . . . . | A2 E3 A3 . . . E2 E3 | G#3 . . . . . . . | ${'. . . . . . . . | '.repeat(4)} A2 E3 A3 . . . . . | ${'. . . . . . . . | '.repeat(4)}`),
      part(static_, 0.34, `. . . . . . . . | . . . . . . . . | . . . . E4 - - . | . . . . . . . . | . . . . . . . . | . . . . . E4 - . | . . . . . . . . | . . . E4 - . . . | . . . . . . . . | . . . . . . E4 - | . . . . E4 . . . | . . E4 - . . . E4`),
      part(
        tuba,
        0.55,
        `${'. . . . . . . . | '.repeat(3)} C3 . . . G2 . . . | C3 . . . G2 . . . | ${'. . . . . . . . | '.repeat(2)} . . . . . C3 . . | G2 . . . C3 . . . | G2 . . . C3 . . . | . . . . . C3 . G2 | C3 . . . . . . .`,
      ),
      part(
        brass,
        0.26,
        `${'. . . . . . . . | '.repeat(3)} C5 . C5 E5 G5 . E5 . | F5 . D5 . C5 . . . | ${'. . . . . . . . | '.repeat(2)} . . . . . C5 . E5 | G5 . E5 . F5 . D5 . | B4 . D5 . C5 . . . | . . . . . C5 . E5 | G5 . . . . . . .`,
      ),
      part(snare, 0.3, `${'. . . . . . . . | '.repeat(3)} . . X . . . X x | . . X . . . X x | ${'. . . . . . . . | '.repeat(2)} . . . . . . . X | . . X . . . X . | . . X . . . . . | . . . . . . X . | . . . . . . . .`),
    ],
  },
  /** Daisy Bell, 1892. A computer sang it once and has been insufferable since. */
  cabby: {
    step: 0.25,
    pace: (step) => (step % 96 < 66 ? 1 : 1 - ((step % 96) - 66) / 52),
    bend: (step) => (step % 96 < 72 ? 0 : -(((step % 96) - 72) ** 1.55) / 9),
    parts: [
      part(
        chip,
        0.5,
        `G5 - - | E5 - - | C5 - - | G4 - - | A4 B4 C5 | A4 - C5 | G4 - - | - - . | D5 - - | G5 - - | E5 - - | C5 - - | A4 B4 C5 | D5 - E5 | D5 - - | - - E5 |
         F5 E5 D5 | G5 - E5 | D5 C5 - | - - D5 | E5 - C5 | A4 - C5 | A4 G4 - | - - G4 | C5 - E5 | D5 - G4 | C5 - E5 | D5 E5 F5 | G5 E5 C5 | D5 - G4 | C5 - - | - - .`,
      ),
      part(chip, 0.34, oom('C3 G2 C3 G2 F2 C3 C3 G2 G2 D3 C3 A2 D3 A2 G2 D3 G2 C3 G2 C3 A2 F2 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2')),
      part(
        chip,
        0.12,
        [
          ['C4 E4', 4], ['C4 F4', 2], ['C4 E4', 2], ['B3 F4', 2], ['C4 E4', 2], ['C4 F#4', 2], ['B3 F4', 3], ['C4 E4', 1], ['B3 F4', 1], ['C4 E4', 1], ['C4 E4', 1], ['C4 F4', 1], ['C4 E4', 1], ['B3 F4', 1], ['C4 E4', 1], ['B3 F4', 1], ['C4 E4', 1], ['B3 F4', 1], ['C4 E4', 1], ['B3 F4', 1], ['C4 E4', 2],
        ].map(([notes, bars]) => pah((notes as string).replace(' ', '+'), bars as number)).join(''),
      ),
    ],
  },
  /** Bach’s Toccata, 1704 or so, and then the waltz he actually likes. */
  vesper: {
    step: 0.19,
    parts: [
      part(
        pipes,
        0.4,
        `A5 G5 A5 - - - . G5 | F5 E5 D5 C#5 D5 - - - | . . A4 G4 A4 - - - | E4 - F4 - C#4 - D4 - | - . A3 G3 A3 - - - | G3 F3 E3 D3 C#3 - D3 - | - - . . D2 - - - | D2+C#3 - D2+C#3+E3 - D2+C#3+E3+G3 - D2+C#3+E3+G3+Bb3 - |
         D2+C#3+E3+G3+Bb3+C#4 - - - - - - - | D2+D3+F#3+A3+D4 - - - - - - . | ${'. . . . . . . . | '.repeat(9)}`,
      ),
      part(
        organ,
        0.32,
        `${'. . . . . . . . | '.repeat(10)}
         A4 - - - F4 - | D4 - - - A4 - | Bb4 - - - A4 - | G4 - - - - - | G4 - - - E4 - | C#4 - - - G4 - | A4 - G4 - F4 - | E4 - - - - - | A4 - - - F4 - | D5 - - - A4 - | Bb4 - A4 - G4 - | D4 - - . . .`,
      ),
      part(
        organ,
        0.2,
        `${'. . . . . . . . | '.repeat(10)}
         D3 . F3+A3 . F3+A3 . | D3 . F3+A3 . F3+A3 . | G2 . G3+Bb3 . G3+Bb3 . | G2 . G3+Bb3 . G3+Bb3 . | A2 . G3+C#4 . G3+C#4 . | A2 . G3+C#4 . G3+C#4 . | A2 . G3+C#4 . G3+C#4 . | A2 . G3+C#4 . G3+C#4 . | D3 . F3+A3 . F3+A3 . | D3 . F3+A3 . F3+A3 . | A2 . G3+C#4 . G3+C#4 . | D3 . F3+A3 . . .`,
      ),
    ],
  },
  /** My Grandfather’s Clock, 1876. When the clock stops, it stops. */
  brenda: {
    step: 0.25,
    parts: [
      part(
        clarinet,
        0.34,
        `C5 - B4 C5 D5 - C5 D5 | E5 - F5 E5 A4 - D5 D5 | C5 - C5 C5 B4 - A4 B4 | C5 - - - . . G4 G4 |
         C5 - B4 C5 D5 - C5 D5 | E5 - F5 E5 A4 - D5 D5 | C5 - C5 C5 B4 - A4 B4 | C5 - - - . . C5 E5 |
         G5 - E5 D5 C5 - B4 C5 | D5 C5 B4 A4 G4 - C5 E5 | G5 - E5 D5 C5 - B4 C5 | D5 - - - . . G4 G4 |
         C5 . . . D5 . . . | E5 - F5 E5 A4 - D5 D5 | C5 - - - B4 - - - | C5 - . . . . G4 G4`,
      ),
      part(
        pizzicato,
        0.5,
        `${'C3 . E3 . G2 . G3 . | C3 . E3 . F2 . F3 . | G2 . E3 . G2 . F3 . | C3 . E3 . C3 . E3 . | '.repeat(2)}
         C3 . E3 . A2 . E3 . | G2 . F3 . C3 . E3 . | C3 . E3 . A2 . E3 . | G2 . D3 . G2 . F3 . |
         C3 . . . G2 . . . | C3 . E3 . F2 . F3 . | G2 . . . G2 . . . | C3 . . . . . . .`,
      ),
      part(rim, 0.5, `${'X . x . X . x . | '.repeat(12)} X . . . X . . . | X . x . X . x . | X . . . X . . . | X . . . . . . .`),
      part(musicBox, 0.16, `${'. . . . . . . . | '.repeat(4)} ${'E6 . . . F6 . . . | G6 . . . A5 . . . | E6 . . . D6 . . . | E6 . . . . . . . | '.repeat(1)} ${'. . . . . . . . | '.repeat(8)}`),
    ],
  },
  /** Spring, 1725. He’s on hold, and there’s somebody on the other one. */
  gary: {
    step: 0.135,
    parts: [
      part(
        chip,
        0.4,
        `E5 . E5 . E5 . D5 C5 G5 - - - - . G5 F5 | E5 . E5 . E5 . D5 C5 G5 - - - - . G5 F5 | E5 . F5 G5 F5 . E5 . D5 . B4 . G4 . C5 . | E5 . E5 . E5 . D5 C5 G5 - - - - . . . |
         E5 . E5 . E5 . D5 C5 G5 - - - - . G5 F5 | E5 . E5 . E5 . D5 C5 G5 - - - - . G5 F5 | E5 . F5 G5 F5 . E5 . D5 . B4 . C5 - - . | ${'. '.repeat(16)}`,
      ),
      part(bass, 0.5, `${'C3 . . . C3 . . . C3 . . . G2 . . . | C3 . . . C3 . . . C3 . . . G2 . . . | C3 . . . F2 . . . G2 . . . G2 . . . | C3 . . . C3 . . . C3 . . . . . . . | '.repeat(2)}`),
      part(keys, 0.2, `${'. . E4+G4 . . . E4+G4 . . . E4+G4 . . . D4+G4 . | '.repeat(2)} . . E4+G4 . . . F4+A4 . . . D4+G4 . . . D4+F4 . | . . E4+G4 . . . E4+G4 . . . . . . . . .`),
      part(
        beep,
        0.16,
        `${'. . . . . . . . . . . . . . . . | '.repeat(2)} . . . . . . . . . . . . E6 G#6 E6 G#6 | E6 G#6 E6 G#6 . . . . E6 G#6 E6 G#6 E6 G#6 E6 G#6 |
         ${'. . . . . . . . . . . . . . . . | '.repeat(3)} E6 G#6 E6 G#6 E6 G#6 E6 G#6 . . . . . . . .`,
      ),
      part(shaker, 0.18, 'X . x . x . x .'),
    ],
  },
  /** Ours. A march for one. It gives way, and then it’s back to the beginning, because those are the rules. */
  unit404: {
    step: 0.21,
    parts: [
      part(
        brass,
        0.3,
        `C5 . G4 . E4 . G4 . | C5 - C5 D5 E5 - - . | D5 . B4 . G4 . B4 . | D5 - D5 E5 F5 - - . |
         E5 . C5 . A4 . C5 . | F5 - E5 D5 C5 - B4 . | A4 - B4 C5 D5 - F5 - | E5 - D5 - C5 - . . |
         ${'. . . . . . . . | '.repeat(4)}`,
      ),
      part(
        tuba,
        0.45,
        `C3 . G2 . C3 . G2 . | C3 . G2 . C3 . G2 . | G2 . D3 . G2 . D3 . | G2 . D3 . G2 . B2 . |
         A2 . E3 . A2 . E3 . | D3 . A2 . G2 . G2 . | F2 . C3 . G2 . D3 . | C3 . G2 . C3 . . . |
         ${'. . . . . . . . | '.repeat(4)}`,
      ),
      part(snare, 0.3, `${'X . x x X . x . | X . x x X x x x | '.repeat(4)} ${'. . . . . . . . | '.repeat(4)}`),
      // After you.
      part(whistle, 0.4, `${'. . . . . . . . | '.repeat(8)} D6 . . . . . . . | ${'. . . . . . . . | '.repeat(2)} . . . . D6 . D6 .`),
      part(passing, 0.5, `${'. . . . . . . . | '.repeat(8)} . . A2 - - - - - | - - - - - - - - | - - - - - - . . | . . . . . . . .`),
    ],
  },
  /** Ours. It gets there before the tune does, a bit higher every time, until it doesn’t get there at all. */
  nyx: {
    step: 0.118,
    bend: (step) => Math.floor((step % 128) / 32) * 0.7,
    parts: [
      part(
        bass,
        0.62,
        `E2 . E2 E2 . E2 G2 . A2 . G2 . E2 . D2 . | E2 . E2 E2 . E2 B2 . A2 . G2 . B2 . D3 . |
         C2 . C3 C2 . C2 G2 . A2 . G2 . E2 . G2 . | D2 . D3 D2 . D2 A2 . B2 . A2 . F#2 . B2 . |
         E2 . E2 E2 . E2 G2 . A2 . G2 . E2 . D2 . | E2 . E2 E2 . E2 B2 . A2 . G2 . B2 . D3 . |
         C2 . C3 C2 . C2 G2 . A2 . G2 . E2 . G2 . | D2 . D3 D2 . . . . . . . . . . . .`,
      ),
      part(
        wah,
        0.2,
        `. . . B4 - - - - - - A4 - - G4 - - | - . . . . . F#4 - - G4 - - E4 - - - | . . . E5 - - - - - - D5 - - B4 - - | - . . . . . A4 - - B4 - - F#4 - - - |
         . . . B4 - - - - - - A4 - - G4 - - | - . . . . . F#4 - - G4 - - E4 - - - | . . . E5 - - - - - - D5 - - B4 - - | - . . . . . . . . . . . . . . .`,
      ),
      part(kick, 0.6, `${'X . . . X . . . X . . . X . . . | '.repeat(7)} X . . . . . . . . . . . . . . .`),
      part(clap, 0.26, `${'. . . . X . . . . . . . X . . . | '.repeat(7)} . . . . . . . . . . . . . . . .`),
      part(hat, 0.24, `${'. . x . . . x . . . x . . . x x | '.repeat(7)} . . . . . . . . . . . . . . . .`),
      // The small circle, going round.
      part(beep, 0.06, `${'. . . . . . . . . . . . . . . . | '.repeat(7)} . . . . . . B6 . . B6 . . B6 . . .`),
    ],
  },
  /** Greensleeves, about 1580. The snoring's Dennis. */
  hester: {
    step: 0.108,
    parts: [
      part(
        flute,
        0.4,
        `${GREEN} | B4 - - - G#4 - E4 - - - A4 - | ${GREEN.replace(/\|[^|]*$/, '')} | ${HOME} | A4 - - - - - A4 - - - - . |
         ${SLEEVES} | B4 - - - G#4 - E4 - - - - . | ${SLEEVES.replace(/\|[^|]*$/, '')} | ${HOME} | A4 - - - - - . . . . A4 -`,
      ),
      part(guitar, 0.42, 'A2 C3 G2 G2 A2 A2 E2 E2 A2 C3 G2 G2 A2 E2 A2 A2 C3 C3 G2 G2 A2 F2 E2 E2 C3 C3 G2 G2 A2 E2 A2 A2'.split(' ').map((note) => `${note} - - - - - `).join('')),
      part(
        guitar,
        0.2,
        'C4+E4 C4+E4 B3+D4 B3+D4 C4+E4 C4+E4 B3+E4 B3+E4 C4+E4 C4+E4 B3+D4 B3+D4 C4+E4 B3+E4 C4+E4 C4+E4 E4+G4 E4+G4 B3+D4 B3+D4 C4+E4 A3+C4 B3+E4 B3+E4 E4+G4 E4+G4 B3+D4 B3+D4 C4+E4 B3+E4 C4+E4 C4+E4'
          .split(' ').map((chord) => `. . ${chord} . ${chord} . `).join(''),
      ),
      part(shaker, 0.22, 'x . . . x . x . . . x .'),
      part(asleep, 0.6, `${rest(12 * 3)} . . . . . . . . x . . . | ${rest(12 * 3)} . . . . . . x . . . . . | `.repeat(2)),
    ],
  },
  /** L'homme armé, about 1450. It says to be afraid of a man in armour. He's sorry about that. */
  pouncealot: {
    step: 0.27,
    parts: [
      part(
        brass,
        0.52,
        `G4 - G4 | C5 - C5 | Bb4 A4 - | G4 - - | D5 D5 G4 | . D5 D5 | D5 C5 - | Bb4 A4 - | G4 - - | D5 D5 D5 | G4 - - |
         G5 - G5 | F5 - F5 | G5 - G5 | D5 - - | G5 - G5 | F5 - F5 | G5 - G5 | D5 - G5 | A5 - G5 | F5 E5 - | D5 - - | . . . |
         G4 - G4 | C5 - C5 | Bb4 A4 - | G4 - - | D5 D5 G4 | . D5 D5 | D5 C5 - | Bb4 A4 - | G4 - -`,
      ),
      part(tuba, 0.3, 'G2 C3 Bb2 G2 G2 D3 C3 D3 G2 D3 G2 G2 F2 C3 D3 G2 F2 C3 D3 F2 A2 D3 . G2 C3 Bb2 G2 G2 D3 C3 D3 G2'.split(' ').map((note) => (note === '.' ? '. . . ' : `${note} - . `)).join('')),
      part(
        strings,
        0.09,
        'G3+D4 C4+G4 G3+D4 G3+D4 G3+D4 D4+A4 C4+G4 D4+A4 G3+D4 D4+A4 G3+D4 G3+D4 F3+C4 C4+G4 D4+A4 G3+D4 F3+C4 C4+G4 D4+A4 F3+C4 A3+E4 D4+A4 . G3+D4 C4+G4 G3+D4 G3+D4 G3+D4 D4+A4 C4+G4 D4+A4 G3+D4'
          .split(' ').map((chord) => (chord === '.' ? '. . . ' : `${chord} - - `)).join(''),
      ),
      part(tom, 0.45, `${'X . x | '.repeat(22)} . . . | ${'X . x | '.repeat(9)}`),
      part(tambourine, 0.3, `${'. x x | '.repeat(22)} . . . | ${'. x x | '.repeat(9)}`),
      part(armour, 0.3, `${rest(3 * 22)} E3 . B3 | ${rest(3 * 9)}`),
    ],
  },
  ...CAST_RADIO,
};
