import type { Theme } from '../theme.ts';
import { again, comp, rest, shift, slow } from '../write.ts';

/** It starts with the end of a tune. Then it climbs up to the end of the same tune, three semitones higher. */
const ends = 'E5 D5 C5*4';
const climbs = 'D5 F5 Ab5 Bb5 Ab5 F5';
const cell = `${ends} | ${climbs}`;

/** Four of those and you're back where you were, so it can go up for ever and never get any higher. */
const UP = [0, 3, -6, -3] as const;
const ROUND = 'C Bb7 Eb Db7 Gb E7 A G7';
const round = (bar: (up: number, i: number) => string): string => UP.map(bar).join(' | ');

export const theme: Theme = {
  id: 'chronos',
  motif: `${cell} | ${shift(ends, 3)}`,
  idea: 'It begins with its ending. Every ending turns out to be the start of the same thing a bit higher, and four of those bring you back to where you were, so it’s always just about to finish.',
  cities: {
    normal: {
      how: 'A palm court quintet playing a small waltz. In the middle the cello has it at half the speed, and nobody else slows down.',
      band: () => {
        const waltz = (rhythm: string, more = {}) => comp(ROUND, rhythm, { mid: 'E4', low: 'E2', ...more });
        const half = ROUND.split(' ').map((name) => `${name}:2`).join(' ');
        return {
          step: 0.172,
          bar: 6,
          beat: 3,
          open: [
            { by: 'flute', line: `${cell} | ${shift(cell, 3)}`, loud: 1, pan: -0.25 },
            { by: 'pizz', line: comp('C Bb7 Eb Db7', ". . x' . x' . |", { mid: 'G3' }), loud: 0.62, pan: 0.3 },
            { by: 'upright', line: comp('C Bb7 Eb Db7', "b*2' . . . . |", { low: 'E2' }), loud: 0.8 },
          ],
          body: [
            // Round twice, then once at half the speed, then once with nothing but the endings, then all of them.
            { by: 'flute', line: `${rest(12)} | ${rest(12)} | ${rest(24)} | ${round((up, i) => (i < 2 ? shift(cell, up) : rest(12)))} | ${rest(96)} | ${rest(48)} | ${round((up) => shift(cell, up))}`, loud: 0.72, pan: -0.25 },
            { by: 'clarinet', line: `${round((up, i) => (i > 1 ? shift(cell, up) : `${shift('. . . G4 E4 C4', up)} | ${shift('F4*3 D4*3', up)}`))} | ${round((up, i) => (i > 1 ? shift(cell, up) : `${shift('C4*6 | Bb3*3 D4*3', up)}`))} | ${rest(96)} | ${round((up, i) => `${shift(i % 2 ? ends : 'E4 D4 C4*4', up)} | ${rest(6)}`)} | ${round((up) => shift('C5 B4 G4*4 | Bb4 D5 F5 Ab5 F5 D5', up))}`, loud: 0.62, pan: 0.15 },
            { by: 'cello', line: `${rest(96)} | ${UP.map((up) => slow(shift(cell, up - 12), 2)).join(' | ')} | ${rest(48)} | ${round((up) => shift('G3*6 | F3*3 D3*3', up > 0 ? up - 12 : up))}`, loud: 0.78, pan: 0.2 },
            { by: 'piano', line: `${rest(96)} | ${comp(half, "3 4 5 6 5 4 |", { mid: 'E4' })} ${rest(48)} | ${waltz(". . x' . x' . |", { mid: 'C5' })}`, loud: 0.42, pan: -0.1 },
            { by: 'celesta', line: `${rest(48)} | ${round((up) => `${shift('. . . E6 D6 C6', up > 0 ? up - 12 : up)} | ${rest(6)}`)} | ${rest(96)} | ${round((up, i) => (i % 2 ? rest(12) : `${rest(6)} | ${shift(climbs, up)}`))} | ${rest(48)}`, loud: 0.4, pan: 0.45 },
            { by: 'pizz', line: `${waltz(". . x' . x' . |", { mid: 'G3' })} ${waltz(". . x' . x' . |", { mid: 'G3' })} ${rest(96)} | ${rest(48)} | ${waltz(". . x' . x' . |", { mid: 'G3' })}`, loud: 0.5, pan: 0.3 },
            { by: 'upright', line: `${waltz("b*2' . . . . |")} ${waltz("b*2' . f*2' . |")} ${comp(half, "b*2' . . . . |", { low: 'E2' })} ${waltz("b*2' . . . . |")} ${waltz("b*2' . f*2' . |")}`, loud: 0.72 },
          ],
          close: [
            { by: 'flute', line: `${ends} | B4 D5 F5 G5 F5 D5 | E5*6`, loud: 0.95, pan: -0.25 },
            { by: 'clarinet', line: `C5 B4 G4*4 | G4 B4 D5 F5 D5 B4 | C5*6`, loud: 0.6, pan: 0.15 },
            { by: 'pizz', line: comp('C G7 C', ". . x' . x' . |", { mid: 'G3' }).replace(/\. \. ([^ ]+) \. [^ ]+ \. \|$/, '$1*6'), loud: 0.6, pan: 0.3 },
            { by: 'upright', line: "C3*2' . . . . | G2*2' . . . . | C2*6", loud: 0.8 },
          ],
        };
      },
    },
    future: {
      how: 'A sequencer with no off switch. The endings are played properly, the climbs are sucked in backwards, and a five-note pattern underneath never lines up with any of it.',
      band: () => {
        const wide = (up: number) => slow(shift(cell, up), 2);
        const five = (up: number) => shift('C4 G4 C5 E5 G4 C4 G4 C5 E5 G4 C4 G4 | Bb3 F4 Ab4 D5 F4 Bb3 F4 Ab4 D5 F4 Bb3 F4', up);
        const pump = (up: number) => shift('. . C2*2 . . C2*2 . . C2*2 | . . Bb1*2 . . Bb1*2 . . Bb1*2', up > 0 ? up : up + 12);
        const swell = (up: number) => shift(`${rest(12)} | . . . . . . Bb4*6`, up);
        return {
          step: 0.094,
          bar: 12,
          beat: 4,
          open: [
            { by: 'lead', line: `${wide(0)} | ${wide(3)}`, loud: 0.8, pan: -0.1 },
            { by: 'seq', line: `${rest(24)} | ${five(3)}`, loud: 0.5, pan: 0.35 },
            { by: 'backwards', line: `${swell(0)} | ${swell(3)}`, loud: 0.5 },
            { by: 'boom', line: `${rest(24)} | x . . . x . . . x . . . | x . . . x . . . x . . .`, loud: 0.6 },
          ],
          body: [
            { by: 'lead', line: `${round(wide)} | ${rest(96)} | ${UP.map((up) => slow(shift(cell, up), 4)).join(' | ')} | ${round(wide)}`, loud: 0.52, pan: -0.1 },
            { by: 'crystal', line: `${rest(96)} | ${round(wide)} | ${round((up) => `${shift('E6 D6 C6 .*9', up)} | ${rest(12)}`)} | ${round((up) => `${shift('E6 D6 C6 .*9', up)} | ${rest(12)}`)} | ${rest(96)}`, loud: 0.42, pan: -0.4 },
            { by: 'seq', line: `${round(five)} | ${round(five)} | ${UP.map((up) => shift('C4 G4 C5 E5 G4 C4 G4 C5 E5 G4 C4 G4 | C4 G4 C5 E5 G4 C4 G4 C5 E5 G4 C4 G4 | Bb3 F4 Ab4 D5 F4 Bb3 F4 Ab4 D5 F4 Bb3 F4 | Bb3 F4 Ab4 D5 F4 Bb3 F4 Ab4 D5 F4 Bb3 F4', up)).join(' | ')} | ${round(five)}`, loud: 0.36, pan: 0.35 },
            { by: 'backwards', line: `${round(swell)} | ${round(swell)} | ${UP.map((up) => shift(`${rest(24)} | ${rest(12)} | . . . . . . Bb4*6`, up)).join(' | ')} | ${round(swell)}`, loud: 0.4 },
            { by: 'rubber', line: `${round(pump)} | ${round(pump)} | ${UP.map((up) => shift('C2*20 .*4 | Bb1*20 .*4', up > 0 ? up : up + 12)).join(' | ')} | ${round(pump)}`, loud: 0.62 },
            { by: 'boom', line: `${again('x . . . x . . . x . . . |', 16)} ${again(`x ${rest(11)} | ${rest(12)} |`, 8)} ${again('x . . . x . . . x . . . |', 8)}`.replace(/\|\s*$/, ''), loud: 0.6 },
            { by: 'chip', line: `${rest(96)} | ${again('. . x . . . x . . . x x |', 32)}`.replace(/\|\s*$/, ''), loud: 0.32, pan: 0.2 },
          ],
          close: [
            { by: 'lead', line: `${slow(ends, 2)} | ${slow('B4 D5 F5 G5 F5 D5', 2)} | E5*12`, loud: 0.75, pan: -0.1 },
            { by: 'seq', line: 'C4 G4 C5 E5 G4 C4 G4 C5 E5 G4 C4 G4 | B3 F4 G4 D5 F4 B3 F4 G4 D5 F4 B3 F4 | C4*12', loud: 0.45, pan: 0.35 },
            { by: 'backwards', line: `${rest(12)} | . . . . . . G4*6 | ${rest(12)}`, loud: 0.55 },
            { by: 'rubber', line: `. . C2*2 . . C2*2 . . C2*2 | . . G1*2 . . G1*2 . . G1*2 | C2*12`, loud: 0.65 },
            { by: 'boom', line: `x . . . x . . . x . . . | x . . . x . . . x . . . | x ${rest(11)}`, loud: 0.6 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Handbells and a round dance in a square where it’s been noon for a while. The ringers swap two of the bells every time round, which is how bells go on for three hours.',
      band: () => {
        // Ringing the changes: each climb has the same notes with one pair swapped.
        const changes = ['D5 F5 Ab5 Bb5 Ab5 F5', 'F5 D5 Ab5 Bb5 Ab5 F5', 'D5 Ab5 F5 Bb5 Ab5 F5', 'D5 F5 Bb5 Ab5 F5 Ab5'];
        const dance = (rhythm: string, more = {}) => comp(ROUND, rhythm, { mid: 'E4', low: 'C2', ...more });
        return {
          step: 0.205,
          bar: 6,
          beat: 3,
          open: [
            { by: 'handbell', line: `${cell} | ${shift(cell, 3)}`, loud: 1, pan: -0.2 },
            { by: 'viols', line: 'C3+G3+E4*6, | Bb2+F3+D4*6, | Eb3+G3+Eb4*6, | Db3+F3+B3*6,', loud: 0.5 },
            { by: 'tabor', line: `${rest(12)} | X . . x . x | X . x x . x`, loud: 0.5 },
          ],
          body: [
            { by: 'handbell', line: `${round((up, i) => `${shift(ends, up)} | ${shift(changes[i] as string, up)}`)} | ${round((up) => `${shift('E5*3 C5*3', up)} | ${rest(6)}`)} | ${round((up, i) => `${shift(ends, up)} | ${shift(changes[(i + 2) % 4] as string, up)}`)} | ${round((up) => `${shift('C5*6', up)} | ${rest(6)}`)} | ${round((up) => shift(cell, up))}`, loud: 0.62, pan: -0.2 },
            { by: 'recorder', line: `${rest(48)} | ${round((up) => shift("F5^E5 D5 C5*4 | D5 F5 Ab5 Bb5 Ab5 F5", up))} | ${rest(48)} | ${round((up, i) => (i % 2 ? rest(12) : shift(cell, up)))} | ${round((up) => shift('G5 F5 E5*4 | F5 Ab5 Bb5 D6 Bb5 Ab5', up > 0 ? up - 12 : up))}`, loud: 0.62, pan: 0.25 },
            { by: 'shawm', line: `${rest(144)} | ${round((up, i) => (i % 2 ? shift(cell, up) : rest(12)))} | ${rest(48)}`, loud: 0.5, pan: 0.05 },
            { by: 'psaltery', line: `${rest(48)} | ${dance(". . x' . 3 2 |")} ${dance(". . x' . 3 2 |")} ${dance("b 1 2 3 2 1 |", { low: 'C3' })} ${dance("b 1 2 3 2 1 |", { low: 'C3' })}`.replace(/\|\s*$/, ''), loud: 0.42, pan: 0.4 },
            { by: 'viols', line: again(dance('x*6, |', { mid: 'G3' }), 5).replace(/\|\s*$/, ''), loud: 0.36 },
            { by: 'gamba', line: again(dance("b*3 f*3 |"), 5).replace(/\|\s*$/, ''), loud: 0.6, pan: 0.1 },
            { by: 'tabor', line: `${again('X . . x . x | X . x x . x |', 4)} ${again('X . x x . x | X . x x x x |', 12)} ${again('X . . x . . | X . . x . x |', 4)}`.replace(/\|\s*$/, ''), loud: 0.42 },
            { by: 'zills', line: `${rest(48)} | ${again('. . x . . x |', 24)} ${rest(48)}`, loud: 0.22, pan: -0.4 },
          ],
          close: [
            { by: 'handbell', line: `${ends} | B4 D5 F5 G5 F5 D5 | E5+C5*6`, loud: 0.95, pan: -0.2 },
            { by: 'recorder', line: `G5 F5 E5*4 | D5 F5 G5 B5 G5 F5 | G5*6`, loud: 0.55, pan: 0.25 },
            { by: 'viols', line: 'C3+G3+E4*6 | B2+G3+D4+F4*6 | C3+G3+C4+E4*6', loud: 0.5 },
            { by: 'gamba', line: 'C3*3 G2*3 | G2*3 G2*3 | C2*6', loud: 0.65, pan: 0.1 },
            { by: 'tabor', line: 'X . x x . x | X . x x x x | X . . . . .', loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'The end of a tune, coming up the steps out of the sea. It gets to the top, has a look round, and it’s at the bottom with its shoes wet.',
      band: () => {
        const sway = (rhythm: string, more = {}) => comp(ROUND, rhythm, { mid: 'E4', low: 'C2', ...more }).replace(/ \|$/, '');
        const reeds = sway('x*6, |', { mid: 'G3' });
        return {
          step: 0.21,
          bar: 6,
          beat: 3,
          open: [
            { by: 'celesta', line: `${cell} | ${shift(cell, 3)}`, loud: 1.05, pan: -0.15 },
            { by: 'harmonium', line: 'C3+G3+E4*6, | Bb2+F3+D4*6, | Eb3+Bb3+G4*6, | Db3+Ab3+F4*6,', loud: 0.5, pan: 0.15 },
            { by: 'clock', line: 'x . . x . .', loud: 0.5, pan: 0.4 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.45, pan: -0.35 },
          ],
          body: [
            { by: 'celesta', line: `${round((up) => shift(cell, up))} | ${round((up) => `${shift('E5*3 C5*3', up)} | ${rest(6)}`)} | ${round((up) => shift(cell, up))} | ${round((up) => `${shift('C5*6', up)} | ${rest(6)}`)} | ${round((up) => shift(cell, up))}`, loud: 0.7, pan: -0.15 },
            { by: 'clarinet', line: `${rest(48)} | ${round((up) => shift('F5^E5 D5 C5*4 | D5 F5 Ab5 Bb5 Ab5 F5', up))} | ${rest(48)} | ${round((up, i) => (i % 2 ? rest(12) : shift(cell, up)))} | ${rest(48)}`, loud: 0.62, pan: 0.25 },
            // It's already up there, waiting for itself.
            { by: 'saw', line: `${rest(144)} | ${round((up, i) => (i % 2 ? shift(cell, up) : rest(12)))} | ${round((up) => shift('E5*6 | F5*6~', up > 0 ? up - 12 : up))}`, loud: 0.42, pan: 0.05 },
            { by: 'harmonium', line: again(`${reeds} |`, 5).replace(/ \|$/, ''), loud: 0.36, pan: 0.15 },
            { by: 'sunk', line: `${rest(96)} | ${sway('b 1 2 3 2 1 |', { low: 'C3' })} | ${sway('b 1 2 3 2 1 |', { low: 'C3' })} | ${rest(48)}`, loud: 0.45, pan: 0.4 },
            { by: 'viol', line: again(`${sway('b*3 f*3 |')} |`, 5).replace(/ \|$/, ''), loud: 0.52 },
            { by: 'clock', line: 'x . . x . .', loud: 0.36, pan: 0.4 },
            { by: 'tide', line: `x ${rest(47)}`, loud: 0.36, pan: -0.35 },
          ],
          close: [
            { by: 'celesta', line: `${ends} | B4 D5 F5 G5 F5 D5 | C5+E5*6`, loud: 1, pan: -0.15 },
            { by: 'clarinet', line: 'G5 F5 E5*4 | D5 F5 G5 B5 G5 F5 | E5*6', loud: 0.55, pan: 0.25 },
            { by: 'harmonium', line: 'C3+G3+E4*6, | B2+G3+D4+F4*6, | C3+G3+E4*6,', loud: 0.5, pan: 0.15 },
            { by: 'viol', line: 'C3*3 G2*3 | G2*6 | C2*6', loud: 0.55 },
            { by: 'clock', line: 'x . . x . . | x . . x . . | x . . . . .', loud: 0.5, pan: 0.4 },
          ],
        };
      },
    },
  },
};
