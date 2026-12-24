import type { Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** So many ticks, then nothing for a bit too long, and then the mark. */
const paper = (ticks: number, wait: number, mark: string, tick = 'D4'): string =>
  `${Array.from({ length: ticks }, () => `${tick}' .`).join(' ')} ${rest(wait)} ${mark}`;

/** Every page of it. Nobody finds out how many ticks there are going to be. */
const PAGES: readonly (readonly [ticks: number, wait: number, mark: string])[] = [
  [11, 10, 'E4*8'],
  [5, 12, 'G4*10'],
  [13, 9, 'A4*5 G4*8'],
  [9, 14, 'C5*8'],
  [16, 11, 'G4*9'],
];
/** What's under a page, while it lasts. */
const under = (line: (ticks: number, i: number) => string): string =>
  PAGES.map(([ticks, wait, mark], i) => {
    const left = wait + mark.split(' ').reduce((sum, note) => sum + Number(/\*(\d+)/.exec(note)?.[1] ?? 1), 0);
    return `${line(ticks, i)} ${rest(left)}`;
  }).join(' ');
/** The same note for the whole of it, moving on every four ticks. */
const long = (notes: readonly string[]) => (ticks: number, i: number): string => {
  const out: string[] = [];
  for (let left = ticks * 2, n = i; left > 0; left -= 8, n += 1) out.push(`${notes[n % notes.length]}*${Math.min(8, left)}`);
  return out.join(' ');
};

export const theme: Theme = {
  id: 'examiner',
  motif: paper(7, 9, 'G4*8'),
  idea: 'One note, ticking along evenly, until it stops. The pause is slightly too long. Then there’s one more note, and you can’t tell from it if you’ve passed.',
  cities: {
    normal: {
      how: 'One key of a school piano, a pen, and a cello that’s been asked not to react. The last note’s a clarinet, being neutral.',
      band: () => ({
        step: 0.262,
        bar: 1,
        beat: 2,
        open: [
          { by: 'piano', line: `${paper(7, 9, rest(8))}`, loud: 0.95 },
          { by: 'clock', line: `${"x' . ".repeat(7)}${rest(17)}`, loud: 0.5, pan: 0.15 },
          { by: 'clarinet', line: `${rest(23)} G4*8`, loud: 0.95, pan: -0.1 },
          { by: 'cello', line: `D3*14, ${rest(17)}`, loud: 0.45, pan: -0.25 },
        ],
        body: [
          { by: 'piano', line: PAGES.map(([ticks, wait, mark]) => paper(ticks, wait, rest(mark.split(' ').reduce((sum, note) => sum + Number(note.split('*')[1]), 0)))).join(' '), loud: 0.76 },
          { by: 'clock', line: under((ticks) => "x' . ".repeat(ticks).trim()), loud: 0.36, pan: 0.15 },
          { by: 'clarinet', line: PAGES.map(([ticks, wait, mark]) => `${rest(ticks * 2 + wait)} ${mark}`).join(' '), loud: 0.75, pan: -0.1 },
          // It's not reacting.
          { by: 'cello', line: under(long(['D3,', 'C3,', 'Bb2,', 'G2,', 'A2,']))
            .replace(/([A-G]b?\d),\*(\d+)/g, '$1*$2,'), loud: 0.5, pan: -0.25 },
          { by: 'viols', line: under((ticks, i) => (i < 2 ? rest(ticks * 2) : long(['F3+A3', 'E3+G3', 'F3+Bb3', 'G3+Bb3', 'E3+A3'])(ticks, i).replace(/\*(\d+)/g, '*$1,'))), loud: 0.34, pan: 0.3 },
          { by: 'pen', line: under((ticks) => `${rest(ticks * 2 - 5)} x x . X .`), loud: 0.5, pan: 0.4 },
        ],
        close: [
          { by: 'piano', line: `${paper(5, 9, rest(10))}`, loud: 0.95 },
          { by: 'clock', line: `${"x' . ".repeat(5)}${rest(19)}`, loud: 0.5, pan: 0.15 },
          { by: 'cello', line: `D3*10, ${rest(19)}`, loud: 0.45, pan: -0.25 },
          { by: 'clarinet', line: `${rest(19)} E4*10`, loud: 0.95, pan: -0.1 },
        ],
      }),
    },
    future: {
      how: 'A cursor, blinking. It stops blinking. Somewhere a very expensive machine has come to a view about you, and it’s one tone long.',
      band: () => ({
        step: 0.25,
        bar: 1,
        beat: 2,
        open: [
          { by: 'blip', line: `${paper(7, 9, rest(8))}`, loud: 0.95 },
          { by: 'knock', line: `${"D3' . ".repeat(7)}${rest(17)}`, loud: 0.45, pan: 0.1 },
          { by: 'glassy', line: `${rest(23)} G4*8`, loud: 0.8 },
          { by: 'chimes', line: `${rest(23)} G5*8`, loud: 0.45, pan: 0.2 },
          { by: 'sub', line: `D2*14 ${rest(17)}`, loud: 0.45 },
        ],
        body: [
          { by: 'blip', line: PAGES.map(([ticks, wait, mark]) => paper(ticks, wait, rest(mark.split(' ').reduce((sum, note) => sum + Number(note.split('*')[1]), 0)))).join(' '), loud: 0.75 },
          { by: 'knock', line: under((ticks) => "D3' . ".repeat(ticks).trim()), loud: 0.34, pan: 0.1 },
          { by: 'glassy', line: PAGES.map(([ticks, wait, mark]) => `${rest(ticks * 2 + wait)} ${mark}`).join(' '), loud: 0.62 },
          { by: 'chimes', line: shift(PAGES.map(([ticks, wait, mark]) => `${rest(ticks * 2 + wait)} ${mark}`).join(' '), 12), loud: 0.36, pan: 0.2 },
          { by: 'sub', line: under(long(['D2', 'C2', 'Bb1', 'G1', 'A1'])), loud: 0.5 },
          { by: 'haze', line: under((ticks, i) => (i < 1 ? rest(ticks * 2) : long(['A3+D4+F4', 'G3+C4+E4', 'Bb3+D4+F4', 'G3+Bb3+D4', 'A3+D4+E4'])(ticks, i))), loud: 0.27 },
          { by: 'chip', line: under((ticks) => '. x '.repeat(ticks).trim()), loud: 0.28, pan: -0.35 },
          { by: 'servo', line: under((ticks) => `${rest(ticks * 2 - 3)} x . .`), loud: 0.27, pan: 0.45 },
        ],
        close: [
          { by: 'blip', line: `${paper(5, 9, rest(10))}`, loud: 0.95 },
          { by: 'knock', line: `${"D3' . ".repeat(5)}${rest(19)}`, loud: 0.45, pan: 0.1 },
          { by: 'sub', line: `D2*10 ${rest(19)}`, loud: 0.45 },
          { by: 'glassy', line: `${rest(19)} E4*10`, loud: 0.8 },
          { by: 'chimes', line: `${rest(19)} E5*10`, loud: 0.45, pan: 0.2 },
        ],
      }),
    },
    fantasy: {
      how: 'One key of a spinet and a quill. Three monks breathe in when it stops, hold it for longer than they’d like, and give you a single vowel.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        return {
          step: 0.275,
          bar: 1,
          beat: 2,
          open: [
            { by: 'spinet', line: by(paper(7, 9, rest(8))), loud: 1.1 },
            { by: 'claves', line: `${"x . ".repeat(7)}${rest(17)}`, loud: 0.24, pan: 0.2 },
            { by: 'men', line: by(`${rest(23)} G3+G4*8`), loud: 0.85 },
            { by: 'gamba', line: by(`D3*14, ${rest(17)}`), loud: 0.42, pan: -0.25 },
          ],
          body: [
            { by: 'spinet', line: by(PAGES.map(([ticks, wait, mark]) => paper(ticks, wait, rest(mark.split(' ').reduce((sum, note) => sum + Number(note.split('*')[1]), 0)))).join(' ')), loud: 0.9 },
            { by: 'claves', line: under((ticks) => 'x . '.repeat(ticks).trim()), loud: 0.17, pan: 0.2 },
            { by: 'men', line: by(PAGES.map(([ticks, wait, mark]) => `${rest(ticks * 2 + wait)} ${mark.split(' ').map((note) => { const [name, length] = note.split('*'); return `${shift(name as string, -12)}+${name}*${length}`; }).join(' ')}`).join(' ')), loud: 0.46 },
            { by: 'gamba', line: by(under(long(['D3', 'C3', 'Bb2', 'G2', 'A2'])).replace(/\*(\d+)(?= [A-G]| \.|$)/g, '*$1')), loud: 0.42, pan: -0.25 },
            { by: 'psaltery', line: by(under((ticks, i) => (i < 1 ? rest(ticks * 2) : long(['A4', 'G4', 'F4', 'Bb4', 'E4'])(ticks, i).replace(/\*(\d+)/g, '*$1,')))), loud: 0.36, pan: 0.35 },
            { by: 'pen', line: under((ticks) => `${rest(ticks * 2 - 6)} x x x . X .`), loud: 0.55, pan: 0.4 },
          ],
          close: [
            { by: 'spinet', line: by(paper(5, 9, rest(10))), loud: 1.1 },
            { by: 'claves', line: `${"x . ".repeat(5)}${rest(19)}`, loud: 0.24, pan: 0.2 },
            { by: 'gamba', line: by(`D3*10, ${rest(19)}`), loud: 0.42, pan: -0.25 },
            { by: 'men', line: by(`${rest(19)} E3+E4*10`), loud: 0.85 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A drip into a bucket, very even, until it stops. Everybody looks at the ceiling. Then there’s a bell, out past the harbour wall, and it doesn’t say who for.',
      band: () => {
        const by = (line: string) => shift(line, -3);
        const marks = (line: (mark: string) => string) => PAGES.map(([ticks, wait, mark]) => `${rest(ticks * 2 + wait)} ${line(mark)}`).join(' ');
        const low = (mark: string) => mark.split(' ').map((note) => note.replace(/^(\S+)\*/, (_, name: string) => `${shift(name, -12)}+${shift(name, -5)}*`)).join(' ');
        return {
          step: 0.28,
          bar: 1,
          beat: 2,
          open: [
            { by: 'kalimba', line: by(paper(7, 9, rest(8))), loud: 1.05 },
            { by: 'drip', line: `${'x . '.repeat(7)}${rest(17)}`, loud: 0.5, pan: 0.2 },
            { by: 'viol', line: by(`D3*14, ${rest(17)}`), loud: 0.42, pan: -0.25 },
            { by: 'buoy', line: by(`${rest(23)} G4*8`), loud: 1.05, pan: 0.1 },
            { by: 'harmonium', line: by(`${rest(23)} G3+D4*8,`), loud: 0.42 },
          ],
          body: [
            { by: 'kalimba', line: by(PAGES.map(([ticks, wait, mark]) => paper(ticks, wait, mark.replace(/[A-G]\d/g, '.'))).join(' ')), loud: 0.88 },
            { by: 'drip', line: under((ticks) => 'x . '.repeat(ticks).trim()), loud: 0.38, pan: 0.2 },
            { by: 'viol', line: by(under(long(['D3', 'C3', 'Bb2', 'G2', 'A2']))), loud: 0.4, pan: -0.25 },
            // From the second page on there's somebody reading over your shoulder.
            { by: 'glassy', line: by(under((ticks, i) => (i < 1 ? rest(ticks * 2) : long(['A4', 'G4', 'F4', 'Bb4', 'E4'])(ticks, i)))), loud: 0.3, pan: 0.35 },
            { by: 'buoy', line: by(marks((mark) => mark)), loud: 0.85, pan: 0.1 },
            { by: 'harmonium', line: by(marks(low)), loud: 0.34 },
          ],
          close: [
            { by: 'kalimba', line: by(paper(5, 9, rest(10))), loud: 1.05 },
            { by: 'drip', line: `${'x . '.repeat(5)}${rest(19)}`, loud: 0.5, pan: 0.2 },
            { by: 'viol', line: by(`D3*10, ${rest(19)}`), loud: 0.42, pan: -0.25 },
            { by: 'buoy', line: by(`${rest(19)} E4*10`), loud: 1.05, pan: 0.1 },
            { by: 'harmonium', line: by(`${rest(19)} E3+B3*10,`), loud: 0.42 },
          ],
        };
      },
    },
  },
};
