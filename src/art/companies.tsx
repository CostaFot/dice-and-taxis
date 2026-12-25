import type { ReactNode } from 'react';
import type { CompanyId } from '../game/types.ts';
import { INK, Ink, type Mood } from './kit.tsx';

/**
 * What a taxi company puts on its doors, and whoever it's got to be the face of it. Mascots don't drive. The three
 * emblems are three different shapes, so they can be told apart when they're too small to make out.
 */

const NAVY = '#172A46';
const GOLD = '#C5A45D';
const IVORY = '#F0E7D4';
const BURGUNDY = '#8C3738';

/** A brass plaque with a crown on it. The crown's a cab: checkers round the bottom, and a light on the roof. */
const Crown = (
  <g strokeLinejoin="round">
    <path d="M8 2.5h24a5.5 5.5 0 0 0 5.5 5.5v24a5.5 5.5 0 0 0-5.5 5.5H8A5.5 5.5 0 0 0 2.5 32V8A5.5 5.5 0 0 0 8 2.5z" fill={NAVY} stroke={GOLD} strokeWidth={2.4} />
    <path d="M8.5 11.5l5.7 6L20 9.5l5.8 8 5.7-6-2 11.5h-19z" fill={GOLD} stroke={GOLD} strokeWidth={2} />
    <rect x={16.5} y={6.5} width={7} height={4.5} rx={1.5} fill={IVORY} />
    <path d="M9.5 25.2h21v7h-21z" fill={IVORY} />
    <path d="M9.5 25.2H13v3.5H9.5zM16.5 25.2H20v3.5h-3.5zM23.5 25.2H27v3.5h-3.5zM13 28.7h3.5v3.5H13zM20 28.7h3.5v3.5H20zM27 28.7h3.5v3.5H27z" fill={BURGUNDY} />
  </g>
);

const PETROL = '#172C36';
const ORANGE = '#FF653D';
const TEAL = '#42D6C5';
const WHITE = '#F4F3E9';

/** A dial leaning into the corner, and it's no longer enough dial. */
const Dial = (
  <g strokeLinejoin="round">
    <path d="M10.5 5.5h26l-7 31h-26z" fill={PETROL} stroke={TEAL} strokeWidth={2.6} />
    <path d="M9.7 29.5A9.4 9.4 0 0 1 9.8 26.5M10.4 24.7A9.4 9.4 0 0 1 13 21.3M14.6 20.2A9.4 9.4 0 0 1 20.3 19.2" fill="none" stroke={WHITE} strokeWidth={4} />
    <path d="M16.2 26.6L35.6 2.1 38 3.9 21.8 30.4A3.4 3.4 0 0 1 16.2 26.6z" fill={ORANGE} stroke={PETROL} strokeWidth={1.4} />
  </g>
);

const FOREST = '#245344';
const OLD_GOLD = '#D1A64B';
const TERRACOTTA = '#C66D49';
const PARCHMENT = '#E9DAB9';

/** A cartwheel with horns and a tail. Somebody painted it by hand, over the one their grandfather painted. */
const Wheel = (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M12 12.5C6 12 2.5 8 3.5 2c2.5 4 7 5 12 6zM23 12.5c6-.5 9.5-4.5 8.5-10.5-2.5 4-7 5-12 6z" fill={PARCHMENT} stroke={FOREST} strokeWidth={1.8} />
    <path d="M17.5 35c10 3 17.5 0 17.5-8" fill="none" stroke={OLD_GOLD} strokeWidth={3.4} />
    <path d="M35 17.5l3.5 8q-3.5 3-7 0z" fill={TERRACOTTA} stroke={TERRACOTTA} strokeWidth={1.4} />
    <circle cx={17.5} cy={22.5} r={12.5} fill={FOREST} stroke={OLD_GOLD} strokeWidth={3.4} />
    <path d="M17.5 12.5v20M8.84 17.5l17.32 10M8.84 27.5l17.32-10" stroke={PARCHMENT} strokeWidth={2.6} />
    <circle cx={17.5} cy={22.5} r={4.2} fill={TERRACOTTA} stroke={FOREST} strokeWidth={1.6} />
  </g>
);

const EMBLEMS: Record<CompanyId, ReactNode> = { crown: Crown, velocity: Dial, guild: Wheel };

