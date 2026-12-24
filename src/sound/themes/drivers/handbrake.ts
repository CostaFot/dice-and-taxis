import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Come on then. */
const call = "G4' . A4' . C5' . A4' . D5*3' . . . . .";
/** Oh, all right. */
const reply = ". . . . . . E4' . G4' . E4' . C4*2 . .";
/** A bit easier, for the back. */
const easier = "G4' . C5*2' . . . . . . . . . . . .";
const easierReply = ". . . . . . . . E4' . C4*2' . . . .";
/** Longer than anybody should leave it. */
const eventually = `${rest(16)} | . . . . . . . . . . E4' . G4' . E4' . | C4*2 ${rest(14)}`;

export const theme: Theme = {
  id: 'handbrake',
  motif: `${call} | ${reply}`,
  idea: 'He plays a phrase and leaves a gap for the crowd. Nobody answers, so after a moment he does it himself, a bit quieter. He’s having a lovely time.',
  cities: {
    normal: {
      how: 'The best wedding of 1983: trumpets, an organ, a tambourine and a very happy bass. The answer’s just him, off the microphone.',
      band: () => {
        const floor = 'x . . . x . . . x . . . x . . .';
        const groove = "C2' . C2' . . C3' . C2' Bb1' . Bb1' . . . G1' .";
        const onF = "F2' . F2' . . F3' . F2' Eb2' . Eb2' . . . C2' .";
        const chop = (chords: string) => comp(chords, "x' . . x' . . x' .", { mid: 'E4', size: 3 });
        return {
          step: 0.123,
          bar: 16,
          beat: 4,
          open: [
            { by: 'trumpet', line: `${call} | ${rest(16)}`, loud: 1, pan: -0.1 },
            { by: 'sax', line: `${shift(call, -5)} | ${rest(16)}`, loud: 0.55, pan: 0.2 },
            { by: 'bah', line: `${rest(16)} | ${reply}`, loud: 0.72 },
            { by: 'fingers', line: `${groove} | C2' ${rest(15)}`, loud: 0.8 },
            { by: 'hammond', line: `${chop('C7 Bb')} ${rest(16)}`, loud: 0.5, pan: 0.35 },
            { by: 'thump', line: `${floor} | x . . . x . . . x . . . x . . .`, loud: 0.72 },
            { by: 'clap', line: '. . . . X . . . . . . . X . . .', loud: 0.5 },
            { by: 'tss', line: `. . x . . . x . . . x . . . x . | ${rest(16)}`, loud: 0.36, pan: 0.2 },
          ],
          body: [
            { by: 'trumpet', line: `${call} | ${rest(16)} | ${shift(call, 5)} | ${rest(16)} | ${easier} | ${rest(16)} | ${easier} | ${rest(16)} | ${rest(32)} | ${rest(16)} | ${call} | ${rest(48)} | ${call} | ${shift(call, -2)} | ${call} | ${rest(16)}`, loud: 0.78, pan: -0.1 },
            { by: 'sax', line: `${shift(call, -5)} | ${rest(16)} | ${call} | ${rest(16)} | ${shift(easier, -3)} | ${rest(16)} | ${shift(easier, -3)} | ${rest(16)} | C5*2 . . A4*2 . . G4*2 A4*2 C5' . . . | Bb4*2 . . G4*2 . . F4*2 G4*2 Bb4' . . . | A4*2 . . F4*2 . . A4*2 C5*2 D5*4 | ${shift(call, -5)} | ${rest(48)} | ${shift(call, -5)} | ${shift(call, -7)} | ${shift(call, -5)} | ${rest(16)}`, loud: 0.5, pan: 0.2 },
            // Himself, all four parts of the crowd.
            { by: 'bah', line: `${rest(16)} | ${reply} | ${rest(16)} | ${shift(reply, 5)} | ${rest(16)} | ${easierReply} | ${rest(16)} | ${easierReply} | ${rest(64)} | ${eventually} | . . . . . . . . . . . . E4' . G4' . | . . . . . . . . . . . . D4' . F4' . | . . . . . . . . . . . . E4' . G4' . | E4' . C4*3 ${rest(11)}`, loud: 0.6 },
            { by: 'hammond', line: `${chop('C7 Bb')} ${rest(16)} | ${chop('F7 Eb')} ${rest(16)} | ${chop('C7 Bb')} ${rest(16)} | ${chop('Am7 G')} ${rest(16)} | ${chop('C C Bb Bb F F C7 Bb')} ${rest(48)} | ${chop('C7 C7 Bb Bb F G')} ${rest(16)}`, loud: 0.42, pan: 0.35 },
            { by: 'fingers', line: `${groove} | C2' ${rest(15)} | ${onF} | F2' ${rest(15)} | ${groove} | C2' ${rest(15)} | A1' . A1' . . A2' . A1' G1' . G1' . . . E2' . | A1' ${rest(15)} | ${groove} | Bb1' . Bb1' . . Bb2' . Bb1' F2' . F2' . . . D2' . | ${onF} | ${groove} | C2' ${rest(47)} | ${groove} | ${shift(groove, -2)} | ${onF.replace(/Eb2/g, 'G1').replace(/C2/g, 'B1')} | C2' ${rest(15)}`, loud: 0.68 },
            { by: 'thump', line: floor, loud: 0.58 },
            { by: 'clap', line: '. . . . X . . . . . . . X . . .', loud: 0.38 },
            { by: 'tss', line: `${again(`. . x . . . x . . . x . . . x . | ${rest(16)} |`, 4)} ${again('. . x . . . x . . . x . . . x . |', 4)} ${rest(48)} | ${again('. . x . . . x . . . x . . . x . |', 3)} ${rest(16)}`, loud: 0.3, pan: 0.2 },
            { by: 'tambourine', line: `${rest(128)} | ${again('x . x x X . x x x . x x X . x x |', 4)} ${rest(48)} | ${again('x . x x X . x x x . x x X . x x |', 3)} ${rest(16)}`, loud: 0.3, pan: -0.3 },
          ],
          close: [
            { by: 'trumpet', line: `${call} | ${rest(16)}`, loud: 1, pan: -0.1 },
            { by: 'sax', line: `${shift(call, -5)} | ${rest(16)}`, loud: 0.55, pan: 0.2 },
            { by: 'bah', line: `${rest(16)} | . . . . E4' . G4' . E4' . . . C4*4`, loud: 0.8 },
            { by: 'fingers', line: `${groove} | ${rest(12)} C2*4`, loud: 0.8 },
            { by: 'hammond', line: `${chop('C7 Bb')} ${rest(12)} E4+G4+C5*4`, loud: 0.45, pan: 0.35 },
            { by: 'thump', line: `${floor} | x . . . x . . . x . . . x . . .`, loud: 0.68 },
            { by: 'clap', line: '. . . . X . . . . . . . X . . . | . . . . X . . . . . . . . . . .', loud: 0.45 },
          ],
        };
      },
    },
    future: {
      how: 'Forty thousand watts, pointed at an empty motorway. When nobody shouts back he does it on the little speaker in the door.',
      band: () => {
        const four = 'X . . . X . . . X . . . X . . .';
        const pump = (chord: string) => `. . ${chord}*2' . . ${chord}*2' . . ${chord}*2' . . ${chord}*2'`;
        const bass = (note: string) => `. . ${note}' ${note}' . . ${note}' ${note}' . . ${note}' ${note}' . . ${shift(note, 12)}' ${note}'`;
        return {
          step: 0.118,
          bar: 16,
          beat: 4,
          open: [
            { by: 'lead', line: `${call} | ${rest(16)}`, loud: 0.95 },
            { by: 'brassy', line: `${shift(call, -12)} | ${rest(16)}`, loud: 0.6, pan: -0.25 },
            { by: 'blip', line: `${rest(16)} | ${shift(reply, 12)}`, loud: 0.75, pan: 0.45 },
            { by: 'punch', line: `${four} | ${rest(16)}`, loud: 0.7 },
            { by: 'rubber', line: `${bass('C2')} | ${rest(16)}`, loud: 0.62 },
            { by: 'chip', line: '. . x . . . x . . . x . . . x x', loud: 0.4, pan: 0.3 },
          ],
          body: [
            { by: 'lead', line: `${call} | ${rest(16)} | ${shift(call, 3)} | ${rest(16)} | ${rest(64)} | ${call} | ${rest(48)} | ${easier} | ${rest(16)} | ${easier} | ${rest(16)} | ${call} | ${shift(call, 3)} | ${shift(call, 5)} | ${rest(16)}`, loud: 0.7 },
            { by: 'brassy', line: `${shift(call, -12)} | ${rest(16)} | ${shift(call, -9)} | ${rest(16)} | ${rest(64)} | ${shift(call, -12)} | ${rest(48)} | ${shift(easier, -12)} | ${rest(16)} | ${shift(easier, -12)} | ${rest(16)} | ${shift(call, -12)} | ${shift(call, -9)} | ${shift(call, -7)} | ${rest(16)}`, loud: 0.45, pan: -0.25 },
            { by: 'blip', line: `${rest(16)} | ${shift(reply, 12)} | ${rest(16)} | ${shift(reply, 15)} | ${rest(64)} | ${rest(16)} | ${shift(eventually, 12)} | ${rest(16)} | ${shift(easierReply, 12)} | ${rest(16)} | ${shift(easierReply, 12)} | ${rest(48)} | ${shift(reply, 12)}`, loud: 0.6, pan: 0.45 },
            // While they're all getting ready to shout.
            { by: 'acid', line: `${rest(64)} | ${again("C3' . C3' Eb3' . C3' G3' . C3' . Bb2' C3' . Eb3' F3' G3' |", 2)} ${again("C3' . C3' Eb3' . C3' G3' . C4' . Bb3' C4' . G3' F3' Eb3' |", 2)} ${rest(192)}`, loud: 0.55, pan: 0.15 },
            { by: 'stab', line: `${pump('G3+C4+E4')} | ${rest(16)} | ${pump('G3+Bb3+Eb4')} | ${rest(16)} | ${pump('G3+C4+E4')} | ${pump('G3+C4+E4')} | ${pump('G3+Bb3+Eb4')} | ${pump('A3+C4+F4')} | ${pump('G3+C4+E4')} | ${rest(48)} | ${pump('G3+C4+E4')} | ${rest(16)} | ${pump('A3+C4+F4')} | ${rest(16)} | ${pump('G3+C4+E4')} | ${pump('G3+Bb3+Eb4')} | ${pump('A3+C4+F4')} | ${rest(16)}`, loud: 0.36 },
            { by: 'rubber', line: `${bass('C2')} | ${rest(16)} | ${bass('Eb2')} | ${rest(16)} | ${bass('C2')} | ${bass('C2')} | ${bass('Eb2')} | ${bass('F2')} | ${bass('C2')} | ${rest(48)} | ${bass('C2')} | ${rest(16)} | ${bass('F2')} | ${rest(16)} | ${bass('C2')} | ${bass('Eb2')} | ${bass('F2')} | ${rest(16)}`, loud: 0.56 },
            { by: 'punch', line: `${again(`${four} | ${rest(16)} |`, 2)} ${again(`${four} |`, 5)} ${rest(48)} | ${again(`${four} | ${rest(16)} |`, 2)} ${again(`${four} |`, 3)} ${rest(16)}`, loud: 0.56 },
            { by: 'clap', line: `${rest(64)} | ${again('. . . . X . . . . . . . X . . . |', 5)} ${rest(48)} | ${rest(64)} | ${again('. . . . X . . . . . . . X . . . |', 3)} ${rest(16)}`, loud: 0.36 },
            { by: 'chip', line: '. . x . . . x . . . x . . . x x', loud: 0.32, pan: 0.3 },
          ],
          close: [
            { by: 'lead', line: `${call} | ${rest(16)}`, loud: 0.95 },
            { by: 'brassy', line: `${shift(call, -12)} | ${rest(16)}`, loud: 0.6, pan: -0.25 },
            { by: 'punch', line: `${four} | ${rest(12)} X . . .`, loud: 0.7 },
            { by: 'rubber', line: `${bass('C2')} | ${rest(12)} C2*4`, loud: 0.62 },
            { by: 'blip', line: `${rest(16)} | . . . . E5' . G5' . E5' . . . C5' . . .`, loud: 0.8, pan: 0.45 },
            { by: 'stab', line: `${rest(28)} G3+C4+E4*4`, loud: 0.5 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Bagpipes, a tabor and one man with finger cymbals, on a stage made of two barrels. Bagpipes haven’t got a quiet, so the answer’s on a tin whistle.',
      band: () => {
        const beat = 'X . x x x . X . x . x x X . x .';
        const drone = 'C3+G3*15 .';
        return {
          step: 0.127,
          bar: 16,
          beat: 4,
          open: [
            { by: 'pipes', line: `${call} | ${rest(16)}`, loud: 1, pan: -0.15 },
            { by: 'hurdy', line: `${drone} | C3+G3*15 .`, loud: 0.42, pan: 0.2 },
            { by: 'whistle', line: `${rest(16)} | ${shift(reply, 12)}`, loud: 0.6, pan: 0.25 },
            { by: 'tabor', line: `${beat} | x . . . x . . . x . . . x . . .`, loud: 0.62 },
            { by: 'zills', line: `. . . . x . . . . . . . x . . . | ${rest(16)}`, loud: 0.3, pan: 0.4 },
          ],
          body: [
            { by: 'pipes', line: `${call} | ${rest(16)} | ${call} | ${rest(16)} | ${easier} | ${rest(16)} | G4 A4 C5 . A4 C5 D5 . C5 D5 E5 . D5*2 C5*2 | A4 C5 D5 . C5 A4 G4 . A4 C5 A4 . G4*2 . . | G4 A4 C5 . A4 C5 D5 . E5 D5 C5 . D5*2 E5*2 | D5 C5 A4 . C5 A4 G4 . A4 C5 D5 . C5*2 . . | ${call} | ${rest(48)} | ${call} | A4' . C5' . E5' . C5' . E5*3' . . . . . | ${call} | ${rest(16)}`, loud: 0.68, pan: -0.15 },
            { by: 'whistle', line: `${rest(16)} | ${shift(reply, 12)} | ${rest(16)} | ${shift(reply, 12)} | ${rest(16)} | ${shift(easierReply, 12)} | ${rest(64)} | ${rest(16)} | ${shift(eventually, 12)} | . . . . . . . . . . . . E5' . G5' . | . . . . . . . . . . . . G5' . E5' . | . . . . . . . . . . . . E5' . G5' . | E5' . C5*3 ${rest(11)}`, loud: 0.46, pan: 0.25 },
            { by: 'hurdy', line: `${again(`${drone} |`, 6)} F3+C4*15 . | C3+G3*15 . | F3+C4*7 . G3+D4*7 . | C3+G3*15 . | ${again(`${drone} |`, 4)} C3+G3*15 . | A3+E4*15 . | F3+C4*7 . G3+D4*7 . | C3+G3*15 .`, loud: 0.34, pan: 0.2 },
            { by: 'cittern', line: `${rest(96)} | ${comp('F F C C F G C C', "b x' . x' b x' x' .", { mid: 'E4', low: 'C3' })} | ${rest(64)} | ${comp('C C Am Am F G', "b x' . x' b x' x' .", { mid: 'E4', low: 'C3' })} | ${rest(16)}`, loud: 0.42, pan: 0.35 },
            { by: 'tabor', line: `${again(`${beat} | x . . . x . . . x . . . x . . . |`, 3)} ${again(`${beat} |`, 5)} ${again('x . . . x . . . x . . . x . . . |', 3)} ${again(`${beat} |`, 3)} x . . . x . . . x . . . x . . .`, loud: 0.48 },
            { by: 'zills', line: `${again(`. . . . x . . . . . . . x . . . | ${rest(16)} |`, 3)} ${again('. . . . x . . . . . . . x . x . |', 5)} ${rest(48)} | ${again('. . . . x . . . . . . . x . x . |', 3)} ${rest(16)}`, loud: 0.24, pan: 0.4 },
          ],
          close: [
            { by: 'pipes', line: `${call} | ${rest(16)}`, loud: 1, pan: -0.15 },
            { by: 'hurdy', line: `${drone} | C3+G3*8 . . . . C3+G3*4`, loud: 0.42, pan: 0.2 },
            { by: 'tabor', line: `${beat} | x . . . x . . . x . . . X . . .`, loud: 0.62 },
            { by: 'whistle', line: `${rest(16)} | . . . . E5' . G5' . E5' . . . C5*4`, loud: 0.66, pan: 0.25 },
          ],
        };
      },
    },
    eldritch: {
      how: 'He leaves the gap, in front of an empty bay, and for the first time in his life something answers. It’s low, it’s a bit late, and he’s never been so happy.',
      band: () => {
        const low = (line: string) => shift(line, -12);
        const DANCE = "C4' . A3' C4' . D4' C4' . A3*2' . G3' A3*2' . . | C4' . A3' C4' . D4' E4' . D4*3' . G3*2' . . | E4' . D4' C4' . A3' C4' . D4*2' . C4' A3*2' . . | G3' . A3' C4' . A3' D4*2' C4*3' . . . . .";
        const pump = (chords: string) => comp(chords, "b' . x' . f' . x' .", { mid: 'E4', low: 'C3' });
        const beat = 'X . . . x . . . X . . x x . . .';
        return {
          step: 0.138,
          bar: 16,
          beat: 4,
          open: [
            { by: 'trombone', line: `${low(call)} | ${rest(16)}`, loud: 1.05, pan: -0.2 },
            { by: 'harmonium', line: `${pump('C C')} | ${rest(16)}`, loud: 0.5, pan: 0.25 },
            { by: 'frame', line: `${beat} | ${rest(16)}`, loud: 0.6 },
            { by: 'men', line: `${rest(16)} | ${low(reply)}`, loud: 0.95, pan: 0.2 },
            { by: 'tide', line: `${rest(16)} | x ${rest(15)}`, loud: 0.5 },
          ],
          body: [
            { by: 'trombone', line: `${low(call)} | ${rest(16)} | ${low(call)} | ${rest(16)} | ${low(easier)} | ${rest(16)} | ${DANCE} | ${low(call)} | ${rest(48)} | ${low(call)} | ${rest(16)} | ${low(call)} | ${rest(16)}`, loud: 0.78, pan: -0.2 },
            // It takes a while to come up, and it's got its own idea of when that is.
            { by: 'men', line: `${rest(16)} | ${low(reply)} | ${rest(16)} | ${low(reply)} | ${rest(16)} | ${low(easierReply)} | F3*14, . . | C3*14, . . | F3*8, G3*6, . . | C3*14, . . | ${rest(16)} | ${low(eventually)} | ${rest(16)} | ${low(reply)} | ${low(call)} | ${low(reply)}`, loud: 0.72, pan: 0.2 },
            { by: 'harmonium', line: `${pump('C C')} | ${rest(16)} | ${pump('C C')} | ${rest(16)} | ${pump('C C')} | ${rest(16)} | ${pump('F F C G F G C C')} | ${pump('C C')} | ${rest(48)} | ${pump('C C')} | ${rest(16)} | ${pump('C C')} | ${rest(16)}`, loud: 0.42, pan: 0.25 },
            { by: 'xylo', line: `${rest(96)} | . . . . C6' . A5' . . . . . C6' . A5' . | . . . . C6' . G5' . . . . . D6' . B5' . | . . . . C6' . A5' . . . . . D6' . B5' . | . . . . E6' . C6' . . . . . G5' . C6' . | ${rest(64)} | ${rest(64)}`, loud: 0.42, pan: 0.45 },
            { by: 'frame', line: `${again(`${beat} | ${rest(16)} |`, 3)} ${again(`${beat} |`, 5)} ${rest(48)} | ${again(`${beat} | ${rest(16)} |`, 2)}`.replace(/ ?\|$/, ''), loud: 0.46 },
            { by: 'tide', line: `${again(`${rest(16)} | x ${rest(15)} |`, 3)} ${rest(80)} | x ${rest(47)} | ${again(`${rest(16)} | x ${rest(15)} |`, 2)}`.replace(/ ?\|$/, ''), loud: 0.4 },
          ],
          close: [
            { by: 'trombone', line: `${low(call)} | ${rest(16)}`, loud: 1.05, pan: -0.2 },
            { by: 'harmonium', line: `${pump('C C')} | ${rest(16)}`, loud: 0.5, pan: 0.25 },
            { by: 'frame', line: `${beat} | ${rest(16)}`, loud: 0.6 },
            { by: 'men', line: `${rest(16)} | . . . . . . E3' . G3' . E3' . C3*4`, loud: 1, pan: 0.2 },
          ],
        };
      },
    },
  },
};
