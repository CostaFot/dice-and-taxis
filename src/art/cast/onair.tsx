import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, INK, Ink, Mouth, type Mood, Puff } from '../kit.tsx';

/** Two who stream and two who sing. How a portrait works is in `../portraits.tsx`. */

/** Big shiny ones, for anybody who's pleased to see you. Closed when they're delighted, and small when it's gone wrong. */
function Bright({ mood, y, gap, r = 7, iris }: { mood: Mood; y: number; gap: number; r?: number; iris: string }) {
  const sides = [60 - gap, 60 + gap];
  if (mood === 'good') return <>{sides.map((x) => <path key={x} d={`M${x - r} ${y + 3}q${r}-${r * 1.7} ${r * 2} 0`} strokeWidth={4} />)}</>;
  return (
    <g className="blink">
      {sides.map((x) => (
        <g key={x} stroke="none">
          <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill={INK} />
          <ellipse cx={x} cy={y + r * 0.45} rx={r * 0.62} ry={r * 0.6} fill={iris} />
          <circle cx={x + r * 0.32} cy={y - r * 0.48} r={r * (mood === 'bad' ? 0.44 : 0.36)} fill="#FFF" />
          <circle cx={x - r * 0.35} cy={y + r * 0.42} r={r * 0.18} fill="#FFF" />
        </g>
      ))}
    </g>
  );
}

const SKIN = '#D2A468';
const EARTH = '#B88A52';

const Tattie: Drawing = ({ mood, forms }) => {
  const thrilled = forms.includes('goalReached');
  return (
    <Ink>
      {/* What came of a year at the back of a cupboard. She's very proud of them. */}
      <g transform={mood === 'bad' ? 'translate(1 12) rotate(14 58 24)' : 'translate(1 12)'}>
        <path d="M56 24q-2-9-8-13M60 24q2-10 9-15" stroke="#5E8C3A" strokeWidth={4.4} />
        <path d="M49 13C37 14 32 8 31 0c11-1 18 4 18 13z" fill="#9CCB5B" />
        <path d="M68 10c0-9 7-14 19-12-1 10-8 15-19 12z" fill="#9CCB5B" />
        {thrilled && (
          <>
            <Puff width={2.6} fill="#FFF" dots={[[53, 12, 4], [60, 7, 4], [67, 12, 4], [64, 19, 4], [56, 19, 4]]} />
            <circle cx={60} cy={13.4} r={3.6} fill="var(--cab)" strokeWidth={2} />
          </>
        )}
      </g>
      <path d="M54 27c20-6 38 3 42 25 2 12 12 22 12 40 0 14-4 24-8 32H20C10 112 10 96 16 84c5-9 1-18 5-29 5-15 17-24 33-28z" fill={SKIN} />
      <path d="M86 34c5 5 8 11 9 18 2 12 12 22 12 40 0 14-4 24-8 30H82c14-30 16-60 4-88z" fill={EARTH} stroke="none" />
      <path d="M31 50q4-11 14-15" stroke="#F1D9AC" strokeWidth={5} />
      {/* These are the ones that can't see. */}
      <g stroke="#8D6436" strokeWidth={2.8}>
        <path d="M70 38q3 3 6 1M25 82q2 3 5 2M92 84q3 2 5-1M50 34q2 2 4 0" />
      </g>
      <Cheeks y={78} gap={25} color="#F0785A" />
      <Bright mood={mood} y={64} gap={15} iris="#7A4B22" />
      <path d={mood === 'bad' ? 'M38 51l11-4M82 51l-11-4' : 'M38 50q6-5 11-2M82 50q-6-5-11-2'} stroke="#8D6436" strokeWidth={3} />
      <Mouth mood={mood} y={80} w={mood === 'good' ? 20 : 14} />
      {/* Chat's in here. */}
      <path d="M20 62C18 32 38 21 60 21s41 12 40 41" stroke={INK} strokeWidth={9} />
      <path d="M20 62C18 32 38 21 60 21s41 12 40 41" stroke="#F4E9D5" strokeWidth={4} />
      <path d="M12 56h11v25H12q-6-12 0-25zM97 56h11q6 13 0 25H97z" fill="#4FB3C4" />
      <path d="M18 81q3 13 21 12" strokeWidth={3} />
      <circle cx={41} cy={93} r={3.6} fill="var(--flame)" strokeWidth={2.4} />
      {/* It's foil. She made it herself. */}
      <path d="M8 124c0-18 8-25 22-27l12 10h36l12-10c14 2 22 9 22 27z" fill="#D5DDE3" />
      <path d="M30 97l12 10-4 17M90 97l-12 10 4 17" fill="none" />
      <path d="M42 106h36l-4 10H46z" fill="#F4E9D5" />
      <path d="M16 112l8 3-4 6M29 105l3 8-6 7M104 112l-8 3 4 6M91 105l-3 8 6 7" stroke="#8FA0AC" strokeWidth={2.4} />
      <path d="M22 106l5 1M96 118l5-5" stroke="#FFF" strokeWidth={3} />
      {thrilled && (
        <g fill="#FF6F7F" strokeWidth={2.4}>
          <path d="M12 40c-7-6-6-13-1-13 3 0 4 2 5 4 1-3 4-5 6-3 4 3 1 9-10 12zM107 34c-6-4-6-10-2-11 2 0 4 1 4 3 1-2 4-4 6-2 3 3 0 8-8 10z" />
        </g>
      )}
    </Ink>
  );
};

