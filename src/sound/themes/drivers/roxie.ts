import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Out, and the door with her. */
const slam = "E3'! E3'! . G3'! F#3'! . E3*2!";
/** And then the door again, about an inch. */
const sorry = '. . E4, G4, F#4, . B4*2,';

const fifths = (line: string): string => line.replace(/([A-G]#?)(\d)/g, (note) => `${note}+${shift(note, 7)}`);

export const theme: Theme = {
  id: 'roxie',
  motif: `${slam} | ${sorry}`,
  idea: 'A riff like somebody slamming a door, and then a much smaller one, like the same person opening it again to see if you’re all right.',
  cities: {
    normal: {
      how: 'Three people and one amplifier in a room with egg boxes on the walls. The second one’s a nylon guitar, and she’d rather you didn’t mention it.',
      band: () => {
        const door = [0, 3, 5, 0];
        const slams = door.map((by) => `${shift(fifths(slam), by)} | ${rest(8)}`).join(' | ');
        const drums = { stomp: "X X . x X . X .", snare: ". . X . . . X ." };
        const run = (note: string) => again(`${note}'`, 8);
        return {
          step: 0.178,
          bar: 8,
          beat: 2,
          open: [
            { by: 'twang', line: `${fifths(slam)} | ${rest(8)}`, loud: 0.75, pan: -0.2 },
            { by: 'pub', line: `${shift(fifths(slam), -12)} | ${rest(8)}`, loud: 0.62, pan: 0.25 },
            { by: 'fingers', line: `${shift(slam, -12)} | ${rest(8)}`, loud: 0.9 },
            { by: 'stomp', line: `X X . X X . X . | ${rest(8)}`, loud: 0.85 },
            { by: 'crash', line: `X . . . . . . . | ${rest(8)}`, loud: 0.36 },
            { by: 'nylon', line: `${rest(8)} | ${sorry}`, loud: 0.85, pan: 0.1 },
          ],
          body: [
            { by: 'twang', line: `${slams} | ${['E3', 'E3', 'G3', 'A3', 'E3', 'E3', 'C3', 'D3'].map((note) => fifths(run(note)).replace(/^(\S+)'/, "$1'!")).join(' | ')} | ${rest(64)} | ${slams}`, loud: 0.55, pan: -0.2 },
            { by: 'pub', line: `${shift(slams, -12)} | ${['E2', 'E2', 'G2', 'A2', 'E2', 'E2', 'C2', 'D2'].map((note) => `${fifths(note)}*3! . ${fifths(note)}*2! . .`).join(' | ')} | ${rest(64)} | ${shift(slams, -12)}`, loud: 0.42, pan: 0.25 },
            { by: 'fingers', line: `${door.map((by) => `${shift(slam, by - 12)} | ${rest(8)}`).join(' | ')} | ${['E2', 'E2', 'G2', 'A2', 'E2', 'E2', 'C2', 'D2'].map(run).join(' | ')} | ${['E2', 'C2', 'G2', 'D2', 'A2', 'C2', 'B1', 'B1'].map((note) => `${note}*6, . .`).join(' | ')} | ${door.map((by) => `${shift(slam, by - 12)} | ${rest(8)}`).join(' | ')}`, loud: 0.7 },
            { by: 'sax', line: `${rest(64)} | B4*2! A4 B4*2 G4 E4*2 | . . E4 G4 A4 B4 D5*2! | B4*2! D5 B4*2 A4 G4*2 | A4*2! G4 E4 . . . . | B4*2! A4 B4*2 G4 E4*2 | . . E4 G4 A4 B4 E5*2! | G5*3! E5 D5*2 B4*2 | A4*2! F#4 D4 . . . . | ${rest(128)}`, loud: 0.55, pan: 0.05 },
            // The inch. In the middle she forgets to shut it.
            { by: 'nylon', line: `${door.map((by) => `${rest(8)} | ${shift(sorry, by)}`).join(' | ')} | ${rest(64)} | ${comp('Em C G D Am C B7 B7', 'b, 1, 2, 3, 2, 1, 2, 3, |', { mid: 'E4', low: 'E2' })} ${door.map((by) => `${rest(8)} | ${shift(sorry, by)}`).join(' | ')}`, loud: 0.7, pan: 0.1 },
            { by: 'glock', line: `${rest(128)} | E5*2, G5, F#5*3, B5*2, | G5*2, E5*4, . . | D5*2, G5, F#5*3, D5*2, | A5*6, . . | C6*2, B5, A5*3, E5*2, | G5*2, E5*4, . . | F#5*2, G5, A5*3, F#5*2, | D#5*6, . . | ${rest(64)}`, loud: 0.3, pan: 0.35 },
            { by: 'stomp', line: `${again(`X X . X X . X . | ${rest(8)} |`, 4)} ${again(`${drums.stomp} |`, 8)} ${rest(64)} | ${again(`X X . X X . X . | ${rest(8)} |`, 4)}`, loud: 0.6 },
            { by: 'snare', line: `${rest(64)} | ${again(`${drums.snare} |`, 7)} X X X X X X X X | ${rest(128)}`, loud: 0.5, pan: 0.05 },
            { by: 'crash', line: `${rest(64)} | X ${rest(31)} | X ${rest(31)} | ${rest(128)}`, loud: 0.25 },
          ],
          close: [
            { by: 'twang', line: `${fifths(slam)} | ${rest(16)}`, loud: 0.7, pan: -0.2 },
            { by: 'pub', line: `${shift(fifths(slam), -12)} | ${rest(16)}`, loud: 0.55, pan: 0.25 },
            { by: 'fingers', line: `${shift(slam, -12)} | ${rest(16)}`, loud: 0.85 },
            { by: 'stomp', line: `X X . X X . X . | ${rest(16)}`, loud: 0.8 },
            { by: 'nylon', line: `${rest(8)} | . . E4, G4, F#4, . B4*2, | E3+B3+E4+G#4*8,`, loud: 0.95, pan: 0.1 },
          ],
        };
      },
    },
    future: {
      how: 'An alarm with an opinion. After every one there’s a soft little tone, from a much newer part of the building, wondering if that was a bit much.',
      band: () => {
        const big = (by: number) => shift("E2'! . E2'! . . . G2'! . F#2'! . . . E2*4!", by);
        const small = (by: number) => shift('. . . . E5*2, G5*2, F#5*2, . . B5*4,', by);
        const chug = (note: string) => `${note}' . ${note}' ${note}' . ${note}' ${note}' . ${note}' . ${note}' ${note}' . ${shift(note, 12)}' ${note}' .`;
        const doors = [0, 0, -4, 3];
        return {
          step: 0.094,
          bar: 16,
          beat: 4,
          open: [
            { by: 'reese', line: `${big(0)} | ${rest(16)}`, loud: 0.85 },
            { by: 'stab', line: `${fifths(big(12))} | ${rest(16)}`, loud: 0.7 },
            { by: 'punch', line: `X . X . . . X . X . . . X . . . | ${rest(16)}`, loud: 0.7 },
            { by: 'spark', line: `X . X . . . X . X . . . X . . . | ${rest(16)}`, loud: 0.42, pan: -0.3 },
            { by: 'tines', line: `${rest(16)} | ${small(0)}`, loud: 0.75, pan: 0.2 },
          ],
          body: [
            { by: 'reese', line: `${doors.map((by) => `${big(by)} | ${rest(16)}`).join(' | ')} | ${['E2', 'E2', 'C2', 'D2', 'E2', 'E2', 'G1', 'A1'].map(chug).join(' | ')} | ${['E1', 'G1', 'C2', 'A1', 'E1', 'G1', 'A1', 'B1'].map((note) => `${note}*15 .`).join(' | ')} | ${doors.map((by) => `${big(by)} | ${rest(16)}`).join(' | ')}`, loud: 0.6 },
            { by: 'stab', line: `${doors.map((by) => `${fifths(big(by + 12))} | ${rest(16)}`).join(' | ')} | ${['E3+B3+G4', 'E3+B3+F#4', 'E3+C4+G4', 'D3+A3+F#4', 'E3+B3+G4', 'E3+B3+A4', 'D3+G3+B3', 'E3+A3+C#4'].map((chord) => `${chord}'! . . ${chord}' . . ${chord}' . . . . . ${chord}' . . .`).join(' | ')} | ${rest(128)} | ${doors.map((by) => `${fifths(big(by + 12))} | ${rest(16)}`).join(' | ')}`, loud: 0.48 },
            { by: 'tines', line: `${doors.map((by) => `${rest(16)} | ${small(by)}`).join(' | ')} | ${rest(128)} | E5*4, G5*2, F#5*6, B5*4, | D5*4, B4*8, . . . . | E5*4, G5*2, F#5*6, E5*4, | C5*4, A4*8, . . . . | E5*4, G5*2, F#5*6, B5*4, | D6*4, B5*8, . . . . | C6*4, B5*2, A5*6, G5*4, | F#5*12, . . . . | ${doors.map((by) => `${rest(16)} | ${small(by)}`).join(' | ')}`, loud: 0.56, pan: 0.2 },
            { by: 'glassy', line: `${rest(256)} | G3+B3+E4*16 | G3+B3+D4*16 | G3+C4+E4*16 | A3+C4+E4*16 | G3+B3+E4*16 | G3+B3+D4*16 | A3+C4+E4*16 | A3+B3+D#4*16 | ${rest(128)}`, loud: 0.4 },
            { by: 'acid', line: `${rest(128)} | ${["E4' . G4' E4' . B4' . A4' G4' . E4' . D4' E4' . .", "E4' . G4' E4' . B4' . D5' B4' . A4' . G4' A4' . .", "E4' . G4' E4' . C5' . B4' G4' . E4' . D4' E4' . .", "D4' . F#4' A4' . D5' . A4' F#4' . D4' . F#4' A4' . .", "E4' . G4' E4' . B4' . A4' G4' . E4' . D4' E4' . .", "E4' . G4' E4' . B4' . D5' E5' . D5' . B4' A4' . .", "G4' . B4' D5' . G5' . D5' B4' . G4' . B4' D5' . .", "C#5' . A4' E4' . A4' . C#5' E5' . . . . . . ."].join(' | ')} | ${rest(256)}`, loud: 0.4, pan: -0.25 },
            { by: 'punch', line: `${again(`X . X . . . X . X . . . X . . . | ${rest(16)} |`, 4)} ${again('X . . . . . X . X . . . . . x . |', 8)} ${rest(128)} | ${again(`X . X . . . X . X . . . X . . . | ${rest(16)} |`, 4)}`, loud: 0.5 },
            { by: 'snare', line: `${rest(128)} | ${again('. . . . X . . . . . . . X . . x |', 8)} ${rest(256)}`, loud: 0.36 },
            { by: 'chip', line: `${rest(128)} | ${again('x x x x x x x x x x x x x x x x |', 8)} ${again('x . . . x . . . x . . . x . . . |', 8)} ${rest(128)}`, loud: 0.24, pan: 0.35 },
          ],
          close: [
            { by: 'reese', line: `${big(0)} | ${rest(16)} | E1*16,`, loud: 0.7 },
            { by: 'stab', line: `${fifths(big(12))} | ${rest(32)}`, loud: 0.62 },
            { by: 'punch', line: `X . X . . . X . X . . . X . . . | ${rest(32)}`, loud: 0.6 },
            { by: 'tines', line: `${rest(16)} | ${small(0)} | E5+G#5*16,`, loud: 0.8, pan: 0.2 },
            { by: 'glassy', line: `${rest(32)} | G#3+B3+E4*16`, loud: 0.42 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Two crumhorns and a war drum kick the inn door off. A tin whistle puts it back on, and asks if anybody was behind it.',
      band: () => {
        const by2 = (line: string) => shift(line, -2);
        const doors = [0, 5, 3, 0];
        const jig = (chords: string) => comp(chords, "b' x x' f' x x' x' . |", { mid: 'E4', low: 'D3' });
        return {
          step: 0.188,
          bar: 8,
          beat: 2,
          open: [
            { by: 'crumhorn', line: by2(`${fifths(slam)} | ${rest(8)}`), loud: 0.85, pan: -0.25 },
            { by: 'shawm', line: by2(`${shift(slam, 12)} | ${rest(8)}`), loud: 0.62, pan: 0.2 },
            { by: 'war', line: `X X . X X . X . | ${rest(8)}`, loud: 0.8 },
            { by: 'tabor', line: `X X . X X . X x | ${rest(8)}`, loud: 0.5 },
            { by: 'whistle', line: by2(`${rest(8)} | ${shift(sorry, 12)}`), loud: 0.55, pan: 0.1 },
            { by: 'harp', line: by2(`${rest(8)} | . . E3+B3*6,`), loud: 0.5, pan: 0.35 },
          ],
          body: [
            { by: 'crumhorn', line: by2(`${doors.map((by) => `${shift(fifths(slam), by)} | ${rest(8)}`).join(' | ')} | ${rest(64)} | ${rest(64)} | ${doors.map((by) => `${shift(fifths(slam), by)} | ${rest(8)}`).join(' | ')}`), loud: 0.64, pan: -0.25 },
            { by: 'shawm', line: by2(`${doors.map((by) => `${shift(slam, by + 12)} | ${rest(8)}`).join(' | ')} | B4 E5 D5 B4 A4 B4 G4*2 | E4 G4 A4 B4 D5 B4 A4*2 | B4 E5 D5 B4 G5 E5 D5*2 | B4 A4 G4 A4 E4*3 . | B4 E5 D5 B4 A4 B4 G4*2 | E4 G4 A4 B4 D5 E5 G5*2 | A5 G5 E5 D5 E5 D5 B4*2 | A4 G4 F#4 A4 B4*3 . | ${rest(64)} | ${doors.map((by) => `${shift(slam, by + 12)} | ${rest(8)}`).join(' | ')}`), loud: 0.5, pan: 0.2 },
            { by: 'cittern', line: by2(`${rest(64)} | ${jig('Em G G Em Em G Am B7')} ${rest(128)}`), loud: 0.42, pan: 0.35 },
            { by: 'viol', line: by2(`${rest(64)} | ${["E2' . . B2' . . E2' .", "G2' . . D3' . . G2' .", "G2' . . D3' . . B2' .", "E2' . . B2' . . E2' .", "E2' . . B2' . . E2' .", "G2' . . D3' . . B2' .", "A2' . . E3' . . A2' .", "B2' . . F#2' . . B2' ."].join(' | ')} | ${['C3', 'G2', 'A2', 'E2', 'C3', 'G2', 'D3', 'D3'].map((note) => `${note}*6, . .`).join(' | ')} | ${rest(64)}`), loud: 0.6 },
            { by: 'whistle', line: by2(`${doors.map((by) => `${rest(8)} | ${shift(sorry, by + 12)}`).join(' | ')} | ${rest(64)} | E5*2, G5, F#5*3, B5*2, | D6*2, B5*5, . | C6*2, B5, A5*3, E5*2, | G5*2, E5*5, . | E5*2, G5, F#5*3, B5*2, | D6*2, B5*5, . | A5*2, G5, F#5*3, G5*2, | A5*6, . . | ${doors.map((by) => `${rest(8)} | ${shift(sorry, by + 12)}`).join(' | ')}`), loud: 0.42, pan: 0.1 },
            { by: 'harp', line: by2(`${doors.map((by) => `${rest(8)} | . . ${shift('E3+B3', by)}*6,`).join(' | ')} | ${rest(64)} | ${comp('C G Am Em C G D D', 'b, 1, 2, 3, 2, 1, 2, 3, |', { mid: 'E4', low: 'E2' })} ${doors.map((by) => `${rest(8)} | . . ${shift('E3+B3', by)}*6,`).join(' | ')}`), loud: 0.42, pan: 0.35 },
            { by: 'war', line: `${again(`X X . X X . X . | ${rest(8)} |`, 4)} ${again('X . . x . . X . |', 8)} ${rest(64)} | ${again(`X X . X X . X . | ${rest(8)} |`, 4)}`, loud: 0.56 },
            { by: 'tabor', line: `${again(`X X . X X . X x | ${rest(8)} |`, 4)} ${again('X . x x . x X x |', 8)} ${rest(64)} | ${again(`X X . X X . X x | ${rest(8)} |`, 4)}`, loud: 0.38 },
          ],
          close: [
            { by: 'crumhorn', line: by2(`${fifths(slam)} | ${rest(16)}`), loud: 0.8, pan: -0.25 },
            { by: 'shawm', line: by2(`${shift(slam, 12)} | ${rest(16)}`), loud: 0.55, pan: 0.2 },
            { by: 'war', line: `X X . X X . X . | ${rest(16)}`, loud: 0.75 },
            { by: 'whistle', line: by2(`${rest(8)} | ${shift(sorry, 12)} | G#5*8,`), loud: 0.6, pan: 0.1 },
            { by: 'harp', line: by2(`${rest(8)} | . . E3+B3*6, | E3+B3+E4+G#4+B4+E5*8,`), loud: 0.6, pan: 0.35 },
          ],
        };
      },
    },
  },
};
