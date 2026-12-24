import type { ReactNode } from 'react';
import type { AbilityId, ConditionId, PerkId } from '../game/types.ts';
import { INK, Ink } from './kit.tsx';

/** Two kinds: plain line icons for the app itself, and little drawings for things in the game. */

const LINES = {
  clock: <path d="M12 7v5l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />,
  refresh: <path d="M20 11a8 8 0 0 0-14.5-4L3 9.5M3 4.5v5h5M4 13a8 8 0 0 0 14.5 4L21 14.5M21 19.5v-5h-5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  pause: <path d="M8.5 5v14M15.5 5v14" strokeWidth={4.5} />,
  check: <path d="M4.5 12.5l5 5 10-11" />,
  cross: <path d="M6 6l12 12M18 6L6 18" />,
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  help: <path d="M9 9.5a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />,
  pin: <path d="M12 21c5-5.5 7-8.5 7-11.5a7 7 0 1 0-14 0C5 12.5 7 15.5 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  lock: <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />,
  search: <path d="M16 16l4.5 4.5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />,
  sound: <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.5a7.8 7.8 0 0 1 0 11" />,
  mute: <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5" />,
  noMusic: <path d="M9 13v4.5M9 8V5.5l10-2v8M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM4 4l16 16" />,
  music: <path d="M9 17.5V5.5l10-2v12M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />,
  folder: <path d="M3 18.5V6h6.5l2.2 2.8H21v9.7z" />,
  up: <path d="M12 20V5M5.5 11L12 4.5l6.5 6.5" strokeWidth={3.4} />,
  down: <path d="M12 4v15M5.5 13l6.5 6.5 6.5-6.5" strokeWidth={3.4} />,
  pencil: <path d="M4 20l1.2-4.6L16.4 4.2l3.4 3.4L8.6 18.8zM13.6 7l3.4 3.4" />,
} satisfies Record<string, ReactNode>;

export type LineIcon = keyof typeof LINES;

export function Icon({ name, size = 20, className }: { name: LineIcon; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {LINES[name]}
    </svg>
  );
}

export function Star({ on = true, size = 14 }: { on?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={on ? 'star' : 'star star-off'}>
      <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z" fill="currentColor" />
    </svg>
  );
}

const cloud = (fill: string) => <path d="M9 19c-7 0-7-9-1-9 1-7 11-8 13-2 7-1 8 11 1 11z" fill={fill} />;

