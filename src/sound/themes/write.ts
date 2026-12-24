import { readLine } from '../band.ts';
import type { Part } from './theme.ts';

/** For writing music down without writing all of it down. Everything here takes and gives lines that `readLine` can read. */

const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const SEMITONES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NOTE = /([A-G])([#b]?)(-?\d)/g;

const numberOf = (letter: string, bend: string): number => (SEMITONES[letter] ?? 0) + (bend === '#' ? 1 : bend === 'b' ? -1 : 0);
const midiOf = (note: string): number => {
  const [, letter = 'C', bend = '', octave = '4'] = /^([A-G])([#b]?)(-?\d)$/.exec(note) ?? [];
  return numberOf(letter, bend) + (Number(octave) + 1) * 12;
};
const nameOf = (midi: number): string => `${NAMES[((midi % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`;

/** The same, this many semitones higher. */
export const shift = (line: string, by: number): string => line.replace(NOTE, (note) => nameOf(midiOf(note) + by));

/** The same, this many times as long. Only whole ones. */
export const slow = (line: string, times: number): string =>
  line
    .split(/\s+/)
    .map((step) => (/^[|{]/.test(step) || !step ? step : step.includes('*') ? step.replace(/\*(\d+)/, (_, n) => `*${Number(n) * times}`) : `${step}*${times}`))
    .join(' ');

export const rest = (steps: number): string => `.*${steps}`;

export const again = (line: string, times: number): string => Array.from({ length: times }, () => line).join(' ');

/** Louder or quieter from here. */
export const at = (loud: number, line: string): string => `{${loud}} ${line} {1}`;

const lengthOf = (line: string): number => readLine(line).steps;
const longest = (parts: readonly Part[]): number => Math.max(...parts.map(({ line }) => lengthOf(line)));
const filled = (line: string, steps: number): string => Array.from({ length: steps / lengthOf(line) }, () => line.replace(/[\s|]+$/, '')).join(' | ');

/** And then another stretch. Whoever isn't in it sits it out, and whoever's new has been waiting. */
export function andThen(parts: readonly Part[], more: readonly Part[]): Part[] {
  const [before, after] = [longest(parts), longest(more)];
  return [
    ...parts.map((part) => ({ ...part, line: `${filled(part.line, before)} | ${rest(after)}` })),
    ...more.map((part) => ({ ...part, line: `${rest(before)} | ${filled(part.line, after)}` })),
  ];
}

/* Chords */

/** How far each note is above the root, with the ones that matter first. */
const KINDS: Record<string, readonly number[]> = {
  '': [0, 4, 7], m: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8], '5': [0, 7], sus2: [0, 2, 7], sus4: [0, 5, 7],
  '6': [4, 9, 0, 7], m6: [3, 9, 0, 7], '69': [4, 9, 2, 7], add9: [4, 2, 0, 7], madd9: [3, 2, 0, 7],
  '7': [4, 10, 0, 7], maj7: [4, 11, 0, 7], m7: [3, 10, 0, 7], mM7: [3, 11, 0, 7], '7sus4': [5, 10, 0, 7], dim7: [3, 9, 0, 6], m7b5: [3, 10, 6, 0],
  '9': [4, 10, 2, 7], maj9: [4, 11, 2, 7], m9: [3, 10, 2, 7], '9sus4': [5, 10, 2, 7], '7b9': [4, 10, 1, 7], '7#9': [4, 10, 3, 7], '7#11': [4, 10, 6, 0], '7b13': [4, 10, 8, 0], '13': [4, 10, 9, 2], '7#5': [4, 10, 8, 0],
  'maj7#11': [4, 11, 6, 0], maj13: [4, 11, 9, 2], m11: [3, 10, 5, 2],
};

interface Chord {
  root: number;
  bass: number;
  tones: readonly number[];
  /** How many times round the rhythm. */
  long: number;
}

function readChord(text: string): Chord {
  const [, letter = '', bend = '', kind = '', under, underBend = '', long = '1'] = /^([A-G])([#b]?)([^/:]*)(?:\/([A-G])([#b]?))?(?::(\d+))?$/.exec(text) ?? [];
  const tones = KINDS[kind];
  if (!letter || !tones) throw new Error(`"${text}" isn't a chord anybody here knows`);
  const root = numberOf(letter, bend);
  return { root, bass: under ? numberOf(under, underBend) : root, tones, long: Number(long) };
}

const near = (pitch: number, to: number): number => to + ((((pitch - to) % 12) + 18) % 12) - 6;

/** Every way of stacking these with the notes in some order, close together, near the middle. */
function voicings(tones: readonly number[], size: number, middle: number): number[][] {
  const picked = Array.from({ length: size }, (_, i) => tones[i % tones.length] as number);
  const classes = [...new Set(picked.map((tone) => ((tone % 12) + 12) % 12))].sort((a, b) => a - b);
  const all: number[][] = [];
  for (let first = 0; first < classes.length; first++) {
    for (const octave of [-12, 0, 12]) {
      const stack: number[] = [];
      let last = near(classes[first] as number, middle) + octave - 1;
      for (let i = 0; i < size; i++) {
        const want = classes[(first + i) % classes.length] as number;
        last += 1 + (((want - last - 1) % 12) + 12) % 12;
        stack.push(last);
      }
      all.push(stack);
    }
  }
  return all;
}

const mean = (stack: readonly number[]): number => stack.reduce((sum, note) => sum + note, 0) / stack.length;

export interface How {
  /** Roughly where the chords sit, and the lowest the bass goes. */
  mid?: string;
  low?: string;
  /** How many notes to a chord. */
  size?: number;
}

/**
 * Chords, played to a rhythm. `Dm G7/B C:2` is a chord for each time round the rhythm, and `:2` is
 * twice round. In the rhythm, `x` is the chord and `X` a hard one, `1` to `6` are its notes from
 * the bottom up, and `b`, `t`, `f` and `o` are the root, third, fifth and octave down in the bass.
 * They can be put together, like `bx`, and take lengths and marks like any other note.
 */
export function comp(chords: string, rhythm: string, { mid = 'E4', low = 'E2', size = 3 }: How = {}): string {
  const middle = midiOf(mid);
  const floor = midiOf(low);
  let was: number[] | null = null;
  const beats = rhythm.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  for (const symbol of chords.split(/[\s|]+/).filter(Boolean)) {
    const { root, bass, tones, long } = readChord(symbol);
    const pitches = tones.map((tone) => root + tone);
    const cost = (stack: readonly number[]): number =>
      Math.abs(mean(stack) - middle) * 0.6 + (was ? stack.reduce((sum, note, i) => sum + Math.abs(note - ((was as number[])[i] ?? note)), 0) / stack.length : 0);
    const stack = voicings(pitches, size, middle).reduce((best, next) => (cost(next) < cost(best) ? next : best));
    was = stack;
    const down = (pitch: number) => floor + ((((pitch - floor) % 12) + 12) % 12);
    const third = root + (tones.find((tone) => tone === 3 || tone === 4) ?? 7);
    const fifth = root + (tones.find((tone) => tone >= 6 && tone <= 8) ?? 7);
    const bottom = down(bass);
    const above = (pitch: number) => bottom + ((((pitch - bottom) % 12) + 12) % 12);
    for (let round = 0; round < long; round++) {
      for (const beat of beats) {
        const [, what = '', marks = '', length = '', more = ''] = /^([^',_!~*]+)([',_!~]*)(\*\d+)?([',_!~]*)$/.exec(beat) ?? [];
        if (/^[|.{-]/.test(beat)) {
          out.push(beat);
          continue;
        }
        const notes = new Set<number>();
        for (const letter of what) {
          if (letter === 'x' || letter === 'X') for (const note of stack) notes.add(note);
          else if (letter === 'b') notes.add(bottom);
          else if (letter === 'o') notes.add(bottom + 12);
          else if (letter === 't') notes.add(above(third));
          // Below the root if there's room, because that's where a bass player's hand is.
          else if (letter === 'f') notes.add(above(fifth) - 12 >= floor ? above(fifth) - 12 : above(fifth));
          else {
            const n = Number(letter) - 1;
            notes.add((stack[n % stack.length] as number) + 12 * Math.floor(n / stack.length));
          }
        }
        out.push([...notes].sort((a, b) => a - b).map(nameOf).join('+') + (what.includes('X') ? '!' : '') + marks + more + length);
      }
    }
  }
  return out.join(' ');
}
