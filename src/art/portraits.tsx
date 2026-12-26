import type { CSSProperties } from 'react';
import { driver } from '../content/drivers.ts';
import type { DriverId, FormId } from '../game/types.ts';
import { LEGENDS_ART } from './cast/legends.tsx';
import { TOWN_ART } from './cast/town.tsx';
import { ONAIR_ART } from './cast/onair.tsx';
import { MOVIE_ART } from './cast/movie.tsx';
import { SCIFI_ART } from './cast/scifi.tsx';
import { ELDRITCH_ART } from './eldritch/cast.tsx';
import { FANTASY_ART } from './fantasy/cast.tsx';
import { WONDERS_ART } from './cast/wonders.tsx';
import { Cheeks, type Drawing, Eyes, INK, Ink, type Mood, Mouth, Puff } from './kit.tsx';

const Doris: Drawing = ({ mood }) => (
  <Ink>
    <path d="M12 122c1-22 20-30 48-30s47 8 48 30z" fill="#C29BFF" />
    <path d="M47 92l13 15 13-15z" fill="#FFF" />
    <g fill="#FFF" strokeWidth={2.2}>
      <circle cx={42} cy={95} r={4} />
      <circle cx={49} cy={101} r={4} />
      <circle cx={60} cy={104} r={4} />
      <circle cx={71} cy={101} r={4} />
      <circle cx={78} cy={95} r={4} />
    </g>
    <Puff
      fill="#F6F3FD"
      dots={[
        [34, 62, 11], [32, 46, 11], [40, 32, 12], [54, 24, 12], [69, 24, 12], [82, 33, 12], [88, 47, 11], [86, 62, 11],
      ]}
    />
    <ellipse cx={60} cy={63} rx={25} ry={27} fill="#F8CFAF" />
    <Puff fill="#F6F3FD" dots={[[42, 42, 9], [54, 36, 9], [67, 36, 9], [79, 43, 9]]} />
    <Cheeks y={76} gap={16} />
    <g fill="#FFF" stroke="var(--pink-deep)" strokeWidth={3.4}>
      <circle cx={48.5} cy={61} r={10} />
      <circle cx={71.5} cy={61} r={10} />
      <path d="M58.5 60q1.5-2 3 0" fill="none" />
    </g>
    {mood === 'good' ? (
      <>
        <path d="M43.5 62q5-6 10 0" />
        <path d="M66.5 61h10" />
      </>
    ) : (
      <Eyes mood={mood} y={61} gap={11.5} size={mood === 'bad' ? 0.8 : 1} />
    )}
    {mood === 'bad' ? <circle cx={60} cy={81} r={4} fill="var(--maroon)" strokeWidth={3} /> : <path d={mood === 'good' ? 'M51 78q12 9 18-3' : 'M53 79q7 5 14 0'} />}
  </Ink>
);

const Kev: Drawing = ({ mood }) => {
  const slipped = mood === 'bad';
  return (
    <Ink>
      <path d="M14 122c2-20 18-28 46-28s44 8 46 28z" fill="#23276B" />
      <path d="M22 106l12 16M98 106l-12 16" stroke="var(--lime)" strokeWidth={5} />
      <path d="M44 95l16 14 16-14-4-9H48z" fill="#EDBB90" />
      <path d="M45 97q15 21 30 0" stroke="var(--cab-deep)" strokeWidth={4.5} />
      <path d="M34 50c0 26 11 42 26 42s26-16 26-42z" fill="#EDBB90" />
      <path d="M35 60c-7-3-8 10 1 11M85 60c7-3 8 10-1 11" fill="#EDBB90" />
      <path d="M32 56l-7-17 12 3-3-19 14 10 7-22 11 19 13-15 2 19 13-3-7 25c-9-9-46-9-55 0z" fill="#824619" />
      <g fill="#FFE45C" stroke="none">
        <path d="M27 41l8 2 1 6zM36.5 26l9 7-6 4zM55.5 15l7 13-11 3zM78 20l1 12-9 1zM92 38l-9 2-1 7z" />
      </g>
      {slipped && <Eyes mood="bad" y={57} gap={11} size={0.95} />}
      <g transform={slipped ? 'translate(0 13) rotate(-5 60 60)' : undefined}>
        <path d="M34 54h52c1 12-6 16-14 16-7 0-8-7-12-7s-5 7-12 7c-8 0-15-4-14-16z" fill="var(--orange)" />
        <path d="M41 59h10M68 59h7" stroke="#FFD3A6" strokeWidth={3} />
      </g>
      {mood === 'good' ? (
        <g>
          <path d="M47 77h26c-1 8-6 11-13 11s-12-3-13-11z" fill="#FFF" />
          <path d="M53 77.5v9M60 77.5v10M67 77.5v9" strokeWidth={2} />
          <path d="M61 78.5h5v7.5h-5z" fill="var(--cab-deep)" stroke="none" />
        </g>
      ) : (
        <path d={slipped ? 'M52 85q4-4 8 0t8 0' : 'M50 80q12 5 19-4'} />
      )}
    </Ink>
  );
};

const Norman: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 122c0-24 18-32 50-32s50 8 50 32z" fill="#7E8E3D" />
    <path d="M28 96c-8-20-4-50 32-50s40 30 32 50c-16 12-48 12-64 0z" fill="#68772E" />
    <path d="M50 108v14M70 108v14" stroke="#EAE3C3" strokeWidth={3} />
    <ellipse cx={60} cy={62} rx={25} ry={29} fill="#EBC19C" />
    <path d="M35 66c0 22 4 30 11 34l3-5 5 9 5-7 6 9 5-9 6 5c7-6 9-14 9-36-3 8-8 10-13 8-6-3-18-3-24 0-5 2-10 0-13-8z" fill="#9D876B" />
    {mood === 'good' ? (
      <path d="M50 79q11 9 21-3" fill="var(--maroon)" />
    ) : mood === 'bad' ? (
      <ellipse cx={60} cy={82} rx={6} ry={5} fill="var(--maroon)" strokeWidth={3} />
    ) : (
      <path d="M53 81l14-2" />
    )}
    <circle cx={49} cy={58} r={mood === 'bad' ? 10 : 8.5} fill="#FFF" strokeWidth={3} />
    <circle cx={72} cy={58} r={6.5} fill="#FFF" strokeWidth={3} />
    <circle cx={mood === 'good' ? 51 : 49} cy={58} r={2.2} fill={INK} stroke="none" />
    <circle cx={mood === 'good' ? 73 : 72} cy={58} r={3.6} fill={INK} stroke="none" />
    <path d={mood === 'bad' ? 'M38 44l17-3M65 45l13 2' : 'M39 46l17-1M65 49l14-5'} stroke="#705E47" strokeWidth={5} />
    <path d="M28 48l5-20 15 2 9-23 13 20 16-4 6 25-9-5-11 5-12-6-12 6-10-5z" fill="#E5DCDF" />
    <path d="M57 7l-9 23 10 9 12-12zM33 28l6 15M86 23l-7 18" strokeWidth={2.2} />
    <path d="M57 11l-7 18 8 7z" fill="#FAF6F7" stroke="none" />
    <path d="M69 29l12-3-3 14-8 3z" fill="#C4B5BA" stroke="none" />
  </Ink>
);

