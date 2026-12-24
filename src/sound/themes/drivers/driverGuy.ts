import type { Theme } from '../theme.ts';
import { again, comp, rest, shift, slow } from '../write.ts';

/** Then he stops, and looks at you. That's where the singing would go. */
const RIFF = "E2' E2' . E2' F2*2! . E2' . E2' . E2' Bb2*2! A2*2! | E2' E2' . E2' F2*2! . E2' .*8";
/** Pushing the same thing along, with both hands. */
const PUSH = "E2' . E2' E2' . E2' E2' . G2' . G2' G2' . G2' G2' . | A2' . A2' A2' . A2' A2' . Bb2' . Bb2' Bb2' . Bb2' Bb2' .";
const PUSHES = `${PUSH} | ${PUSH.split(' | ')[0]} | F2' . F2' F2' . F2' F2' . F2' F2' F2' F2' F2' F2' F2' F2'`;
const SLABS = 'E2*8! G2*8 | A2*8 Bb2*8! | E2*8! G2*8 | F2*16';
/** As near as he gets. */
const HOWL = 'E4*6 G4*2 B4*8 | C5*4 B4*4 Bb4*8 | E5*6 D5*2 B4*8 | C5*8 A4*8';
const LANDS = `${RIFF.split(' | ')[0]} | E2' E2' . E2' F2*2! . E2' .*8 | E2*16!`;

const FOUR = 'X . . . X . . . X . . . X . . . |';
const BACK = '. . . . X . . . . . . . X . . . |';
/** The drums stop when he does. */
const kicks = (rolls: string): string => `X . . X . . . X . X . . X . X . | X . . X . . . X ${rolls} |`;
const cracks = '. . . . X . . . . . . . X . . . | . . . . X . . . . . . . . . . . |';
/** It's the helmet, turning round. */
const TURNS = `${rest(16)} | ${rest(8)} . . x . . . . . |`;

