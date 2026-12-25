import type { Expression } from './types.ts';

/**
 * What the player's face does when somebody pokes it. It's all for show: no rule knows it happened,
 * and none of it is kept. Which one it is goes by how the day's going and how often they've asked.
 */

/** What the rest of the head does at the same time. */
export type Move = 'pop' | 'nod' | 'shake' | 'hop' | 'flinch';
/** They never say anything. This is as close as it gets. */
export type Noise = 'hm' | 'huff' | 'heh';
export type Reaction = readonly [face: Expression, move: Move, noise: Noise];

type Mood = 'fine' | 'well' | 'badly' | 'scared' | 'late';

const MOODS: Record<Expression, Mood> = {
  fine: 'fine', calm: 'fine', look: 'fine', blink: 'fine', wink: 'fine', huh: 'fine', rolls: 'fine',
  glad: 'well', grin: 'well', golden: 'well',
  sour: 'badly', cross: 'badly', ouch: 'badly', out: 'badly',
  wary: 'scared', plead: 'scared', gasp: 'scared', wince: 'scared', tense: 'scared', behind: 'scared',
  panic: 'late',
};

/** The first poke, the next couple, and every one after that. */
const REACTIONS: Record<Mood, readonly [first: readonly Reaction[], again: readonly Reaction[], enough: readonly Reaction[]]> = {
  fine: [
    [['blink', 'pop', 'hm'], ['look', 'pop', 'hm'], ['look', 'nod', 'hm']],
    [['huh', 'pop', 'hm'], ['wary', 'pop', 'hm'], ['rolls', 'pop', 'huff'], ['look', 'shake', 'hm']],
    [['rolls', 'shake', 'huff'], ['cross', 'shake', 'hm'], ['glad', 'hop', 'heh'], ['sour', 'pop', 'huff']],
  ],
  well: [
    [['wink', 'hop', 'heh'], ['look', 'nod', 'hm'], ['wink', 'nod', 'heh']],
    [['glad', 'nod', 'heh'], ['grin', 'hop', 'heh'], ['huh', 'pop', 'hm'], ['wink', 'pop', 'heh']],
    [['glad', 'hop', 'heh'], ['grin', 'nod', 'heh'], ['rolls', 'pop', 'huff'], ['wink', 'hop', 'heh']],
  ],
  badly: [
    [['look', 'pop', 'huff'], ['blink', 'pop', 'huff'], ['wary', 'pop', 'hm']],
    [['rolls', 'pop', 'huff'], ['huh', 'shake', 'hm'], ['blink', 'shake', 'huff'], ['wary', 'pop', 'hm']],
    [['rolls', 'shake', 'huff'], ['wince', 'shake', 'huff'], ['wary', 'shake', 'hm'], ['huh', 'pop', 'hm']],
  ],
  scared: [
    [['look', 'flinch', 'hm'], ['gasp', 'flinch', 'hm'], ['blink', 'flinch', 'hm']],
    [['plead', 'shake', 'hm'], ['huh', 'flinch', 'hm'], ['wince', 'flinch', 'huff'], ['look', 'shake', 'hm']],
    [['cross', 'shake', 'hm'], ['wince', 'shake', 'huff'], ['rolls', 'pop', 'huff'], ['plead', 'shake', 'huff']],
  ],
  late: [
    [['look', 'flinch', 'hm'], ['rolls', 'pop', 'huff'], ['wince', 'flinch', 'hm']],
    [['cross', 'shake', 'hm'], ['rolls', 'pop', 'huff'], ['sour', 'shake', 'huff'], ['huh', 'pop', 'hm']],
    [['cross', 'shake', 'huff'], ['rolls', 'shake', 'huff'], ['wince', 'shake', 'huff'], ['sour', 'pop', 'hm']],
  ],
};

/** How many pokes in a row before they've had enough. */
export const ENOUGH = 4;

/** `nth` counts the pokes in a row, from 1. Never the face they're pulling already, nor whichever one it was last time. */
export function poked(face: Expression, nth: number, last: Reaction | undefined, random: () => number): Reaction {
  const pool = REACTIONS[MOODS[face]][nth < 2 ? 0 : nth < ENOUGH ? 1 : 2].filter((it) => it[0] !== face && it[0] !== last?.[0]);
  return pool[Math.floor(random() * pool.length)] as Reaction;
}
