import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Two or three notes each, and then it's somebody else's problem. */
const TUNE = ['E4 G4 C5', 'B4 A4', 'E5 D5 B4', 'G4 A4', 'B4 G4 E4', 'D4*2 .'] as const;
const ANSWER = ['F4 A4 D5', 'C5 B4', 'G5 E5 D5', 'C5 D5', 'B4 G4 A4', 'C5*2 .'] as const;
/** Somebody nearly has it. Whoever's next gets a hand under it on the way down. */
const FUMBLE = ['E4 G4 .', 'B4^C5 A4', 'E5 . .', 'G4^B4 A4', 'B4 G4 .', 'D4^E4*2 .'] as const;
/** One note each, all the way down the line. */
const BUCKETS = ['A4', 'C5', 'E5', 'D5', 'C5', 'A4', 'G4', 'E4', 'F4', 'A4', 'C5', 'B4', 'A4', 'F4', 'E4', 'D4'] as const;

const steps = (piece: string): number => piece.split(' ').reduce((sum, note) => sum + Number(/\*(\d+)/.exec(note)?.[1] ?? 1), 0);

interface Hand {
  by: InstrumentId;
  /** Where on it the tune's easiest to reach. */
  up: number;
  loud: number;
  pan: number;
}

/** A tune that's going round, and whose turn it is. */
type Verse = readonly [tune: readonly string[], order: readonly number[]];

/** What each of them has to play for all of that to happen. */
const passed = (hands: readonly Hand[], verses: readonly (Verse | null)[], loud = 1): Part[] =>
  hands.map(({ by, up, loud: own, pan }, me) => ({
    by,
    line: verses
      .map((verse) => (verse ? verse[0].map((piece, i) => (verse[1][i % verse[1].length] === me ? shift(piece, up) : rest(steps(piece)))).join(' ') : rest(16)))
      .join(' | '),
    loud: own * loud,
    pan,
  }));

const ORDERS = [[0, 1, 2, 3, 4, 5], [3, 5, 1, 0, 2, 4], [4, 2, 0, 5, 3, 1], [1, 4, 3, 2, 0, 5], [5, 0, 4, 1, 2, 3], [2, 3, 5, 4, 1, 0]] as const;