const Misty: Drawing = ({ mood, forms }) => {
  const sunny = forms.includes('sunnySpell');
  const hair = sunny ? '#FFB08A' : '#F28C8C';
  return (
    <Ink>
      {sunny && (
        <g>
          <path d="M96 3v7M113 20h-7M108 8l-5 5M84 8l4 4M109 33l-5-4" stroke="#F7C948" strokeWidth={4} />
          <circle cx={92} cy={24} r={16} fill="#F7C948" />
        </g>
      )}
      {/* It isn't hair. It's a cloud, and it followed her home. */}
      <Puff fill={hair} dots={[[28, 90, 14], [92, 90, 14], [20, 68, 15], [100, 68, 15], [24, 44, 16], [96, 44, 16], [42, 27, 17], [78, 27, 17], [60, 20, 16]]} />
      <path d="M30 36h60v62H30z" fill={hair} stroke="none" />
      <path d="M8 124c1-19 15-27 52-27s51 8 52 27z" fill="#A277AC" />
      <path d="M47 106l13 18 13-18" fill="#FFF0E8" />
      <path d="M36 58c0-16 9-25 24-25s24 9 24 25c0 18-10 31-24 31S36 76 36 58z" fill="#FFD5B8" />
      <Cheeks y={72} gap={16} color={mood === 'good' || sunny ? '#FF5F6B' : '#FF9C8F'} />
      {mood === 'good' ? (
        // It's a smile. She'd rather that you didn't mention it.
        <>
          <Bright mood="calm" y={63} gap={11.5} r={5.6} iris="#703F79" />
          <path d="M42 53l10-2M78 53l-10-2" strokeWidth={2.8} />
          <path d="M55 79q4 4 11-2" />
        </>
      ) : (
        <>
          <Bright mood={mood} y={64} gap={11.5} r={5.6} iris="#703F79" />
          {/* As far open as they go. */}
          <path d="M41 55h15v5q-7-2-15 3zM79 55H64v5q7-2 15 3z" fill="#FFD5B8" stroke="none" />
          <path d="M41 63q7-5 15-3M79 63q-7-5-15-3" strokeWidth={3.4} />
          <path d={mood === 'bad' ? 'M42 55l10-5M78 55l-10-5' : 'M42 53l10-1M78 53l-10-1'} strokeWidth={2.8} />
          <path d={mood === 'bad' ? 'M53 81q3-5 7-1t7-1' : sunny ? 'M55 79h10' : 'M54 80q6-4 12 0'} />
        </>
      )}
      {/* Her fringe. There's more on the way from the west. */}
      <Puff fill={hair} dots={[[36, 46, 9], [48, 39, 10], [62, 38, 10], [76, 41, 10], [86, 50, 8]]} />
      <path d="M28 38q4-9 12-10M74 20q7 1 10 7M18 64q2-5 6-6" stroke="#FFD5B8" strokeWidth={3.4} />
      <path d="M88 36l-9 11h7l-4 11 12-14h-7l5-8z" fill="#F7C948" strokeWidth={2.6} />
      {/* Whatever the weather. */}
      <path d="M36 91q24 13 48 0l4 11q-28 14-56 0z" fill="#F7C948" />
      <path d="M72 104l12-3 6 21H76z" fill="#F7C948" />
      <path d="M46 98l-2 7M60 100v8M78 113l9-2" stroke="#C98F1E" strokeWidth={2.4} />
      <path d="M22 107l3 14M98 107l-3 14" stroke="#703F79" strokeWidth={2.6} />
      {mood === 'bad' && <path d="M12 88l-3 9M23 108l-2 6M108 88l-3 9M99 107l-2 5" stroke="#8FD0F0" strokeWidth={4} />}
    </Ink>
  );
};

