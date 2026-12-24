import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** The whole of it. Nobody's heard the last one yet. */
const PATTERN = ['E4', 'A4', 'G4', 'C5', 'B4', 'E5', 'D5', 'G5'] as const;

/** As far as she got this time. */
const sofar = (notes: number, by = 0): string => shift(`${PATTERN.slice(0, notes).join(' ')}${notes < 8 ? ` ${rest(8 - notes)}` : ''}`, by);
/** One slip. It's right next door to the one she wanted, and then everything stops. */
const slip = (notes: number, by = 0): string => shift(`${PATTERN.slice(0, notes - 1).join(' ')}${notes > 1 ? ' ' : ''}${shift(PATTERN[notes - 1] as string, 1)}'! ${rest(8 - notes)}`, by);

/** How far she gets on each go. The last number in each is the one she misses. */
const GOES = [5, 7, 4, 6, 7] as const;
const game = (hit: (notes: number) => string, miss: (notes: number) => string): string =>
  GOES.map((far) => [...Array.from({ length: far - 1 }, (_, i) => hit(i + 1)), miss(far)].join(' | ')).join(' | ');

export const theme: Theme = {
  id: 'jiyoon',
  motif: `${sofar(1)} | ${sofar(2)} | ${sofar(3)} | ${sofar(4)}`,
  idea: 'A pattern she’s learning. Each time round it gets one note further. One slip, and it’s back to the first note with no warning, and she’s already started again.',
  cities: {
    normal: {
      how: 'Vibraphone, after hours, over a guitar, a bass and brushes who’ve seen this before. When she slips they all leave a hole, politely, and she’s straight back in.',
      band: () => {
        const hole = rest(8);
        const chords = ['Am7', 'Am7', 'Fmaj7', 'G6', 'C6', 'Em7', 'Fmaj7', 'G6'];
        let bar = 0;
        const next = () => chords[bar++ % chords.length] as string;
        const changes = game(() => next(), () => 'hole').split(' | ');
        const comping = changes.map((chord) => (chord === 'hole' ? hole : comp(chord, ". x' . x' . . x' .", { mid: 'C4' }))).join(' | ');
        const roots: Record<string, string> = { Am7: 'A2', Fmaj7: 'F2', G6: 'G2', C6: 'C3', Em7: 'E2' };
        const walking = changes.map((chord) => (chord === 'hole' ? hole : `${roots[chord]}*2' ${shift(roots[chord] as string, 7)}*2' ${shift(roots[chord] as string, 12)}*2' ${shift(roots[chord] as string, 7)}*2'`)).join(' | ');
        return {
          step: 0.186,
          swing: 0.2,
          bar: 8,
          beat: 2,
          open: [
            { by: 'vibes', line: `${sofar(1)} | ${sofar(2)} | ${sofar(3)} | ${sofar(4)}`, loud: 1.1, pan: -0.1 },
            { by: 'upright', line: `${rest(16)} | A2*2' E3*2' A3*2' E3*2' | F2*2' C3*2' F3*2' C3*2'`, loud: 0.7 },
            { by: 'brush', line: "x . X' x x . X' x", loud: 0.34, pan: 0.15 },
          ],
          body: [
            { by: 'vibes', line: game((n) => sofar(n), (n) => slip(n)), loud: 0.9, pan: -0.1 },
            { by: 'archtop', line: comping, loud: 0.42, pan: 0.35 },
            { by: 'upright', line: walking, loud: 0.62 },
            { by: 'brush', line: game(() => "x . X' x x . X' x", () => "x . X' . . . . ."), loud: 0.3, pan: 0.15 },
            // Somebody at the bar's started to care.
            { by: 'sax', line: `${rest(8 * 12)} | E4*7, . | F4*7, . | ${rest(16)} | ${rest(48)} | C5*4, B4*4, | A4*7, . | C5*7, . | D5*4, B4*4, | E5*7, . | G5*6, . . | ${rest(8)}`, loud: 0.36, pan: -0.35 },
          ],
          close: [
            { by: 'vibes', line: `${sofar(6)} | ${sofar(7)}`.replace(/D5 \.\*1$/, 'D5*2'), loud: 1.1, pan: -0.1 },
            { by: 'upright', line: "F2*2' C3*2' F3*2' C3*2' | G2*2' D3*2' G3*2' G2*2", loud: 0.7 },
            { by: 'archtop', line: `${comp('Fmaj7', ". x' . x' . . x' .", { mid: 'C4' })} | . B3+D4+G4' . B3+D4+G4' . . B3+D4+G4*2`, loud: 0.45, pan: 0.35 },
            { by: 'brush', line: "x . X' x x . X' x | x . X' x x . X .", loud: 0.34, pan: 0.15 },
          ],
        };
      },
    },
    future: {
      how: 'The whole city’s in on it. Every note she gets right turns something on, and one wrong one turns it all off again, right down to the bass.',
      band: () => {
        const two = (line: string) => line.replace(/([A-G]#?\d)('!)?(?!\d)/g, (_, note, bang = '') => `${note}${bang} .`).replace(/\.\*(\d+)/g, (_, n) => `.*${Number(n) * 2}`);
        /** Whatever this is, it doesn't come on until she's got this far. */
        const from = (least: number, on: (n: number) => string) => game((n) => (n >= least ? on(n) : rest(16)), () => rest(16));
        const bass = (n: number) => ['A1', 'A1', 'F1', 'G1', 'A1', 'E1', 'F1', 'G1'][n] as string;
        return {
          step: 0.096,
          bar: 16,
          beat: 4,
          open: [
            { by: 'tines', line: two(`${sofar(1)} | ${sofar(2)} | ${sofar(3)} | ${sofar(4)}`), loud: 1.05 },
            { by: 'punch', line: 'x . . . x . . . x . . . x . . .', loud: 0.45 },
            { by: 'chip', line: `${rest(16)} | ${again('. . x . . . x . . . x . . . x . |', 3)}`.replace(/\|\s*$/, ''), loud: 0.4, pan: 0.3 },
            { by: 'seq', line: `${rest(48)} | A3' . E4' . A3' . C4' . A3' . E4' . A3' . C4' .`, loud: 0.45, pan: -0.3 },
          ],
          body: [
            { by: 'tines', line: two(game((n) => sofar(n), (n) => slip(n))), loud: 0.85 },
            { by: 'crystal', line: two(game((n) => (n > 3 ? sofar(n, 12) : rest(8)), () => rest(8))), loud: 0.3, pan: 0.35 },
            { by: 'punch', line: game(() => 'x . . . x . . . x . . . x . . .', () => 'x ' + rest(15)), loud: 0.42 },
            { by: 'chip', line: from(2, () => '. . x . . . x . . . x . . . x .'), loud: 0.34, pan: 0.3 },
            { by: 'rubber', line: from(2, (n) => `${bass(n)}' . . ${bass(n)}' . . ${bass(n)}' . ${shift(bass(n), 12)}' . . ${bass(n)}' . . ${bass(n)}' .`), loud: 0.6 },
            { by: 'seq', line: from(3, (n) => comp(['Am7', 'Am7', 'Fmaj7', 'G6', 'Am7', 'Em7', 'Fmaj7', 'G6'][n] as string, "1' . 3' . 2' . 3' . 1' . 3' . 2' . 3' .", { mid: 'C4' })), loud: 0.38, pan: -0.3 },
            { by: 'clap', line: from(4, () => '. . . . X . . . . . . . X . . .'), loud: 0.4 },
            { by: 'warm', line: from(5, (n) => comp(['Am7', 'Am7', 'Fmaj7', 'G6', 'Am7', 'Em7', 'Fmaj7', 'G6'][n] as string, 'x*15 .', { mid: 'E4', size: 4 })), loud: 0.4 },
            { by: 'hush', line: game(() => rest(16), () => `. . . . . . . . . . . . x . x .`), loud: 0.4 },
          ],
          close: [
            { by: 'tines', line: `${two(sofar(6))} | ${two(PATTERN.slice(0, 6).join(' '))} D5*4`, loud: 1.05 },
            { by: 'rubber', line: "F1' . . F1' . . F1' . F2' . . F1' . . F1' . | G1' . . G1' . . G1' . G2' . . . G1*4", loud: 0.62 },
            { by: 'punch', line: 'x . . . x . . . x . . . x . . . | x . . . x . . . x . . . X . . .', loud: 0.45 },
            { by: 'warm', line: 'A3+C4+E4*16 | B3+D4+G4*16', loud: 0.45 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Handbells, in a belfry, on a Tuesday. She’s learning the long one, and a bassoon and a drum keep the others from going home.',
      band: () => {
        const hole = rest(8);
        const notes = ['A2', 'A2', 'F2', 'G2', 'C3', 'E2', 'F2', 'G2'];
        let bar = 0;
        const under = game(() => notes[bar++ % notes.length] as string, () => 'hole').split(' | ');
        return {
          step: 0.214,
          bar: 8,
          beat: 2,
          open: [
            { by: 'handbell', line: shift(`${sofar(1)} | ${sofar(2)} | ${sofar(3)} | ${sofar(4)}`, 12), loud: 0.95, pan: -0.1 },
            { by: 'bassoon', line: "A2' . . E3' . . A2' . | A2' . . E3' . . A2' . | F2' . . C3' . . F2' . | G2' . . D3' . . G2' .", loud: 0.62, pan: 0.25 },
            { by: 'tabor', line: 'X . x x . x X .', loud: 0.42 },
          ],
          body: [
            { by: 'handbell', line: shift(game((n) => sofar(n), (n) => slip(n)), 12), loud: 0.76, pan: -0.1 },
            // One of the others does it with her once she's past the difficult bit.
            { by: 'psaltery', line: game((n) => (n > 3 ? sofar(n) : hole), () => hole), loud: 0.5, pan: 0.4 },
            { by: 'bassoon', line: under.map((note) => (note === 'hole' ? hole : `${note}' . . ${shift(note, 7)}' . . ${note}' .`)).join(' | '), loud: 0.52, pan: 0.25 },
            { by: 'viols', line: under.map((note, i) => (note === 'hole' || i < 5 ? hole : `${{ A2: 'A3+C4+E4', F2: 'A3+C4+F4', G2: 'B3+D4+G4', C3: 'G3+C4+E4', E2: 'G3+B3+E4' }[note]}*7, .`)).join(' | '), loud: 0.36, pan: -0.3 },
            { by: 'tabor', line: game(() => 'X . x x . x X .', () => 'X . . . . . . .'), loud: 0.34 },
          ],
          close: [
            { by: 'handbell', line: shift(`${sofar(6)} | ${PATTERN.slice(0, 6).join(' ')} D5*2`, 12), loud: 0.95, pan: -0.1 },
            { by: 'bassoon', line: "F2' . . C3' . . F2' . | G2' . . D3' . . G2*2", loud: 0.62, pan: 0.25 },
            { by: 'viols', line: 'A3+C4+F4*8, | B3+D4+G4*8,', loud: 0.42, pan: -0.3 },
            { by: 'tabor', line: 'X . x x . x X . | X . x x . x X .', loud: 0.42 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A long corridor, and the tiles light up when she gets them right. One wrong one and she’s back on the doormat, and somebody’s moved the far end.',
      band: () => {
        const hole = rest(8);
        const notes = ['A2', 'A2', 'F2', 'G2', 'C3', 'E3', 'F2', 'G2'];
        let bar = 0;
        const under = game(() => notes[bar++ % notes.length] as string, () => 'hole').split(' | ');
        const LIT: Record<string, string> = { A2: 'A3+C4+E4', F2: 'A3+C4+F4', G2: 'G3+B3+D4', C3: 'G3+C4+E4', E3: 'G3+B3+E4' };
        return {
          step: 0.2,
          bar: 8,
          beat: 2,
          open: [
            { by: 'kalimba', line: `${sofar(1)} | ${sofar(2)} | ${sofar(3)} | ${sofar(4)}`, loud: 1.1, pan: -0.1 },
            { by: 'viol', line: "A2*3 . . E3' A2' . | A2*3 . . E3' A2' . | F2*3 . . C3' F2' . | G2*3 . . D3' G2' .", loud: 0.62, pan: 0.2 },
            { by: 'harmonium', line: 'A3+C4+E4*7, . | A3+C4+E4*7, . | A3+C4+F4*7, . | G3+B3+D4*7, .', loud: 0.32, pan: -0.3 },
            { by: 'clock', line: 'x . . . x . . .', loud: 0.36 },
          ],
          body: [
            { by: 'kalimba', line: game((n) => sofar(n), (n) => slip(n)), loud: 0.92, pan: -0.1 },
            // The far end's been doing it as well.
            { by: 'celesta', line: game((n) => (n > 3 ? shift(sofar(n), 12) : hole), () => hole), loud: 0.4, pan: 0.45 },
            { by: 'viol', line: under.map((note) => (note === 'hole' ? hole : `${note}*3 . . ${shift(note, 7)}' ${note}' .`)).join(' | '), loud: 0.56, pan: 0.2 },
            { by: 'harmonium', line: under.map((note) => (note === 'hole' ? hole : `${LIT[note]}*7, .`)).join(' | '), loud: 0.3, pan: -0.3 },
            { by: 'clock', line: game(() => 'x . . . x . . .', () => hole), loud: 0.3 },
            { by: 'drip', line: game(() => hole, () => '. . . . . . x .'), loud: 0.6, pan: 0.3 },
          ],
          close: [
            { by: 'kalimba', line: `${sofar(6)} | ${PATTERN.slice(0, 6).join(' ')} D5*2`, loud: 1.1, pan: -0.1 },
            { by: 'celesta', line: `${rest(8)} | ${shift(PATTERN.slice(0, 6).join(' '), 12)} D6*2`, loud: 0.5, pan: 0.45 },
            { by: 'viol', line: "F2*3 . . C3' F2' . | G2*3 . . D3' G2*2", loud: 0.62, pan: 0.2 },
            { by: 'harmonium', line: 'A3+C4+F4*7, . | G3+B3+D4*8,', loud: 0.36, pan: -0.3 },
          ],
        };
      },
    },
  },
};
