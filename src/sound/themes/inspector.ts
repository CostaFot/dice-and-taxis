import type { CityId } from '../../game/types.ts';
import type { Part } from './theme.ts';
import { again, rest, shift } from './write.ts';

/**
 * What it sounds like when Inspector Yesterday's after you. It isn't a theme like a driver's, because it's never by
 * itself: it's written to go under whatever they're playing, and `shade.ts` puts it in their time and their key.
 *
 * - A step is about a seventh of a second, and there are four to a beat.
 * - It's written in D minor. It gets moved to whichever minor key has most in common with the driver's tune, which for a
 *   cheerful one is the sad key next door.
 * - The tune's six beats long. If their bars need it to be eight, it waits for two.
 * - `behind` goes under their own music from the moment you set off, so every note's in the key. `closing` comes in as he
 *   gets nearer. `stopped` has the place nearly to itself, so it can be as crooked as it likes.
 */
export interface Shade {
  how: string;
  /** Lines with a `|` in them are whole goes at the tune, and wait for the bar. Anything shorter just goes round. */
  behind: readonly Part[];
  closing: readonly Part[];
  stopped: readonly Part[];
}

/** The same backwards as forwards: up two stairs, a long look, and back down them. */
export const MOTIF = 'D2*4 A2*2 Bb2*2 G2*8 Bb2*2 A2*2 D2*4';
/** With his foot in the door. */
const CROOKED = MOTIF.replace('G2', 'G#2');
/** The same again twice as fast, twice, for whoever's helping. */
const QUICKLY = again('D3*2 A3 Bb3 G#3*4 Bb3 A3 D3*2', 2);

/** Tick, tock, tock, tick. He's never made any other sound. */
const clockwork = (tick: string, tock: string, gap: number): string => [tick, tock, tock, tick].map((note) => `${note} ${rest(gap - 1)}`).join(' ').replaceAll(` ${rest(0)}`, '');

/** Once, then a step up, then that again, then back where he was. It's the clockwork, only slower. */
const thereAndBack = (line: string): string => [0, 1, 1, 0].map((up) => shift(line, up)).join(' | ');

/** Somebody typing it all up, and the bell at the end of the line. */
const TYPING = 'x x . x . x x . x . . x x . . x . x x . x . x x';

