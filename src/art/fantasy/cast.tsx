import type { DriverId } from '../../game/types.ts';
import { type Drawing, Eyes, INK, Ink, Mouth } from '../kit.tsx';

/** The two who only drive in Fantasy City. How a portrait works is in `../portraits.tsx`. */

/** Dennis. He's asleep. */
const Dennis = () => (
  <>
    <path
      d="M80 108l-3-9 6 1-2-9 7 4 0-9 7 6 3-9 5 8 6-6 1 9 7-3-2 8 6 0-5 6 5 3z"
      fill="#7A4A2E"
    />
    <path d="M88 101l2-6M96 99l1-7M104 100l3-6M111 104l4-3" stroke="#B98A5E" strokeWidth={2.4} />
    <path d="M72 106c1-9 8-12 14-10 6 3 8 8 7 12z" fill="#F0D2A8" />
    <path d="M72 105v.1" strokeWidth={6} />
    <path d="M80 102q3 3 6 0" strokeWidth={2.4} />
    <g className="hover" strokeWidth={2.6}>
      <path d="M108 78h7l-7 8h7M115 62h6l-6 7h6" />
    </g>
  </>
);

const Hester: Drawing = ({ mood }) => (
  <Ink>
    <path d="M33 98c-9-9-14-20-15-31l-9 1 8-8c0-7 1-13 4-18l-9-3 13-3c3-4 7-8 12-10l-3-9 10 6c5-2 10-3 16-3 4 0 8 0 12 1l9-8-1 11c6 3 10 7 13 12l11-1-8 7c2 5 3 11 3 17l9 5-9 2c-1 12-5 24-12 32-5-3-8-8-9-14H42c-1 6-4 11-9 14z" fill="#A9502A" />
    <path d="M8 122c1-20 18-30 52-30s51 10 52 30z" fill="#3E7350" />
    <path d="M36 93c6 16 16 27 24 29 8-2 18-13 24-29-10-4-38-4-48 0z" fill="#E9D3A8" />
    <path d="M50 96l10 12 10-12M60 108v14" strokeWidth={2.6} />
    <path d="M30 96c3 12 12 22 22 26M90 96c-3 12-12 22-22 26" stroke="#2B5239" strokeWidth={5} />
    <path d="M48 113h24" strokeWidth={8} />
    <path d="M48 113h24" stroke="#C98A4B" strokeWidth={3.4} />
    <path d="M50 82h20v10c0 8-20 8-20 0z" fill="#E3AE86" />
    <ellipse cx={60} cy={62} rx={25} ry={27} fill="#F3C6A0" />
    <path d="M34 62c-2-24 10-33 27-33s28 10 25 32c-5-3-9-8-11-14-9 9-25 14-41 15z" fill="#BF6033" />
    <path d="M48 42q9-1 16-6M70 38q5 5 8 11" stroke="#8A3D1E" strokeWidth={2.4} />
    {/* It was in a hurry. So was she. */}
    <path d="M78 33c0-10 7-15 16-15 0 10-6 16-16 15z" fill="var(--go)" />
    <path d="M80 31l8-7" strokeWidth={2} />
    <path d="M38 34L22 38M31 36l-4-5" stroke="#7A4A2E" strokeWidth={4} />
    <g fill="#D98A5E" stroke="none">
      <circle cx={43} cy={71} r={1.8} />
      <circle cx={48} cy={74} r={1.8} />
      <circle cx={49} cy={69} r={1.6} />
      <circle cx={77} cy={71} r={1.8} />
      <circle cx={72} cy={74} r={1.8} />
      <circle cx={71} cy={69} r={1.6} />
    </g>
    {mood === 'good' ? (
      <Eyes mood="good" y={62} gap={11} />
    ) : (
      <>
        <g className="blink" stroke="none" fill={INK}>
          <circle cx={49} cy={63} r={3.7} />
          <circle cx={71} cy={63} r={3.7} />
        </g>
        <path d={mood === 'bad' ? 'M42 57l13 3M78 50q-8-5-14 2' : 'M42 57.5h13M65 57.5h13'} strokeWidth={3.4} />
      </>
    )}
    {/* Through her teeth. */}
    {mood === 'bad' ? (
      <>
        <path d="M50 78h20v7H50z" fill="#FFF" strokeWidth={2.8} />
        <path d="M56.5 78v7M63.5 78v7" strokeWidth={1.8} />
      </>
    ) : (
      <Mouth mood={mood} y={79} w={13} />
    )}
    <g transform="translate(-9 -4)">
      <Dennis />
    </g>
  </Ink>
);

