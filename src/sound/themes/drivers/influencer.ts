import type { Theme } from '../theme.ts';
import { again, comp, rest, shift, slow } from '../write.ts';

/** Two seconds of it, and a run-up to the second line. */
const HOOK = "E5' E5' . B4' D5*2 . C#5' | B4' . A4' B4 . E5 F#5 G#5'!";
const CHORDS = 'E D A B';

/** How far up each go is, and how long it leaves before the next. The long ones are when he's stopped. */
const TAKES: readonly (readonly [up: number, gap: number])[] = [
  [0, 8], [1, 8], [2, 8], [3, 40],
  [1, 8], [2, 8], [4, 8], [5, 40],
  [0, 4], [2, 4], [4, 4], [6, 36],
];

const takes = (part: (up: number, i: number) => string, meanwhile: (gap: number, up: number) => string = rest): string =>
  TAKES.map(([up, gap], i) => `${part(up, i)} | ${meanwhile(gap, up)}`).join(' | ');
/** Somebody's still there. */
const quiet = (gap: number, up: number, low = 0): string => (gap < 20 ? rest(gap) : `${rest(12)} ${shift('B4*6,', up + low)} ${shift('E4*8,', up + low)} ${rest(gap - 26)}`);
/** Only once he's decided it needs more. */
const brighter = (from: number, line: (up: number) => string) => (up: number, i: number) => (i % 4 >= from ? line(up) : rest(16));