export const theme: Theme = {
  id: 'driverGuy',
  motif: RIFF,
  idea: 'A great deal of noise, all at once, and then nothing at all. In the gap you can hear his helmet turn round. It does that every time, and he’s never once filled it in.',
  cities: {
    normal: {
      how: 'Four people in a garage with the door shut. The guitars are too big for it, and so’s he. The other noise is him turning to look at you.',
      band: () => ({
        step: 0.111,
        bar: 16,
        beat: 4,
        open: [
          { by: 'wall', line: `${RIFF} | ${RIFF}`, loud: 1 },
          { by: 'chug', line: `${rest(32)} | ${RIFF}`, loud: 0.6 },
          { by: 'fingers', line: `${rest(32)} | ${RIFF}`, loud: 0.6 },
          { by: 'thump', line: `${rest(32)} | ${kicks('. . . . . . . .')}`, loud: 0.8 },
          { by: 'snare', line: `${rest(32)} | ${cracks}`, loud: 0.62 },
          { by: 'crash', line: `${rest(32)} | X ${rest(31)}`, loud: 0.42, pan: 0.3 },
          { by: 'servo', line: again(TURNS, 2), loud: 0.6, pan: -0.2 },
        ],
        body: [
          { by: 'wall', line: `${RIFF} | ${RIFF} | ${SLABS} | ${slow(RIFF, 2).replace(/\|/g, '')} | ${SLABS} | ${RIFF} | ${RIFF}`, loud: 0.72 },
          { by: 'chug', line: `${rest(64)} | ${PUSHES} | ${rest(64)} | ${PUSHES} | ${RIFF} | ${RIFF}`, loud: 0.6 },
          { by: 'fingers', line: `${RIFF} | ${RIFF} | ${PUSHES} | ${slow(RIFF, 2).replace(/\|/g, '')} | ${PUSHES} | ${RIFF} | ${RIFF}`, loud: 0.5 },
          { by: 'scream', line: `${rest(192)} | ${HOWL} | ${rest(64)}`, loud: 0.62, pan: 0.15 },
          { by: 'thump', line: `${again(kicks('. . . . . . . .'), 2)} ${again('X . X X . X X . X . X X . X X . |', 4)} ${again('X . . . . . . . . . X . . . . . |', 4)} ${again('X . X X . X X . X . X X . X X . |', 4)} ${again(kicks('. . . . . . . .'), 2)}`, loud: 0.62 },
          { by: 'snare', line: `${again(cracks, 2)} ${again(BACK, 4)} ${again('. . . . . . . . X . . . . . . . |', 4)} ${again(BACK, 3)} . . . . X . . . x x x x X X X X | ${again(cracks, 2)}`, loud: 0.5 },
          { by: 'crash', line: `${rest(64)} | X ${rest(63)} | X ${rest(63)} | X ${rest(63)} | X ${rest(63)}`, loud: 0.34, pan: 0.3 },
          { by: 'servo', line: `${again(TURNS, 2)} ${rest(192)} | ${again(TURNS, 2)}`, loud: 0.52, pan: -0.2 },
        ],
        close: [
          { by: 'wall', line: LANDS, loud: 1 },
          { by: 'fingers', line: LANDS, loud: 0.6 },
          { by: 'thump', line: `${kicks('. . . . . . . .')} X*16`, loud: 0.8 },
          { by: 'snare', line: `${cracks} X*16`, loud: 0.6 },
          { by: 'crash', line: `${rest(32)} | X*16`, loud: 0.5, pan: 0.3 },
          { by: 'servo', line: `${TURNS} ${rest(16)}`, loud: 0.62, pan: -0.2 },
        ],
      }),
    },
    future: {
      how: 'A factory that’s got a taxi rank in it. Everything’s being stamped out by a press, on the beat, and then the press stops, and it looks at you as well.',
      band: () => ({
        step: 0.107,
        bar: 16,
        beat: 4,
        open: [
          { by: 'wall', line: `${RIFF} | ${RIFF}`, loud: 0.95 },
          { by: 'reese', line: `${rest(32)} | ${RIFF}`, loud: 0.62 },
          { by: 'punch', line: `${rest(32)} | ${FOUR} X . . . X . . . .*8`, loud: 0.8 },
          { by: 'clap', line: `${rest(32)} | ${cracks}`, loud: 0.5 },
          { by: 'servo', line: again(TURNS, 2), loud: 0.7, pan: -0.25 },
        ],
        body: [
          { by: 'wall', line: `${RIFF} | ${RIFF} | ${SLABS} | ${rest(64)} | ${SLABS} | ${RIFF} | ${RIFF}`, loud: 0.68 },
          { by: 'reese', line: `${RIFF} | ${RIFF} | ${rest(64)} | ${slow(RIFF, 2).replace(/\|/g, '')} | ${rest(64)} | ${RIFF} | ${RIFF}`, loud: 0.56 },
          { by: 'acid', line: `${rest(64)} | ${PUSHES} | ${rest(64)} | ${PUSHES} | ${rest(64)}`, loud: 0.5, pan: -0.15 },
          { by: 'lead', line: `${rest(192)} | ${HOWL} | ${rest(64)}`, loud: 0.52, pan: 0.15 },
          { by: 'punch', line: `${again(`${FOUR} X . . . X . . . .*8 |`, 2)} ${again(FOUR, 4)} ${again('X . . . . . . . . . X . . . . . |', 4)} ${again(FOUR, 4)} ${again(`${FOUR} X . . . X . . . .*8 |`, 2)}`, loud: 0.66 },
          { by: 'clap', line: `${again(cracks, 2)} ${again(BACK, 4)} ${again('. . . . . . . . X . . . . . . . |', 4)} ${again(BACK, 4)} ${again(cracks, 2)}`, loud: 0.44 },
          { by: 'chip', line: `${rest(64)} | ${again('x . x x . x x . x . x x . x x . |', 4)} ${rest(64)} | ${again('x . x x . x x . x . x x . x x . |', 4)} ${rest(64)}`, loud: 0.26, pan: 0.3 },
          { by: 'servo', line: `${again(TURNS, 2)} ${rest(192)} | ${again(TURNS, 2)}`, loud: 0.6, pan: -0.25 },
        ],
        close: [
          { by: 'wall', line: LANDS, loud: 0.95 },
          { by: 'reese', line: LANDS, loud: 0.62 },
          { by: 'punch', line: `${FOUR} X . . . X . . . .*8 | X*16`, loud: 0.8 },
          { by: 'clap', line: `${cracks} X*16`, loud: 0.5 },
          { by: 'servo', line: `${TURNS} ${rest(16)}`, loud: 0.7, pan: -0.25 },
        ],
      }),
    },
    fantasy: {
      how: 'A hurdy-gurdy that’s been told it’s a guitar. There’s a real one hidden behind the hay, two shawms, and a blacksmith who thinks it’s about him.',
      band: () => ({
        step: 0.115,
        bar: 16,
        beat: 4,
        open: [
          { by: 'hurdy', line: `${shift(RIFF, 12)} | ${shift(RIFF, 12)}`, loud: 1, pan: -0.15 },
          { by: 'chug', line: `${rest(32)} | ${RIFF}`, loud: 0.9 },
          { by: 'war', line: `${rest(32)} | ${kicks('. . . . . . . .')}`, loud: 0.62 },
          { by: 'zills', line: `${rest(32)} | ${cracks}`, loud: 0.42, pan: 0.3 },
          // His visor.
          { by: 'pen', line: again(TURNS, 2), loud: 0.7, pan: -0.2 },
        ],
        body: [
          { by: 'hurdy', line: `${shift(RIFF, 12)} | ${shift(RIFF, 12)} | ${shift(SLABS, 12)} | ${shift(slow(RIFF, 2), 12).replace(/\|/g, '')} | ${shift(SLABS, 12)} | ${shift(RIFF, 12)} | ${shift(RIFF, 12)}`, loud: 0.66, pan: -0.15 },
          { by: 'chug', line: `${RIFF} | ${RIFF} | ${PUSHES} | ${rest(64)} | ${PUSHES} | ${RIFF} | ${RIFF}`, loud: 0.76 },
          { by: 'shawm', line: `${rest(192)} | ${HOWL} | ${rest(64)}`, loud: 0.6, pan: 0.2 },
          { by: 'war', line: `${again(kicks('. . . . . . . .'), 2)} ${again('X . . . . . X . X . . . . . X . |', 4)} ${again('X . . . . . . . . . X . . . . . |', 4)} ${again('X . . . . . X . X . . . . . X . |', 4)} ${again(kicks('. . . . . . . .'), 2)}`, loud: 0.5 },
          { by: 'tabor', line: `${rest(64)} | ${again('x . x x X . x . x . x x X . x x |', 4)} ${rest(64)} | ${again('x . x x X . x . x . x x X . x x |', 4)} ${rest(64)}`, loud: 0.42 },
          { by: 'zills', line: `${again(cracks, 2)} ${again(BACK, 4)} ${again('. . . . . . . . X . . . . . . . |', 4)} ${again(BACK, 4)} ${again(cracks, 2)}`, loud: 0.32, pan: 0.3 },
          { by: 'pen', line: `${again(TURNS, 2)} ${rest(192)} | ${again(TURNS, 2)}`, loud: 0.6, pan: -0.2 },
        ],
        close: [
          { by: 'hurdy', line: shift(LANDS, 12), loud: 1, pan: -0.15 },
          { by: 'chug', line: LANDS, loud: 0.9 },
          { by: 'shawm', line: `${rest(32)} | E4*16`, loud: 0.5, pan: 0.2 },
          { by: 'war', line: `${kicks('. . . . . . . .')} X*16`, loud: 0.62 },
          { by: 'pen', line: `${TURNS} ${rest(16)}`, loud: 0.7, pan: -0.2 },
        ],
      }),
    },
    eldritch: {
      how: 'He’s plugged the guitars into the harbour. When it all stops there’s a bell, a long way out, and then he looks at that instead.',
      band: () => ({
        step: 0.12,
        bar: 16,
        beat: 4,
        open: [
          { by: 'chug', line: `${RIFF} | ${RIFF}`, loud: 1 },
          { by: 'tuba', line: `${rest(32)} | ${RIFF}`, loud: 0.7 },
          { by: 'stomp', line: `${rest(32)} | ${kicks('. . . . . . . .')}`, loud: 0.72 },
          { by: 'box', line: `${rest(32)} | ${cracks}`, loud: 0.55, pan: 0.2 },
          { by: 'buoy', line: again(`${rest(16)} | .*10 E4*6 |`, 2), loud: 0.5, pan: -0.35 },
        ],
        body: [
          { by: 'chug', line: `${RIFF} | ${RIFF} | ${PUSHES} | ${rest(64)} | ${PUSHES} | ${RIFF} | ${RIFF}`, loud: 0.8 },
          { by: 'tuba', line: `${RIFF} | ${RIFF} | ${SLABS} | ${slow(RIFF, 2).replace(/\|/g, '')} | ${SLABS} | ${RIFF} | ${RIFF}`, loud: 0.62 },
          { by: 'harmonium', line: `${rest(64)} | ${comp('E5 A5 E5 F5', 'x*16 |', { mid: 'E4', size: 3 })} ${rest(64)} | ${comp('Em Am Em F', 'x*16 |', { mid: 'E4', size: 3 })} ${rest(64)}`, loud: 0.36, pan: -0.2 },
          { by: 'saw', line: `${rest(192)} | ${HOWL.replace('B4*8 | C5*4', 'B4*8 | C5*4~')} | ${rest(64)}`, loud: 0.72, pan: 0.2 },
          { by: 'stomp', line: `${again(kicks('. . . . . . . .'), 2)} ${again('X . . . . . X . X . . . . . X . |', 4)} ${again('X . . . . . . . . . X . . . . . |', 4)} ${again('X . . . . . X . X . . . . . X . |', 4)} ${again(kicks('. . . . . . . .'), 2)}`, loud: 0.56 },
          { by: 'box', line: `${again(cracks, 2)} ${again(BACK, 4)} ${again('. . . . . . . . X . . . . . . . |', 4)} ${again(BACK, 4)} ${again(cracks, 2)}`, loud: 0.44, pan: 0.2 },
          { by: 'buoy', line: `${again(`${rest(16)} | .*10 E4*6 |`, 2)} ${rest(192)} | ${again(`${rest(16)} | .*10 E4*6 |`, 2)}`, loud: 0.42, pan: -0.35 },
          { by: 'tide', line: `${rest(128)} | X ${rest(63)} | ${rest(128)}`, loud: 0.42 },
        ],
        close: [
          { by: 'chug', line: LANDS, loud: 1 },
          { by: 'tuba', line: LANDS, loud: 0.72 },
          { by: 'stomp', line: `${kicks('. . . . . . . .')} X*16`, loud: 0.72 },
          { by: 'box', line: `${cracks} X*16`, loud: 0.5, pan: 0.2 },
          { by: 'buoy', line: `${rest(16)} | .*10 E4*6 | E4*16`, loud: 0.5, pan: -0.35 },
        ],
      }),
    },
  },
};