const Pouncealot: Drawing = ({ mood }) => (
  <Ink>
    <path d="M62 24C56 6 74-6 104 4c1 12-14 12-18 24z" fill="var(--violet)" />
    <path d="M72 18q8-10 20-9" stroke="#B98BFF" strokeWidth={3} />
    <path d="M24 122V96h72v26z" fill="#98A2B5" />
    <path d="M60 100v22M38 112q22 6 44 0" strokeWidth={2.4} />
    <path d="M2 122c-2-20 8-32 24-31 12 2 16 14 14 31z" fill="#DBA045" />
    <path d="M8 110q12-6 30-2M12 100v.1M30 98v.1" strokeWidth={2.8} />
    <path d="M118 122c2-20-8-32-24-31-12 2-16 14-14 31z" fill="#5E86B8" />
    <path d="M96 100l7 5-4 6M82 114q14-6 32-2" strokeWidth={2.8} />
    <path d="M24 90V54c0-42 72-42 72 0v36l-9 9H33z" fill="#D3DAE6" />
    <path d="M36 52h48v30c0 13-10 20-24 20s-24-7-24-20z" fill="#EDB491" />
    <path d="M30 88c14 14 46 14 60 0l5 11c-18 15-52 15-70 0z" fill="var(--flame)" />
    <path d="M34 98l-10 22h15l7-15z" fill="var(--flame)" />
    <path d="M31 113l-3 6M38 114l-3 6" stroke="#FFC9B8" strokeWidth={2.6} />
    {/* The visor's from somebody else. It doesn't always stay up. */}
    <g transform={mood === 'bad' ? 'translate(0 7) rotate(7 60 40)' : undefined}>
      <path d="M21 47c2-25 76-25 78 0l-5 7c-12-5-56-5-68 0z" fill="#AAB5C8" />
      <path d="M38 42q8-3 15-3M67 39q8 0 15 3" strokeWidth={3} />
      <circle cx={25} cy={50} r={3.6} fill="#DBA045" strokeWidth={2.4} />
      <circle cx={95} cy={50} r={3.6} fill="#DBA045" strokeWidth={2.4} />
    </g>
    <g transform={mood === 'bad' ? 'translate(0 4)' : undefined}>
      {mood === 'calm' && <path d="M43 57l11-3M77 57l-11-3" strokeWidth={3.4} />}
      <Eyes mood={mood} y={64} gap={11} size={mood === 'bad' ? 0.9 : 1} />
      <path d="M57 69q3 4 6 0" strokeWidth={2.6} />
    </g>
    {mood === 'good' && <path d="M50 83h20q-2 9-10 9t-10-9z" fill="var(--maroon)" />}
    <path d="M60 77c-5-5-13-4-18 0-4 3-8 1-9-3-2 9 5 14 12 13 7 0 12-3 15-6 3 3 8 6 15 6 7 1 14-4 12-13-1 4-5 6-9 3-5-4-13-5-18 0z" fill="#B9612B" />
    {/* He's very proud of it. */}
    <path d="M74 107h17v8c0 5-17 5-17 0z" fill="var(--cab)" strokeWidth={2.6} />
    <path d="M77 111h3.5M84 111h3.5M80.5 114.5h3.5" strokeWidth={3} strokeLinecap="butt" />
  </Ink>
);

export const FANTASY_ART = { hester: Hester, pouncealot: Pouncealot } satisfies Partial<Record<DriverId, Drawing>>;