const Bernadette: Drawing = ({ mood }) => (
  <Ink>
    <circle cx={60} cy={52} r={47} fill="#FFE27A" stroke="none" />
    <path d="M60 52L22 24M60 52L40 8M60 52L80 8M60 52L98 24M60 52L108 56M60 52L12 56" stroke="#FFF6C2" strokeWidth={6} />
    <path d="M60 8c-30 0-37 28-38 58-1 24-10 34-12 56h100c-2-22-11-32-12-56C97 36 90 8 60 8z" fill="#2F3480" />
    <path d="M29 84c8 18 54 18 62 0l5 26c-20 14-52 14-72 0z" fill="#FFF" />
    <path d="M60 25c-21 0-30 15-30 36s11 35 30 35 30-14 30-35-9-36-30-36z" fill="#FFF" />
    <ellipse cx={60} cy={63} rx={23.5} ry={26} fill="#F9C6A5" />
    <Cheeks y={72} gap={15} color="#FF4A5E" />
    {mood === 'bad' ? (
      <>
        <path d="M42 51l12 6M78 51l-12 6" strokeWidth={4} />
        <circle cx={50} cy={62} r={3.4} fill={INK} stroke="none" />
        <circle cx={70} cy={62} r={3.4} fill={INK} stroke="none" />
        <path d="M50 75h20v7H50z" fill="#FFF" strokeWidth={3} />
        <path d="M57 75v7M63 75v7" strokeWidth={2} />
        <path d="M76 42l3 4M81 40l-1 5" stroke="var(--flame)" strokeWidth={2.5} />
      </>
    ) : (
      <>
        {mood === 'good' ? <Eyes mood="good" y={61} gap={10} /> : <path d="M45 59q5 5 10 0M65 59q5 5 10 0" />}
        <Mouth mood={mood} y={76} w={13} />
      </>
    )}
    <path d="M60 101v15M54.5 106h11" stroke="var(--cab-deep)" strokeWidth={4.5} />
  </Ink>
);

const Barry: Drawing = ({ mood }) => (
  <Ink>
    <path d="M4 122c0-22 22-30 56-30s56 8 56 30z" fill="#3E8F4E" />
    <path d="M28 70c-8-6-10 14 2 14M92 70c8-6 10 14-2 14" fill="#F4B78F" />
    <path d="M60 28c-24 0-35 15-35 35 0 24 15 36 35 36s35-12 35-36c0-20-11-35-35-35z" fill="#F4B78F" />
    <path d="M27 60c-6-2-7-16 3-20 0 8 2 12-3 20zM93 60c6-2 7-16-3-20 0 8-2 12 3 20z" fill="#80471D" />
    <path d="M50 30q6-9 13-5M58 29q8-7 14 0" strokeWidth={3} />
    <path d="M36 95h48l6 27H30z" fill="#FFF" />
    <path d="M52 106c4-6 12-3 11 3 5 2 2 9-4 7-7 4-13-4-7-10z" fill="var(--flame)" stroke="none" />
    <circle cx={75} cy={112} r={2.5} fill="var(--flame)" stroke="none" />
    <Eyes mood={mood} y={54} gap={14} />
    <path d={mood === 'bad' ? 'M38 44l12-5M82 44l-12-5' : 'M39 42q6-4 12-1M81 42q-6-4-12-1'} stroke="#80471D" strokeWidth={4.5} />
    {mood === 'good' && <path d="M52 82c0 16 17 16 17 0z" fill="#FF7E86" />}
    <path
      d={
        mood === 'bad'
          ? 'M60 70c-10-5-26 2-30 22 10 1 24-3 30-11 6 8 20 12 30 11-4-20-20-27-30-22z'
          : 'M60 70c-10-7-28-3-33 9 9 10 26 11 33 2 7 9 24 8 33-2-5-12-23-16-33-9z'
      }
      fill="#80471D"
    />
    <ellipse cx={60} cy={66} rx={8} ry={7} fill="#F09A78" />
    <g fill="#FED98D" stroke="none">
      <circle cx={42} cy={79} r={2} />
      <circle cx={49} cy={83} r={1.7} />
      <circle cx={76} cy={81} r={2} />
      <circle cx={83} cy={77} r={1.6} />
    </g>
  </Ink>
);

