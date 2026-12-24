import type { Theme } from '../theme.ts';
import { rest } from '../write.ts';

/** The left one. It's in C, and it's nearly got to the good bit. */
const LEFT = "E5' E5' G5' E5' C5*2' G4' A4' C5*2' D5' E5' D5*2' B4*2'";
/** The right one's in E flat. That's how you can tell them apart. */
const RIGHT = "Bb4' G4' Eb4' G4' Bb4' Eb5*2' D5' C5' Ab4' F4' Ab4' C5' F5*2' D5'";

/** As much of it as he hears before the other one goes. */
const bit = (tune: string, steps: number): string => {
  const out: string[] = [];
  let left = steps;
  for (const note of tune.split(' ')) {
    const long = Number(/\*(\d+)/.exec(note)?.[1] ?? 1);
    if (long > left) break;
    out.push(note);
    left -= long;
  }
  return `${out.join(' ')}${left ? ` ${rest(left)}` : ''}`;
};

/** Which one's ringing, and for how long. 'both' is what it sounds like. */
type Call = readonly [phone: 'left' | 'right' | 'both' | 'neither', steps: number];
const FIRST: readonly Call[] = [['left', 14], ['right', 14], ['left', 8], ['right', 4]];
const CALLS: readonly Call[] = [
  ['left', 12], ['right', 12], ['left', 14], ['right', 8], ['left', 6], ['right', 6], ['left', 4], ['right', 4], ['both', 14], ['neither', 8],
];
const MORE: readonly Call[] = [['right', 14], ['left', 12], ['right', 12], ['left', 8], ['right', 6], ['left', 6], ['both', 14], ['neither', 8]];
const LAST: readonly Call[] = [['right', 8], ['left', 8], ['right', 4], ['left', 4]];

const phone = (which: 'left' | 'right', calls: readonly Call[]): string => calls.map(([it, steps]) => (it === which || it === 'both' ? bit(which === 'left' ? LEFT : RIGHT, steps) : rest(steps))).join(' ');
/** The band's trying to be helpful, so it goes with whichever he's answered. */
const go = (calls: readonly Call[], c: string, eflat: string, neither = '.'): string =>
  calls.map(([it, steps]) => Array.from({ length: steps }, (_, i) => (it === 'neither' ? neither : ((it === 'right' ? eflat : c).split(' ')[i % 8] as string))).join(' ')).join(' ');

/** For his mum. He's put the other one down. */
const MUM = "E4*2 E4*2 G4*2 E4*2 C4*4 G3*2 A3*2 C4*4 D4*2 E4*2 D4*8";

export const theme: Theme = {
  id: 'gary',
  motif: `${bit(LEFT, 14)} ${bit(RIGHT, 14)}`,
  idea: 'Two cheerful tunes, one in each hand. Neither of them gets to the end, because the other one rings.',
  cities: {
    normal: {
      how: 'A marimba in one ear and a xylophone in the other, in different keys. The bass and drums go along with whoever spoke last. Once, he puts one down, and it’s for his mum.',
      band: () => {
        const bassE = "Eb3' . . Bb2' C3' . . Bb2'";
        const low = (calls: readonly Call[]) => go(calls, "C3' . . G2' A2' . . G2'", bassE);
        const feet = (calls: readonly Call[]) => go(calls, 'X . x . X . x x', 'X . . x X . x .');
        const hands = (calls: readonly Call[]) => go(calls, '. . X . . . X .', '. . X . . X . .');
        const calm = 40;
        return {
          step: 0.143,
          bar: 1,
          beat: 2,
          open: [
            { by: 'marimba', line: phone('left', FIRST), loud: 1.2, pan: -0.65 },
            { by: 'xylo', line: phone('right', FIRST), loud: 0.95, pan: 0.65 },
            { by: 'fingers', line: low(FIRST), loud: 0.7 },
            { by: 'stomp', line: feet(FIRST), loud: 0.4 },
            { by: 'snap', line: hands(FIRST), loud: 0.42 },
          ],
          body: [
            { by: 'marimba', line: `${phone('left', CALLS)} ${rest(calm + 4)} ${phone('left', MORE)} ${phone('left', CALLS)}`, loud: 0.92, pan: -0.65 },
            { by: 'xylo', line: `${phone('right', CALLS)} ${rest(calm)} Bb4' G4' Eb4' G4' ${phone('right', MORE)} ${phone('right', CALLS)}`, loud: 0.72, pan: 0.65 },
            { by: 'piano', line: `${rest(88)} ${MUM} ${rest(12)} ${rest(80)} ${rest(88)}`, loud: 0.76, pan: -0.15 },
            { by: 'strings', line: `${rest(88)} C4+E4*16, A3+C4*8, F3+A3*8, G3+B3*8, ${rest(4)} ${rest(80)} ${rest(88)}`, loud: 0.42 },
            { by: 'fingers', line: `${low(CALLS)} C2*16, A2*8, F2*8, G2*8, ${rest(4)} ${low(MORE)} ${low(CALLS)}`, loud: 0.58 },
            { by: 'stomp', line: `${feet(CALLS)} ${rest(calm + 4)} ${feet(MORE)} ${feet(CALLS)}`, loud: 0.33 },
            { by: 'snap', line: `${hands(CALLS)} ${rest(calm + 4)} ${hands(MORE)} ${hands(CALLS)}`, loud: 0.34 },
          ],
          close: [
            { by: 'marimba', line: `${phone('left', LAST)} E5' E5' G5' E5' C5*4'`, loud: 1.2, pan: -0.65 },
            { by: 'xylo', line: `${phone('right', LAST)} . . . . . Bb4' G4' Eb4'`, loud: 0.95, pan: 0.65 },
            { by: 'fingers', line: `${low(LAST)} C3' . . G2' C2*4'`, loud: 0.7 },
            { by: 'stomp', line: `${feet(LAST)} X . x . X . . .`, loud: 0.4 },
          ],
        };
      },
    },
  },
};
