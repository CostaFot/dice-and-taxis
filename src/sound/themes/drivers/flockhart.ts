import type { Theme } from '../theme.ts';
import { again, comp, rest } from '../write.ts';

/** Off they go, all together. */
const SETS_OFF = 'Bb3*3 C4 D4*2 F4*2 | G4*3 F4 D4*4 | Eb4*3 F4 G4*2 Bb4*2 | C5*7 .';
/** And this is the one she was waiting for. */
const ONE = `${rest(24)} | . . . . . . . F5'`;
const FLIES = 'D5*3 C5 Bb4*2 F4*2 | G4*3 A4 Bb4*4 | Eb5*3 D5 C5*2 A4*2 | Bb4*7 .';
/** A long way up, with everybody still there. */
const VIEW = 'G4*4 Bb4*4 | D5*6 C5*2 | Bb4*4 G4*4 | F4*8 | G4*4 Bb4*4 | Eb5*6 D5*2 | C5*4 D5*4 | C5*7 .';
const HOME = 'Eb5*3 D5 C5*2 A4*2 | Bb4*7 . | Bb4*8!';

const GOES = 'Bb Gm Eb F';
const LIFTS = 'Bb Eb F Bb';
const HIGH = 'Eb Gm Cm F Eb Cm F F';
const chords = `${LIFTS} ${HIGH} ${GOES} ${LIFTS}`;
const calm = (mid: string, size = 3): string => comp(chords, 'x*8 |', { mid, size });
/** Nobody's in step yet, and nobody's far off it. */
const STEADY = 'X . x x X . x . |';