const Gloria: Drawing = ({ mood }) => (
  <Ink>
    <path d="M60 3C30 1 13 24 20 48c-10 16-4 38 14 42h52c18-4 24-26 14-42C107 24 90 1 60 3z" fill="var(--orange)" />
    <path d="M38 14c-10 8-13 20-9 31M84 15c9 7 12 18 9 29M60 10c-9 2-15 9-16 17" stroke="#D14A00" strokeWidth={3} />
    <path d="M8 122c0-20 14-30 30-32l22 14 22-14c16 2 30 12 30 32z" fill="#FCC234" />
    <g fill="#905008" stroke="none">
      <circle cx={24} cy={108} r={3.5} />
      <circle cx={36} cy={100} r={3} />
      <circle cx={34} cy={115} r={3.5} />
      <circle cx={96} cy={108} r={3.5} />
      <circle cx={85} cy={99} r={3} />
      <circle cx={87} cy={115} r={3.5} />
    </g>
    <path d="M50 80h20v14l-10 9-10-9z" fill="#FAD4B4" />
    <path d="M60 32c-17 0-24 13-24 29s10 29 24 29 24-13 24-29-7-29-24-29z" fill="#FAD4B4" />
    <path d="M34 48c4-16 16-22 28-20 12-2 22 4 25 20-9-3-15-9-19-13-8 8-22 13-34 13z" fill="var(--orange)" />
    <g transform={mood === 'bad' ? 'translate(1 5) rotate(7 60 58)' : undefined}>
      <path d="M58 60c-2 8-7 10-13 9-7-1-11-8-14-20 9 5 27 1 27 11zM62 60c2 8 7 10 13 9 7-1 11-8 14-20-9 5-27 1-27 11z" fill="#CCFBF1" stroke="#07897C" strokeWidth={4} />
    </g>
    {mood === 'bad' ? (
      <>
        <circle cx={47} cy={60} r={2.5} fill={INK} stroke="none" />
        <circle cx={73} cy={62} r={2.5} fill={INK} stroke="none" />
      </>
    ) : (
      <Eyes mood={mood} y={60} gap={13} size={0.9} />
    )}
    {mood === 'good' ? (
      <path d="M50 76h20c-1 8-5 11-10 11s-9-3-10-11z" fill="#FFF" stroke="var(--flame-deep)" strokeWidth={4} />
    ) : mood === 'bad' ? (
      <ellipse cx={60} cy={80} rx={5} ry={4} fill="var(--maroon)" stroke="var(--flame-deep)" strokeWidth={4} />
    ) : (
      <path d="M51 79c3-4 6-4 9-1 3-3 6-3 9 1-3 5-15 5-18 0z" fill="var(--flame)" strokeWidth={2.5} />
    )}
    <circle cx={33} cy={80} r={5.5} stroke="var(--cab-deep)" strokeWidth={3.5} />
    <circle cx={87} cy={80} r={5.5} stroke="var(--cab-deep)" strokeWidth={3.5} />
    <path d="M42 102h9l3-5h12l3 5h9v17H42z" fill="#4A2B3A" />
    <circle cx={60} cy={110} r={6.5} fill="#93DCFF" />
    {mood === 'good' && <path d="M78 88l3 8 8 1-6 6 2 8-7-5-7 5 2-8-6-6 8-1z" fill="#FFF199" strokeWidth={2.5} />}
  </Ink>
);

const Handbrake: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 122c2-22 18-30 50-30s48 8 50 30z" fill="#2B2440" />
    <path d="M36 96q24 20 48 0l-6-10H42z" fill="#453A66" />
    <path d="M51 104v12M69 104v12" stroke="#FFF" strokeWidth={3} />
    <path d="M60 34c-18 0-25 12-25 28s11 32 25 32 25-16 25-32-7-28-25-28z" fill="#8F5A3A" />
    {mood === 'calm' ? (
      <>
        <circle cx={50} cy={62} r={5.5} fill="#FFF" strokeWidth={2.8} />
        <circle cx={70} cy={62} r={5.5} fill="#FFF" strokeWidth={2.8} />
        <circle cx={51} cy={63.5} r={2.6} fill={INK} stroke="none" />
        <circle cx={71} cy={63.5} r={2.6} fill={INK} stroke="none" />
        <path d="M44 61c0-8 12-8 12 0zM64 61c0-8 12-8 12 0z" fill="#8F5A3A" strokeWidth={2.8} />
      </>
    ) : (
      <Eyes mood={mood} y={62} gap={10} />
    )}
    <path d="M57 70q3 3 6 0" strokeWidth={2.8} />
    <path d="M51 86c2 8 16 8 18 0-5-3-13-3-18 0z" fill={INK} stroke="none" />
    {mood === 'good' ? <Mouth mood="good" y={77} w={16} /> : <Mouth mood={mood} y={79} w={14} />}
    <path d="M33 45l6-26c10-8 32-8 42 0l6 26z" fill="#1AE1D1" />
    <path d="M22 54c2-8 12-13 38-13s36 5 38 13c-6 3-10-2-38-2s-32 5-38 2z" fill="var(--teal)" />
    <path d="M42 34l5-7 5 7 5-7 5 7 5-7 5 7 5-7" stroke="var(--pink)" strokeWidth={3.5} />
    <path d="M27 60C22 4 98 4 93 60" strokeWidth={5.5} />
    <rect x={18} y={54} width={15} height={25} rx={7} fill="var(--cab)" />
    <rect x={87} y={54} width={15} height={25} rx={7} fill="var(--cab)" />
  </Ink>
);

const Steve: Drawing = ({ mood }) => (
  <Ink>
    <path d="M12 122c2-22 18-30 48-30s46 8 48 30z" fill="var(--blue)" />
    <path d="M44 93l16 20 16-20-5-8H49z" fill="#FFF" />
    <path d="M60 101l-5 6 5 15 5-15z" fill="var(--flame)" strokeWidth={2.8} />
    <path d="M34 62c-7-3-8 11 1 12M86 62c7-3 8 11-1 12" fill="#EBB88F" />
    <path d="M60 30c-18 0-25 12-25 30s10 33 25 33 25-15 25-33-7-30-25-30z" fill="#EBB88F" />
    <path d="M33 56c-3-22 8-34 28-34 18 0 29 11 26 34-4-6-5-11-7-15-12 2-26 1-37-5-1 8-5 14-10 20z" fill="#4E3423" />
    <path d="M37 52h46M60 54q-1 3 0 5" stroke="#E0A000" strokeWidth={3} />
    <path d="M38 53h19c1 12-3 17-9 17s-11-6-10-17zM63 53h19c1 11-4 17-10 17s-10-5-9-17z" fill="#402C33" stroke="#E0A000" strokeWidth={3} />
    <path d="M42 58l5-3M67 58l5-3" stroke="#7F9BE0" strokeWidth={2.8} />
    <Mouth mood={mood} y={mood === 'good' ? 86 : 87} w={10} />
    <g
      transform={
        mood === 'bad' ? 'translate(5 7) rotate(52 64 79)' : mood === 'good' ? 'rotate(-9 60 78)' : 'rotate(7 60 78)'
      }
    >
      <path d="M43 81c1-7 9-8 17-6 8-2 16-1 17 6-6 1-10 0-13-1-3 2-6 2-8 0-3 1-7 2-13 1z" fill="#1F1A1C" strokeWidth={2.5} />
      <path d="M41 78l7-3 1 4-7 3z" fill="#F8F1D8" stroke="none" />
    </g>
    <path d="M89 70c5 3 5 6 1 8s-4 5 0 7 4 5 0 7-3 4 1 6" stroke="#F5F4F4" strokeWidth={5} />
    <path d="M89 70c5 3 5 6 1 8s-4 5 0 7 4 5 0 7-3 4 1 6" strokeWidth={2} />
    <g transform="rotate(-6 33 109)">
      <rect x={20} y={102} width={27} height={15} rx={2} fill="#FFF" strokeWidth={2.5} />
      <path d="M20 107h27" stroke="var(--flame)" strokeWidth={5} />
      <path d="M25 113h17" strokeWidth={2} />
    </g>
  </Ink>
);