export const CompanyMark = ({ id, size = 20 }: { id: CompanyId; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    {EMBLEMS[id]}
  </svg>
);

type Mascot = (props: { mood: Mood }) => ReactNode;

const FEATHER = '#A3AEC2';
const HEAD = '#6B7998';
const FOOT = '#F0787A';

/** He looks down his beak at everybody, and it's a short beak. */
function Look({ mood }: { mood: Mood }) {
  if (mood === 'good') return <path d="M51 38q5.5-8 11 0M76 38q5.5-8 11 0" />;
  const cross = mood === 'bad';
  return (
    <>
      {[56.5, 81.5].map((at) => (
        <g key={at} strokeWidth={2.8}>
          <circle cx={at} cy={36} r={6} fill="#FF9A2E" />
          <circle cx={at} cy={cross ? 36 : 38} r={cross ? 2.2 : 2.6} fill={INK} stroke="none" />
          {!cross && <path d={`M${at - 6} 36a6 6 0 0 1 12 0z`} fill={HEAD} />}
        </g>
      ))}
      {cross && <path d="M52.5 26l8 1.5M77 25.5l7-2.5" strokeWidth={3} />}
    </>
  );
}

/** Reginald has been getting people there since before you knew where there was. He's got it all written down. */
const Reginald: Mascot = ({ mood }) => (
  <Ink>
    <path d="M34 80L9 96c-5 4-2 11 4 10l32-4z" fill={HEAD} />
    <path d="M20 90l5 13" strokeWidth={2.4} />
    <g strokeWidth={8}>
      <path d="M56 106v10M81 106v10M48 116h16M73 116h16" />
      <path d="M56 106v10M81 106v10M48 116h16M73 116h16" stroke={FOOT} strokeWidth={3.4} />
    </g>
    <path d="M69 48c-26 0-43 16-43 36 0 18 16 27 43 27s43-9 43-27c0-20-17-36-43-36z" fill={FEATHER} />
    <path d="M49 64c-5 14-5 32 2 46 11 2 25 2 36 0 7-14 7-32 2-46z" fill={BURGUNDY} />
    <path d="M52 62l17 26 17-26z" fill={IVORY} />
    <path d="M69 88v22" strokeWidth={2.4} />
    <path d="M69 93h-7c-6 0-9 3-13 1" stroke={GOLD} strokeWidth={2.4} />
    <g fill={GOLD} strokeWidth={2}>
      <circle cx={69} cy={94} r={2.4} />
      <circle cx={69} cy={103} r={2.4} />
    </g>
    <path d="M49 46c-5 6-7 12-5 18 13 9 37 9 50 0 2-6 0-12-5-18z" fill="#3E9C85" />
    <path d="M44 58.5c13 8 37 8 50 0v5.5c-13 9-37 9-50 0z" fill="#9463A8" stroke="none" />
    <path d="M49 46c-5 6-7 12-5 18 13 9 37 9 50 0 2-6 0-12-5-18" />
    <path d="M69 17c-14 0-23 9-23 21 0 11 9 17 23 17s23-6 23-17c0-12-9-21-23-21z" fill={HEAD} />
    <Look mood={mood} />
    <path d="M63.5 42h11c1 7-2 13-5.5 16-3.5-3-6.5-9-5.5-16z" fill="#4A4256" strokeWidth={2.8} />
    <path d="M61.5 41c0-6 5-7 7.5-4 2.5-3 7.5-2 7.5 4-2 3-5.5 3-7.5.5-2 2.5-5.5 2.5-7.5-.5z" fill="#FFF" strokeWidth={2.4} />
    <path d="M60 18.5L57 7l7.5 4.5L69 4l4.5 7.5L81 7l-3 11.5c-5 1.5-13 1.5-18 0z" fill={GOLD} strokeWidth={2.8} />
    <path d="M27 76c-6 11-4 25 8 31 9-4 13-13 13-24 0-8-3-12-8-14-5-1-10 2-13 7z" fill={FEATHER} />
    <path d="M29 88q8 4.5 15-.5M32 97.5q5 2.5 9.5-1" stroke={HEAD} strokeWidth={4.5} />
    <g transform="rotate(6 96 82)">
      <rect x={82} y={65} width={28} height={36} rx={3} fill="#A8713F" />
      <rect x={86} y={70} width={20} height={27} fill="#FFFDF6" strokeWidth={2} />
      <path d="M89.5 77l2 2 3-4M89.5 85l2 2 3-4M98 78h4.5M98 86h4.5" strokeWidth={1.8} />
      <rect x={90} y={61} width={12} height={7} rx={2} fill={GOLD} strokeWidth={2.4} />
    </g>
    <path d="M108 72c9 8 9 24 0 32-6 5-14 5-20 2-2-1-2-4 1-4-3-1-3-5 1-5-2-2-1-5 3-5 7 0 12-5 15-20z" fill={FEATHER} />
  </Ink>
);

const FUR = '#D0A062';
const TIP = '#4B3027';

/** An arm or a leg: the joints it goes through, in ink and then in colour. */
const Limb = ({ d, color = FUR, width = 6 }: { d: string; color?: string; width?: number }) => (
  <>
    <path d={d} strokeWidth={width + 7} />
    <path d={d} stroke={color} strokeWidth={width} />
  </>
);

/** Velocity's hare has been waiting for you for four whole seconds. */
const Hare: Mascot = ({ mood }) => (
  <Ink>
    <g transform="translate(4 5) scale(0.93)">
    <path d="M2 62h20M6 76h12M0 90h16" stroke={ORANGE} strokeWidth={4} />
    <Limb d="M74 66L96 78" color={PETROL} />
    <Limb d="M50 92L74 96L68 114H84" />
    <Limb d="M46 88L26 90L20 108L8 106" />
    <path d="M66 50l18 10c0 16-12 34-28 40-12 3-20-6-17-17 4-14 16-24 27-33z" fill={PETROL} />
    <path d="M57 59l22 13-6 10-25-14z" fill={ORANGE} stroke="none" />
    <path d="M66 50l18 10c0 16-12 34-28 40-12 3-20-6-17-17 4-14 16-24 27-33z" />
    <Limb d="M64 64L46 74L38 60" color={PETROL} />
    <circle cx={37} cy={57} r={5} fill={FUR} />
    <g>
      <path d="M103 68v-5M99 62h8" strokeWidth={4} />
      <circle cx={103} cy={79} r={11} fill={WHITE} />
      <path d="M103 79v-6M103 79l4 2" strokeWidth={2.6} />
    </g>
    <path d="M82 24L34 2c-7-3-11 4-5 9l42 27z" fill={FUR} />
    <path d="M46 7.5L34 2c-7-3-11 4-5 9l9 6z" fill={TIP} />
    <path d="M74 32L20 22c-7-1-9 7-2 10l50 14z" fill={FUR} />
    <path d="M32 24.2L20 22c-7-1-9 7-2 10l11 3z" fill={TIP} />
    <path d="M86 18c-13 0-21 9-21 20s8 19 22 19c10 0 20-3 22-11 1-5-2-8-4-12-2-9-8-16-19-16z" fill={FUR} />
    <path d="M86 50c0-6 5-8 11-8s13 0 13 5c-1 7-10 11-18 10-4 0-6-3-6-7z" fill={WHITE} strokeWidth={2.8} />
    <path d="M103 41c0-3 9-3 9 0 0 2-3 5-4.5 5s-4.5-3-4.5-5z" fill={TIP} strokeWidth={2.4} />
    <path d="M66 32l10 1" strokeWidth={7} stroke={ORANGE} />
    <circle cx={83} cy={33} r={9.5} fill={TEAL} />
    <circle cx={100} cy={32} r={8} fill={TEAL} />
    <HareLook mood={mood} />
    </g>
  </Ink>
);

function HareLook({ mood }: { mood: Mood }) {
  if (mood === 'good') {
    return (
      <>
        <path d="M78 35q5-6 10 0M96 34q4-5 8 0" strokeWidth={3} />
        <path d="M92 49h14q-2 8-8 7-5 0-6-7z" fill="#FFF" strokeWidth={2.6} />
      </>
    );
  }
  return (
    <>
      <circle cx={86} cy={mood === 'bad' ? 34 : 35} r={mood === 'bad' ? 2.2 : 3} fill={INK} stroke="none" />
      <circle cx={102} cy={mood === 'bad' ? 33 : 34} r={mood === 'bad' ? 2 : 2.7} fill={INK} stroke="none" />
      {mood === 'bad' ? <path d="M76 26l12 4M106 25l-9 4" /> : <path d="M75 30h17M93 29h14" strokeWidth={3} />}
      {mood === 'bad' ? <path d="M93 53q5-5 11-2" strokeWidth={2.8} /> : <path d="M91 50q9 4 16-2" strokeWidth={2.8} />}
    </>
  );
}

const STREAK = '#8A4230';

/** The Guild's dragon carries things. It'd carry you, if you asked, and then it wouldn't put you down. */
const PackDragon: Mascot = ({ mood }) => (
  <Ink>
    <path d="M36 82C18 100 6 90 11 72" strokeWidth={18} />
    <path d="M36 82C18 100 6 90 11 72" stroke={TERRACOTTA} strokeWidth={11} />
    <path d="M12 52L3 69c6 4 13 5 19 2z" fill={OLD_GOLD} />
    <path d="M38 58L18 26c7 2 12-1 14-8 4 6 9 8 16 5l8 30z" fill={OLD_GOLD} />
    <path d="M42 54L32 18M48 23l4 28" strokeWidth={2.6} />
    <path d="M42 94v18h14V96zM74 92v20h14V88z" fill={STREAK} />
    <path d="M56 50c-19 0-32 10-32 25s14 27 34 27 34-10 34-27-16-25-36-25z" fill={TERRACOTTA} />
    <path d="M29 89c12 6 40 6 60-2-5 10-17 15-31 15s-24-4-29-13z" fill={PARCHMENT} strokeWidth={2.8} />
    <path d="M58 60c4-14 8-20 14-22l19 16c3 12 2 22-3 30z" fill={TERRACOTTA} stroke="none" />
    <path d="M92 60c2 10 1 19-3 26" />
    <path d="M72 68l-2 11M80 71l-3 11M31 66l2 10" stroke={STREAK} strokeWidth={4} />
    <path d="M26 88v24h17V94zM62 94v18h17V90z" fill={TERRACOTTA} />
    <path d="M32 112v-4M37.5 112v-4M68 112v-4M73.5 112v-4" strokeWidth={2.4} />
    <path d="M36 52c6-3 20-3 26 0l3 26c-10 4-22 4-32 0z" fill={FOREST} />
    <path d="M33.6 70c10 4 21 4 30.7 0l.7 8c-10 4-22 4-32 0z" fill={PARCHMENT} strokeWidth={2.4} />
    <path d="M37.5 75q11.5 3.5 24 0" stroke={FOREST} strokeWidth={4} strokeDasharray="4.5 4.5" strokeLinecap="butt" />
    <path d="M36 55c0-6-5-9-3-16 1-4 7-4 8 0l2 8h14c6 0 7 4 6 8-7 4-18 5-27 0z" fill={STREAK} />
    <path d="M78 40L60 32l4 9-7 5 9 4-2 8 14-4z" fill={FOREST} />
    <path d="M94 30c-2-10 1-18 9-22-1 8 2 14 7 18z" fill={PARCHMENT} />
    <path d="M71 50c-3-16 5-27 18-27 8 0 13 4 17 10 6-2 12 2 12 9 0 8-5 12-12 13-4 9-14 12-24 10-6-2-10-7-11-15z" fill={TERRACOTTA} />
    <path d="M78 28C71 22 69 13 74 5c2 8 7 12 15 16z" fill={PARCHMENT} />
    <path d="M77 46l-1 9M83 52v8" stroke={STREAK} strokeWidth={4} />
    <path d="M110 39.5v.5" strokeWidth={5} />
    <DragonLook mood={mood} />
  </Ink>
);

function DragonLook({ mood }: { mood: Mood }) {
  return (
    <>
      {mood === 'good' ? (
        <path d="M84 40q5-8 10.5 0" />
      ) : (
        <>
          <circle cx={90} cy={38} r={6} fill={OLD_GOLD} strokeWidth={2.8} />
          <path d="M91 35v6" strokeWidth={3.4} />
        </>
      )}
      {mood === 'bad' ? (
        <>
          <path d="M82 29l14 5" />
          <path d="M114 49c-8-1-16 0-22 5" />
        </>
      ) : (
        <>
          <path d="M91.5 51.5l2 6 4-5z" fill="#FFF" strokeWidth={2} />
          <path d="M115 48c-8 5-18 5-26-1" />
        </>
      )}
    </>
  );
}

const MASCOTS: Record<CompanyId, Mascot> = { crown: Reginald, velocity: Hare, guild: PackDragon };

export function MascotOf({ id, mood = 'calm' }: { id: CompanyId; mood?: Mood }) {
  const Drawn = MASCOTS[id];
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <Drawn mood={mood} />
    </svg>
  );
}
