import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** What he'd hum. It takes its time, and it's been taking it since before you got in. */
const TUNE = 'A4*3 G4 A4*4 C5*7 . | Bb4*3 A4 Bb4*4 D5*7 . | C5*3 Bb4 A4*4 G4*4 E4*4 | G4*13 . . .';
const ANSWER = 'A4*3 G4 A4*4 C5*7 . | D5*3 C5 Bb4*4 D5*7 . | C5*4 A4*4 G4*4 A4*4 | F4*13 . . .';
/** Somebody's thinking of something nice. */
const NICE = 'D5*3 C5 D5*4 F5*7 . | E5*3 D5 C5*4 A4*7 . | Bb4*3 A4 Bb4*4 D5*4 C5*4 | C5*8 G4*6 . .';
/** Somebody to hum it with. */
const WITH_TUNE = 'C4*3, Bb3, C4*4, E4*7, . | D4*3, C4, D4*4, F4*7, . | E4*3, D4, C4*4, Bb3*4, G3*4, | Bb3*13, . . .';
const WITH_ANSWER = 'C4*3, Bb3, C4*4, E4*7, . | F4*3, E4, D4*4, F4*7, . | E4*4, C4*4, Bb3*4, C4*4, | Bb3*13, . . .';

/** In, and out. There are two chords, and it goes between them whatever anybody else is doing. */
const breathe = (rhythm: string, mid: string, times: number): string => comp(again('Fmaj7 Gm7', times), `${rhythm} |`, { mid, size: 4 });

/** They all turn up in a state. Then they're half as quick, and half as quick as that, and then they're sitting down. */
const calming = (inAState: string, better: string, nearly: string): string => `${again(`${inAState} |`, 4)} ${again(`${better} |`, 4)} ${again(`${nearly} |`, 4)} ${rest(64)}`;