const Tiny: Drawing = ({ mood }) => (
  <Ink>
    <path d="M-6 124c-4-36 20-46 42-52h48c22 6 46 16 42 52z" fill="#FFA6C6" />
    <path d="M60 76v46" stroke="#E0487F" strokeWidth={3} />
    {[[16, 104], [36, 90], [38, 112], [84, 90], [82, 112], [104, 104]].map(([x = 0, y = 0]) => (
      <g key={`${x}-${y}`} stroke="none">
        {[0, 72, 144, 216, 288].map((turn) => (
          <circle key={turn} cx={x} cy={y - 4.2} r={3.2} fill="#FFF" transform={`rotate(${turn} ${x} ${y})`} />
        ))}
        <circle cx={x} cy={y} r={2.6} fill="var(--cab)" />
      </g>
    ))}
    <path d="M42 66h36v14c-10 8-26 8-36 0z" fill="#E2A274" />
    <path d="M60 14c-19 0-27 13-27 31s10 33 27 33 27-15 27-33-8-31-27-31z" fill="#C23BD9" />
    <path d="M60 15v20M45 20l15 18 15-18" stroke="var(--cab)" strokeWidth={5} />
    <path d="M35 44c10-9 19-5 22 3-2 9-14 12-20 6zM85 44c-10-9-19-5-22 3 2 9 14 12 20 6z" fill="var(--cab)" />
    {mood === 'good' ? (
      <Eyes mood="good" y={47} gap={13} size={0.85} />
    ) : (
      <>
        <circle cx={47} cy={48} r={5.5} fill="#FFF" strokeWidth={2.5} />
        <circle cx={73} cy={48} r={5.5} fill="#FFF" strokeWidth={2.5} />
        <circle cx={47.5} cy={mood === 'bad' ? 46.5 : 48.5} r={2.8} fill={INK} stroke="none" />
        <circle cx={72.5} cy={mood === 'bad' ? 46.5 : 48.5} r={2.8} fill={INK} stroke="none" />
      </>
    )}
    {mood === 'bad' && (
      <path d="M44 55c-4 6-4 9 0 9s4-3 0-9zM76 55c-4 6-4 9 0 9s4-3 0-9z" fill="#6FD4FF" strokeWidth={2.2} />
    )}
    <ellipse cx={60} cy={65} rx={11} ry={7} fill="#E2A274" />
    <path d={mood === 'bad' ? 'M54 67q6-6 12 0' : mood === 'good' ? 'M53 63q7 8 14 0' : 'M54 65q6 3 12 0'} />
    <g stroke="none">
      {[0, 72, 144, 216, 288].map((turn) => (
        <circle key={turn} cx={84} cy={16} r={4.6} fill="#FFF" stroke={INK} strokeWidth={2} transform={`rotate(${turn} 84 22)`} />
      ))}
      <circle cx={84} cy={22} r={4} fill="var(--cab)" />
    </g>
  </Ink>
);

const Voss: Drawing = ({ mood }) => (
  <Ink>
    {/* The monitor hasn't been switched off either. */}
    <path d="M-2 40h20l6-16 8 34 7-18h8M82 40h8l6-22 7 36 5-14h14" stroke="#9CFF8A" strokeWidth={4} />
    <path d="M12 122c2-22 18-30 48-30s46 8 48 30z" fill="#FFF" />
    <path d="M44 92l16 18 16-18-6-6H50z" fill="var(--teal)" />
    <path d="M36 95c-2 14 4 22 12 22M84 95c1 7 0 12-3 16" stroke="#5C4152" strokeWidth={4} />
    <circle cx={51} cy={117} r={4.5} fill="#DCCED3" strokeWidth={2.8} />
    <path d="M36 54c-3 8-3 16-1 22M84 54c3 8 3 16 1 22" stroke="#35231B" strokeWidth={6} />
    <path d="M60 32c-17 0-24 12-24 29s10 32 24 32 24-15 24-32-7-29-24-29z" fill="#CB9067" />
    <path d="M38 78c8 6 36 6 44 0 0 13-9 20-22 20s-22-7-22-20z" fill="#BDEBFF" />
    <path d="M45 88h30" stroke="#6FCBEE" strokeWidth={2.5} />
    <path d="M33 50c-3-26 10-36 27-36s30 10 27 36c-16-7-38-7-54 0z" fill="var(--teal)" />
    <path d="M33 50c16-7 38-7 54 0" strokeWidth={6} stroke="#067A6F" />
    <g fill="#FFF" stroke="none" opacity={0.9}>
      <path d="M46 28c-3-4-8 0-3 5l3 3 3-3c5-5 0-9-3-5zM72 25c-3-4-8 0-3 5l3 3 3-3c5-5 0-9-3-5z" />
    </g>
    <path d="M42 68q8 6 15 1M63 69q8 5 15-1" stroke="#92567A" strokeWidth={3.5} />
    {/* One's open much further than the other, and has been since Tuesday. */}
    <circle cx={49} cy={62} r={mood === 'good' ? 7 : 9} fill="#FFF" strokeWidth={2.8} />
    <circle cx={72} cy={62} r={mood === 'good' ? 5 : 6} fill="#FFF" strokeWidth={2.8} />
    <circle cx={49} cy={62} r={mood === 'bad' ? 1.6 : 2.6} fill={INK} stroke="none" />
    <circle cx={72} cy={62} r={mood === 'bad' ? 2.8 : 2} fill={INK} stroke="none" />
    <path d={mood === 'good' ? 'M40 50q8-7 17-1M65 52q7-3 13 1' : 'M39 49q8-9 18-2M65 54l13-2'} strokeWidth={3.2} />
    <path d="M57.5 72q3 2 5 0" strokeWidth={2.5} />
    <path d={mood === 'good' ? 'M52 77q9 5 16-2' : mood === 'bad' ? 'M53 78q4-3 7 0t7 0' : 'M54 77h12'} strokeWidth={3} />
    <path d="M85 98h22l-3 24H88z" fill="#F8F1E0" />
    <path d="M85 105h21" stroke="#A25620" strokeWidth={6} />
    <path d="M92 92c-3-4 3-5 0-10M100 92c-3-4 3-5 0-10" stroke="#FFF" strokeWidth={3} />
    <path d="M34 40q26-12 52 0" stroke="#3B3440" strokeWidth={4.5} />
    <circle cx={74} cy={32} r={12} fill="#DDEAF2" />
    <circle cx={74} cy={32} r={3} fill={INK} stroke="none" />
    <path d="M67 29q2-5 7-5" stroke="#FFF" />
  </Ink>
);

