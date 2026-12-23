import type { ReactNode } from 'react';
import type { ConditionId } from '../game/types.ts';
import { INK } from './kit.tsx';

/**
 * A picture for everything that can be going on in the city, 32 × 32. It's on the card, in the top
 * bar and over the place on the map, where it's only 20 across, so one thing each.
 */

const cloud = (fill: string) => <path d="M9 19c-7 0-7-9-1-9 1-7 11-8 13-2 7-1 8 11 1 11z" fill={fill} />;

export const HAPPENING: Record<ConditionId, ReactNode> = {
  rain: (
    <>
      {cloud('#C4D8F5')}
      <path d="M10 23l-2 5M16.5 23l-2 5M23 23l-2 5" stroke="var(--blue)" strokeWidth={3} />
    </>
  ),
  fog: (
    <>
      {cloud('#EFEAEC')}
      <path d="M5 23.5h18M10 28h17" stroke="#A59298" strokeWidth={3} />
    </>
  ),
  festival: (
    <>
      <path d="M4 20c0-13 24-13 24 0z" fill="var(--cab)" />
      <path d="M3 20h26v4H3z" fill="var(--cab-deep)" />
      <path d="M13 9.5c0-5 6-5 6 0" />
      <path d="M9 16q2-4 5-5" stroke="#FFF" />
    </>
  ),
  derby: (
    <>
      <circle cx={16} cy={16} r={12.5} fill="#FFF" />
      <path d="M16 10.5l5 3.7-1.9 5.8h-6.2L11 14.2z" fill={INK} stroke="none" />
      <path d="M16 10.5V4M21 14.2l6-2.5M19.1 20l4 5.5M12.9 20l-4 5.5M11 14.2l-6-2.5" strokeWidth={2} />
    </>
  ),
  strike: (
    <>
      <path d="M16 15v14" strokeWidth={5} />
      <path d="M16 15v14" stroke="#D28633" strokeWidth={2} />
      <path d="M4 4h24v13H4z" fill="var(--flame)" />
      <path d="M11 7.5l9 6M20 7.5l-9 6" stroke="#FFF" strokeWidth={3} />
    </>
  ),
  zombies: (
    <>
      <path d="M11 25c0-6-1-8-5-11 1-3 4-2 6 1V6c0-3 4-3 4 0v6-8c0-3 4-3 4 0v8-6c0-3 4-3 4 0v11c0 5-2 6-2 8z" fill="#95CC7F" />
      <path d="M3 28c2-5 24-5 26 0z" fill="#905826" />
    </>
  ),
  aliens: (
    <>
      <path d="M11 18l-4 11h18l-4-11z" fill="#E0FF6B" stroke="none" />
      <path d="M9 13c0-11 14-11 14 0z" fill="#CCFBF1" />
      <ellipse cx={16} cy={15} rx={13.5} ry={4.8} fill="#C29BFF" />
      <path d="M9 15.5v.01M16 16.5v.01M23 15.5v.01" stroke="#FFE45C" strokeWidth={3} />
    </>
  ),
  deepOne: (
    <>
      <path d="M10 26C9 18 5 5 17 4c9 0 9 11 2 10-4-1-2-5 0-4" strokeWidth={9} />
      <path d="M10 26C9 18 5 5 17 4c9 0 9 11 2 10-4-1-2-5 0-4" stroke="#8B46E0" strokeWidth={4.6} />
      <path d="M3 26q3-3 6.5 0t6.5 0 6.5 0 6.5 0v3H3z" fill="var(--sky)" />
    </>
  ),

  /* Normal City */
  golden: (
    <>
      <path d="M16 1.5v4M16 26.5v4M1.5 16h4M26.5 16h4M5.7 5.7l2.9 2.9M23.4 23.4l2.9 2.9M5.7 26.3l2.9-2.9M23.4 8.6l2.9-2.9" stroke="var(--orange)" strokeWidth={3.4} />
      <circle cx={16} cy={16} r={8} fill="var(--cab)" />
      <path d="M13 14.5v.01M19 14.5v.01M12.7 18q3.3 3 6.6 0" strokeWidth={2.3} />
    </>
  ),
  leaves: (
    <>
      <path d="M7 25C1 11 12 3 27 5c1 14-7 24-20 20z" fill="var(--orange)" />
      <path d="M4 29L20 12M10 22l-.5-8M14.5 17.5l8-.5M14 18l0-8" strokeWidth={2.2} />
    </>
  ),
  snow: (
    <>
      <circle cx={16} cy={22} r={8.5} fill="#FFF" />
      <circle cx={16} cy={11.5} r={6} fill="#FFF" />
      <path d="M9.5 6.5h13M12 6V1.5h8V6" fill="var(--steel)" />
      <path d="M13.8 10.5v.01M18.2 10.5v.01M16 20v.01M16 24.5v.01" strokeWidth={2.6} />
      <path d="M16 12.5l6 1.5-6 1z" fill="var(--orange)" strokeWidth={1.6} />
    </>
  ),
  pigeons: (
    <>
      <path d="M13 26v4M18 26v4" stroke="var(--pink)" strokeWidth={2.6} />
      <path d="M3 22c6-1 6-4 8-9 1-3 1-9 6.5-9S24 8 23 12c4 7 1 15-8 15-5 0-8-2-12-5z" fill="#9DB4D6" />
      <path d="M11 17c1 5 6 6 9 3" fill="#7C93BC" />
      <path d="M23 8.5l5 2-5 1.5z" fill="var(--orange)" strokeWidth={2} />
      <path d="M18.5 7.8v.01" strokeWidth={3} />
      <path d="M15 14h7" stroke="var(--teal)" strokeWidth={3} />
    </>
  ),
  schoolRun: (
    <>
      <path d="M16 17v13" strokeWidth={5.5} />
      <path d="M16 17v13" stroke="#FFF" strokeWidth={2.2} />
      <circle cx={16} cy={11} r={9.5} fill="var(--cab)" />
      <path d="M13 16.5v-4l-2-1M19 16.5v-3l2-1.5M13 8.5v.01M19 9.5v.01" strokeWidth={2.7} />
    </>
  ),
  pothole: (
    <>
      <path d="M2 19c1-7 8-6 12-8 6-3 15 0 16 7 1 8-8 9-14 9S1 27 2 19z" fill="#6E5A66" />
      <path d="M6 19c1-4 6-3 9-5 5-2 11 0 11 4 0 5-6 6-10 6S5 24 6 19z" fill={INK} strokeWidth={1} />
      <path d="M12.5 23V5.5M19.5 23V5.5M12.5 9.5h7M12.5 14h7M12.5 18.5h7" stroke="var(--cab)" strokeWidth={2.6} />
    </>
  ),
  roadworks: (
    <>
      <path d="M12 3h8l6 23H6z" fill="var(--orange)" />
      <path d="M10.3 11h11.4l1.5 6H8.8z" fill="#FFF" strokeWidth={2.2} />
      <path d="M2.5 25.5h27V30h-27z" fill="var(--orange)" />
    </>
  ),
  market: (
    <>
      <path d="M6 14v15M26 14v15" />
      <path d="M4 20h24v8H4z" fill="#D28633" />
      <path d="M8 20c0-5 6-5 6 0M13 20c0-6 7-6 7 0M19 20c0-5 6-5 6 0" fill="var(--go)" strokeWidth={2.2} />
      <path d="M5 4h22l3 9H2z" fill="#FFF" />
      <path d="M9.5 4L7.5 13h5.5l.5-9zM18.5 4l.5 9h5.5l-2-9z" fill="var(--flame)" strokeWidth={1.8} />
    </>
  ),
  motorcade: (
    <>
      <path d="M9 17V2.5" strokeWidth={2.4} />
      <path d="M9 3h9l-2.5 3L18 9H9z" fill="var(--flame)" strokeWidth={2.2} />
      <path d="M2 24v-5c0-2 1-3 3-3h3l4-5h9l5 5c3 0 4 2 4 4v4z" fill="#3B3350" />
      <path d="M11.5 16l2.5-3h6l3 3z" fill="#BFE9FF" strokeWidth={1.8} />
      <circle cx={8.5} cy={24.5} r={3.6} fill="var(--steel)" />
      <circle cx={23.5} cy={24.5} r={3.6} fill="var(--steel)" />
    </>
  ),
  flood: (
    <>
      <path d="M4 20C2 12 9 11 13 13c-2-9 12-12 12-2 0 2-1 3-1 4 5 2 4 9-1 9H10c-3 0-5-1-6-4z" fill="var(--cab)" />
      <path d="M24 9l6 2-5 3z" fill="var(--orange)" strokeWidth={2} />
      <path d="M19.5 8.5v.01" strokeWidth={3} />
      <path d="M1 24q4-4 7.5 0t7.5 0 7.5 0 7.5 0v7H1z" fill="var(--blue)" />
    </>
  ),
  marathon: (
    <>
      <path d="M3 9c3 2 6 2 8-1l4 1c2 6 6 8 12 9 3 1 3 6 1 6H4c-3 0-2-9-1-15z" fill="var(--flame)" />
      <path d="M2.5 24H30v3.5H5c-2 0-3-2-2.5-3.5z" fill="#FFF" />
      <path d="M14 13l3-2.5M17 16l3-2.5M4 18c5 1 9 1 13 4" stroke="#FFF" strokeWidth={2.3} />
    </>
  ),
};
