import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

/** Here she comes, over the top of something. */
const LEAP = 'D4*2! A4*6 G4*2 A4*2 F4*4 | D5*8! C5*2 A4*2 G4*4';
/** And lands it. */
const LANDING = 'F4*2 C5*6 Bb4*2 C5*2 A4*4 | E5*8 D5*4 . . C#5*2';
const HIGHER = 'D5*2! A5*6 G5*2 A5*2 F5*4 | D6*8 C6*2 A5*2 G5*4';
const HELD = 'Bb4*2 D5*2 F5*4 E5*8';
const END = 'D4*2! A4*6 G4*2 A4*2 F4*4 | D5*16! | D5*16';

/** The bit in the middle, where she explains that it's perfectly safe. */
const MIDDLE = 'G4*4 Bb4*4 D5*8 | C5*2 Bb4*2 A4*12 | F4*4 A4*4 D5*8 | C#5*16';
const BRIDGE = 'Gm Gm Bb A';
const AGAIN = 'Dm Dm Bb A';
const VERSE = 'Dm Dm Bb C';
const BACK = 'Dm Dm';
const DRIVE = 'b*2 b*2 o*2 b*2 b*2 b*2 o*2 b*2 |';
const bass = (chords: string, low: string, rhythm = DRIVE): string => comp(chords, rhythm, { low });
/** One bar on A, a beat of nothing, and it carries on as if nothing had happened. */
const carriesOn = (low: string): string => `${comp('Bb', DRIVE, { low })} ${comp('A', 'b*2 b*2 o*2 b*2 . . . . . . . . |', { low })}`;
const silent = (bars: number): string => rest(bars * 16);

