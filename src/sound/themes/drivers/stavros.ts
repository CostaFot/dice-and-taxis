import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Four big strides, and after each of them there's somebody he knows. */
const STRIDES = ['D4*2 A4*3 B4 A4*2', 'G4*2 B4*3 D5 B4*2', 'A4*2 D5*3 E5 F#5*2', 'E5*2 C#5*3 B4 A4*2'] as const;
const HELLOS = ["F#4' D4'", "B4' G4'", "A4' F#4'", "C#5' A4'"] as const;

/** Him: the stride, then hello. */
const walk = STRIDES.map((stride, i) => `${stride} | . . ${HELLOS[i]} . . . .`).join(' | ');
/** Somebody saying it back. Only on these ones. */
const back = (which: readonly number[], by = 0): string => HELLOS.map((hello, i) => `${rest(8)} | ${which.includes(i) ? `. . . . . ${shift(hello, by)} .` : rest(8)}`).join(' | ');
/** Somebody who's fallen in with him: the same stride a third or so up, for as long as the road lasts. */
const beside = (notes: readonly string[], by = 0): string => notes.map((stride, i) => `${shift(stride, by)} | . . ${shift((i === 3 && notes !== above ? "F#4' D4'" : HELLOS[i]) as string, by)} . . . .`).join(' | ');
const above = ['F#4*2 D5*3 D5 D5*2', 'B4*2 D5*3 G5 D5*2', 'D5*2 F#5*3 G5 A5*2', 'G5*2 E5*3 D5 C#5*2'];
/** The last time round, when there's nobody left to pick up. */
const home = [...above.slice(0, 3), 'G5*2 E5*3 G5 F#5*2'];
const last = 'E5*2 C#5*3 E5 D5*2 | . . F#5\' D5\' . . . .';

