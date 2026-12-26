import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, Eyes, INK, Ink, Mouth } from '../kit.tsx';

/** The first of the Movie pack. How a portrait works is in `../portraits.tsx`. */

const ORANGE = '#FF6B1A';
const MAT = '#2F6BD8';
const HAIR = '#C9B9A6';
const SKIN = '#E3A97F';
const SOOT = '#4A3A33';

/** One flame, standing on `x`, `y`. */
const Flame = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M0 0C-14-4-13-18-5-26q0 9 5 9C-4-27 2-35 8-41q-2 13 6 20 8 9 2 16-5 6-16 5z" fill="#FFC53D" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M1-2q-8-2-5-11 3 5 6 3-1-8 4-13 0 8 5 11 3 9-10 10z" fill={ORANGE} />
  </g>
);

const Val: Drawing = ({ mood, forms }) => {
  const alight = forms.includes('alight');
  return (
    <>
      {alight && (
        <>
          <Flame x={22} y={80} size={1.1} />
          <Flame x={98} y={76} size={1.25} />
        </>
      )}
      {/* The jacket, with a crash-mat stripe down the middle. */}
      <path d="M20 122q2-28 26-32h28q24 4 26 32z" fill={ORANGE} stroke={INK} strokeWidth={3.5} />
      <path d="M54 91h12v31H54z" fill={MAT} stroke={INK} strokeWidth={3} />
      <path d="M36 62q-4-40 24-40t24 40q0 30-24 30T36 62z" fill={SKIN} stroke={INK} strokeWidth={3.5} />
      {/* Short, and sticking up at the back from the last window. */}
      <path d="M34 62q-9-46 28-45 10-9 17-4-4 3-3 6 16 8 10 43-4-14-9-20-18 9-37 1-4 7-6 19z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <Ink width={3}>
        <Eyes mood={mood} y={60} gap={11} />
        <Mouth mood={mood} y={76} />
      </Ink>
      {/* Goggles, as far as anybody knows. They're her glasses, and only her dossier says so. */}
      <path d="M36 55q-6 1-6 6M84 55q6 1 6 6" fill="none" stroke={MAT} strokeWidth={8} />
      <g fill={MAT} fillOpacity={0.25} stroke={MAT} strokeWidth={6.5}>
        <rect x={37} y={49} width={21} height={21} rx={9} />
        <rect x={62} y={49} width={21} height={21} rx={9} />
      </g>
      <Ink width={2.5}>
        <rect x={34} y={46} width={27} height={27} rx={12} />
        <rect x={59} y={46} width={27} height={27} rx={12} />
      </Ink>
      <Cheeks y={72} />
      {alight && (
        <>
          <g fill={SOOT} opacity={0.55}>
            <ellipse cx={45} cy={74} rx={6} ry={4} />
            <ellipse cx={74} cy={38} rx={8} ry={4.5} />
            <ellipse cx={36} cy={105} rx={7} ry={6} />
          </g>
          <Flame x={62} y={20} size={0.55} />
        </>
      )}
    </>
  );
};

export const MOVIE_ART = { val: Val } satisfies Partial<Record<DriverId, Drawing>>;
