import type { Theme } from '../theme.ts';
import { again, rest, shift } from '../write.ts';

/** Seven notes in a bar that's got room for eight. */
const agenda = "G4' D5' B4' E5' D5' A4' G4' .";
/** The other items. */
const second = "A4' E5' C5' F#5' E5' B4' A4' .";
const third = "B4' F#5' D5' G5' F#5' D5' B4' .";
const fourth = "C5' E5' D5' A4' B4' F#4' G4' .";
const ITEMS = [agenda, second, third, fourth];
/** She's finished. This is what she does until everybody else has. */
const waiting = rest(8);

export const theme: Theme = {
  id: 'tanaka',
  motif: agenda,
  idea: 'A neat, closed little phrase that’s always finished a beat before it needs to be. Then it waits, with its hands folded, for everybody else to get to the end.',
  cities: {
    normal: {
      how: 'A flute and a glockenspiel at the head of a long table. The brass have got the wrong page, and they get there.',
      band: () => {
        const minutes = ITEMS.map((item) => `${item} | ${waiting}`).join(' | ');
        const above = (line: string) => shift(line, 12);
        /** Two chords for each of hers. The second's a beat late, and then so's the apology. */
        const late = (chords: readonly (readonly [string, string])[]) => chords.map(([one, two]) => `. ${one}*2, . ${one}*2, . . | ${two}*3, . . ${two}' ${two}' .`).join(' | ');
        const A = [['B2+D3+G3', 'B2+D3+G3'], ['C3+E3+A3', 'C3+F#3+A3'], ['D3+G3+B3', 'C3+E3+G3'], ['C3+E3+A3', 'B2+D3+G3']] as const;
        const oom = (notes: string) => notes.split(' ').map((note, i) => (i % 2 ? `${note}*3' . . . ${shift(note, -5)}' .` : `. ${note}*2' . . ${shift(note, 7)}' . .`)).join(' | ');
        return {
          step: 0.219,
          bar: 8,
          beat: 2,
          open: [
            { by: 'flute', line: `${above(agenda)} | ${waiting}`, loud: 0.95, pan: -0.1 },
            { by: 'glock', line: `${shift(agenda, 12)} | ${waiting}`, loud: 0.62, pan: 0.15 },
            { by: 'trombone', line: '. G3*2, . G3*2, . . | G3*3, . . G3\' G3\' .', loud: 0.62, pan: 0.35 },
            { by: 'horn', line: '. B3+D4*2, . B3+D4*2, . . | B3+D4*3, . . B3+D4\' B3+D4\' .', loud: 0.5, pan: -0.35 },
            { by: 'tuba', line: oom('G2 G2'), loud: 0.75 },
          ],
          body: [
            { by: 'flute', line: `${above(minutes)} | ${rest(32)} | ${above(`${agenda} | ${waiting} | ${third} | ${waiting}`)} | ${above(minutes)}`, loud: 0.76, pan: -0.1 },
            { by: 'glock', line: `${shift(minutes, 12)} | ${rest(16)} | . . . . . . G6' G6' | . . . . . . G6' G6' | ${shift(`${agenda} | ${waiting} | ${third} | ${waiting}`, 12)} | ${shift(minutes, 12)}`, loud: 0.45, pan: 0.15 },
            // Any other business. It goes on a bit.
            { by: 'clarinet', line: `${rest(64)} | E4*2, G4, A4*3, G4*2, | E4*2, D4, E4*4, . | C4*2, E4, G4*3, E4*2, | D4*7, . | ${rest(96)}`, loud: 0.6, pan: 0.3 },
            { by: 'horn', line: `${late(A)} | ${rest(32)} | ${late([A[0], A[2]])} | ${late(A)}`, loud: 0.36, pan: -0.35 },
            { by: 'trombone', line: `${late([['G3', 'G3'], ['A3', 'D3'], ['B3', 'G3'], ['A3', 'G3']])} | C3*8, | A2*8, | C3*8, | D3*8, | ${late([['G3', 'G3'], ['B3', 'G3']])} | ${late([['G3', 'G3'], ['A3', 'D3'], ['B3', 'G3'], ['A3', 'G3']])}`, loud: 0.42, pan: 0.35 },
            { by: 'tuba', line: `${oom('G2 G2 A2 D2 G2 C2 D2 G2')} | C2*3' . . G2' . . | A1*3' . . E2' . . | C2*3' . . G2' . . | D2*3' . . A2' . . | ${oom('G2 G2 G2 C2')} | ${oom('G2 G2 A2 D2 G2 C2 D2 G2')}`, loud: 0.6 },
            { by: 'brush', line: 'x . X x x . X .', loud: 0.3, pan: 0.1 },
          ],
          close: [
            { by: 'flute', line: `${above(agenda)} | ${waiting}`, loud: 0.95, pan: -0.1 },
            { by: 'glock', line: `${shift(agenda, 12)} | ${waiting}`, loud: 0.62, pan: 0.15 },
            { by: 'horn', line: `. C4+F#4*2, . C4+F#4*2, . . | B3+D4*8,`, loud: 0.5, pan: -0.35 },
            { by: 'trombone', line: '. A3*2, . D3*2, . . | G3*8,', loud: 0.6, pan: 0.35 },
            { by: 'tuba', line: ". D2*2' . . A2' . . | G2*8", loud: 0.75 },
          ],
        };
      },
    },
    future: {
      how: 'A lift that arrives before you’ve pressed anything. The rest of the building’s still finding its shoes.',
      band: () => {
        const crisp = (line: string) => line.replace(/'/g, '');
        const items = (up: number) => ITEMS.map((item) => `${shift(item, up)} | ${waiting}`).join(' | ');
        const slouch = (chords: string) => chords.split(' ').map((chord, i) => (i % 2 ? `${chord}*5 . . .` : `. . ${chord}*4 . .`)).join(' | ');
        const low = (notes: string) => notes.split(' ').map((note, i) => (i % 2 ? `${note}*3 . . ${note}' . ${note}'` : `. . ${note}*3 . . .`)).join(' | ');
        return {
          step: 0.207,
          bar: 8,
          beat: 2,
          open: [
            { by: 'crystal', line: `${shift(crisp(agenda), 12)} | ${waiting}`, loud: 1.05 },
            { by: 'knock', line: `${agenda} | ${waiting}`, loud: 0.62, pan: 0.2 },
            { by: 'brassy', line: slouch('G3+B3+D4 G3+B3+D4'), loud: 0.5, pan: -0.2 },
            { by: 'rubber', line: low('G1 G1'), loud: 0.75 },
            { by: 'clock', line: '. . . . . . . . | . . . . x . x .', loud: 0.6, pan: 0.4 },
          ],
          body: [
            { by: 'crystal', line: `${crisp(items(12))} | ${rest(32)} | ${crisp(items(12))} | ${rest(16)}`, loud: 0.8 },
            { by: 'knock', line: `${items(0)} | ${rest(32)} | ${items(0)} | ${rest(16)}`, loud: 0.45, pan: 0.2 },
            { by: 'brassy', line: slouch('G3+B3+D4 G3+B3+D4 G3+C4+E4 F#3+A3+D4 G3+B3+E4 G3+C4+E4 F#3+A3+D4 G3+B3+D4 E3+A3+C4 E3+A3+C4 F#3+A3+D4 F#3+C4+D4 G3+B3+D4 G3+B3+D4 G3+C4+E4 F#3+A3+D4 G3+B3+E4 G3+C4+E4 F#3+A3+D4 G3+B3+D4 G3+B3+D4 G3+B3+D4'), loud: 0.36, pan: -0.2 },
            { by: 'pulse', line: `${rest(64)} | C5*3 A4*3 E4*2 | A4*6 . . | D5*3 C5*3 A4*2 | F#4*6 . . | ${rest(80)}`, loud: 0.42, pan: 0.1 },
            { by: 'rubber', line: low('G1 G1 C2 D2 E2 C2 D2 G1 A1 A1 D2 D2 G1 G1 C2 D2 E2 C2 D2 G1 G1 G1'), loud: 0.6 },
            // Tapping, but only while she's waiting.
            { by: 'clock', line: `${again(`${rest(8)} | . . . . x . x . |`, 4)} ${rest(32)} | ${again(`${rest(8)} | . . . . x . x . |`, 4)} x . x . x . x . | x . x . x . x .`, loud: 0.42, pan: 0.4 },
            { by: 'thump', line: 'x . . . x . . .', loud: 0.45 },
            { by: 'hush', line: '. . x . . . x .', loud: 0.36, pan: -0.3 },
          ],
          close: [
            { by: 'crystal', line: `${shift(crisp(agenda), 12)} | ${waiting}`, loud: 1.05 },
            { by: 'knock', line: `${agenda} | ${waiting}`, loud: 0.62, pan: 0.2 },
            { by: 'brassy', line: '. . F#3+C4+D4*5 . | G3+B3+D4*8', loud: 0.5, pan: -0.2 },
            { by: 'rubber', line: '. . D2*5 . | G1*8', loud: 0.75 },
          ],
        };
      },
    },
    fantasy: {
      how: 'The queen’s household accounts, on a cittern. Six monks on the benches, a page behind, all of them hurrying in a dignified way.',
      band: () => {
        const down = (line: string) => shift(line, -4);
        const items = down(ITEMS.map((item) => `${item} | ${waiting}`).join(' | '));
        const monks = (notes: string) => down(notes.split(' ').map((note, i) => (i % 2 ? `${note}*5, . . .` : `. ${note}*3, ${note}*2, . .`)).join(' | '));
        return {
          step: 0.234,
          bar: 8,
          beat: 2,
          open: [
            { by: 'cittern', line: `${down(agenda)} | ${waiting}`, loud: 1.1, pan: 0.1 },
            { by: 'recorder', line: `${down(shift(agenda, 12))} | ${waiting}`, loud: 0.7, pan: -0.15 },
            { by: 'men', line: monks('G2+B2+D3 G2+D3+G3'), loud: 0.62 },
            { by: 'bassoon', line: down("G2*2' . . D3*2' . . | G2*3' . . D2' G2' ."), loud: 0.55, pan: -0.3 },
          ],
          body: [
            { by: 'cittern', line: `${items} | ${rest(32)} | ${items}`, loud: 0.85, pan: 0.1 },
            { by: 'recorder', line: `${rest(64)} | ${down("E5*2' D5' C5*2' B4' A4*2' | . . . . . . . . | D5*2' C5' B4*2' A4' F#4*2' | . . . . . . . .")} | ${shift(items, 12)}`, loud: 0.56, pan: -0.15 },
            { by: 'men', line: monks('G2+B2+D3 G2+D3+G3 A2+C3+E3 A2+D3+F#3 G2+B2+D3 G2+C3+E3 A2+D3+F#3 G2+B2+D3 A2+C3+E3 A2+E3+A3 A2+D3+F#3 D3+F#3+A3 G2+B2+D3 G2+D3+G3 A2+C3+E3 A2+D3+F#3 G2+B2+D3 G2+C3+E3 A2+D3+F#3 G2+D3+G3'), loud: 0.52 },
            { by: 'bassoon', line: down(['G2', 'G2', 'A2', 'D2', 'G2', 'C3', 'D3', 'G2', 'A2', 'A2', 'D2', 'D2', 'G2', 'G2', 'A2', 'D2', 'G2', 'C3', 'D3', 'G2'].map((note, i) => (i % 2 ? `${note}*3' . . ${shift(note, 7)}' ${note}' .` : `${note}*2' . . ${shift(note, 7)}*2' . .`)).join(' | ')), loud: 0.46, pan: -0.3 },
            { by: 'finger', line: `${rest(8)} | . . . . x . x x`, loud: 0.42, pan: 0.35 },
            { by: 'frame', line: 'X . . . x . . .', loud: 0.36 },
          ],
          close: [
            { by: 'cittern', line: `${down(agenda)} | ${waiting}`, loud: 1.1, pan: 0.1 },
            { by: 'recorder', line: `${down(shift(agenda, 12))} | ${waiting}`, loud: 0.7, pan: -0.15 },
            { by: 'men', line: down('. A2+D3+F#3*3, A2+D3+F#3*2, . . | G2+B2+D3+G3*8,'), loud: 0.65 },
            { by: 'bassoon', line: down("D3*2' . . D2*2' . . | G2*8,"), loud: 0.55, pan: -0.3 },
          ],
        };
      },
    },
    eldritch: {
      how: 'She’s at the bottom of the page before the clock’s cleared its throat. The tide’s a bar behind, and it’s brought a note from its mother.',
      band: () => {
        const items = ITEMS.map((item) => `${item} | ${waiting}`).join(' | ');
        const late = (notes: string) => notes.split(' ').map((note, i) => (i % 2 ? `${note}*3, . ${note}*3, .` : rest(8))).join(' | ');
        const low = (notes: string) => notes.split(' ').map((note, i) => (i % 2 ? `${note}*3' . . ${shift(note, 7)}' ${note}' .` : `${note}*2' . . ${shift(note, 7)}*2' . .`)).join(' | ');
        return {
          step: 0.236,
          bar: 8,
          beat: 2,
          open: [
            { by: 'pizz', line: `${agenda} | ${waiting}`, loud: 1.1, pan: 0.1 },
            { by: 'clarinet', line: `${agenda} | ${waiting}`, loud: 0.62, pan: -0.15 },
            { by: 'harmonium', line: `${rest(8)} | D3+G3+B3*3, . D3+G3+B3*3, .`, loud: 0.62 },
            { by: 'bassoon', line: low('G2 G2'), loud: 0.5, pan: -0.3 },
            { by: 'tide', line: `${rest(8)} | x ${rest(7)}`, loud: 0.55, pan: 0.35 },
          ],
          body: [
            { by: 'pizz', line: `${items} | ${rest(32)} | ${items}`, loud: 0.85, pan: 0.1 },
            { by: 'clarinet', line: `${items} | E5*3, D5 C5*2, B4*2, | A4*7, . | D5*3, C5 B4*2, A4*2, | G4*7, . | ${items}`, loud: 0.5, pan: -0.15 },
            { by: 'harmonium', line: `${late('G2 D3+G3+B3 A2 C3+F#3+A3 G2 D3+G3+B3 C3 D3+G3+B3')} | C3+E3+A3*7, . | C3+F#3+A3*7, . | D3+G3+B3*7, . | D3+G3+B3*7, . | ${late('G2 D3+G3+B3 A2 C3+F#3+A3 G2 D3+G3+B3 C3 D3+G3+B3')}`, loud: 0.48 },
            { by: 'bassoon', line: low('G2 G2 A2 D3 G2 G2 C3 G2 A2 D3 G2 G2 G2 G2 A2 D3 G2 G2 C3 G2'), loud: 0.44, pan: -0.3 },
            // It's got to the hour. It's not the right one.
            { by: 'clock', line: '. . x . . . x .', loud: 0.36, pan: -0.45 },
            { by: 'tide', line: `${rest(8)} | x ${rest(7)}`, loud: 0.36, pan: 0.35 },
          ],
          close: [
            { by: 'pizz', line: `${agenda} | ${waiting}`, loud: 1.1, pan: 0.1 },
            { by: 'clarinet', line: `${agenda} | ${waiting}`, loud: 0.62, pan: -0.15 },
            { by: 'harmonium', line: `. . . . C3+F#3+A3*3, . | D3+G3+B3*8,`, loud: 0.65 },
            { by: 'bassoon', line: "D3*2' . . D2*2' . . | G2*8,", loud: 0.5, pan: -0.3 },
          ],
        };
      },
    },
  },
};
