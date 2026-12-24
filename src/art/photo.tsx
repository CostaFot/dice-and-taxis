import type { ReactNode } from 'react';
import type { BackdropId, Light } from './backdrops.tsx';
import { INK, Ink } from './kit.tsx';
import { At } from './props.tsx';

/**
 * Whatever they used instead of you. One picture for each appointment, for the front page on a day
 * you missed it. The same size as a scene, and the top right is where your own photo goes.
 */
export interface PressArt {
  /** Somewhere outdoors, or a room of its own: the wall and the floor. */
  back: BackdropId | readonly [wall: string, floor: string];
  draw: (props: { light: Light }) => ReactNode;
}

export const Eye = ({ x, y, r = 4.6, look = 0 }: { x: number; y: number; r?: number; look?: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#FFF" strokeWidth={2} />
    <circle cx={x + look} cy={y} r={r * 0.45} fill={INK} stroke="none" />
  </>
);

export const Twinkle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.2}>
      <path d="M0-15l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#FFF199" />
    </Ink>
  </At>
);

export const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.6}>
      <path d="M0 11C-18-1-12-14-4-12q4 1 4 5 0-4 4-5c8-2 14 11-4 23z" fill="var(--pink)" />
    </Ink>
  </At>
);
