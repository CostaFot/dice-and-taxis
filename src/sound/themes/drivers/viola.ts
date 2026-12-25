import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** On she comes. */
const STRUT = "D5*3 C#5 D5' Bb4' G4' . | A4*3 G4 A4' F#4' D4' .";
/**
 * She stops dead, for about half a second, and then she's thought of something else to say. Any longer and it's only
 * a gap: hardly anybody's in the car for more than a few bars.
 */
const SAYS = {
  runs: { line: "G4*2' . . G4' A4' Bb4' C5' | D5*2 Eb5 D5 C5' A4' F#4' .", over: ['Gm', 'D7'] },
  insists: { line: "G4*2' . . D5' D5' D5' D5' | Eb5*2 D5*2 C5' A4' F#4' .", over: ['Gm', 'D7'] },
  confides: { line: "G4*2' . . G4' B4' D5' F5' | Eb5*3 D5 C5' G4' Eb4' .", over: ['G7', 'Cm'] },
} as const;
/** Each time she comes back, and how far away she's gone to do it. She's already been on once, in the opening. */
const ACTS = [
  { up: 2, says: SAYS.insists },
  { up: -3, says: SAYS.runs },
  { up: 0, says: SAYS.confides },
] as const;
const ENCORE = { up: 3, says: SAYS.insists } as const;
/** Nobody asked. */
const CONFESSION = "F5*4 Eb5*2 C5*2 | D5*4 C5*2 Bb4*2 | G4*4 Bb4*2 Eb5*2 | Eb5*2 D5*2 C5*2 A4*2 | F#4*4 A4*2 D5*2 | Bb4*3 A4 G4*2' D5*2' | Eb5*4 D5*2 C5*2 | D5' D5' C5' Bb4' A4' F#4' D4' .";
const UNDER = 'F7 Bb Eb Am7b5 D7 Gm Cm D7';
/** On both feet. Then back to the top. */
const LANDS = "G4*2' . D5*2' . G5*2!";
const TUNE = [
  ...ACTS.map(({ up, says }) => shift(`${STRUT} | ${says.line}`, up)),
  CONFESSION,
  shift(`${STRUT} | ${ENCORE.says.line}`, ENCORE.up),
  `${STRUT} | ${LANDS} | G5*2 . . D5' C5' A4' F#4'`,
].join(' | ');
const FIRST = `${STRUT} | ${SAYS.runs.line}`;
const EXIT = `${STRUT} | ${LANDS}`;

type How = Parameters<typeof comp>[2];
/** What the rest of them do while she struts, and when she stops, which is to stop as well. They're back before she is. */
const act = ({ over: [one, two] }: (typeof SAYS)[keyof typeof SAYS], struts: string, stops: string, how: How): string =>
  `${comp('Gm D7', struts, how)} | ${comp(one, stops, how)} | ${comp(two, struts, how)}`;
const lands = (struts: string, hit: string, how: How): string => `${comp('Gm D7', struts, how)} | ${comp('Gm', `${hit}*2' . ${hit}*2' . ${hit}*2'`, how)}`;
const behind = (struts: string, stops: string, hit: string, how: How = {}, tells = struts): string =>
  [
    ...ACTS.map(({ up, says }) => shift(act(says, struts, stops, how), up)),
    comp(UNDER, tells, how),
    shift(act(ENCORE.says, struts, stops, how), ENCORE.up),
    `${lands(struts, hit, how)} | ${comp('Gm', `${hit}*2' . .`, how)} ${comp('D7', `${hit}' . ${hit}' .`, how)}`,
  ].join(' | ');
const drums = (line: string, stops: string, hits = 'X . . X . . X .'): string =>
  `${again(`${line} | ${line} | ${stops} | ${line} |`, 3)} ${again(`${line} |`, 8)} ${line} | ${line} | ${stops} | ${line} | ${line} | ${line} | ${hits} | ${stops}`;
/** The door, every time, in the only place there's room for it. */
const DOOR = `${again(`${rest(16)} | . . X . . . . . | ${rest(8)} |`, 3)} ${rest(64)} | ${rest(16)} | . . X . . . . . | ${rest(8)} | ${rest(32)}`;