const Dunmores: Drawing = ({ mood }) => (
  <Ink>
    <path d="M-4 124c0-24 14-30 40-30s36 8 36 30z" fill="#56815A" />
    <path d="M30 95l8 11 9-11z" fill="#FFF" />
    <path d="M54 124c0-22 12-28 32-28s38 6 38 28z" fill="#FF8DB4" />
    <Puff
      fill="#9A55F0"
      dots={[[66, 66, 9], [64, 52, 10], [71, 39, 10], [84, 33, 11], [98, 39, 10], [106, 52, 10], [104, 66, 9]]}
    />
    <ellipse cx={85} cy={66} rx={18} ry={21} fill="#F7CBAA" />
    <Puff fill="#9A55F0" dots={[[73, 50, 7], [84, 46, 7], [96, 50, 7]]} />
    <circle cx={69} cy={78} r={3} fill="var(--cab-deep)" strokeWidth={2.5} />
    <circle cx={102} cy={78} r={3} fill="var(--cab-deep)" strokeWidth={2.5} />
    <path d="M36 38c-16 0-20 11-20 26s7 28 20 28 20-13 20-28-4-26-20-26z" fill="#EFB48D" />
    <path d="M12 51c-2-15 10-25 25-24 12 0 21 7 21 19 7 2 9 7 5 9-12-7-36-8-51-4z" fill="#8E7347" />
    <path d="M24 32l3 14M36 29l1 16M48 32l0 15" stroke="#715A34" strokeWidth={2.5} />
    {mood === 'bad' ? (
      <>
        <path d="M21 57l9 3M48 57l-7 3M72 59l8 3M99 58l-8 4" />
        <circle cx={28} cy={65} r={3} fill={INK} stroke="none" />
        <circle cx={43} cy={65} r={3} fill={INK} stroke="none" />
        <circle cx={78} cy={67} r={3} fill={INK} stroke="none" />
        <circle cx={92} cy={67} r={3} fill={INK} stroke="none" />
        <ellipse cx={37} cy={82} rx={7} ry={5} fill="var(--maroon)" strokeWidth={3} />
        <ellipse cx={85} cy={79} rx={6} ry={4.5} fill="var(--maroon)" strokeWidth={3} />
        <path d="M58 72l5-3M58 80h6" strokeWidth={2.5} />
      </>
    ) : (
      <>
        {/* Watching each other. */}
        <circle cx={28} cy={62} r={5.5} fill="#FFF" strokeWidth={2.6} />
        <circle cx={43} cy={62} r={5.5} fill="#FFF" strokeWidth={2.6} />
        <circle cx={31} cy={62} r={2.5} fill={INK} stroke="none" />
        <circle cx={46} cy={62} r={2.5} fill={INK} stroke="none" />
        {mood === 'good' ? (
          <path d="M73 67q5-6 9 0M88 67q5-6 9 0" />
        ) : (
          <>
            <circle cx={78} cy={65} r={5.5} fill="#FFF" strokeWidth={2.6} />
            <circle cx={93} cy={65} r={5.5} fill="#FFF" strokeWidth={2.6} />
            <circle cx={75} cy={65} r={2.5} fill={INK} stroke="none" />
            <circle cx={90} cy={65} r={2.5} fill={INK} stroke="none" />
          </>
        )}
        <path d={mood === 'good' ? 'M29 84q7-4 14 0' : 'M30 84h12'} />
        <path d={mood === 'good' ? 'M78 77q8 7 14-1' : 'M80 80q5-4 10 0'} stroke="var(--flame-deep)" />
      </>
    )}
    <path d="M25 77c4-6 9-5 11-2 2-3 8-4 12 2-7 2-16 2-23 0z" fill="#D5D3CD" strokeWidth={2.6} />
  </Ink>
);

const Cabby: Drawing = ({ mood }) => (
  <Ink>
    <path d="M12 122c2-20 16-26 48-26s46 6 48 26z" fill="#FFF" />
    <path d="M24 98l26 24" stroke="#5C4152" strokeWidth={9} />
    <path d="M24 98l26 24" stroke="#947A84" strokeWidth={3} />
    <path d="M50 86h20v13H50z" fill="var(--steel)" />
    <path d="M50 92h20" strokeWidth={2.5} />
    <path d="M60 103l-12-6v13zM60 103l12-6v13z" fill={INK} />
    <rect x={27} y={36} width={66} height={54} rx={20} fill="var(--cab)" />
    {[27, 93].map((x) => (
      <g key={x}>
        <circle cx={x} cy={64} r={9} fill="var(--cab)" strokeWidth={3} />
        <path d={`M${x} 64v-9a9 9 0 0 1 9 9zM${x} 64v9a9 9 0 0 1-9-9z`} fill={INK} stroke="none" />
      </g>
    ))}
    <rect x={39} y={48} width={42} height={33} rx={9} fill={mood === 'bad' ? '#0B3FC4' : '#0A2350'} />
    <g fill="none" stroke={mood === 'bad' ? '#FFF' : '#4DE8FF'} strokeWidth={4}>
      {mood === 'bad' ? (
        <path d="M47 57l7 7M54 57l-7 7M66 57l7 7M73 57l-7 7M53 74h14" />
      ) : mood === 'good' ? (
        <path d="M46 62l5-6 5 6M64 62l5-6 5 6M51 70q9 8 18 0" />
      ) : (
        <>
          <path className="blink" d="M50 57v6M70 57v6" strokeWidth={5.5} />
          <path d="M53 73h14" />
        </>
      )}
    </g>
    <path d="M25 40c-1-16 12-26 35-26s36 10 35 26z" fill="#23276B" />
    <path d="M23 40c12-5 62-5 74 0 2 6-3 8-7 7-16-4-44-4-60 0-4 1-9-1-7-7z" fill={INK} />
    <path d="M60 20l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z" fill="var(--cab)" strokeWidth={2.2} />
  </Ink>
);

