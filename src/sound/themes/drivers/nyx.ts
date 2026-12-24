import type { Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** It's always just left. */
const LINE = "E2' . G2' E2' . A2' Bb2' A2' | . G2' . E2' D2' . B1' D2'";

/** Up a little every time round, and then the knee goes. */
const CREEPS = [4, 6, 5] as const;
const all = (line: (up: number, i: number) => string, stopped: (i: number) => string = () => rest(12)): string =>
  CREEPS.map((rounds, i) => `${Array.from({ length: rounds }, (_, up) => line(up, up)).join(' | ')} | ${stopped(i)}`).join(' | ');

/** The tune. It gets to each place two steps after the bass has gone. */
const LATER = ['. . B4*3 G4 A4*2 | . . E5*2 D5 B4*3', '. . G4*3 A4 B4*2 | . . D5*2 B4 G4*3', '. . E5*3 D5 B4*2 | . . A4*2 G4 E4*3'] as const;

export const theme: Theme = {
  id: 'nyx',
  motif: LINE,
  idea: 'A cool line that stays underneath, where nobody’s looking, and gets there before the tune does. It creeps a little higher each time round, until it stops dead and starts again where it should have been.',
  cities: {
    future: {
      how: 'Service tunnels: a bass with the lights off, a dry little drum, and glass a long way overhead that hasn’t noticed her. That noise was the knee.',
      band: () => {
        const drum = 'X . . . . . x . | . . X . . x . .';
        const dry = '. . x . x . . x | . x . . x . x .';
        const over = (up: number) => shift('. . E4+G4+B4*6 | . . D4+G4+A4*6', up);
        return {
          step: 0.146,
          bar: 4,
          beat: 4,
          open: [
            { by: 'fmBass', line: `${LINE} | ${shift(LINE, 1)} | ${rest(8)}`, loud: 1.15 },
            { by: 'acid', line: shift(`${LINE} | ${shift(LINE, 1)} | ${rest(8)}`, 12), loud: 0.42, pan: 0.1 },
            { by: 'punch', line: `${drum} | ${drum} | X . . . . . . .`, loud: 0.5 },
            { by: 'chip', line: `${dry} | ${dry} | ${rest(8)}`, loud: 0.42, pan: 0.3 },
            { by: 'glassy', line: `${rest(16)} | ${over(1)} | ${rest(8)}`, loud: 0.36, pan: -0.2 },
          ],
          body: [
            { by: 'fmBass', line: all((up) => shift(LINE, up)), loud: 0.92 },
            { by: 'acid', line: shift(all((up) => shift(LINE, up)), 12), loud: 0.34, pan: 0.1 },
            { by: 'crystal', line: all((up, i) => (i < 1 ? rest(16) : shift(LATER[i % 3] as string, up))), loud: 0.5, pan: -0.25 },
            { by: 'glassy', line: all((up, i) => (i % 2 ? over(up) : rest(16))), loud: 0.3, pan: 0.25 },
            { by: 'punch', line: all(() => drum, () => `X ${rest(11)}`), loud: 0.42 },
            { by: 'chip', line: all(() => dry), loud: 0.36, pan: 0.3 },
            { by: 'clap', line: all((_, i) => (i > 1 ? '. . . . X . . . | . . . . X . . .' : rest(16))), loud: 0.3 },
            // Installing.
            { by: 'servo', line: all(() => rest(16), (i) => (i % 2 ? '. . . x . x . x x x . .' : '. . . x . . . x . x . .')), loud: 0.45, pan: -0.4 },
            { by: 'spark', line: all(() => rest(16), () => `X . x ${rest(9)}`), loud: 0.36, pan: -0.35 },
          ],
          close: [
            { by: 'fmBass', line: `${LINE} | E2' . . . E1+E2*4`, loud: 1.1 },
            { by: 'acid', line: shift(`${LINE} | E2' . . . E2*4`, 12), loud: 0.42, pan: 0.1 },
            { by: 'punch', line: `${drum} | X . . . X . . .`, loud: 0.5 },
            { by: 'chip', line: `${dry} | ${rest(8)}`, loud: 0.42, pan: 0.3 },
            // The tune gets there. She's gone in round the back.
            { by: 'crystal', line: `. . B4*3 G4 A4*2 | . . E5*2 D5 B4*3 | ${rest(8)}`, loud: 0.56, pan: -0.25 },
          ],
        };
      },
    },
  },
};
