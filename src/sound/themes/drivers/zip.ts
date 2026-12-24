import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Every note of it's in every chord it's going to meet, because it isn't going to check. */
const PHRASE = "E5' E5' G5 D5' . B4' D5 A4'";
const LONG = 40;

/** How long after the last one the next one starts. It's never as long as the phrase is. */
const hurry = (gaps: readonly number[], up = 0): readonly string[] => {
  const lines: string[][] = [[], [], []];
  const done = [0, 0, 0];
  let now = 0;
  [0, ...gaps].forEach((gap, i) => {
    const who = i % 3;
    now += gap;
    if (now > (done[who] as number)) lines[who]?.push(rest(now - (done[who] as number)));
    lines[who]?.push(shift(PHRASE, up));
    done[who] = now + 8;
  });
  return lines.map((line, who) => [...line, rest(LONG - (done[who] as number))].join(' '));
};
/** The lights. It's got as far as the first two notes four times. */
const waiting = (up = 0): readonly string[] => [
  shift(`E5' E5' ${rest(10)} E5' E5' ${rest(26)}`, up),
  shift(`${rest(7)} E5' E5' ${rest(11)} E5' E5' . E5' E5' ${rest(15)}`, up),
  shift(`${rest(27)} E5' E5' G5 D5' . B4' D5 A4' ${rest(5)}`, up),
];

const OFF = hurry([7, 6, 5, 4, 3]);
const CHAINS: readonly (readonly string[])[] = [
  hurry([6, 5, 4, 3, 7]),
  hurry([5, 4, 3, 4, 5, 4, 3]),
  hurry([7, 5, 4, 3, 5], 3),
  waiting(),
  hurry([5, 4, 3, 3, 4, 5, 4]),
  hurry([6, 4, 3, 4, 5, 3], -2),
  waiting(3),
  hurry([4, 4, 3, 3, 4, 4, 3, 4]),
];
/** Which key each of those is in. */
const KEYS = [0, 0, 3, 0, 0, -2, 3, 0] as const;
const STOPPED = [false, false, false, true, false, false, true, false] as const;

interface Seat {
  by: InstrumentId;
  up: number;
  loud: number;
  pan: number;
}
const three = (seats: readonly Seat[], chains: readonly (readonly string[])[], loud: number): Part[] =>
  seats.map(({ by, up, loud: own, pan }, i) => ({ by, line: shift(chains.map((chain) => chain[i]).join(' | '), up), loud: own * loud, pan }));

