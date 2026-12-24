import type { Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** Eight, seven, six, five, four. Something's gone from the middle each time, so it always starts and stops the same. */
const LINES = [
  ['E4', 'B4', 'A4', 'F#4', 'G4', 'D4', 'C#4', 'D#4'],
  ['E4', 'B4', 'A4', 'F#4', 'G4', 'C#4', 'D#4'],
  ['E4', 'B4', 'A4', 'F#4', 'C#4', 'D#4'],
  ['E4', 'B4', 'A4', 'C#4', 'D#4'],
  ['E4', 'B4', 'C#4', 'D#4'],
] as const;

const line = (by = 0): string => shift(LINES.map((notes) => notes.map((note) => `${note}'`).join(' ')).join(' '), by);
/** One thing at the start of each, however soon that is. */
const downbeat = (what: string, long = 2): string => LINES.map((notes) => `${what}*${long}' ${rest(notes.length - long)}`).join(' ');
/** A different thing at the start of each. */
const downbeats = (...what: string[]): string => LINES.map((notes, i) => `${what[i]}*2' ${rest(notes.length - 2)}`).join(' ');
/** On every second note, whatever that comes to. */
const between = (what: string): string => LINES.map((notes) => notes.map((_, i) => (i % 2 ? what : '.')).join(' ')).join(' ');

export const theme: Theme = {
  id: 'voss',
  motif: `${LINES[0].join(' ')} | ${LINES[1].join(' ')}`,
  idea: 'A short, cool, exact line. Each time it comes round there’s another beat missing, and the join’s perfect. She hasn’t noticed.',
  cities: {
    normal: {
      how: 'A marimba and a bass clarinet in very clean shoes. A clarinet holds one long note over the top, and somebody’s counting on a wood block.',
      band: () => ({
        step: 0.196,
        bar: 30,
        beat: 1,
        open: [
          { by: 'marimba', line: line(), loud: 1.05, pan: -0.15 },
          { by: 'pizz', line: downbeat('E3'), loud: 0.8, pan: 0.2 },
          { by: 'rim', line: downbeat('X', 1).replace(/\*1/g, '').replace(/X'/g, 'X'), loud: 0.5 },
        ],
        body: [
          { by: 'marimba', line: [0, 0, 5, 0, -4, 7, 0].map((by) => line(by)).join(' | '), loud: 0.82, pan: -0.15 },
          { by: 'pizz', line: `${downbeat('E3')} | ${downbeat('E3+B3')} | ${downbeat('A3')} | ${downbeat('E3+B3')} | ${downbeat('C3+G3')} | ${downbeat('B2+F#3')} | ${downbeat('E3')}`, loud: 0.62, pan: 0.2 },
          { by: 'bassClarinet', line: `${rest(30)} | ${downbeats('E2', 'G2', 'A2', 'C3', 'B2')} | ${downbeats('A2', 'C3', 'D3', 'F3', 'E3')} | ${downbeats('E2', 'G2', 'A2', 'C3', 'B2')} | ${downbeats('C3', 'B2', 'A2', 'G2', 'F#2')} | ${downbeats('B2', 'A2', 'G2', 'F#2', 'B2')} | ${downbeat('E2', 2)}`, loud: 0.72 },
          // Nobody's told the clarinet.
          { by: 'clarinet', line: `${rest(30)} | B4*30, | C5*15, E5*15, | ${rest(8)} F#5*7, E5*6, D5*5, B4*4, | G4*15, B4*15, | A4*15, F#5*15, | ${rest(30)}`, loud: 0.5, pan: 0.1 },
          { by: 'cello', line: `${rest(60)} | E4*15, G4*15, | ${rest(30)} | E4*30, | D#4*15, A3*15, | ${rest(30)}`, loud: 0.42, pan: 0.3 },
          { by: 'rim', line: downbeat('X', 1).replace(/\*1/g, '').replace(/X'/g, 'X'), loud: 0.38 },
          { by: 'swish', line: between('x'), loud: 0.24, pan: -0.3 },
        ],
        close: [
          { by: 'marimba', line: `${line().split(' ').slice(15).join(' ')} E4*15`, loud: 1, pan: -0.15 },
          { by: 'pizz', line: `E3*2' .*4 E3*2' .*3 E3*2' .*2 E3+B3*15`, loud: 0.8, pan: 0.2 },
          { by: 'rim', line: 'X .*5 X .*4 X .*3 X .*14', loud: 0.5 },
          { by: 'bassClarinet', line: "A2*2' .*4 C3*2' .*3 B2*2' .*2 E2*15,", loud: 0.75 },
        ],
      }),
    },
    future: {
      how: 'A very expensive scanner, going down the list. It’s quicker each time, and it’s marked every one of them as done.',
      band: () => {
        const double = (by: number) => shift(LINES.map((notes) => notes.map((note, i) => (i % 2 ? `${note}' .` : `${note}' ${shift(note, 12)}'`)).join(' ')).join(' '), by);
        const wide = (what: string) => LINES.map((notes) => `${what}*3' ${rest(notes.length * 2 - 3)}`).join(' ');
        const flat = LINES.map((notes) => `x ${rest(notes.length * 2 - 1)}`).join(' ');
        const ticks = LINES.map((notes) => notes.map(() => '. x').join(' ')).join(' ');
        return {
          step: 0.092,
          bar: 60,
          beat: 2,
          open: [
            { by: 'seq', line: double(0), loud: 1.05, pan: -0.1 },
            { by: 'sub', line: wide('E2'), loud: 0.7 },
            { by: 'chip', line: ticks, loud: 0.36, pan: 0.3 },
          ],
          body: [
            { by: 'seq', line: [0, 0, 3, 3, 0, -2, 0].map(double).join(' | '), loud: 0.78, pan: -0.1 },
            { by: 'sub', line: `${wide('E2')} | ${wide('E2')} | ${wide('G1')} | ${wide('C2')} | ${wide('E2')} | ${wide('D2')} | ${wide('E2')}`, loud: 0.56 },
            { by: 'glassy', line: `${rest(60)} | E4+B4*60 | D4+G4*30 D4+A4*30 | E4+G4*30 E4+C5*30 | ${rest(60)} | F#4+A4*30 E4+A4*30 | E4+B4*60`, loud: 0.5 },
            { by: 'sine', line: `${rest(120)} | D5*28~ . . A5*30~ | G5*30~ C6*28~ . . | B5*16 A5*14~ F#5*12~ E5*10~ D#5*8~ | ${rest(120)}`, loud: 0.36, pan: 0.2 },
            { by: 'knock', line: `${rest(60)} | ${[0, 3, 3, 0, -2, 0].map((by) => shift(LINES.map((notes) => `B4' ${rest(notes.length * 2 - 4)} F#4' . .`).join(' '), by)).join(' | ')}`, loud: 0.4, pan: 0.4 },
            { by: 'boom', line: flat, loud: 0.5 },
            { by: 'chip', line: ticks, loud: 0.3, pan: 0.3 },
          ],
          close: [
            { by: 'seq', line: `${double(0).split(' ').slice(30).join(' ')} E4+E5*30`, loud: 1, pan: -0.1 },
            { by: 'sub', line: "E2*3' .*9 E2*3' .*7 E2*3' .*5 E1*30", loud: 0.7 },
            { by: 'chip', line: '. x . x . x . x . x . x . x . x . x . x . x . x . x . x . x .*30', loud: 0.36, pan: 0.3 },
            { by: 'glassy', line: 'E4+A4*30 E4+B4*30', loud: 0.45 },
          ],
        };
      },
    },
    fantasy: {
      how: 'An apothecary’s spinet, with a recorder reading out the label. The cure’s been getting shorter for years and nobody’s come back to say.',
      band: () => ({
        step: 0.21,
        bar: 30,
        beat: 1,
        open: [
          { by: 'spinet', line: `${line()}`, loud: 1.05, pan: -0.1 },
          { by: 'viol', line: downbeat('E2'), loud: 0.85, pan: 0.15 },
          { by: 'finger', line: LINES.map((notes) => `X ${rest(notes.length - 1)}`).join(' '), loud: 0.5 },
        ],
        body: [
          { by: 'spinet', line: `${line()} | ${line()} | ${line(-2)} | ${line(5)} | ${rest(30)} | ${line(-4)} | ${line()}`, loud: 0.62, pan: -0.1 },
          // The same line, but it's reading it from the other end of the shop.
          { by: 'recorder', line: `${rest(30)} | ${rest(30)} | D5*8, E5*7, F5*6, A5*5, G5*4, | ${rest(30)} | ${line(12)} | G5*15, D#5*15, | ${rest(30)}`, loud: 0.58, pan: 0.3 },
          { by: 'viol', line: `${downbeat('E2')} | ${downbeats('E2', 'G2', 'A2', 'C3', 'B2')} | ${downbeats('D2', 'F2', 'G2', 'Bb2', 'A2')} | ${downbeats('A2', 'C3', 'D3', 'F3', 'E3')} | ${downbeat('E2')} | ${downbeats('C3', 'Eb3', 'F3', 'G3', 'B2')} | ${downbeat('E2')}`, loud: 0.72, pan: 0.15 },
          { by: 'viols', line: `${rest(30)} | G3+B3+E4*30, | A3+D4+F4*30, | C4+E4+A4*30, | G3+B3+E4*30, | G3+C4+Eb4*15, F#3+B3+D#4*15, | ${rest(30)}`, loud: 0.36 },
          { by: 'finger', line: LINES.map((notes) => `X ${rest(notes.length - 1)}`).join(' '), loud: 0.36 },
          { by: 'claves', line: `${rest(120)} | ${between('x')} | ${rest(60)}`, loud: 0.22, pan: 0.4 },
        ],
        close: [
          { by: 'spinet', line: `${line().split(' ').slice(15).join(' ')} E3+B3+E4*15`, loud: 1, pan: -0.1 },
          { by: 'viol', line: "A2*2' .*4 C3*2' .*3 B2*2' .*2 E2*15", loud: 0.85, pan: 0.15 },
          { by: 'finger', line: 'X .*5 X .*4 X .*3 X .*14', loud: 0.45 },
        ],
      }),
    },
    eldritch: {
      how: 'An examination by lamplight. There’s one thing fewer on the list each time the lamp comes round, and she’s very pleased with how quick it’s getting.',
      band: () => ({
        step: 0.226,
        bar: 30,
        beat: 1,
        open: [
          { by: 'felt', line: line(), loud: 1.15, pan: -0.1 },
          { by: 'cello', line: downbeat('E2', 4), loud: 0.62, pan: 0.2 },
          { by: 'glassy', line: LINES.map((notes) => `B4+E5*3, ${rest(notes.length - 3)}`).join(' '), loud: 0.42, pan: 0.35 },
        ],
        body: [
          { by: 'felt', line: `${line()} | ${line(-2)} | ${line(5)} | ${rest(30)} | ${line(-4)} | ${line()}`, loud: 0.9, pan: -0.1 },
          // It's looking at the same list from the far side of the lamp.
          { by: 'saw', line: `${rest(90)} | ${LINES.map(([a, , c], i) => `${a}*${8 - i - 3} ${c}*3~`).join(' ')} | G4*30~ | ${rest(30)}`, loud: 0.45, pan: 0.3 },
          { by: 'cello', line: `${downbeats('E3', 'G2', 'A2', 'C3', 'B2')} | ${downbeats('D3', 'F2', 'G2', 'Bb2', 'A2')} | ${downbeats('A2', 'C3', 'D3', 'F3', 'E3')} | ${downbeats('E2', 'E2', 'E2', 'E2', 'E2')} | ${downbeats('C3', 'Eb3', 'F3', 'G3', 'B2')} | ${downbeat('E2')}`, loud: 0.62, pan: 0.2 },
          { by: 'glassy', line: `${['B4+E5', 'A4+D5', 'E5+A5', 'B4+E5', 'G4+C5', 'B4+E5'].map((lamp) => LINES.map((notes) => `${lamp}*3, ${rest(notes.length - 3)}`).join(' ')).join(' | ')}`, loud: 0.32, pan: 0.35 },
          { by: 'clock', line: `${between('x')}`, loud: 0.28, pan: -0.4 },
          { by: 'drip', line: `${rest(90)} | ${LINES.map((notes) => `x ${rest(notes.length - 1)}`).join(' ')} | ${rest(60)}`, loud: 0.42 },
        ],
        close: [
          { by: 'felt', line: `${line().split(' ').slice(15).join(' ')} E3+B3+E4*15`, loud: 1.1, pan: -0.1 },
          { by: 'cello', line: 'A2*4, . . C3*4, . B2*4, E2*15', loud: 0.62, pan: 0.2 },
          { by: 'glassy', line: 'B4+E5*3, .*3 B4+E5*3, .*2 B4+E5*3, .*1 B4+E5*15,', loud: 0.42, pan: 0.35 },
        ],
      }),
    },
  },
};