export const theme: Theme = {
  id: 'flockhart',
  motif: `${SETS_OFF.replace(/C5\*7 \.$/, "C5*7 F5'")}`,
  idea: 'It sets off beautifully, and then it stops and holds on, until one small note has caught up with it. Then it goes on. It’ll wait as long as it has to, and it never goes without it.',
  cities: {
    normal: {
      how: 'Four French horns, and a lot of strings with somewhere to be. The one that they’re all waiting for is a flute. It’s only small, and it’s carrying its own bag.',
      band: () => ({
        step: 0.262,
        bar: 8,
        beat: 2,
        open: [
          { by: 'horn', line: SETS_OFF, loud: 1 },
          { by: 'strings', line: comp(GOES, 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.55 },
          { by: 'flute', line: ONE, loud: 0.8, pan: 0.35 },
          { by: 'snare', line: `${rest(16)} | ${again(STEADY, 2)}`, loud: 0.26, pan: -0.2 },
          { by: 'timpani', line: `Bb2 ${rest(7)} | ${rest(16)} | . . . . {0.4>1} F2 F2 F2 F2`, loud: 0.5 },
        ],
        body: [
          { by: 'strings', line: `${FLIES} | ${comp(`${HIGH} ${GOES} ${LIFTS}`, 'x*8 |', { mid: 'F4', size: 3 })}`, loud: 0.68 },
          { by: 'horn', line: `${comp(LIFTS, 'x*8 |', { mid: 'D4', size: 2 })} ${VIEW} | ${SETS_OFF} | ${FLIES}`, loud: 0.8 },
          { by: 'trumpet', line: `${rest(128)} | ${FLIES}`, loud: 0.4, pan: 0.2 },
          { by: 'cello', line: comp(chords, 'b*6 f*2 |', { low: 'F2' }), loud: 0.55, pan: 0.2 },
          { by: 'flute', line: `${rest(24)} | . . . . . . . F5' | ${rest(64)} | ${ONE} | ${ONE}`, loud: 0.62, pan: 0.35 },
          // It's the ship. It's a taxi.
          { by: 'warm', line: calm('Bb3', 2), loud: 0.3 },
          { by: 'snare', line: `${again(STEADY, 4)} ${rest(64)} | ${again(STEADY, 8)}`, loud: 0.2, pan: -0.2 },
          { by: 'timpani', line: `${again(`Bb2 ${rest(7)} |`, 4)} ${rest(56)} | {0.3>1} F2 F2 F2 F2 F2 F2 F2 F2 | ${again('Bb2 . . . F2 . . . |', 8)}`, loud: 0.42 },
        ],
        close: [
          { by: 'horn', line: HOME, loud: 1 },
          { by: 'strings', line: comp('F Bb Bb', 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.7 },
          { by: 'cello', line: comp('F Bb Bb', 'b*8 |', { low: 'F2' }), loud: 0.6, pan: 0.2 },
          { by: 'flute', line: `${rest(8)} | . . . . . . . F5' | Bb5*8`, loud: 0.75, pan: 0.35 },
          { by: 'timpani', line: 'F2 . . . F2 . . . | {0.3>1} Bb2 Bb2 Bb2 Bb2 Bb2 Bb2 Bb2 . | Bb2*8!', loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'This is where she’s from, so everything works. It glides, and there’s a hum under it that you’d miss if it stopped. The one they’re waiting for’s a blip on a screen.',
      band: () => ({
        step: 0.25,
        bar: 8,
        beat: 2,
        open: [
          { by: 'horn', line: SETS_OFF, loud: 1 },
          { by: 'haze', line: comp(GOES, 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.6 },
          { by: 'blip', line: ONE, loud: 1, pan: 0.35 },
          { by: 'seq', line: `${rest(16)} | ${comp('Eb F', "b' o' f' o' b' o' f' o' |", { low: 'Bb2' })}`, loud: 0.42, pan: -0.25 },
          { by: 'boom', line: `X ${rest(7)} | X ${rest(7)} | X . . . x . . . | X . . . x . x .`, loud: 0.6 },
        ],
        body: [
          { by: 'horn', line: `${FLIES} | ${VIEW} | ${SETS_OFF} | ${FLIES}`, loud: 0.8 },
          { by: 'haze', line: calm('F4'), loud: 0.42 },
          { by: 'seq', line: `${comp(LIFTS, "b' o' f' o' b' o' f' o' |", { low: 'Bb2' })} ${rest(64)} | ${comp(`${GOES} ${LIFTS}`, "b' o' f' o' b' o' f' o' |", { low: 'Bb2' })}`, loud: 0.36, pan: -0.25 },
          { by: 'sub', line: comp(chords, 'b*8 |', { low: 'F1' }), loud: 0.52 },
          { by: 'strings', line: `${rest(32)} | ${comp(HIGH, 'x*8 |', { mid: 'G4', size: 3 })} ${comp(GOES, 'x*8 |', { mid: 'F4', size: 3 })} ${FLIES}`, loud: 0.46 },
          { by: 'blip', line: `${ONE} | ${rest(64)} | ${ONE} | ${ONE}`, loud: 0.8, pan: 0.35 },
          { by: 'boom', line: `${again('X . . . x . . . |', 4)} ${again(`X ${rest(7)} |`, 8)} ${again('X . . . x . x . |', 8)}`, loud: 0.5 },
          { by: 'hush', line: `${again('. . x . . . x . |', 4)} ${rest(64)} | ${again('. . x . . . x . |', 8)}`, loud: 0.34, pan: 0.2 },
        ],
        close: [
          { by: 'horn', line: HOME, loud: 1 },
          { by: 'haze', line: comp('F Bb Bb', 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.6 },
          { by: 'strings', line: comp('F Bb Bb', 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.5 },
          { by: 'sub', line: comp('F Bb Bb', 'b*8 |', { low: 'F1' }), loud: 0.6 },
          { by: 'blip', line: `${rest(8)} | . . . . . . . F5' | Bb5' ${rest(7)}`, loud: 1, pan: 0.35 },
          { by: 'boom', line: 'X . . . x . x . | X . . . x . x . | X*8', loud: 0.62 },
        ],
      }),
    },
    fantasy: {
      how: 'She’s got a fleet, and it’s eleven carts and a boat. A hunting horn goes in front, and it won’t go round the corner until there’s been a small recorder from the back.',
      band: () => ({
        step: 0.268,
        bar: 8,
        beat: 2,
        open: [
          { by: 'horn', line: SETS_OFF, loud: 1 },
          { by: 'viols', line: comp(GOES, 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.62 },
          { by: 'recorder', line: ONE, loud: 0.8, pan: 0.35 },
          { by: 'tabor', line: `${rest(16)} | ${again(STEADY, 2)}`, loud: 0.42, pan: -0.2 },
          { by: 'war', line: `X ${rest(7)} | ${rest(16)} | X . . . x . x .`, loud: 0.42 },
        ],
        body: [
          { by: 'viols', line: `${FLIES} | ${comp(`${HIGH} ${GOES} ${LIFTS}`, 'x*8 |', { mid: 'F4', size: 3 })}`, loud: 0.7 },
          { by: 'horn', line: `${comp(LIFTS, 'x*8 |', { mid: 'D4', size: 2 })} ${VIEW} | ${SETS_OFF} | ${FLIES}`, loud: 0.8 },
          { by: 'lute', line: comp(chords, 'b 1 2 3 2 1 2 3 |', { mid: 'F4', low: 'Bb2', size: 3 }), loud: 0.5, pan: 0.25 },
          { by: 'gamba', line: comp(chords, 'b*6 f*2 |', { low: 'F2' }), loud: 0.5, pan: -0.15 },
          { by: 'recorder', line: `${ONE} | ${rest(64)} | ${ONE} | ${ONE}`, loud: 0.62, pan: 0.35 },
          { by: 'tabor', line: `${again(STEADY, 4)} ${rest(64)} | ${again(STEADY, 8)}`, loud: 0.34, pan: -0.2 },
          { by: 'war', line: `${again(`X ${rest(7)} |`, 4)} ${rest(64)} | ${again('X . . . x . . . |', 8)}`, loud: 0.38 },
        ],
        close: [
          { by: 'horn', line: HOME, loud: 1 },
          { by: 'viols', line: comp('F Bb Bb', 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.7 },
          { by: 'gamba', line: comp('F Bb Bb', 'b*8 |', { low: 'F2' }), loud: 0.6, pan: -0.15 },
          { by: 'recorder', line: `${rest(8)} | . . . . . . . F5' | Bb5*8`, loud: 0.7, pan: 0.35 },
          { by: 'war', line: 'X . . . x . x . | X . . . x . x . | X*8', loud: 0.5 },
        ],
      }),
    },
    eldritch: {
      how: 'It’s foggy, so she’s got the horn out. The whole fleet drops anchor, and nobody moves until there’s one small bell from somewhere behind. It’s always the right bell.',
      band: () => ({
        step: 0.274,
        bar: 8,
        beat: 2,
        open: [
          { by: 'horn', line: SETS_OFF, loud: 1 },
          { by: 'harmonium', line: comp(GOES, 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.5, pan: -0.15 },
          { by: 'handbell', line: ONE, loud: 0.7, pan: 0.4 },
          { by: 'frame', line: `X ${rest(7)} | X ${rest(7)} | X . . . x . . . | X . . . x . x .`, loud: 0.5 },
          { by: 'tide', line: `X ${rest(31)}`, loud: 0.42 },
        ],
        body: [
          { by: 'cello', line: `${FLIES} | ${comp(HIGH, 'b*8 |', { low: 'Bb2' })} ${comp(GOES, 'b*6 f*2 |', { low: 'Bb2' })} ${FLIES}`, loud: 0.76, pan: 0.15 },
          { by: 'horn', line: `${comp(LIFTS, 'x*8 |', { mid: 'D4', size: 2 })} ${VIEW} | ${SETS_OFF} | ${comp(LIFTS, 'x*8 |', { mid: 'D4', size: 2 })}`, loud: 0.78 },
          { by: 'harmonium', line: calm('F4'), loud: 0.36, pan: -0.15 },
          { by: 'sunk', line: `${rest(32)} | ${comp(HIGH, 'b 1 2 3 2 1 2 3 |', { mid: 'F4', low: 'Bb2', size: 3 })} ${rest(64)}`, loud: 0.42, pan: -0.3 },
          { by: 'handbell', line: `${ONE} | ${rest(64)} | ${ONE} | ${ONE}`, loud: 0.52, pan: 0.4 },
          { by: 'frame', line: `${again('X . . . x . . . |', 4)} ${again(`X ${rest(7)} |`, 8)} ${again('X . . . x . x . |', 8)}`, loud: 0.44 },
          { by: 'tide', line: again(`X ${rest(31)} |`, 5), loud: 0.34 },
        ],
        close: [
          { by: 'horn', line: HOME, loud: 1 },
          { by: 'harmonium', line: comp('F Bb Bb', 'x*8 |', { mid: 'F4', size: 3 }), loud: 0.55, pan: -0.15 },
          { by: 'cello', line: comp('F Bb Bb', 'b*8 |', { low: 'F2' }), loud: 0.6, pan: 0.15 },
          { by: 'handbell', line: `${rest(8)} | . . . . . . . F5' | Bb5*8`, loud: 0.62, pan: 0.4 },
          { by: 'frame', line: 'X . . . x . x . | X . . . x . x . | X*8', loud: 0.5 },
        ],
      }),
    },
  },
};
