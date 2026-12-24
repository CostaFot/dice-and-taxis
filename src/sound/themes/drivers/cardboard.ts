import type { Theme } from '../theme.ts';
import { again, comp, rest, shift, slow } from '../write.ts';

/** Three notes he found somewhere. The last one's been put back a semitone out, so it never quite sits down. */
const three = 'C4*2 E4*2 F#4*3';
const inF = shift(three, 5);
const back = 'F#5*2 E5*2 C5*3';

export const theme: Theme = {
  id: 'cardboard',
  motif: three,
  idea: 'Three notes, used for everything, because they still work. The last one’s been put back slightly wrong and there are seven beats to a bar, so the whole thing leans.',
  cities: {
    normal: {
      how: 'A street band with not enough people in it: a ukulele, a toy piano, a tuba and a box. When it needs another tune, it uses the same three notes slower.',
      band: () => ({
        step: 0.205,
        bar: 7,
        beat: 1,
        open: [
          { by: 'uke', line: `${three} | ${three} | ${three} | ${three}`, loud: 1.05, pan: -0.2 },
          { by: 'box', line: `X . x . X . . | X . x . X . x | X . x . X . x | X . x . X x x`, loud: 0.6, pan: 0.1 },
          { by: 'tuba', line: `${rest(7)} | ${rest(7)} | C2*2 G1*2 C2*3' | C2*2 G2*2 E2*3'`, loud: 0.75 },
          { by: 'toy', line: `${rest(14)} | ${shift(three, 24)} | C6*2' E6*2' F#6*3'`, loud: 0.45, pan: 0.45 },
        ],
        body: [
          // Eight with him playing it, eight where the clarinet borrows it, eight with it in the bass, and four with hardly anybody.
          { by: 'uke', line: `${again(`${three} |`, 8)} ${comp('F6 F6 Dm6 Dm6 Bm7b5 Bm7b5 G9 G7', ". x' . x' . x' x' |", { mid: 'A4' })} ${comp('C6 C6 Am6 Am6 F#m7b5 F#m7b5 D9 D7', ". x' . x' . x' x' |", { mid: 'G4' })} ${again(`${three} |`, 4)}`, loud: 0.8, pan: -0.25 },
          { by: 'tuba', line: `${comp('C C Am Am F#m7b5 F#m7b5 D D', "b*2' f*2' b*3' |", { low: 'E1' })} ${comp('F F Dm Dm Bm7b5 Bm7b5 G G', "b*2' f*2' b*3' |", { low: 'E1' })} ${again(`${shift(three, -24)} |`, 2)} ${again(`${shift(three, -27)} |`, 0)} A1*2 C2*2 E2*3 | A1*2 C2*2 E2*3 | F#1*2 A1*2 C2*3 | F#1*2 A1*2 C2*3 | D2*2 F#1*2 A1*3 | D2*2 C2*2 G1*3 | ${rest(28)}`, loud: 0.75 },
          { by: 'toy', line: `${rest(7)} | ${back} | ${rest(7)} | ${back} | ${rest(7)} | ${back} | ${rest(7)} | F#5*2 E5*2 D5*3 | ${rest(56)} | ${rest(28)} | ${rest(7)} | ${back} | ${rest(7)} | ${back} | ${rest(7)} | ${shift(three, 24)} | ${rest(7)} | ${shift(three, 12)}`, loud: 0.42, pan: 0.45 },
          { by: 'clarinet', line: `${rest(56)} | ${slow(inF, 2)} | ${slow(inF, 2)} | F4*2 A4*2 B4*3 | B4*2 A4*2 F4*3 | D5*4 B4*2 A4 | G4*7 | ${slow(shift(three, 12), 2)} | E5*2 C5*2 A4*3 | E5*2 C5*2 B4*3 | A4*2 C5*2 E5*3 | F#5*2 E5*2 C5*3 | D5*4 F#4*3 | A4*2 G4*5 | ${rest(28)}`, loud: 0.7, pan: 0.15 },
          { by: 'box', line: `${again('X . x . X . x | X . x . X x . |', 4)} ${again('X . x . X . x | X . x x X . x |', 4)} ${again('X x x . X . x | X . x x X x . |', 4)} X . . . x . . | X . . . x . . | X . . . x . x | X . x . X x x`, loud: 0.55, pan: 0.1 },
          { by: 'brush', line: `${rest(56)} | ${again('. x . x . x x |', 16)} ${rest(28)}`, loud: 0.3, pan: 0.3 },
        ],
        close: [
          { by: 'uke', line: `${three} | C4+E4+G4+A4'*7`, loud: 1, pan: -0.2 },
          { by: 'tuba', line: "C2*2 G1*2 B1*3 | C2'*7", loud: 0.8 },
          { by: 'toy', line: `${shift(three, 24)} | G6'*7`, loud: 0.4, pan: 0.45 },
          { by: 'box', line: 'X . x . X x x | X*7', loud: 0.6, pan: 0.1 },
        ],
      }),
    },
    future: {
      how: 'The same three notes running at three speeds at once, like gears. A machine’s been told the wrong note is correct, so it’s wrong very precisely.',
      band: () => {
        const gear = 'C5 . E5 . F#5 . .';
        const small = 'C6 E6 F#6';
        return {
          step: 0.11,
          bar: 14,
          beat: 2,
          open: [
            { by: 'tines', line: `${slow(three, 2)} | ${slow(three, 2)} | ${slow(three, 2)}`, loud: 1 },
            { by: 'knock', line: `${rest(14)} | ${gear} ${gear} | ${gear} ${gear}`, loud: 0.5, pan: -0.5 },
            { by: 'servo', line: `${rest(12)} x . | ${rest(12)} x . | ${rest(12)} x .`, loud: 0.5, pan: 0.5 },
            { by: 'boom', line: `${rest(28)} | x . . . . . . . x . . . . .`, loud: 0.7 },
          ],
          body: [
            { by: 'tines', line: `${again(`${slow(three, 2)} |`, 8)} ${again(`${slow(inF, 2)} |`, 8)} ${rest(56)} | ${again(`${slow(three, 2)} |`, 4)} ${again(`${slow(three, 2)} |`, 4)}`, loud: 0.8 },
            { by: 'knock', line: `${again(`${gear} ${gear} |`, 8)} ${again(`${shift(gear, 5)} ${shift(gear, 5)} |`, 8)} ${again(`${gear} ${gear} |`, 8)} ${rest(56)}`, loud: 0.42, pan: -0.5 },
            // Three notes against fourteen, so it's three bars before it lines up again.
            { by: 'blip', line: `${rest(56)} | ${again(`${small} `, 18)} . . | ${rest(56)} | ${again(`${shift(small, 5)} `, 18)} . . | ${rest(56)} | ${again(`${small} `, 18)} . . | ${rest(56)}`, loud: 0.26, pan: 0.6 },
            { by: 'sub', line: `${rest(28)} | C2*6 . . C2*3' . . . | C2*6 . . C2*3' . G2 . | ${again("A1*6 . . A1*3' . . . | ", 2)} ${again("F#1*6 . . F#1*3' . . . | ", 1)} D2*6 . . D2*3' . E2 . | ${again("F1*6 . . F1*3' . . . | ", 2)} ${again("D2*6 . . D2*3' . . . | ", 2)} ${again("B1*6 . . B1*3' . . . | ", 2)} G1*6 . . G1*3' . . . | G1*6 . . G1*3' . B1 . | ${slow(shift(three, -24), 2)} | ${slow(shift(three, -24), 2)} | ${slow(shift(three, -24), 2)} | ${slow(shift(three, -24), 2)} | ${again("A1*6 . . A1*3' . . . | ", 2)} D2*6 . . D2*3' . . . | G1*6 . . G1*3' . B1 . | ${rest(56)}`, loud: 0.75 },
            { by: 'glassy', line: `${rest(56)} | A3+E4+F#4*28 | C4+E4+F#4*14 | A3+C4+F#4*14 | ${rest(56)} | B3+D4+F4*28 | B3+D4+G4*28 | ${rest(56)} | A3+C4+E4*28 | C4+F#4*14 | B3+F4*14 | ${rest(56)}`, loud: 0.42 },
            { by: 'boom', line: `${again('x . . . . . . . x . . . . . | x . . . . . . x . . . . . . |', 12)} ${rest(56)}`, loud: 0.62 },
            { by: 'snap', line: `${rest(56)} | ${again('. . . . . . . . . . x . . . |', 20)} ${rest(56)}`, loud: 0.4, pan: 0.15 },
            { by: 'chip', line: `${rest(28)} | ${again('x . x . x x . x . x . x x . |', 22)} ${rest(56)}`, loud: 0.32, pan: 0.35 },
            { by: 'servo', line: `${again(`${rest(12)} x . | ${rest(28)} | ${rest(12)} x . |`, 7)}`, loud: 0.42, pan: 0.5 },
          ],
          close: [
            { by: 'tines', line: `${slow(three, 2)} | C4+E4+F#4+B4*14`, loud: 1 },
            { by: 'sub', line: "C2*6 . . G1*3' . B1 . | C2*14", loud: 0.8 },
            { by: 'knock', line: `${gear} ${gear} | C6 E6 F#6 ${rest(11)}`, loud: 0.5, pan: -0.5 },
            { by: 'servo', line: `${rest(12)} x . | ${rest(14)}`, loud: 0.5, pan: 0.5 },
            { by: 'boom', line: `x . . . . . . . x . . . . . | x ${rest(13)}`, loud: 0.65 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A travelling merchant selling them to somebody. The crumhorn names a price, the recorder names a lower one, and they come down and up until they’re both on the same three notes. Then he moves on to the next village.',
      band: () => {
        const low = (by: number) => shift(three, by);
        const deal = low(-2);
        return {
          step: 0.25,
          bar: 7,
          beat: 1,
          open: [
            { by: 'crumhorn', line: `${three} | ${rest(7)} | ${three} | ${rest(7)}`, loud: 0.95, pan: -0.3 },
            { by: 'cittern', line: `${rest(7)} | ${comp('C5 C5', "bx*2 x x' bx*2 x' |", { mid: 'G3', low: 'C3' })} ${comp('C5', "bx*2 x x' bx*2 x'", { mid: 'G3', low: 'C3' })}`, loud: 0.6, pan: 0.2 },
            { by: 'tabor', line: `${rest(7)} | X . x . X . x | X . x . X . x | X . x . X x x`, loud: 0.55 },
          ],
          body: [
            // His price, theirs, his, theirs. Then the handshake, twice, and a bit of a dance about it.
            { by: 'crumhorn', line: `${three} | ${rest(7)} | ${low(-1)} | ${rest(7)} | ${deal} | ${deal} | ${rest(14)} | ${low(5)} | ${rest(7)} | ${low(4)} | ${rest(7)} | ${low(3)} | ${low(3)} | ${rest(14)} | ${rest(28)} | ${rest(7)} | ${three}`, loud: 0.85, pan: -0.3 },
            { by: 'tenor', line: `${rest(7)} | ${low(8)} | ${rest(7)} | ${low(9)} | ${low(10)} | ${low(10)} | F5*2 E5*2 D5*3 | Bb4*7 | ${rest(7)} | ${low(13)} | ${rest(7)} | ${low(14)} | ${low(15)} | ${low(15)} | Bb5*2 A5*2 G5*3 | Eb5*7 | ${rest(42)}`, loud: 0.8, pan: 0.35 },
            { by: 'cittern', line: comp('C5 Ab5 B5 A5 Bb Bb Bb Bb F5 Db5 E5 D5 Eb Eb Eb Eb C5 C5 C5 C5 C5 C5', "bx*2 x x' bx*2 x' |", { mid: 'G3', low: 'G2' }), loud: 0.5, pan: 0.2 },
            { by: 'viol', line: `${comp('C Ab B A Bb Bb Bb Bb F Db E D Eb Eb Eb Eb', "b*4 f*3 |", { low: 'E2' })} ${low(-12)} | ${low(-12)} | ${low(-12)} | ${low(-12)} | C3*4 G2*3 | C3*4 G2*3`, loud: 0.75 },
            { by: 'tabor', line: `${again('X . x . X . x | X . x . X . x | X . x . X . x | X . x . X x x | X x x . X x x | X x x . X x x | X . x . X x x | X . . . x . . |', 2)} ${again('X . . . x . . |', 5)} X . x . X x x`, loud: 0.5 },
            { by: 'tambourine', line: `${rest(28)} | X . x . X . x | X . x . X . x | X . x . X . x | X ${rest(6)} | ${rest(28)} | X . x . X . x | X . x . X . x | X . x . X . x | X ${rest(6)} | ${rest(42)}`, loud: 0.34, pan: 0.4 },
          ],
          close: [
            { by: 'crumhorn', line: `${three} | C4+G4*7`, loud: 0.95, pan: -0.3 },
            { by: 'tenor', line: `${low(12)} | G5*7`, loud: 0.7, pan: 0.35 },
            { by: 'cittern', line: "C3+G3+C4+E4*2 G3+C4+E4*2' G3+C4*3' | C3+G3+C4+E4*7", loud: 0.6, pan: 0.2 },
            { by: 'viol', line: 'C3*4 G2*3 | C2+C3*7', loud: 0.8 },
            { by: 'tabor', line: 'X . x . X x x | X*7', loud: 0.6 },
          ],
        };
      },
    },
    eldritch: {
      how: 'Something in the harbour plays his three notes back to him with the last one put right. He won’t have it. In the end it moves the harbour instead.',
      band: () => {
        const right = 'C4*2 E4*2 G4*3';
        const said = (by: number) => shift(three, by);
        const says = (by: number) => shift(right, by - 12);
        const pick = (chords: string) => comp(chords, "b' 2' 3' 1' b' 3' 2' |", { mid: 'E4', low: 'C3' });
        const deep = (notes: string) => notes.split(' ').map((note) => `${note}*4 ${shift(note, note === 'D3' || note === 'G2' ? 7 : -5)}*3`).join(' | ');
        return {
          step: 0.258,
          bar: 7,
          beat: 1,
          open: [
            { by: 'banjo', line: `${three} | ${rest(7)} | ${three} | ${rest(7)}`, loud: 1, pan: -0.25 },
            { by: 'horn', line: `${rest(7)} | ${says(0)} | ${rest(7)} | ${says(0)}`, loud: 0.8, pan: 0.3 },
            { by: 'buoy', line: `${rest(7)} | . . . . G4*3 | ${rest(7)} | . . . . G4*3`, loud: 0.55, pan: 0.4 },
            { by: 'frame', line: 'X . x . X . x', loud: 0.42 },
          ],
          body: [
            { by: 'banjo', line: `${said(0)} | ${rest(7)} | ${said(0)} | ${rest(7)} | ${said(5)} | ${rest(7)} | ${said(7)} | ${rest(7)} | ${pick('C Am F G')} ${said(0)} | ${rest(7)} | ${said(0)} | ${rest(7)} | ${said(0)} | ${said(0)} | ${said(12)} | ${said(0)}`, loud: 0.78, pan: -0.25 },
            { by: 'horn', line: `${rest(7)} | ${says(0)} | ${rest(7)} | ${says(0)} | ${rest(7)} | ${says(5)} | ${rest(7)} | ${says(7)} | G3*4 E3*3 | A3*4 C4*3 | A3*4 F3*3 | B3*4 D4*3 | ${rest(7)} | ${says(0)} | ${rest(7)} | ${says(0)} | ${said(-12)} | ${said(-12)} | ${rest(7)} | ${said(-12)}`, loud: 0.62, pan: 0.3 },
            { by: 'buoy', line: `${rest(7)} | . . . . G4*3 | ${rest(7)} | . . . . G4*3 | ${rest(7)} | . . . . C5*3 | ${rest(7)} | . . . . D5*3 | ${rest(28)} | ${rest(7)} | . . . . G4*3 | ${rest(7)} | . . . . G4*3 | . . . . F#4*3 | ${rest(7)} | . . . . F#4*3 | ${rest(7)}`, loud: 0.42, pan: 0.4 },
            // It's the bit underneath that's given way.
            { by: 'viol', line: `${deep('C3 C3 C3 C3 F2 F2 G2 G2 C3 A2 F2 G2 C3 C3 C3 C3')} | ${deep('D3 D3 G2 D3')}`, loud: 0.62 },
            { by: 'harmonium', line: `${rest(56)} | G3+C4+E4*7, | A3+C4+E4*7, | A3+C4+F4*7, | B3+D4+G4*7, | ${rest(28)} | A3+C4+E4*7, | A3+C4+E4*7, | B3+D4+G4*7, | A3+C4+F#4*7,`, loud: 0.36 },
            { by: 'frame', line: 'X . x . X . x', loud: 0.34 },
            { by: 'tide', line: `x ${rest(34)}`, loud: 0.3, pan: -0.4 },
          ],
          close: [
            { by: 'banjo', line: `${three} | D4+F#4+C5*7`, loud: 1, pan: -0.25 },
            { by: 'horn', line: `${said(-12)} | F#3*7`, loud: 0.75, pan: 0.3 },
            { by: 'viol', line: 'D3*4 A2*3 | D2+D3*7', loud: 0.7 },
            { by: 'frame', line: 'X . x . X . x | X . . . . . .', loud: 0.45 },
          ],
        };
      },
    },
  },
};