export const INSPECTOR_THEME: { motif: string; idea: string; cities: Record<CityId, Shade> } = {
  motif: MOTIF,
  idea: 'Low, slow and in no doubt at all, because he’s got the form. It’s the same backwards as forwards, and so’s his clockwork. He never hurries. There just gets to be more of him.',
  cities: {
    normal: {
      how: 'A double bass and an office clock, and then a bassoon that’s been sent to help. When he stops you it’s a tuba, the bassoon’s going twice as fast, and somebody’s typing it all up.',
      behind: [
        { by: 'upright', line: `${MOTIF} |`, loud: 0.8, pan: -0.1 },
        // For anybody listening on a phone, which hasn't got a bottom octave.
        { by: 'pizz', line: `${shift(MOTIF, 12)} |`, loud: 0.8, pan: -0.1 },
        { by: 'clock', line: clockwork('F4', 'C4', 2), loud: 0.6, pan: 0.3 },
      ],
      closing: [
        { by: 'bassoon', line: `${shift(MOTIF, 12)} |`, loud: 0.8, pan: 0.15 },
        { by: 'thump', line: 'X . . . x . . .', loud: 0.45 },
      ],
      stopped: [
        { by: 'tuba', line: thereAndBack(CROOKED), loud: 0.9, pan: -0.1 },
        { by: 'bassoon', line: thereAndBack(QUICKLY), loud: 0.85, pan: 0.2 },
        { by: 'cello', line: thereAndBack(again("D3' D3' Eb3' Eb3' Eb3' Eb3' D3' D3'", 3)), loud: 0.5, pan: -0.35 },
        { by: 'clock', line: clockwork('F4', 'C4', 1), loud: 0.55, pan: 0.3 },
        { by: 'rim', line: `${TYPING} |`, loud: 0.34, pan: 0.45 },
        { by: 'coin', line: `${rest(23)} x |`, loud: 0.4, pan: 0.45 },
        { by: 'stomp', line: 'X . . . x . . .', loud: 0.75 },
      ],
    },
    future: {
      how: 'Something with a motor in it, walking, a floor below the music. When he stops you, every machine in the building’s been told.',
      behind: [
        { by: 'fmBass', line: `${MOTIF} |`, loud: 0.45 },
        { by: 'fmBass', line: `${shift(MOTIF, 12)} |`, loud: 0.7, pan: 0.1 },
        { by: 'knock', line: clockwork('F4', 'C4', 2), loud: 0.4, pan: 0.35 },
      ],
      closing: [
        { by: 'brassy', line: `${shift(MOTIF, 12)} |`, loud: 0.6 },
        { by: 'punch', line: 'X . . . x . . .', loud: 0.28 },
        { by: 'servo', line: '. . x . . . x .', loud: 0.3, pan: -0.4 },
      ],
      stopped: [
        { by: 'reese', line: thereAndBack(CROOKED), loud: 0.6 },
        { by: 'brassy', line: thereAndBack(QUICKLY), loud: 0.9, pan: 0.15 },
        { by: 'seq', line: thereAndBack(again("D3' D3' Eb3' Eb3' Eb3' Eb3' D3' D3'", 3)), loud: 0.5, pan: -0.35 },
        { by: 'knock', line: clockwork('F4', 'C4', 1), loud: 0.34, pan: 0.35 },
        { by: 'chip', line: `${TYPING} |`, loud: 0.6, pan: 0.45 },
        { by: 'boom', line: 'X . . . . . . .', loud: 0.7 },
        { by: 'servo', line: '. . . . x . . .', loud: 0.45, pan: -0.2 },
      ],
    },
    fantasy: {
      how: 'A viol that’s being plucked very low down, and a stick on a block, and then a row of men who’ve been told what to hum. When he stops you there’s a sackbut, a war drum, a crumhorn in a hurry and a dragon breathing in time.',
      behind: [
        { by: 'viol', line: `${MOTIF} |`, loud: 0.7, pan: -0.1 },
        { by: 'viol', line: `${shift(MOTIF, 12)} |`, loud: 0.9, pan: 0.1 },
        { by: 'wood', line: clockwork('F4', 'C4', 2), loud: 0.4, pan: 0.3 },
      ],
      closing: [
        { by: 'men', line: `${shift(MOTIF, 12)} |`, loud: 0.6, pan: 0.1 },
        { by: 'frame', line: 'X . . . x . . .', loud: 0.35 },
      ],
      stopped: [
        { by: 'trombone', line: thereAndBack(CROOKED), loud: 0.9, pan: -0.1 },
        { by: 'crumhorn', line: thereAndBack(QUICKLY), loud: 0.6, pan: 0.2 },
        { by: 'men', line: thereAndBack('D3+A3*24'), loud: 0.6 },
        { by: 'viols', line: thereAndBack(again("D3' D3' Eb3' Eb3' Eb3' Eb3' D3' D3'", 3)), loud: 0.5, pan: -0.35 },
        { by: 'wood', line: clockwork('F4', 'C4', 1), loud: 0.36, pan: 0.3 },
        { by: 'finger', line: `${TYPING} |`, loud: 0.4, pan: 0.45 },
        { by: 'war', line: 'X . . . . . . .', loud: 0.8 },
        { by: 'swish', line: '. . . . . . x . . . . . . . . .', loud: 0.4, pan: -0.45 },
      ],
    },
    eldritch: {
      how: 'A piano that’s been under the sea, and a drip that’s been told to keep time. A harmonium joins in when he gets closer. When he stops you there’s a tuba, a ship’s bell and somebody writing it all down, and the tide comes in exactly when he says.',
      behind: [
        { by: 'sunk', line: `${MOTIF} |`, loud: 0.8, pan: -0.1 },
        { by: 'sunk', line: `${shift(MOTIF, 12)} |`, loud: 0.8, pan: 0.1 },
        { by: 'drip', line: clockwork('F4', 'C4', 2), loud: 0.5, pan: 0.3 },
      ],
      closing: [
        { by: 'harmonium', line: `${shift(MOTIF, 12)} |`, loud: 0.6, pan: 0.15 },
        { by: 'thump', line: 'X . . . x . . .', loud: 0.42 },
      ],
      stopped: [
        { by: 'tuba', line: thereAndBack(CROOKED), loud: 0.9, pan: -0.1 },
        { by: 'harmonium', line: thereAndBack(QUICKLY), loud: 0.7, pan: 0.2 },
        { by: 'sunk', line: thereAndBack(again("D3' D3' Eb3' Eb3' Eb3' Eb3' D3' D3'", 3)), loud: 0.5, pan: -0.35 },
        { by: 'buoy', line: thereAndBack('D4*24'), loud: 0.6, pan: 0.1 },
        { by: 'drip', line: clockwork('F4', 'C4', 1), loud: 0.4, pan: 0.3 },
        { by: 'pen', line: `${TYPING} |`, loud: 0.5, pan: 0.45 },
        { by: 'timpani', line: 'X . . . . . . .', loud: 0.6 },
        // In, over the stones, and out again by the time he's turned the page.
        { by: 'tide', line: `x ${rest(23)} |`, loud: 0.4, pan: -0.45 },
      ],
    },
  },
};
