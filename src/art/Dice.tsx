import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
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

/** Which of some dice was tapped last, or which way they were all swiped, and how many times either has happened. */
export interface Knock {
  die: number;
  way: -1 | 0 | 1;
  nth: number;
}

const NONE: Knock = { die: 0, way: 0, nth: 0 };

/** How far a finger has to go before it's a swipe, in pixels. */
const SWIPE = 14;

/** Calls back when a finger goes across `area`, wherever in the drawing it started. Once each way, however far it goes. */
function useSwipe(area: RefObject<SVGGElement | null>, onSwipe?: (way: -1 | 1) => void) {
  const latest = useRef(onSwipe);
  latest.current = onSwipe;
  const on = onSwipe !== undefined;
  useEffect(() => {
    const drawing = area.current?.ownerSVGElement;
    if (!on || !drawing) return;
    let from: { x: number; was: number; way: number } | null = null;
    const down = ({ clientX: x }: PointerEvent) => (from = { x, was: x, way: 0 });
    const up = () => (from = null);
    const move = ({ clientX: x, clientY: y }: PointerEvent) => {
      const box = area.current?.getBoundingClientRect();
      if (!from || !box) return;
      const { was } = from;
      from.was = x;
      const way = Math.sign(x - from.x) as -1 | 0 | 1;
      // Going back the way it came starts a new one.
      if (way === from.way) from.x = x;
      else if (way !== 0 && Math.abs(x - from.x) >= SWIPE && y > box.top && y < box.bottom && Math.max(x, was) > box.left && Math.min(x, was) < box.right) {
        from = { x, was: x, way };
        latest.current?.(way);
      }
    };
    drawing.addEventListener('pointerdown', down);
    drawing.addEventListener('pointermove', move);
    for (const over of ['pointerup', 'pointercancel', 'pointerleave'] as const) drawing.addEventListener(over, up);
    return () => {
      drawing.removeEventListener('pointerdown', down);
      drawing.removeEventListener('pointermove', move);
      for (const over of ['pointerup', 'pointercancel', 'pointerleave'] as const) drawing.removeEventListener(over, up);
    };
  }, [area, on]);
}

/** What happens to dice that are only hanging there, and `area`, which goes round the places to tap. */
export function useKnock(onKnock?: () => void): [knock: Knock, tap: (die: number) => void, area: RefObject<SVGGElement | null>] {
  const [knock, setKnock] = useState(NONE);
  const area = useRef<SVGGElement>(null);
  // It's forgotten once they can't be tapped, or it'd all happen again when they can.
  if (!onKnock && knock !== NONE) setKnock(NONE);
  const hit = (die: number, way: Knock['way']) => {
    setKnock(({ nth }) => ({ die, way, nth: nth + 1 }));
    onKnock?.();
  };
  useSwipe(area, onKnock && ((way) => hit(0, way)));
  return [knock, (die) => hit(die, 0), area];
}

/** One of them and its string, both hanging from 0, 0. The one that's tapped hops, and the rest get knocked away from it. A swipe takes them all with it. */
export function Hanging({ i, knock: { die, way, nth }, side, delay, string, children }: { i: number; knock: Knock; side: number; delay?: string; string: ReactNode; children: ReactNode }) {
  const away = Math.abs(i - die);
  const style = { '--side': way || (away === 0 ? side : Math.sign(i - die)), '--away': away } as CSSProperties;
  return (
    <g className="dice-string" style={{ animationDelay: delay }}>
      <g key={nth} className={nth === 0 ? undefined : way !== 0 ? 'die-swiped' : away === 0 ? 'die-tapped' : 'die-nudged'} style={style}>
        {string}
        <g className="die-hop">{children}</g>
      </g>
    </g>
  );
}

/** The driver's dice, hanging from the mirror. They're the ones that roll. */
export function HangingDice({
  x,
  y,
  color,
  faces,
  kept,
  rolling,
  onKnock,
}: {
  x: number;
  y: number;
  color: string;
  faces: readonly number[];
  kept?: readonly number[];
  rolling: boolean;
  /** When somebody taps one. Left out while they matter, so that nobody thinks it changes the roll. */
  onKnock?: () => void;
}) {
  const shown = useTumble(faces, rolling);
  const [knock, tap, area] = useKnock(onKnock);
  const spread = faces.length === 3 ? [-43, 0, 43] : faces.length === 1 ? [0] : [-22, 22];
  /** The outside ones have room for a finger that misses. */
  const edge = 8;
  return (
    <g transform={`translate(${x} ${y})`} className={rolling ? 'dice dice-rolling' : 'dice'}>
      {spread.map((at, i) => {
        const drop = 32 + (i % 2) * 6;
        const out = kept !== undefined && !kept.includes(i) && !rolling;
        return (
          <Hanging
            key={at}
            i={i}
            knock={knock}
            side={Math.sign(at) || 1}
            delay={`${i * -0.7}s`}
            string={<path d={`M0 0Q${at * 0.7} ${drop * 0.3} ${at} ${drop - 14}`} fill="none" stroke={INK} strokeWidth={2.4} />}
          >
            <g transform={`translate(${at} ${drop + 4})`}>
              <g className="dice-die" style={{ animationDelay: `${i * -0.13}s` }}>
                <Die value={shown[i] ?? 1} color={color} faded={out} />
              </g>
            </g>
          </Hanging>
        );
      })}
      {/* These start a little way down, because the mirror's right above them and it opens the driver's file. */}
      <g ref={area}>
        {onKnock && spread.map((at, die) => <rect key={at} className="die-hit" x={at - 22 - (at < 0 ? edge : 0)} y={10} width={44 + (at === 0 ? 0 : edge)} height={58} onPointerDown={() => tap(die)} />)}
      </g>
    </g>
  );
}