const Vesper: Drawing = ({ mood }) => (
  <Ink>
    {/* The moon's behind him. It's always behind him. */}
    <circle cx={60} cy={48} r={45} fill="#B9A3DA" stroke="none" />
    <path d="M6 124c0-14 8-26 20-30L16 44l34 44h20l34-44-10 50c12 4 20 16 20 30z" fill="#7A1F4B" />
    <path d="M22 54l28 38h20l28-38-9 38-29 32-29-32z" fill="var(--flame)" />
    <path d="M50 92h20l4 14-14 12-14-12z" fill="#FFF" />
    <circle cx={60} cy={99} r={4.5} fill="var(--flame)" strokeWidth={2.8} />
    <path d="M36 54l-9-9 5 22zM84 54l9-9-5 22z" fill="#DDD4ED" />
    <path d="M60 24c-18 0-25 13-25 31 0 14 5 22 11 29l14 11 14-11c6-7 11-15 11-29 0-18-7-31-25-31z" fill="#DDD4ED" />
    <path d="M33 57C28 26 40 12 60 12s32 14 27 45c-4-9-7-15-12-19-5 0-10 3-15 12-5-9-10-12-15-12-5 4-8 10-12 19z" fill="#1C0A2B" />
    <path d="M44 22c3-3 7-4 11-4" stroke="#6B589D" strokeWidth={3} />
    <path d="M43 75l4 5M77 75l-4 5" stroke="#BB9CA7" strokeWidth={3} />
    {mood === 'good' ? (
      <Eyes mood="good" y={61} gap={11} />
    ) : (
      <>
        <circle cx={49} cy={62} r={5.5} fill="#FFF" strokeWidth={2.8} />
        <circle cx={71} cy={62} r={5.5} fill="#FFF" strokeWidth={2.8} />
        <circle cx={49.5} cy={62.5} r={2.9} fill="var(--flame)" stroke="none" />
        <circle cx={70.5} cy={62.5} r={2.9} fill="var(--flame)" stroke="none" />
        <path d={mood === 'bad' ? 'M41 55l14 5M79 55l-14 5' : 'M42 59h14M64 59h14'} strokeWidth={4} />
      </>
    )}
    {mood === 'good' ? (
      <>
        <path d="M50 76h20c-1 8-5 10-10 10s-9-2-10-10z" fill="var(--maroon)" />
        <path d="M52.5 77l2.5 6 2.5-6zM62.5 77l2.5 6 2.5-6z" fill="#FFF" strokeWidth={1.5} />
      </>
    ) : (
      <>
        <path d={mood === 'bad' ? 'M51 81q9-6 18 0' : 'M51 78q9 4 18-1'} />
        <path d={mood === 'bad' ? 'M53 79.5l2 5 2-6zM63 78.5l2 6 2-5z' : 'M53 79.5l2 5 2-4zM63 80.5l2 4 2-5z'} fill="#FFF" strokeWidth={1.5} />
      </>
    )}
  </Ink>
);

const Brenda: Drawing = ({ mood }) => (
  <Ink>
    <path d="M12 122c1-20 16-29 48-29s47 9 48 29z" fill="#F2B632" />
    <path d="M60 104v18M28 108l4 14M92 108l-4 14" strokeWidth={2.6} />
    <path d="M42 95l18 13-9 10-14-18zM78 95l-18 13 9 10 14-18z" fill="#FFD977" />
    <path d="M50 88h20v9l-10 10-10-10z" fill="#EBBE9C" />
    <path d="M60 14c-26 0-37 18-36 42 0 12 2 22 5 30h62c3-8 5-18 5-30 1-24-10-42-36-42z" fill="#8C5A3C" />
    <path d="M37 52c0 26 9 40 23 40s23-14 23-40c-10-6-36-6-46 0z" fill="#F4C7A5" />
    <path d="M60 14c-26 0-37 16-37 40l3 10c7-1 12-8 13-20 16 4 32 4 43-2 1 12 5 20 12 22l3-10c0-24-11-40-37-40z" fill="#8C5A3C" />
    <path d="M71 17c10 6 14 14 15 25M29 40c1-6 3-10 6-14" stroke="#D8CBC4" strokeWidth={5} />
    {mood === 'bad' ? (
      <path d="M41 53l13-1M79 53l-13-1" strokeWidth={3.2} />
    ) : (
      <path d={mood === 'good' ? 'M41 50q6-4 12-1M79 50q-6-4-12-1' : 'M41 49l13 4M79 49l-13 4'} strokeWidth={3.2} />
    )}
    <g fill="#EAF8FF" stroke="var(--maroon)" strokeWidth={3.6}>
      <path d="M36 55l21 2-1 9q-9 6-17 0zM84 55l-21 2 1 9q9 6 17 0z" />
      <path d="M57 59h6" fill="none" />
    </g>
    {mood === 'good' ? (
      <path d="M43 63q4-4 8 0M69 63q4-4 8 0" strokeWidth={2.8} />
    ) : (
      <g fill={INK} stroke="none">
        <circle cx={48} cy={mood === 'bad' ? 60 : 62} r={2.9} />
        <circle cx={72} cy={mood === 'bad' ? 60 : 62} r={2.9} />
      </g>
    )}
    {mood === 'bad' && <path d="M43 57h11M66 57h11" strokeWidth={2.6} />}
    <path d="M58 72l-2 4h5" strokeWidth={2.4} />
    <path d={mood === 'good' ? 'M52 82q9 5 16-2' : mood === 'bad' ? 'M52 85q8-6 16 0' : 'M53 82h14'} />
    <path d="M41 94c3 12 9 16 19 16s16-4 19-16" stroke="var(--flame)" strokeWidth={3.4} />
    <path d="M57 99h6v5h-6z" fill="#D5D3DA" strokeWidth={2.4} />
    <circle cx={60} cy={112} r={9.5} fill="#D5D3DA" strokeWidth={3} />
    <circle cx={60} cy={112} r={5.8} fill="#FFF" strokeWidth={1.8} />
    <path d="M60 112v-4M60 112l3 1.5" stroke="var(--flame)" strokeWidth={2} />
  </Ink>
);