export const theme: Theme = {
  id: 'viola',
  motif: `${STRUT} | G4*2' . . G4' A4' Bb4' C5'`,
  idea: 'It struts, it stops dead, and before anybody can say anything it’s back, somewhere else, as if nothing had happened. It always lands on its feet.',
  cities: {
    normal: {
      how: 'A fiddle storms out, and the door slams. It’s back before the band can sit down, and now they’re all in the wrong key.',
      band: () => {
        const piano: How = { mid: 'D4', low: 'G2' };
        const strums = "b' . . x' b' . x' .";
        const shaken = 'x . . x x . x .';
        return {
          step: 0.19,
          bar: 8,
          beat: 2,
          open: [
            { by: 'fiddle', line: FIRST, loud: 1 },
            { by: 'pub', line: act(SAYS.runs, strums, "bx*2' . . b' . x' .", piano), loud: 0.62, pan: 0.2 },
            { by: 'upright', line: act(SAYS.runs, "b*3' f' b*2' f*2'", "b*2' . . b*2' f*2'", { low: 'E2' }), loud: 0.6 },
            { by: 'tambourine', line: `${shaken} | ${shaken} | X . . . x . x . | ${shaken}`, loud: 0.4, pan: -0.3 },
            { by: 'stomp', line: `${rest(16)} | . . X . . . . . | ${rest(8)}`, loud: 0.62 },
          ],
          body: [
            { by: 'fiddle', line: TUNE, loud: 0.86 },
            { by: 'pub', line: behind(strums, "bx*2' . . b' . x' .", 'bx', piano), loud: 0.48, pan: 0.2 },
            { by: 'upright', line: behind("b*3' f' b*2' f*2'", "b*2' . . b*2' f*2'", 'b', { low: 'E2' }), loud: 0.54 },
            { by: 'musette', line: behind('x*3, x x*2, x*2,', "x*2' . . x*2, x*2,", 'x', { mid: 'G4' }, 'x*6, x*2,'), loud: 0.34, pan: -0.25 },
            { by: 'tambourine', line: drums(shaken, 'X . . . x . x .'), loud: 0.32, pan: -0.3 },
            { by: 'stomp', line: DOOR, loud: 0.46 },
          ],
          close: [
            { by: 'fiddle', line: EXIT, loud: 1 },
            { by: 'pub', line: lands(strums, 'bx', piano), loud: 0.62, pan: 0.2 },
            { by: 'upright', line: lands("b*3' f' b*2' f*2'", 'b', { low: 'E2' }), loud: 0.6 },
            { by: 'stomp', line: `${rest(16)} | X . . X . . X .`, loud: 0.6 },
          ],
        };
      },
    },
    future: {
      how: 'Every time she storms out, the whole building loses power. It comes back when she does, in a different key.',
      band: () => {
        const low: How = { low: 'D2' };
        const kicks = 'X . . X . . X .';
        return {
          step: 0.18,
          bar: 8,
          beat: 2,
          open: [
            { by: 'brassy', line: FIRST, loud: 1 },
            { by: 'reese', line: act(SAYS.runs, "b*3' b' b' . b' .", "b*2' . . b' . b' .", low), loud: 0.6 },
            { by: 'stab', line: act(SAYS.runs, ". . . x' . . x' .", "x*2' . . . . x' .", { mid: 'G4' }), loud: 0.42, pan: 0.25 },
            { by: 'punch', line: `${kicks} | ${kicks} | X . . . X . X . | ${kicks}`, loud: 0.62 },
            // Whatever it is that's coming back on.
            { by: 'backwards', line: `${rest(16)} | . . D4+G4*2 . . . . | ${rest(8)}`, loud: 0.42 },
          ],
          body: [
            { by: 'brassy', line: TUNE, loud: 0.78 },
            { by: 'reese', line: behind("b*3' b' b' . b' .", "b*2' . . b' . b' .", 'b', low), loud: 0.5 },
            { by: 'stab', line: behind(". . . x' . . x' .", "x*2' . . . . x' .", 'x', { mid: 'G4' }), loud: 0.4, pan: 0.25 },
            { by: 'punch', line: drums(kicks, 'X . . . X . X .'), loud: 0.52 },
            { by: 'clap', line: drums('. . . . X . . .', '. . . . X . . .', '. . . . . . X .'), loud: 0.4, pan: -0.1 },
            { by: 'chip', line: drums('x x . x x . x x', '. . . . x . x x'), loud: 0.24, pan: 0.3 },
            { by: 'backwards', line: [...ACTS, null, ENCORE].map((it) => (it ? `${rest(16)} | ${shift('. . D4+G4*2 . . . .', it.up)} | ${rest(8)}` : rest(64))).join(' | ') + ` | ${rest(32)}`, loud: 0.36 },
          ],
          close: [
            { by: 'brassy', line: EXIT, loud: 1 },
            { by: 'reese', line: lands("b*3' b' b' . b' .", 'b', low), loud: 0.6 },
            { by: 'stab', line: lands(". . . x' . . x' .", 'x', { mid: 'G4' }), loud: 0.42, pan: 0.25 },
            { by: 'punch', line: `${kicks} | ${kicks} | ${kicks}`, loud: 0.62 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A shawm, at a wedding that isn’t hers. She leaves by the front door, and comes back in through the chapel.',
      band: () => {
        const strings: How = { mid: 'D4', low: 'G2' };
        const strums = "bx . . x x . x' .";
        const taps = 'X . . x X . x .';
        return {
          step: 0.195,
          bar: 8,
          beat: 2,
          open: [
            { by: 'shawm', line: FIRST, loud: 1 },
            { by: 'cittern', line: act(SAYS.runs, strums, "bx*2' . . x . x' .", strings), loud: 0.66, pan: 0.25 },
            { by: 'gamba', line: act(SAYS.runs, 'b*3 f b*2 f*2', "b*2' . . b*2 f*2", { low: 'G2' }), loud: 0.5, pan: -0.15 },
            { by: 'tabor', line: `${taps} | ${taps} | X . . . X . x . | ${taps}`, loud: 0.5 },
            { by: 'war', line: `${rest(16)} | . . X . . . . . | ${rest(8)}`, loud: 0.5 },
          ],
          body: [
            { by: 'shawm', line: TUNE, loud: 0.8 },
            { by: 'cittern', line: behind(strums, "bx*2' . . x . x' .", 'bx', strings), loud: 0.5, pan: 0.25 },
            { by: 'gamba', line: behind('b*3 f b*2 f*2', "b*2' . . b*2 f*2", 'b', { low: 'G2' }), loud: 0.44, pan: -0.15 },
            { by: 'tabor', line: drums(taps, 'X . . . X . x .'), loud: 0.4 },
            { by: 'zills', line: drums('. . . . x . . .', 'X . . . x . . .'), loud: 0.26, pan: 0.4 },
            { by: 'war', line: DOOR, loud: 0.38 },
          ],
          close: [
            { by: 'shawm', line: EXIT, loud: 1 },
            { by: 'cittern', line: lands(strums, 'bx', strings), loud: 0.66, pan: 0.25 },
            { by: 'gamba', line: lands('b*3 f b*2 f*2', 'b', { low: 'G2' }), loud: 0.5, pan: -0.15 },
            { by: 'war', line: `${rest(16)} | X . . X . . X .`, loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A cello storms out along the pier. It’s a short pier, so it has to come back, and it’s got more to say.',
      band: () => {
        const by = -5;
        const reeds: How = { mid: 'G4', low: 'G2' };
        const pumps = "b' . . x' b' . x' .";
        const plucks: How = { low: 'A2' };
        const beats = 'X . . x X . x .';
        return {
          step: 0.2,
          bar: 8,
          beat: 2,
          open: [
            { by: 'cello', line: shift(FIRST, by), loud: 1 },
            { by: 'harmonium', line: shift(act(SAYS.runs, pumps, "bx*2' . . b' . x' .", reeds), by), loud: 0.55, pan: 0.25 },
            { by: 'pizz', line: shift(act(SAYS.runs, "b*3' f' b*2' f*2'", "b*2' . . b*2' f*2'", plucks), by), loud: 0.58, pan: -0.2 },
            { by: 'frame', line: `${beats} | ${beats} | X . . . X . x . | ${beats}`, loud: 0.5 },
            { by: 'tide', line: `${rest(16)} | X ${rest(15)}`, loud: 0.5 },
          ],
          body: [
            { by: 'cello', line: shift(TUNE, by), loud: 0.88 },
            { by: 'harmonium', line: shift(behind(pumps, "bx*2' . . b' . x' .", 'bx', reeds), by), loud: 0.4, pan: 0.25 },
            { by: 'pizz', line: shift(behind("b*3' f' b*2' f*2'", "b*2' . . b*2' f*2'", 'b', plucks), by), loud: 0.52, pan: -0.2 },
            { by: 'frame', line: drums(beats, 'X . . . X . x .'), loud: 0.4 },
            { by: 'spoons', line: drums('. x x . . x . x', '. . . . . x . x', '. . . . . . . .'), loud: 0.24, pan: 0.35 },
            { by: 'tide', line: `${again(`${rest(16)} | X ${rest(15)} |`, 3)} ${rest(64)} | ${rest(16)} | X ${rest(15)} | ${rest(32)}`, loud: 0.42 },
          ],
          close: [
            { by: 'cello', line: shift(EXIT, by), loud: 1 },
            { by: 'harmonium', line: shift(lands(pumps, 'bx', reeds), by), loud: 0.55, pan: 0.25 },
            { by: 'pizz', line: shift(lands("b*3' f' b*2' f*2'", 'b', plucks), by), loud: 0.58, pan: -0.2 },
            { by: 'frame', line: `${beats} | ${beats} | X . . X . . X .`, loud: 0.5 },
          ],
        };
      },
    },
  },
};
