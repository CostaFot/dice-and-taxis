import type { DriverId } from '../../game/types.ts';
import {
  bass, brass, chip, clap, clarinet, cowbell, cymbal, flute, guitar, harp, harpsichord, hat, kazoo, keys, kick, musicBox, openHat, piano, pizzicato, type Player,
  rave, rim, shaker, snare, squeezebox, strings, timpani, tom, tuba, wah,
} from '../band.ts';
import { gloop } from '../eldritch.ts';
import { ding } from '../props.ts';
import {
  beep, boot, cabin, chug, clockwork, fans, hum, lead, mains, march, monks, purr, rain, recite, riser, slam, smash, squeal, static_, swipe, thunder,
} from '../oddities.ts';
import { backwards, comp, oom, pah, part, rest, type Tune } from '../score.ts';
import { coo, munch, snore, tick, zap } from './horns.ts';
import { LODGE_RADIOS } from './lodge.ts';
import { ONAIR_RADIOS } from './onair.ts';
import { MOVIE_RADIOS } from './movie.ts';
import { SCIFI_RADIOS } from './scifi.ts';
import { CAST_VOICES } from './voices.ts';

/** What's on in the newer drivers' cars. The rules are the same as in `tunes.ts`: ours, or older than anybody. */

/* Whatever they've brought with them */

const pigeon: Player = (k, t, hz, seconds, loud) => coo(k, t, hz, Math.min(0.55, seconds), loud);
const asleep: Player = (k, t, _hz, seconds, loud) => snore(k, t, Math.min(1.5, seconds), loud);
const mark: Player = (k, t, _hz, _seconds, loud) => tick(k, t, loud);
const spark: Player = (k, t, _hz, seconds, loud) => zap(k, t, Math.min(0.12, seconds), loud);
const lunch: Player = (k, t, _hz, _seconds, loud) => munch(k, t, 3, loud);
const small: Player = (k, t, _hz, _seconds, loud) => munch(k, t, 4, loud, 1250);
const triangle: Player = (k, t, hz, _seconds, loud) => ding(k, t, hz, 0.9, loud);

const nothing = (bars: number, steps = 8) => `${rest(steps)}| `.repeat(bars);
const twice = (bar: string) => `${bar} | ${bar}`;

/** Up and back down each chord, the way Bach wrote the first one. */
const spread = (chords: string): string =>
  chords
    .split('|')
    .map((chord) => {
      const [a, b, c, d, e] = chord.trim().split(' ');
      return `${a} ${b} ${c} ${d} ${e} ${c} ${d} ${e}`;
    })
    .join(' | ');

/** The bottom hand of a slow waltz: one low one and the same chord twice. */
const rocking = (...groups: readonly (readonly [low: string, chord: string])[]): string => groups.map(([low, chord]) => `${low} ${chord} ${chord}`).join(' ');

/** The same few steps over and over, for this many bars. */
const over = (bars: number, bar: string): string => `${bar} | `.repeat(bars);

const CANON = [
  'F#5 - E5 - D5 - C#5 - B4 - A4 - B4 - C#5 -',
  'D5 - C#5 - B4 - A4 - G4 - F#4 - G4 - E4 -',
  'D4 F#4 A4 G4 F#4 D4 F#4 E4 D4 B3 D4 A4 G4 B4 A4 G4',
  'F#4 D4 E4 C#5 D5 F#5 A5 A4 B4 G4 A4 F#4 D4 D5 D5 C#5',
] as const;

const CLOCK = '. . . . . . D4 - | G4 - F#4 G4 A4 - G4 A4 | B4 - C5 B4 E4 - A4 A4 | G4 - G4 G4 F#4 - E4 F#4 | G4 - - - - - . .';
const CLOCK_BASS = '. . . . . . D3 . | G2 . B3+D4 . D3 . B3+D4 . | G2 . B3+D4 . C3 . C4+E4 . | D3 . B3+D4 . D3 . A3+C4 . | G2 . B3+D4 . G2 . . .';

