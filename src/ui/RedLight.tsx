import { type CSSProperties, useLayoutEffect } from 'react';
import { INK } from '../art/kit.tsx';
import { Face } from '../art/portraits.tsx';
import type { DriverId, FormId } from '../game/types.ts';
import { RED_LIGHT } from '../sound/cues.ts';
import { turnRed } from './lights.ts';

/**
 * What the whole city sees when somebody loses their temper: an eclipse, until you look twice. It's one layer that
 * fades in over the streets and out again, and the way there, the signs and the cars are all on top of it. The taxi and
 * the clock wait until it's gone.
 */

interface Shape {
  width: number;
  height: number;
}

/** Where your face hangs down to, in the middle of the top. The light's behind it. */
const TOP = 46;
/** How far above the middle of the car the light stops. */
const CLEAR = 30;

/** Where the red one goes and how big it is, in CSS pixels. The car's always in the same place, and it's under the light. */
function lampIn({ width, height }: Shape) {
  const under = (height + 90) / 2 - CLEAR;
  const r = Math.min((under - TOP) / 2, width * 0.38);
  return { x: width / 2, y: under - r, r };
}

const { starts, eyes, amber, fades, lasts } = RED_LIGHT;
const TIMES = {
  '--red-starts': `${starts}s`,
  '--red-eyes': `${starts + eyes[0]}s`,
  '--red-eyes-go': `${starts + eyes[1]}s`,
  '--red-amber': `${starts + amber}s`,
  '--red-fades': `${starts + fades}s`,
  '--red-fade': `${lasts - fades}s`,
} as CSSProperties;

/** One of the lights, with the hood that's over it. That's what takes the bite out of it. */
function Lamp({ y, r, color, glow }: { y: number; r: number; color: string; glow: string }) {
  return (
    <g transform={`translate(0 ${y})`} clipPath="url(#red-light-lens)">
      <g mask="url(#red-light-lit)">
        <circle r={r} fill={color} />
        <circle r={r} fill="url(#red-light-glass)" />
        <circle cy={r * 0.1} r={r * 0.97} fill="none" stroke={glow} strokeWidth={r * 0.05} />
      </g>
      <circle cy={-r * 0.3} r={r * 1.02} fill="#12020a" opacity={0.88} />
    </g>
  );
}

export function RedLight({ shape }: { shape: Shape }) {
  // Before the next frame, or the taxi gets a bit further first.
  useLayoutEffect(() => turnRed(), []);
  const { x, y, r } = lampIn(shape);
  const side = r * 1.22;
  const apart = r * 2.3;
  const paper = { viewBox: `${-x} ${-y} ${shape.width} ${shape.height}` };
  return (
    <div className="red-light" style={{ ...TIMES, '--red-x': `${x}px`, '--red-y': `${y}px`, '--red-r': `${r}px` } as CSSProperties}>
      <svg {...paper}>
        <defs>
          <clipPath id="red-light-lens">
            <circle r={r} />
          </clipPath>
          {/* Nothing under the hood, because you can see the city through that. */}
          <mask id="red-light-lit">
            <circle r={r} fill="#fff" />
            <circle cy={-r * 0.3} r={r * 1.02} fill="#000" />
          </mask>
          {/* The bumps that every one of them has. */}
          <pattern id="red-light-glass" width={r / 7} height={r / 7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx={r / 14} cy={r / 14} r={r / 24} fill="#fff" opacity={0.22} />
          </pattern>
        </defs>
        <Lamp y={0} r={r} color="#ff2a1c" glow="#ffb199" />
      </svg>
      {/* It's about to change, and that's when you can see what it is. */}
      <svg {...paper} className="red-light-amber">
        <path
          d={`M${-side} ${-side * 2}V${apart * 3}H${side}V${-side * 2}zM${r} 0A${r} ${r} 0 1 0 ${-r} 0A${r} ${r} 0 1 0 ${r} 0zM${r} ${apart}A${r} ${r} 0 1 0 ${-r} ${apart}A${r} ${r} 0 1 0 ${r} ${apart}z`}
          fill="#12020a"
          fillOpacity={0.6}
          fillRule="evenodd"
          stroke="#8a1226"
          strokeWidth={r * 0.035}
        />
        <Lamp y={apart} r={r} color="#ffae00" glow="#ffe9a8" />
      </svg>
    </div>
  );
}

/** Whoever's done it, from one side of the map to the other, and gone again. */
export const CutIn = ({ id, form }: { id: DriverId; form: FormId }) => (
  <div className="cut-in" aria-hidden="true" style={TIMES}>
    <svg viewBox="22 38 76 38" stroke={INK}>
      <Face id={id} mood="bad" forms={[form]} />
    </svg>
  </div>
);
