import type { Theme } from '../theme.ts';
import { again, rest, shift } from '../write.ts';

/** What gets said while it's being held. It isn't much. */
const WORDS = 'A4*4 C5*2 | G4*6 | F4*4 G4*2 | D4*6';
const MORE = `D5*4 C5*2 | A4*6 | Bb4*4 A4*2 | G4*6 | ${WORDS}`;
/** Something with four legs and no idea who he is. */
const SMALL = "A5' . D6' C6' . A5' | . G5' . A5*2' . | A5' . D6' C6' . A5' | F5*2' . . . . | G5' . A5' Bb5' . G5' | . A5' . F5*2' . | E5' . F5' G5' . E5' | D5*2' . . . .";
/** Weather. It comes up, and it goes over. */
const WEATHER = '{0.3>1} F4+A4*6 E4+G4*6 | {1} F4+Bb4*6 | G4+C5*6 | {1>0.2} F4+A4*6 E4+G4*6 | {1} . . . . . .';

/* Twelve to a bar, for when he's lost his temper. It leans on two threes and then three twos, so it never sits down. */
const LEANS = 'X . . X . . X . X . X .';
const HAT = 'X x x X x x X x X x X x';
const ROLLS = 'x x . x x . x . x . X X';
const OPEN = '. . . . . . X . . . . .';

/** He was told to hold it. */
const hold = (note: string, bars: number): string => `${note}*${bars * 6}`;