const Lyra: Drawing = ({ mood }) => (
  <Ink>
    {/* Whatever's in the glovebox, it's on. */}
    <circle className="glow" cx={60} cy={60} r={54} fill="#8FD12A" stroke="none" opacity={0.3} />
    {/* Her hair's a lyre. It's always in tune. */}
    <path d="M36 52C12 44 6 22 20 7c4-4 10-2 10 3-9 8-6 20 10 26zM84 52c24-8 30-30 16-45-4-4-10-2-10 3 9 8 6 20-10 26z" fill="#B7E532" />
    <path d="M26 12h68" stroke={INK} strokeWidth={7.5} />
    <path d="M26 12h68" stroke="#E9F4A8" strokeWidth={3} />
    <g stroke="#F5F0DC" strokeWidth={2.2}>
      <path d={mood === 'bad' ? 'M42 14l3 22M51 14l-2 16M60 14l3 14M69 14l-2 16M78 14l-4 22' : 'M42 14v22M51 14v16M60 14v14M69 14v16M78 14v22'} />
    </g>
    <path d="M30 96C22 66 28 30 60 30s38 36 30 66q-6 6-14 2H44q-8 4-14-2z" fill="#B7E532" />
    <path d="M10 124c2-18 16-26 50-26s48 8 50 26z" fill="#F5F0DC" />
    <path d="M42 98l18 26 18-26-8-4H50z" fill="#303C71" />
    <path d="M52 84h16v12q-8 8-16 0z" fill="#D9E78C" />
    <path d="M38 60c0-16 8-24 22-24s22 8 22 24c0 17-9 29-22 29S38 77 38 60z" fill="#F4F8CF" />
    <path d="M36 64c-2-20 6-32 24-32s26 12 24 32c-4-4-7-9-8-15-5-1-9-4-12-8-5 7-13 10-20 9-1 6-4 11-8 14z" fill="#B7E532" />
    <path d="M44 41q-5 5-6 12M73 38q6 4 8 12M34 74q-1 10 1 18M86 74q1 10-1 18" stroke="#6F9A12" strokeWidth={2.6} />
    <Cheeks y={74} gap={14} color="#FFB6A3" />
    <Bright mood={mood} y={64} gap={11} r={5.4} iris="#303C71" />
    <path d={mood === 'bad' ? 'M43 55l9-3M77 55l-9-3' : 'M43 54q5-3 9-1M77 54q-5-3-9-1'} stroke="#6F9A12" strokeWidth={2.8} />
    {mood === 'good' ? <ellipse cx={60} cy={80} rx={5} ry={5.6} fill="var(--maroon)" /> : <Mouth mood={mood} y={79} w={10} />}
    <path d="M24 107l7 16M96 107l-7 16" strokeWidth={2.6} />
    {/* A tuning fork, for a brooch. She's never needed it. */}
    <path d="M85 104v5q3 4 6 0v-5M88 111v7" stroke="#303C71" strokeWidth={2.8} />
    {/* You can see that she's only shining on it. */}
    <g stroke="#FFF" strokeWidth={1.6} opacity={0.34}>
      <path d="M20 46h80M18 58h84M18 70h84M20 82h80M12 106h96M10 116h100" />
    </g>
  </Ink>
);

