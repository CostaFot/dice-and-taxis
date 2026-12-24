import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** On she comes. */
const STRUT = "D5*3 C#5 D5' Bb4' G4' . | A4*3 G4 A4' F#4' D4' .";
/** She's stopped. Nobody knows why, and she'd like them to wonder. */
const STOPS = ["G4*2' . . . . . . | .*8", "G4' . . D4' G4' . . . | .*8", "G4*2' . . . . . . | . . . . . . F#4' G4'"] as const;
/** What happens next, each time, and how far away she's gone to do it. */
const ACTS = [
  { up: 0, says: STOPS[0] },
  { up: 2, says: STOPS[1] },
  { up: -3, says: STOPS[0] },
  { up: 3, says: STOPS[2] },
  { up: -1, says: STOPS[1] },
  { up: 0, says: "G4*2' . D5*2' . G5*2! | G5*2 . . . . . ." },
] as const;

const TUNE = ACTS.map(({ up, says }) => shift(`${STRUT} | ${says}`, up)).join(' | ');
/** The rest of them, who find out where they're going when she gets there. Then they stop as well. */
const behind = (rhythm: string, last: string, how: Parameters<typeof comp>[2] = {}): string =>
  ACTS.map(({ up }) => shift(`${comp('Gm D7', rhythm, how)} | ${comp('Gm', last, how)} | ${rest(8)}`, up)).join(' | ');
const drums = (line: string, last: string): string => again(`${line} | ${line} | ${last} | ${rest(8)}`, 6);

const EXIT = `${STRUT} | G4*2' . . . . . . | . . . . D5' . . . | G5*4! . . . .`;

