import { useEffect, useState } from 'react';
import { INK } from './kit.tsx';

const PIPS: Record<number, readonly (readonly [number, number])[]> = {
  1: [[0, 0]],
  2: [[-6.5, -6.5], [6.5, 6.5]],
  3: [[-7, -7], [0, 0], [7, 7]],
  4: [[-6.5, -6.5], [6.5, -6.5], [-6.5, 6.5], [6.5, 6.5]],
  5: [[-7, -7], [7, -7], [0, 0], [-7, 7], [7, 7]],
  6: [[-6.5, -7.5], [-6.5, 0], [-6.5, 7.5], [6.5, -7.5], [6.5, 0], [6.5, 7.5]],
};

/** A rounded square with a fluffy edge. */
export const FUR = (() => {
  const half = 15;
  const corner = 6;
  const points: [number, number][] = [];
  const flat = half - corner;
  const along = [-flat, -flat / 3, flat / 3, flat];
  for (const t of along) points.push([t, -half]);
  points.push([half - corner * 0.29, -half + corner * 0.29]);
  for (const t of along) points.push([half, t]);
  points.push([half - corner * 0.29, half - corner * 0.29]);
  for (const t of along) points.push([-t, half]);
  points.push([-half + corner * 0.29, half - corner * 0.29]);
  for (const t of along) points.push([-half, -t]);
  points.push([-half + corner * 0.29, -half + corner * 0.29]);
  const [first] = points as [[number, number]];
  return `M${first[0]} ${first[1]}${[...points.slice(1), first].map(([x, y]) => `A3.3 3.3 0 0 1 ${x} ${y}`).join('')}z`;
})();

export const isDark = (hex: string): boolean => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.3 + g * 0.59 + b * 0.11 < 105;
};

/** One fuzzy die, 40 × 40 around its middle. */
export function Die({ value, color, faded }: { value: number; color: string; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.45 : 1}>
      <path d={FUR} fill={color} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M-11 13.5q11 3 22 0Q14.5 11 14 0q-3 9-9 11t-16 2.5z" fill={INK} opacity={0.14} />
      <g fill={isDark(color) ? '#fff' : INK}>
        {(PIPS[value] ?? []).map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r={value === 1 ? 4 : 2.9} />
        ))}
      </g>
    </g>
  );
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Shows other faces while `rolling`, then the real one. */
export function useTumble(faces: readonly number[], rolling: boolean): number[] {
  const [shown, setShown] = useState<number[]>([...faces]);
  const key = faces.join();
  useEffect(() => {
    if (!rolling || reducedMotion()) {
      setShown(key.split(',').map(Number));
      return;
    }
    const spin = setInterval(() => setShown((now) => now.map((face) => (((face + Math.floor(Math.random() * 5)) % 6) + 1))), 85);
    return () => clearInterval(spin);
  }, [rolling, key]);
  return shown;
}

/** The driver's dice, hanging from the mirror. They're the ones that roll. */
export function HangingDice({
  x,
  y,
  color,
  faces,
  kept,
  rolling,
}: {
  x: number;
  y: number;
  color: string;
  faces: readonly number[];
  kept?: readonly number[];
  rolling: boolean;
}) {
  const shown = useTumble(faces, rolling);
  const spread = faces.length === 3 ? [-43, 0, 43] : [-22, 22];
  return (
    <g transform={`translate(${x} ${y})`} className={rolling ? 'dice dice-rolling' : 'dice'}>
      {spread.map((at, i) => {
        const drop = 32 + (i % 2) * 6;
        const out = kept !== undefined && !kept.includes(i) && !rolling;
        return (
          <g key={at} className="dice-string" style={{ animationDelay: `${i * -0.7}s` }}>
            <path d={`M0 0Q${at * 0.7} ${drop * 0.3} ${at} ${drop - 14}`} fill="none" stroke={INK} strokeWidth={2.4} />
            <g transform={`translate(${at} ${drop + 4})`}>
              <g className="dice-die" style={{ animationDelay: `${i * -0.13}s` }}>
                <Die value={shown[i] ?? 1} color={color} faded={out} />
              </g>
            </g>
          </g>
        );
      })}
    </g>
  );
}
