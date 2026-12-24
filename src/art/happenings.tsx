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

  /* Future City */
  aurora: (
    <>
      <path d="M3 21c1-11 4-16 8-12s5 1 8-4 7-3 10 1v11c-4-5-7-4-10 1s-5 6-8 2-5-3-8 1z" fill="var(--pink)" />
      <path d="M3 28c1-11 4-14 8-10s5 1 8-4 7-3 10 1v11c-4-5-7-4-10 1s-5 5-8 1-5-3-8 0z" fill="var(--go)" />
      <path d="M8.5 19.5v5M15 20v5M22 14.5v5" stroke="#E6FFC9" strokeWidth={2.2} />
    </>
  ),
  acidRain: (
    <>
      <path d="M6 2.5l-1.5 4M16 1l-1.5 4M27 2.5l-1.5 4" stroke="#7FB800" strokeWidth={3.2} />
      <path d="M16 19v8c0 4 6 4 6 0" strokeWidth={3} />
      <path d="M3 21C3 5 29 5 29 21q-3-3-6.5 0-3-3-6.5 0-3-3-6.5 0-3.5-3-6.5 0z" fill="#8B46E0" />
      <path d="M9 14.5a2.2 2.2 0 1 0 .01 0zM20 11.5a2.6 2.6 0 1 0 .01 0z" fill="#C6F000" strokeWidth={2} />
    </>
  ),
  surgeStorm: (
    <>
      <path d="M9 18C1 18 1 8 8 8c1-8 13-9 15-2 8-1 9 12 1 12z" fill="#8F7BE8" />
      <path d="M18 11l-8.5 10h5.5L12 31l11-13h-6l4-7z" fill="var(--cab)" strokeWidth={2.4} />
    </>
  ),
  sandstorm: (
    <>
      <path d="M3 11h16c6 0 5-8-.5-7M3 18h22c6.5 0 5 8-.5 7M7 25h9c4.5 0 4 5 0 4.5" strokeWidth={7} />
      <path d="M3 11h16c6 0 5-8-.5-7M3 18h22c6.5 0 5 8-.5 7M7 25h9c4.5 0 4 5 0 4.5" stroke="#F0A24B" strokeWidth={3} />
    </>
  ),
  paidRain: (
    <>
      <path d="M28 2v4c0 3-2 4-5 4h-6v4" strokeWidth={6.5} />
      <path d="M28 2v4c0 3-2 4-5 4h-6v4" stroke="var(--steel)" strokeWidth={2.6} />
      <path d="M4 20c0-8 24-8 24 0z" fill="var(--steel)" />
      <path d="M8.5 24.5v5M16 24.5v5M23.5 24.5v5" stroke="var(--blue)" strokeWidth={3.2} />
    </>
  ),
  parkingRevolt: (
    <>
      <path d="M5 19l-2-7M27 19l2-7" strokeWidth={3.4} />
      <path d="M7 30V11c0-12 18-12 18 0v19z" fill="var(--blue)" />
      <path d="M10 9.5l4 2M22 9.5l-4 2" strokeWidth={2.4} />
      <path d="M12.5 14v.01M19.5 14v.01" stroke="#FFF" strokeWidth={4.2} />
      <path d="M11.5 21h9" strokeWidth={3.4} />
      <path d="M13 25h6v5h-6z" fill="#FFF" strokeWidth={2} />
    </>
  ),
  merger: (
    <>
      <path d="M11 2h10l-2 7 5 13-8 8-8-8 5-13z" fill="var(--pink)" />
      <path d="M12.5 9.5h7" strokeWidth={2.4} />
      <path d="M11.5 16.5l8-3M10 23l11.5-5" stroke="var(--cab)" strokeWidth={2.6} />
    </>
  ),
  calibration: (
    <>
      <path d="M3 9V3h6M23 3h6v6M29 23v6h-6M9 29H3v-6" stroke="var(--flame)" strokeWidth={3} />
      <path d="M3 16q13-15 26 0-13 15-26 0z" fill="#FFF" />
      <circle cx={16} cy={16} r={5.5} fill="#35E6FF" strokeWidth={2.2} />
      <circle cx={16} cy={16} r={1.8} fill={INK} stroke="none" />
    </>
  ),
  liftFailure: (
    <>
      <path d="M5 30V10h22v20z" fill="var(--steel)" />
      <path d="M13 30V10h6v20z" fill="#FFE45C" strokeWidth={2.2} />
      <path d="M9.5 17v5M22.5 17v5" strokeWidth={2} />
      <path d="M11 1.5h10l-5 6z" fill="var(--flame)" strokeWidth={2.2} />
    </>
  ),
  rationing: (
    <>
      <path d="M11.5 9V5M6.5 4h10" strokeWidth={3.6} />
      <path d="M2 9h16c6 0 9 3 9 9h-7c0-2-1-3-3-3H2z" fill="var(--steel)" />
      <path d="M23.5 21c5 6 2.5 9 0 9s-5-3 0-9z" fill="var(--blue)" strokeWidth={2.2} />
    </>
  ),
  drones: (
    <>
      <path d="M1.5 5h11M19.5 5h11M7 5v5h18V5" strokeWidth={2.8} />
      <path d="M9 7h14l2 6-3 4H10l-3-4z" fill="#46D7C8" />
      <circle cx={16} cy={12} r={2.6} fill="#FFF" strokeWidth={2} />
      <path d="M9.5 18.5h13V30h-13z" fill="#D28633" />
      <path d="M16 18.5V30" stroke="#FFE0A8" strokeWidth={2.6} />
    </>
  ),
  buildingMoved: (
    <>
      <path d="M12 23l-2 6H6.5M21 23l3 5.5 3.5-1" strokeWidth={3} />
      <path d="M8 2h17v22H8z" fill="#B7A9C9" />
      <path d="M12.5 7h2.5M18.5 7H21M12.5 12.5h2.5M18.5 12.5H21M12.5 18h2.5M18.5 18H21" stroke="var(--cab)" strokeWidth={3} />
      <path d="M1.5 7H5M1.5 13H4M1.5 19H5" strokeWidth={2.4} />
    </>
  ),
  climateWorks: (
    <>
      {cloud('#CFEFFF')}
      <path d="M10.5 7.5l9 8M19.5 7.5l-9 8" strokeWidth={6.8} />
      <path d="M10.5 7.5l9 8M19.5 7.5l-9 8" stroke="#FFC69C" strokeWidth={3.4} />
      <path d="M10 23l-1.5 5M20 23l-1.5 5" stroke="var(--blue)" strokeWidth={3} />
    </>
  ),
  frogfall: (
    <>
      <path d="M8 1.5v4M16 0.5v4M24 1.5v4" stroke="var(--teal)" strokeWidth={3} />
      <path d="M4 24c0-11 24-11 24 0 0 8-24 8-24 0z" fill="#7BD14A" />
      <circle cx={10} cy={14} r={5} fill="#FFF" />
      <circle cx={22} cy={14} r={5} fill="#FFF" />
      <path d="M10.5 14v.01M21.5 14v.01" strokeWidth={4.5} />
      <path d="M10 24q6 3.5 12 0" strokeWidth={2.4} />
    </>
  ),
  spellstorm: (
    <>
      {cloud('#C9A8F5')}
      <path d="M18 17l-7 8h5l-2 6 8-9h-5l3-5z" fill="var(--cab)" strokeWidth={2.2} />
      <path d="M25 22v5M22.5 24.5h5M6 23v4M4 25h4" stroke="var(--pink)" strokeWidth={2.6} />
    </>
  ),
  tailwind: (
    <>
      <circle cx={8} cy={16} r={7} fill="#DDEBFF" />
      <path d="M5 14.5q1.5-1.5 3 0" strokeWidth={2} />
      <circle cx={12.5} cy={18} r={2} fill="var(--maroon)" strokeWidth={1.6} />
      <path d="M17 11h7c5 0 5-6 1-6M18 17h11M17 23h6c5 0 4 6 0 5" stroke="var(--blue)" strokeWidth={3} />
    </>
  ),
  wishes: (
    <>
      <path d="M1.5 26C1.5 2 30.5 2 30.5 26h-5.5C25 9 7 9 7 26z" fill="var(--flame)" />
      <path d="M7 26C7 9 25 9 25 26h-4.5c0-11-9-11-9 0z" fill="var(--cab)" />
      <path d="M11.5 26c0-11 9-11 9 0z" fill="#46D7C8" />
      <path d="M24 17l2 4 4.5.5-3.3 3.2.8 4.5-4-2.2-4 2.2.8-4.5-3.3-3.2 4.5-.5z" fill="#FFF" strokeWidth={2.2} />
    </>
  ),
  glitterhail: (
    <>
      {cloud('#FFC2E6')}
      <path d="M8 22l3 3.5L8 29l-3-3.5zM17 23l3 3.5-3 3.5-3-3.5zM26 21.5l3 3.5-3 3.5-3-3.5z" fill="var(--cab)" strokeWidth={2} />
    </>
  ),
  wizardsWar: (
    <>
      <path d="M8 23C10 10 14 3 22 2c-3 4-1 11 2 21z" fill="#8A4FD0" />
      <path d="M2 24q14 8 28 0-3-4-7-3.5-7 2-14 0Q5 20 2 24z" fill="#8A4FD0" />
      <path d="M15.5 10l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.7 1.4.5-3-2.1-2.1 3-.4z" fill="var(--cab)" strokeWidth={1.6} />
    </>
  ),
  dragon: (
    <>
      <path d="M7 9L2.5 1.5 12 5zM25 9l4.5-7.5L20 5z" fill="#FFE0A8" />
      <path d="M4 14c0-12.5 24-12.5 24 0 0 4-3 6-3 9 0 9.5-18 9.5-18 0 0-3-3-5-3-9z" fill="var(--flame)" />
      <circle cx={10.5} cy={13} r={3.9} fill="#FFF" strokeWidth={2.2} />
      <circle cx={21.5} cy={13} r={3.9} fill="#FFF" strokeWidth={2.2} />
      <path d="M11 12v2M21 12v2" strokeWidth={3} />
      <path d="M12.5 22.5v.01M19.5 22.5v.01" strokeWidth={3.2} />
      <path d="M12 27q4 2.5 8 0" strokeWidth={2.2} />
    </>
  ),
  guildsProcession: (
    <>
      <path d="M8 30V3" strokeWidth={5} />
      <path d="M8 30V3" stroke="#D28633" strokeWidth={2} />
      <path d="M9 4h20l-5 6.5 5 6.5H9z" fill="var(--violet)" />
      <path d="M13 10.5h6M16 7.5v6" stroke="var(--cab)" strokeWidth={3} />
      <circle cx={8} cy={3} r={2.2} fill="var(--cab)" strokeWidth={1.8} />
    </>
  ),
  portal: (
    <>
      <ellipse cx={16} cy={16} rx={11.5} ry={14} fill="#46E0D8" />
      <ellipse cx={16} cy={16} rx={7.5} ry={10} fill="#6A3FC0" strokeWidth={2.2} />
      <path d="M16 11c5 0 5 8 0 8-3 0-3-4-.5-4.5" stroke="#EBDCFF" strokeWidth={2.4} />
    </>
  ),
  trollStrike: (
    <>
      <path d="M6 13C5 1 27 1 26 13l3 1c0 4-2 5-4 4-1 14-17 14-18 0-2 1-4 0-4-4z" fill="#93A98A" />
      <path d="M9 11q3-2 6 0M23 11q-3-2-6 0" strokeWidth={3} />
      <path d="M12 14v.01M20 14v.01" strokeWidth={3.6} />
      <path d="M14.5 14h3l1.5 5h-6z" fill="#C5D4B4" strokeWidth={2} />
      <path d="M11 24.5q5-3 10 0" strokeWidth={2.4} />
    </>
  ),
  broomJam: (
    <>
      <path d="M5 4l14 14M27 4L13 18" strokeWidth={5.5} />
      <path d="M5 4l14 14M27 4L13 18" stroke="#D28633" strokeWidth={2.4} />
      <path d="M17 19l3-3c4 2 7 5 9 9l-5 4c-2-4-4-7-7-10zM15 19l-3-3c-4 2-7 5-9 9l5 4c2-4 4-7 7-10z" fill="#F2C14E" />
    </>
  ),
  deadQuestions: (
    <>
      <path d="M4 14C4-1 28-1 28 14c0 4-2 5-3 7v7H7v-7c-1-2-3-3-3-7z" fill="#F6F0DF" />
      <circle cx={11} cy={14} r={3.2} fill={INK} stroke="none" />
      <circle cx={21} cy={14} r={3.2} fill={INK} stroke="none" />
      <path d="M12 23.5V28M16 23.5V28M20 23.5V28" strokeWidth={2.2} />
    </>
  ),
  broomInspection: (
    <>
      <path d="M8 2v14" strokeWidth={5.5} />
      <path d="M8 2v14" stroke="#D28633" strokeWidth={2.4} />
      <path d="M5 15h6c1 5 3 8 4 13H1c1-5 3-8 4-13z" fill="#F2C14E" />
      <path d="M16 14l4 5 9-12" strokeWidth={6.5} />
      <path d="M16 14l4 5 9-12" stroke="var(--go)" strokeWidth={3.2} />
    </>
  ),
  visitingFog: (
    <>
      <path d="M8 27c-6 0-7-8-1-9-2-6 4-9 8-7 2-5 10-4 11 1 6 0 6 7 3 9 3 3 0 6-3 6z" fill="#E6EEE6" />
      <path d="M9 11c0-9 13-9 13 0z" fill="#2F5080" />
      <path d="M5.5 11.5h20" strokeWidth={3} />
      <path d="M12.5 19v.01M19 19v.01" strokeWidth={4} />
    </>
  ),
  secondMoon: (
    <>
      <circle cx={23} cy={9} r={6.5} fill="#FFF6D4" />
      <circle cx={12.5} cy={19} r={10.5} fill="#FFE98A" />
      <path d="M9 17.5v.01M16 17.5v.01" strokeWidth={4} />
      <path d="M9.5 22q3 2.5 6 0" strokeWidth={2.4} />
    </>
  ),
  risingRain: (
    <>
      <path d="M9 9V4M16 7V2M23 9V4" stroke="var(--blue)" strokeWidth={3} />
      <path d="M3 13c1 10 6 14 13 14s12-4 13-14c-3 3-6 3-8.5 0-3 3-6 3-9 0-2.5 3-5.5 3-8.5 0z" fill="var(--cab)" />
      <path d="M11.5 13.5Q12 23 16 27q4-4 4.5-13.5" strokeWidth={2} />
    </>
  ),
  starsRight: (
    <>
      <path d="M12 3l2.6 6.2 6.4 2.6-6.4 2.6L12 20.6l-2.6-6.2L3 11.8l6.4-2.6z" fill="var(--cab)" />
      <path d="M16 24l4 4.5L29 18" strokeWidth={7} />
      <path d="M16 24l4 4.5L29 18" stroke="var(--go)" strokeWidth={3.4} />
    </>
  ),
  greenSun: (
    <>
      <path d="M16 3v2.5M16 26.5V29M3 16h2.5M26.5 16H29M7 7l1.5 1.5M23.5 23.5L25 25M25 7l-1.5 1.5M8.5 23.5L7 25" stroke="#6CC41E" strokeWidth={3} />
      <circle cx={16} cy={16} r={8.5} fill="#A9F548" />
      <path d="M10.5 13.5h4.5v3h-4zM17 13.5h4.5l-.5 3h-4z" fill={INK} strokeWidth={1.6} />
      <path d="M13 20q3 2 6 0" strokeWidth={2} />
    </>
  ),
  highTide: (
    <>
      <path d="M3 28V17C3 7 12 2 20 4c6 1.5 7 8 2 9-3 .5-4-2-6.5-1C12 14 14 20 22 20h7v8z" fill="#3FA9B4" />
      <path d="M3 24.5q3.5-2.5 6.5 0t6.5 0 6.5 0 6.5 0" stroke="#FFF" strokeWidth={2.4} />
      <path d="M21 8.5v.01" stroke="#FFF" strokeWidth={3} />
    </>
  ),
  refolded: (
    <>
      <path d="M3 7l8.5 3L20 6l9 4v16l-9-4-8.5 4L3 23z" fill="#FFF3DC" />
      <path d="M11.5 10v16M20 6v16" strokeWidth={2} />
      <path d="M6 13l5.5 6M13 13.5l6.5 5M22 11.5l4 8" stroke="var(--flame)" strokeWidth={2.8} />
    </>
  ),
  returnsDay: (
    <>
      <path d="M9 25v4M23 25v4" strokeWidth={4} />
      <path d="M8 19C4 6 8 3 16 3s12 3 8 16z" fill="#A95BA4" />
      <path d="M3 26V15c0-5 6-5 6 0v4h14v-4c0-5 6-5 6 0v11z" fill="#A95BA4" />
      <path d="M19 13h-6l2.5-2.5M13 13l2.5 2.5" stroke="#FFF" strokeWidth={2.4} />
    </>
  ),
  longThing: (
    <>
      <path d="M7 23C7 4.5 25 4.5 25 23" strokeWidth={12} />
      <path d="M7 23C7 4.5 25 4.5 25 23" stroke="#4F86B8" strokeWidth={7.4} />
      <path d="M8.6 12.6l3 2M16 7.4v3.4M23.4 12.6l-3 2" stroke="#CFE3EE" strokeWidth={2.4} />
      <path d="M4 29a3.6 3.6 0 0 1-.6-7 4.6 4.6 0 0 1 8.6-.6A3.9 3.9 0 0 1 11.6 29zM28 29a3.6 3.6 0 0 0 .6-7 4.6 4.6 0 0 0-8.6-.6A3.9 3.9 0 0 0 20.4 29z" fill="#fff" strokeWidth={2.2} />
    </>
  ),
  regatta: (
    <>
      <path d="M16 17V3" strokeWidth={3} />
      <path d="M17 4l9 5-9 5z" fill="var(--flame)" strokeWidth={2.2} />
      <path d="M4 15h24l-2 9H6z" fill="#B46A34" />
      <path d="M16 15v8M13.5 19v.01M18.5 19v.01" strokeWidth={2.4} />
      <path d="M3 27q3.25-3 6.5 0t6.5 0 6.5 0 6.5 0" stroke="var(--blue)" strokeWidth={3} />
    </>
  ),
  bookCollection: (
    <>
      <path d="M16 9C11 5 6 5 2.5 6.5V24C6 22.5 11 22.5 16 26c5-3.5 10-3.5 13.5-2V6.5C26 5 21 5 16 9z" fill="#FFF" />
      <path d="M16 9v16.5" />
      <path d="M6 12q3.5-1 6 .5M6 16.5q3.5-1 6 .5" strokeWidth={1.8} />
      <path d="M24 10.5v5" stroke="var(--flame)" strokeWidth={3.4} />
      <path d="M24 20v.01" stroke="var(--flame)" strokeWidth={3.8} />
    </>
  ),
  wrongDoors: (
    <>
      <g transform="rotate(-9 10 16)">
        <path d="M4 28V9c0-7 12-7 12 0v19z" fill="var(--teal)" />
        <path d="M12.5 18v.01" stroke="var(--cab)" strokeWidth={3.6} />
      </g>
      <g transform="rotate(172 22 17)">
        <path d="M16 28V9c0-7 12-7 12 0v19z" fill="var(--flame)" />
        <path d="M24.5 18v.01" stroke="var(--cab)" strokeWidth={3.6} />
      </g>
    </>
  ),
  roofCount: (
    <>
      <path d="M9.5 15C7 4 11 2.5 16 2.5S25 4 22.5 15z" fill="#7C5FC0" />
      <path d="M13.5 8.5v.01M18.5 8.5v.01" stroke="#FFF" strokeWidth={4.6} />
      <path d="M13.8 8.7v.01M18.8 8.7v.01" strokeWidth={2} />
      <path d="M2.5 23L10 14h12l7.5 9z" fill="var(--teal)" />
      <path d="M5 23h22v6H5z" fill="#FFF3DC" />
    </>
  ),
};