export const theme: Theme = {
  id: 'teddy',
  motif: 'A4*3 G4 A4*4 C5*7 . | Bb4*3 A4 Bb4*4 D5*7 .',
  idea: 'A tune to rock somebody to sleep to, on two warm chords, and everybody round it in a hurry. Nothing can make it go any faster. After a while the rest of them slow down to match, and then they join in.',
  cities: {
    normal: {
      how: 'A flugelhorn, in no hurry at all. The piano’s run all the way here, and by the end it’s got a blanket.',
      band: () => {
        const squeeze = 'x*7, . x*7, .';
        const run = (chords: string, how: string) => comp(chords, `${how} |`, { mid: 'C5', size: 4 });
        const running = "1' 2' 3' 4' 5' 4' 3' 2' 3' 4' 5' 6' 5' 4' 3' 2'";
        const brush = 'x . x x X . x x x . x x X . x x';
        const strolls = 'F2*8 C3*6 . . | C2*8 G2*6 . .';
        return {
          step: 0.15,
          bar: 16,
          beat: 4,
          open: [
            { by: 'flugel', line: TUNE, loud: 1.05, pan: -0.05 },
            { by: 'musette', line: breathe(squeeze, 'A3', 2), loud: 0.62, pan: -0.25 },
            { by: 'piano', line: run('Fmaj7 Gm7 Fmaj7 Gm7', running), loud: 0.36, pan: 0.35 },
            { by: 'upright', line: strolls, loud: 0.72 },
            { by: 'brush', line: brush, loud: 0.34, pan: 0.15 },
          ],
          body: [
            { by: 'flugel', line: `${ANSWER} | ${NICE} | ${TUNE} | ${ANSWER}`, loud: 1, pan: -0.05 },
            { by: 'musette', line: `${breathe(squeeze, 'A3', 2)} ${comp('Bbmaj7 Am7 Gm7 C9sus4', `${squeeze} |`, { mid: 'A3', size: 4 })} ${breathe(squeeze, 'A3', 4)}`, loud: 0.6, pan: -0.25 },
            {
              by: 'piano',
              line: `${run('Fmaj7 Gm7 Fmaj7 Gm7', running)} ${run('Bbmaj7 Am7 Gm7 C9sus4', "1' . 3' . 5' . 3' . 4' . 5' . 3' . 2' .")} ${run('Fmaj7 Gm7 Fmaj7 Gm7', '1*4, 3*4, 5*4, 3*4,')} ${shift(ANSWER, 12)}`,
              loud: 0.34,
              pan: 0.35,
            },
            { by: 'upright', line: `${again(`${strolls} |`, 2)} Bb2*8 F2*6 . . | A2*8 E2*6 . . | G2*8 D2*6 . . | C2*8 G2*6 . . | ${again(`${strolls} |`, 4)}`, loud: 0.6 },
            { by: 'brush', line: `${again(`${brush} |`, 4)} ${again('x . x . X . x . x . x . X . x . |', 4)} ${again('x . . . X . . . x . . . X . . . |', 4)} ${again('x . . . . . . . X . . . . . . . |', 4)}`, loud: 0.28, pan: 0.15 },
            { by: 'clarinet', line: `${rest(128)} | ${WITH_TUNE} | ${WITH_ANSWER}`, loud: 0.42, pan: -0.4 },
          ],
          close: [
            { by: 'flugel', line: 'C5*3 Bb4 A4*4 G4*4 E4*4 | F4*16', loud: 1, pan: -0.05 },
            { by: 'musette', line: 'G3+Bb3+D4+F4*16, | F3+A3+C4+E4*16,', loud: 0.7, pan: -0.25 },
            { by: 'upright', line: 'C2*8 G2*7 . | F2*16', loud: 0.7 },
            { by: 'piano', line: `${rest(16)} | C5+E5+A5*16,`, loud: 0.42, pan: 0.35 },
          ],
        };
      },
    },
    future: {
      how: 'The heating’s singing you a lullaby. Every light on the dashboard’s in a panic, and they get tucked in one at a time.',
      band: () => {
        const arp = (chords: string, how: string) => comp(chords, `${how} |`, { mid: 'C5', size: 4 });
        const alarm = "1' 4' 2' 4' 3' 4' 2' 4' 1' 4' 3' 4' 2' 4' 5' 4'";
        const chip = 'x x X x x x X x x x X x x x X x';
        const hold = 'x*15 .';
        const beats = 'x . . . . . x . . . . . . . . .';
        return {
          step: 0.156,
          bar: 16,
          beat: 4,
          open: [
            { by: 'oohs', line: TUNE, loud: 1.3 },
            { by: 'warm', line: breathe(hold, 'A3', 2), loud: 0.72 },
            { by: 'blip', line: arp('Fmaj7 Gm7 Fmaj7 Gm7', alarm), loud: 0.42, pan: 0.4 },
            { by: 'chip', line: chip, loud: 0.3, pan: -0.35 },
            { by: 'sub', line: 'F1*6 F1*8 . . | C2*6 C2*8 . .', loud: 0.55 },
            { by: 'boom', line: beats, loud: 0.42 },
          ],
          body: [
            // It's got somebody to sing with by the end. Nobody's sure which part of the car that is.
            { by: 'oohs', line: `${NICE} | ${ANSWER} | ${TUNE} | ${ANSWER}`, loud: 1.16 },
            { by: 'rhodes', line: `${rest(128)} | ${WITH_TUNE} | ${WITH_ANSWER}`, loud: 0.62, pan: -0.2 },
            { by: 'warm', line: `${comp('Dm7 C6 Gm7/Bb C9sus4', `${hold} |`, { mid: 'A3', size: 4 })} ${breathe(hold, 'A3', 6)}`, loud: 0.58 },
            { by: 'blip', line: `${arp('Dm7 C6 Gm7/Bb C9sus4', alarm)} ${arp('Fmaj7 Gm7 Fmaj7 Gm7', "1' . 4' . 2' . 4' . 3' . 4' . 5' . 4' .")} ${arp('Fmaj7 Gm7 Fmaj7 Gm7', "1' . . . 4' . . . 3' . . . 5' . . .")} ${rest(64)}`, loud: 0.38, pan: 0.4 },
            { by: 'chip', line: calming(chip, 'x . X . x . X . x . X . x . X .', '. . . . X . . . . . . . X . . .'), loud: 0.28, pan: -0.35 },
            { by: 'crystal', line: `${rest(192)} | ${arp('Fmaj7 Gm7 Fmaj7 Gm7', '. . . . 3*4, 4*4, 5*4,')}`, loud: 0.24, pan: 0.4 },
            { by: 'sub', line: `D2*6 D2*8 . . | C2*6 C2*8 . . | Bb1*6 Bb1*8 . . | C2*6 C2*8 . . | ${again('F1*6 F1*8 . . | C2*6 C2*8 . . |', 6)}`, loud: 0.46 },
            { by: 'boom', line: `${again(`${beats} |`, 12)} ${again(`x ${rest(15)} |`, 4)}`, loud: 0.36 },
          ],
          close: [
            { by: 'oohs', line: 'C5*3 Bb4 A4*4 G4*4 E4*4 | F4*16', loud: 1 },
            { by: 'warm', line: 'G3+Bb3+D4+F4*16 | F3+A3+C4+E4*16', loud: 0.85 },
            { by: 'sub', line: 'C2*14 . . | F1*16', loud: 0.6 },
            { by: 'crystal', line: `${rest(16)} | A5*4, C6*4, E6*8,`, loud: 0.3, pan: 0.4 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Four very large men hum on a mountain, and a horn joins in. A recorder runs up in a panic, and can’t remember why.',
      band: () => {
        const by = (line: string) => shift(line, 2);
        const hum = 'x*15, .';
        const panic = "E5' G5' A5' G5' E5' G5' C6' A5' G5' A5' E5' G5' C5' E5' G5' A5' | F5' A5' Bb5' A5' F5' D5' F5' A5' D6' Bb5' A5' F5' G5' F5' D5' F5'";
        const stride = 'F2*7, . C3*7, . | C3*7, . G2*7, .';
        const skip = 'x . x x x . x . x . x x x . x .';
        const strum = (chords: string) => comp(chords, 'b*2, 1, 2, 3*4, b*2, 1, 2, 3*4, |', { mid: 'C5', low: 'F3' });
        return {
          step: 0.16,
          bar: 16,
          beat: 4,
          open: [
            { by: 'horn', line: by(TUNE), loud: 1.05, pan: -0.05 },
            { by: 'humming', line: by(breathe(hum, 'A3', 2)), loud: 0.78 },
            { by: 'recorder', line: by(panic), loud: 0.32, pan: 0.4 },
            { by: 'gamba', line: by(stride), loud: 0.6, pan: 0.15 },
            { by: 'finger', line: skip, loud: 0.4, pan: -0.3 },
          ],
          body: [
            { by: 'horn', line: by(`${ANSWER} | ${TUNE} | ${NICE} | ${ANSWER}`), loud: 1, pan: -0.05 },
            { by: 'humming', line: by(`${breathe(hum, 'A3', 4)} ${comp('Bbmaj7 F Gm7 C9sus4', `${hum} |`, { mid: 'A3', size: 4 })} ${breathe(hum, 'A3', 2)}`), loud: 0.76 },
            {
              // It stops for breath, and has a look at the view. Then it's got the tune as well.
              by: 'recorder',
              line: by(`${panic} | ${panic} | E5' . G5' . A5' . G5' . C6' . A5' . G5' . E5' . | F5' . A5' . Bb5' . A5' . D6' . Bb5' . A5' . F5' . | E5' . . . G5' . . . C6*4, A5*4, | G5*4, F5*4, D5*7, . | ${rest(64)} | ${shift(ANSWER, 12)}`),
              loud: 0.32,
              pan: 0.4,
            },
            { by: 'gamba', line: by(`${again(`${stride} |`, 4)} Bb2*7, . F2*7, . | A2*7, . F2*7, . | G2*7, . D3*7, . | C3*7, . G2*7, . | ${again(`${stride} |`, 2)}`), loud: 0.5, pan: 0.15 },
            { by: 'harp', line: by(`${rest(128)} | ${strum('Bb F Gm7 C9sus4')} ${strum('Fmaj7 Gm7 Fmaj7 Gm7')}`), loud: 0.42, pan: -0.4 },
            { by: 'viols', line: by(`${rest(192)} | ${WITH_ANSWER}`), loud: 0.42, pan: 0.25 },
            { by: 'finger', line: `${again(`${skip} |`, 4)} ${again('x . . . x . x . x . . . x . x . |', 4)} ${again('x . . . . . . . x . . . . . . . |', 8)}`, loud: 0.34, pan: -0.3 },
          ],
          close: [
            { by: 'horn', line: by('C5*3 Bb4 A4*4 G4*4 E4*4 | F4*16'), loud: 1, pan: -0.05 },
            { by: 'humming', line: by('G3+Bb3+D4+F4*16, | F3+A3+C4+E4*16,'), loud: 0.9 },
            { by: 'gamba', line: by('C3*15, . | F2*16,'), loud: 0.55, pan: 0.15 },
            { by: 'harp', line: by('C3*4, Bb3*4, D4*4, F4*4, | F2+C3+A3+C4+E4+A4*16,'), loud: 0.45, pan: -0.4 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A cello, as calm as the tide. The xylophone’s seen something in the water, and by the end it’s singing along.',
      band: () => {
        const lower = (line: string) => shift(line, -3);
        const bellows = 'x*10, x*5, .';
        const shivers = "C5' C5' E5' C5' A5' C5' E5' C5' C5' E5' A5' E5' C5' E5' A5' G5' | D5' D5' F5' D5' Bb5' D5' F5' D5' D5' F5' Bb5' F5' D5' F5' Bb5' A5'";
        const clock = 'x . X . x . X . x . X . x . X .';
        const plod = 'F2*4 . . . . C3*4 . . . . | C2*4 . . . . G2*4 . . . .';
        return {
          step: 0.164,
          bar: 16,
          beat: 4,
          open: [
            { by: 'cello', line: lower(TUNE), loud: 1.1, pan: -0.05 },
            { by: 'harmonium', line: lower(breathe(bellows, 'A3', 2)), loud: 0.62, pan: -0.2 },
            { by: 'xylo', line: lower(shivers), loud: 0.34, pan: 0.4 },
            { by: 'upright', line: lower(plod), loud: 0.66 },
            { by: 'clock', line: clock, loud: 0.42, pan: 0.3 },
            { by: 'tide', line: `x ${rest(31)}`, loud: 0.42, pan: -0.3 },
          ],
          body: [
            { by: 'cello', line: lower(`${ANSWER} | ${TUNE} | ${shift(NICE, -12)} | ${ANSWER}`), loud: 1.05, pan: -0.05 },
            { by: 'harmonium', line: lower(`${breathe(bellows, 'A3', 4)} ${comp('Bbmaj7 Am7 Gm7 C9sus4', `${bellows} |`, { mid: 'C4', size: 4 })} ${breathe(bellows, 'A3', 2)}`), loud: 0.52, pan: -0.2 },
            { by: 'xylo', line: lower(`${shivers} | ${shivers} | C5' . E5' . A5' . E5' . C5' . E5' . A5' . G5' . | D5' . F5' . Bb5' . F5' . D5' . F5' . Bb5' . A5' . | C5' . . . E5' . . . A5' . . . E5' . . . | D5' . . . F5' . . . Bb5' . . . . . . . | ${rest(64)} | ${shift(WITH_ANSWER, 12)}`), loud: 0.34, pan: 0.4 },
            { by: 'upright', line: lower(`${again(`${plod} |`, 4)} Bb2*4 . . . . F2*4 . . . . | A2*4 . . . . E2*4 . . . . | G2*4 . . . . D3*4 . . . . | C2*4 . . . . G2*4 . . . . | ${again(`${plod} |`, 2)}`), loud: 0.56 },
            // It only wanted to know what the tune was.
            { by: 'humming', line: lower(`${rest(64)} | ${rest(48)} | ${rest(8)} C4*4, E4*4, | F4*15, . | E4*15, . | D4*15, . | Bb3*8, C4*7, . | ${shift(WITH_ANSWER, -12)}`), loud: 0.7, pan: 0.15 },
            { by: 'clock', line: `${again(`${clock} |`, 4)} ${again('x . . . X . . . x . . . X . . . |', 4)} ${again('x . . . . . . . X . . . . . . . |', 8)}`, loud: 0.34, pan: 0.3 },
            { by: 'tide', line: `x ${rest(31)}`, loud: 0.34, pan: -0.3 },
          ],
          close: [
            { by: 'cello', line: lower('C5*3 Bb4 A4*4 G4*4 E4*4 | F4*16'), loud: 1.05, pan: -0.05 },
            { by: 'harmonium', line: lower('G3+Bb3+D4+F4*16, | F3+A3+C4+E4*16,'), loud: 0.8, pan: -0.2 },
            { by: 'humming', line: lower('Bb3*16, | A3*16,'), loud: 0.6, pan: 0.15 },
            { by: 'tide', line: `x ${rest(31)}`, loud: 0.5, pan: -0.3 },
          ],
        };
      },
    },
  },
};
