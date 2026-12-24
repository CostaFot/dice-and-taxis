import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

const UP = "D4' E4' F#4' G4' A4' B4' C#5' D5'";
const TURN = ". D5' D5' .";
const DOWN = "D5' C#5' B4' A4' G4' F#4' E4' D4*2";

/** Up, about turn, and back. Three beats for whoever's at the rear to catch up. */
const MARCH = `${UP} | ${TURN} ${DOWN} . . .`;
/** The same road at night. */
const NIGHT = `B3' C#4' D4' E4' F#4' G4' A4' B4' | . B4' B4' . B4' A4' G4' F#4' E4' D4' C#4' B3*2 . . .`;
/** There's a hill on it. */
const HILL = `D4' E4' F#4' G4' A4' B4' C#5' D5' | E5' F#5' G5' F#5' E5' D5' C#5' B4' | A4' G4' F#4' E4' D4*2 . .`;
/** What's coming the other way. The line doesn't look. */
const OPPOSITE = "D4 C#4 B3 B3 A3 G3 A3 F#3 | . F#3 F#3 . D3 A3 B3 F#3 G3 A3 A3 D3*2 . . .";

export const theme: Theme = {
  id: 'maximus',
  motif: `${UP} | ${TURN} ${DOWN}`,
  idea: 'Straight up, one step at a time, looking neither left nor right. At the top it turns round on the spot and comes back the way it went.',
  cities: {
    normal: {
      how: 'Somebody’s scales, through a wall, with the metronome on. They’ve brought a snare drum and a tuba, and it’s no longer practice.',
      band: () => {
        const left = 'X . x . X . x .';
        const roll = 'X . x x X . x .';
        const steps = (notes: string) => notes.split(' ').map((note) => `${note}' . ${shift(note, 7)}' .`).join(' ').replace(/((?:\S+ ){7}\S+) (?=\S)/g, '$1 | ');
        return {
          step: 0.226,
          bar: 8,
          beat: 2,
          open: [
            { by: 'pub', line: `${UP} | ${TURN} ${DOWN} . . .`, loud: 1 },
            { by: 'pub', line: shift(`${UP} | ${TURN} ${DOWN} . . .`, -12), loud: 0.5, pan: -0.2 },
            { by: 'snare', line: `x . x . x . x . | X . X . x . x . | x . x . x x X .`, loud: 0.45, pan: 0.2 },
            { by: 'clock', line: 'x . x . x . x .', loud: 0.42, pan: 0.4 },
          ],
          body: [
            { by: 'pub', line: `${MARCH} | ${HILL} | ${rest(24)} | ${MARCH} | ${HILL} | ${rest(24)} | ${MARCH}`, loud: 0.74 },
            { by: 'piano', line: `${shift(OPPOSITE, 0)} | ${rest(24)} | ${rest(24)} | ${OPPOSITE} | ${rest(24)} | ${rest(24)} | ${OPPOSITE}`, loud: 0.5, pan: -0.25 },
            // Night watch.
            { by: 'clarinet', line: `${rest(48)} | ${shift(NIGHT, 12)} | ${rest(48)} | ${shift(NIGHT, 12)} | ${rest(24)}`, loud: 0.66, pan: 0.1 },
            { by: 'tuba', line: `${steps('D2 D2 D2 G2 A2 D2')} | ${steps('D2 G2 A2 E2 A2 D2')} | ${steps('B1 E2 B1 E2 F#2 B1')} | ${steps('D2 D2 D2 G2 A2 D2')} | ${steps('D2 G2 A2 E2 A2 D2')} | ${steps('B1 E2 B1 E2 F#2 B1')} | ${steps('D2 D2 D2 G2 A2 D2')}`, loud: 0.62 },
            { by: 'snare', line: `${again(`${left} | ${left} | ${roll} |`, 2)} ${rest(24)} | ${again(`${left} | ${left} | ${roll} |`, 2)} ${rest(24)} | ${left} | ${left} | ${roll}`, loud: 0.36, pan: 0.2 },
            { by: 'stomp', line: 'x . x . x . x .', loud: 0.4 },
          ],
          close: [
            { by: 'pub', line: `${UP} | ${TURN} ${DOWN.replace('D4*2', 'D4*5')}`, loud: 1 },
            { by: 'piano', line: "D4 C#4 B3 B3 A3 G3 A3 F#3 | . F#3 F#3 . D3 A3 B3 F#3 G3 A3 A3 D3+A3+D4*5", loud: 0.55, pan: -0.25 },
            { by: 'tuba', line: `${steps('D2 D2 D2 G2')} | G2' . A2' D2*5`, loud: 0.72 },
            { by: 'snare', line: `${left} | X . X . x . x . | x . X X . . . .`, loud: 0.45, pan: 0.2 },
          ],
        };
      },
    },
    future: {
      how: 'An escalator with standards. Every step on it lights up in order, says its number, and lights up in order again on the way down.',
      band: () => {
        const by = (line: string) => shift(line, -1);
        const tramp = 'X . . x X . . .';
        const engine = (notes: string) => by(notes.split(' ').map((note) => `${note}' . ${note}' ${note}'`).join(' ').replace(/((?:\S+ ){7}\S+) (?=\S)/g, '$1 | '));
        const pads = (chords: string) => by(comp(chords, 'x*4,', { mid: 'A3', size: 3 }));
        return {
          step: 0.21,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bits', line: by(MARCH), loud: 0.95 },
            { by: 'robots', line: by(MARCH.replace(/'/g, '')), loud: 0.6, pan: 0.15 },
            { by: 'reese', line: engine('D2 D2 D2 G1 A1 D2'), loud: 0.42 },
            { by: 'punch', line: tramp, loud: 0.55 },
          ],
          body: [
            { by: 'bits', line: by(`${MARCH} | ${HILL} | ${rest(24)} | ${MARCH} | ${HILL} | ${rest(24)} | ${HILL} | ${MARCH}`), loud: 0.7 },
            { by: 'robots', line: by(`${rest(48)} | ${NIGHT.replace(/'/g, '')} | ${rest(48)} | ${NIGHT.replace(/'/g, '')} | ${rest(24)} | ${MARCH.replace(/'/g, '')}`), loud: 0.62, pan: 0.15 },
            { by: 'crystal', line: by(`${shift(OPPOSITE, 12)} | ${rest(48)} | ${shift(OPPOSITE, 12)} | ${rest(72)} | ${shift(OPPOSITE, 12)}`), loud: 0.4, pan: -0.3 },
            { by: 'reese', line: `${engine('D2 D2 D2 G1 A1 D2')} | ${engine('D2 G1 A1 E2 A1 D2')} | ${engine('B1 E1 B1 E1 F#1 B1')} | ${engine('D2 D2 D2 G1 A1 D2')} | ${engine('D2 G1 A1 E2 A1 D2')} | ${engine('B1 E1 B1 E1 F#1 B1')} | ${engine('D2 G1 A1 E2 A1 D2')} | ${engine('D2 D2 D2 G1 A1 D2')}`, loud: 0.34 },
            { by: 'warm', line: `${rest(24)} | ${pads('D G Em Em A D')} | ${pads('Bm Em Bm Em F#5 Bm')} | ${rest(24)} | ${pads('D G Em Em A D')} | ${pads('Bm Em Bm Em F#5 Bm')} | ${pads('D G Em Em A D')} | ${rest(24)}`, loud: 0.36 },
            { by: 'punch', line: tramp, loud: 0.45 },
            { by: 'servo', line: `${rest(8)} | . . x . . . . . | . . . . . . . .`, loud: 0.3, pan: 0.45 },
            { by: 'chip', line: 'x x x x x x x x', loud: 0.24, pan: 0.3 },
          ],
          close: [
            { by: 'bits', line: by(`${UP} | ${TURN} ${DOWN.replace('D4*2', 'D4*5')}`), loud: 0.95 },
            { by: 'robots', line: by(`${UP} | ${TURN} ${DOWN.replace('D4*2', 'D4*5')}`.replace(/'/g, '')), loud: 0.6, pan: 0.15 },
            { by: 'reese', line: `${engine('D2 D2 D2 G1')} | ${by("G1' . A1' D2*5")}`, loud: 0.42 },
            { by: 'punch', line: `${tramp} | ${tramp} | x . X X . . . .`, loud: 0.55 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Forty men in sandals, humming a scale because nobody’s given them a tune. There’s a shawm at the front, and it isn’t open to suggestions.',
      band: () => {
        const by = (line: string) => shift(line, -4);
        const sandals = 'X . x . X . x .';
        const ox = (notes: string) => by(notes.split(' ').map((note) => `${note}*3' .`).join(' ').replace(/((?:\S+ ){3}\S+) (?=\S)/g, '$1 | '));
        const legato = (line: string) => line.replace(/'/g, '');
        return {
          step: 0.24,
          bar: 8,
          beat: 2,
          open: [
            { by: 'men', line: by(legato(MARCH)), loud: 0.85 },
            { by: 'shawm', line: by(shift(MARCH, 12)), loud: 0.6, pan: -0.15 },
            { by: 'frame', line: sandals, loud: 0.62 },
            { by: 'war', line: `X . . . X . . . | X . X . X . . . | X . . . X x X .`, loud: 0.5 },
          ],
          body: [
            { by: 'men', line: by(`${legato(MARCH)} | ${rest(24)} | ${legato(NIGHT)} | ${legato(MARCH)} | ${rest(24)} | ${legato(NIGHT)} | ${legato(MARCH)}`), loud: 0.6 },
            { by: 'shawm', line: by(shift(`${MARCH} | ${HILL} | ${rest(24)} | ${MARCH} | ${HILL} | ${rest(24)} | ${MARCH}`, 12)), loud: 0.46, pan: -0.15 },
            { by: 'recorder', line: by(shift(`${rest(48)} | ${NIGHT} | ${rest(48)} | ${NIGHT} | ${rest(24)}`, 12)), loud: 0.5, pan: 0.2 },
            { by: 'viols', line: by(`${OPPOSITE} | ${rest(48)} | ${OPPOSITE} | ${rest(48)} | ${OPPOSITE}`), loud: 0.42, pan: 0.35 },
            { by: 'bassoon', line: `${ox('D3 D3 D3 G2 A2 D3')} | ${ox('D3 G2 A2 E3 A2 D3')} | ${ox('B2 E3 B2 E3 F#2 B2')} | ${ox('D3 D3 D3 G2 A2 D3')} | ${ox('D3 G2 A2 E3 A2 D3')} | ${ox('B2 E3 B2 E3 F#2 B2')} | ${ox('D3 D3 D3 G2 A2 D3')}`, loud: 0.52, pan: -0.3 },
            { by: 'frame', line: sandals, loud: 0.46 },
            { by: 'war', line: `X . . . X . . . | X . X . X . . . | X . . . X x X .`, loud: 0.4 },
          ],
          close: [
            { by: 'men', line: by(legato(`${UP} | ${TURN} ${DOWN.replace('D4*2', 'D4*5')}`)), loud: 0.85 },
            { by: 'shawm', line: by(shift(`${UP} | ${TURN} ${DOWN.replace('D4*2', 'D4*5')}`, 12)), loud: 0.6, pan: -0.15 },
            { by: 'bassoon', line: `${ox('D3 D3 D3 G2')} | ${by("G2' . A2' D3*5")}`, loud: 0.6, pan: -0.3 },
            { by: 'frame', line: `${sandals} | ${sandals} | X . x X . . . .`, loud: 0.62 },
            { by: 'war', line: `X . . . X . . . | X . X . X . . . | X . x X . . . .`, loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'It marched down the slipway and nobody said stop. The front half’s under water now, and it’s keeping perfect step.',
      band: () => {
        const by = (line: string) => shift(line, -5);
        const boots = 'X . x . X . x .';
        const tread = (notes: string) => by(notes.split(' ').map((note, i) => `${note}*3' .${i % 2 && i < 5 ? ' |' : ''}`).join(' '));
        const FIRST = tread('D2 D2 D2 G2 A2 D2');
        const NEXT = tread('D2 G2 A2 E2 A2 D2');
        const LAST = tread('B2 E2 B2 E2 F#2 B2');
        return {
          step: 0.238,
          bar: 8,
          beat: 2,
          open: [
            { by: 'trombone', line: by(MARCH), loud: 0.95, pan: -0.15 },
            { by: 'sunk', line: by(shift(MARCH, -12)), loud: 0.8, pan: 0.25 },
            { by: 'tuba', line: FIRST, loud: 0.55 },
            { by: 'frame', line: boots, loud: 0.6 },
          ],
          body: [
            { by: 'trombone', line: by(`${MARCH} | ${HILL} | ${rest(24)} | ${MARCH} | ${HILL} | ${rest(24)} | ${MARCH}`), loud: 0.74, pan: -0.15 },
            { by: 'sunk', line: by(shift(`${MARCH} | ${rest(24)} | ${NIGHT} | ${MARCH} | ${rest(24)} | ${NIGHT} | ${MARCH}`, -12)), loud: 0.66, pan: 0.25 },
            { by: 'oboe', line: by(`${rest(48)} | ${NIGHT} | ${rest(48)} | ${NIGHT} | ${rest(24)}`), loud: 0.62, pan: 0.05 },
            // Coming the other way, and they've got their trousers rolled up.
            { by: 'cello', line: by(`${OPPOSITE} | ${rest(48)} | ${OPPOSITE} | ${rest(48)} | ${OPPOSITE}`), loud: 0.46, pan: 0.4 },
            { by: 'tuba', line: `${FIRST} | ${NEXT} | ${LAST} | ${FIRST} | ${NEXT} | ${LAST} | ${FIRST}`, loud: 0.46 },
            { by: 'frame', line: boots, loud: 0.45 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.34, pan: -0.35 },
          ],
          close: [
            { by: 'trombone', line: by(`${UP} | ${TURN} ${DOWN.replace('D4*2', 'D4*5')}`), loud: 0.95, pan: -0.15 },
            { by: 'sunk', line: by(shift(`${UP} | ${TURN} ${DOWN.replace('D4*2', 'D4*5')}`, -12)), loud: 0.8, pan: 0.25 },
            { by: 'tuba', line: by("D2*3' . D2*3' . | D2*3' . G2*3' . | G2' . A2' D2*5"), loud: 0.6 },
            { by: 'frame', line: `${boots} | ${boots} | X . x X . . . .`, loud: 0.6 },
          ],
        };
      },
    },
  },
};