export const theme: Theme = {
  id: 'priya',
  motif: TUNE.join(' '),
  idea: 'One short tune passed from hand to hand. Nobody gets to play more than three notes of it, and somebody else always catches it just in time.',
  cities: {
    normal: {
      how: 'Six people backstage in socks. It goes clarinet, marimba, trumpet, bassoon, celesta, trombone, and nobody’s ever where you left them.',
      band: () => {
        const hands: Hand[] = [
          { by: 'clarinet', up: 0, loud: 1, pan: -0.5 },
          { by: 'marimba', up: 0, loud: 1.15, pan: 0.45 },
          { by: 'muted', up: 0, loud: 0.85, pan: -0.15 },
          { by: 'bassoon', up: -12, loud: 1.2, pan: 0.6 },
          { by: 'celesta', up: 12, loud: 0.9, pan: -0.65 },
          { by: 'trombone', up: -12, loud: 0.8, pan: 0.2 },
        ];
        const chords = (list: string) => comp(list, "b' x' . x'", { mid: 'C4', low: 'E2' });
        const A = 'C G Am G';
        const B = 'Dm G F C';
        const verses: Verse[] = [
          [TUNE, ORDERS[0]], [ANSWER, ORDERS[1]], [TUNE, ORDERS[2]], [FUMBLE, ORDERS[3]], [ANSWER, ORDERS[4]],
          [BUCKETS, [0, 1, 2, 3, 4, 5]], [BUCKETS, [5, 3, 1, 4, 2, 0]],
          [TUNE, ORDERS[5]], [FUMBLE, ORDERS[1]], [ANSWER, ORDERS[0]], [TUNE, ORDERS[4]], [ANSWER, ORDERS[2]],
        ];
        return {
          step: 0.206,
          swing: 0.08,
          bar: 16,
          beat: 2,
          open: [
            ...passed(hands, [[TUNE, ORDERS[0]]], 1.05),
            { by: 'pizz', line: chords(A), loud: 0.5 },
            { by: 'brush', line: "x . X' x x . X' x x . X' x x . X' x", loud: 0.32, pan: 0.1 },
          ],
          body: [
            ...passed(hands, verses, 0.85),
            { by: 'pizz', line: `${chords(`${A} ${B} ${A} ${A} ${B}`)} ${chords('F C Dm G F C Dm G')} ${chords(`${A} ${A} ${B} ${A} ${B}`)}`, loud: 0.42 },
            { by: 'upright', line: `${['C3 G2 A2 G2', 'D3 G2 F2 C3', 'C3 G2 A2 G2', 'C3 G2 A2 G2', 'D3 G2 F2 C3', 'F2 C3 D3 G2', 'F2 C3 D3 G2', 'C3 G2 A2 G2', 'C3 G2 A2 G2', 'D3 G2 F2 C3', 'C3 G2 A2 G2', 'D3 G2 F2 C3'].map((bar) => bar.split(' ').map((note) => `${note}*2' . .`).join(' ')).join(' | ')}`, loud: 0.62 },
            { by: 'brush', line: "x . X' x x . X' x x . X' x x . X' x", loud: 0.28, pan: 0.1 },
          ],
          close: [
            ...passed(hands, [[ANSWER.map((piece, i) => (i === 5 ? 'C5*3' : piece)), ORDERS[1]]], 1.05),
            { by: 'pizz', line: `${chords('Dm G F')} . C3+G3+C4+E4*3`, loud: 0.55 },
            { by: 'upright', line: "D3*2' . . G2*2' . . F2*2' . . . C2*3", loud: 0.7 },
          ],
        };
      },
    },
    future: {
      how: 'One tune and six speakers, and only one of them’s working at any moment. She’s holding the fuse box open with her knee.',
      band: () => {
        const hands: Hand[] = [
          { by: 'tines', up: 0, loud: 0.95, pan: -0.7 },
          { by: 'pulse', up: 0, loud: 0.62, pan: 0.7 },
          { by: 'blip', up: 12, loud: 1, pan: -0.25 },
          { by: 'crystal', up: 0, loud: 0.75, pan: 0.35 },
          { by: 'bits', up: 0, loud: 0.8, pan: -0.5 },
          { by: 'seq', up: -12, loud: 1, pan: 0.5 },
        ];
        const long = (pieces: readonly string[]) => pieces.map((piece) => piece.split(' ').map((note) => (note === '.' ? '. .' : note.includes('*') ? note.replace(/\*(\d+)/, (_, n) => `*${Number(n) * 2}`) : `${note}*2`)).join(' '));
        const verse = (pieces: readonly string[], order: readonly number[]): Verse => [long(pieces), order];
        const low = (notes: string) => notes.split(' ').map((note) => `${note}' . . ${note}' . . ${note}' .`).join(' ');
        const A = 'C2 G1 A1 G1';
        const B = 'D2 G1 F1 C2';
        return {
          step: 0.108,
          bar: 32,
          beat: 4,
          open: [
            ...passed(hands, [verse(TUNE, ORDERS[0])], 1.05),
            { by: 'rubber', line: low(A), loud: 0.62 },
            { by: 'spark', line: `. . . . . . x . . . x . . . . . x . . . x . . . . . x . . . . .`, loud: 0.34 },
            { by: 'boom', line: 'x . . . . . . . x . . . . . . . x . . . . . . . x . . . . . . .', loud: 0.45 },
          ],
          body: [
            ...passed(hands, [
              verse(TUNE, ORDERS[0]), verse(ANSWER, ORDERS[2]), verse(TUNE, ORDERS[4]), verse(ANSWER, ORDERS[1]),
              verse(BUCKETS, [0, 1]), verse(BUCKETS, [2, 3, 4, 5]),
              verse(FUMBLE, ORDERS[3]), verse(ANSWER, ORDERS[5]), verse(BUCKETS, [5, 4, 3, 2, 1, 0]), verse(FUMBLE, ORDERS[2]), verse(ANSWER, ORDERS[0]),
            ].map((it) => [it[0].map((piece) => piece), it[1]] as const), 0.85),
            { by: 'rubber', line: [A, B, A, B, 'F1 C2 D2 G1', 'F1 C2 D2 G1', A, B, 'F1 C2 D2 G1', A, B].map(low).join(' | '), loud: 0.5 },
            { by: 'glassy', line: `${rest(128)} | A3+C4+F4*8 G3+C4+E4*8 A3+D4+F4*8 G3+B3+F4*8 | A3+C4+F4*8 G3+C4+E4*8 A3+D4+F4*8 G3+B3+F4*8 | ${rest(64)} | A3+C4+F4*8 G3+C4+E4*8 A3+D4+F4*8 G3+B3+F4*8 | ${rest(64)}`, loud: 0.36 },
            // Every time it changes hands.
            { by: 'spark', line: `. . . . . . x . . . x . . . . . x . . . x . . . . . x . . . . .`, loud: 0.25 },
            { by: 'boom', line: 'x . . . . . . . x . . . . . . . x . . . . . . . x . . . . . . .', loud: 0.42 },
            { by: 'hush', line: again('. . . . x . . .', 4), loud: 0.4, pan: 0.2 },
            { by: 'chip', line: again('x . x x . x x .', 4), loud: 0.27, pan: -0.3 },
          ],
          close: [
            ...passed(hands, [verse([...ANSWER.slice(0, 5), 'C5*3'], ORDERS[3])], 1.05),
            { by: 'rubber', line: `${low('D2 G1 F1')} . . C2*6`, loud: 0.62 },
            { by: 'boom', line: 'x . . . . . . . x . . . . . . . x . . . . . . . . . x . . . . .', loud: 0.45 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A bucket chain, in the castle kitchen, and it’s going rather well. A lute, a recorder, some bells, a bassoon, a psaltery and whoever’s nearest.',
      band: () => {
        const by = -2;
        const hands: Hand[] = [
          { by: 'lute', up: by, loud: 1.05, pan: -0.45 },
          { by: 'recorder', up: 12 + by, loud: 0.75, pan: 0.4 },
          { by: 'handbell', up: 12 + by, loud: 0.42, pan: -0.65 },
          { by: 'bassoon', up: by - 12, loud: 1, pan: 0.6 },
          { by: 'psaltery', up: by, loud: 0.7, pan: 0.15 },
          { by: 'fiddle', up: by, loud: 0.75, pan: -0.2 },
        ];
        const drone = (list: string) => shift(comp(list, "bf*3, . ", { mid: 'C4', low: 'G2' }), by);
        const feet = 'X . x . x . x x X . x . x . x x';
        return {
          step: 0.222,
          bar: 16,
          beat: 2,
          open: [
            ...passed(hands, [[TUNE, ORDERS[0]]], 1.05),
            { by: 'gamba', line: drone('C G A G'), loud: 0.5 },
            { by: 'tabor', line: feet, loud: 0.4 },
          ],
          body: [
            ...passed(hands, [
              [TUNE, ORDERS[3]], [FUMBLE, ORDERS[0]], [ANSWER, ORDERS[5]], [TUNE, ORDERS[1]], [ANSWER, ORDERS[2]],
              [BUCKETS, [2, 4, 0, 5, 1, 3]], [BUCKETS, [1, 5, 3]],
              [TUNE, ORDERS[4]], [ANSWER, ORDERS[0]], [FUMBLE, ORDERS[5]], [ANSWER, ORDERS[3]],
            ], 0.85),
            { by: 'gamba', line: drone('C G A G C G A G D G F C C G A G D G F C F C D G F C D G C G A G D G F C C G A G D G F C'), loud: 0.42 },
            { by: 'tabor', line: feet, loud: 0.34 },
            { by: 'spoons', line: '. . x x . . x . . . x x . x x .', loud: 0.3, pan: 0.45 },
          ],
          close: [
            ...passed(hands, [[[...ANSWER.slice(0, 5), 'C5*3'], ORDERS[4]]], 1.05),
            { by: 'gamba', line: `${drone('D G F')} . ${shift('C3+G3*3', by)}`, loud: 0.55 },
            { by: 'tabor', line: 'X . x . x . x x X . x . x X . .', loud: 0.4 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A tune being handed up out of a flooded cellar, and it hasn’t got wet yet. There are six of them on the steps. Somebody’s counted, and there are seven.',
      band: () => {
        const hands: Hand[] = [
          { by: 'oboe', up: 0, loud: 0.95, pan: -0.45 },
          { by: 'celesta', up: 12, loud: 0.7, pan: 0.4 },
          { by: 'cello', up: -12, loud: 1.05, pan: -0.65 },
          { by: 'kalimba', up: 0, loud: 1.05, pan: 0.6 },
          { by: 'bassClarinet', up: -12, loud: 0.95, pan: 0.15 },
          { by: 'sunk', up: 0, loud: 0.95, pan: -0.2 },
          // Nobody's seen this one arrive.
          { by: 'saw', up: 12, loud: 0.62, pan: 0.75 },
        ];
        const stairs = (list: string) => comp(list, 'b*3 . f*3 .', { low: 'G2' });
        const wet = 'x . . . . x . . . . x . . . x .';
        return {
          step: 0.222,
          bar: 16,
          beat: 2,
          open: [
            ...passed(hands, [[TUNE, ORDERS[0]]], 1.05),
            { by: 'viol', line: stairs('C G'), loud: 0.6 },
            { by: 'drip', line: wet, loud: 0.42, pan: 0.3 },
          ],
          body: [
            ...passed(hands, [
              [TUNE, ORDERS[3]], [FUMBLE, ORDERS[0]], [ANSWER, [2, 3, 6, 4, 1, 0]], [TUNE, ORDERS[1]], [ANSWER, ORDERS[2]],
              [BUCKETS, [2, 4, 0, 5, 1, 3]], [BUCKETS, [1, 5, 3, 6]],
              [TUNE, [4, 6, 2, 0, 5, 3]], [ANSWER, ORDERS[0]], [FUMBLE, [5, 0, 4, 1, 6, 3]],
            ], 0.85),
            { by: 'viol', line: stairs('C G C G D G C G D G F C F G C G D C C G'), loud: 0.5 },
            { by: 'drip', line: wet, loud: 0.32, pan: 0.3 },
            { by: 'frame', line: 'X . . . x . . . X . . x . . x .', loud: 0.36 },
          ],
          close: [
            ...passed(hands, [[[...ANSWER.slice(0, 5), 'C5*3'], [4, 2, 0, 5, 3, 6]]], 1.05),
            { by: 'viol', line: `${stairs('D')} G2*3 . . C3*3`, loud: 0.6 },
          ],
        };
      },
    },
  },
};