export const theme: Theme = {
  id: 'influencer',
  motif: HOOK,
  idea: 'The first two seconds of something very catchy, and then the first two seconds of it again, a bit brighter. It never gets as far as the second line. When it stops it’s very quiet.',
  cities: {
    normal: {
      how: 'Whistling, a nylon guitar and a lot of clapping, like an advert for a bank. Then the room afterwards, and one piano.',
      band: () => {
        const strum = (up: number) => shift(comp(CHORDS, "x' . x x'", { mid: 'B3', size: 4 }), up);
        const bass = (up: number) => shift("E2' . . E2' D2*2' . D2' A2' . . A2' B2' . B2' B2'", up);
        const stomp = 'X . . x X . x . X . . x X . . .';
        const clap = '. . . . X . . . . . . . X . X X';
        return {
          step: 0.126,
          bar: 4,
          beat: 4,
          open: [
            { by: 'ocarina', line: `${HOOK} | ${rest(8)} | ${shift(HOOK, 1)} | ${rest(8)}`, loud: 1.05 },
            { by: 'nylon', line: `${strum(0)} | ${rest(8)} | ${strum(1)} | ${rest(8)}`, loud: 0.62, pan: -0.3 },
            { by: 'fingers', line: `${bass(0)} | ${rest(8)} | ${bass(1)} | ${rest(8)}`, loud: 0.75 },
            { by: 'stomp', line: `${stomp} | ${rest(8)} | ${stomp} | ${rest(8)}`, loud: 0.6 },
            { by: 'clap', line: `${rest(24)} | ${clap} | ${rest(8)}`, loud: 0.42, pan: 0.2 },
            { by: 'glock', line: `${rest(24)} | ${shift(HOOK, 13)} | ${rest(8)}`, loud: 0.26, pan: 0.35 },
          ],
          body: [
            { by: 'ocarina', line: takes((up) => shift(HOOK, up)), loud: 0.82 },
            { by: 'nylon', line: takes(strum), loud: 0.5, pan: -0.3 },
            { by: 'fingers', line: takes(bass), loud: 0.62 },
            { by: 'stomp', line: takes(() => stomp), loud: 0.5 },
            { by: 'clap', line: takes(brighter(1, () => clap)), loud: 0.34, pan: 0.2 },
            { by: 'glock', line: takes(brighter(2, (up) => shift(HOOK, up + 12))), loud: 0.24, pan: 0.35 },
            { by: 'oohs', line: takes(brighter(2, (up) => shift('G#4+B4*4 F#4+A4*4 | E4+A4*4 F#4+B4*4', up))), loud: 0.36, pan: 0.1 },
            { by: 'tambourine', line: takes(brighter(3, () => 'x x X x x x X x x x X x x x X x')), loud: 0.24, pan: -0.2 },
            { by: 'felt', line: takes(() => rest(16), (gap, up) => quiet(gap, up)), loud: 0.62 },
          ],
          close: [
            { by: 'ocarina', line: `${shift(HOOK, 3)} | ${rest(32)}`, loud: 1 },
            { by: 'nylon', line: `${strum(3)} | ${rest(32)}`, loud: 0.6, pan: -0.3 },
            { by: 'fingers', line: `${bass(3)} | ${rest(32)}`, loud: 0.72 },
            { by: 'stomp', line: `${stomp} | ${rest(32)}`, loud: 0.6 },
            { by: 'clap', line: `${clap} | ${rest(32)}`, loud: 0.42, pan: 0.2 },
            { by: 'glock', line: `${shift(HOOK, 15)} | ${rest(32)}`, loud: 0.26, pan: 0.35 },
            // The second line. It turns out there was one.
            { by: 'felt', line: `${rest(32)} ${shift('A4*4, E4*4,', 3)} ${shift('A3+C#4*8,', 3)}`, loud: 0.95 },
          ],
        };
      },
    },
    future: {
      how: 'Everything at once, and very pleased to be here, for exactly two seconds. The building goes back to humming one note, and it’s heard him before.',
      band: () => {
        const up5 = (line: string) => shift(line, 1);
        const hit = (up: number) => up5(shift(comp(CHORDS, "x'! . . x'", { mid: 'B3', size: 4 }), up));
        const bass = (up: number) => up5(shift("E1' . E2' E1' D1' . D2' D1' A1' . A2' A1' B1' . B1' B2'", up));
        const kick = 'X . . . X . . . X . . . X . X .';
        const clap = '. . . . X . . . . . . . X . X X';
        const hum = (gap: number, up: number) => (gap < 20 ? rest(gap) : `. . ${shift('E3+B3', up)}*${gap - 6}, . . . .`);
        return {
          step: 0.119,
          bar: 4,
          beat: 4,
          open: [
            { by: 'pulse', line: up5(`${HOOK} | ${rest(8)} | ${shift(HOOK, 1)} | ${rest(8)}`), loud: 0.75 },
            { by: 'blip', line: up5(`${shift(HOOK, 12)} | ${rest(8)} | ${shift(HOOK, 13)} | ${rest(8)}`), loud: 0.62, pan: 0.2 },
            { by: 'stab', line: `${rest(24)} | ${hit(1)} | ${rest(8)}`, loud: 0.5, pan: -0.2 },
            { by: 'rubber', line: `${bass(0)} | ${rest(8)} | ${bass(1)} | ${rest(8)}`, loud: 0.75 },
            { by: 'punch', line: `${kick} | ${rest(8)} | ${kick} | ${rest(8)}`, loud: 0.62 },
            { by: 'clap', line: `${rest(24)} | ${clap} | ${rest(8)}`, loud: 0.45 },
          ],
          body: [
            { by: 'pulse', line: takes((up) => up5(shift(HOOK, up))), loud: 0.55 },
            { by: 'blip', line: takes((up) => up5(shift(HOOK, up + 12))), loud: 0.5, pan: 0.2 },
            { by: 'stab', line: takes(brighter(1, hit)), loud: 0.4, pan: -0.2 },
            { by: 'rubber', line: takes(bass), loud: 0.6 },
            { by: 'crystal', line: takes(brighter(2, (up) => up5(shift("G#5' G#5' . E5' F#5*2 . E5' | D5' . C#5' D5 . G#5 A5 B5'!", up)))), loud: 0.4, pan: 0.4 },
            { by: 'punch', line: takes(() => kick), loud: 0.5 },
            { by: 'clap', line: takes(brighter(1, () => clap)), loud: 0.36 },
            { by: 'chip', line: takes(brighter(2, () => again('x x X x', 4))), loud: 0.3, pan: -0.35 },
            { by: 'warm', line: takes(() => rest(16), (gap, up) => up5(hum(gap, up))), loud: 0.27 },
            { by: 'tines', line: takes(() => rest(16), (gap, up) => up5(quiet(gap, up))), loud: 0.55 },
          ],
          close: [
            { by: 'pulse', line: up5(`${shift(HOOK, 3)} | ${rest(32)}`), loud: 0.72 },
            { by: 'blip', line: up5(`${shift(HOOK, 15)} | ${rest(32)}`), loud: 0.6, pan: 0.2 },
            { by: 'stab', line: `${hit(3)} | ${rest(32)}`, loud: 0.5, pan: -0.2 },
            { by: 'rubber', line: `${bass(3)} | ${rest(32)}`, loud: 0.72 },
            { by: 'punch', line: `${kick} | ${rest(32)}`, loud: 0.62 },
            { by: 'clap', line: `${clap} | ${rest(32)}`, loud: 0.45 },
            { by: 'tines', line: up5(`${rest(32)} ${shift('A4*4, E4*4,', 3)} ${shift('A3+C#4*8,', 3)}`), loud: 0.9 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A fiddle and a tambourine on the back of a cart, drawing a crowd for whatever’s behind the curtain. A lute sits behind it with nothing to show anybody.',
      band: () => {
        const by = (line: string) => shift(line, -4);
        const strum = (up: number) => by(shift(comp(CHORDS, "x' . x x'", { mid: 'B3', size: 3 }), up));
        const bass = (up: number) => by(shift("E3' . . E3' D3*2' . D3' A2' . . A2' B2' . B2' B2'", up));
        const drum = 'X . x x X . x . X . x x X x X X';
        return {
          step: 0.133,
          bar: 4,
          beat: 4,
          open: [
            { by: 'fiddle', line: by(`${HOOK} | ${rest(8)} | ${shift(HOOK, 1)} | ${rest(8)}`), loud: 0.95 },
            { by: 'cittern', line: `${strum(0)} | ${rest(8)} | ${strum(1)} | ${rest(8)}`, loud: 0.5, pan: 0.3 },
            { by: 'bassoon', line: `${bass(0)} | ${rest(8)} | ${bass(1)} | ${rest(8)}`, loud: 0.62, pan: -0.2 },
            { by: 'tabor', line: `${drum} | ${rest(8)} | ${drum} | ${rest(8)}`, loud: 0.5 },
            { by: 'tambourine', line: `${rest(24)} | x x X x x x X x x x X x x x X X | ${rest(8)}`, loud: 0.3, pan: -0.3 },
            { by: 'whistle', line: by(`${rest(24)} | ${shift(HOOK, 13)} | ${rest(8)}`), loud: 0.4, pan: 0.15 },
          ],
          body: [
            { by: 'fiddle', line: takes((up) => by(shift(HOOK, up))), loud: 0.72 },
            { by: 'cittern', line: takes(strum), loud: 0.42, pan: 0.3 },
            { by: 'bassoon', line: takes(bass), loud: 0.5, pan: -0.2 },
            { by: 'tabor', line: takes(() => drum), loud: 0.4 },
            { by: 'tambourine', line: takes(brighter(1, () => 'x x X x x x X x x x X x x x X X')), loud: 0.24, pan: -0.3 },
            { by: 'whistle', line: takes(brighter(2, (up) => by(shift(HOOK, up + 12)))), loud: 0.36, pan: 0.15 },
            { by: 'handbell', line: takes(brighter(3, (up) => by(shift('G#5*4 F#5*4 | E5*4 F#5*4', up)))), loud: 0.3, pan: 0.4 },
            { by: 'lute', line: takes(() => rest(16), (gap, up) => by(quiet(gap, up))), loud: 0.72, pan: 0.1 },
          ],
          close: [
            { by: 'fiddle', line: by(`${shift(HOOK, 3)} | ${rest(32)}`), loud: 0.92 },
            { by: 'cittern', line: `${strum(3)} | ${rest(32)}`, loud: 0.5, pan: 0.3 },
            { by: 'bassoon', line: `${bass(3)} | ${rest(32)}`, loud: 0.6, pan: -0.2 },
            { by: 'tabor', line: `${drum} | ${rest(32)}`, loud: 0.5 },
            { by: 'whistle', line: by(`${shift(HOOK, 15)} | ${rest(32)}`), loud: 0.4, pan: 0.15 },
            { by: 'lute', line: by(`${rest(32)} ${shift('A4*4, E4*4,', 3)} ${shift('A3+C#4*8,', 3)}`), loud: 1.05, pan: 0.1 },
          ],
        };
      },
    },
    eldritch: {
      how: 'He’s filming it on the beach. Every time he stops to check how it’s doing, something out past the buoys has a go at it, slowly and very well.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const strum = (up: number) => by(shift(comp(CHORDS, "x' . x x'", { mid: 'B3', size: 3 }), up));
        const bass = (up: number) => by(shift("E2' . . E2' D2*2' . D2' A2' . . A2' B2' . B2' B2'", up));
        const drum = 'X . x x X . x . X . x x X x X X';
        const theirs = (up: number) => by(shift(slow(HOOK.replace(/['!|]/g, ''), 2), up - 12));
        const past = (gap: number, up: number) => (gap < 20 ? rest(gap) : `${rest((gap - 32) / 2)} ${theirs(up)} ${rest((gap - 32) / 2)}`);
        return {
          step: 0.133,
          bar: 4,
          beat: 4,
          open: [
            { by: 'xylo', line: by(`${HOOK} | ${rest(8)} | ${shift(HOOK, 1)} | ${rest(8)}`), loud: 1.05, pan: -0.1 },
            { by: 'harmonium', line: `${strum(0)} | ${rest(8)} | ${strum(1)} | ${rest(8)}`, loud: 0.55, pan: 0.3 },
            { by: 'bassClarinet', line: `${bass(0)} | ${rest(8)} | ${bass(1)} | ${rest(8)}`, loud: 0.7, pan: -0.25 },
            { by: 'frame', line: `${drum} | ${rest(8)} | ${drum} | ${rest(8)}`, loud: 0.5 },
            { by: 'clarinet', line: by(`${rest(24)} | ${shift(HOOK, 1)} | ${rest(8)}`), loud: 0.6, pan: 0.15 },
          ],
          body: [
            { by: 'xylo', line: takes((up) => by(shift(HOOK, up))), loud: 0.82, pan: -0.1 },
            { by: 'harmonium', line: takes(strum), loud: 0.42, pan: 0.3 },
            { by: 'bassClarinet', line: takes(bass), loud: 0.55, pan: -0.25 },
            { by: 'frame', line: takes(() => drum), loud: 0.4 },
            { by: 'wood', line: takes(brighter(1, () => 'x x X x x x X x x x X x x x X X')), loud: 0.28, pan: -0.35 },
            { by: 'clarinet', line: takes(brighter(2, (up) => by(shift(HOOK, up)))), loud: 0.5, pan: 0.15 },
            { by: 'celesta', line: takes(brighter(3, (up) => by(shift('G#5*4 F#5*4 | E5*4 F#5*4', up)))), loud: 0.4, pan: 0.4 },
            { by: 'horn', line: takes(() => rest(16), past), loud: 0.62, pan: 0.2, wet: 0.8 },
            { by: 'tide', line: takes(() => rest(16), (gap) => (gap < 20 ? rest(gap) : `x ${rest(gap - 1)}`)), loud: 0.4, pan: -0.2 },
          ],
          close: [
            { by: 'xylo', line: by(`${shift(HOOK, 3)} | ${rest(32)}`), loud: 1, pan: -0.1 },
            { by: 'harmonium', line: `${strum(3)} | ${rest(32)}`, loud: 0.55, pan: 0.3 },
            { by: 'bassClarinet', line: `${bass(3)} | ${rest(32)}`, loud: 0.7, pan: -0.25 },
            { by: 'frame', line: `${drum} | ${rest(32)}`, loud: 0.5 },
            { by: 'horn', line: `${rest(16)} | ${theirs(3)}`, loud: 0.8, pan: 0.2, wet: 0.8 },
          ],
        };
      },
    },
  },
};