const Viola: Drawing = ({ mood }) => (
  <Ink>
    <path d="M8 124c2-19 18-26 52-26s50 7 52 26z" fill="#24203E" />
    <path d="M34 22h52v64H34z" fill="#5B3796" stroke="none" />
    <path d="M50 82h20v14H50z" fill="#7C4C36" />
    <path d="M38 58c0-17 8-26 22-26s22 9 22 26c0 18-9 31-22 31S38 76 38 58z" fill="#A66A48" />
    <Cheeks y={72} gap={14} color="#D8485E" />
    {mood === 'good' ? (
      <path d="M42 63q6-8 12 0M66 63q6-8 12 0" strokeWidth={3.8} />
    ) : (
      <>
        <g className="blink">
          <path d={mood === 'bad' ? 'M41 62q7-9 14 0-7 8-14 0zM65 62q7-9 14 0-7 8-14 0z' : 'M41 63q7-8 14 0-7 6-14 0zM65 63q7-8 14 0-7 6-14 0z'} fill="#FFF" strokeWidth={2.6} />
          <circle cx={48} cy={62} r={3.4} fill={INK} stroke="none" />
          <circle cx={72} cy={62} r={3.4} fill={INK} stroke="none" />
        </g>
        <path d="M41 62l-4-3M79 62l4-3" strokeWidth={3} />
      </>
    )}
    {/* One of them's always up. It's waiting for a reason. */}
    <path d={mood === 'bad' ? 'M41 49l12 4M79 49l-12 4' : 'M41 54q6-4 12-1M67 48q7-6 13 0'} strokeWidth={3.6} />
    <circle cx={74} cy={76} r={1.8} fill={INK} stroke="none" />
    {mood === 'good' ? (
      <path d="M50 75h20q0 12-10 12T50 75z" fill="#C22B50" />
    ) : mood === 'bad' ? (
      <ellipse cx={60} cy={80} rx={6} ry={5} fill="#C22B50" />
    ) : (
      <path d="M52 78q4-4 8-1 4-3 8 1-8 8-16 0z" fill="#C22B50" strokeWidth={2.8} />
    )}
    {/* If it closes, that's the end, and you can clap. */}
    <path d="M60 14C30 12 16 34 16 62c0 6-2 12-6 18l20 4c6-16 10-44 30-70z" fill="#9B63E6" />
    <path d="M60 14c30-2 44 20 44 48 0 6 2 12 6 18l-20 4C84 68 80 40 60 14z" fill="#9B63E6" />
    <path d="M10 88q-4 14 0 28 11 3 20-1 2-15-2-27zM110 88q4 14 0 28-11 3-20-1-2-15 2-27z" fill="#9B63E6" />
    <path d="M48 22C36 34 27 50 23 76M36 22c-8 10-13 24-14 40M72 22c12 12 21 28 25 54M84 22c8 10 13 24 14 40M17 94v20M24 95l1 18M103 94v20M96 95l-1 18" stroke="#6A3BB0" strokeWidth={2.8} />
    <path d="M44 24q-10 9-14 20" stroke="#D7B8FF" strokeWidth={3.4} />
    <path d="M7 78q12 8 25 3l-1 10q-13 4-25-2zM113 78q-12 8-25 3l1 10q13 4 25-2z" fill="#FFCF5C" strokeWidth={3} />
    {/* A pelmet. It came with the hair. */}
    <path d="M22 20C30 6 90 6 98 20q-5 10-13 1-6 11-13 1-6 10-12 1-6 9-12-1-7 10-13-1-8 9-13-1z" fill="#FFCF5C" />
    {/* It's a ruff. It gets her to the front of any queue. */}
    <path d="M28 104q-1-10 8-10 3-8 12-3 6-7 12 0 6-7 12 0 9-5 12 3 9 0 8 10-4 9-11 4-4 8-11 3-5 7-10 1-5 6-10-1-7 5-11-3-7 5-11-4z" fill="#F7EAF7" />
    <path d="M42 94l2 9M54 92l1 11M66 92l-1 11M78 94l-2 9" stroke="#B99ACB" strokeWidth={2.4} />
  </Ink>
);

export const ONAIR_ART = { tattie: Tattie, misty: Misty, lyra: Lyra, viola: Viola } satisfies Partial<Record<DriverId, Drawing>>;
