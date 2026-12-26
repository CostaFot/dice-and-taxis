import type { ReactNode } from 'react';
import type { AbilityId, CityId, ConditionId, PerkId } from '../game/types.ts';
import { HAPPENING } from './happenings.tsx';
import { INK, Ink } from './kit.tsx';

/** Two kinds: plain line icons for the app itself, and little drawings for things in the game. */

const LINES = {
  clock: <path d="M12 7v5l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />,
  refresh: <path d="M20 11a8 8 0 0 0-14.5-4L3 9.5M3 4.5v5h5M4 13a8 8 0 0 0 14.5 4L21 14.5M21 19.5v-5h-5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  play: <path d="M8 5.5v13L18.5 12z" fill="currentColor" />,
  stop: <path d="M7 7h10v10H7z" fill="currentColor" />,
  check: <path d="M4.5 12.5l5 5 10-11" />,
  cross: <path d="M6 6l12 12M18 6L6 18" />,
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  help: <path d="M9 9.5a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />,
  chart: <path d="M4 20.5h16M6.5 20v-7M12 20V4.5M17.5 20V9.5" />,
  pin: <path d="M12 21c5-5.5 7-8.5 7-11.5a7 7 0 1 0-14 0C5 12.5 7 15.5 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  hourglass: <path d="M6 3h12M6 21h12M7.5 3v3.5L12 12l4.5-5.5V3M7.5 21v-3.5L12 12l4.5 5.5V21" />,
  lock: <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />,
  search: <path d="M16 16l4.5 4.5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />,
  sound: <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.5a7.8 7.8 0 0 1 0 11" />,
  mute: <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5" />,
  noMusic: <path d="M9 13v4.5M9 8V5.5l10-2v8M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM4 4l16 16" />,
  music: <path d="M9 17.5V5.5l10-2v12M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />,
  /** The edge of a screen, and what comes off it. */
  glow: <path d="M7.5 6h9v12h-9zM12 3V1.5M12 22.5V21M4.5 12H3M21 12h-1.5M5 5L4 4M19 5l1-1M5 19l-1 1M19 19l1 1" />,
  noGlow: <path d="M7.5 9.5V18h9M16.5 14.5V6h-8M4 4l16 16" />,
  folder: <path d="M3 18.5V6h6.5l2.2 2.8H21v9.7z" />,
  up: <path d="M12 20V5M5.5 11L12 4.5l6.5 6.5" strokeWidth={3.4} />,
  down: <path d="M12 4v15M5.5 13l6.5 6.5 6.5-6.5" strokeWidth={3.4} />,
  heart: <path d="M12 20.5C5.5 15.8 3 12.4 3 8.9A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 9 2.1c0 3.5-2.5 6.9-9 11.6z" fill="currentColor" />,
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

/**
 * A stopwatch with a red line through it: the clock's stopped. It's the same one everywhere, and on a card it's always in
 * the same corner. The line has some of whatever's behind it down both sides, or it's lost against the watch.
 */
export const StoppedClock = ({ size = 22 }: { size?: number }) => (
  <svg className="stopped-clock" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" role="img" aria-label="The clock’s stopped">
    <path d="M9.8 2h4.4M12 2v3.4M18.4 6.6l1.3-1.3M12 13.6V9.4M20 13.6a8 8 0 1 1-16 0 8 8 0 0 1 16 0z" />
    <path className="stopped-gap" d="M3.4 22.2L20.6 5" strokeWidth={6} strokeLinecap="butt" />
    <path className="stopped-line" d="M3 22.6L21 4.6" strokeWidth={2.8} />
  </svg>
);

/**
 * What a city goes by when there's no room for its name (issue 38): a traffic cone, a chip, a castle and an octopus. Each
 * has an outline of its own, and they're told apart by that and not by the colour. It's drawn in whatever the writing next
 * to it is, because on a dark card a dark one took the chip's legs off. Nothing in them is thinner than a pixel at 19px.
 */
const EMBLEMS: Record<CityId, ReactNode> = {
  normal: (
    <>
      <path d="M10.3 2.2h3.4L18 18.4H6z" fill="var(--orange)" />
      <path d="M8.9 7.6h6.2l1.3 4.9H7.6z" fill="#FFF" stroke="none" />
      <path d="M10.3 2.2h3.4L18 18.4H6z" />
      <path d="M2.8 18.4h18.4v3.4H2.8z" fill="var(--orange)" />
    </>
  ),
  future: (
    <>
      <path d="M8 1.6v3M12 1.6v3M16 1.6v3M8 19.4v3M12 19.4v3M16 19.4v3M1.6 8h3M1.6 12h3M1.6 16h3M19.4 8h3M19.4 12h3M19.4 16h3" />
      <rect x={4.6} y={4.6} width={14.8} height={14.8} rx={2.4} fill="var(--violet)" />
      <rect x={9} y={9} width={6} height={6} rx={0.8} fill="#6EF3FF" />
    </>
  ),
  fantasy: (
    <>
      <path d="M2.8 2.8h4.3v3h2.8v-3h4.2v3h2.8v-3h4.3v8l-2.2 2v9H5v-9l-2.2-2z" fill="var(--flame)" />
      <path d="M9.1 21.8v-4.2a2.9 2.9 0 0 1 5.8 0v4.2z" fill="var(--cab)" />
    </>
  ),
  eldritch: (
    <>
      <path
        d="M12 1.6a7.5 7.5 0 0 1 7.5 7.5c0 2.6-1 3.9-1 5.3 0 1.8 1.2 2.4 2.3 2.4 1 0 1.7.8 1.7 1.7 0 1-.8 1.7-1.9 1.7-2.4 0-3.8-1.3-4.4-3-.1 2.2.2 5-1.7 5-1.2 0-1.6-1-1.6-2.2v-2.2h-1.8V20c0 1.2-.4 2.2-1.6 2.2-1.9 0-1.6-2.8-1.7-5-.6 1.7-2 3-4.4 3-1.1 0-1.9-.7-1.9-1.7 0-.9.7-1.7 1.7-1.7 1.1 0 2.3-.6 2.3-2.4 0-1.4-1-2.7-1-5.3A7.5 7.5 0 0 1 12 1.6z"
        fill="var(--teal)"
      />
      <g stroke="none">
        <circle cx={9.1} cy={9.7} r={2.1} fill="#FFF" />
        <circle cx={14.9} cy={9.7} r={2.1} fill="#FFF" />
        <circle cx={9.5} cy={10} r={1.05} fill={INK} />
        <circle cx={14.5} cy={10} r={1.05} fill={INK} />
      </g>
    </>
  ),
};

/** The picture by itself, for next to the name. Anywhere else it's a `CityEmblem`, which says the name when it's asked. */
export const Emblem = ({ id, size = 19 }: { id: CityId; size?: number }) => (
  <svg className="emblem" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="var(--ink)" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    {EMBLEMS[id]}
  </svg>
);

/** Filled in, or only the outline of one. */
export function Star({ on = true, size = 14 }: { on?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={on ? 'star' : 'star star-off'}>
      {on ? (
        <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z" fill="currentColor" />
      ) : (
        <path d="M12 3.9l2.5 5.2 5.6.7-4.1 3.9 1.1 5.6L12 16.6l-5.1 2.7L8 13.7 3.9 9.8l5.6-.7z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
      )}
    </svg>
  );
}

/** 32 × 32, same ink as the drawings. */
const PICTURES: Record<ConditionId | AbilityId | PerkId | 'coin' | 'watch' | 'gauge', ReactNode> = {
  ...HAPPENING,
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
  unofficialPen: (
    <>
      <path d="M4 28l2.5-9.5L21 4l7 7-14.5 14.5z" fill="#A3213A" />
      <path d="M4 28l2.5-9.5 7 7z" fill="#FFE1A0" strokeWidth={2.2} />
      <path d="M17 8l7 7" stroke="var(--cab)" strokeWidth={3.4} />
      <path d="M17 29h11" strokeWidth={2.2} strokeDasharray="1 4" />
    </>
  ),
  filingDevice: (
    <>
      <path d="M4 9h24v19H4z" fill="#4B5A74" />
      <path d="M9 9V2.5h14V9" fill="#FFF" strokeWidth={2.2} />
      <circle cx={16} cy={18.5} r={6.5} fill="#8CFFEA" strokeWidth={2.2} />
      <path d="M16 14.5v4l-3 2" strokeWidth={2.4} />
      <path d="M8 13.5v.01M24 13.5v.01" stroke="#FF5B8E" strokeWidth={3} />
    </>
  ),
  rubberStamp: (
    <>
      <path d="M12.5 12h7l2 8h-11z" fill="#A8632B" />
      <circle cx={16} cy={8} r={5.5} fill="#A8632B" />
      <path d="M6 20h20v6H6z" fill="#A3213A" />
      <path d="M8 29.5h16" stroke="#A3213A" strokeWidth={2.6} />
      <path d="M27 5v6M24 8h6M5 9v5M2.5 11.5h5" stroke="var(--cab)" strokeWidth={2.4} />
    </>
  ),
  weatherEye: (
    <>
      <path d="M3 16C3 0 29 0 29 16c-3-3-6-3-8.7 0-2.6-3-6-3-8.6 0C9 13 6 13 3 16z" fill="var(--flame)" />
      <path d="M16 14v11c0 4-6 4-6 0" fill="none" strokeWidth={2.6} />
    </>
  ),
  lanyard: (
    <>
      <path d="M7 2l9 13 9-13" fill="none" stroke="#FF5B8E" strokeWidth={3.4} />
      <path d="M7 14h18v16H7z" fill="#FFF" />
      <circle cx={16} cy={20} r={3} fill="#8CFFEA" strokeWidth={1.8} />
      <path d="M11 26h10" strokeWidth={2.4} />
    </>
  ),
  guildCard: (
    <>
      <path d="M5 4h22v13c0 7-6 11-11 13-5-2-11-6-11-13z" fill="#A3213A" />
      <path d="M16 9l2 4.5 5 .5-3.7 3.2 1.2 4.8-4.5-2.6-4.5 2.6 1.2-4.8L9 14l5-.5z" fill="var(--cab)" strokeWidth={1.6} />
    </>
  ),
  tideTable: (
    <>
      <path d="M5 3h22v26H5z" fill="#FFE1A0" />
      <path d="M9 9h14M9 14h14" strokeWidth={2} />
      <path d="M8 22q4-5 8 0t8 0" fill="none" stroke="#2F6BD8" strokeWidth={3} />
    </>
  ),
  meter: (
    <>
      <path d="M5 11h22v16H5z" fill="var(--flame)" />
      <path d="M8.5 14.5h15v7h-15z" fill="#2B0B1E" strokeWidth={2} />
      <path d="M12 18h.01M16 18h.01M20 18h.01" stroke="var(--cab)" strokeWidth={3} />
      <path d="M16 11V4h9v4h-9" fill="var(--cab)" />
      <path d="M10 27v2M22 27v2" strokeWidth={3} />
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
      <Drawing name={name} />
    </svg>
  );
}

/** The same without its own svg, for inside another one. */
export const Drawing = ({ name }: { name: PictureId }) => <Ink width={2.6}>{PICTURES[name]}</Ink>;
