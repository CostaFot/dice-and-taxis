import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Down the stairs to the last note, which everybody can hear coming, and then out by a different door. */
const home = (exit: string) => `A4*2 C5 D5 C5*2 . A4 | C5 Bb4 A4 G4 ${exit}*3 .`;

export const theme: Theme = {
  id: 'doris',
  motif: home('D5'),
  idea: 'A comfortable tune that’s always walking down to the obvious last note. She leaves by a different one every time, as though that’s where she’d been going.',
  cities: {
    normal: {
      how: 'A front-room band: clarinet, upright piano, double bass, and an accordion for the middle. Nobody’s in a hurry and everybody knows it.',
      band: () => ({
        step: 0.236,
        swing: 0.18,
        bar: 8,
        beat: 2,
        open: [
          { by: 'clarinet', line: home('D5'), loud: 1.05, pan: -0.15 },
          { by: 'piano', line: `${comp('F6 F/A', "b' . x' .", { mid: 'A3', low: 'F2' })} | ${comp('C7 Dm7', "b' . x' .", { mid: 'A3', low: 'F2' })}`, loud: 0.62, pan: 0.25 },
          { by: 'upright', line: "F2*2' . C2*2' A2*2 . | C2*2' . . D2*3 A2", loud: 0.8 },
          { by: 'brush', line: "x . X' x x . X' .", loud: 0.4, pan: 0.1 },
        ],
        body: [
          // Out by the D, out by the E, a middle bit that nearly gets there, then a door nobody knew was there.
          { by: 'clarinet', line: `${home('D5')} | ${home('E5')} | F5*2 E5 D5 C5*2 . A4 | Bb4*2 C5 D5 A4*3 . | G4*2 A4 Bb4 D5*2 C5 Bb4 | A4 G4 F4 E4 G4*3 . | ${home('D5')} | ${home('Bb4')} | ${rest(32)} | ${home('Ab4')} | ${home('D5')}`, loud: 0.8, pan: -0.15 },
          { by: 'musette', line: `${rest(24)} | . . . . C#5+E5*2, . . | ${rest(32)} | . . . . F5 G5 A5 . | ${rest(8)} | . . . . F5 E5 D5 . | . . . . D5 Eb5 F5 . | ${shift(home('D5'), 5)} | ${shift(home('E5'), 5).replace(/\S+\*3 \.$/, 'E5*3 .')} | . . . . A4+F5*2, . . | . . . . Ab4+F5*3, . | . . . . A4+C5*2, . . | ${rest(8)}`, loud: 0.66, pan: 0.3 },
          { by: 'piano', line: comp('F6 F/A C7 Dm7 F6 D7 C7 A7 Dm7 Am7 Bb6 F/A Gm7 C7 F/A C7 F6 F/A C7 Dm7 F6 D7 C7 Gm7 Bb6 Bb/D F7 Gm7 Bb6 Bbm6 F7 C7 F6 F/A C7 Dbmaj7 F6 F/A C7 Dm7', "b' . x' .", { mid: 'A3', low: 'F2' }), loud: 0.46, pan: 0.25 },
          { by: 'upright', line: "F2*2' . C2 A2*2' . E2 | C2*2' . C2 D2*2' A2 . | F2*2' . C2 D2*2' . F#2 | C2*2' . E2 A2*2' C#2 . | D2*2' . A2 A2*2' . C2 | Bb2*2' . F2 A2*2' . F2 | G2*2' . D2 C2*2' . E2 | A2*2' . G2 C2*2' D2 E2 | F2*2' . C2 A2*2' . E2 | C2*2' . C2 D2*2' A2 . | F2*2' . C2 D2*2' . F#2 | C2*2' . E2 G2*2' D2 . | Bb2*2' . F2 D2*2' . F2 | F2*2' . C2 G2*2' D2 . | Bb2*2' . F2 Bb2*2' . Db2 | F2*2' . C2 C2*2' D2 E2 | F2*2' . C2 A2*2' . E2 | C2*2' . C2 Db2*2' Ab2 . | F2*2' . C2 A2*2' . E2 | C2*2' . C2 D2*2' C2 .", loud: 0.76 },
          { by: 'brush', line: "x . X' x x . X' .", loud: 0.34, pan: 0.1 },
        ],
        close: [
          { by: 'clarinet', line: 'A4*2 C5 D5 C5*2 . A4 | C5 Bb4 A4 G4*3 . . | A4*8', loud: 1, pan: -0.15 },
          { by: 'piano', line: `${comp('F6 F/A', "b' . x' .", { mid: 'A3', low: 'F2' })} | ${comp('C7', "b' . x' . x*2 . .", { mid: 'A3', low: 'F2' })} | F2+C3+F3+A3+D4*8`, loud: 0.6, pan: 0.25 },
          { by: 'upright', line: "F2*2' . C2 A2*2' . E2 | C2*2' . C2 C2*2 . . | F1+F2*8", loud: 0.8 },
          { by: 'brush', line: "x . X' x x . X' . | x . X' x x . . . | x . . . . . . .", loud: 0.4, pan: 0.1 },
        ],
      }),
    },
    future: {
      how: 'She hums it and everything in the car that’s got a speaker hums along, half a step behind and very pleased to be asked.',
      band: () => {
        const twice = (exit: string) => `A4*4 C5*2 D5*2 C5*4 . . A4*2 | C5*2 Bb4*2 A4*2 G4*2 ${exit}*6 . .`;
        const echo = (exit: string) => `${rest(10)} C6' . . . A5' . | . . . . . . . . . . ${exit}' . ${exit}' . . .`;
        const chug = (chords: string) => comp(chords, "b' . x' . o' . x' .", { mid: 'A3', low: 'F1', size: 3 });
        return {
          step: 0.126,
          bar: 16,
          beat: 4,
          open: [
            { by: 'robots', line: twice('D5'), loud: 1.05, pan: -0.1 },
            { by: 'bits', line: echo('D6'), loud: 0.4, pan: 0.45 },
            { by: 'rubber', line: "F1*3' . . . . C2' A1*3' . . . . G1' | C2*3' . . . . C2' D2*3' . . A1' . .", loud: 0.75 },
            { by: 'hush', line: '. . x . . . x . . . x . . . x x', loud: 0.45, pan: 0.2 },
          ],
          body: [
            { by: 'robots', line: `${twice('D5')} | ${twice('E5')} | ${rest(64)} | ${twice('D5')} | ${twice('Bb4')} | ${shift(twice('D5'), 5)} | ${shift(twice('D5'), 5).replace(/\S+\*6 \. \.$/, 'E5*6 . .')} | ${twice('Ab4')} | ${twice('D5')}`, loud: 0.72, pan: -0.1 },
            // The middle's for whichever appliance fancies it.
            { by: 'wurli', line: `${rest(64)} | F5*4 E5*2 D5*2 C5*4 . . A4*2 | Bb4*4 C5*2 D5*2 A4*6 . . | G4*4 A4*2 Bb4*2 D5*4 C5*2 Bb4*2 | A4*2 G4*2 F4*2 E4*2 G4*6 . . | ${rest(64)} | ${rest(64)} | ${rest(64)}`, loud: 0.78, pan: 0.15 },
            { by: 'bits', line: `${echo('D6')} | ${echo('E6')} | ${rest(64)} | ${echo('D6')} | ${echo('Bb5')} | ${shift(echo('D6'), 5)} | ${shift(echo('B5'), 5)} | ${echo('Ab5')} | ${echo('D6')}`, loud: 0.26, pan: 0.45 },
            { by: 'tines', line: chug('F6 F/A C7 Dm7 F6 D7 C7 A7 Dm7 Am7 Bb6 F/A Gm7 C7 F/A C7 F6 F/A C7 Dm7 F6 D7 C7 Gm7 Bb6 Bb/D F7 Gm7 Bb6 Bbm6 F7 C7 F6 F/A C7 Dbmaj7 F6 F/A C7 Dm7').replace(/\b[A-G]#?1'/g, '.').replace(/\b[A-G]#?2'/g, '.'), loud: 0.42, pan: -0.35 },
            { by: 'rubber', line: ['F1 A1', 'C2 D2', 'F1 D2', 'C2 A1', 'D2 A1', 'Bb1 A1', 'G1 C2', 'A1 C2', 'F1 A1', 'C2 D2', 'F1 D2', 'C2 G1', 'Bb1 D2', 'F1 G1', 'Bb1 Bb1', 'F1 C2', 'F1 A1', 'C2 Db2', 'F1 A1', 'C2 D2'].map((pair) => pair.split(' ').map((note) => `${note}*3' . . . . ${shift(note, 7)}'`).join(' ')).join(' | '), loud: 0.62 },
            { by: 'boom', line: 'x . . . . . . . x . . . . . . .', loud: 0.46 },
            { by: 'hush', line: '. . x . . . x . . . x . . . x x', loud: 0.36, pan: 0.2 },
            { by: 'snap', line: '. . . . x . . . . . . . x . . .', loud: 0.3, pan: -0.15 },
          ],
          close: [
            { by: 'robots', line: 'C5*2 Bb4*2 A4*2 G4*6 . . . . | A4*16', loud: 1, pan: -0.1 },
            { by: 'bits', line: `${rest(12)} . . . . | . . . . C6' . A5' . ${rest(8)}`.replace(". . . . C6' . A5' .", '. . . . . . . .'), loud: 0.3, pan: 0.45 },
            { by: 'tines', line: "Bb3+D4+E4*2' . . Bb3+D4+E4*8 . . . . | F3+A3+C4+E4*16", loud: 0.5, pan: -0.35 },
            { by: 'rubber', line: "C2*3' . . . . G1' C2*3' . . . . . | F1*16", loud: 0.75 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Somebody humming over a lute with the shopping on their lap. A recorder picks it up from the next cart along.',
      band: () => ({
        step: 0.262,
        bar: 8,
        beat: 2,
        open: [
          { by: 'hums', line: home('D5'), loud: 1.05 },
          { by: 'lute', line: comp('F F C7 Dm', 'b 3 1 2', { mid: 'F4', low: 'F2' }).replace(/((?:\S+ ){8})/, '$1| '), loud: 0.68, pan: 0.3 },
          { by: 'viol', line: "F2*4 C3*4 | C3*4 D3*4", loud: 0.6, pan: -0.2 },
        ],
        body: [
          { by: 'hums', line: `${home('D5')} | ${home('E5')} | ${rest(32)} | ${home('D5')} | ${home('Bb4')} | ${rest(32)} | ${home('Ab4')} | ${home('D5')}`, loud: 0.8 },
          { by: 'recorder', line: `${rest(32)} | F5*2 E5 D5 C5*2 . A4 | Bb4*2 C5 D5 C5^A4*3 . | G4*2 A4 Bb4 D5*2 C5 Bb4 | A4 G4 F4 E4 G4*3 . | . . . . F5 G5 A5*2, | ${rest(24)} | ${shift(home('D5'), 5)} | ${shift(home('D5'), 5).replace(/\S+\*3 \.$/, 'E5*3 .')} | ${rest(32)}`, loud: 0.7, pan: -0.3 },
          { by: 'lute', line: comp('F F C7 Dm F D7 C7 A7 Dm Am Bb F Gm C7 F C7 F F C7 Dm F D7 C7 Gm Bb Bb F Gm Bb Bbm F C7 F F C7 Db F F C7 Dm', 'b 3 1 2', { mid: 'F4', low: 'F2' }), loud: 0.5, pan: 0.3 },
          { by: 'viol', line: 'F2*4 C3*4 | C3*4 D3*4 | F2*4 D3*4 | C3*4 A2*4 | D3*4 A2*4 | Bb2*4 F2*4 | G2*4 C3*4 | F2*4 C3*4 | F2*4 C3*4 | C3*4 D3*4 | F2*4 D3*4 | C3*4 G2*4 | Bb2*4 F2*4 | F2*4 G2*4 | Bb2*4 Bb2*4 | F2*4 C3*4 | F2*4 C3*4 | C3*4 Db3*4 | F2*4 C3*4 | C3*4 D3*4', loud: 0.55, pan: -0.2 },
          { by: 'fiddle', line: `${rest(64)} | F4*4, C4*4, | E4*4, F4*4, | F4*4, F#4*4, | E4*4, D4*4, | D4*4, F4*4, | Eb4*4, D4*4, | D4*4, Db4*4, | C4*4, Bb3*4, | A3*4, C4*4, | Bb3*4, Ab3*4, | A3*4, C4*4, | E4*4, F4*4,`, loud: 0.4, pan: 0.15 },
          { by: 'finger', line: `${rest(32)} | ${again('x . . x . . x . |', 16)}`.replace(/\|\s*$/, ''), loud: 0.3, pan: -0.1 },
          { by: 'frame', line: `${rest(64)} | ${again('X . . . x . . . |', 12)}`.replace(/\|\s*$/, ''), loud: 0.36 },
        ],
        close: [
          { by: 'hums', line: 'A4*2 C5 D5 C5*2 . A4 | C5 Bb4 A4 G4*3 . . | A4*8', loud: 1 },
          { by: 'recorder', line: `${rest(16)} | C5*8,`, loud: 0.6, pan: -0.3 },
          { by: 'lute', line: `F2 C4 A3 C4 F2 C4 A3 C4 | C3 E4 Bb3 C4*3 . . | F2+C3+F3+A3+C4+F4*8`, loud: 0.65, pan: 0.3 },
          { by: 'viol', line: 'F2*4 C3*4 | C3*6 . . | F2*8', loud: 0.6, pan: -0.2 },
        ],
      }),
    },
    eldritch: {
      how: 'A seaside hotel out of season, with some of the sea in it. The piano’s been under twice and she’s dusted it both times. A musical saw joins in from the landing, and she lets it.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const tray = (chords: string) => by(comp(chords, "x*3, .", { mid: 'A3', size: 3 }));
        const feet = (chords: string) => by(comp(chords, "b*3' .", { low: 'F2' }));
        // The first two are where they've always been. After that the last chord's in a different room.
        const FIRST = 'F6 F/A C7 Dm7 F6 D7 C7 A7';
        const MOVED = 'F6 F/A C7 Bbm6 F6 F/A C7 G7';
        const LANDING = 'Dm7 Am7 Bb6 F/A Gm7 C7 F/A C7';
        return {
          step: 0.268,
          bar: 8,
          beat: 2,
          open: [
            { by: 'sunk', line: by(home('D5')), loud: 1.1, pan: -0.1 },
            { by: 'harmonium', line: tray('F6 F/A C7 Dm7'), loud: 0.45, pan: 0.3 },
            { by: 'viol', line: feet('F6 F/A C7 Dm7'), loud: 0.6 },
          ],
          body: [
            { by: 'sunk', line: by(`${home('D5')} | ${home('E5')} | ${rest(32)} | ${home('Db5')} | ${home('B4')} | ${rest(16)} | ${home('D5')}`), loud: 0.85, pan: -0.1 },
            { by: 'saw', line: by(`${rest(32)} | F5*2 E5 D5 C5*3~ A4 | Bb4*2 C5 D5 A4*4~ | G4*2 A4 Bb4 D5*2~ C5 Bb4 | A4 G4 F4 E4 G4*4~ | ${rest(32)} | . . . . D5*4 | C5*4~ A4*4~ | ${rest(16)}`), loud: 0.5, pan: 0.35 },
            { by: 'harmonium', line: `${tray(FIRST)} ${tray(LANDING)} ${tray(MOVED)} ${tray('F6 F6 F6 F6')} ${tray('F6 F/A C7 Dm7')}`, loud: 0.36, pan: 0.3 },
            { by: 'viol', line: `${feet(FIRST)} ${feet(LANDING)} ${feet(MOVED)} ${rest(16)} ${feet('F6 F/A C7 Dm7')}`, loud: 0.55 },
            { by: 'tide', line: `x ${rest(15)}`, loud: 0.3, pan: -0.4 },
          ],
          close: [
            { by: 'sunk', line: by('A4*2 C5 D5 C5*2 . A4 | C5 Bb4 A4 G4*3 . . | A4*8'), loud: 1.05, pan: -0.1 },
            { by: 'saw', line: by(`${rest(16)} | C5*8`), loud: 0.45, pan: 0.35 },
            { by: 'harmonium', line: `${tray('F6 F/A C7 C7')} ${by('F3+A3+D4*8,')}`, loud: 0.45, pan: 0.3 },
            { by: 'viol', line: `${feet('F6 F/A C7 C7')} ${by('F2*8')}`, loud: 0.6 },
          ],
        };
      },
    },
  },
};
