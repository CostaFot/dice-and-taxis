import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** It asks for something, and it stops one note before it gets there. It does that twice, so she means it. */
const ASKS = 'E4*3 G4*2 F#4*5 | B3*3 D4*2 C#4*5';
const AGAIN = 'A4*3 C5*2 B4*5 | F#4*3 A4*2 G#4*5';
const FURTHER = 'D5*3 C#5*2 A4*5 | B4*3 G4*2 F#4*5';
/** Somebody on another floor's asking the same thing. */
const UNDER = `${rest(20)} | ${rest(20)} | ${rest(20)}`;
const CHORDS = 'Em9 Bm9 Am9 F#m9 Dmaj7 Em9 Cmaj7#11 Bm9 Em9 Bm9 Am9 Bm7';
/** The same with the middle left out of all of them, so you can't tell if they're happy. */
const HOLLOW = 'E5 B5 A5 F#5 D5 E5 E5 B5 E5 B5 A5 B5';
/** Nothing's any trouble, and none of it lines up. */
const PULSE = '. . x . . . . x . . |';

export const theme: Theme = {
  id: 'una',
  motif: ASKS,
  idea: 'A question, in five, that always stops one note before the end of it. It isn’t sad about that. It’s been looking at the gap for a long time, and as you get out it plays the note.',
  cities: {
    normal: {
      how: 'An electric piano in a hotel bar, after everybody’s gone up. There’s a double bass, and somebody moving a brush about. Nobody’s listening, so nobody’s in a hurry.',
      band: () => ({
        step: 0.285,
        bar: 10,
        beat: 2,
        open: [
          { by: 'rhodes', line: `${ASKS} | ${rest(10)}`, loud: 1 },
          { by: 'warm', line: comp('E5 B5 C5', 'x*10 |', { mid: 'G3', size: 2 }), loud: 0.42 },
          { by: 'upright', line: `${rest(20)} | ${comp('Cmaj7#11', 'b*5 f*5 |', { low: 'E1' })}`, loud: 0.6 },
          { by: 'brush', line: `${rest(20)} | ${PULSE}`, loud: 0.36, pan: 0.25 },
        ],
        body: [
          { by: 'rhodes', line: `${ASKS} | ${AGAIN} | ${FURTHER} | ${comp('Cmaj7#11 Bm9', '. . x*3, x*5, |', { mid: 'E4', size: 3 })} ${ASKS} | ${rest(20)}`, loud: 0.82 },
          { by: 'bassClarinet', line: `${rest(60)} | ${shift('E4*3 G4*2 F#4*5 | D4*3 F#4*2 E4*5', -12)} | ${rest(20)} | ${shift('A4*3 C5*2 B4*5 | F#4*3 A4*2 F#4*5', -12)}`, loud: 0.66, pan: -0.2 },
          { by: 'warm', line: comp(HOLLOW, 'x*10 |', { mid: 'G3', size: 2 }), loud: 0.34 },
          { by: 'upright', line: comp(CHORDS, 'b*5 f*3 b*2 |', { low: 'E1' }), loud: 0.52 },
          { by: 'brush', line: again(PULSE, 12), loud: 0.3, pan: 0.25 },
        ],
        close: [
          { by: 'rhodes', line: 'E4*3 G4*2 F#4*5 | E4*10', loud: 1 },
          { by: 'warm', line: comp('A5 Em', 'x*10 |', { mid: 'G3', size: 3 }), loud: 0.45 },
          { by: 'upright', line: comp('Am9 Em9', 'b*10 |', { low: 'E1' }), loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'It’s one clear tone, in a very large building with the lights off. Something a long way down is keeping count. She thinks that it might be her.',
      band: () => ({
        step: 0.292,
        bar: 10,
        beat: 2,
        open: [
          { by: 'sine', line: `${ASKS} | ${rest(10)}`, loud: 1 },
          { by: 'haze', line: comp('E5 B5 C5', 'x*10 |', { mid: 'B3', size: 2 }), loud: 0.45 },
          { by: 'sub', line: comp('Em9 Bm9 Cmaj7#11', 'b*10 |', { low: 'E1' }), loud: 0.55 },
          { by: 'hush', line: `${rest(20)} | ${PULSE}`, loud: 0.42, pan: 0.3 },
        ],
        body: [
          { by: 'sine', line: `${ASKS} | ${AGAIN} | ${FURTHER} | ${rest(20)} | ${ASKS} | ${rest(20)}`, loud: 0.8 },
          { by: 'tines', line: `${UNDER} | E4*3 G4*2 F#4*5 | D4*3 F#4*2 E4*5 | ${rest(20)} | A4*3 C5*2 B4*5 | F#4*3 A4*2 F#4*5`, loud: 0.5, pan: -0.25 },
          { by: 'haze', line: comp(HOLLOW, 'x*10 |', { mid: 'B3', size: 2 }), loud: 0.36 },
          { by: 'sub', line: comp(CHORDS, 'b*5 b*5 |', { low: 'E1' }), loud: 0.5 },
          { by: 'hush', line: again(PULSE, 12), loud: 0.34, pan: 0.3 },
          // Counting.
          { by: 'knock', line: again("E3' . . . . E3' . . . . |", 12), loud: 0.26, pan: 0.45 },
        ],
        close: [
          { by: 'sine', line: 'E4*3 G4*2 F#4*5 | E4*10', loud: 1 },
          { by: 'haze', line: comp('A5 Em', 'x*10 |', { mid: 'B3', size: 3 }), loud: 0.5 },
          { by: 'sub', line: comp('Am9 Em9', 'b*10 |', { low: 'E1' }), loud: 0.6 },
        ],
      }),
    },
    fantasy: {
      how: 'One viol in a stone room, and somebody humming who might be the room. They’ve asked if it’s a curse. She’s told them that it’s only Tuesday.',
      band: () => ({
        step: 0.29,
        bar: 10,
        beat: 2,
        open: [
          { by: 'gamba', line: `${ASKS} | ${rest(10)}`, loud: 1 },
          { by: 'humming', line: comp('E5 B5 C5', 'x*10 |', { mid: 'B3', size: 2 }), loud: 0.46 },
          { by: 'viol', line: `${rest(20)} | ${comp('Cmaj7#11', 'b*5 f*5 |', { low: 'E2' })}`, loud: 0.6, pan: -0.2 },
          { by: 'finger', line: `${rest(20)} | ${PULSE}`, loud: 0.36, pan: 0.3 },
        ],
        body: [
          { by: 'gamba', line: `${ASKS} | ${AGAIN} | ${FURTHER} | ${rest(20)} | ${ASKS} | ${rest(20)}`, loud: 0.8 },
          { by: 'tenor', line: `${UNDER} | E4*3 G4*2 F#4*5 | D4*3 F#4*2 E4*5 | ${rest(20)} | A4*3 C5*2 B4*5 | F#4*3 A4*2 F#4*5`, loud: 0.56, pan: 0.2 },
          { by: 'humming', line: comp(HOLLOW, 'x*10 |', { mid: 'B3', size: 2 }), loud: 0.4 },
          { by: 'viol', line: comp(CHORDS, 'b*5 f*3 b*2 |', { low: 'E2' }), loud: 0.5, pan: -0.2 },
          { by: 'finger', line: again(PULSE, 12), loud: 0.3, pan: 0.3 },
        ],
        close: [
          { by: 'gamba', line: 'E4*3 G4*2 F#4*5 | E4*10', loud: 1 },
          { by: 'humming', line: comp('A5 Em', 'x*10 |', { mid: 'B3', size: 3 }), loud: 0.5 },
          { by: 'viol', line: comp('Am9 Em9', 'b*10 |', { low: 'E2' }), loud: 0.6, pan: -0.2 },
        ],
      }),
    },
    eldritch: {
      how: 'The piano’s under the water and she isn’t. She plays it a question, and what comes back is the same question, off the bottom. She says that it’s nice to be asked.',
      band: () => ({
        step: 0.3,
        bar: 10,
        beat: 2,
        open: [
          { by: 'sunk', line: `${ASKS} | ${rest(10)}`, loud: 1 },
          { by: 'glassy', line: comp('E5 B5 C5', 'x*10 |', { mid: 'B3', size: 2 }), loud: 0.42 },
          { by: 'cello', line: comp('Em9 Bm9 Cmaj7#11', 'b*10 |', { low: 'E2' }), loud: 0.5, pan: -0.15 },
          { by: 'tide', line: `${rest(20)} | X ${rest(9)}`, loud: 0.42 },
        ],
        body: [
          { by: 'sunk', line: `${ASKS} | ${AGAIN} | ${FURTHER} | ${rest(20)} | ${ASKS} | ${rest(20)}`, loud: 0.86 },
          { by: 'saw', line: `${UNDER} | E4*3 G4*2~ F#4*5~ | D4*3 F#4*2~ E4*5~ | ${rest(20)} | A4*3 C5*2~ B4*5~ | F#4*3 A4*2~ F#4*5~`, loud: 0.5, pan: 0.25 },
          { by: 'glassy', line: comp(HOLLOW, 'x*10 |', { mid: 'B3', size: 2 }), loud: 0.34 },
          { by: 'cello', line: comp(CHORDS, 'b*10 |', { low: 'E2' }), loud: 0.46, pan: -0.15 },
          { by: 'drip', line: again(". . . . . . . x . . | .*10 | . . x . . . . . . . |", 4), loud: 0.3, pan: 0.4 },
          { by: 'tide', line: again(`X ${rest(29)} |`, 4).replace(/\.\*29/g, `${rest(9)} | ${rest(20)}`), loud: 0.34 },
        ],
        close: [
          { by: 'sunk', line: 'E4*3 G4*2 F#4*5 | E4*10', loud: 1 },
          { by: 'glassy', line: comp('A5 Em', 'x*10 |', { mid: 'B3', size: 3 }), loud: 0.46 },
          { by: 'cello', line: comp('Am9 Em9', 'b*10 |', { low: 'E2' }), loud: 0.55, pan: -0.15 },
        ],
      }),
    },
  },
};
