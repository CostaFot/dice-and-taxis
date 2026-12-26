import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, Eyes, INK, Ink, Mouth } from '../kit.tsx';

/** The Movie pack. How a portrait works is in `../portraits.tsx`. */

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

/** Shower cap, and a dressing gown that's tied up to the chin. */
const Shelley: Drawing = ({ mood }) => (
  <Ink>
    <path d="M18 124q2-32 30-35h24q28 3 30 35z" fill="#3FC7C0" />
    <path d="M44 90l16 26 16-26-6-3-10 13-10-13z" fill="#FFF" />
    <path d="M36 62q0-32 24-32t24 32q0 30-24 30T36 62z" fill="#F0C3A0" />
    <Eyes mood={mood} y={62} gap={11} />
    <Mouth mood={mood} y={79} />
    <Cheeks y={73} />
    <path d="M30 50C24 14 96 14 90 50q-7 5-12-1-6 6-12 0-6 6-12 0-6 6-12 0-6 6-12 1z" fill="#FFD93D" />
    <circle cx={46} cy={32} r={3} fill="#FFF" stroke="none" />
    <circle cx={66} cy={26} r={3} fill="#FFF" stroke="none" />
    <circle cx={76} cy={39} r={3} fill="#FFF" stroke="none" />
  </Ink>
);

/** Sunglasses, a huge smile and a sunset behind him. Broken bones don't stop the smile. */
const Dash: Drawing = ({ mood, forms }) => {
  const tripped = forms.includes('tripped');
  return (
    <>
      <path d="M18 66a42 42 0 0 1 84 0z" fill="#FF8A3D" opacity={0.55} />
      <Ink>
        <path d="M16 124q4-30 30-34h28q26 4 30 34z" fill="#F4F4EE" />
        <path d="M50 92l10 18 10-18z" fill="#FF8A3D" />
        <path d="M37 58q0-32 23-32t23 32q0 32-23 32T37 58z" fill="#C98B62" />
        <path d="M35 52C28 18 62 8 82 22q10 8 4 32-4-18-16-20-14 8-35 18z" fill="#3A2418" />
        <g fill="#241C2E">
          <path d="M39 52h19q1 15-10 15t-9-15zM62 52h19q0 15-9 15t-10-15z" />
        </g>
        <path d="M58 55h4" />
        {/* All his teeth, whatever's happened. */}
        <path d={mood === 'bad' && !tripped ? 'M49 77q11 7 22 0z' : 'M45 73q15 21 30 0z'} fill="#FFF" />
        {tripped && (
          <>
            <path d="M42 36l18-10 4 7-18 10z" fill="#FFF" />
            <path d="M84 122L70 96l10-6 18 24z" fill="#FFF" />
            <path d="M75 100l10-6M81 110l10-6" />
          </>
        )}
      </Ink>
    </>
  );
};

/** A boiler suit with a number on it, and he's ever so sorry. */
const Colin: Drawing = ({ mood }) => (
  <Ink>
    <path d="M18 124q2-30 28-34h28q26 4 28 34z" fill="#8C9093" />
    <path d="M60 94v30" />
    <path d="M68 102h18v16H68z" fill="#F5D000" />
    <path d="M79 105l-7 7h10m-3-4v8" strokeWidth={2.4} />
    <path d="M37 60q0-33 23-33t23 33q0 32-23 32T37 60z" fill="#EBB894" />
    <path d="M37 50q0-26 23-26t23 26q-6-10-14-10-20 0-32 10z" fill="#8A5A34" />
    <Eyes mood={mood} y={60} gap={11} />
    <path d="M42 51q6-5 13-1M65 50q7-4 13 1" fill="none" strokeWidth={2.8} />
    <Mouth mood={mood} y={78} w={11} />
    <Cheeks y={71} />
  </Ink>
);

/** A premiere frock, a headscarf and dark glasses. Nobody's looked twice. */
const Ruby: Drawing = ({ mood }) => (
  <Ink>
    <path d="M22 124q4-28 24-34l14 10 14-10q20 6 24 34z" fill="#E8799B" />
    <path d="M26 66C18 22 44 10 60 10s42 12 34 56l-6 26H32z" fill="#E6C77A" />
    <path d="M38 58q0-28 22-28t22 28q0 31-22 31T38 58z" fill="#D89A74" />
    <path d="M30 60C22 24 46 14 60 14s38 10 30 46q-10-24-30-24T30 60z" fill="#C9355F" />
    <path d="M54 92l6 10 6-10" fill="none" />
    <g fill="#241C2E">
      <rect x={39} y={52} width={19} height={14} rx={6} />
      <rect x={62} y={52} width={19} height={14} rx={6} />
    </g>
    <path d="M58 56h4" />
    <Mouth mood={mood} y={77} w={mood === 'good' ? 17 : 12} />
    <Cheeks y={72} />
    <circle cx={36} cy={76} r={3.5} fill="#FFF" strokeWidth={2} />
    <circle cx={84} cy={76} r={3.5} fill="#FFF" strokeWidth={2} />
  </Ink>
);

/** Black suit, perfect tie, and the good mug. */
const Hush: Drawing = ({ mood }) => (
  <Ink>
    <path d="M16 124q4-30 30-34h28q26 4 30 34z" fill="#2A2A30" />
    <path d="M47 90l13 24 13-24z" fill="#FFF" />
    <path d="M56 94h8l-1 6 4 18-7 6-7-6 4-18z" fill="#141416" />
    <path d="M37 56q0-31 23-31t23 31q0 36-23 36T37 56z" fill="#D7A27C" />
    <path d="M36 54q-4-32 24-32t24 32q-4-16-10-18H46q-6 4-10 18z" fill="#5B5B63" />
    <Eyes mood={mood} y={58} gap={11} />
    <path d="M42 50h14M64 50h14" strokeWidth={3.4} />
    <path d={mood === 'good' ? 'M52 77q8 4 16 0' : 'M51 78h18'} fill="none" />
    {/* It's got a chip. */}
    <path d="M84 100h22v18q0 5-5 5H89q-5 0-5-5z" fill="#C9CDD3" />
    <path d="M106 105q9 0 8 6t-8 6" fill="none" />
    <path d="M91 100l4 6 4-6" fill={INK} strokeWidth={2} />
  </Ink>
);

export const MOVIE_ART = { val: Val, shelley: Shelley, dash: Dash, colin: Colin, ruby: Ruby, hush: Hush } satisfies Partial<Record<DriverId, Drawing>>;
