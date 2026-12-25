import type { ReactNode } from 'react';
import type { CompanyId } from '../game/types.ts';
import { INK, Ink, type Mood } from './kit.tsx';

/**
 * What a taxi company puts on its doors, and whoever it's got to be the face of it. Mascots don't drive. A company
 * that isn't here yet hasn't been drawn.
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

const EMBLEMS: Partial<Record<CompanyId, ReactNode>> = { crown: Crown };

export const Emblem = ({ id, size = 20 }: { id: CompanyId; size?: number }) => (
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

const MASCOTS: Partial<Record<CompanyId, Mascot>> = { crown: Reginald };

export function MascotOf({ id, mood = 'calm' }: { id: CompanyId; mood?: Mood }) {
  const Drawn = MASCOTS[id];
  return Drawn ? (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <Drawn mood={mood} />
    </svg>
  ) : null;
}
