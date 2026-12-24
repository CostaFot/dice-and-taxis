import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Out, and the door with her. */
const slam = "C3*2'! . C3' . C3'! . . Gb3'! F3*2! .";
/** And then the door again, about an inch. It's the same knock. */
const sorry = 'G5*2, . G5, . G5, . . E5, A5*2, .';

const fifths = (line: string): string => shift(line, 0).replace(/([A-G]#?)(\d)/g, (note) => `${note}+${shift(note, 7)}`);
/** The street, the stairs, the street again. */
const DOORS = [0, 3, 5, 0] as const;
const slams = (line: string): string => DOORS.map((by) => `${shift(line, by)} | ${rest(12)}`).join(' | ');
const sorries = (line: string): string => DOORS.map((by) => `${rest(12)} | ${shift(line, by)}`).join(' | ');

const VERSE = ['C', 'C', 'Eb', 'F', 'C', 'C', 'Ab', 'Bb'] as const;
const MIDDLE = 'C F Am F C Em F G';
/** It's got the same knock in it, if you know. */
const HUMMED = 'E4*2, . E4, . E4, . . C4, G4*3, | A4*6, F4*3, C4*3, | E4*2, . E4, . E4, . . C4, A4*3, | G4*3, F4*6, . . . | E4*2, . E4, . E4, . . C4, G4*3, | B4*6, G4*6, | A4*3, G4*3, F4*3, E4*3, | D4*9, . . .';

export const theme: Theme = {
  id: 'roxie',
  motif: `${slam} | ${shift(sorry, -12)}`,
  idea: 'A riff like somebody slamming a door, and then a much smaller one with the same knock in it, like the same person opening it again to see if you’re all right.',
  cities: {
    normal: {
      how: 'Three people and one amplifier in a room with egg boxes on the walls, and an organ that’s been in a flood. The second one’s a nylon guitar, and she’d rather you didn’t mention it.',
      band: () => {
        const low = (octave: number) => VERSE.map((note) => `${note}${note === 'Ab' || note === 'Bb' ? octave - 1 : octave}`);
        const shuffle = (note: string) => `${note}'! . ${note}' ${note}' . ${note}' ${note}'! . ${note}' ${note}' . ${note}'`;
        const knock = 'X . . X . X . . X X . .';
        return {
          step: 0.15,
          bar: 12,
          beat: 3,
          open: [
            { by: 'twang', line: `${fifths(slam)} | ${rest(12)}`, loud: 0.8, pan: -0.2 },
            { by: 'pub', line: `${shift(fifths(slam), -12)} | ${rest(12)}`, loud: 0.62, pan: 0.25 },
            { by: 'fingers', line: `${shift(slam, -12)} | ${rest(12)}`, loud: 0.9 },
            { by: 'stomp', line: `${knock} | ${rest(12)}`, loud: 0.85 },
            { by: 'crash', line: `X ${rest(11)} | ${rest(12)}`, loud: 0.36 },
            { by: 'nylon', line: `${rest(12)} | ${sorry}`, loud: 0.85, pan: 0.1 },
            { by: 'upright', line: `${rest(12)} | F2*10, . .`, loud: 0.5 },
          ],
          body: [
            { by: 'twang', line: `${slams(fifths(slam))} | ${low(3).map((note) => fifths(shuffle(note))).join(' | ')} | ${rest(96)}`, loud: 0.56, pan: -0.2 },
            { by: 'pub', line: `${slams(shift(fifths(slam), -12))} | ${low(2).map((note) => `${fifths(note)}*3! . . . ${fifths(note)}*2! . . . .`).join(' | ')} | ${rest(96)}`, loud: 0.42, pan: 0.25 },
            { by: 'fingers', line: `${slams(shift(slam, -12))} | ${low(2).map(shuffle).join(' | ')} | ${rest(96)}`, loud: 0.7 },
            { by: 'hammond', line: `${rest(96)} | G4*3! F4*2 G4 Eb4*2 C4 . . . | . . . C4*2 Eb4 F4*2 G4 Bb4*3! | G4*3! Bb4*2 G4 F4*2 Eb4 . . . | F4*3! Eb4*2 C4 C4*3 . . . | G4*3! F4*2 G4 Eb4*2 C4 . . . | . . . C4*2 Eb4 F4*2 G4 C5*3! | Eb5*3! C5*2 Bb4 Ab4*2 G4 Ab4*3 | Bb4*3! F4*2 D4 . . . . . . | ${rest(96)}`, loud: 0.62, pan: 0.05 },
            // The inch. In the middle she forgets to shut it.
            { by: 'nylon', line: `${sorries(sorry)} | ${rest(96)} | ${comp(MIDDLE, 'b, 1, 2, 3, 2, 1, b, 1, 2, 3, 2, 1, |', { mid: 'E4', low: 'E2' })}`.replace(/ \|$/, ''), loud: 0.66, pan: 0.1 },
            { by: 'upright', line: `${DOORS.map((by) => `${rest(12)} | ${shift('F2', by)}*10, . .`).join(' | ')} | ${rest(96)} | C3*9, . . . | F2*9, . . . | A2*9, . . . | F2*9, . . . | C3*9, . . . | E2*9, . . . | F2*9, . . . | G2*9, . . .`, loud: 0.5 },
            // While she's looking for the wipes.
            { by: 'hums', line: `${rest(192)} | ${HUMMED}`, loud: 0.76, pan: -0.15 },
            { by: 'stomp', line: `${again(`${knock} | ${rest(12)} |`, 4)} ${again('X . . . . X X . . . . . |', 8)} ${rest(96)}`, loud: 0.62 },
            { by: 'snare', line: `${rest(96)} | ${again('. . . X . . . . . X . . |', 7)} . . . X . . X X X X X X | ${rest(96)}`, loud: 0.5, pan: 0.05 },
            { by: 'tss', line: `${rest(96)} | ${again('x . x x . x x . x x . x |', 8)} ${rest(96)}`, loud: 0.26, pan: 0.3 },
            { by: 'crash', line: `${rest(96)} | X ${rest(47)} | X ${rest(47)} | ${rest(96)}`, loud: 0.25 },
          ],
          close: [
            { by: 'twang', line: `${fifths(slam)} | ${rest(24)}`, loud: 0.76, pan: -0.2 },
            { by: 'pub', line: `${shift(fifths(slam), -12)} | ${rest(24)}`, loud: 0.55, pan: 0.25 },
            { by: 'fingers', line: `${shift(slam, -12)} | ${rest(24)}`, loud: 0.85 },
            { by: 'stomp', line: `${knock} | ${rest(24)}`, loud: 0.8 },
            { by: 'nylon', line: `${rest(12)} | ${sorry} | C3+G3+C4+E4+G4*12,`, loud: 0.95, pan: 0.1 },
            { by: 'upright', line: `${rest(12)} | F2*10, . . | C2*12,`, loud: 0.56 },
          ],
        };
      },
    },
    future: {
      how: 'An alarm with an opinion. After every one there’s a soft little tone, from a much newer part of the building, wondering if that was a bit much.',
      band: () => {
        const knock = 'X . . X . X . . X X . .';
        const chug = (note: string) => `${note}' . ${note}' ${note}' . ${note}' ${note}' . ${note}' ${shift(note, 12)}' . ${note}'`;
        const low = ['C2', 'C2', 'Eb2', 'F2', 'C2', 'C2', 'Ab1', 'Bb1'];
        const air = (chords: string) => comp(chords, 'x*12 |', { mid: 'C4', size: 4 });
        return {
          step: 0.138,
          bar: 12,
          beat: 3,
          open: [
            { by: 'reese', line: `${shift(slam, -12)} | ${rest(12)}`, loud: 0.85 },
            { by: 'stab', line: `${fifths(slam)} | ${rest(12)}`, loud: 0.76 },
            { by: 'punch', line: `${knock} | ${rest(12)}`, loud: 0.7 },
            { by: 'spark', line: `${knock} | ${rest(12)}`, loud: 0.42, pan: -0.3 },
            { by: 'tines', line: `${rest(12)} | ${sorry}`, loud: 0.8, pan: 0.2 },
            { by: 'glassy', line: `${rest(12)} | F3+C4+E4*12`, loud: 0.4 },
          ],
          body: [
            { by: 'reese', line: `${slams(shift(slam, -12))} | ${low.map(chug).join(' | ')} | ${rest(96)}`, loud: 0.62 },
            { by: 'stab', line: `${slams(fifths(slam))} | ${comp('Cm Cm Eb F Cm Cm Ab Bb', ". . x'! . . x' . . x'! . . x' |", { mid: 'G4', size: 3 })} ${rest(96)}`, loud: 0.5 },
            { by: 'tines', line: `${sorries(sorry)} | ${rest(96)} | ${shift(HUMMED, 12)}`, loud: 0.62, pan: 0.2 },
            { by: 'glassy', line: `${DOORS.map((by) => `${rest(12)} | ${shift('F3+C4+E4', by)}*12`).join(' | ')} | ${rest(96)} | ${air('Cmaj9 Fmaj9 Am7 F6 C6 Em7 F6 G')}`.replace(/ \|$/, ''), loud: 0.34 },
            { by: 'acid', line: `${rest(96)} | ${["C4' . Eb4' G4' . F4' Eb4' . C4' . . Bb3'", "C4' . Eb4' G4' . Bb4' G4' . F4' G4' . .", "Eb4' . G4' Bb4' . G4' F4' . Eb4' . . F4'", "F4' . A4' C5' . A4' F4' . Eb4' C4' . .", "C4' . Eb4' G4' . F4' Eb4' . C4' . . Bb3'", "C4' . Eb4' G4' . Bb4' C5' . Bb4' G4' . .", "Ab4' . C5' Eb5' . C5' Ab4' . G4' Ab4' . C5'", "Bb4' . D5' F5' . D5' Bb4' . . . . ."].join(' | ')} | ${rest(96)}`, loud: 0.5, pan: -0.25 },
            { by: 'sub', line: `${rest(192)} | C2*10 . . | F1*10 . . | A1*10 . . | F1*10 . . | C2*10 . . | E1*10 . . | F1*10 . . | G1*10 . .`, loud: 0.56 },
            { by: 'punch', line: `${again(`${knock} | ${rest(12)} |`, 4)} ${again('X . . . . x X . . . . . |', 8)} ${rest(96)}`, loud: 0.5 },
            { by: 'clap', line: `${rest(96)} | ${again('. . . X . . . . . X . . |', 8)} ${rest(96)}`, loud: 0.36 },
            { by: 'chip', line: `${rest(96)} | ${again('x x x x x x x x x x x x |', 8)} ${again('x . . x . . x . . x . . |', 8)}`.replace(/ \|$/, ''), loud: 0.26, pan: 0.35 },
          ],
          close: [
            { by: 'reese', line: `${shift(slam, -12)} | ${rest(12)} | C2*12,`, loud: 0.7 },
            { by: 'stab', line: `${fifths(slam)} | ${rest(24)}`, loud: 0.66 },
            { by: 'punch', line: `${knock} | ${rest(24)}`, loud: 0.6 },
            { by: 'tines', line: `${rest(12)} | ${sorry} | E5+G5*12,`, loud: 0.85, pan: 0.2 },
            { by: 'glassy', line: `${rest(12)} | F3+C4+E4*12 | E3+G3+C4*12`, loud: 0.42 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Two crumhorns and a war drum kick the inn door off, and the jig inside doesn’t stop for it. A tin whistle puts it back on, and asks if anybody was behind it.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const knock = 'X . . X . X . . X X . .';
        const jig = (chords: string) => comp(chords, "b' . x' x' . x' f' . x' x' . x' |", { mid: 'E4', low: 'D3' });
        const deep = (notes: string) => notes.split(' ').map((note) => `${note}*2' . . . . ${shift(note, 7)}*2' . . . .`).join(' | ');
        return {
          step: 0.156,
          bar: 12,
          beat: 3,
          open: [
            { by: 'crumhorn', line: by(`${fifths(slam)} | ${rest(12)}`), loud: 0.85, pan: -0.25 },
            { by: 'shawm', line: by(`${shift(slam, 12)} | ${rest(12)}`), loud: 0.62, pan: 0.2 },
            { by: 'war', line: `${knock} | ${rest(12)}`, loud: 0.8 },
            { by: 'tabor', line: `${knock} | ${rest(12)}`, loud: 0.5 },
            { by: 'whistle', line: by(`${rest(12)} | ${sorry}`), loud: 0.95, pan: 0.1 },
            { by: 'harp', line: by(`${rest(12)} | F2+C3+E3+A3*12,`), loud: 0.5, pan: 0.35 },
          ],
          body: [
            { by: 'crumhorn', line: by(`${slams(fifths(slam))} | ${rest(192)}`), loud: 0.64, pan: -0.25 },
            { by: 'shawm', line: by(`${slams(shift(slam, 12))} | C5 Eb5 C5 G4*2 C5 Eb5 F5 Eb5 C5*3 | Eb5 F5 G5 F5*2 Eb5 C5 Eb5 C5 Bb4*3 | G5 F5 Eb5 Bb4*2 Eb5 G5 F5 Eb5 F5*3 | F5 Eb5 C5 A4*2 C5 F5*3 . . . | C5 Eb5 C5 G4*2 C5 Eb5 F5 Eb5 C5*3 | Eb5 F5 G5 Bb5*2 G5 F5 Eb5 F5 G5*3 | Ab5 G5 F5 Eb5*2 C5 Ab4 C5 Eb5 C5*3 | Bb4 C5 D5 F5*2 D5 Bb4*3 . . . | ${rest(96)}`), loud: 0.5, pan: 0.2 },
            { by: 'cittern', line: by(`${rest(96)} | ${jig('Cm Eb Eb F Cm Eb Ab Bb')} ${rest(96)}`), loud: 0.42, pan: 0.35 },
            { by: 'viol', line: by(`${rest(96)} | ${deep('C3 Eb3 Eb3 F2 C3 Eb3 Ab2 Bb2')} | C3*10, . . | F2*10, . . | A2*10, . . | F2*10, . . | C3*10, . . | E2*10, . . | F2*10, . . | G2*10, . .`), loud: 0.6 },
            { by: 'whistle', line: by(`${sorries(sorry)} | ${rest(96)} | ${shift(HUMMED, 12)}`), loud: 0.62, pan: 0.1 },
            { by: 'harp', line: by(`${DOORS.map((up) => `${rest(12)} | ${shift('F2+C3+E3+A3', up)}*12,`).join(' | ')} | ${rest(96)} | ${comp(MIDDLE, 'b, 1, 2, 3, 2, 1, b, 1, 2, 3, 2, 1, |', { mid: 'E4', low: 'E2' })}`.replace(/ \|$/, '')), loud: 0.42, pan: 0.35 },
            { by: 'war', line: `${again(`${knock} | ${rest(12)} |`, 4)} ${again('X . . . . . x . . . . . |', 8)} ${rest(96)}`, loud: 0.56 },
            { by: 'tabor', line: `${again(`${knock} | ${rest(12)} |`, 4)} ${again('X . x x . x X . x x x x |', 8)} ${rest(96)}`, loud: 0.38 },
          ],
          close: [
            { by: 'crumhorn', line: by(`${fifths(slam)} | ${rest(24)}`), loud: 0.8, pan: -0.25 },
            { by: 'shawm', line: by(`${shift(slam, 12)} | ${rest(24)}`), loud: 0.55, pan: 0.2 },
            { by: 'war', line: `${knock} | ${rest(24)}`, loud: 0.75 },
            { by: 'whistle', line: by(`${rest(12)} | ${sorry} | G5*12,`), loud: 0.9, pan: 0.1 },
            { by: 'harp', line: by(`${rest(12)} | F2+C3+E3+A3*12, | C2+G2+E3+G3+C4+E4*12,`), loud: 0.6, pan: 0.35 },
          ],
        };
      },
    },
    eldritch: {
      how: 'She slams it, and it’s a door that wasn’t there this morning. The little knock afterwards comes from the other side.',
      band: () => {
        const knock = 'X . . X . X . . X X . .';
        const small = 'x . . x . x . . x x . .';
        const roll = (chords: string) => comp(chords, 'b, 1, 2, 3, 2, 1, b, 1, 2, 3, 2, 1, |', { mid: 'E4', low: 'E2' }).replace(/ \|$/, '');
        return {
          step: 0.164,
          bar: 12,
          beat: 3,
          open: [
            { by: 'cello', line: `${fifths(slam)} | ${rest(12)}`, loud: 0.95, pan: -0.25 },
            { by: 'bassoon', line: `${slam} | ${rest(12)}`, loud: 0.7, pan: 0.2 },
            { by: 'box', line: `${knock} | ${rest(12)}`, loud: 0.8 },
            { by: 'celesta', line: `${rest(12)} | ${sorry}`, loud: 0.95, pan: 0.1 },
            { by: 'wood', line: `${rest(12)} | ${small}`, loud: 0.42, pan: 0.35 },
            { by: 'glassy', line: `${rest(12)} | A4+C5+E5*10, . .`, loud: 0.36 },
          ],
          body: [
            { by: 'cello', line: `${slams(fifths(slam))} | ${rest(96)} | ${fifths(slam)} | ${rest(12)} | ${shift(fifths(slam), 3)} | ${rest(12)}`, loud: 0.76, pan: -0.25 },
            { by: 'bassoon', line: `${slams(slam)} | C3*10, . . | F2*10, . . | A2*10, . . | F2*10, . . | C3*10, . . | E2*10, . . | F2*10, . . | G2*10, . . | ${slam} | ${rest(12)} | ${shift(slam, 3)} | ${rest(12)}`, loud: 0.56, pan: 0.2 },
            { by: 'celesta', line: `${sorries(sorry)} | ${rest(96)} | ${rest(12)} | ${sorry} | ${rest(12)} | ${shift(sorry, 3)}`, loud: 0.68, pan: 0.1 },
            { by: 'wood', line: `${again(`${rest(12)} | ${small} |`, 4)} ${rest(96)} | ${rest(12)} | ${small} | ${rest(12)} | ${small}`, loud: 0.3, pan: 0.35 },
            { by: 'glassy', line: `${DOORS.map((up) => `${rest(12)} | ${shift('A4+C5+E5', up)}*10, . .`).join(' | ')} | ${rest(96)} | ${rest(12)} | A4+C5+E5*10, . . | ${rest(12)} | C5+Eb5+G5*10, . .`, loud: 0.28 },
            // Whoever's on the other side, humming.
            { by: 'clarinet', line: `${rest(96)} | ${HUMMED} | ${rest(48)}`, loud: 0.76, pan: -0.05 },
            { by: 'sunk', line: `${rest(96)} | ${roll(MIDDLE)} | ${rest(48)}`, loud: 0.46, pan: 0.3 },
            { by: 'box', line: `${again(`${knock} | ${rest(12)} |`, 4)} ${rest(96)} | ${knock} | ${rest(12)} | ${knock} | ${rest(12)}`, loud: 0.56 },
          ],
          close: [
            { by: 'cello', line: `${fifths(slam)} | ${rest(24)}`, loud: 0.95, pan: -0.25 },
            { by: 'box', line: `${knock} | ${rest(24)}`, loud: 0.75 },
            { by: 'celesta', line: `${rest(12)} | ${sorry} | G5*12,`, loud: 0.95, pan: 0.1 },
            { by: 'wood', line: `${rest(12)} | ${small} | ${rest(12)}`, loud: 0.42, pan: 0.35 },
            { by: 'sunk', line: `${rest(12)} | F2+C3+E3+A3*12, | C3+G3+C4+E4*12,`, loud: 0.62, pan: 0.3 },
          ],
        };
      },
    },
  },
};
