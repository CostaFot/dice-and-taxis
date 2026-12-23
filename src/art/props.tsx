import type { ReactNode } from 'react';
import { INK, Ink } from './kit.tsx';

/** Reusable bits of street. Everything stands on y = 0 and is placed with x, y and s. */

export function At({ x, y, s = 1, flip, turn = 0, children }: { x: number; y: number; s?: number; flip?: boolean; turn?: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${turn})`}>{children}</g>;
}

/** An outlined arm, leg, pole or neck. */
export function Limb({ d, color, width = 6, edge = 2.6 }: { d: string; color: string; width?: number; edge?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={width + edge * 2} />
      <path d={d} stroke={color} strokeWidth={width} />
    </g>
  );
}

export type Look = 'calm' | 'happy' | 'angry' | 'flat' | 'dead' | 'worried';

const ARMS = {
  down: ['M-12-41q-7 9-5 19', 'M12-41q7 9 5 19'],
  up: ['M-12-41q-10-10-9-27', 'M12-41q10-10 9-27'],
  wave: ['M-12-41q-7 9-5 19', 'M12-41q14-6 13-27'],
  hips: ['M-12-41q-12 9 0 17', 'M12-41q12 9 0 17'],
  out: ['M-11-41h-24', 'M9-41h-24'],
  hold: ['M-12-41q-3 14 8 12', 'M12-41q3 14-8 12'],
  shake: ['M-12-41q-7 9-5 19', 'M12-41q13 0 11-20'],
} as const;

const HANDS = {
  down: [[-17, -21], [17, -21]],
  up: [[-21, -70], [21, -70]],
  wave: [[-17, -21], [25, -70]],
  hips: [[-12, -23], [12, -23]],
  out: [[-37, -41], [-17, -41]],
  hold: [[-3, -28], [3, -28]],
  shake: [[-17, -21], [23, -63]],
} as const;

export function Person({
  x = 0,
  y = 0,
  s = 1,
  flip,
  skin = '#F1BF98',
  top = '#2E8BFF',
  legs = '#4A2B3A',
  arms = 'down',
  look = 'calm',
  behind,
  children,
}: {
  x?: number;
  y?: number;
  s?: number;
  flip?: boolean;
  skin?: string;
  top?: string;
  legs?: string;
  arms?: keyof typeof ARMS;
  look?: Look;
  behind?: ReactNode;
  children?: ReactNode;
}) {
  const hands = HANDS[arms];
  const [left, right] = ARMS[arms];
  return (
    <At x={x} y={y} s={s} flip={flip}>
      <Ink width={2.6}>
        {behind}
        <Limb d="M-6-20v15" color={legs} width={7} />
        <Limb d="M6-20v15" color={legs} width={7} />
        <path d="M-13 0c0-6 10-6 11 0zM2 0c1-6 11-6 11 0z" fill={INK} />
        <path d="M-14-22c-2-18 2-27 14-27s16 9 14 27c-4 5-24 5-28 0z" fill={top} />
        <circle cx={0} cy={-61} r={13} fill={skin} />
        <Expression look={look} />
        <Limb d={left} color={top} />
        <Limb d={right} color={top} />
        {hands.map(([hx, hy]) => (
          <circle key={`${hx}${hy}`} cx={hx} cy={hy} r={4.2} fill={skin} strokeWidth={2.4} />
        ))}
        {children}
      </Ink>
    </At>
  );
}

function Expression({ look }: { look: Look }) {
  const dots = (
    <g fill={INK} stroke="none">
      <circle cx={-4.5} cy={-62} r={1.8} />
      <circle cx={4.5} cy={-62} r={1.8} />
    </g>
  );
  switch (look) {
    case 'happy':
      return (
        <g strokeWidth={2.2}>
          <path d="M-7-61q2.5-4 5 0M2-61q2.5-4 5 0" />
          <path d="M-5-57h10q-1 5-5 5t-5-5z" fill="var(--maroon)" />
        </g>
      );
    case 'angry':
      return (
        <g strokeWidth={2.4}>
          {dots}
          <path d="M-9-68l6 3M9-68l-6 3" />
          <ellipse cx={0} cy={-54} rx={4.5} ry={3.5} fill="var(--maroon)" />
        </g>
      );
    case 'dead':
      return (
        <g strokeWidth={2.2}>
          <circle cx={-5} cy={-62} r={3.6} fill="#FFF" />
          <circle cx={5} cy={-63} r={2.6} fill="#FFF" />
          <circle cx={-5} cy={-62} r={1} fill={INK} stroke="none" />
          <circle cx={5} cy={-63} r={1} fill={INK} stroke="none" />
          <path d="M-5-54l2 2 2-2 2 2 2-2 2 2" />
        </g>
      );
    case 'worried':
      return (
        <g strokeWidth={2.2}>
          {dots}
          <path d="M-8-67l5-2M8-67l-5-2M-3-54q3-3 6 0" />
        </g>
      );
    case 'flat':
      return (
        <g strokeWidth={2.2}>
          {dots}
          <path d="M-4-55h8" />
        </g>
      );
    default:
      return (
        <g strokeWidth={2.2}>
          {dots}
          <path d="M-4-56q4 3 8 0" />
        </g>
      );
  }
}

export const Cone = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.6}>
      <path d="M-8-4l6-26h4l6 26z" fill="var(--orange)" />
      <path d="M-5.5-15h11l1.2 5h-13.4z" fill="#FFF" strokeWidth={2} />
      <path d="M-13-4h26v4h-26z" fill="var(--orange)" />
    </Ink>
  </At>
);

export function Goose({ x, y, s = 1, flip, look = 'cross' }: { x: number; y: number; s?: number; flip?: boolean; look?: 'cross' | 'calm' }) {
  return (
    <At x={x} y={y} s={s} flip={flip}>
      <Ink width={2.6}>
        <path d="M-4-8v7l-5 2M7-8v7l-5 2" stroke="var(--orange)" strokeWidth={3.4} />
        <path d="M-15-30c-2 14 4 23 17 23 15 0 23-9 27-23-8 3-12-1-20-3-5-1-8 1-9 1 0-9 5-15 3-24-2-8-12-9-16-3-3 5-1 9-1 13 0 6 0 9-1 16z" fill="#FFF" />
        <path d="M-16-55l-13 4 12 4z" fill="var(--orange)" />
        <path d="M2-22c4 6 14 6 19-1" />
        <circle cx={-9} cy={-55} r={1.9} fill={INK} stroke="none" />
        {look === 'cross' && <path d="M-14-60l7 2" />}
      </Ink>
    </At>
  );
}

/** A car from behind or in front. */
export function Car({
  x,
  y,
  s = 1,
  color = 'var(--flame)',
  front,
  roof,
}: {
  x: number;
  y: number;
  s?: number;
  color?: string;
  front?: boolean;
  roof?: ReactNode;
}) {
  return (
    <At x={x} y={y} s={s}>
      <Ink width={2.6}>
        <path d="M-26-6h12v6h-12zM14-6h12v6H14z" fill={INK} />
        <path d="M-22-28l6-18c1-4 31-4 32 0l6 18z" fill={color} />
        <path d="M-16-29l4-13h24l4 13z" fill="#BDEBFF" />
        <path d="M-30-22c0-6 4-8 8-8h44c4 0 8 2 8 8v17h-60z" fill={color} />
        <circle cx={-22} cy={-17} r={4.5} fill={front ? '#FFF199' : 'var(--flame)'} />
        <circle cx={22} cy={-17} r={4.5} fill={front ? '#FFF199' : 'var(--flame)'} />
        <path d="M-10-16h20v7h-20z" fill="#FFF" strokeWidth={2} />
        {roof}
      </Ink>
    </At>
  );
}

export const Lamp = ({ x, y, s = 1, lit }: { x: number; y: number; s?: number; lit?: boolean }) => (
  <At x={x} y={y} s={s}>
    <Limb d="M0 0v-88q0-10 14-10" color="var(--tarmac)" width={4} edge={2.2} />
    <Ink width={2.6}>
      <path d="M8-100h16l4 9H4z" fill={lit ? '#FFE45C' : '#E4DBDE'} />
    </Ink>
  </At>
);

/** A board on a post, for whatever needs saying. */
export function Board({
  x,
  y,
  s = 1,
  w = 60,
  h = 26,
  fill = '#FFF',
  ink = INK,
  lines,
  size = 10,
  post = 40,
}: {
  x: number;
  y: number;
  s?: number;
  w?: number;
  h?: number;
  fill?: string;
  ink?: string;
  lines: readonly string[];
  size?: number;
  post?: number;
}) {
  return (
    <At x={x} y={y} s={s}>
      {post > 0 && <Limb d={`M0 0v${-post}`} color="var(--steel)" width={3.5} edge={2.2} />}
      <Ink width={2.6}>
        <rect x={-w / 2} y={-post - h} width={w} height={h} rx={3} fill={fill} />
      </Ink>
      <Words x={0} y={-post - h / 2} size={size} fill={ink} lines={lines} />
    </At>
  );
}

export function Words({
  x,
  y,
  size = 10,
  fill = INK,
  lines,
  weight = 900,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  lines: readonly string[];
  weight?: number;
}) {
  const gap = size * 1.05;
  return (
    <g fill={fill} stroke="none" fontFamily="var(--display)" fontWeight={weight} fontSize={size} textAnchor="middle">
      {lines.map((line, i) => (
        <text key={line} x={x} y={y + size * 0.36 + (i - (lines.length - 1) / 2) * gap}>
          {line}
        </text>
      ))}
    </g>
  );
}

export function Suitcase({ x, y, s = 1, color = 'var(--flame)', turn = 0 }: { x: number; y: number; s?: number; color?: string; turn?: number }) {
  return (
    <At x={x} y={y} s={s} turn={turn}>
      <Ink width={2.6}>
        <path d="M-6-26v-5h12v5" strokeWidth={3} />
        <rect x={-17} y={-26} width={34} height={26} rx={4} fill={color} />
        <path d="M-9-26v26M9-26v26" stroke="#FFF" strokeWidth={2.4} />
      </Ink>
    </At>
  );
}

export const Smoke = ({ children }: { children: ReactNode }) => <g className="smoke">{children}</g>;
