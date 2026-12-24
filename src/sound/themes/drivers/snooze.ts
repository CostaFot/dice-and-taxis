import type { Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** In, and out. The rest of it's the important part. */
const breath = 'E4*3 G3*9';
/** A phone can't get down there with only a sine wave to do it with. */
const high = shift(breath, 12);

export const theme: Theme = {
  id: 'snooze',
  motif: breath,
  idea: 'Two notes, one in and one out, and then a great deal of nothing. Nobody fills the nothing in. Once in a while the second note’s late, and you find out how much you were listening for it.',
  cities: {
    normal: {
      how: 'A piano with the felt down, in a room with nobody else in it. A cello turns over once.',
      band: () => ({
        step: 0.27,
        bar: 16,
        beat: 4,
        open: [
          { by: 'felt', line: `${breath} .*4 | ${rest(16)}`, loud: 1 },
          { by: 'upright', line: `. . . C2*10 . . . | ${rest(16)}`, loud: 0.45 },
        ],
        body: [
          // Six breaths. The fourth one stops halfway, and carries on when it's ready.
          { by: 'felt', line: `${breath} .*4 | ${rest(16)} | ${breath} .*4 | ${rest(16)} | D4*3 F3*9 .*4 | ${rest(16)} | E4*12 .*4 | . . . . . . . . G3*8 | ${rest(16)} | ${breath} .*4 | ${rest(16)}`, loud: 0.95 },
          { by: 'upright', line: `. . . C2*10 . . . | ${rest(16)} | . . . A1*10 . . . | ${rest(16)} | . . . Bb1*10 . . . | ${rest(16)} | ${rest(16)} | . . . . . . . . C2*8 | ${rest(16)} | . . . F1*10 . . . | ${rest(16)}`, loud: 0.42 },
          { by: 'cello', line: `${rest(32)} | . . . C3+E3*11, . . | ${rest(16)} | . . . D3*11, . . | ${rest(96)}`, loud: 0.3, pan: 0.2 },
        ],
        close: [
          { by: 'felt', line: 'E4*3 G3*13', loud: 0.95 },
          { by: 'upright', line: '. . . C2*13', loud: 0.45 },
        ],
      }),
    },
    future: {
      how: 'Everything’s on standby. The two notes are a light coming up and going down, and there’s a hum you only notice because it’s so quiet.',
      band: () => ({
        step: 0.27,
        bar: 16,
        beat: 4,
        open: [
          { by: 'sine', line: `E5*3 G4*9~ .*4 | ${rest(16)}`, loud: 0.85 },
          { by: 'tines', line: `${high} .*4 | ${rest(16)}`, loud: 0.45 },
          { by: 'sub', line: `. . . C2*12 . | ${rest(16)}`, loud: 0.5 },
        ],
        body: [
          { by: 'sine', line: `E5*3 G4*9~ .*4 | ${rest(16)} | E5*3 G4*9~ .*4 | ${rest(16)} | D5*3 F4*9~ .*4 | ${rest(16)} | E5*12 .*4 | . . . . . . . . G4*8 | ${rest(16)} | E5*3 G4*9~ .*4 | ${rest(16)}`, loud: 0.75 },
          { by: 'tines', line: `${high} .*4 | ${rest(16)} | ${high} .*4 | ${rest(16)} | D5*3 F4*9 .*4 | ${rest(16)} | E5*12 .*4 | . . . . . . . . G4*8 | ${rest(16)} | ${high} .*4 | ${rest(16)}`, loud: 0.38 },
          { by: 'warm', line: `${rest(32)} | . . . C3+G3+D4*12, . | ${rest(16)} | . . . Bb2+F3+C4*12, . | ${rest(64)} | . . . C3+G3+D4*12, . | ${rest(16)}`, loud: 0.3 },
          { by: 'sub', line: `. . . C2*12 . | ${rest(16)} | . . . A1*12 . | ${rest(16)} | . . . Bb1*12 . | ${rest(16)} | ${rest(16)} | . . . . . . . . C2*8 | ${rest(16)} | . . . F1*12 . | ${rest(16)}`, loud: 0.45 },
          // One pixel, blinking.
          { by: 'chimes', line: `${rest(24)} G6*2, .*6 | ${rest(56)} G6*2, .*6 | ${rest(56)} G6*2, .*6 | ${rest(16)}`, loud: 0.16, pan: 0.5 },
        ],
        close: [
          { by: 'sine', line: 'E5*3 G4*13~', loud: 0.8 },
          { by: 'tines', line: 'E5*3 G4*13', loud: 0.42 },
          { by: 'sub', line: '. . . C2*13', loud: 0.5 },
        ],
      }),
    },
    fantasy: {
      how: 'A little organ somebody has to pump, and they’ve nodded off as well. The nothing’s a big stone room with the sound still going round it.',
      band: () => ({
        step: 0.27,
        bar: 16,
        beat: 4,
        open: [
          { by: 'tenor', line: `${high} .*4 | ${rest(16)}`, loud: 0.9 },
          { by: 'harp', line: `. . . C3*13 | ${rest(16)}`, loud: 0.55, pan: 0.3 },
        ],
        body: [
          { by: 'tenor', line: `${high} .*4 | ${rest(16)} | ${rest(32)} | D5*3 F4*9 .*4 | ${rest(16)} | E5*12, .*4 | . . . . . . . . G4*8 | ${rest(16)} | ${high} .*4 | ${rest(16)}`, loud: 0.85 },
          { by: 'portative', line: `${rest(32)} | E5*3 G4*8 .*5 | ${rest(16)} | ${rest(112)}`, loud: 0.55, pan: -0.25 },
          { by: 'harp', line: `. . . C3*13 | ${rest(16)} | . . . A2*13 | ${rest(16)} | . . . Bb2*13 | ${rest(16)} | ${rest(16)} | . . . . . . . . C3*8 | ${rest(16)} | . . . F2*13 | ${rest(16)}`, loud: 0.5, pan: 0.3 },
          { by: 'humming', line: `${rest(64)} | . . . Bb2+D3*11, . . | ${rest(16)} | ${rest(48)} | . . . F2+C3*11, . . | ${rest(16)}`, loud: 0.3 },
        ],
        close: [
          { by: 'tenor', line: 'E5*3 G4*13', loud: 0.9 },
          { by: 'harp', line: '. . . C3+G3*13', loud: 0.55, pan: 0.3 },
        ],
      }),
    },
    eldritch: {
      how: 'He breathes in and the tide comes in. He breathes out and the tide goes out. The harbour office has asked if he could try sleeping on his side.',
      band: () => ({
        step: 0.27,
        bar: 16,
        beat: 4,
        open: [
          { by: 'bassoon', line: `${breath} .*4 | ${rest(16)}`, loud: 0.95 },
          { by: 'sunk', line: `. . . C3+G3*13 | ${rest(16)}`, loud: 0.6, pan: 0.3 },
          { by: 'tide', line: `x ${rest(15)}`, loud: 0.62, pan: -0.2 },
        ],
        body: [
          { by: 'bassoon', line: `${breath} .*4 | ${rest(16)} | ${rest(32)} | D4*3 F3*9 .*4 | ${rest(16)} | E4*12, .*4 | . . . . . . . . G3*8 | ${rest(16)} | ${breath} .*4 | ${rest(16)}`, loud: 0.88 },
          // It's had a go without him.
          { by: 'saw', line: `${rest(32)} | E5*3 G4*8~ .*5 | ${rest(16)} | ${rest(112)}`, loud: 0.42, pan: -0.3 },
          { by: 'sunk', line: `. . . C3+G3*13 | ${rest(16)} | . . . A2+E3*13 | ${rest(16)} | . . . Bb2+F3*13 | ${rest(16)} | ${rest(16)} | . . . . . . . . C3+G3*8 | ${rest(16)} | . . . F2+C3*13 | ${rest(16)}`, loud: 0.52, pan: 0.3 },
          { by: 'tide', line: `x ${rest(31)} | x ${rest(31)} | x ${rest(31)} | x ${rest(23)} x ${rest(23)} | x ${rest(31)}`, loud: 0.5, pan: -0.2 },
          { by: 'buoy', line: `${rest(20)} G4*12, | ${rest(144)}`, loud: 0.28, pan: 0.5 },
        ],
        close: [
          { by: 'bassoon', line: 'E4*3 G3*13', loud: 0.95 },
          { by: 'sunk', line: '. . . C3+G3*13', loud: 0.6, pan: 0.3 },
          { by: 'tide', line: `x ${rest(15)}`, loud: 0.62, pan: -0.2 },
        ],
      }),
    },
  },
};
