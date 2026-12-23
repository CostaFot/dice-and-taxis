import { Die } from './Dice.tsx';
import { INK } from './kit.tsx';

/** The ampersand is the mirror, so the dice hang from it. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 330 118" role="img" aria-label="Dice & Taxis">
      <g fontFamily="'Overpass Variable', sans-serif" fontWeight={900} fill="currentColor" letterSpacing={-2.5}>
        <text x={4} y={56} fontSize={62}>
          Dice
        </text>
        <text x={326} y={56} fontSize={62} textAnchor="end">
          Taxis
        </text>
      </g>
      <g fontFamily="'Overpass Variable', sans-serif" fontWeight={900}>
        <text x={156} y={63} fontSize={74} textAnchor="middle" fill="#FF4F81" stroke={INK} strokeWidth={7} strokeLinejoin="round" paintOrder="stroke">
          &amp;
        </text>
      </g>
      <g transform="translate(150 60)" className="dice">
        <g className="dice-string">
          <path d="M0 0Q-14 10-20 22" fill="none" stroke={INK} strokeWidth={2.6} />
          <g transform="translate(-20 37) rotate(-9)">
            <Die value={3} color="#FFC93C" />
          </g>
        </g>
        <g className="dice-string" style={{ animationDelay: '-.8s' }}>
          <path d="M8 0Q24 8 24 20" fill="none" stroke={INK} strokeWidth={2.6} />
          <g transform="translate(24 35) rotate(7)">
            <Die value={5} color="#35C9B0" />
          </g>
        </g>
      </g>
    </svg>
  );
}
