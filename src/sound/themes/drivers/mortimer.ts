import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Correct, except for the two little ones on the way in. */
const PROCESSION = "D4*6 E4' F4' | E4*4 D4*4 | A4*6 B4' C#5' | D5*7 .";
const REGRETS = "F5*6 E5' D5' | C#5*4 E5*4 | D5*3 C5' Bb4*3 G4' | A4*7 .";
const RESPECTS = "D4*6 E4' F4' | G4*4 Bb4*4 | A4*3 F4' E4*3 C#4' | D4*7 .";
/** Nobody was looking. */
const SKIP = "C5*2 . A4' F4*2 . A4' | D5*2 . Bb4' G4*2 . Bb4' | C5*2 . A4' F4 G4 A4 C5 | Bb4*2 . G4' C4*2' . . | C5*2 . A4' F4*2 . A4' | D5*2 . F5' D5*2 . Bb4'";
/** Somebody was. */
const AHEM = 'A4*6, . . | G#4*7, .';

export const theme: Theme = {
  id: 'mortimer',
  motif: PROCESSION,
  idea: 'Slow, correct and beautifully turned out, with a spring in its step that it’s trying to hide.',
  cities: {
    normal: {
      how: 'A chapel organ and some viols in black gloves. It’s the double bass that keeps nearly skipping, and it looks straight ahead every time.',
      band: () => {
        const slow = (chords: string) => comp(chords, 'x*7, . |', { mid: 'A3', size: 3 });
        const tread = (chords: string) => comp(chords, "b*2' . . f*2' . . |", { low: 'D2' });
        const nearly = (chords: string) => comp(chords, "b*2' . . f*2' b' f' |", { low: 'D2' });
        const skipping = (chords: string) => comp(chords, "b*2' . x' f*2' . x' |", { mid: 'F3', low: 'F2' });
        return {
          step: 0.217,
          bar: 8,
          beat: 2,
          open: [
            { by: 'organ', line: PROCESSION, loud: 1, pan: -0.05 },
            { by: 'viols', line: slow('Dm Asus4 F/A D'), loud: 0.42, pan: -0.3 },
            { by: 'pizz', line: tread('Dm A F D').replace(/\. \. \|(?=[^|]*$)/, "D3' D3' |"), loud: 0.75, pan: 0.25 },
            { by: 'tubular', line: `D4*8, | ${rest(24)}`, loud: 0.36, pan: 0.4 },
          ],
          body: [
            { by: 'organ', line: `${REGRETS} | ${RESPECTS} | ${rest(64)} | ${PROCESSION} | ${RESPECTS}`, loud: 0.75, pan: -0.05 },
            { by: 'clarinet', line: `${rest(64)} | ${SKIP} | ${AHEM} | ${rest(64)}`, loud: 0.62, pan: -0.2 },
            { by: 'viols', line: `${slow('Bb A7 Gm A7 Dm Gm A7 Dm')} ${rest(48)} | ${slow('D7 E7')} ${slow('Dm Asus4 F/A Bb Dm Gm A7 D')}`, loud: 0.36, pan: -0.3 },
            { by: 'pizz', line: `${tread('Bb A7')} ${nearly('Gm A7')} ${tread('Dm Gm')} ${nearly('A7 Dm')} ${skipping('F Bb F C7 F Bb')} D3*2' . . . . . . | E2*2' . . . . . . | ${tread('Dm A F')} ${nearly('Bb')} ${tread('Dm Gm A7')} ${nearly('D')}`, loud: 0.6, pan: 0.25 },
            { by: 'brush', line: `${rest(64)} | ${again("x . X' x x . X' x |", 6)} ${rest(80)}`, loud: 0.34, pan: 0.15 },
            { by: 'cello', line: `${rest(128)} | A3*7, . | D4*7, . | C4*7, . | D4*4, F4*4, | A3*7, . | Bb3*4, D4*4, | C#4*7, . | A3*7, .`, loud: 0.5, pan: 0.1 },
            { by: 'tubular', line: `${rest(128)} | D4*8, | ${rest(56)}`, loud: 0.27, pan: 0.4 },
          ],
          close: [
            { by: 'organ', line: "A4*3 F4' E4*3 C#4' | D4*8", loud: 1, pan: -0.05 },
            { by: 'viols', line: 'G3+C#4*7, . | F#3+A3+D4*8,', loud: 0.45, pan: -0.3 },
            { by: 'pizz', line: "A2*2' . . A2*2' . A2' | D2*2' . . . D3' D3' D3'", loud: 0.72, pan: 0.25 },
          ],
        };
      },
    },
    future: {
      how: 'Glass, soft lighting and a carpet that swallows your shoes. There’s a dance on in the room underneath, and that’s his as well.',
      band: () => {
        const up = (line: string) => shift(line, 12);
        const soft = (chords: string) => comp(chords, 'x*8 |', { mid: 'D4', size: 4 });
        const under = (chords: string) => comp(chords, "b*2 . b' . b' f' . |", { low: 'D1' });
        // The tune's correct. This is what's coming up through the floor.
        const floor = 'X . x . X . x .';
        return {
          step: 0.208,
          bar: 8,
          beat: 2,
          open: [
            { by: 'crystal', line: up(PROCESSION), loud: 0.85, pan: -0.05 },
            { by: 'sine', line: PROCESSION, loud: 0.5 },
            { by: 'warm', line: soft('Dm Asus4 F/A D'), loud: 0.4 },
            { by: 'sub', line: under('Dm A7 F D'), loud: 0.62 },
            { by: 'thump', line: floor, loud: 0.42 },
          ],
          body: [
            { by: 'crystal', line: up(`${REGRETS} | ${RESPECTS} | ${rest(64)} | ${PROCESSION} | ${RESPECTS}`), loud: 0.58, pan: -0.05 },
            { by: 'sine', line: `${REGRETS} | ${RESPECTS} | ${rest(64)} | ${PROCESSION} | ${RESPECTS}`, loud: 0.4 },
            // Somebody's left the door open.
            { by: 'pulse', line: `${rest(64)} | ${SKIP} | ${AHEM} | ${rest(64)}`, loud: 0.5, pan: 0.1 },
            { by: 'warm', line: `${soft('Bb A7 Gm A7 Dm Gm A7 Dm')} ${soft('F Bb F C7 F Bb D7 E7')} ${soft('Dm Asus4 F/A Bb Dm Gm A7 D')}`, loud: 0.34 },
            { by: 'sub', line: `${under('Bb A7 Gm A7 Dm Gm A7 Dm')} ${under('F Bb F C7 F Bb')} D2*7 . | E2*7 . | ${under('Dm A7 F Bb Dm Gm A7 D')}`, loud: 0.5 },
            { by: 'rubber', line: `${rest(64)} | ${comp('F Bb F C7 F Bb', "b' . b' o' . b' f' o' |", { low: 'E1' })} ${rest(80)}`, loud: 0.5, pan: 0.05 },
            { by: 'thump', line: `${again(`${floor} |`, 14)} ${rest(16)} | ${again(`${floor} |`, 8)}`, loud: 0.36 },
            { by: 'hush', line: `${rest(64)} | ${again('. x X x . x X x |', 6)} ${rest(80)}`, loud: 0.42, pan: 0.25 },
            { by: 'clap', line: `${rest(64)} | ${again('. . X . . . X . |', 6)} ${rest(80)}`, loud: 0.3 },
          ],
          close: [
            { by: 'crystal', line: up("A4*3 F4' E4*3 C#4' | D4*8"), loud: 0.85, pan: -0.05 },
            { by: 'sine', line: "A4*3 F4' E4*3 C#4' | D4*8", loud: 0.5 },
            { by: 'warm', line: 'G3+C#4+E4*8 | F#3+A3+D4+E4*8', loud: 0.45 },
            { by: 'sub', line: "A1*2 . A1' . A1' E2' . | D2*8", loud: 0.62 },
            { by: 'thump', line: 'X . x . X . x . | X . . . . . . .', loud: 0.42 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Four viols in a row with their hats off, and a tenor recorder reading the names. The lute’s at the back, and one of its feet is going.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const slow = (chords: string) => by(comp(chords, 'x*7, . |', { mid: 'A3', size: 3 }));
        const foot = (chords: string) => by(comp(chords, "b*2, . . . . 1' 2' |", { mid: 'D4', low: 'D3' }));
        const galliard = (chords: string) => by(comp(chords, "b*2' . 3' f*2' . 3' |", { mid: 'F4', low: 'F2' }));
        return {
          step: 0.228,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tenor', line: by(PROCESSION), loud: 1.05, pan: -0.05 },
            { by: 'viols', line: slow('Dm Asus4 F/A D'), loud: 0.62 },
            { by: 'gamba', line: by('D3*7, . | A2*7, . | F2*7, . | D3*7, .'), loud: 0.6, pan: 0.2 },
            { by: 'lute', line: foot('Dm A7 F D'), loud: 0.62, pan: 0.35 },
            { by: 'frame', line: 'X . . . . . . . | x . . . . . . .', loud: 0.5 },
          ],
          body: [
            { by: 'tenor', line: by(`${REGRETS} | ${RESPECTS} | ${rest(64)} | ${PROCESSION} | ${RESPECTS}`), loud: 0.8, pan: -0.05 },
            { by: 'recorder', line: by(`${rest(64)} | ${shift(SKIP, 12)} | ${rest(16)} | ${rest(64)}`), loud: 0.5, pan: -0.25 },
            { by: 'viols', line: `${slow('Bb A7 Gm A7 Dm Gm A7 Dm')} ${rest(48)} | ${slow('D7 E7')} ${slow('Dm Asus4 F/A Bb Dm Gm A7 D')}`, loud: 0.5 },
            { by: 'gamba', line: by(`Bb2*7, . | A2*7, . | G2*7, . | A2*7, . | D3*7, . | G2*7, . | A2*7, . | D3*7, . | F2*3' . C3*3' . | Bb2*3' . D3*3' . | F2*3' . C3*3' . | C3*3' . C3*3' . | F2*3' . C3*3' . | Bb2*3' . D3*3' . | D3*6, . . | E2*7, . | D3*7, . | A2*7, . | F2*7, . | Bb2*7, . | D3*7, . | G2*7, . | A2*7, . | D3*7, .`), loud: 0.52, pan: 0.2 },
            { by: 'lute', line: `${foot('Bb A7 Gm A7 Dm Gm A7 Dm')} ${galliard('F Bb F C7 F Bb')} ${rest(16)} | ${foot('Dm A7 F Bb Dm Gm A7 D')}`, loud: 0.55, pan: 0.35 },
            { by: 'frame', line: `${again('X . . . . . . . | x . . . . . . . |', 4)} ${again('X . x x . x X . |', 6)} ${rest(16)} | ${again('X . . . . . . . | x . . . . . . . |', 4)}`, loud: 0.4 },
            { by: 'bell', line: `${rest(128)} | ${by('D4*8,')} | ${rest(56)}`, loud: 0.2, pan: -0.4 },
          ],
          close: [
            { by: 'tenor', line: by("A4*3 F4' E4*3 C#4' | D4*8"), loud: 1.05, pan: -0.05 },
            { by: 'viols', line: by('G3+C#4*7, . | F#3+A3*8,'), loud: 0.62 },
            { by: 'gamba', line: by('A2*7, . | D3*8,'), loud: 0.62, pan: 0.2 },
            { by: 'lute', line: by("A3*2, . . . . E4' G4' | F#4*2, . . . . D4' D4'"), loud: 0.62, pan: 0.35 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A cello on a barge, going up the estuary dead straight in its good coat. There’s a clarinet keeping level with it on the bank, and there’s nobody about, so it’s skipping.',
      band: () => {
        const by = (line: string) => shift(line, -3);
        const still = (chords: string) => by(comp(chords, 'x*7, . |', { mid: 'B3', size: 3 }));
        const foot = (chords: string) => by(comp(chords, "b*2, . . . . 1' 2' |", { mid: 'D4', low: 'D3' }));
        const bank = (chords: string) => by(comp(chords, "b*2' . 3' f*2' . 3' |", { mid: 'F4', low: 'F2' }));
        const toll = by('A4*16,');
        return {
          step: 0.232,
          bar: 8,
          beat: 2,
          open: [
            { by: 'cello', line: by(PROCESSION), loud: 1.05, pan: -0.1 },
            { by: 'harmonium', line: still('Dm Asus4 F/A D').replace(/ \|$/, ''), loud: 0.52, pan: 0.15 },
            { by: 'sunk', line: foot('Dm A7 F D').replace(/ \|$/, ''), loud: 0.62, pan: 0.35 },
            { by: 'buoy', line: `${toll} | ${toll}`, loud: 0.4, pan: -0.45 },
            { by: 'tide', line: `x ${rest(31)}`, loud: 0.36, pan: 0.2 },
          ],
          body: [
            { by: 'cello', line: by(`${REGRETS} | ${RESPECTS} | ${rest(48)} | ${AHEM} | ${PROCESSION} | ${RESPECTS}`), loud: 0.82, pan: -0.1 },
            { by: 'clarinet', line: by(`${rest(64)} | ${SKIP} | ${rest(80)}`), loud: 0.72, pan: 0.3 },
            { by: 'harmonium', line: `${still('Bb A7 Gm A7 Dm Gm A7 Dm')} ${rest(48)} | ${still('D7 E7 Dm Asus4 F/A Bb Dm Gm A7 D')}`.replace(/ \|$/, ''), loud: 0.4, pan: 0.15 },
            { by: 'viol', line: by('Bb2*7, . | A2*7, . | G2*7, . | A2*7, . | D3*7, . | G2*7, . | A2*7, . | D3*7, . | F3*8, | Bb2*8, | F3*8, | C3*8, | F3*8, | Bb2*8, | D3*7, . | E3*7, . | D3*7, . | A2*7, . | A2*7, . | Bb2*7, . | D3*7, . | G2*7, . | A2*7, . | D3*7, .'), loud: 0.45 },
            { by: 'sunk', line: `${foot('Bb A7 Gm A7 Dm Gm A7 Dm')} ${bank('F Bb F C7 F Bb')} ${rest(16)} | ${foot('Dm A7 F Bb Dm Gm A7 D')}`.replace(/ \|$/, ''), loud: 0.52, pan: 0.35 },
            { by: 'wood', line: `${rest(64)} | ${again('x . . x x . . x |', 6)} ${rest(80)}`, loud: 0.3, pan: 0.45 },
            { by: 'buoy', line: `${rest(128)} | ${toll} | ${toll} | ${rest(32)}`, loud: 0.28, pan: -0.45 },
          ],
          close: [
            { by: 'cello', line: by("A4*3 F4' E4*3 C#4' | D4*8"), loud: 1.05, pan: -0.1 },
            { by: 'harmonium', line: by('G3+C#4*7, . | F#3+A3*8,'), loud: 0.52, pan: 0.15 },
            { by: 'viol', line: by('A2*7, . | D3*8,'), loud: 0.52 },
            { by: 'clarinet', line: by(". . . . . . E5' G5' | F#5*2, . . . D5' . D5'"), loud: 0.6, pan: 0.3 },
          ],
        };
      },
    },
  },
};