/** 32 × 32, same ink as the drawings. */
const PICTURES: Record<ConditionId | AbilityId | PerkId | 'coin' | 'watch' | 'gauge', ReactNode> = {
  // These three sit next to an amount, at about half the size of everything else.
  coin: (
    <>
      <circle cx={16} cy={16} r={13.5} fill="var(--cab)" />
      <path d="M20.5 9.5c-3-2-5 0-5.5 3l-1.4 7.5c-.6 3-2 4-4.2 3M10.8 14.8h8.4" strokeWidth={3} />
    </>
  ),
  watch: (
    <>
      <circle cx={16} cy={16} r={13.5} fill="#FFF" />
      <path d="M16 9v7.5l5 3" strokeWidth={3.4} />
    </>
  ),
  gauge: (
    <>
      <path d="M2.5 24a13.5 13.5 0 0 1 27 0z" fill="var(--sky)" />
      <path d="M16 23l6-9" strokeWidth={3.6} />
    </>
  ),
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
  sobStory: (
    <>
      <circle cx={16} cy={16} r={12.5} fill="var(--cab)" />
      <path d="M8.5 13q2.5-3 5 0M18.5 13q2.5-3 5 0M12 23q4-4 8 0" strokeWidth={2.4} />
      <path d="M22 15c3 4 3.5 8 .5 8s-3.5-4-.5-8z" fill="var(--sky)" strokeWidth={2} />
    </>
  ),
  check: (
    <>
      <path d="M21 21l7 7" strokeWidth={6.5} />
      <path d="M21.5 21.5l6 6" stroke="var(--orange)" strokeWidth={2.6} />
      <circle cx={13.5} cy={13.5} r={9.5} fill="#CFF3FF" />
      <path d="M7.5 13.5q6-7 12 0-6 7-12 0z" fill="#FFF" strokeWidth={2} />
      <circle cx={13.5} cy={13.5} r={2.2} fill={INK} stroke="none" />
    </>
  ),
  voucher: (
    <>
      <path d="M3 9h26v5a3 3 0 0 0 0 5v5H3v-5a3 3 0 0 0 0-5z" fill="#FF8DB4" transform="rotate(-10 16 16)" />
      <path d="M12 21l8-10M12.5 12.5v.01M20 19.5v.01" strokeWidth={3} />
    </>
  ),
  airplane: (
    <>
      <path d="M3 18l3-2 6 2 6-6L6 7l3-2 14 3 3-3c3-2 5 0 3 3l-3 3 2 14-3 2-4-11-6 6 1 6-2 2-4-7z" fill="var(--sky)" />
    </>
  ),
  backseat: (
    <>
      <path d="M4 12h6l12-7v22l-12-7H4z" fill="var(--flame)" />
      <path d="M8 20l2 8h5l-2-7" fill="#FFF" />
      <path d="M26 12q3 4 0 8" />
    </>
  ),
  savings: (
    <>
      <path d="M16 17v9c0 4-5 4-5 0" />
      <path d="M3 17C3 1 29 1 29 17c-2-3-6-3-8.5 0-2-3-6-3-9 0-2.5-3-6.5-3-8.5 0z" fill="var(--teal)" />
      <path d="M16 5V3" />
    </>
  ),
  early: (
    <>
      <path d="M5 8l5-4M27 8l-5-4M8 26l-2 3M24 26l2 3" strokeWidth={3} />
      <circle cx={16} cy={17} r={10.5} fill="#FFF" />
      <path d="M16 11v6l4 3" />
    </>
  ),
  handshake: (
    <>
      <path d="M2 11l7-3 7 3 7-3 7 3v9l-5 1-7 6c-2 1-4 0-5-1l-7-6-4-1z" fill="#F1BF98" />
      <path d="M16 11l-5 5c2 3 5 1 6-1l7 6M13 26l-3-3M16.5 26l-3-4" strokeWidth={2.2} />
    </>
  ),
  insurance: (
    <>
      <path d="M16 3l11 4v8c0 7-5 11-11 14C10 26 5 22 5 15V7z" fill="#2E8BFF" />
      <path d="M11 16l4 4 7-8" stroke="#FFF" strokeWidth={3.4} />
    </>
  ),
  shameless: (
    <>
      <path d="M4 8c8 3 16 3 24 0 1 12-4 18-12 20C8 26 3 20 4 8z" fill="var(--cab)" />
      <path d="M9 15q2.5-3 5 0M18 15q2.5-3 5 0" />
      <path d="M10 19h12c-1 5-4 6-6 6s-5-1-6-6z" fill="var(--maroon)" />
    </>
  ),
  priority: (
    <>
      <path d="M4 25L3 9l7 6 6-10 6 10 7-6-1 16z" fill="var(--cab)" />
      <path d="M4 25h24" />
      <circle cx={16} cy={19} r={2.4} fill="var(--pink)" strokeWidth={1.8} />
    </>
  ),
  refresher: (
    <>
      <path d="M26 14A11 11 0 0 0 6 11M6 18a11 11 0 0 0 20 3" strokeWidth={7} />
      <path d="M26 14A11 11 0 0 0 6 11M6 18a11 11 0 0 0 20 3" stroke="var(--go)" strokeWidth={3} />
      <path d="M3 5l1 9 8-3zM29 27l-1-9-8 3z" fill="var(--go)" />
    </>
  ),
  godfather: (
    <>
      <path d="M3 29c0-10 3-14 8-16h10c5 2 8 6 8 16z" fill="#4A3F6B" />
      <path d="M10.5 12.5L16 25l5.5-12.5z" fill="#FFF" strokeWidth={2} />
      <path d="M16 13l-4.5-2.5v5zM16 13l4.5-2.5v5z" fill="var(--flame)" strokeWidth={2} />
      <path d="M10 9.5h12M11.5 9c0-7 9-7 9 0z" fill="#3A1F2C" strokeWidth={2.2} />
      <circle cx={24} cy={21} r={3} fill="var(--flame)" strokeWidth={2} />
    </>
  ),
  earlyBird: (
    <>
      <path d="M12.5 25v4.5M17.5 25v4.5" stroke="var(--orange)" strokeWidth={2.6} />
      <path d="M8 13L1.5 9.5l1 9.5 6 1z" fill="var(--cab-deep)" />
      <path d="M22.5 8l8 3.5-7.5 3.5z" fill="var(--orange)" strokeWidth={2.2} />
      <path d="M5 17C5 9 11 3 17.5 3c5 0 8 3.6 8 8.5 0 9-5 14.5-11.5 14.5S5 22 5 17z" fill="var(--cab)" />
      <path d="M17 15.5c-1 6-7.5 7-10.5 2.5 3.5.5 4.5-3.5 10.5-2.5z" fill="var(--cab-deep)" strokeWidth={2.2} />
      <circle cx={19.5} cy={9.5} r={1.9} fill={INK} stroke="none" />
      <path d="M28.5 13.5c-3 3 2.5 4-.5 8" strokeWidth={5.4} />
      <path d="M28.5 13.5c-3 3 2.5 4-.5 8" stroke="var(--pink)" strokeWidth={2.6} />
    </>
  ),
  letter: (
    <>
      <path d="M3 7h26v19H3z" fill="#FFF" />
      {/* The flap, which is also how it feels. */}
      <path d="M3 7l13 9.5L29 7" />
      <circle cx={10} cy={17.5} r={1.7} fill={INK} stroke="none" />
      <circle cx={22} cy={17.5} r={1.7} fill={INK} stroke="none" />
      <path d="M12.5 23q3.5-3.5 7 0" />
    </>
  ),
  interest: (
    <>
      <path d="M4 3h24v26H4z" fill="#CFF3FF" />
      <path d="M4.5 8H28M4.5 13H28M4.5 18H28" strokeWidth={1.4} />
      <path d="M6 29c0-10 20-10 20 0z" fill="var(--orange)" />
      <circle cx={16} cy={13} r={6.6} fill="#F1BF98" />
      <path d="M7.5 10h17v4.6h-17z" fill={INK} strokeWidth={1} />
    </>
  ),
  excuse: (
    <>
      <path d="M4 5h24v16H15l-7 7v-7H4z" fill="#FFF" />
      <path d="M9 11h14M9 15.5h9" strokeWidth={2.4} />
    </>
  ),
};

export type PictureId = keyof typeof PICTURES;

export function Picture({ name, size = 28 }: { name: PictureId; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="picture">
      <Ink width={2.6}>{PICTURES[name]}</Ink>
    </svg>
  );
}
