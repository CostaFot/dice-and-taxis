import { useEffect, useRef, useState } from 'react';
import { type Move, type Noise, poked, type Reaction } from '../game/poke.ts';
import type { Expression } from '../game/types.ts';
import { play } from '../sound/desk.ts';

/** Milliseconds a face is pulled for, and how long a blink takes. */
const HELD = 950;
const BLINK = 260;
/** Leave them alone for this long and they've forgotten about it. */
const FORGIVEN = 4000;
/** At least this long between one noise and the next, so there's only ever one. And most pokes don't get one. */
const QUIET = 1500;
const HEARD = 0.35;

const NOISES: Record<Noise, number> = { hm: 0, huff: 1, heh: 2 };

export interface Poked {
  /** A different one each time, so that it starts again. */
  n: number;
  face: Expression;
  move: Move;
  /** The face they had on. If that changes, something's happened, and it matters more than this. */
  over: Expression;
  /** Whether they're still pulling it. */
  held: boolean;
}

/** What poking the player does, given what their face is up to. A new poke takes over from the last one. */
export function usePoke(face: Expression): [now: Poked | null, poke: () => void] {
  const [now, setNow] = useState<Poked | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const before = useRef<{ n: number; nth: number; at: number; noise: number; last?: Reaction }>({ n: 0, nth: 0, at: -Infinity, noise: -Infinity });
  useEffect(() => () => clearTimeout(timer.current), []);
  const poke = () => {
    const { current: was } = before;
    const at = performance.now();
    const nth = at - was.at < FORGIVEN ? was.nth + 1 : 1;
    const last = poked(face, nth, was.last, Math.random);
    const [pulled, move, noise] = last;
    const heard = at - was.noise > QUIET && Math.random() < HEARD;
    if (heard) play([{ play: 'poke', n: NOISES[noise] }]);
    before.current = { n: was.n + 1, nth, at, noise: heard ? at : was.noise, last };
    setNow({ n: was.n + 1, face: pulled, move, over: face, held: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNow((it) => it && { ...it, held: false }), pulled === 'blink' ? BLINK : HELD);
  };
  return [now?.over === face ? now : null, poke];
}
