import type { Theme } from '../theme.ts';
import { again, rest, shift } from '../write.ts';

/** Eight of them, all the same. */
const ROW = ['C4', 'E4', 'D4', 'G4', 'E4', 'A4', 'G4', 'B4'] as const;

/** Every note as long and as loud as the last, with a hole where one of them's gone wrong. */
const straight = (wrong: number, by = 0): string => shift(ROW.map((note, i) => (i === wrong ? '.' : `${note}'`)).join(' '), by);
/** The one that's gone wrong, which goes on for as long as it likes. */
const lovely = (wrong: number, by = 0, long = 3): string => {
  const left = 8 - wrong;
  const sings = Math.min(long, left);
  return `${wrong ? `${rest(wrong)} ` : ''}${shift(ROW[wrong] as string, by)}*${sings}${left > sings ? ` ${rest(left - sings)}` : ''}`;
};
/** And whatever the rest of the band makes of that. */
const company = (wrong: number, chord: string, long = 3): string => {
  const left = 8 - wrong;
  const sings = Math.min(long, left);
  return `${wrong ? `${rest(wrong)} ` : ''}${chord}*${sings},${left > sings ? ` ${rest(left - sings)}` : ''}`;
};

/** Which one it is each time, how far it's moved, and the chord that turns up with it. */
type Round = readonly [wrong: number, by: number, chord: string];

const lines = (rounds: readonly Round[]) => ({
  row: (up = 0) => rounds.map(([wrong, by]) => straight(wrong, by + up)).join(' | '),
  warm: (up = 0) => rounds.map(([wrong, by]) => lovely(wrong, by + up)).join(' | '),
  chords: () => rounds.map(([wrong, , chord]) => company(wrong, chord)).join(' | '),
});