export const theme: Theme = {
  id: 'viola',
  motif: `${STRUT} | G4*2' . . . . . .`,
  idea: 'It struts, it stops dead, and it comes back somewhere else as if nothing had happened. It’s never in the same place twice, and it always lands on its feet.',
  cities: {
    normal: {
      how: 'A small theatre with a big fiddle player. Every time she walks out the band stop where they are, and every time she’s back they’re in the wrong key.',
      band: () => ({
        step: 0.198,
        bar: 8,
        beat: 2,
        open: [
          { by: 'fiddle', line: `${STRUT} | G4*2' . . . . . . | .*8`, loud: 1 },
          { by: 'pub', line: `${comp('Gm D7', "b' . . x' b' . x' .", { mid: 'D4', low: 'G2' })} | ${comp('Gm', "bx*2' . . . . . .", { mid: 'D4', low: 'G2' })} | ${rest(8)}`, loud: 0.62, pan: 0.2 },
          { by: 'tambourine', line: 'x . . x x . x . | x . . x x . x . | X . . . . . . . | .*8', loud: 0.4, pan: -0.3 },
          // The door.
          { by: 'stomp', line: `${rest(24)} | . . X . . . . .`, loud: 0.62 },
        ],
        body: [
          { by: 'fiddle', line: TUNE, loud: 0.82 },
          { by: 'pub', line: behind("b' . . x' b' . x' .", "bx*2' . . . . . .", { mid: 'D4', low: 'G2' }), loud: 0.46, pan: 0.2 },
          { by: 'upright', line: behind("b*3' f' b*2' f*2'", "b*2' . . . . . .", { low: 'E2' }), loud: 0.52 },
          { by: 'musette', line: behind('x*3, x x*2, x*2,', "x*2' . . . . . .", { mid: 'G4' }), loud: 0.34, pan: -0.25 },
          { by: 'tambourine', line: drums('x . . x x . x .', 'X . . . . . . .'), loud: 0.32, pan: -0.3 },
          { by: 'stomp', line: again(`${rest(24)} | . . X . . . . .`, 5) + ` | ${rest(24)} | X . . . . . . .`, loud: 0.44 },
        ],
        close: [
          { by: 'fiddle', line: EXIT.split(' | ').slice(1).join(' | '), loud: 1 },
          { by: 'pub', line: `${comp('D7', "b' . . x' b' . x' .", { mid: 'D4', low: 'G2' })} | ${comp('Gm', "bx*2' . . . . . .", { mid: 'D4', low: 'G2' })} | . . . . D3+F#4+A4+C5' . . . | G2+D4+G4+Bb4*4 . . . .`, loud: 0.62, pan: 0.2 },
          { by: 'stomp', line: `${rest(16)} | . . X . . . . . | X . . . . . . .`, loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'A very large show with the plugs coming out. Each time she storms off the whole building loses power, and it comes back on in another key.',
      band: () => ({
        step: 0.1875,
        bar: 8,
        beat: 2,
        open: [
          { by: 'brassy', line: `${STRUT} | G4*2' . . . . . . | .*8`, loud: 1 },
          { by: 'reese', line: "G2*3' G2' G2' . G2' . | D2*3' D2' D2' . D2' . | G2*2' . . . . . . | .*8", loud: 0.6 },
          { by: 'punch', line: 'X . . X . . X . | X . . X . . X . | X . . . . . . . | .*8', loud: 0.62 },
          { by: 'backwards', line: `${rest(24)} | . . . . D4+G4*4`, loud: 0.42 },
        ],
        body: [
          { by: 'brassy', line: TUNE, loud: 0.72 },
          { by: 'reese', line: behind("b*3' b' b' . b' .", "b*2' . . . . . .", { low: 'D2' }), loud: 0.5 },
          { by: 'stab', line: behind(". . . x' . . x' .", "x*2' . . . . . .", { mid: 'G4' }), loud: 0.4, pan: 0.25 },
          { by: 'punch', line: drums('X . . X . . X .', 'X . . . . . . .'), loud: 0.52 },
          { by: 'clap', line: drums('. . . . X . . .', '. . . . . . . .'), loud: 0.4, pan: -0.1 },
          { by: 'chip', line: drums('x x . x x . x x', '. . . . . . . .'), loud: 0.24, pan: 0.3 },
          // Whatever it is that's coming back on.
          { by: 'backwards', line: ACTS.map((_, i) => `${rest(24)} | ${i === 5 ? rest(8) : shift('. . . . D4+G4*4', ACTS[i + 1]?.up ?? 0)}`).join(' | '), loud: 0.36 },
        ],
        close: [
          { by: 'brassy', line: EXIT.split(' | ').slice(1).join(' | '), loud: 1 },
          { by: 'reese', line: "D2*3' D2' D2' . D2' . | G2*2' . . . . . . | . . . . D2' . . . | G1*4 . . . .", loud: 0.6 },
          { by: 'backwards', line: `${rest(16)} | . . . . D4+G4*4 | ${rest(8)}`, loud: 0.4 },
          { by: 'punch', line: 'X . . X . . X . | X . . . . . . . | . . . . X . . . | X . . . . . . .', loud: 0.62 },
        ],
      }),
    },
    fantasy: {
      how: 'A shawm with a grievance, at a wedding that isn’t hers. She leaves by the main doors and comes back in through the chapel, two notes up and in a different hat.',
      band: () => ({
        step: 0.205,
        bar: 8,
        beat: 2,
        open: [
          { by: 'shawm', line: `${STRUT} | G4*2' . . . . . . | .*8`, loud: 1 },
          { by: 'cittern', line: `${comp('Gm D7', "bx . . x x . x' .", { mid: 'D4', low: 'G2' })} | ${comp('Gm', "bx*2' . . . . . .", { mid: 'D4', low: 'G2' })} | ${rest(8)}`, loud: 0.66, pan: 0.25 },
          { by: 'tabor', line: 'X . . x X . x . | X . . x X . x . | X . . . . . . . | .*8', loud: 0.5 },
          { by: 'war', line: `${rest(24)} | . . X . . . . .`, loud: 0.5 },
        ],
        body: [
          { by: 'shawm', line: TUNE, loud: 0.76 },
          { by: 'cittern', line: behind("bx . . x x . x' .", "bx*2' . . . . . .", { mid: 'D4', low: 'G2' }), loud: 0.5, pan: 0.25 },
          { by: 'gamba', line: behind('b*3 f b*2 f*2', "b*2' . . . . . .", { low: 'G2' }), loud: 0.44, pan: -0.15 },
          { by: 'tabor', line: drums('X . . x X . x .', 'X . . . . . . .'), loud: 0.4 },
          { by: 'zills', line: drums('. . . . x . . .', 'X . . . . . . .'), loud: 0.26, pan: 0.4 },
          { by: 'war', line: again(`${rest(24)} | . . X . . . . .`, 5) + ` | ${rest(24)} | X . . . . . . .`, loud: 0.38 },
        ],
        close: [
          { by: 'shawm', line: EXIT.split(' | ').slice(1).join(' | '), loud: 1 },
          { by: 'cittern', line: `${comp('D7', "bx . . x x . x' .", { mid: 'D4', low: 'G2' })} | ${comp('Gm', "bx*2' . . . . . .", { mid: 'D4', low: 'G2' })} | . . . . D3+F#4+A4+C5' . . . | G2+D4+G4+Bb4*4 . . . .`, loud: 0.66, pan: 0.25 },
          { by: 'war', line: `${rest(16)} | . . X . . . . . | X . . . . . . .`, loud: 0.5 },
        ],
      }),
    },
    eldritch: {
      how: 'She storms out along the pier. It’s a short pier. Each time she stops there’s a wave, and she comes back from the other direction with a bit more to say.',
      band: () => ({
        step: 0.21,
        bar: 8,
        beat: 2,
        open: [
          { by: 'cello', line: shift(`${STRUT} | G4*2' . . . . . . | .*8`, -5), loud: 1 },
          { by: 'harmonium', line: shift(`${comp('Gm D7', "b' . . x' b' . x' .", { mid: 'G4', low: 'G2' })} | ${comp('Gm', "bx*2' . . . . . .", { mid: 'G4', low: 'G2' })} | ${rest(8)}`, -5), loud: 0.55, pan: 0.25 },
          { by: 'frame', line: 'X . . x X . x . | X . . x X . x . | X . . . . . . . | .*8', loud: 0.5 },
          { by: 'tide', line: `${rest(24)} | X ${rest(7)}`, loud: 0.62 },
        ],
        body: [
          { by: 'cello', line: shift(TUNE, -5), loud: 0.84 },
          { by: 'harmonium', line: shift(behind("b' . . x' b' . x' .", "bx*2' . . . . . .", { mid: 'G4', low: 'G2' }), -5), loud: 0.4, pan: 0.25 },
          { by: 'pizz', line: shift(behind("b*3' f' b*2' f*2'", "b*2' . . . . . .", { low: 'A2' }), -5), loud: 0.52, pan: -0.2 },
          { by: 'frame', line: drums('X . . x X . x .', 'X . . . . . . .'), loud: 0.4 },
          { by: 'spoons', line: drums('. x x . . x . x', '. . . . . . . .'), loud: 0.24, pan: 0.35 },
          { by: 'tide', line: again(`${rest(24)} | X ${rest(7)}`, 6), loud: 0.5 },
        ],
        close: [
          { by: 'cello', line: shift(EXIT.split(' | ').slice(1).join(' | '), -5), loud: 1 },
          { by: 'harmonium', line: shift(`${comp('D7', "b' . . x' b' . x' .", { mid: 'G4', low: 'G2' })} | ${comp('Gm', "bx*2' . . . . . .", { mid: 'G4', low: 'G2' })} | . . . . D3+F#4+A4+C5' . . . | G2+D4+G4+Bb4*4 . . . .`, -5), loud: 0.55, pan: 0.25 },
          { by: 'tide', line: `${rest(16)} | X ${rest(7)} | ${rest(8)}`, loud: 0.62 },
          { by: 'frame', line: 'X . . x X . x . | X . . . . . . . | . . . . X . . . | X . . . . . . .', loud: 0.5 },
        ],
      }),
    },
  },
};
