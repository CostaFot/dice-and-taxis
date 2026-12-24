import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { again, comp, rest, shift, slow } from '../write.ts';

/** What it was. It's never played at this speed while you're listening. */
const TUNE = ['A4', 'C5', 'E5', 'D5', 'B4', 'G4', 'A4', 'E4'] as const;
/** The last so many notes of it, and it lets go of the very last. */
const tail = (notes: number): string => `${TUNE.slice(8 - notes, 7).map((note) => `${note}'`).join(' ')} ${TUNE[7]}*3`;

/** What it left behind. Every echo's got more of the tune in it, and less to hear it with. */
const LEFT = [
  { notes: 3, at: 0, loud: 1, side: 0 },
  { notes: 4, at: 6, loud: 0.5, side: -1 },
  { notes: 6, at: 13, loud: 0.34, side: 1 },
  { notes: 8, at: 22, loud: 0.22, side: -1 },
] as const;
const LONG = 40;

const gone = (by: InstrumentId, loud: number, ups: readonly (number | null)[]): Part[] =>
  [-1, 0, 1].map((side) => ({
    by,
    line: ups
      .map((up) => {
        if (up === null) return rest(LONG);
        const out: string[] = [];
        let now = 0;
        for (const echo of LEFT.filter((it) => it.side === side)) {
          if (echo.at > now) out.push(rest(echo.at - now));
          out.push(`{${echo.loud}}`, shift(tail(echo.notes), up));
          now = echo.at + echo.notes + 2;
        }
        out.push(rest(LONG - now), '{1}');
        return out.join(' ');
      })
      .join(' | '),
    loud,
    pan: side * 0.7,
  }));

const SLOWLY = `${slow(TUNE.slice(0, 7).join(' '), 6)} E4*18 ${rest(20)}`;