export const CAST_RADIO = {
  /* From round here */

  /** Ours. The batteries were somebody else's. */
  cardboard: {
    step: 0.15,
    swing: 0.2,
    pace: (step) => (step % 64 >= 36 && step % 64 < 58 ? 1 - ((step % 64) - 36) / 34 : 1),
    bend: (step) => (step % 64 >= 36 && step % 64 < 58 ? -(((step % 64) - 36) ** 1.3) / 16 : 0),
    parts: [
      part(kazoo, 0.42, 'G4 . B4 . D5 . B4 . | C5 - A4 - F#4 - D4 - | G4 . B4 . D5 . G5 . | E5 - - - . . D5 . | C5 . E5 . G5 . E5 . | D5 - B4 - G4 - B4 - | A4 . B4 . A4 . F#4 . | G4 - - - . . . .'),
      part(guitar, 0.24, comp('B3+D4+G4 | C4+D4+F#4 | B3+D4+G4 | C4+E4+G4 | C4+E4+G4 | B3+D4+G4 | C4+D4+F#4 | B3+D4+G4', '. . x . . . x .')),
      part(pizzicato, 0.7, 'G2 . . . D3 . . . | D3 . . . A2 . . . | G2 . . . D3 . . . | C3 . . . G2 . . . | C3 . . . G2 . . . | G2 . . . D3 . . . | D3 . . . A2 . . . | G2 . . . D3 . G2 .'),
      part(kick, 0.4, 'X . . . X . . .'),
      // He gives it a thump.
      part(slam, 0.6, `${rest(58)} X . . . . .`),
    ],
  },
  /** Ours. It's been asked nicely to keep it down. */
  vito: {
    step: 0.37,
    parts: [
      part(strings, 0.3, 'A4 - - | D5 - E5 | F5 - - | E5 - D5 | C#5 - - | E5 - - | D5 - - | - - . | Bb4 - - | D5 - F5 | A5 - - | G5 - F5 | E5 - D5 | C#5 - E5 | D5 - - | - - .'),
      part(pizzicato, 0.6, oom('D3 A2 D3 A2 A2 E3 D3 A2 G2 D3 D3 G2 A2 E3 D3 A2')),
      part(keys, 0.2, `${pah('A3+D4+F4', 3)} ${pah('G3+C#4+E4', 3)} ${pah('A3+D4+F4', 2)} ${pah('G3+Bb3+D4', 2)} ${pah('A3+D4+F4', 1)} ${pah('G3+Bb3+D4', 1)} ${pah('G3+C#4+E4', 2)} ${pah('A3+D4+F4', 2)}`),
      part(boot, 0.5, `${rest(46)} X .`),
    ],
  },
  /** Ours. His cousin's on drums. So's his other cousin. */
  stavros: {
    step: 0.145,
    parts: [
      part(guitar, 0.24, comp('C4+E4+G4 | A3+C4+E4 | F3+A3+C4 | G3+B3+D4', 'x . . x . . x . x . . x . . x .')),
      part(flute, 0.34, 'E5 - - . G5 - - . A5 - G5 - E5 - - . | C5 - - . E5 - - . D5 - C5 - A4 - - . | A4 - - . C5 - - . F5 - E5 - D5 - C5 - | D5 - - - - - - - . . . . G4 . A4 B4'),
      part(bass, 0.55, 'C3 . . C3 . . G2 . C3 . . C3 . . G2 . | A2 . . A2 . . E3 . A2 . . A2 . . E3 . | F2 . . F2 . . C3 . F2 . . F2 . . C3 . | G2 . . G2 . . D3 . G2 . . G2 . B2 D3 .'),
      part(kick, 0.6, 'X . . . x . . . X . . . x . . .'),
      part(snare, 0.3, '. . . . X . . . . . . . X . . .'),
      part(tom, 0.45, 'D3 . A2 . . D3 . . A2 D3 . . . A2 . D3 | . . D3 . A2 . . D3 . . A2 . D3 D3 . A2'),
      part(cowbell, 0.22, '. . . x . . x . . . . x . x . .'),
    ],
  },
  /** The Toreador Song, in heels. Bizet, 1875. */
  missBehave: {
    step: 0.122,
    parts: [
      ...[brass, strings].map((player) =>
        part(
          player,
          player === brass ? 0.4 : 0.2,
          `C5 - - - D5 - - C5 A4 - - - A4 - - - | A4 - - G4 A4 - - Bb4 A4 - - - - - - - | Bb4 - - - G4 - - C5 A4 - - - - - - - | F4 - - - D4 - - G4 C4 - - - - - - - |
           G4 - - G4 D5 - - - - - - - C5 - - Bb4 | A4 - - G4 A4 - - Bb4 A4 - - - - - - - | Bb4 - - A4 G4 - - F4 E4 - - D4 C4 - - E4 | F4 - - - - - - - . . . . . . . .`,
        ),
      ),
      part(wah, 0.2, comp('A3+C4+F4 | A3+C4+F4 | Bb3+C4+E4 | G3+C4+E4 | Bb3+C4+E4 | A3+C4+F4 | Bb3+C4+E4 | A3+C4+F4', '. . x x . . x . . . x x . x x .')),
      part(bass, 0.6, `${over(2, 'F2 . F3 . F2 . F3 . F2 . F3 . F2 . F3 .')} ${over(3, 'C3 . C4 . C3 . C4 . C3 . C4 . C3 . C4 .')} F2 . F3 . F2 . F3 . F2 . F3 . F2 . F3 . | C3 . C4 . C3 . C4 . G2 . G3 . G2 . G3 . | F2 . F3 . F2 . F3 . F2 . C3 . F2 . . .`),
      part(kick, 0.7, 'X . . .'),
      part(openHat, 0.28, '. . X .'),
      part(clap, 0.4, '. . . . X . . .'),
      part(rim, 0.3, '. . . . . . x x X . . . . . x x'),
      part(cymbal, 0.4, `X - - - - - - - ${rest(120)}`),
    ],
  },
  /** Ours. It's been about to start since August. */
  alex: {
    step: 0.112,
    parts: [
      part(rave, 0.15, `${over(4, 'A3 E4 A4 C5 E5 C5 A4 E4')} ${over(4, 'F3 C4 F4 A4 C5 A4 F4 C4')} ${nothing(8)}`),
      part(rave, 0.24, `${nothing(8)} ${over(4, 'C4 G4 C5 E5 G5 E5 C5 G4')} ${over(2, 'G3 D4 G4 B4 D5 B4 G4 D4')} ${nothing(2)}`),
      part(kick, 0.75, `${over(12, 'X . . . X . . .')} ${nothing(4)}`),
      part(openHat, 0.22, `${over(12, '. . X . . . X .')} ${nothing(4)}`),
      part(snare, 0.34, `${nothing(8)} ${over(2, '. . . . x . . .')} x . . . x . . . | x . x . x . x . | x x x x x x x x | X X X X X X X X | ${nothing(2)}`),
      part(riser, 0.34, `${nothing(10)} A3${' -'.repeat(31)} | ${nothing(2)}`),
      // Oh.
      part(flute, 0.4, `${nothing(14)} E5 - - - D5 - - - | C5 - - - - - . .`),
    ],
  },
  /** Ours. He joins in at the key change. So will you. */
  teddy: {
    step: 0.17,
    parts: [
      part(
        keys,
        0.32,
        `C3 G3 C4 E4 C4 G3 C3 G3 C4 E4 C4 G3 | B2 G3 B3 D4 B3 G3 B2 G3 B3 D4 B3 G3 | A2 E3 A3 C4 A3 E3 F2 C3 F3 A3 F3 C3 | G2 D3 G3 B3 G3 D3 A2 E3 A3 C#4 A3 E3 |
         D3 A3 D4 F#4 D4 A3 D3 A3 D4 F#4 D4 A3 | C#3 A3 C#4 E4 C#4 A3 C#3 A3 C#4 E4 C#4 A3 | B2 F#3 B3 D4 B3 F#3 G2 D3 G3 B3 G3 D3 | A2 E3 A3 C#4 A3 E3 G2 D3 G3 B3 D4 F4`,
      ),
      part(clarinet, 0.32, `G4 - - - - E4 G4 - - C5 - - | B4 - - - - A4 G4 - - D4 - - | E4 - - A4 - - C5 - - A4 - - | D5 - - B4 - - E5 - - . . . | ${rest(48)}`),
      part(lead, 0.42, `${rest(48)} A4 - - - - F#4 A4 - - D5 - - | C#5 - - - - B4 A4 - - E4 - - | F#4 - - B4 - - D5 - - B4 - - | A4 - - - - - B4 - - D5 - F5`),
      part(hum, 0.5, `${rest(48)} A2 - - - - F#2 A2 - - D3 - - | C#3 - - - - B2 A2 - - E2 - - | F#2 - - B2 - - D3 - - B2 - - | A2 - - - - - B2 - - - - -`),
      part(strings, 0.16, `${rest(48)} D4+F#4+A4 - - - - - - - - - - - | C#4+E4+A4 - - - - - - - - - - - | D4+F#4+B4 - - - - - D4+G4+B4 - - - - - | C#4+E4+A4 - - - - - D4+F4+B4 - - - - -`),
      part(snare, 0.45, `${rest(42)} x . x X X X | ${over(4, '. . . . . . X . . . . .')}`),
      part(kick, 0.6, `${rest(48)} ${over(4, 'X . . . . . . . x X . .')}`),
      part(cymbal, 0.4, `${rest(48)} X - - - - - - - - - - - ${rest(36)}`),
    ],
  },
  /** Ours. It's a lullaby. It got all three of them off. */
  roxie: {
    step: 0.094,
    parts: [
      part(musicBox, 0.55, 'B5 - - - - - G5 - A5 - - - E5 - - - | G5 - - - - - F#5 - E5 - - - - - - - | B5 - - - - - G5 - A5 - - - D6 - - - | C6 - - - B5 - - - A5 - - - F#5 - - -'),
      part(chug, 0.5, 'E2 E2 E2 . E2 E2 E2 . G2 - . E2 E2 . A2 - | E2 E2 E2 . E2 E2 E2 . Bb2 - A2 - G2 - . . | E2 E2 E2 . E2 E2 E2 . G2 - . E2 E2 . A2 - | C3 - - - B2 - - - D3 - - - B2 - - -'),
      part(kick, 0.6, 'X x x x'),
      part(snare, 0.55, '. . . . X . . .'),
      part(hat, 0.3, 'X . x .'),
      part(cymbal, 0.4, `X - - - - - - - ${rest(24)}`),
    ],
  },
  /** Bach's first prelude, 1722. Every note's on time. She's checked. */
  tanaka: {
    step: 0.15,
    parts: [
      part(
        harpsichord,
        0.42,
        spread(`C4 E4 G4 C5 E5 | C4 D4 A4 D5 F5 | B3 D4 G4 D5 F5 | C4 E4 G4 C5 E5 | C4 E4 A4 E5 A5 | C4 D4 F#4 A4 D5 | B3 D4 G4 D5 G5 | B3 C4 E4 G4 C5 |
                A3 C4 E4 G4 C5 | D3 A3 D4 F#4 C5 | G3 B3 D4 G4 B4 | F3 A3 D4 A4 D5 | E3 G3 C4 G4 C5 | D3 F3 A3 C4 F4 | G2 D3 G3 B3 F4 | C3 E3 G3 C4 E4`),
      ),
      part(clockwork, 0.34, 'C7 . . . G6 . . .'),
    ],
  },
  /** Pachelbel's Canon, 1690 or so: one tune, going three ways round. */
  priya: {
    step: 0.19,
    parts: [
      part(strings, 0.3, [CANON[0], CANON[1], CANON[2], CANON[3], CANON[2], CANON[3]].join(' | ')),
      part(flute, 0.28, [rest(16), CANON[0], CANON[1], CANON[2], CANON[3], CANON[2]].join(' | ')),
      part(clarinet, 0.24, [rest(32), CANON[0], CANON[1], CANON[2], CANON[3]].join(' | ')),
      part(pizzicato, 0.7, 'D3 - A2 - B2 - F#2 - G2 - D3 - G2 - A2 -'),
      part(shaker, 0.18, 'x . X .'),
      part(kick, 0.3, 'X . . .'),
    ],
  },
  /** Ours. There's a corner in it. */
  kenji: {
    step: 0.094,
    pace: (step) => (step % 128 < 112 ? 1 : step % 128 < 120 ? 0.62 : 0.62 + ((step % 128) - 120) * 0.06),
    bend: (step) => (step % 128 < 112 ? 0 : -1.3 * Math.sin((((step % 128) - 112) / 16) * Math.PI)),
    parts: [
      part(
        rave,
        0.32,
        `A5 . . A5 . . G5 . A5 . C6 . A5 . G5 . | G5 . . G5 . . F5 . G5 . B5 . G5 . F5 . | E5 . . E5 . . D5 . E5 . G5 . A5 . . . | C6 . B5 . A5 . G5 . A5 - - - . . . . |
         A5 . . A5 . . G5 . A5 . C6 . A5 . G5 . | G5 . . G5 . . A5 . B5 . D6 . B5 . G5 . | G#5 . B5 . E6 . D6 . C6 . B5 . G#5 . E5 . | A5 - - - - - - - . . . . . . . .`,
      ),
      part(bass, 0.6, [['F2', 'F3'], ['G2', 'G3'], ['A2', 'A3'], ['A2', 'A3'], ['F2', 'F3'], ['G2', 'G3'], ['E2', 'E3'], ['A2', 'A3']].map(([low, high]) => `${low} . ${high} . `.repeat(4)).join(' | ')),
      part(chip, 0.12, comp('A3+C4+F4 | B3+D4+G4 | A3+C4+E4 | A3+C4+E4 | A3+C4+F4 | B3+D4+G4 | G#3+B3+E4 | A3+C4+E4', '. . x . . . x . . . x . . . x .')),
      part(kick, 0.75, `${over(7, 'X . . . X . . . X . . . X . . .')} ${rest(16)}`),
      part(clap, 0.4, `${over(7, '. . . . X . . . . . . . X . . .')} ${rest(16)}`),
      part(openHat, 0.26, `${over(7, '. . X . . . X . . . X . . . X .')} ${rest(16)}`),
      part(squeal, 0.22, `${rest(112)} D6 - - - - - - - - - - - . . . .`),
    ],
  },
  /** Satie's first Gymnopédie, 1888. The ticking's the indicator. He's thinking about it. */
  singh: {
    step: 0.62,
    parts: [
      part(piano, 0.55, '. . . | . . . | . F#5 A5 | G5 F#5 C#5 | B4 C#5 D5 | A4 - - | F#4 - - | - - - | . F#5 A5 | G5 F#5 C#5 | B4 C#5 D5 | A4 - - | C#5 - - | F#5 - - | E4 - - | - - .'),
      part(piano, 0.4, `${over(6, 'G2 - - | D3 - -')} F#2 - - | B2 - - | E3 - - | A2 - -`),
      part(piano, 0.2, `${over(6, '. B3+D4+F#4 - | . A3+C#4+F#4 -')} . A3+C#4+F#4 - | . B3+D4+F#4 - | . G3+B3+E4 - | . G3+C#4+E4 -`),
      part(clockwork, 0.26, 'E6 B5'),
    ],
  },
  /** Ours. It's the last level. It's been the last level since Tuesday. */
  jiyoon: {
    step: 0.084,
    parts: [
      part(chip, 0.55, 'A4 A4 C5 A4 E5 . D5 C5 A4 A4 C5 D5 E5 . G5 . | F4 F4 A4 F4 C5 . B4 A4 F4 F4 A4 C5 F5 . E5 . | D5 . D5 F5 E5 . D5 C5 B4 . B4 D5 G#4 . B4 . | A4 . E5 . A5 . . . A5 G5 E5 D5 C5 B4 G#4 E4'),
      part(chip, 0.4, `${over(1, 'A2 . A3 . A2 . A3 . A2 . A3 . A2 . A3 .')} F2 . F3 . F2 . F3 . F2 . F3 . F2 . F3 . | D3 . D4 . D3 . D4 . E3 . E4 . E3 . E4 . | A2 . A3 . A2 . A3 . A2 . . . E3 . . .`),
      part(kick, 0.6, 'X . . . . . X . X . . . . . . .'),
      part(snare, 0.4, '. . . . X . . . . . . . X . . x'),
      part(hat, 0.26, 'x x X x'),
    ],
  },
  /** Everything, for three seconds each. */
  influencer: {
    step: 0.12,
    parts: [
      part(keys, 0.34, `C4+E4+G4 . . C4+E4+G4 . . A3+C4+E4 . . A3+C4+E4 . . F3+A3+C4 . . F3+A3+C4 . . G3+B3+D4 . . G3+B3+D4 . . | ${rest(72)}`),
      part(piano, 0.5, `${rest(24)} A4 - C5 - E5 - - - D5 - C5 - B4 - - - C5 - A4 - - - . . | ${rest(48)}`),
      part(brass, 0.36, `${rest(48)} C4+G4 - - - - - Eb4+Bb4 - - - - - F4+C5 - - - - - G4+D5 - - - . . | ${rest(24)}`),
      part(timpani, 0.6, `${rest(48)} C3 . . C3 . . Eb3 . . Eb3 . . F3 . . F3 . . G3 . G3 G3 . . | ${rest(24)}`),
      part(pizzicato, 0.7, `${rest(72)} C5 . E5 . G5 . E5 . C5 . A4 . F4 . A4 . C5 . B4 . G4 . . .`),
      part(clap, 0.45, `${over(3, '. . . X . . ')} . . . X . . | ${rest(72)}`),
      part(kick, 0.6, `X . . . . . X . . . . . X . . . . . X . . . . . | ${rest(72)}`),
      part(swipe, 0.8, `${rest(22)} X .`),
    ],
  },
  /** Pigeons, recorded in secret. She says it's code. It's “Twinkle, Twinkle”. */
  cassandra: {
    step: 0.42,
    parts: [
      part(pigeon, 0.7, '. E4 . . A4 . . . | . . G4 . . E4 . . | C4 C4 G4 G4 A4 A4 G4 - | F4 F4 E4 E4 D4 D4 C4 - | G4 G4 F4 F4 E4 E4 D4 - | G4 G4 F4 F4 E4 E4 D4 .'),
      part(static_, 0.14, `. . . . . . E4 - | ${rest(28)} . E4 - . | ${rest(8)}`),
      part(beep, 0.06, '. . . . . . . . | . . . . A6 . A6 A6'),
    ],
  },
  /** Chopin's Funeral March, 1839, as a cha-cha. He likes people to leave happy. */
  mortimer: {
    step: 0.125,
    parts: [
      part(
        keys,
        0.4,
        `C5 - - - C5 - - C5 C5 - - - - - - - | E5 - - D5 D5 - - C5 C5 - - B4 C5 - - - | E5 - - - E5 - - E5 E5 - - - - - - - | G5 - - F5 F5 - - E5 E5 - - D5 E5 - - - |
         ${rest(16)} | ${rest(16)} | C5 - - - C5 - - C5 C5 - - - - - - - | E5 - - D5 D5 - - B4 C5 - - - . . . .`,
      ),
      part(flute, 0.36, `${nothing(4, 16)} G5 - - - A5 - - G5 E5 - - - C5 - - - | D5 - - E5 F5 - - D5 B4 - - - G4 - - - | ${nothing(2, 16)}`),
      part(guitar, 0.18, comp('E4+G4 | F4+G4 | E4+A4 | F4+B4 | E4+G4 | F4+B4 | E4+G4 | F4+G4', '. . x . . . x . . . x . . . x .')),
      part(bass, 0.6, `C3 . . G2 . . C3 . . . G2 . C3 . . . | G2 . . D3 . . G2 . . . D3 . G2 . . . | A2 . . E3 . . A2 . . . E3 . A2 . . . | G2 . . D3 . . G2 . . . D3 . G2 . . . | C3 . . G2 . . C3 . . . G2 . C3 . . . | G2 . . D3 . . G2 . . . D3 . G2 . . . | C3 . . G2 . . C3 . . . G2 . C3 . . . | G2 . . D3 . . G2 . C3 . . . . . . .`),
      part(rim, 0.36, 'X . . X . . X . . . X . X . . .'),
      part(shaker, 0.22, 'X x x x'),
      // Cha, cha, cha.
      part(cowbell, 0.3, '. . . . . . . . . . . . . . . . | . . . . . . . . . . . . x . x . | X . . . . . . . . . . . . . . . | . . . . . . . . . . . . x . x .'),
    ],
  },
  /** Ours. There's some turbulence around the second verse. */
  altitude: {
    step: 0.21,
    bend: (step) => {
      const at = step % 64;
      if (at >= 20 && at < 26) return -1.4 * Math.sin(((at - 20) / 6) * Math.PI);
      return at >= 44 && at < 54 ? -2.4 * Math.abs(Math.sin(((at - 44) / 5) * Math.PI)) : 0;
    },
    parts: [
      part(flute, 0.36, 'C5 - - A4 C5 - E5 - | D5 - - - - - . . | Bb4 - - G4 Bb4 - D5 - | C5 - - - - - . . | A5 - - G5 F5 - E5 - | D5 - C5 - A4 - - - | Bb4 - D5 - F5 - E5 - | C5 - - - - - . .'),
      part(keys, 0.2, comp('A3+C4+E4 | A3+C4+F4 | Bb3+D4+F4 | Bb3+C4+E4 | A3+C4+E4 | A3+C4+F4 | Bb3+D4+F4 | Bb3+C4+E4', 'x - . x - . x -')),
      part(bass, 0.5, 'F2 . . C3 . . F2 . | D3 . . A2 . . D3 . | G2 . . D3 . . G2 . | C3 . . G2 . . C3 .'),
      part(shaker, 0.16, 'X x x X x x X x'),
      part(cabin, 0.16, `E3${' -'.repeat(31)}`),
      part(beep, 0.12, `${rest(44)} A4 - - E5 - - . . ${rest(12)}`),
    ],
  },
  /** Frère Jacques, who's asleep as well. */
  snooze: {
    step: 0.17,
    pace: (step) => (step % 64 < 24 ? 1 - (step % 64) / 90 : step % 64 < 48 ? 0.73 - ((step % 64) - 24) / 52 : 0.55),
    bend: (step) => (step % 64 < 24 || step % 64 >= 48 ? 0 : -((step % 64) - 24) / 26),
    parts: [
      part(musicBox, 0.55, `C5 - D5 - E5 - C5 - | C5 - D5 - E5 - C5 - | E5 - F5 - G5 - - - | E5 - F5 - G5 - - - | G5 A5 G5 F5 E5 - C5 - | G5 A5 G5 F5 E5 - C5 - | ${nothing(2)}`),
      part(pizzicato, 0.35, `${over(4, 'C3 . . . G2 . . .')} C3 . . . G2 . . . | C3 . . . . . . . | ${nothing(2)}`),
      part(asleep, 0.55, `${nothing(6)} A3 - - - - . . . | A3 - - - - . . .`),
    ],
  },
  /** Scales. There's a mistake in the second one, and she's written it down. */
  examiner: {
    step: 0.2,
    parts: [
      part(piano, 0.5, 'C4 D4 E4 F4 G4 A4 B4 C5 | B4 A4 G4 F4 E4 D4 C4 . | C4 D4 E4 F4 G4 A4 Bb4 C5 | . . . . . . . . | G4 A4 B4 C5 D5 E5 F#5 G5 | F#5 E5 D5 C5 B4 A4 G4 . | G4 A4 B4 C5 D5 E5 F5 G5 | . . . . . . . .'),
      part(clockwork, 0.32, 'A6 . E6 . E6 . E6 .'),
      part(mark, 1.3, '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . X . . X . .'),
    ],
  },
  /** A nocturne in the rain. Chopin, 1832. The rain's his own. */
  pablo: {
    step: 0.25,
    parts: [
      part(piano, 0.55, 'G5 - - - F5 G5 F5 - - Eb5 - Bb4 | G5 - C5 C6 - G5 Bb5 - - Ab5 - G5 | F5 - - G5 - D5 Eb5 - - C5 - - | Bb4 D6 C6 Bb5 Ab5 G5 Ab5 C5 D5 Eb5 - Bb4'),
      part(
        piano,
        0.24,
        [
          rocking(['Eb3', 'G3+Bb3+Eb4'], ['Eb3', 'G3+Bb3+Eb4'], ['Bb2', 'Ab3+D4+F4'], ['Eb3', 'G3+Bb3+Eb4']),
          rocking(['C3', 'G3+Bb3+E4'], ['C3', 'G3+Bb3+E4'], ['E3', 'G3+Bb3+C4'], ['F3', 'Ab3+C4+F4']),
          rocking(['Bb2', 'F3+Ab3+D4'], ['Bb2', 'F3+Ab3+D4'], ['C3', 'Eb3+G3+C4'], ['Ab2', 'Eb3+Ab3+C4']),
          rocking(['Bb2', 'F3+Ab3+D4'], ['Bb2', 'F3+Ab3+D4'], ['Bb2', 'F3+Ab3+D4'], ['Eb3', 'G3+Bb3+Eb4']),
        ].join(' | '),
      ),
      part(rain, 0.07, `E4${' -'.repeat(11)}`),
    ],
  },

  /* Champions and warriors */

  /** The galop from Orpheus in the Underworld. Offenbach, 1858, and getting quicker. */
  zip: {
    step: 0.105,
    pace: (step) => 1 + (step % 256) / 300,
    parts: [
      part(flute, 0.5, 'D5 - - - E5 G5 F#5 E5 | A5 - A5 - A5 B5 F#5 G5 | E5 - E5 - E5 G5 F#5 E5 | D5 D6 C#6 B5 A5 G5 F#5 E5 | D5 - - - E5 G5 F#5 E5 | A5 - A5 - A5 B5 F#5 G5 | E5 - E5 - E5 G5 F#5 E5 | D5 - A5 - D5 - . .'),
      part(tuba, 0.5, 'D3 . . . A2 . . . | D3 . . . A2 . . . | A2 . . . E3 . . . | D3 . . . A2 . . . | D3 . . . A2 . . . | D3 . . . A2 . . . | A2 . . . E3 . . . | D3 . A2 . D3 . . .'),
      part(squeezebox, 0.14, comp('A3+D4+F#4 | A3+D4+F#4 | G3+C#4+E4 | A3+D4+F#4 | A3+D4+F#4 | A3+D4+F#4 | G3+C#4+E4 | A3+D4+F#4', '. . x . . . x .')),
      part(snare, 0.28, 'x . X . x x X .'),
    ],
  },
  /** The Ride of the Valkyries. Wagner, 1856. She's told them the bus lane's quicker. */
  xandria: {
    step: 0.105,
    parts: [
      part(
        brass,
        0.5,
        `B3 - - F#3 B3 - D4 - - - - - B3 - - - - - | D4 - - B3 D4 - F#4 - - - - - D4 - - - - - | F#4 - - D4 F#4 - A4 - - - - - A3 - - - - - | D4 - - A3 D4 - F#4 - - - - - - - - - - - |
         D4 - - A3 D4 - F#4 - - - - - D4 - - - - - | F#4 - - D4 F#4 - A4 - - - - - F#4 - - - - - | A4 - - F#4 A4 - C#5 - - - - - C#4 - - - - - | F#4 - - C#4 F#4 - A#4 - - - - - - - - - - -`,
      ),
      part(strings, 0.13, [['B4 D5 F#5 B5 F#5 D5', 2], ['A4 D5 F#5 A5 F#5 D5', 4], ['A4 C#5 F#5 A5 F#5 C#5', 1], ['A#4 C#5 F#5 A#5 F#5 C#5', 1]].map(([run, bars]) => `${run} `.repeat(3 * (bars as number))).join('')),
      part(tuba, 0.4, `B2 - - - - - ${rest(6)} B2 - - - - - | B2 - - - - - ${rest(12)} | ${over(4, `D3 - - - - - ${rest(6)} A2 - - - - -`)} F#2 - - - - - ${rest(6)} F#2 - - - - - | F#2${' -'.repeat(11)} ${rest(6)}`),
      part(timpani, 0.5, `${over(7, 'B2 . . . . . D3 . . D3 . . B2 . . . . .')} F#2 . . F#2 . . F#2 . F#2 F#2 . F#2 F#2 F#2 F#2 F#2 F#2 F#2`),
    ],
  },
  /** Ours. He's brought the chorus. It's “left, right”, in Latin. */
  maximus: {
    step: 0.15,
    parts: [
      part(brass, 0.42, 'G4 - . G4 C5 - - - | G4 - E4 - C4 - - - | F4 - . F4 A4 - G4 - | D4 - - - - - . . | G4 - . G4 C5 - D5 - | E5 - - - C5 - - - | D5 - . D5 B4 - G4 - | C5 - - - - - . .'),
      part(tuba, 0.5, 'C3 . G2 . C3 . G2 . | C3 . G2 . C3 . G2 . | F2 . C3 . F2 . C3 . | G2 . D3 . G2 . D3 . | C3 . G2 . C3 . G2 . | A2 . E3 . A2 . E3 . | G2 . D3 . G2 . B2 . | C3 . G2 . C3 . . .'),
      part(snare, 0.3, 'X . x x X . x .'),
      part(march, 0.6, 'X . . . X . . .'),
      part(recite({ ...CAST_VOICES.maximus, range: 0.4, hz: 104 }, ['sin', 'dex']), 0.9, 'C3 . . . C#3 . . .'),
    ],
  },
  /** My Grandfather's Clock, 1876. Then it goes back and checks. */
  chronos: {
    step: 0.19,
    pace: (step) => (step % 80 < 40 ? 1 : 1.35),
    parts: [
      part(clarinet, 0.4, `${CLOCK} | ${backwards(CLOCK)}`),
      part(musicBox, 0.3, `${rest(40)} | ${backwards(CLOCK)}`),
      part(pizzicato, 0.5, `${CLOCK_BASS} | ${backwards(CLOCK_BASS)}`),
      part(clockwork, 0.5, 'D7 . A6 .'),
    ],
  },
  /** Ours. It's about him. There are nine verses. */
  rex: {
    step: 0.118,
    parts: [
      part(brass, 0.36, 'G4+B4+D5 . . G4+B4+D5 . . A4+C5+E5 . B4+D5+G5 - - - . . . . | . . . . D5 . E5 . G5 - E5 - D5 - B4 - | C4+E4+G4 . . C4+E4+G4 . . D4+F#4+A4 . E4+G4+C5 - - - . . . . | . . . . A4 . B4 . D5 - - - F#5 - D5 -'),
      part(wah, 0.28, comp('G3+B3+D4 | G3+B3+D4 | C4+E4+G4 | A3+C4+F#4', 'x . x x . x x . x . x x . x x .')),
      part(bass, 0.6, 'G2 . . G2 . . A2 . B2 . D3 . E3 . D3 . | G2 . . G2 . . A2 . B2 . D3 . E3 . D3 . | C3 . . C3 . . D3 . E3 . G3 . E3 . C3 . | D3 . . D3 . . C3 . A2 . F#2 . D3 . F#3 .'),
      part(kick, 0.6, 'X . . . . . X . X . . . . . . .'),
      part(snare, 0.45, '. . . . X . . . . . . . X . . x'),
      part(hat, 0.3, 'X x x x'),
      part(fans, 0.4, `${rest(56)} X - - - - - - -`),
    ],
  },
  /** The Flight of the Bumblebee. Rimsky-Korsakov, 1900. That was it. */
  blur: {
    step: 0.07,
    parts: [
      part(
        strings,
        0.42,
        `E6 D#6 D6 C#6 D6 C#6 C6 B5 | C6 B5 Bb5 A5 G#5 G5 F#5 F5 | E5 D#5 D5 C#5 D5 C#5 C5 B4 | C5 B4 Bb4 A4 G#4 G4 F#4 F4 | E4 D#4 D4 C#4 D4 C#4 C4 B3 | E4 D#4 D4 C#4 D4 C#4 C4 B3 |
         E4 D#4 D4 C#4 C4 C#4 D4 D#4 | E4 D#4 D4 C#4 C4 C#4 D4 D#4 | E4 F4 E4 D#4 E4 F4 E4 D#4 | E4 F4 F#4 G4 G#4 A4 Bb4 B4 | C5 C#5 D5 D#5 E5 F5 F#5 G5 | G#5 A5 Bb5 B5 C6 C#6 D6 D#6`,
      ),
      part(pizzicato, 0.6, `${over(4, 'A2 . . . C4+E4 . . .')} ${over(6, 'A2 . . . G#3+D4 . . .')} E3 . . . G#3+D4 . . . | E3 . . . G#3+D4 . . .`),
      part(hat, 0.26, 'x . . . X . . .'),
    ],
  },
  /** Pop Goes the Weasel, 1853. It goes straight through the pop. */
  momentum: {
    step: 0.15,
    pace: (step) => 1 + (step % 192) / 420,
    parts: [
      part(musicBox, 0.5, `C5 - C5 D5 - D5 | E5 G5 E5 C5 - . | C5 - C5 D5 - D5 | E5 - - C5 - . | C5 - C5 D5 - D5 | E5 G5 E5 C5 - . | ${rest(6)} | E5 - - C5 - .`),
      part(tuba, 0.5, 'C3 . . G2 . . | C3 . . G2 . . | C3 . . G2 . . | C3 . . G2 . . | C3 . . G2 . . | C3 . . C3 . . | . . . G2 . . | C3 . . C3 . .'),
      part(kazoo, 0.2, `${over(6, '. . E4 . . F4')} ${rest(6)} | . . E4 . . E4`),
      part(smash, 0.9, `${rest(36)} X . . . . . | ${rest(6)}`),
      part(kick, 0.4, 'X . . x . .'),
    ],
  },
  /** Ours. It's mostly the wiring. */
  voltage: {
    step: 0.11,
    pace: (step) => (step % 64 >= 50 && step % 64 < 58 ? 0.55 : 1),
    bend: (step) => (step % 64 >= 50 && step % 64 < 58 ? -((step % 64) - 49) * 0.7 : 0),
    parts: [
      part(mains, 0.5, 'G2 - - G2 - - Bb2 - G2 - - G2 - F2 - - | G2 - - G2 - - Bb2 - C3 - - Bb2 - F2 - - | Eb3 - - Eb3 - - D3 - C3 - - C3 - D3 - - | G2 - - G2 - - Bb2 - G2 - - - - - . .'),
      part(chip, 0.4, 'G4 . . Bb4 . . D5 . C5 . . Bb4 . G4 . . | G4 . . Bb4 . . D5 . F5 . . D5 . C5 . . | Eb5 . . D5 . . C5 . Bb4 . . C5 . D5 . . | G5 . . . . . . . D5 . Bb4 . G4 . . .'),
      part(spark, 0.55, '. . . . X . . . . . . . X . . x'),
      part(kick, 0.75, 'X . . . . . X . X . . . . . . .'),
      part(hat, 0.3, 'x x X x'),
    ],
  },
  /** Ours. You'll want to lean in. */
  flashstep: {
    step: 0.2,
    parts: [
      part(pizzicato, 0.8, 'E3 . . . . . . . | . . G3 . . . . . | A3 . . . Bb3 . . . | A3 . . . . . . . | E3 . . . . . . . | . . G3 . . . D3 . | E3 . . . . . . . | . . . . . . . .'),
      part(harp, 0.3, '. . . . . . . . | . . . . . . B5 . | . . . . . . . . | . . . . E5 . . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . B5 . E6 . . .'),
      part(rim, 0.3, 'x . . . . . . . | . . . . x . . .'),
      part(shaker, 0.16, '. . . . x . . .'),
      // What was that?
      part(cowbell, 0.16, `${rest(58)} . x . . . .`),
    ],
  },

  /* The rest */

  /** Dies Irae, from about 1250. He remembers when it came out. */
  grit: {
    step: 0.3,
    parts: [
      part(monks, 0.55, twice('F3 - E3 - F3 - D3 - | E3 - C3 - D3 - D3 - | F3 - F3 G3 F3 E3 D3 C3 | E3 - F3 E3 D3 - D3 -')),
      part(chug, 0.36, `${nothing(4)} D2 . D2 D2 D2 . D2 . | C3 . C3 C3 D2 . D2 . | F2 . F2 F2 G2 . C3 . | A2 . A2 A2 D2 - - -`),
      part(timpani, 0.6, `${nothing(3)} . . . . D3 . D3 D3 | ${over(4, 'D3 . . . D3 . . .')}`),
      part(snare, 0.4, `${nothing(4)} ${over(4, '. . X . . . X .')}`),
      part(rain, 0.06, `E4${' -'.repeat(15)}`),
      part(thunder, 0.7, `${rest(28)} X - - - ${rest(32)}`),
    ],
  },
  /** Ours. It's about friendship, and also lunch. */
  burst: {
    step: 0.115,
    parts: [
      part(lead, 0.5, 'E5 - - B4 - - E5 - F#5 - - G#5 - - - - | G#5 - - F#5 - - E5 - C#5 - - - B4 - C#5 - | E5 - - C#5 - - E5 - A5 - - G#5 - - F#5 - | F#5 - - - - - - - . . . . . . . .'),
      part(chug, 0.34, [['E2', 1], ['C#3', 1], ['A2', 1], ['B2', 0.5]].map(([root, bars]) => `${root} . ${root} ${root} . ${root} ${root} . `.repeat(2 * (bars as number))).join('') + rest(8)),
      part(brass, 0.24, `E4+G#4+B4 . . . . . . . E4+G#4+B4 . . . . . . . | E4+G#4+C#5 . . . . . . . E4+G#4+C#5 . . . . . . . | C#4+E4+A4 . . . . . . . C#4+E4+A4 . . . . . . . | D#4+F#4+B4 - - - - - - - . . . . . . . .`),
      part(kick, 0.7, 'X . x . . . X . X . x . . . X .'),
      part(snare, 0.5, '. . . . X . . . . . . . X . . .'),
      part(openHat, 0.24, 'x . x .'),
      part(lunch, 0.7, `${rest(57)} X . . . . . .`),
    ],
  },
  /** Ours. It was in a major key when she bought it. */
  madoria: {
    step: 0.2,
    pace: (step) => (step % 96 < 48 ? 1 : 1 - ((step % 96) - 48) / 130),
    bend: (step) => (step % 96 < 48 ? 0 : -((step % 96) - 48) / 62 + Math.sin(step / 2.3) * 0.12),
    parts: [
      part(
        musicBox,
        0.55,
        `E5 - G5 - C6 - | B5 - - - G5 - | A5 - C6 - F5 - | E5 - - - - - | D5 - F5 - A5 - | G5 - - - E5 - | F5 - D5 - B4 - | C5 - - - - - |
         Eb5 - G5 - C6 - | Bb5 - - - G5 - | Ab5 - C6 - F5 - | Eb5 - - - - - | D5 - F5 - Ab5 - | G5 - - - Eb5 - | F5 - D5 - B4 - | C5 - - - C#5 -`,
      ),
      part(
        harp,
        0.24,
        `C4 . E4 . G4 . | E4 . G4 . B4 . | F4 . A4 . C5 . | C4 . E4 . G4 . | D4 . F4 . A4 . | C4 . E4 . G4 . | G3 . B3 . F4 . | C4 . E4 . G4 . |
         C4 . Eb4 . G4 . | Eb4 . G4 . Bb4 . | F4 . Ab4 . C5 . | C4 . Eb4 . G4 . | D4 . F4 . Ab4 . | C4 . Eb4 . G4 . | G3 . B3 . F4 . | C4 . Eb4 . F#4 .`,
      ),
      // Nobody's singing. It's only the wind. It's only the wind.
      part(monks, 0.16, `${rest(48)} C3${' -'.repeat(11)} | F3${' -'.repeat(5)} | C3${' -'.repeat(5)} | Ab3${' -'.repeat(5)} | G3${' -'.repeat(5)} | B2${' -'.repeat(5)} | C3+F#3 - - - - -`),
    ],
  },
  /** The Sugar Plum Fairy. Tchaikovsky, 1892. The purring isn't. */
  hexa: {
    step: 0.15,
    parts: [
      part(musicBox, 0.55, `. . . . . . G6 E6 | G6 . F#6 . D#6 . E6 . | D6 D6 D6 . C#6 C#6 C#6 . | C6 C6 C6 . B5 E6 C6 E6 | B5 . . . . . . . | . . . . . . G6 E6 | G6 . F#6 . D#6 . E6 . | B5 . E6 . E5 . . .`),
      part(pizzicato, 0.5, `${over(2, 'E3 . G3+B3 . E3 . G3+B3 .')} G2 . B3+D4 . F#2 . A#3+C#4 . | A2 . C4+E4 . B2 . A3+D#4 . | ${over(2, 'E3 . G3+B3 . E3 . G3+B3 .')} C3 . G3+C4 . A2 . C4+E4 . | B2 . A3+D#4 . E3 . . .`),
      part(clarinet, 0.32, `${nothing(4)} . . E4 D#4 D4 C#4 C4 B3 | G3 - - - . . . . | ${nothing(2)}`),
      part(purr, 0.5, `${nothing(4)} A3${' -'.repeat(9)} . . . . . . | A3${' -'.repeat(9)} . . . . . .`),
    ],
  },
  /** Ours. It's the safety briefing. There's a key change when it gets to the exits. */
  gearshift: {
    step: 0.17,
    parts: [
      part(chip, 0.42, 'C5 . E5 . G5 . E5 . | F5 . A5 . C6 - A5 . | G5 . E5 . C5 . E5 . | D5 - - - G5 - . . | D5 . F#5 . A5 . F#5 . | G5 . B5 . D6 - B5 . | A5 . F#5 . E5 . C#5 . | D5 - - - G5 - . .'),
      part(brass, 0.2, 'C4+E4+G4 - - - . . . . | F4+A4+C5 - - - . . . . | C4+E4+G4 - - - . . . . | G3+B3+D4 - - - B3+D4+G4 - . . | D4+F#4+A4 - - - . . . . | G4+B4+D5 - - - . . . . | A3+C#4+E4 - - - . . . . | D4+F#4+A4 - - - B3+D4+G4 - . .'),
      part(tuba, 0.5, 'C3 . G2 . C3 . G2 . | F2 . C3 . F2 . C3 . | C3 . G2 . C3 . G2 . | G2 . D3 . G2 . B2 . | D3 . A2 . D3 . A2 . | G2 . D3 . G2 . D3 . | A2 . E3 . A2 . E3 . | D3 . A2 . G2 . B2 .'),
      part(snare, 0.28, 'X . x x X . x x'),
      part(recite({ ...CAST_VOICES.gearshift, speed: 1.35 }, ['belts on', 'two doors', 'mind the gap', 'thank you']), 0.85, `. . . . C3 . . . | ${nothing(1)} . . . . C#3 . . . | ${nothing(1)} . . . . D3 . . . | ${nothing(1)} . . . . D#3 . . . | ${nothing(1)}`),
    ],
  },
  /** Ours. It's for full orchestra, up to where the money ran out. */
  overdrive: {
    step: 0.15,
    parts: [
      part(brass, 0.5, `C4 - - C4 G4 - - - | Ab4 - G4 - Eb4 - - - | F4 - - F4 C5 - - - | Bb4 - Ab4 - G4 - - - | ${nothing(4)}`),
      part(strings, 0.18, `G4+C5+Eb5 - - - - - - - | Ab4+C5+Eb5 - - - - - - - | Ab4+C5+F5 - - - - - - - | G4+B4+D5 - - - - - - - | ${nothing(4)}`),
      part(monks, 0.2, `C3+G3 - - - - - - - | Ab3 - - - - - - - | F3+C4 - - - - - - - | G3 - - - - - - . | ${nothing(4)}`),
      part(timpani, 0.7, `C3 . C3 C3 C3 . . . | Ab2 . Ab2 Ab2 Ab2 . . . | F2 . F2 F2 F2 . . . | G2 G2 G2 G2 G2 G2 G2 G2 | ${nothing(4)}`),
      part(cymbal, 0.45, `X - - - - - - - ${rest(56)}`),
      part(kazoo, 0.5, `${nothing(4)} C5 - - C5 G5 - - - | Ab5 - G5 - Eb5 - - - | F5 - - F5 C5 - - - | D5 - B4 - C5 - - .`),
      part(triangle, 0.3, `${nothing(4)} C7 . . . . . . . | C7 . . . . . . . | C7 . . . . . . . | . . . . C7 . . .`),
    ],
  },
  /** Ours. There's one word in it. It's “bun”. */
  pompom: {
    step: 0.15,
    parts: [
      part(musicBox, 0.45, `C5 . E5 . G5 . E5 . | F5 . A5 . G5 - . . | ${nothing(2)} D5 . F5 . A5 . F5 . | G5 . B5 . C6 - . . | ${nothing(2)}`),
      part(recite({ ...CAST_VOICES.pompom, range: 1, speed: 1.1 }, ['bun']), 1, `${nothing(2)} C3 . C3 . C3 . . . | ${nothing(1)}`),
      part(pizzicato, 0.6, 'C3 . G3+C4+E4 . G2 . G3+C4+E4 . | F2 . A3+C4+F4 . C3 . G3+C4+E4 . | C3 . G3+C4+E4 . G2 . G3+C4+E4 . | G2 . . . . . . . | D3 . A3+D4+F4 . A2 . A3+D4+F4 . | G2 . G3+B3+D4 . C3 . G3+C4+E4 . | C3 . G3+C4+E4 . G2 . G3+C4+E4 . | C3 . . . . . . .'),
      part(cowbell, 0.14, '. . x . . . x .'),
      part(kick, 0.4, 'X . . . X . . .'),
      part(small, 0.7, `${nothing(3)} . X . . . . . .`),
    ],
  },
  /** Ours. It's what they play you on hold at Unusual Affairs, and somebody reading out the tides. */
  evelyn: {
    step: 0.19,
    bend: (step) => Math.sin(step / 9) * 0.14,
    parts: [
      part(musicBox, 0.42, `C5 . D5 E5 . D5 C5 . | A4 - - - . . . . | C5 . D5 E5 . D5 B4 . | G4 - - - . . . . | A4 . B4 C5 . B4 A4 . | F4 - - - . . . . | G4 . A4 B4 . A4 F4 . | E4 - - - . . . .`),
      part(keys, 0.2, comp('C4+E4+G4 | A3+C4+E4 | C4+E4+G4 | G3+B3+D4 | A3+C4+F4 | F3+A3+C4 | G3+B3+F4 | C4+E4+G4', '. . x . . x . .')),
      part(bass, 0.5, 'C3 . . G2 C3 . . . | A2 . . E3 A2 . . . | C3 . . G2 C3 . . . | G2 . . D3 G2 . . . | F2 . . C3 F2 . . . | F2 . . C3 F2 . . . | G2 . . D3 G2 . . . | C3 . . G2 C3 . . .'),
      part(shaker, 0.22, 'x . x . x . x .'),
      part(recite({ ...CAST_VOICES.evelyn, range: 1.6 }, ['high water', 'six fifteen', 'low water', 'please hold']), 0.75, `${nothing(1)} C3 . . . . . . . | ${nothing(1)} C#3 . . . . . . . | ${nothing(1)} D3 . . . . . . . | ${nothing(1)} D#3 . . . . . . .`),
    ],
  },
  /** Ours, and all of it's him. Somebody told him to put the radio on. */
  shoggoth: {
    step: 0.2,
    swing: 0.18,
    parts: [
      part(hum, 0.95, `G3 - . G3 A3 - G3 . | E3 - - - . . . . | G3 - . G3 A3 - C4 . | D4 - - - . . . . | E4 - . D4 C4 - A3 . | G3 - . E3 G3 - - . | A3 - . G3 E3 - D3 . | C3 - - - . . . .`),
      part(gloop, 0.8, 'C2 . . . G2 . . . | C2 . . . G2 . G2 . | C2 . . . E2 . . . | G2 . . . D2 . D2 . | A2 . . . F2 . . . | C2 . . . E2 . . . | F2 . . . G2 . . . | C2 . G2 . C2 . . .'),
      part(gloop, 0.4, `${nothing(1)} . . . . C4 . E4 . | ${nothing(1)} . . . . G4 . B4 . | ${nothing(1)} . . . . C5 . . . | ${nothing(1)} . . . . E4 . C4 .`),
      part(boot, 0.4, 'X . . . . . X .'),
    ],
  },
  ...LODGE_RADIOS,
  ...ONAIR_RADIOS,
  ...SCIFI_RADIOS,
  ...MOVIE_RADIOS,
} satisfies Partial<Record<DriverId, Tune>>;