export const theme: Theme = {
  id: 'grit',
  motif: WORDS,
  idea: 'One low note that never lets go, whatever comes and goes on top of it. He was told to hold it.',
  cities: {
    normal: {
      how: 'A cello and a bassoon on the same note, taking turns to breathe so that it never stops. A harmonica has a few words. Something small walks across the top, and everything’s very careful until it’s gone.',
      band: () => {
        const tread = 'X . . x . .';
        return {
          step: 0.262,
          bar: 6,
          beat: 3,
          open: [
            { by: 'cello', line: hold('D2+D3', 4), loud: 0.75, pan: -0.15 },
            { by: 'bassoon', line: hold('D3', 4), loud: 0.45, pan: 0.2 },
            { by: 'harmonica', line: WORDS, loud: 0.85, pan: 0.05 },
            { by: 'stomp', line: tread, loud: 0.6 },
          ],
          body: [
            { by: 'cello', line: `${hold('D2+D3', 7)} . . . . . . | ${hold('D2+D3', 7)} . . . . . . | ${hold('D2+D3', 8)} | ${hold('D2+D3', 6)}`, loud: 0.62, pan: -0.15 },
            { by: 'bassoon', line: `. . . . . . | ${hold('D3', 9)} | ${hold('D3', 10)} | ${hold('D3', 10)}`, loud: 0.42, pan: 0.2 },
            { by: 'pizz', line: `${rest(12)} | ${SMALL} | ${rest(72)} | ${rest(48)}`, loud: 0.85, pan: 0.35 },
            { by: 'strings', line: `${rest(66)} | ${WEATHER} | ${rest(72)}`, loud: 0.6 },
            { by: 'harmonica', line: `${rest(108)} | ${MORE} | ${rest(24)}`, loud: 0.62, pan: 0.05 },
            { by: 'twang', line: `${rest(108)} | D3*3 A3*3 | F3*3 A3*3 | Bb2*3 F3*3 | G2*3 D3*3 | D3*3 A3*3 | C3*3 G3*3 | Bb2*3 F3*3 | D3*6 | ${rest(24)}`, loud: 0.45, pan: -0.35 },
            { by: 'stomp', line: `${rest(66)} | ${again(`${tread} |`, 15)} ${rest(24)}`, loud: 0.42 },
          ],
          close: [
            { by: 'cello', line: hold('D2+D3', 4), loud: 0.75, pan: -0.15 },
            { by: 'bassoon', line: hold('D3', 4), loud: 0.45, pan: 0.2 },
            { by: 'harmonica', line: `A4*4 C5*2 | G4*6 | F4*4 G4*2 | ${rest(6)}`, loud: 0.8, pan: 0.05 },
            // One of the pigeons is still here.
            { by: 'pizz', line: `${rest(18)} | . . . A5*3'`, loud: 0.85, pan: 0.35 },
          ],
        };
      },
      rage: {
        dark: [
          { by: 'stomp', line: LEANS, loud: 0.8 },
          { by: 'thump', line: 'X . . . . . X . . . . .', loud: 0.6 },
          { by: 'tick', line: HAT, loud: 0.95, pan: 0.3 },
        ],
        amber: [
          { by: 'snare', line: ROLLS, loud: 0.75, pan: -0.1 },
          { by: 'tss', line: OPEN, loud: 0.7, pan: 0.3 },
        ],
      },
    },
    future: {
      how: 'A generator that’s been on since before the lights were. Everything else in the city flickers. It’s load-bearing by now, and nobody’s allowed to ask how it is.',
      band: () => {
        const tread = 'X . . . . x';
        return {
          step: 0.25,
          bar: 6,
          beat: 3,
          open: [
            { by: 'reese', line: hold('D2', 4), loud: 0.62 },
            { by: 'acid', line: hold('D3', 4), loud: 0.34, pan: 0.15 },
            { by: 'lead', line: WORDS, loud: 0.62, pan: -0.05 },
            { by: 'boom', line: tread, loud: 0.62 },
          ],
          body: [
            { by: 'reese', line: hold('D2', 28), loud: 0.46 },
            { by: 'acid', line: hold('D3', 28), loud: 0.24, pan: 0.15 },
            { by: 'blip', line: `${rest(12)} | ${SMALL} | ${rest(72)} | ${rest(36)}`, loud: 0.62, pan: 0.35 },
            { by: 'haze', line: `${rest(66)} | ${WEATHER} | ${rest(60)}`, loud: 0.42 },
            { by: 'spark', line: `${rest(66)} | . . . x . . | . . x . . . | . x . . . x | x . . x . x | . . x . . . | . . . . x . | ${rest(66)}`, loud: 0.4, pan: -0.45 },
            { by: 'lead', line: `${rest(108)} | ${MORE} | ${rest(12)}`, loud: 0.45, pan: -0.05 },
            { by: 'glassy', line: `${rest(108)} | D4+F4*6 | F4+A4*6 | D4+F4*6 | D4+G4*6 | D4+F4*6 | E4+G4*6 | C4+F4*6 | D4+F4*6 | ${rest(12)}`, loud: 0.42 },
            { by: 'boom', line: `${rest(66)} | ${again(`${tread} |`, 15)} ${rest(12)}`, loud: 0.5 },
          ],
          close: [
            { by: 'reese', line: hold('D2', 4), loud: 0.62 },
            { by: 'acid', line: hold('D3', 4), loud: 0.34, pan: 0.15 },
            { by: 'lead', line: `A4*4 C5*2 | G4*6 | F4*4 G4*2 | ${rest(6)}`, loud: 0.6, pan: -0.05 },
            { by: 'blip', line: `${rest(18)} | . . . A5*3'`, loud: 0.8, pan: 0.35 },
          ],
        };
      },
      rage: {
        dark: [
          { by: 'punch', line: LEANS, loud: 0.75 },
          { by: 'boom', line: 'X . . . . . X . . . . .', loud: 0.5 },
          { by: 'chip', line: HAT, loud: 1.1, pan: 0.3 },
        ],
        amber: [
          { by: 'spark', line: ROLLS, loud: 0.85, pan: -0.1 },
          { by: 'hush', line: OPEN, loud: 0.9, pan: 0.3 },
        ],
      },
    },
    fantasy: {
      how: 'The drone of a hurdy-gurdy and one very low monk, with the gate behind them. A crumhorn says what there is to say. A whistle turns out to be a wren.',
      band: () => {
        const tread = 'X . . x . .';
        return {
          step: 0.275,
          bar: 6,
          beat: 3,
          open: [
            { by: 'hurdy', line: hold('D3', 4), loud: 0.62, pan: -0.15 },
            { by: 'men', line: hold('D3', 4), loud: 0.45, pan: 0.15 },
            { by: 'crumhorn', line: WORDS, loud: 0.85, pan: 0.05 },
            { by: 'war', line: tread, loud: 0.45 },
          ],
          body: [
            { by: 'hurdy', line: hold('D3', 26), loud: 0.5, pan: -0.15 },
            { by: 'men', line: `${rest(48)} | ${hold('D3', 18)}`, loud: 0.34, pan: 0.15 },
            { by: 'whistle', line: `${rest(12)} | ${SMALL} | ${rest(96)}`, loud: 0.5, pan: 0.35 },
            { by: 'viols', line: `${rest(60)} | ${WEATHER} | ${rest(54)}`, loud: 0.62 },
            { by: 'crumhorn', line: `${rest(96)} | ${MORE} | ${rest(12)}`, loud: 0.62, pan: 0.05 },
            { by: 'lute', line: `${rest(96)} | D3*3, A3*3, | F3*3, A3*3, | Bb2*3, F3*3, | G2*3, D3*3, | D3*3, A3*3, | C3*3, G3*3, | Bb2*3, F3*3, | D3*6, | ${rest(12)}`, loud: 0.62, pan: -0.35 },
            { by: 'war', line: `${rest(60)} | ${again(`${tread} |`, 14)} ${rest(12)}`, loud: 0.34 },
          ],
          close: [
            { by: 'hurdy', line: hold('D3', 4), loud: 0.62, pan: -0.15 },
            { by: 'men', line: hold('D3', 4), loud: 0.45, pan: 0.15 },
            { by: 'crumhorn', line: `A4*4 C5*2 | G4*6 | F4*4 G4*2 | ${rest(6)}`, loud: 0.8, pan: 0.05 },
            { by: 'whistle', line: `${rest(18)} | . . . A5*3'`, loud: 0.62, pan: 0.35 },
          ],
        };
      },
      rage: {
        dark: [
          { by: 'war', line: LEANS, loud: 0.68 },
          { by: 'frame', line: 'X . . . . . X . . . . .', loud: 0.58 },
          { by: 'finger', line: HAT, loud: 1.25, pan: 0.3 },
        ],
        amber: [
          { by: 'tabor', line: ROLLS, loud: 1.15, pan: -0.1 },
          { by: 'zills', line: OPEN, loud: 0.55, pan: 0.3 },
        ],
      },
    },
    eldritch: {
      how: 'He was told to hold the sea wall, so he’s holding it. The sea’s come round the other side to see if he’d like a hand.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const tread = 'X . . x . .';
        return {
          step: 0.28,
          bar: 6,
          beat: 3,
          open: [
            { by: 'organ', line: by(hold('D3', 4)), loud: 0.62, pan: -0.15 },
            { by: 'harmonium', line: by(hold('D3', 4)), loud: 0.4, pan: 0.2 },
            { by: 'horn', line: by(WORDS), loud: 0.95, pan: 0.05 },
            { by: 'frame', line: tread, loud: 0.45 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.5, pan: -0.35 },
          ],
          body: [
            { by: 'organ', line: by(hold('D3', 26)), loud: 0.5, pan: -0.15 },
            { by: 'harmonium', line: by(`${rest(48)} | ${hold('D3', 18)}`), loud: 0.32, pan: 0.2 },
            { by: 'clarinet', line: by(`${rest(12)} | ${SMALL} | ${rest(96)}`), loud: 0.55, pan: 0.35 },
            { by: 'women', line: by(`${rest(60)} | ${WEATHER} | ${rest(54)}`), loud: 0.58 },
            { by: 'horn', line: by(`${rest(96)} | ${MORE} | ${rest(12)}`), loud: 0.72, pan: 0.05 },
            { by: 'sunk', line: by(`${rest(96)} | D3*3, A3*3, | F3*3, A3*3, | Bb2*3, F3*3, | G2*3, D3*3, | D3*3, A3*3, | C3*3, G3*3, | Bb2*3, F3*3, | D3*6, | ${rest(12)}`), loud: 0.66, pan: -0.35 },
            { by: 'frame', line: `${rest(60)} | ${again(`${tread} |`, 14)} ${rest(12)}`, loud: 0.34 },
            { by: 'tide', line: `${again(`x ${rest(25)}`, 6)}`, loud: 0.36, pan: -0.35 },
          ],
          close: [
            { by: 'organ', line: by(hold('D3', 4)), loud: 0.62, pan: -0.15 },
            { by: 'harmonium', line: by(hold('D3', 4)), loud: 0.4, pan: 0.2 },
            { by: 'horn', line: by(`A4*4 C5*2 | G4*6 | F4*4 G4*2 | ${rest(6)}`), loud: 0.9, pan: 0.05 },
            { by: 'tide', line: `${rest(12)} x ${rest(11)}`, loud: 0.55, pan: 0.35 },
          ],
        };
      },
      rage: {
        // It's over the wall.
        dark: [
          { by: 'box', line: LEANS, loud: 0.75 },
          { by: 'timpani', line: 'C3 . . . . . C3 . . . . .', loud: 0.5 },
          { by: 'clock', line: HAT, loud: 0.95, pan: 0.3 },
        ],
        amber: [
          { by: 'drip', line: ROLLS, loud: 0.85, pan: -0.1 },
          { by: 'crash', line: OPEN, loud: 1, pan: 0.3 },
        ],
      },
    },
  },
};
