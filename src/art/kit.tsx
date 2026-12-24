import type { ReactNode } from 'react';
import type { FormId } from '../game/types.ts';

/** Shared by everything drawn: one ink, thick round lines, flat colour. */
export const INK = 'var(--outline)';

export type Mood = 'calm' | 'good' | 'bad';

/** A driver, on a 120 × 120 board, in three moods and in whatever state they're in. */
export type Drawing = (props: { mood: Mood; forms: readonly FormId[] }) => ReactNode;

export function Ink({ width = 3.5, children }: { width?: number; children: ReactNode }) {
  return (
    <g fill="none" stroke={INK} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </g>
  );
}

/** Overlapping circles that share one outline: curls, perms, bushes, smoke, foam. */
export function Puff({
  dots,
  fill,
  width = 3.5,
}: {
  dots: readonly (readonly [x: number, y: number, r: number])[];
  fill: string;
  width?: number;
}) {
  return (
    <g>
      {dots.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={fill} stroke={INK} strokeWidth={width} />
      ))}
      {dots.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r - width / 2 + 0.4} fill={fill} stroke="none" />
      ))}
    </g>
  );
}

/** Eyes that change with the mood: dots, happy arcs, or wide and white. */
export function Eyes({
  mood,
  x = 60,
  y = 60,
  gap = 10,
  size = 1,
}: {
  mood: Mood;
  x?: number;
  y?: number;
  gap?: number;
  size?: number;
}) {
  const sides = [x - gap, x + gap];
  if (mood === 'good') {
    return (
      <>
        {sides.map((at) => (
          <path key={at} d={`M${at - 5 * size} ${y + 2 * size}q${5 * size} ${-8 * size} ${10 * size} 0`} />
        ))}
      </>
    );
  }
  if (mood === 'bad') {
    return (
      <>
        {sides.map((at) => (
          <g key={at}>
            <circle cx={at} cy={y} r={6.5 * size} fill="#fff" strokeWidth={2.8 * size} />
            <circle cx={at} cy={y} r={2.1 * size} fill={INK} stroke="none" />
          </g>
        ))}
      </>
    );
  }
  return (
    <g className="blink" stroke="none" fill={INK}>
      {sides.map((at) => (
        <circle key={at} cx={at} cy={y} r={3.7 * size} />
      ))}
    </g>
  );
}

/** Whites with a pupil in each, looking wherever `look` says. `lid` is how far down the lids are, 0 to 1. */
export function Gaze({
  x = 60,
  y = 60,
  gap = 11,
  r = 6,
  pupil = 2.8,
  look = [0, 0],
  lid = 0,
  skin = '#FFF',
}: {
  x?: number;
  y?: number;
  gap?: number;
  r?: number;
  pupil?: number;
  look?: readonly [number, number];
  lid?: number;
  skin?: string;
}) {
  const drop = r * (2 * lid - 1);
  const half = Math.sqrt(r * r - drop * drop);
  return (
    <>
      {[x - gap, x + gap].map((at) => (
        <g key={at} strokeWidth={2.8}>
          <circle cx={at} cy={y} r={r} fill="#FFF" stroke="none" />
          <circle cx={at + look[0]} cy={y + look[1]} r={pupil} fill={INK} stroke="none" />
          {lid > 0 && <path d={`M${at - half} ${y + drop}A${r} ${r} 0 ${drop > 0 ? 1 : 0} 1 ${at + half} ${y + drop}z`} fill={skin} />}
          <circle cx={at} cy={y} r={r} />
        </g>
      ))}
    </>
  );
}

export function Mouth({ mood, x = 60, y = 78, w = 14 }: { mood: Mood; x?: number; y?: number; w?: number }) {
  const left = x - w / 2;
  if (mood === 'good') {
    return <path d={`M${left - 1} ${y - 2}h${w + 2}q-1 ${w * 0.72} ${-(w / 2 + 1)} ${w * 0.72}t${-(w / 2 + 1)} ${-w * 0.72}z`} fill="var(--maroon)" />;
  }
  if (mood === 'bad') return <path d={`M${left} ${y + 3}q${w / 4} -6 ${w / 2} 0t${w / 2} 0`} />;
  return <path d={`M${left} ${y}q${w / 2} 5 ${w} 0`} />;
}

export const Cheeks = ({ x = 60, y = 70, gap = 17, color = '#FF6F7F' }: { x?: number; y?: number; gap?: number; color?: string }) => (
  <g fill={color} stroke="none" opacity={0.55}>
    <circle cx={x - gap} cy={y} r={5} />
    <circle cx={x + gap} cy={y} r={5} />
  </g>
);