const Gary: Drawing = ({ mood }) => (
  <Ink>
    <path d="M6 122c1-22 20-31 54-31s53 9 54 31z" fill="#7A3DF0" />
    <path d="M6 122c1-12 7-20 18-25l22 25zM114 122c-1-12-7-20-18-25l-22 25z" fill="#FFB21A" />
    <path d="M34 93l26 29 26-29-10-2H44z" fill="#15BFC9" />
    <path d="M60 104v18" strokeWidth={2.6} />
    <path d="M42 94l18 11 18-11-5-6H47z" fill="#E8B48C" />
    <path d="M29 58c-7-3-8 11 1 12M91 58c7-3 8 11-1 12" fill="#D9A47C" />
    <path d="M60 24c-20 0-30 14-30 34 0 22 12 36 30 36s30-14 30-36c0-20-10-34-30-34z" fill="#D9A47C" />
    <path d="M33 68c1 16 12 26 27 26s26-10 27-26c-5 6-9 8-14 7-7-3-19-3-26 0-5 1-9-1-14-7z" fill="#B98563" stroke="none" />
    <path d="M27 60C20 30 36 8 62 9c26 0 38 20 31 51-4-3-6-9-7-17-14 1-24-3-30-9-6 8-14 12-23 12 0 6-2 11-6 14z" fill="#3A2320" />
    <path d="M45 19c-6 4-9 9-10 15M70 16c8 3 12 9 14 16" stroke="#7B5148" strokeWidth={3} />
    {mood === 'calm' ? (
      <>
        <circle cx={48} cy={60} r={6.5} fill="#FFF" strokeWidth={2.8} />
        <circle cx={72} cy={60} r={6.5} fill="#FFF" strokeWidth={2.8} />
        <path d="M41 59q7-8 14 0zM65 59q7-8 14 0z" fill="#D9A47C" strokeWidth={2.8} />
        <circle cx={50} cy={62} r={2.6} fill={INK} stroke="none" />
        <circle cx={74} cy={62} r={2.6} fill={INK} stroke="none" />
      </>
    ) : (
      <Eyes mood={mood} y={60} gap={12} />
    )}
    <path d={mood === 'bad' ? 'M41 47l12-4M79 47l-12-4' : 'M41 50q6-6 13-3M79 48q-6-5-12-2'} stroke="#3A2320" strokeWidth={4.5} />
    <path d="M62 65q5 4 1 7" strokeWidth={2.6} />
    {mood === 'good' ? (
      <>
        <path d="M46 77h28c-1 9-7 12-14 12s-13-3-14-12z" fill="var(--maroon)" />
        <path d="M48 78h24l-1 4H49z" fill="#FFF" stroke="none" />
      </>
    ) : (
      <path d={mood === 'bad' ? 'M51 83q5-5 9-1t9-1' : 'M49 79q12 8 22-3'} />
    )}
    <path d="M91 66c10 8 7 22 0 30s-4 16 3 22" stroke="#FFF" strokeWidth={3.4} />
    <circle cx={90} cy={65} r={4.6} fill="#FFF" strokeWidth={2.6} />
    <g transform="rotate(-12 22 100)">
      <rect x={8} y={80} width={25} height={42} rx={5} fill="#2A121F" />
      <rect x={12} y={85} width={17} height={29} rx={2} fill="#FFE45C" strokeWidth={2} />
      <path d="M16 92h9M16 98h6" strokeWidth={2.2} />
    </g>
    <g transform="rotate(11 98 102)">
      <rect x={86} y={82} width={25} height={42} rx={5} fill="#2A121F" />
      <rect x={90} y={87} width={17} height={29} rx={2} fill="#4DE8FF" strokeWidth={2} />
      <path d="M94 94h9M97 100h6" strokeWidth={2.2} />
    </g>
  </Ink>
);

/** One of its eyes has been on its way out for years. */
const Unit404: Drawing = ({ mood }) => (
  <Ink>
    <path d="M8 122c0-18 12-27 28-28h48c16 1 28 10 28 28z" fill="#F4F6FA" />
    <path d="M8 122c0-15 7-23 18-27l9 27zM112 122c0-15-7-23-18-27l-9 27z" fill="#1F47B8" />
    <path d="M44 84h32v15l-16 8-16-8z" fill="#7B8A9C" />
    <path d="M44 92h32" strokeWidth={2.4} />
    <g transform="rotate(-13 74 110)">
      <path d="M65 102h18v9q-2 8-9 11-7-3-9-11z" fill="var(--cab)" strokeWidth={2.6} />
      <path d="M70 110h8" strokeWidth={2.2} />
    </g>
    <path d="M50 13V7q0-5 5-5h10q5 0 5 5v6z" fill={mood === 'bad' ? 'var(--flame)' : 'var(--orange)'} />
    {mood === 'bad' && <path d="M42 5l-7-3M78 5l7-3M41 12h-8M79 12h8" stroke="var(--cab)" strokeWidth={3} />}
    <path d="M60 11c-31 0-45 18-45 42 0 19 7 31 17 36h56c10-5 17-17 17-36 0-24-14-42-45-42z" fill="#F4F6FA" />
    <path d="M51 11.4c5-.6 13-.6 18 0l3 31H48z" fill="#1F47B8" />
    <path d="M60 12v28" stroke="#5E86F2" strokeWidth={3} />
    <path d="M12 47c-6 1-6 19 1 20M108 47c6 1 6 19-1 20" fill="#7B8A9C" />
    <path d="M17 44q43-9 86 0l-3 26q-40 7-80 0z" fill="#13203E" />
    <circle cx={42} cy={57} r={11.5} fill={mood === 'bad' ? '#FFF' : '#FFB02E'} strokeWidth={3} />
    {mood === 'good' ? (
      <path d="M35 59q7-9 14 0" />
    ) : (
      <>
        <circle cx={42} cy={57} r={mood === 'bad' ? 2.8 : 5} fill={INK} stroke="none" />
        <circle cx={45} cy={53.5} r={2.2} fill="#FFF" stroke="none" />
      </>
    )}
    <circle cx={77} cy={57} r={9} fill="#5B4A3A" strokeWidth={3} />
    <g className="flash-a">
      <circle cx={77} cy={57} r={7.5} fill={mood === 'bad' ? 'var(--flame)' : '#FFB02E'} stroke="none" />
      {mood === 'good' ? <path d="M72 59q5-7 10 0" strokeWidth={3} /> : <circle cx={77} cy={57} r={mood === 'bad' ? 2 : 3.6} fill={INK} stroke="none" />}
    </g>
    <path d="M73 48l4 6-3 4 5 7" stroke="#FFF" strokeWidth={1.8} />
    <path d={mood === 'good' ? 'M42 75h36q0 11-18 11T42 75z' : 'M44 75h32v10H44z'} fill="#7B8A9C" strokeWidth={3} />
    <path d={mood === 'good' ? 'M50 76v7M56.7 76v9M63.3 76v9M70 76v7' : 'M50.5 75v10M57 75v10M63 75v10M69.5 75v10'} strokeWidth={2.4} />
    <path d="M25 31l6-6M30 35l4-4M94 78l5-6M21 78l5 4" stroke="#A9B6C6" strokeWidth={2.6} />
  </Ink>
);