export const theme: Theme = {
  id: 'cabby',
  motif: ROW.join(' '),
  idea: 'Every note’s exactly as long and as loud as the last, except for one that comes out warm. Next time round it’s been corrected, and it’s happened to a different one.',
  cities: {
    normal: {
      how: 'Plucked strings doing as they’re told, and a clock. The one that goes wrong is a cello, and some other strings lean in to look.',
      band: () => {
        const opening = lines([[5, 0, 'F3+C4+E4'], [2, 0, 'B3+F4+G4']]);
        const rounds: Round[] = [
          [6, 0, 'E3+B3+D4'], [1, 0, 'C3+G3+B3'], [4, 0, 'A3+C4+G4'], [3, 0, 'E3+B3+C4'],
          [5, 5, 'Bb3+F4+A4'], [0, 5, 'D3+A3+C4'], [7, 0, 'G3+D4+F4'], [2, 0, 'Bb3+F4+A4'],
          [5, -3, 'D3+A3+C#4'], [3, -3, 'C#3+G#3+B3'], [6, 2, 'F#3+C#4+E4'], [1, 2, 'D3+A3+C#4'],
          [4, 0, 'C3+G3+B3'], [2, 0, 'G3+B3+F4'], [5, 0, 'F3+C4+E4'], [3, 0, 'E3+C4+D4'],
          [6, 0, 'E3+C4+D4'], [7, 0, 'G3+D4+F4'], [0, 0, 'F3+A3+E4'], [4, 0, 'A3+C4+D4'],
        ];
        const it = lines(rounds);
        const bass = 'C3 C3 A2 C3 F2 D3 G2 Bb2 D3 A2 D3 D3 C3 G2 F2 C3 E3 G2 F2 G2'.split(' ').map((note) => `${note}' ${rest(7)}`).join(' | ');
        return {
          step: 0.242,
          bar: 8,
          beat: 1,
          open: [
            { by: 'pizz', line: opening.row(), loud: 1, pan: -0.1 },
            { by: 'cello', line: opening.warm(), loud: 1.05, pan: 0.1 },
            { by: 'strings', line: opening.chords(), loud: 0.45 },
            { by: 'clock', line: 'x', loud: 0.35, pan: 0.3 },
          ],
          body: [
            { by: 'pizz', line: it.row(), loud: 0.85, pan: -0.1 },
            { by: 'cello', line: it.warm(), loud: 0.9, pan: 0.1 },
            { by: 'strings', line: it.chords(), loud: 0.4 },
            { by: 'upright', line: bass, loud: 0.75 },
            { by: 'clock', line: 'x', loud: 0.28, pan: 0.3 },
            // Somebody hums along with a few of them, and is told.
            { by: 'clarinet', line: `${rest(64)} | ${lovely(5, 6, 3)} | ${lovely(3, 9, 4)} | ${lovely(6, 9, 2)} | ${lovely(1, 9, 5)} | ${rest(64)}`, loud: 0.45, pan: -0.3 },
          ],
          close: [
            { by: 'pizz', line: `${straight(5)} | ${rest(8)}`, loud: 1, pan: -0.1 },
            { by: 'cello', line: `${lovely(5)} | C4*8,`, loud: 1, pan: 0.1 },
            { by: 'strings', line: `${company(5, 'F3+C4+E4')} | E3+G3+A3+D4*8,`, loud: 0.45 },
            { by: 'upright', line: `G2' ${rest(7)} | C2*8`, loud: 0.8 },
            { by: 'clock', line: `x x x x x x x x | x ${rest(7)}`, loud: 0.35, pan: 0.3 },
          ],
        };
      },
    },
    future: {
      how: 'A diagnostic, running. Everything’s nominal, everything’s nominal, somebody’s singing, everything’s nominal.',
      band: () => {
        const twice = (line: string) => line.split(' ').map((note) => (note === '|' ? note : `${note} .`)).join(' ');
        const slowly = (line: string) => line.replace(/\*(\d+)/g, (_, n) => `*${Number(n) * 2}`);
        const opening = lines([[3, 0, 'C4+E4+B4'], [6, 0, 'A3+E4+C5']]);
        const rounds: Round[] = [
          [1, 0, 'C4+G4+B4'], [5, 0, 'F3+C4+E4'], [2, 0, 'G3+B3+F4'], [7, 0, 'E4+G4+D5'],
          [4, 3, 'Eb4+G4+D5'], [0, 3, 'C4+Eb4+G4'], [6, 3, 'F4+Ab4+Eb5'], [3, 0, 'D4+G4+C5'],
          [5, 0, 'F4+A4+E5'], [2, -4, 'Ab3+C4+G4'], [6, -4, 'C4+Eb4+Bb4'], [1, -4, 'Ab3+Eb4+G4'],
          [7, 0, 'G4+B4+D5'], [4, 0, 'A3+C4+G4'], [0, 0, 'F3+A3+E4'], [2, 0, 'Bb3+D4+A4'],
        ];
        const it = lines(rounds);
        const low = 'C2 F1 G1 C2 Eb2 C2 F1 G1 F1 Ab1 Ab1 Ab1 G1 A1 F1 G1'.split(' ');
        return {
          step: 0.134,
          bar: 16,
          beat: 2,
          open: [
            { by: 'blip', line: twice(opening.row(12)), loud: 1 },
            { by: 'oohs', line: slowly(opening.warm(12)), loud: 0.95, wet: 0.7 },
            { by: 'warm', line: slowly(opening.chords()), loud: 0.5 },
            { by: 'chip', line: 'x . x . x . x . x . x . x . x .', loud: 0.36, pan: 0.3 },
          ],
          body: [
            { by: 'blip', line: twice(it.row(12)), loud: 0.85 },
            { by: 'seq', line: `${rest(128)} | ${twice(lines(rounds.slice(8)).row())}`, loud: 0.3, pan: -0.4 },
            { by: 'oohs', line: slowly(it.warm(12)), loud: 0.82, wet: 0.7 },
            { by: 'warm', line: slowly(it.chords()), loud: 0.44 },
            { by: 'sub', line: low.map((note) => `${note}*3' ${rest(5)} ${note}*2' ${rest(6)}`).join(' | '), loud: 0.6 },
            { by: 'boom', line: `${rest(64)} | ${again('x . . . . . . . . . . . . . . . |', 12)}`, loud: 0.46 },
            { by: 'chip', line: 'x . x . x . x . x . x . x . x .', loud: 0.28, pan: 0.3 },
            { by: 'servo', line: `. . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . x .`, loud: 0.26, pan: -0.3 },
          ],
          close: [
            { by: 'blip', line: `${twice(straight(5, 12))} | ${rest(16)}`, loud: 1 },
            { by: 'oohs', line: `${slowly(lovely(5, 12))} | C5*16`, loud: 0.95, wet: 0.7 },
            { by: 'warm', line: `${slowly(company(5, 'F3+C4+E4'))} | C4+E4+G4*16,`, loud: 0.5 },
            { by: 'sub', line: `G1*3' ${rest(5)} G1*2' ${rest(6)} | C2*16`, loud: 0.65 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A clockwork coachman. Somebody wound him up, and somebody else, a long time ago, left something else in there.',
      band: () => {
        const opening = lines([[2, 2, 'F#3+A3+E4'], [5, 2, 'G3+B3+F#4']]);
        const rounds: Round[] = [
          [6, 2, 'F#3+A3+E4'], [3, 2, 'D3+A3+C#4'], [0, 2, 'G3+B3+F#4'], [4, 2, 'B3+D4+A4'],
          [7, 2, 'A3+E4+G4'], [1, 2, 'D3+F#3+C#4'], [5, 2, 'G3+B3+D4'], [2, 2, 'E3+B3+D4'],
          [4, 7, 'E3+B3+D4'], [0, 7, 'C4+E4+B4'], [6, 7, 'B3+D4+F#4'], [3, 7, 'G3+B3+F#4'],
          [5, 0, 'F3+C4+E4'], [1, 0, 'C3+G3+B3'], [7, 2, 'A3+C#4+E4'], [2, 2, 'A3+C#4+G4'],
        ];
        const it = lines(rounds);
        return {
          step: 0.268,
          bar: 8,
          beat: 1,
          open: [
            { by: 'musicBox', line: opening.row(12), loud: 1, pan: 0.1 },
            { by: 'fiddle', line: opening.warm(), loud: 0.95, pan: -0.1 },
            { by: 'viols', line: opening.chords(), loud: 0.5 },
            { by: 'clock', line: 'x . x .', loud: 0.4, pan: -0.3 },
          ],
          body: [
            { by: 'musicBox', line: it.row(12), loud: 0.85, pan: 0.1 },
            { by: 'fiddle', line: it.warm(), loud: 0.78, pan: -0.1 },
            { by: 'viols', line: it.chords(), loud: 0.44 },
            { by: 'psaltery', line: `${rest(64)} | ${lines(rounds.slice(8)).row()}`, loud: 0.34, pan: 0.4 },
            { by: 'viol', line: 'D3 F#2 G2 B2 A2 D3 G2 E2 E2 C3 B2 G2 F2 C3 A2 A2'.split(' ').map((note) => `${note} ${rest(7)}`).join(' | '), loud: 0.6 },
            { by: 'clock', line: 'x . x .', loud: 0.3, pan: -0.3 },
            // The key in his back.
            { by: 'servo', line: `${rest(60)} x x x . | ${rest(64)}`, loud: 0.22, pan: -0.4 },
          ],
          close: [
            { by: 'musicBox', line: `${straight(5, 14)} | ${rest(8)}`, loud: 1, pan: 0.1 },
            { by: 'fiddle', line: `${lovely(5, 2)} | D4*8`, loud: 0.95, pan: -0.1 },
            { by: 'viols', line: `${company(5, 'G3+B3+E4')} | F#3+A3+E4*8,`, loud: 0.5 },
            { by: 'viol', line: `A2 ${rest(7)} | D2+D3*8`, loud: 0.65 },
            { by: 'clock', line: `x . x . x . x . | x ${rest(7)}`, loud: 0.4, pan: -0.3 },
          ],
        };
      },
    },
    eldritch: {
      how: 'It’s been told to take no notice of the water. Everything’s nominal, everything’s nominal, one of the notes is wet, everything’s nominal.',
      band: () => {
        const opening = lines([[2, 0, 'G3+B3+F4'], [5, 0, 'F3+C4+E4']]);
        const rounds: Round[] = [
          [5, 0, 'F3+C4+E4'], [1, 0, 'A3+C4+G4'], [7, 0, 'E3+G3+D4'], [2, 0, 'G3+B3+F4'],
          [4, 3, 'Ab3+C4+Eb4'], [0, 3, 'C4+G4+Bb4'], [6, 0, 'E3+B3+D4'], [3, 0, 'C3+E3+B3'],
          [1, -4, 'F3+Ab3+Eb4'], [5, -4, 'Db3+Ab3+C4'], [7, 0, 'G3+D4+E4'], [4, 0, 'A3+C4+G4'],
          [0, 0, 'F3+A3+E4'], [6, 0, 'C4+E4+B4'], [3, 0, 'B3+D4+F4'], [5, 0, 'D3+F3+C4'],
        ];
        const it = lines(rounds);
        return {
          step: 0.27,
          bar: 8,
          beat: 1,
          open: [
            { by: 'kalimba', line: opening.row(12), loud: 1.1, pan: 0.1 },
            { by: 'saw', line: opening.warm(), loud: 0.85, pan: -0.1 },
            { by: 'glassy', line: opening.chords(), loud: 0.5 },
            { by: 'drip', line: '. . x .', loud: 0.4, pan: -0.3 },
          ],
          body: [
            { by: 'kalimba', line: it.row(12), loud: 0.95, pan: 0.1 },
            { by: 'saw', line: it.warm(), loud: 0.7, pan: -0.1 },
            { by: 'glassy', line: it.chords(), loud: 0.44 },
            { by: 'viol', line: 'F2 A2 E2 G2 Ab2 C3 E2 C3 F2 Db3 G2 A2 F2 C3 G2 D3'.split(' ').map((note) => `${note}*4, ${rest(4)}`).join(' | '), loud: 0.6 },
            { by: 'drip', line: '. . x .', loud: 0.3, pan: -0.3 },
            { by: 'tide', line: `${rest(64)} | x ${rest(31)} | x ${rest(31)}`, loud: 0.3, pan: 0.35 },
          ],
          close: [
            { by: 'kalimba', line: `${straight(5, 12)} | ${rest(8)}`, loud: 1.1, pan: 0.1 },
            { by: 'saw', line: `${lovely(5)} | C4*8~`, loud: 0.85, pan: -0.1 },
            { by: 'glassy', line: `${company(5, 'F3+C4+D4')} | E3+G3+C4*8,`, loud: 0.5 },
            { by: 'viol', line: `G2 ${rest(7)} | C2+C3*8`, loud: 0.65 },
            { by: 'drip', line: `. . x . . . x . | . . . . x . . .`, loud: 0.4, pan: -0.3 },
          ],
        };
      },
    },
  },
};
