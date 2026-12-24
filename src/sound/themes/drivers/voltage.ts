import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** The same sensible figure on each of its chords. The third note's the one that's come loose. */
const FIGURES = {
  C: ["C5' E5'", 'D5', "G4' C5' B4' A4' B4'"],
  Am: ["A4' C5'", 'B4', "E4' A4' G4' F4' G4'"],
  F: ["F4' A4'", 'G4', "C5' F5' E5' D5' E5'"],
  G: ["G4' B4'", 'A4', "D5' G5' F5' E5' F5'"],
  Dm: ["D5' F5'", 'E5', "A4' D5' C5' B4' C5'"],
  Em: ["E5' G5'", 'F#5', "B4' E5' D5' C5' D5'"],
} as const;
type Chord = keyof typeof FIGURES;

/** Up one, down one, or where it's supposed to be. */
const figure = (chord: Chord, loose = 0): string => {
  const [before, note, after] = FIGURES[chord];
  return loose ? `${before} ${shift(note, loose * 12)}! ${after}` : `${before} ${note}' ${after}`;
};
const run = (plan: readonly (readonly [Chord, number])[]): string => plan.map(([chord, loose]) => figure(chord, loose)).join(' | ');

const FIRST: readonly (readonly [Chord, number])[] = [['C', 0], ['C', 0], ['C', 1], ['C', 0]];
/** It's never twice after the same number, and she's written that down. */
const PLAN: readonly (readonly [Chord, number])[] = [
  ['Am', 0], ['Am', 0], ['F', 0], ['G', 1], ['C', 0], ['C', 0], ['F', 0], ['G', 0],
  ['C', -1], ['Am', 0], ['F', 0], ['G', 0], ['Dm', 1], ['G', 1], ['C', 0], ['C', 0],
  ['F', 0], ['F', 0], ['Em', 0], ['Em', 0], ['Dm', 0], ['Dm', -1], ['G', 0], ['G', 0],
  ['C', 0], ['Am', 1], ['F', 0], ['G', 0], ['C', 0], ['C', 1],
];
const LAST: readonly (readonly [Chord, number])[] = [['F', 0], ['G', 0]];
const chords = (plan: readonly (readonly [Chord, number])[]): string => plan.map(([chord]) => chord).join(' ');
/** What everybody else does about it. */
const sparks = (plan: readonly (readonly [Chord, number])[], hit: string): string => plan.map(([, loose]) => (loose ? `. . ${hit} . . . . .` : rest(8))).join(' | ');


