import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift, slow } from '../write.ts';

/** Everything he's got, all at once. Then somebody walks in. */
const swagger = "E4'! E4' G4 . B4'! E5'! D5 B4' | Bb4'! E4'! . . . . . .";
const manners = `${rest(8)} | . . . . . A4*2, C5,`;
/** What she plays, and he knows all of it. */
const hers = 'A4*2, C5, D5, C5*2, . A4, | C5, Bb4, A4, G4, . . . .';

/** The same tune with its shirt tucked in. It lasts nearly a whole verse. */
const behaving = 'E4, E4, G4*2, B4, E5, D5, B4, | C5*5, . . . | E4, E4, G4*2, A4, E5, D5, A4, | B4*5, . . . | E4, E4, G4*2, B4, E5, G5, E5, | D5*2, C5*2, A4*4, | F4, F4, A4*2, C5, F5, E5, C5, | .*8';
const pleased = `${rest(13)} E5*2, C5, | ${rest(13)} D5*2, B4, | ${rest(32)}`;
const CAREFUL = 'Cmaj7 Am7 Fmaj7 G6 Cmaj7 Am7 Dm7';
/** It was never going to be more than nearly. */
const burst = "B3'! . D4'! E4'! . G4'! A4'! Bb4'!";

export const theme: Theme = {
  id: 'kev',
  motif: 'E4 E4 G4 . B4 E5 D5 B4 | Bb4 E4 . . . A4*2 C5',
  idea: 'Loud, cocky and all over the place, until everybody stops dead and there are two small polite notes, as if somebody’s walked in. They’re the first two notes of Doris’s.',
  cities: {
    normal: {
      how: 'A pub band with the amplifiers turned round to face the door. The polite bit’s a clarinet, because hers is.',
      band: () => {
        const two = (loud: string, hush: string, times = 1) => again(`${loud} | ${hush} |`, times);
        return {
          step: 0.204,
          bar: 8,
          beat: 2,
          open: [
            { by: 'twang', line: swagger, loud: 0.95, pan: -0.35 },
            { by: 'sax', line: swagger, loud: 1.05, pan: 0.1 },
            { by: 'trombone', line: shift(swagger, -12), loud: 0.75, pan: 0.35 },
            { by: 'clarinet', line: manners, loud: 0.95 },
            { by: 'fingers', line: "E2' . E2' G2' . E2' B1' D2' | E2' E2' . . . . . .", loud: 0.95 },
            { by: 'stomp', line: 'X . . x X . . . | X X . . . . . .', loud: 0.85 },
            { by: 'snare', line: '. . X . . . X x | X X . . . . . .', loud: 0.7, pan: 0.05 },
            { by: 'tss', line: 'x x x x x x x x | X . . . . . . .', loud: 0.4, pan: 0.25 },
          ],
          body: andThen([
            // Four goes at it. In the middle he gets most of the way through her tune before he notices.
            { by: 'sax', line: `${swagger} | ${shift(swagger, 5)} | E5'! . E5' D5' . B4'! G4' E4' | A4'! . A4' G4' . E4'! D4' E4' | E5'! . G5' E5' . D5'! B4' G4' | A4'! Bb4'! B4*4 . . | ${rest(16)} | . . . . B3'! D4'! E4*2! | ${rest(8)} | ${swagger} | ${shift(swagger, 5)}`, loud: 0.85, pan: 0.1 },
            { by: 'twang', line: `${swagger} | ${shift(swagger, 5)} | ${comp('E7#9 A7 E7#9 B7#9', "x'! . . x' . x'! . . |", { mid: 'B3' })} ${rest(24)} | ${rest(8)} | ${swagger} | ${shift(swagger, 5)}`, loud: 0.72, pan: -0.35 },
            { by: 'trombone', line: `${shift(swagger, -12)} | ${shift(swagger, -7)} | E3*3! . . D3*3 | A3*3! . . G3*3 | E3*3! . . D3*3 | B2*3! . . . . . | ${rest(24)} | E3*2'! . E3*2'! . G3*2! | ${shift(swagger, -12)} | ${shift(swagger, -7)}`, loud: 0.62, pan: 0.35 },
            { by: 'clarinet', line: `${manners} | ${manners} | ${rest(32)} | ${hers} | ${rest(16)} | ${rest(8)} | . . . . . A4*2, C5, | ${manners}`, loud: 0.78 },
            { by: 'felt', line: `${rest(13)} F3+C4*3, | ${rest(13)} F3+C4*3, | ${rest(32)} | F3+C4*4, F3+A3*4, | E3+Bb3*4, . . . . | ${rest(16)} | ${rest(13)} F3+C4*3, | ${rest(13)} F3+C4*3,`, loud: 0.6, pan: -0.2 },
            { by: 'fingers', line: `${two("E2' . E2' G2' . E2' B1' D2'", "E2' E2' . . . . . .")} ${two("A2' . A2' C3' . A2' E2' G2'", "A2' A2' . . . . . .")} E2' . E2' G2' . E2' B1' D2' | A2' . A2' G2' . A2' E2' G2' | E2' . E2' G2' . E2' B1' D2' | B1' . B1' D2' . B1' A1' B1' | ${rest(20)} B1' D2' E2*2 | E2' . E2' G2' . E2' B1' D2' | ${two("E2' . E2' G2' . E2' B1' D2'", "E2' E2' . . . . . .")} ${two("A2' . A2' C3' . A2' E2' G2'", "A2' A2' . . . . . .")}`, loud: 0.85 },
            { by: 'stomp', line: `${two('X . . x X . . .', 'X X . . . . . .', 2)} ${again('X . . x X . . . |', 4)} ${rest(20)} X X X . | X . . x X . . . | ${two('X . . x X . . .', 'X X . . . . . .', 2)}`, loud: 0.7 },
            { by: 'snare', line: `${two('. . X . . . X x', 'X X . . . . . .', 2)} ${again('. . X . . . X x |', 4)} ${rest(20)} X X X x | . . X . . . X x | ${two('. . X . . . X x', 'X X . . . . . .', 2)}`, loud: 0.58, pan: 0.05 },
            { by: 'tss', line: `${two('x x x x x x x x', 'X . . . . . . .', 2)} ${again('x x x x x x x x |', 4)} ${rest(24)} | x x x x x x x x | ${two('x x x x x x x x', 'X . . . . . . .', 2)}`, loud: 0.32, pan: 0.25 },
          ], [
            { by: 'sax', line: behaving, loud: 0.5, pan: 0.1 },
            { by: 'clarinet', line: pleased, loud: 0.6 },
            { by: 'felt', line: `${comp(CAREFUL, 'x*4, x*4, |', { mid: 'C4' })} ${rest(8)}`, loud: 0.5, pan: -0.2 },
            { by: 'fingers', line: 'C3*3, . G2*3, . | A2*3, . E2*3, . | F2*3, . C3*3, . | G2*3, . D3*3, . | C3*3, . G2*3, . | A2*3, . G2*3, . | D3*3, . A2*3, . | .*8', loud: 0.66 },
            { by: 'brush', line: `${again('x . X x x . X . |', 7)} ${rest(8)}`, loud: 0.3, pan: 0.05 },
            { by: 'twang', line: `${rest(56)} | ${burst}`, loud: 0.8, pan: -0.35 },
            { by: 'trombone', line: `${rest(56)} | ${shift(burst, -12)}`, loud: 0.62, pan: 0.35 },
            { by: 'snare', line: `${rest(56)} | X . X X . X X X`, loud: 0.6, pan: 0.05 },
            { by: 'stomp', line: `${rest(56)} | X . X X . X X X`, loud: 0.66 },
          ]),
          close: [
            { by: 'sax', line: "E4'! E4' G4 . B4'! E5'! D5 B4' | Bb4'! E4'! . . . . . .", loud: 1, pan: 0.1 },
            { by: 'twang', line: "E4'! E4' G4 . B4'! E5'! D5 B4' | Bb4'! E4'! . . . . . .", loud: 0.9, pan: -0.35 },
            { by: 'fingers', line: "E2' . E2' G2' . E2' B1' D2' | E2' E2' . . . . . .", loud: 0.9 },
            { by: 'stomp', line: 'X . . x X . . . | X X . . . . . .', loud: 0.8 },
            { by: 'snare', line: '. . X . . . X x | X X . . . . . .', loud: 0.65, pan: 0.05 },
            { by: 'clarinet', line: `${rest(12)} A4*2, C5*2,`, loud: 0.95 },
            { by: 'felt', line: `${rest(12)} F3+C4*2, F3+A3*2,`, loud: 0.6, pan: -0.2 },
          ],
        };
      },
    },
    future: {
      how: 'The biggest speakers anybody’s ever put in a small car. When she turns up it cuts to the car’s own voice, humming, with everything else on mute.',
      band: () => {
        const big = slow("E3'! E3' G3 . B3'! E4'! D4 B3' | Bb3'! E3'! . . . . . .", 2);
        const small = `${rest(16)} | ${rest(10)} A4*4, C5*2,`;
        const low = "E1*2 . E1' . . G1*2 . E1' . . B1' . D2' . | E1*2' E1*2' . . . . . . . . . . . .";
        const up = shift(low, 5);
        return {
          step: 0.107,
          bar: 16,
          beat: 4,
          open: [
            { by: 'stab', line: big, loud: 0.9, pan: 0.05 },
            { by: 'acid', line: shift(big, 12), loud: 0.62, pan: -0.3 },
            { by: 'robots', line: small, loud: 0.85 },
            { by: 'reese', line: low, loud: 0.7 },
            { by: 'punch', line: 'X . . . . . x . . . x . . . . . | X . X . . . . . . . . . . . . .', loud: 0.62 },
            { by: 'clap', line: '. . . . X . . . . . . . X . . x | X . X . . . . . . . . . . . . .', loud: 0.6 },
            { by: 'chip', line: 'x . x x . x x . x . x x . x x x | ' + rest(16), loud: 0.4, pan: 0.35 },
          ],
          body: andThen([
            { by: 'stab', line: `${big} | ${shift(big, 5)} | ${again("E3+G3+D4*2'! . . . E3+G3+D4' . . . . E3+G3+D4*2'! . . . . | ", 4)} ${rest(32)} | ${big} | ${shift(big, 5)}`, loud: 0.8, pan: 0.05 },
            { by: 'acid', line: `${shift(big, 12)} | ${shift(big, 17)} | E4' . E4' G4' . E4' . D4' E4' . B3' . D4' . E4' . | A4' . A4' G4' . E4' . D4' E4' . B3' . D4' . E4' . | E4' . E4' G4' . E4' . D4' E4' . B4' . D5' . E5' . | Bb4' . A4' G4' . E4' . D4' B3' . . . . . . . | ${rest(32)} | ${shift(big, 12)} | ${shift(big, 17)}`, loud: 0.5, pan: -0.3 },
            { by: 'robots', line: `${small} | ${small} | ${rest(64)} | ${slow(hers, 2)} | ${small} | ${small}`, loud: 0.72 },
            { by: 'glassy', line: `${rest(26)} F3+C4*6 | ${rest(26)} F3+C4*6 | ${rest(64)} | F3+A3+C4*16 | E3+G3+C4*10 .*6 | ${rest(26)} F3+C4*6 | ${rest(26)} F3+C4*6`, loud: 0.4 },
            { by: 'reese', line: `${low} | ${up} | ${again("E1*2 . E1' . . G1*2 . E1' . . B1' . D2' . | ", 1)} ${again("A1*2 . A1' . . G1*2 . E1' . . D2' . E2' . | ", 1)} E1*2 . E1' . . G1*2 . E1' . . B1' . D2' . | Bb1*2 . A1' . . G1*2 . . . . . . . . | ${rest(32)} | ${low} | ${up}`, loud: 0.66 },
            { by: 'punch', line: `${again('X . . . . . x . . . x . . . . . | X . X . . . . . . . . . . . . . |', 2)} ${again('X . . . . . x . . . x . . . . . | X . . x . . . . . . x . . . x . |', 2)} ${rest(32)} | ${again('X . . . . . x . . . x . . . . . | X . X . . . . . . . . . . . . . |', 2)}`, loud: 0.55 },
            { by: 'clap', line: `${again('. . . . X . . . . . . . X . . x | X . X . . . . . . . . . . . . . |', 2)} ${again('. . . . X . . . . . . . X . . x |', 4)} ${rest(32)} | ${again('. . . . X . . . . . . . X . . x | X . X . . . . . . . . . . . . . |', 2)}`, loud: 0.46 },
            { by: 'chip', line: `${again(`x . x x . x x . x . x x . x x x | ${rest(16)} |`, 2)} ${again('x . x x . x x . x . x x . x x x |', 4)} ${rest(32)} | ${again(`x . x x . x x . x . x x . x x x | ${rest(16)} |`, 2)}`, loud: 0.32, pan: 0.35 },
          ], [
            { by: 'robots', line: slow(behaving, 2), loud: 0.6 },
            { by: 'crystal', line: slow(pleased, 2), loud: 0.36, pan: 0.3 },
            { by: 'glassy', line: `${comp(CAREFUL, 'x*16 |', { mid: 'C4', size: 4 })} ${rest(16)}`, loud: 0.4 },
            { by: 'sub', line: `C2*14 . . | A1*14 . . | F1*14 . . | G1*14 . . | C2*14 . . | A1*14 . . | D2*14 . . | ${rest(16)}`, loud: 0.56 },
            { by: 'chip', line: `${again('. . . . x . . . . . . . x . . . |', 7)} ${rest(16)}`, loud: 0.3, pan: 0.35 },
            // It's still running.
            { by: 'acid', line: `${rest(64)} | {0.2>1} ${again("E4' . E4' . E4' . E4' . E4' . E4' . E4' . E4' .", 3)} {1} ${slow(shift(burst, 0), 2)}`, loud: 0.42, pan: -0.3 },
            { by: 'stab', line: `${rest(112)} | ${slow(shift(burst, -12), 2)}`, loud: 0.72, pan: 0.05 },
            { by: 'clap', line: `${rest(112)} | X . . . X . X . . . X . X . X .`, loud: 0.46 },
            { by: 'punch', line: `${rest(112)} | X . . . X . X . . . X . X . X .`, loud: 0.55 },
          ]),
          close: [
            { by: 'stab', line: big, loud: 0.88, pan: 0.05 },
            { by: 'acid', line: shift(big, 12), loud: 0.55, pan: -0.3 },
            { by: 'reese', line: low, loud: 0.7 },
            { by: 'punch', line: 'X . . . . . x . . . x . . . . . | X . X . . . . . . . . . . . . .', loud: 0.6 },
            { by: 'clap', line: '. . . . X . . . . . . . X . . x | X . X . . . . . . . . . . . . .', loud: 0.55 },
            { by: 'robots', line: `${rest(24)} A4*4, C5*4,`, loud: 0.9 },
            { by: 'glassy', line: `${rest(24)} F3+A3+C4*8`, loud: 0.45 },
          ],
        };
      },
    },
    fantasy: {
      how: 'He’s hired his own fanfare: two shawms and a war drum, for a cart. The polite notes are somebody humming in a kitchen doorway.',
      band: () => {
        const drums = (last = 'X X . . . . . .') => `X . x x X . x x | ${last}`;
        return {
          step: 0.218,
          bar: 8,
          beat: 2,
          open: [
            { by: 'shawm', line: swagger, loud: 1.05, pan: -0.2 },
            { by: 'crumhorn', line: shift(swagger, -12), loud: 0.8, pan: 0.25 },
            { by: 'war', line: 'X . . x X . . . | X X . . . . . .', loud: 0.8 },
            { by: 'tabor', line: drums(), loud: 0.6, pan: 0.15 },
            { by: 'hums', line: manners, loud: 0.9 },
            { by: 'hurdy', line: 'E3+B3*7 . | E3+B3*2 . . . . . .', loud: 0.5, pan: 0.1 },
          ],
          body: andThen([
            { by: 'shawm', line: `${swagger} | ${shift(swagger, 5)} | ${rest(16)} | E5'! . G5' E5' . D5'! B4' G4' | A4'! Bb4'! B4*4 . . | ${rest(32)} | ${swagger} | ${shift(swagger, 5)}`, loud: 0.8, pan: -0.2 },
            { by: 'crumhorn', line: `${shift(swagger, -12)} | ${shift(swagger, -7)} | E4'! . E4' D4' . B3'! G3' E3' | A3'! . A3' G3' . E3'! D3' E3' | E3*3' . . D3*3' | B3'! Bb3'! B3*4 . . | ${rest(24)} | . . . . B3'! D4'! E4*2! | ${shift(swagger, -12)} | ${shift(swagger, -7)}`, loud: 0.72, pan: 0.25 },
            { by: 'hums', line: `${manners} | ${manners} | ${rest(32)} | ${hers} | ${rest(16)} | ${manners} | ${manners}`, loud: 0.78 },
            { by: 'lute', line: `${rest(13)} F3+C4*3, | ${rest(13)} F3+C4*3, | ${rest(32)} | F3, C4, A3, C4, F3, C4, A3, C4, | E3, C4, G3, Bb3, . . . . | ${rest(16)} | ${rest(13)} F3+C4*3, | ${rest(13)} F3+C4*3,`, loud: 0.62, pan: -0.3 },
            { by: 'hurdy', line: `E3+B3*7 . | E3+B3*2 . . . . . . | A3+E4*7 . | A3+E4*2 . . . . . . | E3+B3*8 | A3+E4*8 | E3+B3*8 | B3+F#4*6 . . | ${rest(16)} | ${rest(12)} E3+B3*4 | E3+B3*7 . | E3+B3*2 . . . . . . | A3+E4*7 . | A3+E4*2 . . . . . .`.replace(`${rest(12)} E3+B3*4`, '. . . . E3+B3*4 | E3+B3*8'), loud: 0.4, pan: 0.1 },
            { by: 'war', line: `${again('X . . x X . . . | X X . . . . . . |', 2)} ${again('X . . x X . . . |', 4)} ${rest(20)} X X X . | X . . x X . . . | ${again('X . . x X . . . | X X . . . . . . |', 2)}`, loud: 0.62 },
            { by: 'tabor', line: `${again(`${drums()} |`, 2)} ${again('X . x x X . x x |', 4)} ${rest(20)} x x X X | X . x x X . x x | ${again(`${drums()} |`, 2)}`, loud: 0.48, pan: 0.15 },
            { by: 'tambourine', line: `${again('. . x . . . x . | X . . . . . . . |', 2)} ${again('. . x . . . x x |', 4)} ${rest(24)} | . . x . . . x x | ${again('. . x . . . x . | X . . . . . . . |', 2)}`, loud: 0.34, pan: 0.4 },
          ], [
            { by: 'crumhorn', line: shift(behaving, -12), loud: 0.62, pan: 0.25 },
            { by: 'hums', line: pleased, loud: 0.6 },
            { by: 'lute', line: `${comp(CAREFUL, 'b 1 2 3 2 3 1 2 |', { mid: 'C4', low: 'C3' })} ${rest(8)}`, loud: 0.5, pan: -0.3 },
            { by: 'finger', line: `${again('x . . x . . x . |', 7)} ${rest(8)}`, loud: 0.36, pan: 0.15 },
            { by: 'shawm', line: `${rest(56)} | ${burst}`, loud: 0.76, pan: -0.2 },
            { by: 'war', line: `${rest(56)} | X . X X . X X X`, loud: 0.6 },
            { by: 'tabor', line: `${rest(56)} | X . X X . X X X`, loud: 0.48, pan: 0.15 },
          ]),
          close: [
            { by: 'shawm', line: swagger, loud: 1, pan: -0.2 },
            { by: 'crumhorn', line: shift(swagger, -12), loud: 0.75, pan: 0.25 },
            { by: 'war', line: 'X . . x X . . . | X X . . . . . .', loud: 0.75 },
            { by: 'tabor', line: drums(), loud: 0.55, pan: 0.15 },
            { by: 'hums', line: `${rest(12)} A4*2, C5*2,`, loud: 0.95 },
            { by: 'lute', line: `${rest(12)} F3+C4*2, F3+A3+C4*2,`, loud: 0.65, pan: -0.3 },
          ],
        };
      },
    },
    eldritch: {
      how: 'He’s found a foghorn and he’s leaning on it. The polite notes are a bell, a long way out, and everything on the water goes quiet to let it past.',
      band: () => {
        const deep = (line: string) => shift(line, -24);
        const swell = 'X . . x X . . . | X X . . . . . .';
        const LEANING = 'E3+B3*7 . | E3+B3*2 . . . . . .';
        return {
          step: 0.236,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tuba', line: deep(swagger), loud: 1.05, pan: -0.2 },
            { by: 'horn', line: shift(swagger, -12), loud: 0.85, pan: 0.2 },
            { by: 'harmonium', line: LEANING, loud: 0.42 },
            { by: 'frame', line: swell, loud: 0.6 },
            { by: 'buoy', line: manners, loud: 0.95, pan: 0.3 },
          ],
          body: [
            { by: 'tuba', line: `${deep(swagger)} | ${deep(shift(swagger, 5))} | ${deep(swagger)} | ${rest(16)} | ${deep(swagger)} | ${rest(64)}`, loud: 0.8, pan: -0.2 },
            { by: 'horn', line: `${shift(swagger, -12)} | ${shift(swagger, -7)} | ${shift(swagger, -12)} | ${rest(16)} | ${shift(swagger, -12)} | ${rest(56)} | ${shift(burst, -12)}`, loud: 0.68, pan: 0.2 },
            { by: 'buoy', line: `${manners} | ${manners} | ${manners} | ${hers} | ${manners} | ${pleased}`, loud: 0.72, pan: 0.3 },
            { by: 'oboe', line: `${rest(80)} | ${behaving}`, loud: 0.62, pan: -0.1 },
            { by: 'harmonium', line: `${LEANING} | ${shift(LEANING, 5)} | ${LEANING} | F3+A3+C4*8, | E3+Bb3+C4*7, . | ${LEANING} | ${comp(CAREFUL, 'x*7, . |', { mid: 'A3', size: 3 })} E3+B3*8`, loud: 0.38 },
            { by: 'frame', line: `${again(`${swell} |`, 3)} ${rest(16)} | ${swell} | ${rest(56)} | X . X X . X X X`, loud: 0.46 },
            { by: 'tide', line: `${rest(48)} | x ${rest(15)} | ${rest(16)} | ${again(`x ${rest(15)} |`, 4)}`.replace(/ ?\|$/, ''), loud: 0.34, pan: -0.4 },
          ],
          close: [
            { by: 'tuba', line: deep(swagger), loud: 1, pan: -0.2 },
            { by: 'horn', line: shift(swagger, -12), loud: 0.8, pan: 0.2 },
            { by: 'harmonium', line: LEANING, loud: 0.42 },
            { by: 'frame', line: swell, loud: 0.55 },
            { by: 'buoy', line: `${rest(12)} A4*2, C5*2,`, loud: 1, pan: 0.3 },
          ],
        };
      },
    },
  },
};
