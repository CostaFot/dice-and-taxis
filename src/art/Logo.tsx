import { Die, Hanging, useKnock } from './Dice.tsx';
import { INK } from './kit.tsx';

/** The left one, then the right one. */
const DICE = [
  { side: -1, string: 'M-8-2Q-24 6-26 20', at: 'translate(-26 38) rotate(-9) scale(1.12)', value: 3, color: '#FF2E7E', delay: undefined },
  { side: 1, string: 'M8-2Q26 4 26 16', at: 'translate(26 34) rotate(7) scale(1.12)', value: 5, color: '#FFFBF0', delay: '-.8s' },
];

interface LogoProps {
  className?: string;
  /** When somebody taps one of the dice. They only hang there without it. */
  onKnock?: () => void;
}

/** A taxi's roof sign with fuzzy dice hanging off it. It reads as a taxi whatever is written on it. */
export function Logo({ className, onKnock }: LogoProps) {
  const [knock, tap, area] = useKnock(onKnock);
  return (
    <svg className={className} viewBox="0 0 340 200" role="img" aria-label="Get in the Fkin Taxi">
      <defs>
        <pattern id="logo-check" width={18} height={18} patternUnits="userSpaceOnUse" x={8} y={120}>
          <path d="M0 0h9v9H0zM9 9h9v9H9z" fill={INK} />
        </pattern>
      </defs>
      <g transform="translate(170 136)" className="dice">
        {DICE.map(({ side, string, at, value, color, delay }, i) => (
          <Hanging key={side} i={i} knock={knock} side={side} delay={delay} string={<path d={string} fill="none" stroke={INK} strokeWidth={3} />}>
            <g transform={at}>
              <Die value={value} color={color} />
            </g>
          </Hanging>
        ))}
        {/* Bigger than they are, and they swing. The change log's right up against the pink one, so that's as far as it goes. */}
        <g ref={area}>
          {onKnock && DICE.map(({ side }, die) => <rect key={side} className="die-hit" x={side < 0 ? -50 : 0} y={0} width={side < 0 ? 50 : 60} height={70} onPointerDown={() => tap(die)} />)}
        </g>
      </g>
      <path d="M31 5h278q9 0 12 9l14 116q2 10-8 10H13q-10 0-8-10L19 14q3-9 12-9z" fill="var(--cab)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* Starts a hair inside the first row, or the edge of the pattern shows as a line. */}
      <path d="M7.4 120.4h325.2l1.4 10.6q1 6-5 6H11.1q-6 0-5-6z" fill="url(#logo-check)" />
      <text fontFamily="var(--display)" fontStyle="italic" fontWeight={800} fontSize={60} textAnchor="middle" fill={INK}>
        <tspan x={169} y={59.4}>
          Get in the
        </tspan>
        <tspan x={169} y={111.6}>
          Fkin Taxi
        </tspan>
      </text>
    </svg>
  );
}