export const theme: Theme = {
  id: 'blur',
  motif: tail(3),
  idea: 'You only ever hear the end of it. The echo’s there and the tune’s already gone, and you work out what it was from what it left behind.',
  cities: {
    normal: {
      how: 'An electric guitar that’s left the room, and its amplifier, which hasn’t. A cello’s still on yesterday. Once, it’s slow enough to hear the whole tune, and it’s lonely.',
      band: () => {
        const still = (chords: string) => comp(chords, 'x*40, |', { mid: 'A3', size: 3 });
        return {
          step: 0.142,
          bar: 8,
          beat: 4,
          open: [
            ...gone('twang', 1.1, [0]),
            { by: 'cello', line: 'A2*36, . . . .', loud: 0.5, pan: 0.1 },
            { by: 'brush', line: "X' . . . . . . . | x . . . . . . . | x . . . . . . . | x . . . . . . . | . . . . . . . .", loud: 0.32, pan: 0.2 },
          ],
          body: [
            ...gone('twang', 0.9, [0, 3, null, null, 0, -2, 5]),
            { by: 'clarinet', line: `${rest(80)} | ${SLOWLY} | ${rest(120)}`, loud: 0.62, pan: -0.05 },
            { by: 'strings', line: `${rest(80)} | ${comp('Am F C E', 'x*20, |'.replace(' |', ''), { mid: 'A3', size: 3 })} | ${still('Am G F')}`.replace(/ \| \|/g, ' |'), loud: 0.4 },
            { by: 'cello', line: 'A2*36, . . . . | C3*36, . . . . | A2*18, . . F2*18, . . | C3*18, . . E2*18, . . | A2*36, . . . . | G2*36, . . . . | D3*36, . . . .', loud: 0.45, pan: 0.1 },
            { by: 'brush', line: `${again('x . . . . . . . |', 34)} . . . . . . . .`, loud: 0.26, pan: 0.2 },
          ],
          close: [
            ...gone('twang', 1.1, [0]),
            { by: 'cello', line: 'A2*40,', loud: 0.5, pan: 0.1 },
          ],
        };
      },
    },
    future: {
      how: 'A message from somebody who’s already arrived. The network plays it back in the wrong order, and each copy has a little more of it and a little less signal.',
      band: () => {
        const cloud = (chords: string) => comp(chords, 'x*40 |', { mid: 'A3', size: 4 });
        const pulse = "x . . . . . x . | . . . . x . . . | . . x . . . . . | x . . . . . x . | . . . . . . . .";
        return {
          step: 0.135,
          bar: 8,
          beat: 4,
          open: [
            ...gone('crystal', 0.95, [0]),
            ...gone('pulse', 0.42, [0]),
            { by: 'haze', line: cloud('Am9'), loud: 0.34 },
            { by: 'sub', line: 'A1*36 . . . .', loud: 0.7 },
            { by: 'chip', line: pulse, loud: 0.36, pan: 0.3 },
          ],
          body: [
            ...gone('crystal', 0.76, [0, 5, -2, null, null, 3, 0, -4]),
            ...gone('pulse', 0.34, [0, 5, -2, null, null, 3, 0, -4]),
            { by: 'sine', line: `${rest(120)} | ${SLOWLY} | ${rest(120)}`, loud: 0.76 },
            { by: 'haze', line: `${cloud('Am9 Dm9 G69')} ${comp('Am7 Fmaj9 C69 E7sus4', 'x*20', { mid: 'A3', size: 4 })} | ${cloud('Cmaj9 Am9 Fmaj9')}`, loud: 0.3 },
            { by: 'sub', line: 'A1*36 . . . . | D2*36 . . . . | G1*36 . . . . | A1*18 . . F1*18 . . | C2*18 . . E1*18 . . | C2*36 . . . . | A1*36 . . . . | F1*36 . . . .', loud: 0.56 },
            { by: 'chip', line: pulse, loud: 0.28, pan: 0.3 },
          ],
          close: [
            ...gone('crystal', 0.95, [0]),
            ...gone('pulse', 0.42, [0]),
            { by: 'haze', line: cloud('Am9'), loud: 0.34 },
            { by: 'sub', line: 'A1*40', loud: 0.7 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A psaltery in a cloister, and nobody at the psaltery. The walls pass it round. A viol remembers it properly, later on, when there’s nobody to correct it.',
      band: () => {
        const still = (chords: string) => shift(comp(chords, 'x*40, |', { mid: 'A3', size: 2 }), 2);
        const up = (list: readonly (number | null)[]) => list.map((by) => (by === null ? null : by + 2));
        return {
          step: 0.15,
          bar: 8,
          beat: 4,
          open: [
            ...gone('psaltery', 1, up([0])),
            { by: 'gamba', line: shift('A2*36, . . . .', 2), loud: 0.5, pan: 0.1 },
            { by: 'frame', line: 'X . . . . . . . | . . . . . . . . | x . . . . . . . | . . . . . . . . | . . . . . . . .', loud: 0.4 },
          ],
          body: [
            ...gone('psaltery', 0.8, up([0, 5, null, null, 3, 0, -4])),
            { by: 'viol', line: shift(`${rest(80)} | ${SLOWLY} | ${rest(120)}`, 2), loud: 0.72, pan: -0.05 },
            { by: 'lute', line: shift(`${rest(80)} | ${comp('Am F C E', 'b . . . 2 . . . 3 . . . 2 . . . 1 . . .', { mid: 'A3', low: 'A2' })} | ${rest(120)}`, 2), loud: 0.5, pan: 0.3 },
            { by: 'men', line: `${rest(160)} | ${still('C Am F')}`.replace(/ \|$/, ''), loud: 0.4 },
            { by: 'gamba', line: shift('A2*36, . . . . | D3*36, . . . . | A2*18, . . F2*18, . . | C3*18, . . E2*18, . . | C3*36, . . . . | A2*36, . . . . | F2*36, . . . .', 2), loud: 0.45, pan: 0.1 },
            { by: 'frame', line: 'X . . . . . . . | . . . . . . . . | x . . . . . . . | . . . . . . . . | . . . . . . . .', loud: 0.32 },
          ],
          close: [
            ...gone('psaltery', 1, up([0])),
            { by: 'gamba', line: shift('A2*40,', 2), loud: 0.5, pan: 0.1 },
          ],
        };
      },
    },
    eldritch: {
      how: 'You hear it go round the corner, and then go round the corner, and then go round the corner. It only went once. The street’s been folded.',
      band: () => {
        const by = (line: string) => shift(line, -3);
        const up = (list: readonly (number | null)[]) => list.map((it) => (it === null ? null : it - 3));
        const air = (chords: string) => by(comp(chords, 'x*36, . . . . |', { mid: 'C4', size: 3 })).replace(/ \|$/, '');
        return {
          step: 0.15,
          bar: 8,
          beat: 4,
          open: [
            ...gone('celesta', 1.05, up([0])),
            { by: 'viol', line: by('A2*36, . . . .'), loud: 0.5, pan: 0.1 },
            { by: 'drip', line: `x ${rest(23)} x ${rest(15)}`, loud: 0.4, pan: 0.3 },
          ],
          body: [
            ...gone('celesta', 0.85, up([0, 5, null, null, 3, 0, -4])),
            { by: 'saw', line: by(`${rest(80)} | ${SLOWLY} | ${rest(120)}`), loud: 0.6, pan: -0.05 },
            { by: 'sunk', line: `${rest(80)} | ${by(comp('Am F C E', 'b . . . 2 . . . 3 . . . 2 . . . 1 . . .', { mid: 'A3', low: 'A2' }))} | ${rest(120)}`, loud: 0.55, pan: 0.3 },
            { by: 'harmonium', line: `${rest(160)} | ${air('C Am F')}`, loud: 0.36 },
            { by: 'viol', line: by('A2*36, . . . . | D3*36, . . . . | A2*18, . . F2*18, . . | C3*18, . . E2*18, . . | C3*36, . . . . | A2*36, . . . . | F2*36, . . . .'), loud: 0.42, pan: 0.1 },
            { by: 'drip', line: `x ${rest(23)} x ${rest(15)}`, loud: 0.32, pan: 0.3 },
          ],
          close: [
            ...gone('celesta', 1.05, up([0])),
            { by: 'viol', line: by('A2*40,'), loud: 0.5, pan: 0.1 },
          ],
        };
      },
    },
  },
};