export const theme: Theme = {
  id: 'voltage',
  motif: figure('C', 1),
  idea: 'A bright, sensible little figure with one loose note in it, that jumps to the wrong octave whenever you’ve stopped expecting it to. Everything else carries on as if that was the plan.',
  cities: {
    normal: {
      how: 'An electric piano off a skip, a double bass and finger clicks. It’s been wired by somebody with a lot of confidence, and the third note’s where the tape came off.',
      band: () => {
        const bass = (list: string) => comp(list, "b*2' . b' f*2' . o' |", { low: 'E2' }).replace(/ \|$/, '');
        const clicks = '. . X . . . X .';
        const sweep = "x . X' x x . X' x";
        return {
          step: 0.163,
          swing: 0.1,
          bar: 8,
          beat: 2,
          open: [
            { by: 'wurli', line: run(FIRST), loud: 1.1, pan: -0.05 },
            { by: 'upright', line: bass(chords(FIRST)), loud: 0.72 },
            { by: 'snap', line: clicks, loud: 0.5, pan: 0.3 },
          ],
          body: [
            { by: 'wurli', line: run(PLAN), loud: 0.86, pan: -0.05 },
            { by: 'upright', line: bass(chords(PLAN)), loud: 0.6 },
            { by: 'archtop', line: `${rest(64)} | ${comp(chords(PLAN.slice(8)), ". x' . . . x' . . |", { mid: 'E4', size: 3 }).replace(/ \|$/, '')}`, loud: 0.38, pan: 0.35 },
            { by: 'hums', line: `${rest(128)} | A4*6, C5*2, | A4*8, | B4*6, G4*2, | E4*8, | F4*6, A4*2, | D5*8, | B4*6, A4*2, | G4*8, | ${rest(48)}`, loud: 0.62, pan: -0.3 },
            { by: 'snap', line: clicks, loud: 0.38, pan: 0.3 },
            { by: 'brush', line: `${rest(64)} | ${again(`${sweep} |`, 22)}`.replace(/ ?\|\s*$/, ''), loud: 0.28, pan: 0.15 },
          ],
          close: [
            { by: 'wurli', line: `${run(LAST)} | C5' E5' D3! G4' C5+E5*4`, loud: 1.1, pan: -0.05 },
            { by: 'upright', line: `${bass(chords(LAST))} | C3*2' . . C2*4`, loud: 0.72 },
            { by: 'snap', line: `${clicks} | ${clicks} | . . X . X . . .`, loud: 0.5, pan: 0.3 },
          ],
        };
      },
    },
    future: {
      how: 'Everything in the building runs off her now. It’s spotless, it’s on time, and once in a while a lift opens on a floor there isn’t.',
      band: () => {
        const by = (line: string) => shift(line, 2);
        const bass = (list: string) => by(comp(list, "b' . b' b' . f' b' . |", { low: 'D1' }).replace(/ \|$/, ''));
        const pads = (list: string) => by(comp(list, 'x*8 |', { mid: 'E4', size: 3 }).replace(/ \|$/, ''));
        const kick = 'X . . . X . . .';
        const tidy = 'x . x . x . x x';
        return {
          step: 0.15,
          bar: 8,
          beat: 2,
          open: [
            { by: 'pulse', line: by(run(FIRST)), loud: 0.8 },
            { by: 'tines', line: by(run(FIRST)), loud: 0.62, pan: 0.2 },
            { by: 'rubber', line: bass(chords(FIRST)), loud: 0.7 },
            { by: 'punch', line: kick, loud: 0.45 },
            { by: 'spark', line: sparks(FIRST, 'X'), loud: 0.5, pan: 0.45 },
          ],
          body: [
            { by: 'pulse', line: by(run(PLAN)), loud: 0.6 },
            { by: 'tines', line: by(run(PLAN)), loud: 0.5, pan: 0.2 },
            { by: 'rubber', line: bass(chords(PLAN)), loud: 0.56 },
            { by: 'warm', line: `${rest(64)} | ${pads(chords(PLAN.slice(8)))}`, loud: 0.36 },
            { by: 'oohs', line: by(`${rest(128)} | A4*6 C5*2 | A4*8 | B4*6 G4*2 | E4*8 | F4*6 A4*2 | D5*8 | B4*6 A4*2 | G4*8 | ${rest(48)}`), loud: 0.5, pan: -0.3 },
            { by: 'punch', line: kick, loud: 0.38 },
            { by: 'chip', line: tidy, loud: 0.3, pan: -0.35 },
            { by: 'clap', line: `${rest(64)} | ${again('. . . . X . . . |', 22)}`.replace(/ ?\|\s*$/, ''), loud: 0.27 },
            { by: 'spark', line: sparks(PLAN, 'X'), loud: 0.42, pan: 0.45 },
          ],
          close: [
            { by: 'pulse', line: by(`${run(LAST)} | C5' E5' D3! G4' C5+E5*4`), loud: 0.8 },
            { by: 'tines', line: by(`${run(LAST)} | C5' E5' D3! G4' C5+G5*4`), loud: 0.62, pan: 0.2 },
            { by: 'rubber', line: `${bass(chords(LAST))} | ${by("C2*2' . . C1*4")}`, loud: 0.7 },
            { by: 'punch', line: `${kick} | ${kick} | X . . . X . . .`, loud: 0.45 },
            { by: 'spark', line: `${rest(16)} | . . X . . . . .`, loud: 0.5, pan: 0.45 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A cabinet of small brass tongues, wound by hand. It plays for the queen on Thursdays. There’s a peg missing from the drum, and she’s got the peg.',
      band: () => {
        const by = (line: string) => shift(line, -3);
        const bass = (list: string) => by(comp(list, "b*2' . . f*2' . . |", { low: 'F2' }).replace(/ \|$/, ''));
        const pipes = (list: string) => by(comp(list, "x*7, . |", { mid: 'E4', size: 3 }).replace(/ \|$/, ''));
        const works = 'x . x . x . x .';
        return {
          step: 0.176,
          bar: 8,
          beat: 2,
          open: [
            { by: 'kalimba', line: by(run(FIRST)), loud: 1.15, pan: -0.05 },
            { by: 'psaltery', line: by(run(FIRST)), loud: 0.42, pan: 0.25 },
            { by: 'bassoon', line: bass(chords(FIRST)), loud: 0.6, pan: -0.25 },
            { by: 'clock', line: works, loud: 0.42, pan: 0.35 },
          ],
          body: [
            { by: 'kalimba', line: by(run(PLAN)), loud: 0.9, pan: -0.05 },
            { by: 'psaltery', line: by(run(PLAN)), loud: 0.34, pan: 0.25 },
            { by: 'bassoon', line: bass(chords(PLAN)), loud: 0.5, pan: -0.25 },
            { by: 'portative', line: `${rest(64)} | ${pipes(chords(PLAN.slice(8)))}`, loud: 0.34, pan: 0.1 },
            { by: 'recorder', line: by(`${rest(128)} | A4*6 C5*2 | A4*8 | B4*6 G4*2 | E4*8 | F4*6 A4*2 | D5*8 | B4*6 A4*2 | G4*8 | ${rest(48)}`), loud: 0.5, pan: -0.35 },
            { by: 'clock', line: works, loud: 0.34, pan: 0.35 },
            { by: 'finger', line: `${rest(64)} | ${again('X . x x . x X . |', 22)}`.replace(/ ?\|\s*$/, ''), loud: 0.36 },
          ],
          close: [
            { by: 'kalimba', line: by(`${run(LAST)} | C5' E5' D3! G4' C5+E5*4`), loud: 1.15, pan: -0.05 },
            { by: 'psaltery', line: by(`${run(LAST)} | C5' E5' D3! G4' C4+G4+C5+E5*4`), loud: 0.45, pan: 0.25 },
            { by: 'bassoon', line: `${bass(chords(LAST))} | ${by("C3*2' . . C2*4").replace('A1', 'A2')}`, loud: 0.6, pan: -0.25 },
            { by: 'clock', line: `${works} | ${works} | x . x . x . . .`, loud: 0.42, pan: 0.35 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A piano that’s been under water, with one key that’s come up somewhere else. She’s found it twice now, in two different rooms.',
      band: () => {
        const by = (line: string) => shift(line, -5);
        const bass = (list: string) => by(comp(list, "b*2' . . f*2' . . |", { low: 'F2' })).replace(/ \|$/, '');
        const reeds = (list: string) => by(comp(list, 'x*7, . |', { mid: 'E4', size: 3 })).replace(/ \|$/, '');
        const works = 'x . x . x . x .';
        return {
          step: 0.18,
          bar: 8,
          beat: 2,
          open: [
            { by: 'sunk', line: by(run(FIRST)), loud: 1.1, pan: -0.05 },
            { by: 'xylo', line: by(run(FIRST)), loud: 0.35, pan: 0.3 },
            { by: 'bassoon', line: bass(chords(FIRST)), loud: 0.6, pan: -0.25 },
            { by: 'clock', line: works, loud: 0.42, pan: 0.35 },
            { by: 'drip', line: sparks(FIRST, 'X'), loud: 0.7, pan: -0.45 },
          ],
          body: [
            { by: 'sunk', line: by(run(PLAN)), loud: 0.88, pan: -0.05 },
            { by: 'xylo', line: by(run(PLAN)), loud: 0.27, pan: 0.3 },
            { by: 'bassoon', line: bass(chords(PLAN)), loud: 0.48, pan: -0.25 },
            { by: 'harmonium', line: `${rest(64)} | ${reeds(chords(PLAN.slice(8)))}`, loud: 0.34, pan: 0.1 },
            { by: 'horn', line: by(`${rest(128)} | A4*6 C5*2 | A4*8 | B4*6 G4*2 | E4*8 | F4*6 A4*2 | D5*8 | B4*6 A4*2 | G4*8 | ${rest(48)}`), loud: 0.55, pan: -0.35 },
            { by: 'clock', line: works, loud: 0.34, pan: 0.35 },
            { by: 'drip', line: sparks(PLAN, 'X'), loud: 0.6, pan: -0.45 },
          ],
          close: [
            { by: 'sunk', line: by(`${run(LAST)} | C5' E5' D3! G4' C5+E5*4`), loud: 1.1, pan: -0.05 },
            { by: 'xylo', line: by(`${run(LAST)} | C5' E5' D3! G4' C5+E5*4`), loud: 0.35, pan: 0.3 },
            { by: 'bassoon', line: `${bass(chords(LAST))} | ${by("C3*2' . . C3*4")}`, loud: 0.6, pan: -0.25 },
            { by: 'clock', line: `${works} | ${works} | x . x . x . . .`, loud: 0.42, pan: 0.35 },
            { by: 'drip', line: `${rest(16)} | . . X . . . . .`, loud: 0.7, pan: -0.45 },
          ],
        };
      },
    },
  },
};