export const theme: Theme = {
  id: 'val',
  motif: `${LEAP} | ${LANDING}`,
  idea: 'The opening of a programme where somebody jumps something every week. A bass that doesn’t stop, a tune that’s very pleased with itself, a fill, a crash, one beat of nothing, and the bass carries on.',
  cities: {
    normal: {
      how: 'A pub band doing a car chase. The trumpet thinks it’s on television, and the bass player won’t stop for anything.',
      band: () => ({
        step: 0.115,
        bar: 16,
        beat: 4,
        open: [
          { by: 'trumpet', line: `${LEAP} | ${LANDING}`, loud: 1 },
          { by: 'fingers', line: bass(VERSE, 'D2'), loud: 0.8 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 2), loud: 0.7 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.5, pan: 0.1 },
        ],
        body: andThen(
          [
          { by: 'trumpet', line: `${LEAP} | ${LANDING} | ${silent(4)}`, loud: 0.85 },
          { by: 'sax', line: `${silent(4)} | ${LEAP} | ${HELD} | ${silent(1)}`, loud: 0.75, pan: -0.2 },
          { by: 'fingers', line: `${bass(VERSE, 'D2')} ${bass(BACK, 'D2')} ${carriesOn('D2')}`, loud: 0.65 },
          { by: 'wurli', line: comp('Dm Dm Bb C Dm Dm Bb A', '. . x*2 . . x*2 . . x*2 . . . . |', { mid: 'D4' }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: `${again('X . . . . . . . x . x . . . . . |', 6)} X . . . X . . . X . . . . . . . | ${silent(1)}`, loud: 0.6 },
          { by: 'snare', line: `${again('. . . . X . . . . . . . X . . . |', 6)} x x x x x x x x X X X X . . . . | .*4 . . . . . . . . X . . .`, loud: 0.45, pan: 0.1 },
          { by: 'crash', line: `${silent(7)} | .*8 X .*7`, loud: 0.6 },
          ],
          [
          { by: 'sax', line: `${MIDDLE} | ${silent(8)}`, loud: 0.75, pan: -0.2 },
          { by: 'trumpet', line: `${silent(4)} | ${LEAP} | ${LANDING} | ${HIGHER.replace(/D6/g, 'D5')} | ${HELD} | ${silent(1)}`, loud: 0.85 },
          { by: 'fingers', line: `${bass(BRIDGE, 'D2')} ${bass(AGAIN, 'D2')} ${bass(AGAIN, 'D2')}`, loud: 0.65 },
          { by: 'wurli', line: comp(`${BRIDGE} ${AGAIN} ${AGAIN}`, '. . x*2 . . x*2 . . x*2 . . . . |', { mid: 'D4' }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 12), loud: 0.55 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.4, pan: 0.1 },
          ],
        ),
        close: [
          { by: 'trumpet', line: END, loud: 1 },
          { by: 'sax', line: shift(END, -12), loud: 0.7, pan: -0.2 },
          { by: 'fingers', line: 'D2*2 D2*2 D3*2 D2*2 D2*2 D2*2 D3*2 D2*2 | D2*16! | D2*16', loud: 0.75 },
          { by: 'crash', line: `${silent(1)} | X .*15 | X*16`, loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'Every part’s a machine, and they’ve all watched the same programme. The big lead doesn’t know it’s showing off.',
      band: () => ({
        step: 0.112,
        bar: 16,
        beat: 4,
        open: [
          { by: 'lead', line: `${LEAP} | ${LANDING}`, loud: 1 },
          { by: 'seq', line: bass(VERSE, 'D2', 'b o b o b o b o b o b o b o b o |'), loud: 0.62, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 2), loud: 0.8 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.4, pan: 0.15 },
        ],
        body: andThen(
          [
          { by: 'lead', line: `${LEAP} | ${LANDING} | ${HIGHER} | ${HELD} | ${silent(1)}`, loud: 0.8 },
          { by: 'seq', line: `${bass(VERSE, 'D2', 'b o b o b o b o b o b o b o b o |')} ${bass(BACK, 'D2', 'b o b o b o b o b o b o b o b o |')} ${carriesOn('D2')}`, loud: 0.45, pan: -0.15 },
          { by: 'reese', line: comp('Dm Dm Bb C Dm Dm Bb A', 'b*12 . . . . |', { low: 'D2' }), loud: 0.4 },
          { by: 'brassy', line: `${silent(4)} | ${comp('Dm Dm Bb', 'x*3! .*3 x*3 .*7 |', { mid: 'A4' })} ${silent(1)}`, loud: 0.45, pan: 0.2 },
          { by: 'boom', line: `${again('X . . . x . . . X . . . x . . . |', 6)} X . x . X . x . X . X . . . . . | ${silent(1)}`, loud: 0.65 },
          { by: 'clap', line: `${again('. . . . X . . . . . . . X . . . |', 6)} . . . . . . . . x x x x . . . . | ${silent(1)}`, loud: 0.35, pan: 0.15 },
          { by: 'crash', line: `${silent(7)} | .*8 X .*7`, loud: 0.55 },
          ],
          [
          { by: 'brassy', line: `${MIDDLE} | ${silent(8)}`, loud: 0.6, pan: 0.2 },
          { by: 'lead', line: `${silent(4)} | ${LEAP} | ${LANDING} | ${HIGHER} | ${HELD} | ${silent(1)}`, loud: 0.8 },
          { by: 'seq', line: `${bass(BRIDGE, 'D2', 'b o b o b o b o b o b o b o b o |')} ${bass(AGAIN, 'D2', 'b o b o b o b o b o b o b o b o |')} ${bass(AGAIN, 'D2', 'b o b o b o b o b o b o b o b o |')}`, loud: 0.42, pan: -0.15 },
          { by: 'reese', line: comp(`${BRIDGE} ${AGAIN} ${AGAIN}`, 'b*12 . . . . |', { low: 'D2' }), loud: 0.4 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 12), loud: 0.6 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.32, pan: 0.15 },
          ],
        ),
        close: [
          { by: 'lead', line: END, loud: 1 },
          { by: 'brassy', line: comp('Dm Dm Dm', 'x*16 |', { mid: 'A4' }), loud: 0.55 },
          { by: 'reese', line: 'D2*16 | D2*16! | D2*16', loud: 0.6 },
          { by: 'boom', line: `X . . . x . . . X . x . x . x . | X .*15 | X*16`, loud: 0.8 },
        ],
      }),
    },
    fantasy: {
      how: 'The pit plays a hero riding in. The viols gallop, the horns are delighted, and somebody has a very big drum.',
      band: () => ({
        step: 0.12,
        bar: 16,
        beat: 4,
        open: [
          { by: 'horn', line: `${LEAP} | ${LANDING}`, loud: 1 },
          { by: 'viol', line: bass(VERSE, 'D2', 'b*3 b*3 o*2 b*3 b*3 o*2 |'), loud: 0.75, pan: -0.15 },
          { by: 'war', line: again('X . . x . . x . X . . x . . x . |', 2), loud: 0.55 },
        ],
        body: andThen(
          [
          { by: 'horn', line: `${LEAP} | ${LANDING} | ${silent(4)}`, loud: 0.85 },
          { by: 'trumpet', line: `${silent(4)} | ${LEAP} | ${HELD} | ${silent(1)}`, loud: 0.8, pan: 0.2 },
          { by: 'viol', line: `${bass(VERSE, 'D2', 'b*3 b*3 o*2 b*3 b*3 o*2 |')} ${bass(BACK, 'D2', 'b*3 b*3 o*2 b*3 b*3 o*2 |')} ${comp('Bb', 'b*3 b*3 o*2 b*3 b*3 o*2 |', { low: 'D2' })} ${comp('A', 'b*3 b*3 o*2 .*8 |', { low: 'D2' })}`, loud: 0.6, pan: -0.15 },
          { by: 'strings', line: comp('Dm Dm Bb C Dm Dm Bb A', 'x*12 . . . . |', { mid: 'A3' }), loud: 0.42, pan: 0.1 },
          { by: 'war', line: `${again('X . . x . . x . X . . x . . x . |', 6)} X . . . X . . . X . . . . . . . | ${silent(1)}`, loud: 0.5 },
          { by: 'timpani', line: `${silent(6)} | {0.4>1} D2 D2 D2 D2 D2 D2 D2 D2 A2 A2 A2 A2 . . . . | ${silent(1)}`, loud: 0.6 },
          { by: 'crash', line: `${silent(7)} | .*8 X .*7`, loud: 0.55 },
          ],
          [
          { by: 'trumpet', line: `${MIDDLE} | ${silent(8)}`, loud: 0.75, pan: 0.2 },
          { by: 'horn', line: `${silent(4)} | ${LEAP} | ${LANDING} | ${HIGHER.replace(/D6/g, 'D5')} | ${HELD} | ${silent(1)}`, loud: 0.85 },
          { by: 'viol', line: `${bass(BRIDGE, 'D2', 'b*3 b*3 o*2 b*3 b*3 o*2 |')} ${bass(AGAIN, 'D2', 'b*3 b*3 o*2 b*3 b*3 o*2 |')} ${bass(AGAIN, 'D2', 'b*3 b*3 o*2 b*3 b*3 o*2 |')}`, loud: 0.6, pan: -0.15 },
          { by: 'strings', line: comp(`${BRIDGE} ${AGAIN} ${AGAIN}`, 'x*12 . . . . |', { mid: 'A3' }), loud: 0.42, pan: 0.1 },
          { by: 'war', line: again('X . . x . . x . X . . x . . x . |', 12), loud: 0.45 },
          ],
        ),
        close: [
          { by: 'horn', line: END, loud: 1 },
          { by: 'trumpet', line: END, loud: 0.6, pan: 0.2 },
          { by: 'viol', line: 'D2*16 | D2*16! | D2*16', loud: 0.7 },
          { by: 'timpani', line: `${silent(1)} | D2*16! | D2*16`, loud: 0.7 },
        ],
      }),
    },
    eldritch: {
      how: 'The hotel band’s attempting an action theme. The slide guitar’s doing its own stunts, and the tuba’s on the stairs.',
      band: () => ({
        step: 0.128,
        bar: 16,
        beat: 4,
        open: [
          { by: 'slide', line: `${LEAP} | ${LANDING}`, loud: 1 },
          { by: 'tuba', line: bass(VERSE, 'D2', 'b*2 . . f*2 . . b*2 . . f*2 . . |'), loud: 0.7 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 2), loud: 0.55 },
        ],
        body: andThen(
          [
          { by: 'slide', line: `${LEAP} | ${LANDING} | ${silent(4)}`, loud: 0.85, pan: 0.2 },
          { by: 'clarinet', line: `${silent(4)} | ${LEAP} | ${HELD} | ${silent(1)}`, loud: 0.75, pan: -0.2 },
          { by: 'tuba', line: `${bass(VERSE, 'D2', 'b*2 . . f*2 . . b*2 . . f*2 . . |')} ${bass(BACK, 'D2', 'b*2 . . f*2 . . b*2 . . f*2 . . |')} ${comp('Bb', 'b*2 . . f*2 . . b*2 . . f*2 . . |', { low: 'D2' })} ${comp('A', 'b*2 . . f*2 . . .*8 |', { low: 'D2' })}`, loud: 0.6 },
          { by: 'harmonium', line: comp('Dm Dm Bb C Dm Dm Bb A', '. . . . x*2 . . . . . . x*2 . . |', { mid: 'A3' }), loud: 0.4, pan: -0.1 },
          { by: 'spoons', line: `${again('x . x x x . x x x . x x x . x x |', 6)} x x x x x x x x x x x x . . . . | ${silent(1)}`, loud: 0.25, pan: -0.3 },
          { by: 'frame', line: `${again('X . . . x . . . X . . . x . x . |', 6)} X . . . X . . . X . . . . . . . | ${silent(1)}`, loud: 0.45 },
          { by: 'tide', line: `${silent(7)} | .*8 X .*7`, loud: 0.45 },
          ],
          [
          { by: 'clarinet', line: `${MIDDLE} | ${silent(8)}`, loud: 0.75, pan: -0.2 },
          { by: 'slide', line: `${silent(4)} | ${LEAP} | ${LANDING} | ${HIGHER.replace(/D6/g, 'D5')} | ${HELD} | ${silent(1)}`, loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: `${bass(BRIDGE, 'D2', 'b*2 . . f*2 . . b*2 . . f*2 . . |')} ${bass(AGAIN, 'D2', 'b*2 . . f*2 . . b*2 . . f*2 . . |')} ${bass(AGAIN, 'D2', 'b*2 . . f*2 . . b*2 . . f*2 . . |')}`, loud: 0.6 },
          { by: 'harmonium', line: comp(`${BRIDGE} ${AGAIN} ${AGAIN}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: 'A3' }), loud: 0.4, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 12), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 12), loud: 0.22, pan: -0.3 },
          ],
        ),
        close: [
          { by: 'slide', line: END, loud: 1, pan: 0.2 },
          { by: 'clarinet', line: END, loud: 0.6, pan: -0.2 },
          { by: 'tuba', line: 'D2*16 | D2*16! | D2*16', loud: 0.7 },
          { by: 'tide', line: `${silent(2)} | X*16`, loud: 0.5 },
        ],
      }),
    },
  },
};