export const theme: Theme = {
  id: 'zip',
  motif: PHRASE,
  idea: 'It can’t wait for itself. Every phrase starts before the last one’s finished, until it’s in three places at once, and then it has to stop for something.',
  cities: {
    normal: {
      how: 'A banjo, a xylophone and a toy piano, all of them told to wait for the others. A double bass is trying to be the traffic lights.',
      band: () => {
        const seats: Seat[] = [
          { by: 'banjo', up: 0, loud: 1.2, pan: -0.55 },
          { by: 'xylo', up: 0, loud: 1.05, pan: 0.55 },
          { by: 'toy', up: 0, loud: 1, pan: 0 },
        ];
        const bass = (chords: string) => comp(chords, "b' . o' b' . f' o' . |", { low: 'E2' });
        const go = "x X' x x X' x x X'";
        const run = `${again(`${go} |`, 4)} X . . . . . . .`;
        const chain = (up: number) => `${shift(bass('Em G Am C').replace(/ \|$/, ''), up)} | ${shift('D3', up)}' ${rest(7)}`;
        return {
          step: 0.129,
          bar: 8,
          beat: 4,
          open: [
            ...three(seats, [OFF], 1.05),
            { by: 'upright', line: chain(0), loud: 0.72 },
            { by: 'brush', line: run, loud: 0.36, pan: 0.15 },
          ],
          body: [
            ...three(seats, CHAINS, 0.85),
            { by: 'upright', line: KEYS.map((up, i) => (STOPPED[i] ? `${shift("E2*2' . . . . . . | B2*2' . . . . . . | E2*2' . . . . . . | B2*2' . E2' . E2' E2' . |", up)} ${shift("E2' . B2' . E3' . . .", up)}` : chain(up))).join(' | '), loud: 0.62 },
            { by: 'brush', line: STOPPED.map((stopped) => (stopped ? `x . . . x . . . | x . . . x . . . | x . . . x . . . | x . . x . x x x | ${go}` : run)).join(' | '), loud: 0.3, pan: 0.15 },
            { by: 'clarinet', line: KEYS.map((up, i) => (i % 2 ? rest(LONG) : shift('B4*8, | D5*8, | C5*8, | E5*8, | . . . . . . . .', up))).join(' | '), loud: 0.3, pan: -0.2 },
          ],
          close: [
            // All three, together, for once. They've arrived.
            { by: 'banjo', line: `${PHRASE} | ${PHRASE.slice(0, -4)} E5' | E4+B4+E5*8`, loud: 1.1, pan: -0.55 },
            { by: 'xylo', line: `. . . ${PHRASE.slice(0, -10)} | ${PHRASE.slice(0, -4)} E5' | E5*8`, loud: 1, pan: 0.55 },
            { by: 'toy', line: `. . . . . . E5' E5' | ${PHRASE.slice(0, -4)} E5' | E5*8`, loud: 1, pan: 0 },
            { by: 'upright', line: `${bass('Am B7')} E2*8`, loud: 0.75 },
            { by: 'brush', line: `${go} | ${go} | X . . . . . . .`, loud: 0.36, pan: 0.15 },
          ],
        };
      },
    },
    future: {
      how: 'Three machines given the same instruction a moment apart. Nobody can find the setting. It’s very quick, and then it’s a red light.',
      band: () => {
        const seats: Seat[] = [
          { by: 'blip', up: 0, loud: 1.05, pan: -0.6 },
          { by: 'pulse', up: 0, loud: 0.72, pan: 0.6 },
          { by: 'tines', up: 0, loud: 0.9, pan: 0 },
        ];
        const bass = (chords: string) => comp(chords, "b' b' o' b' . b' o' b' |", { low: 'E1' });
        const kick = 'X . . x . . X .';
        const run = `${again(`${kick} |`, 4)} X . . . . . . .`;
        const chain = (up: number) => `${shift(bass('Em G Am C').replace(/ \|$/, ''), up)} | ${shift('D2', up)}' ${rest(7)}`;
        return {
          step: 0.12,
          bar: 8,
          beat: 4,
          open: [
            ...three(seats, [OFF], 1.05),
            { by: 'rubber', line: chain(0), loud: 0.7 },
            { by: 'punch', line: run, loud: 0.5 },
            { by: 'chip', line: `${again('x x x x x x x x |', 4)} ${rest(8)}`, loud: 0.34, pan: 0.3 },
          ],
          body: [
            ...three(seats, CHAINS, 0.82),
            { by: 'rubber', line: KEYS.map((up, i) => (STOPPED[i] ? `${shift("E1*4 . . . . | E1*4 . . . . | E1*4 . . . . | E1' . E1' . E1' E1' E1' E1' |", up)} ${shift("E1' E2' E1' E2' E1' E2' E1' E2'", up)}` : chain(up))).join(' | '), loud: 0.56 },
            { by: 'punch', line: STOPPED.map((stopped) => (stopped ? `X . . . . . . . | X . . . . . . . | X . . . . . . . | X . x . X x X x | ${kick}` : run)).join(' | '), loud: 0.42 },
            { by: 'chip', line: STOPPED.map((stopped) => (stopped ? `${again('x . . . . . . . |', 3)} x . x . x x x x | x x x x x x x x` : `${again('x x x x x x x x |', 4)} ${rest(8)}`)).join(' | '), loud: 0.28, pan: 0.3 },
            { by: 'clap', line: STOPPED.map((stopped) => (stopped ? rest(LONG) : `${again('. . . . X . . . |', 4)} ${rest(8)}`)).join(' | '), loud: 0.34 },
            { by: 'warm', line: KEYS.map((up, i) => (i % 2 ? rest(LONG) : shift('G3+B3+E4*8 | G3+B3+D4*8 | A3+C4+E4*8 | G3+C4+E4*8 | . . . . . . . .', up))).join(' | '), loud: 0.34 },
          ],
          close: [
            { by: 'blip', line: `${PHRASE} | ${PHRASE.slice(0, -4)} E5' | E5*8`, loud: 1.05, pan: -0.6 },
            { by: 'pulse', line: `. . . ${PHRASE.slice(0, -10)} | ${PHRASE.slice(0, -4)} E5' | E4+B4*8`, loud: 0.72, pan: 0.6 },
            { by: 'tines', line: `. . . . . . E5' E5' | ${PHRASE.slice(0, -4)} E5' | E5*8`, loud: 0.95, pan: 0 },
            { by: 'rubber', line: `${bass('Am B7')} E1*8`, loud: 0.7 },
            { by: 'punch', line: `${kick} | ${kick} | X . . . . . . .`, loud: 0.5 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A lute, a psaltery and a recorder reading off the same page, and none of them will turn it. There’s a cart in the way about twice a minute.',
      band: () => {
        const by = -2;
        const seats: Seat[] = [
          { by: 'lute', up: by, loud: 1.2, pan: -0.55 },
          { by: 'psaltery', up: by, loud: 0.85, pan: 0.55 },
          { by: 'recorder', up: by, loud: 0.95, pan: 0 },
        ];
        const bass = (chords: string) => comp(chords, "b' . x' b' . f' x' . |", { mid: 'B3', low: 'E2', size: 2 });
        const go = 'X . x x X . x x';
        const run = `${again(`${go} |`, 4)} X . . . . . . .`;
        const chain = (up: number) => `${shift(bass('Em G Am C').replace(/ \|$/, ''), up + by)} | ${shift('D3', up + by)}' ${rest(7)}`;
        return {
          step: 0.138,
          bar: 8,
          beat: 4,
          open: [
            ...three(seats, [OFF], 1.05),
            { by: 'cittern', line: chain(0), loud: 0.5, pan: 0.25 },
            { by: 'finger', line: run, loud: 0.5 },
          ],
          body: [
            ...three(seats, CHAINS, 0.85),
            { by: 'cittern', line: KEYS.map((up, i) => (STOPPED[i] ? `${shift("E3' . . . . . . . | B2' . . . . . . . | E3' . . . . . . . | B2' . E3' . E3' E3' . . |", up + by)} ${shift("E3' . B3' . E4' . . .", up + by)}` : chain(up))).join(' | '), loud: 0.42, pan: 0.25 },
            { by: 'finger', line: STOPPED.map((stopped) => (stopped ? `X . . . . . . . | X . . . . . . . | X . . . x . . . | X . . x . x x x | ${go}` : run)).join(' | '), loud: 0.42 },
            { by: 'bassoon', line: KEYS.map((up, i) => shift(STOPPED[i] ? 'E3*8, | B2*8, | E3*8, | B2*8, | . . . . . . . .' : "E2' . . B2' . . E2' . | G2' . . D3' . . G2' . | A2' . . E3' . . A2' . | C3' . . G2' . . C3' . | D3' . . . . . . .", up + by)).join(' | '), loud: 0.46, pan: -0.25 },
          ],
          close: [
            { by: 'lute', line: shift(`${PHRASE} | ${PHRASE.slice(0, -4)} E5' | E4+B4+E5*8`, by), loud: 1.15, pan: -0.55 },
            { by: 'psaltery', line: shift(`. . . ${PHRASE.slice(0, -10)} | ${PHRASE.slice(0, -4)} E5' | E5*8`, by), loud: 0.85, pan: 0.55 },
            { by: 'recorder', line: shift(`. . . . . . E5' E5' | ${PHRASE.slice(0, -4)} E5' | E5*8`, by), loud: 0.95, pan: 0 },
            { by: 'cittern', line: `${shift(bass('Am B7').replace(/ \|$/, ''), by)} | ${shift('E3+B3*8', by)}`, loud: 0.5, pan: 0.25 },
            { by: 'finger', line: `${go} | ${go} | X . . . . . . .`, loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'The road’s in a loop tonight, so it keeps catching itself up. By the third time round it’s waving. Then the harbour bridge goes up, and all three of it have to wait.',
      band: () => {
        const by = -4;
        const seats: Seat[] = [
          { by: 'pizz', up: by, loud: 1.1, pan: -0.55 },
          { by: 'xylo', up: by, loud: 0.8, pan: 0.55 },
          { by: 'clarinet', up: by, loud: 0.8, pan: 0 },
        ];
        const oom = (chords: string) => comp(chords, "b' . x' b' . f' x' . |", { mid: 'B3', low: 'E2', size: 2 }).replace(/ \|$/, '');
        const chain = (up: number) => `${shift(oom('Em G Am C'), up + by)} | ${shift('D3', up + by)}' ${rest(7)}`;
        const go = 'X . x x X . x x';
        const run = `${again(`${go} |`, 4)} X . . . . . . .`;
        const bridge = (up: number) => shift(`E5*4, B4*4, | E5*4, B4*4, | E5*4, B4*4, | E5*4, B4*4, | ${rest(8)}`, up + by);
        return {
          step: 0.142,
          bar: 8,
          beat: 4,
          open: [
            ...three(seats, [OFF], 1.05),
            { by: 'sunk', line: chain(0), loud: 0.6, pan: 0.2 },
            { by: 'box', line: run, loud: 0.42 },
          ],
          body: [
            ...three(seats, CHAINS, 0.85),
            { by: 'sunk', line: KEYS.map((up, i) => (STOPPED[i] ? `${shift('E2+B2*16, | E2+B2*16,', up + by)} | ${rest(8)}` : chain(up))).join(' | '), loud: 0.5, pan: 0.2 },
            { by: 'bassClarinet', line: KEYS.map((up, i) => (STOPPED[i] ? rest(40) : shift("E2' . . B2' . . E2' . | G2' . . D3' . . G2' . | A2' . . E3' . . A2' . | C3' . . G2' . . C3' . | D3' . . . . . . .", up + by))).join(' | '), loud: 0.5, pan: -0.25 },
            { by: 'box', line: STOPPED.map((stopped) => (stopped ? `${rest(32)} | ${go}` : run)).join(' | '), loud: 0.34 },
            { by: 'buoy', line: KEYS.map((up, i) => (STOPPED[i] ? bridge(up) : rest(40))).join(' | '), loud: 0.42, pan: 0.4 },
          ],
          close: [
            { by: 'pizz', line: shift(`${PHRASE} | ${PHRASE.slice(0, -4)} E5' | E4+B4+E5*8`, by), loud: 1.1, pan: -0.55 },
            { by: 'xylo', line: shift(`. . . ${PHRASE.slice(0, -10)} | ${PHRASE.slice(0, -4)} E5' | E5*8`, by), loud: 0.8, pan: 0.55 },
            { by: 'clarinet', line: shift(`. . . . . . E5' E5' | ${PHRASE.slice(0, -4)} E5' | E5*8`, by), loud: 0.8, pan: 0 },
            { by: 'sunk', line: `${shift(oom('Am B7'), by)} | ${shift('E2+B2+E3+B3*8', by)}`, loud: 0.62, pan: 0.2 },
            { by: 'box', line: `${go} | ${go} | X . . . . . . .`, loud: 0.42 },
          ],
        };
      },
    },
  },
};
