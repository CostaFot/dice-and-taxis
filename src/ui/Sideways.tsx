import { INK } from '../art/kit.tsx';
import { Car } from '../art/props.tsx';

/** What's on the phone until it's turned back. The game's still there underneath, and the clock's stopped. */
export const Sideways = () => (
  <div className="sideways" role="alert">
    <svg viewBox="0 0 140 140" aria-hidden="true">
      <circle cx={70} cy={70} r={67} fill="#35B8F5" stroke={INK} strokeWidth={4} />
      <ellipse cx={70} cy={112} rx={42} ry={6} fill={INK} opacity={0.3} />
      <g transform="rotate(90)">
        <Car x={74} y={-42} s={1.24} color="var(--cab)" front roof={<path d="M-10-46v-8h20v8z" fill="#FFF" />} />
      </g>
    </svg>
    <div>
      <h1>Your phone’s on its side</h1>
      <p className="lead">So is the taxi. The clock’s stopped until you turn it back.</p>
    </div>
  </div>
);
