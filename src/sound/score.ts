import type { Player } from './band.ts';

/** How a tune's written down. */
export interface Part {
  player: Player;
  /** See `readLine` in `band.ts`. Lines loop by themselves, so a drum can be short under a long tune. */
  line: string;
  loud: number;
}

export interface Tune {
  /** Seconds a step. */
  step: number;
  /** How late every second step is, as a share of one. */
  swing?: number;
  parts: readonly Part[];
  /** What goes wrong with it: how fast it's really going, and how many semitones off, by step. */
  pace?: (step: number) => number;
  bend?: (step: number) => number;
}

export const part = (player: Player, loud: number, line: string): Part => ({ player, line, loud });

/** Puts chords to a rhythm. One chord a bar, and every `x` in the rhythm becomes that chord. */
export function comp(chords: string, rhythm: string): string {
  const bars = rhythm.split('|');
  return chords
    .split('|')
    .map((chord, i) => (bars[i % bars.length] ?? '').replaceAll('x', chord.trim()))
    .join('|');
}

/** Bars of three: nothing, chord, chord. And what goes under them. */
export const pah = (chord: string, bars: number): string => `. ${chord} ${chord} | `.repeat(bars);
export const oom = (notes: string): string => notes.split(' ').map((note) => `${note} . . | `).join('');

/** This many steps of nothing. */
export const rest = (steps: number): string => '. '.repeat(steps);

/** The same line, from the end to the beginning. */
export function backwards(line: string): string {
  const notes: string[][] = [];
  for (const step of line.split(/[\s|]+/).filter(Boolean)) {
    if (step === '-') notes.at(-1)?.push(step);
    else notes.push([step]);
  }
  return notes.reverse().flat().join(' ');
}