export const theme: Theme = {
  id: 'stavros',
  motif: `${STRIDES[0]} | . . ${HELLOS[0]} . . . .`,
  idea: 'A big, open phrase that keeps stopping to say hello. Each time, whoever he’s said it to falls in with him, and by the end it’s a street.',
  cities: {
    normal: {
      how: 'One trombone with the window down. An accordion says hello back, then a fiddle, then a banjo, and by the corner somebody’s brought a tuba.',
      band: () => {
        const strum = comp('D D G G D D A A', "b' x' . x' f' x' . x' |", { mid: 'F#4', low: 'D2' });
        return {
          step: 0.218,
          swing: 0.1,
          bar: 8,
          beat: 2,
          open: [
            { by: 'trombone', line: shift(`${STRIDES[0]} | . . ${HELLOS[0]} . . . . | ${STRIDES[1]} | . . ${HELLOS[1]} . . . .`, -12), loud: 1.05 },
            { by: 'musette', line: `${rest(8)} | . . . . . F#4' D4' . | ${rest(16)}`, loud: 0.8, pan: 0.35 },
            { by: 'fiddle', line: `${rest(24)} | . . . . . B4' G4' .`, loud: 0.8, pan: -0.35 },
            { by: 'snap', line: 'x . . . x . . .', loud: 0.5 },
          ],
          body: [
            { by: 'trombone', line: shift(`${walk} | ${walk} | ${STRIDES.slice(0, 3).map((stride, i) => `${stride} | . . ${HELLOS[i]} . . . .`).join(' | ')} | ${last}`, -12), loud: 0.8 },
            { by: 'musette', line: `${rest(64)} | ${beside(above)} | ${beside(home)}`, loud: 0.5, pan: 0.35 },
            { by: 'fiddle', line: `${back([0, 1, 2, 3], 12)} | ${back([], 0)} | ${beside(STRIDES, 12)}`, loud: 0.5, pan: -0.35 },
            { by: 'clarinet', line: `${rest(64)} | ${back([0, 1, 2, 3], 12)} | F#5 E5 D5 E5 F#5 A5 F#5*2 | . . . . . F#5' D5' . | G5 F#5 G5 A5 B5 A5 G5*2 | . . . . . B5' G5' . | A5 G5 F#5 G5 A5 F#5 D5*2 | . . . . . A5' F#5' . | E5 F#5 G5 F#5 E5 C#5 A4*2 | . . . . . F#5' D5' .`, loud: 0.42, pan: 0.15 },
            { by: 'banjo', line: `${rest(64)} | ${strum} ${strum}`, loud: 0.42, pan: -0.15 },
            { by: 'upright', line: "D2*2 . . A2*2 . . | D2*2 . . . . . . | G2*2 . . D2*2 . . | G2*2 . . . . . . | D2*2 . . F#2*2 . . | D2*2 . . . . . . | A2*2 . . E2*2 . . | A2*2 . . . . . .", loud: 0.7 },
            { by: 'tuba', line: `${rest(128)} | D2*2' . . A2*2' . . | D2*2' . . A1*2' . . | G2*2' . . D2*2' . . | G2*2' . . D2*2' . . | D2*2' . . F#2*2' . . | D2*2' . . A1*2' . . | A2*2' . . E2*2' . . | D2*2' . . D2*2' . .`, loud: 0.6 },
            { by: 'snap', line: 'x . . . x . . .', loud: 0.36 },
            { by: 'tambourine', line: `${rest(64)} | ${Array.from({ length: 16 }, () => 'x . X x x . X x').join(' | ')}`, loud: 0.32, pan: 0.3 },
            { by: 'clap', line: `${rest(128)} | ${Array.from({ length: 8 }, () => '. . X . . . X .').join(' | ')}`, loud: 0.32 },
            { by: 'bah', line: `${rest(128)} | ${beside(['A3*2 F#4*3 G4 F#4*2', 'D4*2 G4*3 B4 G4*2', 'F#4*2 A4*3 A4 A4*2', 'C#4*2 A4*3 G4 F#4*2'])}`, loud: 0.42, pan: -0.1 },
          ],
          close: [
            { by: 'trombone', line: shift("E5*2 C#5*3 E5 D5*2 | F#4' D4' . F#4' D4*4", -12), loud: 1 },
            { by: 'musette', line: "G5*2 E5*3 G5 F#5*2 | F#5' D5' . F#5' D5*4", loud: 0.6, pan: 0.35 },
            { by: 'fiddle', line: "E5*2 C#5*3 E5 D5*2 | F#5' D5' . F#5' A5*4", loud: 0.6, pan: -0.35 },
            { by: 'banjo', line: `${comp('A', "b' x' . x' f' x' . x' |", { mid: 'F#4', low: 'D2' })} D4+F#4+A4' . . D4+F#4+A4' D3+D4+F#4+A4*4`, loud: 0.5, pan: -0.15 },
            { by: 'tuba', line: "A1*2' . . E2*2' . . | D2' . . D2' D2*4", loud: 0.7 },
            { by: 'clap', line: '. . X . . . X . | X . . X X . . .', loud: 0.4 },
          ],
        };
      },
    },
    future: {
      how: 'He waves at a lamp post and the lamp post waves back. Doors, bins, crossings: by the end of the road everything that’s got a speaker knows his name.',
      band: () => {
        const two = (line: string) => line.replace(/([A-G][#b]?\d)(')?(\*(\d+))?/g, (_, note, short, __, long) => (short ? `${note}' .` : `${note}*${Number(long ?? 1) * 2}`)).replace(/(^|\s)\.(?=\s|$)(?!\*)/g, '$1.');
        const him = STRIDES.map((stride, i) => {
          const [first, second] = (HELLOS[i] as string).replace(/'/g, '').split(' ');
          return `${two(stride)} | . . . . ${first}' . ${second}' . ${rest(8)}`;
        });
        const reply = (i: number, by: number) => {
          const [first, second] = (HELLOS[i] as string).replace(/'/g, '').split(' ');
          return `${rest(16)} | ${rest(10)} ${shift(first as string, by)}' . ${shift(second as string, by)}' . . .`;
        };
        const pump = (notes: string) => notes.split(' ').map((note) => `${note}' . . ${note}' . . ${shift(note, 12)}' . ${note}' . . ${note}' . . ${shift(note, 7)}' .`).join(' | ');
        const arp = (chord: string) => comp(chord, "1' 2' 3' 1' 2' 3' 1' 2' 3' 2' 1' 2' 3' 2' 1' 2' |", { mid: 'A4' });
        return {
          step: 0.112,
          bar: 16,
          beat: 4,
          open: [
            { by: 'brassy', line: `${him[0]} | ${him[1]}`, loud: 1.05 },
            { by: 'chimes', line: `${reply(0, 12)} | ${rest(32)}`, loud: 0.5, pan: 0.5 },
            { by: 'pulse', line: `${rest(32)} | ${reply(1, 12)}`, loud: 0.6, pan: -0.5 },
            { by: 'thump', line: 'x . . . . . . . x . . . . . . .', loud: 0.55 },
          ],
          body: [
            { by: 'brassy', line: `${him.join(' | ')} | ${him.join(' | ')} | ${him.slice(0, 3).join(' | ')} | ${two('E5*2 C#5*3 E5 D5*2')} | . . . . F#5' . D5' . ${rest(8)}`, loud: 0.78 },
            { by: 'chimes', line: `${reply(0, 12)} | ${reply(1, 12)} | ${rest(64)} | ${[0, 1, 2, 3].map((i) => reply(i, 12)).join(' | ')} | ${[0, 1, 2, 3].map((i) => reply(i, 12)).join(' | ')}`, loud: 0.36, pan: 0.5 },
            { by: 'pulse', line: `${rest(64)} | ${reply(2, 12)} | ${reply(3, 12)} | ${above.map((stride) => `${two(stride)} | ${rest(16)}`).join(' | ')} | ${home.map((stride) => `${two(stride)} | ${rest(16)}`).join(' | ')}`, loud: 0.32, pan: -0.4 },
            { by: 'robots', line: `${rest(128)} | ${[0, 1, 2, 3].map((i) => reply(i, 0)).join(' | ')} | ${STRIDES.map((stride, i) => `${two(stride)} | ${rest(6)} . . . . ${(HELLOS[i] as string).replace(/'/g, "' .")} . .`).join(' | ')}`, loud: 0.48, pan: -0.15 },
            { by: 'seq', line: `${rest(128)} | ${arp('D D G G D D A A')} ${arp('D D G G D D A D')}`.replace(/\|\s*$/, ''), loud: 0.27, pan: 0.25 },
            { by: 'rubber', line: `${pump('D2 D2 G1 G1 D2 D2 A1 A1')} | ${pump('D2 D2 G1 G1 D2 D2 A1 A1')} | ${pump('D2 D2 G1 G1 D2 D2 A1 D2')}`, loud: 0.5 },
            { by: 'thump', line: 'x . . . x . . . x . . . x . . .', loud: 0.46 },
            { by: 'hush', line: `${rest(128)} | ${Array.from({ length: 16 }, () => '. . x . . . x . . . x . . . x x').join(' | ')}`, loud: 0.3, pan: 0.3 },
            { by: 'clap', line: `${rest(256)} | ${Array.from({ length: 8 }, () => '. . . . X . . . . . . . X . . .').join(' | ')}`, loud: 0.36 },
          ],
          close: [
            { by: 'brassy', line: `${two('E5*2 C#5*3 E5 D5*2')} | F#4' . D4' . . . F#4' . D4*8`, loud: 1 },
            { by: 'robots', line: `${two('E4*2 C#4*3 E4 D4*2')} | F#4' . D4' . . . F#4' . D4*8`, loud: 0.55, pan: -0.15 },
            { by: 'chimes', line: `${rest(16)} | F#5' . D5' . . . F#5' . D5*8`, loud: 0.42, pan: 0.5 },
            { by: 'rubber', line: `${pump('A1')} | D2' . D2' . . . D2' . D1*8`, loud: 0.55 },
            { by: 'clap', line: '. . . . X . . . . . . . X . . . | X . X . . . X . X . . . . . . .', loud: 0.4 },
          ],
        };
      },
    },
    fantasy: {
      how: 'He sings it from the front of the cart. A recorder answers from a window, a bagpipe from a roof, and by the bridge there’s a choir and nobody arranged it.',
      band: () => {
        const down = (line: string) => shift(line, -2);
        const strum = down(comp('D D G G D D A A', 'b . x x f . x x |', { mid: 'E4', low: 'D3' }));
        return {
          step: 0.236,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bah', line: down(`${STRIDES[0]} | . . ${HELLOS[0]} . . . . | ${STRIDES[1]} | . . ${HELLOS[1]} . . . .`), loud: 1.05 },
            { by: 'recorder', line: down(`${rest(8)} | . . . . . F#5' D5' . | ${rest(16)}`), loud: 0.75, pan: 0.4 },
            { by: 'hurdy', line: down(`${rest(24)} | . . . . . B3+G4' G3+D4' .`), loud: 0.7, pan: -0.4 },
            { by: 'cittern', line: down(comp('D D G G', 'b . x x f . x x |', { mid: 'E4', low: 'D3' })), loud: 0.42, pan: 0.2 },
          ],
          body: [
            { by: 'bah', line: down(`${walk} | ${walk} | ${STRIDES.slice(0, 3).map((stride, i) => `${stride} | . . ${HELLOS[i]} . . . .`).join(' | ')} | ${last}`), loud: 0.75 },
            { by: 'cittern', line: `${strum} ${strum} ${strum}`, loud: 0.36, pan: 0.2 },
            { by: 'recorder', line: down(`${back([0, 1, 2, 3], 12)} | F#5 E5 F#5 G5 A5 G5 F#5*2 | . . . . . F#5' D5' . | G5 F#5 G5 A5 B5*2 G5*2 | . . . . . B5' G5' . | A5 B5 A5 G5 F#5 G5 A5*2 | . . . . . A5' F#5' . | G5 F#5 E5 F#5 G5*2 E5*2 | . . . . . C#6' A5' . | ${beside(home, 0)}`), loud: 0.48, pan: 0.4 },
            { by: 'pipes', line: down(`${rest(64)} | ${back([0, 1, 2, 3], 0)} | ${beside(STRIDES, 0)}`), loud: 0.34, pan: -0.25 },
            { by: 'hurdy', line: down(`${rest(64)} | D3+A3*15 . | G3+D4*15 . | D3+A3*15 . | A3+E4*15 . | D3+A3*15 . | G3+D4*15 . | D3+A3*15 . | A3+E4*7 . D3+A3*7 .`), loud: 0.3, pan: -0.4 },
            { by: 'chorus', line: down(`${rest(128)} | D4+F#4*8, | . . F#4+A4' D4+F#4' . F#4+A4' D4+F#4' . | D4+G4*8, | . . G4+B4' D4+G4' . G4+B4' D4+G4' . | F#4+A4*8, | . . F#4+A4' D4+F#4' . F#4+A4' D4+F#4' . | E4+A4*6, F#4+A4*2, | . . F#4+A4' D4+F#4' . F#4+A4' D4+F#4' .`), loud: 0.45 },
            { by: 'frame', line: 'X . . x X . . .', loud: 0.42 },
            { by: 'tabor', line: `${rest(64)} | ${Array.from({ length: 16 }, () => 'x . x x x . x x').join(' | ')}`, loud: 0.32, pan: 0.1 },
            { by: 'handbell', line: down(`${rest(128)} | ${back([0, 1, 2, 3], 12)}`), loud: 0.26, pan: 0.5 },
          ],
          close: [
            { by: 'bah', line: down("E5*2 C#5*3 E5 D5*2 | F#4' D4' . F#4' D4*4"), loud: 1 },
            { by: 'recorder', line: down("G5*2 E5*3 G5 F#5*2 | F#5' D5' . F#5' A5*4"), loud: 0.55, pan: 0.4 },
            { by: 'chorus', line: down("C#4+E4+A4*6, D4+F#4+A4*2, | F#4+A4' D4+F#4' . F#4+A4' D4+F#4+A4*4"), loud: 0.6 },
            { by: 'hurdy', line: down('A3+E4*8 | D3+A3*8'), loud: 0.34, pan: -0.4 },
            { by: 'cittern', line: down(`${comp('A', 'b . x x f . x x |', { mid: 'E4', low: 'D3' })} D4+F#4+A4' . . D4+F#4+A4' D3+A3+D4+F#4*4`), loud: 0.45, pan: 0.2 },
            { by: 'frame', line: 'X . . x X . . . | X . . x X . . .', loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'He says hello to the harbour wall, a bollard and somebody’s boat, and they all say it back. By the second time round, one of them’s saying it first.',
      band: () => {
        const early = (which: readonly number[], by = 0) => HELLOS.map((hello, i) => `${rest(8)} | ${which.includes(i) ? `${shift(hello, by)} . . . . . .` : rest(8)}`).join(' | ');
        const strum = (chords: string) => comp(chords, 'b . x x f . x x |', { mid: 'E4', low: 'D3' }).replace(/ \|$/, '');
        const ROAD = 'D D G G D D A A';
        const down = (line: string) => shift(line, -12);
        const end = `${STRIDES[0]} | . . ${HELLOS[0]} . . . . | ${last}`;
        return {
          step: 0.234,
          bar: 8,
          beat: 2,
          open: [
            { by: 'horn', line: down(`${STRIDES[0]} | . . ${HELLOS[0]} . . . . | ${STRIDES[1]} | . . ${HELLOS[1]} . . . .`), loud: 1.05 },
            { by: 'buoy', line: `${rest(8)} | . . . . . F#4' D4' . | ${rest(16)}`, loud: 0.85, pan: 0.4 },
            { by: 'bassoon', line: down(`${rest(24)} | . . . . . B4' G4' .`), loud: 0.75, pan: -0.4 },
            { by: 'sunk', line: strum('D D G G'), loud: 0.42, pan: 0.2 },
          ],
          body: [
            { by: 'horn', line: down(`${walk} | ${walk} | ${end}`), loud: 0.76 },
            { by: 'sunk', line: `${strum(ROAD)} | ${strum(ROAD)} | ${strum('D D A D')}`, loud: 0.38, pan: 0.2 },
            { by: 'buoy', line: `${back([0, 2])} | ${back([0, 1, 2, 3])} | ${rest(8)} | . . . . . F#4' D4' . | ${rest(8)} | . . . . . F#4' D4' .`, loud: 0.62, pan: 0.4 },
            { by: 'bassoon', line: down(`${back([1, 3])} | ${back([0, 1, 2, 3])} | ${rest(8)} | . . . . . F#4' D4' . | ${rest(8)} | . . . . . F#4' D4' .`), loud: 0.55, pan: -0.4 },
            // This one's got there before him.
            { by: 'saw', line: `${rest(64)} | ${early([1, 3])} | ${rest(8)} | F#5' D5' . . . . . . | ${rest(16)}`, loud: 0.62, pan: -0.15 },
            { by: 'humming', line: `${rest(64)} | F#3+A3*8, | F#3+A3*6, . . | G3+B3*8, | G3+B3*6, . . | F#3+A3*8, | F#3+A3*6, . . | E3+A3*8, | E3+A3*6, . . | F#3+A3*8, | F#3+A3*6, . . | E3+A3*6, F#3+A3*2, | F#3+A3*6, . .`, loud: 0.45 },
            { by: 'frame', line: 'X . . x X . . .', loud: 0.42 },
            { by: 'wood', line: `${rest(64)} | ${again('x . x . x . x x |', 12)}`.replace(/ ?\|$/, ''), loud: 0.26, pan: 0.15 },
          ],
          close: [
            { by: 'horn', line: down("E5*2 C#5*3 E5 D5*2 | F#5' D5' . F#5' D5*4"), loud: 1 },
            { by: 'saw', line: `${rest(8)} | . . . F#5' D5*4`, loud: 0.62, pan: -0.15 },
            { by: 'humming', line: "C#3+E3+A3*6, D3+F#3+A3*2, | F#3+A3' D3+F#3' . F#3+A3' D3+F#3+A3*4", loud: 0.62 },
            { by: 'buoy', line: `${rest(8)} | F#4' D4' . . D4*4`, loud: 0.6, pan: 0.4 },
            { by: 'sunk', line: `${strum('A')} | D3+F#3+A3' . . D3+F#3+A3' D3+A3+D4+F#4*4`, loud: 0.45, pan: 0.2 },
            { by: 'frame', line: 'X . . x X . . . | X . . x X . . .', loud: 0.5 },
          ],
        };
      },
    },
  },
};