/** She picked the arm. It came with a light. */
const Nyx: Drawing = ({ mood }) => (
  <Ink>
    <path d="M80 26c22 4 30 26 27 48-1 11-6 20-13 26l-22-6z" fill="#7A2BE0" />
    <path d="M94 100c7-6 12-15 13-26l-14 4c0 9-3 16-9 20z" fill="#35E6FF" />
    {mood === 'bad' && (
      <g className="smoke">
        <Puff width={2.8} fill="#D9D3E6" dots={[[22, 88, 8], [14, 76, 9], [24, 66, 7], [13, 58, 6]]} />
      </g>
    )}
    <path d="M10 122c2-20 16-28 50-28s48 8 50 28z" fill="#FF3D9A" />
    <path d="M10 122c1-11 6-18 14-22l12 22zM110 122c-1-11-6-18-14-22l-12 22z" fill="#8C98AB" />
    <path d="M16 113l14-3M104 113l-14-3" stroke="#35E6FF" strokeWidth={3} />
    <path d="M46 84h28v16l-14 9-14-9z" fill="#8C98AB" />
    <path d="M46 91h28M47 97h26" strokeWidth={2.2} />
    <path d="M44 92l-10 4 14 26h24l14-26-10-4-16 18z" fill="#FF7FBF" />
    <path d="M42 100l10 20M78 100l-10 20" stroke="var(--lime)" strokeWidth={3.4} />
    <path d="M60 18c-19 0-28 14-28 34 0 22 11 38 28 38s28-16 28-38c0-20-9-34-28-34z" fill="#A46B45" />
    <path d="M32 56c-6-2-7 11 1 13" fill="#A46B45" />
    <path d="M31 55c-1-24 9-38 27-39l-4 20c-8 2-15 8-17 19z" fill="#2C1A55" />
    <path d="M37 41q3-7 9-11M35 48q2-4 5-7" stroke="#6B4DB0" strokeWidth={2.4} />
    <path d="M42 27C50 8 78 4 92 20c9 11 9 26 5 40-5-14-13-22-26-25-12-3-21-1-29-8z" fill="#7A2BE0" />
    <path d="M57 19c11-5 22-1 29 9M66 26c9 1 16 6 21 13" stroke="#B98BFF" strokeWidth={3} />
    <path d="M97 60c2-7 3-13 2-20" stroke="#35E6FF" strokeWidth={4} />
    <path d="M30 51q30-7 61 0l-3 15q-27 6-55 0z" fill={mood === 'bad' ? '#2B58F0' : '#35E6FF'} />
    <path d="M36 55q10-2.5 19-2.5" stroke="#FFF" strokeWidth={3} />
    {mood === 'bad' ? (
      <>
        <circle cx={60} cy={59.5} r={4.6} stroke="#8FB0FF" strokeWidth={2.6} />
        <path d="M60 54.9a4.6 4.6 0 0 1 4.6 4.6" stroke="#FFF" strokeWidth={2.6} />
      </>
    ) : (
      <path d={mood === 'good' ? 'M43 62q5-6 10 0M68 62q5-6 10 0' : 'M43 60h10M68 60h10'} strokeWidth={3.4} />
    )}
    <path d="M81 71l-6 5v7" stroke="#6E4328" strokeWidth={2.4} />
    <circle className="glow" cx={81} cy={71} r={2.4} fill="var(--lime)" strokeWidth={1.6} />
    <path d={mood === 'good' ? 'M50 77q9 8 18-2' : mood === 'bad' ? 'M52 80h14' : 'M52 78q8 3 15-3'} />
  </Ink>
);

const DRAWINGS: Record<DriverId, Drawing> = {
  doris: Doris,
  kev: Kev,
  norman: Norman,
  bernadette: Bernadette,
  barry: Barry,
  gloria: Gloria,
  handbrake: Handbrake,
  steve: Steve,
  tiny: Tiny,
  voss: Voss,
  dunmores: Dunmores,
  cabby: Cabby,
  vesper: Vesper,
  brenda: Brenda,
  gary: Gary,
  unit404: Unit404,
  nyx: Nyx,
  ...FANTASY_ART,
  ...ELDRITCH_ART,
  ...TOWN_ART,
  ...LEGENDS_ART,
  ...ONAIR_ART,
  ...SCIFI_ART,
  ...MOVIE_ART,
  ...WONDERS_ART,
};

const AS_THEY_COME: readonly FormId[] = [];

/** The drawing alone, for putting inside another picture. */
export function Face({ id, mood = 'calm', forms = AS_THEY_COME }: { id: DriverId; mood?: Mood; forms?: readonly FormId[] }) {
  const Drawing = DRAWINGS[id];
  return <Drawing mood={mood} forms={forms} />;
}

/** A portrait on the driver's own colour. `forms` is what they've turned into, for the ones who do. */
export function Portrait({ id, mood = 'calm', forms, className = '' }: { id: DriverId; mood?: Mood; forms?: readonly FormId[]; className?: string }) {
  return (
    <span className={`portrait ${className}`} style={{ '--car': driver(id).car } as CSSProperties}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <Face id={id} mood={mood} forms={forms} />
      </svg>
    </span>
  );
}
