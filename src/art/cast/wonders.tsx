import type { ReactNode } from 'react';
import { Cheeks, type Drawing, Eyes, Gaze, INK, Ink, Mouth, Puff } from '../kit.tsx';

/**
 * The ones who change. Each looks at what state it's in and draws that, so a form has to be told
 * apart from the others at 48px and in the mirror, which only shows from about y = 22 to 86.
 */

/** A star with `points` points, for whatever's coming off somebody. */
function burst(x: number, y: number, out: number, inside: number, points: number, turn = 0): string {
  const at = (i: number) => {
    const angle = (Math.PI * i) / points + (turn * Math.PI) / 180;
    const r = i % 2 === 0 ? out : inside;
    return `${(x + r * Math.sin(angle)).toFixed(1)} ${(y - r * Math.cos(angle)).toFixed(1)}`;
  };
  return `M${Array.from({ length: points * 2 }, (_, i) => at(i)).join('L')}z`;
}

/** Fills everything behind somebody, for when their colour isn't enough. The frame's taller than the board during a ride. */
const Behind = ({ fill, children }: { fill: string; children?: ReactNode }) => (
  <g>
    <rect x={-20} y={-60} width={160} height={200} fill={fill} stroke="none" />
    {children}
  </g>
);

const Ruts: Drawing = ({ mood, forms }) => {
  const angry = forms.includes('irritated') || mood === 'bad';
  const wild = forms.includes('berserker');
  const gone = forms.includes('roadRage');
  const red = wild || gone;
  const skin = gone ? '#E8503F' : wild ? '#E08A6B' : '#D9A585';
  const dark = gone ? '#B52D28' : '#B98263';
  return (
    <Ink>
      {gone && (
        <Behind fill="#FF4A1F">
          <path d={burst(60, 58, 96, 56, 14)} fill="#FFC21A" stroke="none" className="shine" />
        </Behind>
      )}
      {wild && (
        <Behind fill="#7E1F2A">
          <path d={burst(60, 60, 92, 62, 12)} fill="#B52D38" stroke="none" />
        </Behind>
      )}
      {/* The gate. He was told to hold it. */}
      <g strokeWidth={13}>
        <path d="M14-6v104M37-6v104M83-6v104M106-6v104M-4 14h128M-4 44h128M-4 74h128" />
        <path d="M14-6v104M37-6v104M83-6v104M106-6v104M-4 14h128M-4 44h128M-4 74h128" stroke={red ? '#5A4650' : '#8B8D9C'} strokeWidth={6.5} />
      </g>
      <g fill={red ? '#FFD23F' : '#C3C6D3'} strokeWidth={2.6}>
        {[14, 37, 83, 106].map((x) => [14, 44, 74].map((y) => <circle key={`${x} ${y}`} cx={x} cy={y} r={4} />))}
      </g>
      <path d="M-12 124c-4-24 14-36 40-38h64c26 2 44 14 40 38z" fill="#39363F" />
      <Puff
        fill="#A39A90"
        dots={[[14, 98, 12], [29, 91, 13], [46, 96, 12], [74, 96, 12], [91, 91, 13], [106, 98, 12], [60, 101, 12]]}
      />
      <path d="M30 56c-8-3-10 13 1 15M90 56c8-3 10 13-1 15" fill={skin} />
      <path d="M60 18c-22 0-31 14-31 34 0 26 11 44 31 44s31-18 31-44c0-20-9-34-31-34z" fill={skin} />
      <path d="M40 27c4-4 9-6 14-6" stroke="#FFF" strokeWidth={3} opacity={0.5} />
      <path d="M31 68c0 20 8 34 29 34s29-14 29-34c-6 8-12 9-18 7-8-3-14-3-22 0-6 2-12 1-18-7z" fill="#5E4A44" />
      <path d="M52 96c-3 8-2 12 0 16l-3 6h9l2-6 2 6h9l-3-6c2-4 3-8 0-16z" fill="#5E4A44" />
      <path d="M52 107h16" stroke="#C3C6D3" strokeWidth={4} />
      <path d="M42 80c2 7 5 11 9 14M78 80c-2 7-5 11-9 14" stroke="#8A6E63" strokeWidth={2.8} />
      {/* Everybody asks. It was a door. */}
      <path d="M40 58L78 70M46 57l-3 6M55 60l-3 6M66 63l-3 6M74 65l-3 6" stroke={dark} strokeWidth={3} />
      {gone ? (
        <path d="M39 55l17 7c-2 6-14 6-17-7zM81 55l-17 7c2 6 14 6 17-7z" fill="#FFF9D8" />
      ) : wild ? (
        <>
          <path d="M39 53l17 7c-1 7-15 8-17-7zM81 53l-17 7c1 7 15 8 17-7z" fill="#FFF" />
          <circle cx={49} cy={60} r={3} fill="#E8231F" stroke="none" />
          <circle cx={71} cy={60} r={3} fill="#E8231F" stroke="none" />
        </>
      ) : mood === 'good' && !angry ? (
        <path d="M43 59q5-4 11 0M66 59q5-4 11 0" strokeWidth={3.8} />
      ) : (
        <>
          <Gaze y={60} gap={11.5} r={6.2} look={[0, 1.5]} lid={angry ? 0 : 0.5} skin={dark} />
        </>
      )}
      <path d={red ? 'M36 47l21 9M84 47l-21 9' : angry ? 'M38 48l17 6M82 48l-17 6' : 'M38 50h17M82 50H65'} stroke="#5E4A44" strokeWidth={7} />
      <path d="M58 58c-4 6-6 11-2 13s8 1 9-1" strokeWidth={3} />
      {red ? (
        <path d="M46 78h28v9H46zM53 78v9M60 78v9M67 78v9M46 82.5h28" fill="#FFF" strokeWidth={gone ? 3 : 2.5} />
      ) : (
        <path d={angry ? 'M51 85q9-6 18 0' : mood === 'good' ? 'M51 82q9 3 18-2' : 'M51 83h18'} />
      )}
      {(angry || red) && <path d="M76 27l3 6 6-2M88 24l-4 5 5 4" stroke="#E8231F" strokeWidth={3} />}
      {red && (
        <g fill="#FFF" strokeWidth={2.8}>
          <Puff fill="#FFF" width={2.8} dots={[[19, 56, 6], [10, 50, 8], [101, 56, 6], [110, 50, 8]]} />
        </g>
      )}
      {/* It's his. It follows him about. */}
      <Puff
        fill={red ? '#4B4358' : angry ? '#8F93A8' : '#D5D9E6'}
        dots={[[40, 6, 9], [52, 0, 11], [66, -1, 11], [79, 5, 9], [60, 8, 9]]}
      />
      <g className="rain-own" stroke={red ? '#FFE04D' : '#6FC3FF'} strokeWidth={3.5}>
        {red ? <path d="M58 12l-7 11h9l-6 12" stroke="#FFE04D" strokeWidth={4.5} /> : <path d="M42 18l-2 6M55 20l-2 6M68 19l-2 6M80 17l-2 6" />}
      </g>
    </Ink>
  );
};

/** Hair like a soft serve. It gets taller the better things go, and it melts when he hasn't eaten. */
const BarryBurst: Drawing = ({ mood, forms }) => {
  const empty = forms.includes('hungryBarry');
  const great = forms.includes('superBarry');
  const mega = forms.includes('megaBarry');
  const beyond = forms.includes('beyondReason');
  const hair = beyond ? '#FFFFFF' : mega ? '#FF4FD0' : great ? '#3FF0E0' : empty ? '#D9A066' : '#FF8A1F';
  const shade = beyond ? '#B9A5FF' : mega ? '#B0128F' : great ? '#0FA89C' : empty ? '#A87038' : '#C65500';
  const skin = beyond ? '#FFE9D0' : empty ? '#E9C9A8' : '#F4BD90';
  return (
    <Ink>
      {great && (
        <Behind fill="#E08700">
          <path d={burst(60, 60, 84, 66, 16)} fill="#FFC21A" stroke="none" className="shine" />
          <path d={burst(60, 62, 64, 52, 16, 11)} fill="#FFF0A0" stroke="none" />
        </Behind>
      )}
      {mega && (
        <Behind fill="#3A0E6B">
          <path d={burst(60, 58, 96, 60, 11)} fill="#8A2BE2" stroke="none" className="shine" />
          <path d={burst(60, 60, 74, 48, 11, 16)} fill="#FF8AF0" stroke="none" />
        </Behind>
      )}
      {beyond && (
        <Behind fill="#12061F">
          <path d={burst(60, 56, 110, 52, 9)} fill="#FF3D6E" stroke="none" className="shine" />
          <path d={burst(60, 56, 92, 46, 9, 13)} fill="#FFD21F" stroke="none" />
          <path d={burst(60, 56, 74, 40, 9, 26)} fill="#4DF5FF" stroke="none" />
        </Behind>
      )}
      <path d={mega || beyond ? 'M-6 124c0-26 22-34 66-34s66 8 66 34z' : 'M10 122c1-21 18-30 50-30s49 9 50 30z'} fill="#1F55E8" />
      <path d={mega || beyond ? 'M14 97l6 27M106 97l-6 27' : 'M28 99l5 23M92 99l-5 23'} stroke="#FF8A1F" strokeWidth={7} />
      {/* It's tucked in. It's always tucked in. */}
      <path d="M41 90c5 9 33 9 38 0l5 12-9 22H45l-9-22z" fill="#FFF" />
      <path d="M53 105v12M50 104v5q3 3 6 0v-5M67 117v-8c-4-1-4-8 0-9 4 1 4 8 0 9" stroke="#E5352B" strokeWidth={2.6} />
      <path d="M35 60c-8-3-9 12 1 13M85 60c8-3 9 12-1 13" fill={skin} />
      <path d={empty ? 'M60 32c-18 0-25 12-25 29 0 8 3 12 6 16 2 10 8 17 19 17s17-7 19-17c3-4 6-8 6-16 0-17-7-29-25-29z' : 'M60 30c-19 0-26 13-26 31s10 33 26 33 26-15 26-33-7-31-26-31z'} fill={skin} />
      {empty && <path d="M42 72c3 2 5 5 5 9M78 72c-3 2-5 5-5 9" stroke="#B98A60" strokeWidth={2.8} />}
      {/* The hair. */}
      {empty ? (
        <>
          <path d="M31 50c-3-12 8-20 28-20 22 0 32 8 30 21 5 5 8 15 5 24-4 2-6-2-6-6-3 2-6-1-6-6-14-6-30-7-46-3 0 4-3 6-5 3-3-2-2-8 0-13z" fill={hair} />
          <path d="M40 36c-2-10 8-16 21-14 14 2 27 6 32 16 3 5 8 7 14 6-2 7-10 10-18 6-14-8-32-12-49-14z" fill={hair} />
          <path d="M38 48c14-5 30-5 44 0M52 28c10 0 20 3 28 8" stroke={shade} strokeWidth={3} />
        </>
      ) : (
        <>
          <path d="M26 52c-5-13 7-22 34-22s39 9 34 22c-3 6-9 5-12 1-12-6-32-6-44 0-3 4-9 5-12-1z" fill={hair} />
          <path d="M32 36c-6-11 6-20 28-20s34 9 28 20c-4 6-12 6-28 6s-24 0-28-6z" fill={hair} />
          <path d={mega || beyond ? 'M36 20C28 8 42-2 62-2s32 10 24 22c-4 6-12 7-25 7s-21-1-25-7z' : 'M40 21c-5-9 5-16 20-16s25 7 20 16c-3 5-9 6-20 6s-17-1-20-6z'} fill={hair} />
          <path d={great || mega || beyond ? 'M46 8c-4-12 10-22 32-26-6 7-4 12 0 16 6 8-2 16-16 16-9 0-14-2-16-6z' : 'M48 8C46-1 56-8 72-8c-5 4-4 8-2 11 4 6-2 10-10 10-7 0-11-2-12-5z'} fill={hair} />
          <path d="M36 44c14-6 34-6 48 0M41 30c12 4 26 4 38 0M46 17c8 3 18 3 27 0" stroke={shade} strokeWidth={3} />
          <path d="M40 38c2-3 5-5 9-6M46 24c1-3 4-5 7-6" stroke="#FFF" strokeWidth={3.5} opacity={0.85} />
        </>
      )}
      {beyond ? (
        <>
          <path d="M40 58l17 6c-1 7-15 7-17-6zM80 58l-17 6c1 7 15 7 17-6z" fill="#FFF" />
          <path d="M44 70l-4 8 5 0-3 8M78 68l4 9-5 1 4 7" stroke="#4DF5FF" strokeWidth={3} />
        </>
      ) : mega ? (
        <>
          <path d="M40 57l17 5c-1 8-15 8-17-5zM80 57l-17 5c1 8 15 8 17-5z" fill="#FFF" />
          <circle cx={50} cy={62} r={2.8} fill="#B0128F" stroke="none" />
          <circle cx={70} cy={62} r={2.8} fill="#B0128F" stroke="none" />
        </>
      ) : empty ? (
        <>
          <Gaze y={64} gap={12} r={6.8} pupil={2.4} look={[0, 2.5]} lid={0.48} skin="#D4AD88" />
        </>
      ) : (
        <Eyes mood={mood} y={62} gap={11.5} size={great ? 1.15 : 1} />
      )}
      <path d={mega || beyond ? 'M38 52l19 7M82 52l-19 7' : empty ? 'M40 54l13-4M80 54l-13-4' : great ? 'M40 52l15 3M80 52l-15 3' : 'M41 52q6-3 12 0M79 52q-6-3-12 0'} stroke={shade} strokeWidth={5} />
      <path d="M57 71q3 3 6 0" strokeWidth={2.8} />
      {beyond || mega ? (
        <path d="M45 76h30c0 10-6 15-15 15s-15-5-15-15zM46 81h28" fill="#FFF" />
      ) : empty ? (
        <>
          <path d="M53 84q7-5 14 0" />
          <path d="M66 84c-2 5-2 8 1 8s3-3-1-8z" fill="#8FE3FF" strokeWidth={2} />
        </>
      ) : great || mood === 'good' ? (
        <path d="M47 76h26c0 9-5 13-13 13s-13-4-13-13z" fill="#FFF" />
      ) : (
        <Mouth mood={mood} y={79} w={15} />
      )}
      {!empty && <path d="M43 76l1 3M40 73l3 1" stroke="#C98A5C" strokeWidth={2.5} />}
      {(mega || beyond) && (
        <path d="M14 84L6 66l10 4-4-16M106 84l8-18-10 4 4-16" stroke={beyond ? '#FFF' : '#7FE9FF'} strokeWidth={4} />
      )}
    </Ink>
  );
};

/** Her smile never changes size by accident. */
const Madoria: Drawing = ({ mood, forms }) => {
  const tight = forms.includes('strained');
  const dread = forms.includes('dread');
  const hair = dread ? '#5E6C9E' : tight ? '#A9C2E6' : '#CDE7FF';
  const shade = dread ? '#2B3360' : tight ? '#7390C4' : '#93BDE8';
  const bow = dread ? '#5A1638' : tight ? '#D65C93' : '#FF8FBE';
  return (
    <Ink>
      {tight && (
        <Behind fill="#C98BB4">
          <path d="M-6 126C-14 60 8 6 60 2s76 58 66 124z" fill="#7A3F78" stroke="none" opacity={0.7} />
          <g fill="#FFF" stroke="none">
            <ellipse cx={8} cy={54} rx={3.5} ry={2.5} />
            <ellipse cx={18} cy={54} rx={3.5} ry={2.5} />
            <ellipse cx={104} cy={30} rx={3} ry={2} />
            <ellipse cx={112} cy={30} rx={3} ry={2} />
          </g>
        </Behind>
      )}
      {dread && (
        <Behind fill="#150B26">
          {/* It's the same smile. It's only further back. */}
          <path d="M-8 30C6 84 114 84 128 30c-2 74-28 92-68 92S-6 104-8 30z" fill="#F7E9F2" stroke="none" opacity={0.9} />
          <path d="M2 62v30M14 74v32M28 80v36M44 84v38M76 84v38M92 80v36M106 74v32M118 62v30" stroke="#150B26" strokeWidth={3} />
          <g fill="#F7E9F2" stroke="none">
            <path d={burst(14, 14, 7, 2.5, 4)} />
            <path d={burst(104, 12, 8, 2.8, 4)} />
            <path d={burst(36, 2, 4, 1.5, 4)} />
            <path d={burst(84, 4, 4, 1.5, 4)} />
          </g>
          <path d="M14 14V-60M104 12V-60" stroke="#F7E9F2" strokeWidth={1.8} opacity={0.6} />
        </Behind>
      )}
      <path d="M30 34c-16 16-22 50-18 90h96c4-40-2-74-18-90z" fill={hair} />
      <path d="M22 66c-3 18-3 36-1 58M98 66c3 18 3 36 1 58" stroke={shade} strokeWidth={3} />
      {/* Two loops, tied. There's nothing in them. */}
      <path d="M40 24C20 2 0 12 6 32c4 14 22 14 34 4zM80 24c20-22 40-12 34 8-4 14-22 14-34 4z" fill={hair} />
      <path d="M32 25c-10-9-19-6-17 4 2 7 11 7 18 3zM88 25c10-9 19-6 17 4-2 7-11 7-18 3z" fill={dread ? '#150B26' : tight ? '#7A3F78' : 'var(--car, #F9BFD6)'} strokeWidth={2.8} />
      <path d="M20 124c0-20 14-28 40-28s40 8 40 28z" fill={dread ? '#6C6484' : '#FFF6D0'} />
      <path d="M34 99c4 7 10 7 13 1 4 8 9 8 13 1 4 7 9 7 13-1 3 6 9 6 13-1l3 9c-14 10-44 10-58 0z" fill={dread ? '#A79FBE' : '#FFF'} strokeWidth={3} />
      <path d="M60 30c-18 0-25 12-25 30s10 33 25 33 25-15 25-33-7-30-25-30z" fill={dread ? '#C9BBD6' : '#FFE1CF'} />
      {dread && <path d="M60 30c-18 0-25 12-25 30 0 7 1 12 4 17 8-16 34-16 42 0 3-5 4-10 4-17 0-18-7-30-25-30z" fill="#3A2C5C" stroke="none" opacity={0.75} />}
      <path d="M34 60C30 34 42 18 60 18s30 16 26 42c-3-6-5-10-6-15-5-1-9-4-12-8-3 6-8 9-13 10l1-6c-6 4-11 5-16 5-1 5-3 9-6 14z" fill={hair} />
      <path d="M48 24c-4 4-7 9-8 14M71 23c4 4 7 9 8 14" stroke={shade} strokeWidth={2.8} />
      {dread ? (
        <>
          <ellipse cx={48} cy={63} rx={8} ry={9.5} fill="#0B0616" />
          <ellipse cx={72} cy={63} rx={8} ry={9.5} fill="#0B0616" />
          <path d={burst(48, 63, 5, 1.6, 4)} fill="#FFF" stroke="none" />
          <path d={burst(72, 63, 5, 1.6, 4)} fill="#FFF" stroke="none" />
          <path d="M45 73c-1 8 0 14-2 20M75 73c1 7 0 12 1 17" stroke="#0B0616" strokeWidth={3.5} />
        </>
      ) : mood === 'good' && !tight ? (
        <path d="M41 65q7-9 14 0M65 65q7-9 14 0" strokeWidth={3.8} />
      ) : (
        <>
          <ellipse cx={48} cy={63} rx={7.5} ry={8.5} fill="#FFF" strokeWidth={3} />
          <ellipse cx={72} cy={63} rx={7.5} ry={8.5} fill="#FFF" strokeWidth={3} />
          <ellipse cx={48} cy={64} rx={tight ? 3 : 5} ry={tight ? 3.5 : 6.5} fill={tight ? '#7A1F55' : '#D9478F'} stroke="none" />
          <ellipse cx={72} cy={64} rx={tight ? 3 : 5} ry={tight ? 3.5 : 6.5} fill={tight ? '#7A1F55' : '#D9478F'} stroke="none" />
          {!tight && (
            <g fill="#FFF" stroke="none">
              <circle cx={49.8} cy={61} r={2.2} />
              <circle cx={73.8} cy={61} r={2.2} />
              <circle cx={46.5} cy={67} r={1.2} />
              <circle cx={70.5} cy={67} r={1.2} />
            </g>
          )}
          <path d="M40 58l-4-3M80 58l4-3" strokeWidth={2.6} />
        </>
      )}
      {!dread && <path d={tight || mood === 'bad' ? 'M42 51l11-4M78 51l-11-4' : 'M43 50q5-3 10-1M77 50q-5-3-10-1'} stroke={shade} strokeWidth={3.2} />}
      {!dread && <Cheeks y={75} gap={17} color="#FF7FA8" />}
      {dread ? (
        <path d="M44 78c10 9 22 9 32 0-3 10-9 13-16 13s-13-3-16-13zM50 81.5v5M56 83.5v6M64 83.5v6M70 81.5v5" fill="#FFF" strokeWidth={2.6} />
      ) : tight ? (
        <path d="M45 77c10 7 20 7 30 0-2 9-8 12-15 12s-13-3-15-12zM52 80v7M60 81.5v7.5M68 80v7" fill="#FFF" strokeWidth={2.8} />
      ) : mood === 'good' ? (
        <Mouth mood="good" y={79} w={14} />
      ) : (
        <path d={mood === 'bad' ? 'M52 82q8 4 16 0' : 'M52 80q8 7 16 0'} />
      )}
      {tight && <path d="M83 52c-3 5-3 8 0 8s3-3 0-8z" fill="#BDEBFF" strokeWidth={2.2} />}
      {/* They're only ribbons. */}
      <path d="M36 28l-13-9-1 18zM36 28l12-8 2 15z" fill={bow} strokeWidth={3} />
      <circle cx={37} cy={28} r={4} fill={bow} strokeWidth={2.8} />
      {(tight || dread) && <path d="M23 37c-6 10 3 16-4 28s2 16-5 26M25 20C12 16 8 26-4 20" stroke={dread ? '#0B0616' : '#5A1638'} strokeWidth={4.5} />}
      <path d={burst(80, 27, 8, 3.5, 5)} fill={dread ? '#A79FBE' : '#FFE04D'} strokeWidth={2.8} />
      {/* For seeing people across. */}
      <path d="M100 124V96" strokeWidth={9} />
      <path d="M100 124V96" stroke={dread ? '#A79FBE' : '#FFF'} strokeWidth={4.5} />
      <circle cx={100} cy={92} r={15} fill={dread ? '#3A2C5C' : '#FFE04D'} />
      <path d={burst(100, 92, 10, 4.2, 5)} fill={dread ? '#FFF' : '#FF8FBE'} strokeWidth={2.6} />
    </Ink>
  );
};

/** Older than the moon. Weighs about as much as a loaf. */
const Hexa: Drawing = ({ mood, forms }) => {
  const sulks = forms.includes('sulking');
  const cross = sulks || mood === 'bad';
  return (
    <Ink>
      {/* The dashboard. It isn't driving, and nor's anybody else. */}
      <path d="M10 124c0-18 14-24 50-24s50 6 50 24z" fill="#5A2FA8" />
      <path d="M22 100c-10-22-4-34 8-40h60c12 6 18 18 8 40-10 12-66 12-76 0z" fill="#6B35C9" />
      <path d="M30 104c8-14 52-14 60 0-10 10-50 10-60 0z" fill="#FF8AD0" strokeWidth={3} />
      <path d="M36 88c-6 14-6 24-4 36h56c2-12 2-22-4-36z" fill="#2C2140" />
      <path d="M48 100c4 5 20 5 24 0l2 24H46z" fill="#C9A7FF" />
      <g transform={sulks ? 'translate(0 5)' : undefined}>
        <path d={cross ? 'M34 48C14 46 0 54-6 66c14 4 32 4 42-2zM86 48c20-2 34 6 40 18-14 4-32 4-42-2z' : 'M36 48C22 34 14 14 14-2c18 4 34 18 40 34zM84 48c14-14 22-34 22-50-18 4-34 18-40 34z'} fill="#2C2140" />
        <path d={cross ? 'M28 54c-10 0-18 3-24 8 8 1 18 1 26-2zM92 54c10 0 18 3 24 8-8 1-18 1-26-2z' : 'M36 38C28 28 23 18 21 8c10 5 18 13 23 22zM84 38c8-10 13-20 15-30-10 5-18 13-23 22z'} fill="#C9A7FF" strokeWidth={2.8} />
        <path d="M60 24c-28 0-41 17-41 38 0 22 16 34 41 34s41-12 41-34c0-21-13-38-41-38z" fill="#2C2140" />
        <path d="M60 24c-5 5-6 11-5 18h10c1-7 0-13-5-18zM45 27c-2 5-2 9 0 14M75 27c2 5 2 9 0 14" fill="#C9A7FF" stroke="#C9A7FF" strokeWidth={3} />
        {mood === 'good' && !sulks ? (
          <path d="M30 64q11-14 22 0M68 64q11-14 22 0" stroke="#F3D9FF" strokeWidth={5} />
        ) : (
          <>
            <circle cx={41} cy={62} r={15} fill="#F3D9FF" />
            <circle cx={79} cy={62} r={15} fill="#F3D9FF" />
            <circle cx={41} cy={63} r={mood === 'bad' ? 5 : 11} fill="#5A2FA8" stroke="none" />
            <circle cx={79} cy={63} r={mood === 'bad' ? 5 : 11} fill="#5A2FA8" stroke="none" />
            {mood !== 'bad' && (
              <g fill="#FFF" stroke="none">
                <circle cx={45} cy={58} r={3.8} />
                <circle cx={83} cy={58} r={3.8} />
                <circle cx={36.5} cy={67} r={1.8} />
                <circle cx={74.5} cy={67} r={1.8} />
                <path d={burst(39, 58, 2.6, 1, 4)} />
                <path d={burst(77, 58, 2.6, 1, 4)} />
              </g>
            )}
            {sulks && <path d="M25 56c6-14 26-14 32 2zM95 56c-6-14-26-14-32 2z" fill="#2C2140" stroke="#C9A7FF" strokeWidth={2.6} />}
          </>
        )}
        <path d="M57 73h6l-3 4z" fill="#FF8AD0" strokeWidth={2.4} />
        <path
          d={cross ? 'M53 86q7-6 14 0' : mood === 'good' ? 'M50 79q5 6 10 0 5 6 10 0-2 11-10 11T50 79z' : 'M51 80q4.5 5 9 0 4.5 5 9 0'}
          stroke="#F3D9FF"
          strokeWidth={3}
          fill={mood === 'good' && !cross ? '#FF8AD0' : 'none'}
        />
        {!cross && <path d="M54 82.5l2 4 2-3z" fill="#FFF" stroke="none" />}
        <path d="M22 76l-12 3M23 82l-11 6M98 76l12 3M97 82l11 6" stroke="#F3D9FF" strokeWidth={2.4} />
      </g>
      <circle cx={60} cy={102} r={6} fill="#FFE04D" strokeWidth={2.8} />
      <path d={burst(60, 102, 4.5, 1.8, 5)} fill="#C46A00" stroke="none" />
      {/* It's a loan. */}
      <g className="hover">
        <ellipse cx={sulks ? 82 : 60} cy={sulks ? 20 : 10} rx={17} ry={5} strokeWidth={8} transform={sulks ? 'rotate(24 82 20)' : undefined} />
        <ellipse cx={sulks ? 82 : 60} cy={sulks ? 20 : 10} rx={17} ry={5} stroke="#FFE04D" strokeWidth={3.5} transform={sulks ? 'rotate(24 82 20)' : undefined} />
      </g>
      <path d="M38 118c-3-6 2-11 7-9 5 2 5 8 1 11M82 118c3-6-2-11-7-9-5 2-5 8-1 11" fill="#2C2140" />
    </Ink>
  );
};

/** Where he's been knocked, taped up and rained on. */
const Wear = () => (
  <g>
    <path d="M30 40l9 6-3 5 8 4M88 74l-8 5 2 5" strokeWidth={2.5} />
    <path d="M74 32l14 10M88 32L74 42" stroke="#E9EEF0" strokeWidth={6} />
    <path d="M74 32l14 10M88 32L74 42" stroke="#A7B2BC" strokeWidth={1.5} />
    <path d="M22 72l-8-3 5 7-8 3M100 50l8-4-2 7 8 1" stroke="#FFE04D" strokeWidth={3} />
    <Puff fill="#8E8A94" width={2.6} dots={[[20, 24, 5], [14, 15, 7], [22, 5, 8]]} />
  </g>
);

/** Three shapes, one set of headlights. */
const Gearshift: Drawing = ({ mood, forms }) => {
  const robot = forms.includes('robotMode');
  const heavy = forms.includes('heavyMode');
  const worn = forms.includes('worn');
  const lamp = mood === 'bad' ? '#FF6B5B' : '#FFF7C9';
  const Lamps = ({ y, gap, r }: { y: number; gap: number; r: number }) => (
    <>
      {[60 - gap, 60 + gap].map((x) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill={lamp} />
          {mood === 'good' ? (
            <path d={`M${x - r * 0.55} ${y + r * 0.2}q${r * 0.55} ${-r * 0.75} ${r * 1.1} 0`} strokeWidth={3.2} />
          ) : (
            <circle cx={x} cy={y} r={r * (mood === 'bad' ? 0.22 : 0.42)} fill={INK} stroke="none" />
          )}
        </g>
      ))}
    </>
  );
  if (heavy) {
    return (
      <Ink>
        <path d="M-14 126V84l22-14 20 10v46zM134 126V84l-22-14-20 10v46z" fill="#2F8E75" />
        <path d="M-6 92l16 34M6 82l20 40M126 92l-16 34M114 82L94 122" stroke="#FF8552" strokeWidth={6} />
        <path d="M24 126V96h72v30z" fill="#3A4650" />
        <path d="M32 106h56M32 116h56" stroke="#8FA0AC" strokeWidth={5} />
        <path d="M44 84h32v16H44z" fill="#8FA0AC" />
        <path d="M22 30L34 14h52l12 16v44L84 92H36L22 74z" fill="#57C2A0" />
        <path d="M22 30L34 14h52l12 16-10 8H32z" fill="#FFF3DC" />
        <path d="M26 72l12-6h44l12 6-10 20H36z" fill="#3A4650" />
        <path d="M44 72v18M54 72v18M66 72v18M76 72v18" stroke="#8FA0AC" strokeWidth={3.5} />
        <path d="M26 42h68v20H26z" fill="#1E2E38" />
        <Lamps y={52} gap={18} r={8} />
        <path d="M30 40l24 7M90 40l-24 7" stroke="#FF8552" strokeWidth={6} />
        <path d="M30 40l24 7M90 40l-24 7" strokeWidth={2} />
        <path d="M10 56h12v24H10zM98 56h12v24H98z" fill="#FF8552" />
        <path d="M46 2h28l4 12H42z" fill="#FF8552" />
        <path d="M54 8h12" stroke="#FFF3DC" strokeWidth={4} />
        {worn && <Wear />}
      </Ink>
    );
  }
  if (robot) {
    return (
      <Ink>
        <path d="M2 124c0-20 16-28 58-28s58 8 58 28z" fill="#57C2A0" />
        <path d="M36 100h48l-6 24H42z" fill="#FFF3DC" />
        <path d="M46 108h28M48 116h24" strokeWidth={2.8} />
        <circle cx={14} cy={102} r={15} fill="#2B2F38" />
        <circle cx={14} cy={102} r={6} fill="#C9D3DA" strokeWidth={2.8} />
        <circle cx={106} cy={102} r={15} fill="#2B2F38" />
        <circle cx={106} cy={102} r={6} fill="#C9D3DA" strokeWidth={2.8} />
        <path d="M50 82h20v16H50z" fill="#8FA0AC" />
        <path d="M50 88h20M50 93h20" strokeWidth={2.2} />
        {/* The wing mirrors are for hearing with. */}
        <path d="M30 56l-12-6v-8l-9 1v18l9 2 12 2zM90 56l12-6v-8l9 1v18l-9 2-12 2z" fill="#FF8552" />
        <path d="M34 26c4-9 48-9 52 0l4 34c0 16-10 28-30 28S30 76 30 60z" fill="#FFF3DC" />
        <path d="M34 26c4-9 48-9 52 0l2 14H32z" fill="#57C2A0" />
        <path d="M36 44h48c3 0 4 2 4 5v14c0 5-3 8-8 8H40c-5 0-8-3-8-8V49c0-3 1-5 4-5z" fill="#1E3A44" />
        <Lamps y={57} gap={13} r={8} />
        {mood === 'bad' ? <path d="M50 82q5-5 10 0t10 0" /> : <path d={mood === 'good' ? 'M48 77q12 10 24 0' : 'M50 79q10 4 20 0'} />}
        <path d="M44 6h32l5 13H39z" fill="#FF8552" />
        <path d="M52 13h16" stroke="#FFF3DC" strokeWidth={4.5} />
        {worn && <Wear />}
      </Ink>
    );
  }
  return (
    <Ink>
      {/* He's concentrating on being a car. */}
      <path d="M14 98h20v24H14zM86 98h20v24H86z" fill="#2B2F38" />
      <path d="M30 18h60l12 36H18z" fill="#FFF3DC" />
      <path d="M36 25h48l9 27H27z" fill="#1E3A44" />
      <path d="M42 28l-7 20M50 28l-4 12" stroke="#7FD3E6" strokeWidth={3.5} />
      <path d="M14 48L3 44v11l12 2zM106 48l11-4v11l-12 2z" fill="#FF8552" />
      <path d="M16 52h88c6 4 9 12 9 22v24c0 6-4 9-9 9H16c-5 0-9-3-9-9V74c0-10 3-18 9-22z" fill="#57C2A0" />
      <path d="M8 82h104v11H8z" fill="#FFF3DC" />
      <Lamps y={70} gap={33} r={12} />
      <path d={mood === 'bad' ? 'M46 80c4-10 24-10 28 0z' : 'M44 66h32c0 11-6 16-16 16s-16-5-16-16z'} fill="#1E2E38" />
      <path d={mood === 'bad' ? 'M54 75v5M60 73v7M66 75v5' : 'M51 67v11M57 67v14M63 67v14M69 67v11'} stroke="#C9D3DA" strokeWidth={3} />
      <path d="M44 93h32v10H44z" fill="#FFF" strokeWidth={2.8} />
      <path d="M50 98h20" stroke="#FF8552" strokeWidth={3.5} />
      <path d="M43 5h34l5 13H38z" fill="#FF8552" />
      <path d="M51 12h18" stroke="#FFF3DC" strokeWidth={4.5} />
      {worn && <Wear />}
    </Ink>
  );
};

/** She used to be nine storeys tall. She's making do. */
const Overdrive: Drawing = ({ mood, forms }) => {
  const fast = forms.includes('mobility');
  const safe = forms.includes('defence');
  const seer = forms.includes('analysis');
  const flat = forms.includes('drained');
  const glow = flat ? '#7F8C94' : '#7CF5DC';
  return (
    <Ink>
      {fast && (
        <g stroke="#FFF" strokeWidth={5} opacity={0.9}>
          <path d="M-4 34h26M-8 50h22M-4 66h20M-6 82h16" />
        </g>
      )}
      {/* The chair's from the old one. It doesn't fit. Nothing does. */}
      <path d="M12 124V54c0-10 6-16 14-16h68c8 0 14 6 14 16v70z" fill="#3B4350" />
      <path d="M20 60v64M100 60v64" stroke="#5E6A7A" strokeWidth={4} />
      <path d="M8 124c0-22 18-31 52-31s52 9 52 31z" fill="#F4F7FA" />
      <path d="M40 92l20 13 20-13 6 8-26 24-26-24z" fill="#1F9E94" />
      <path d="M18 105l12 19M102 105l-12 19" stroke="#1F9E94" strokeWidth={7} />
      <path d="M12 108l14-9M108 108l-14-9" stroke="#FFC72E" strokeWidth={5} />
      <g strokeWidth={2.2}>
        <path d="M86 110h16v6H86z" fill="#FF6F59" />
        <path d="M86 116h16v6H86z" fill="#FFC72E" />
      </g>
      <Puff
        fill="#E3E7EE"
        dots={[[34, 58, 12], [27, 43, 13], [32, 26, 14], [46, 14, 14], [62, 9, 14], [78, 15, 14], [90, 27, 14], [94, 44, 13], [87, 58, 12], [60, 26, 18]]}
      />
      <path d="M36 28c3-4 7-7 12-8M58 14c5-1 10 0 15 2" stroke="#AEB6C4" strokeWidth={3} />
      <path d="M60 30c-17 0-24 12-24 30s10 34 24 34 24-16 24-34-7-30-24-30z" fill="#94603F" />
      <path d="M36 50c4-10 12-15 24-15s20 5 24 15" stroke="#E3E7EE" strokeWidth={7} />
      {mood === 'good' ? (
        <path d="M43 62q6-7 12 0M65 62q6-7 12 0" />
      ) : (
        <>
          <Gaze y={61} gap={11.5} r={6.8} pupil={mood === 'bad' ? 2.2 : 3.2} look={[0, flat ? 2 : 0]} lid={flat ? 0.55 : 0} skin="#7C4E33" />
        </>
      )}
      <path d={mood === 'bad' ? 'M41 49l14 5M79 49l-14 5' : 'M41 51l14-2M79 51l-14-2'} stroke="#4A2E1F" strokeWidth={4.5} />
      <path d="M57 71q3 3 6 0" strokeWidth={2.8} />
      <path d={mood === 'good' ? 'M50 79q10 7 20-1' : mood === 'bad' ? 'M51 84q9-5 18 0' : 'M51 81h18'} stroke="#7A1F33" strokeWidth={4.8} />
      <path d="M43 72l-3 9" stroke="#C48A66" strokeWidth={3} />
      <path d="M28 58C24 14 96 14 92 58" strokeWidth={8} />
      <path d="M28 58C24 14 96 14 92 58" stroke="#1F9E94" strokeWidth={3.5} />
      <rect x={20} y={50} width={15} height={24} rx={6} fill="#1F9E94" />
      <rect x={85} y={50} width={15} height={24} rx={6} fill="#1F9E94" />
      <circle cx={27.5} cy={62} r={3.5} fill={glow} strokeWidth={2.2} />
      <circle cx={92.5} cy={62} r={3.5} fill={glow} strokeWidth={2.2} />
      <path d="M28 74c2 12 10 16 20 15" strokeWidth={5.5} />
      <ellipse cx={49} cy={88.5} rx={4.5} ry={3.5} fill={glow} strokeWidth={2.5} />
      {fast && (
        <g>
          <path d="M37 53h46c3 0 4 2 3 5l-4 10H38l-4-10c-1-3 0-5 3-5z" fill="#7CF5DC" fillOpacity={0.45} strokeWidth={3} />
          <path d="M44 57l5 4-5 4M53 57l5 4-5 4M62 57l5 4-5 4M71 57l5 4-5 4" stroke="#FFF" strokeWidth={3} />
        </g>
      )}
      {seer && (
        <g>
          <rect x={62} y={49} width={22} height={22} rx={3} fill="#0E3B4A" fillOpacity={0.85} strokeWidth={3} />
          <g fill="#7CF5DC" stroke="none">
            <circle cx={68} cy={55} r={2.2} />
            <circle cx={78} cy={55} r={2.2} />
            <circle cx={73} cy={60} r={2.2} />
            <circle cx={68} cy={65} r={2.2} />
            <circle cx={78} cy={65} r={2.2} />
          </g>
          <path d="M84 60h6" strokeWidth={3} />
        </g>
      )}
      {safe && (
        <g>
          <path d="M60 12l44 16v36c0 27-19 43-44 54C35 107 16 91 16 64V28z" strokeWidth={8.5} />
          <path d="M60 12l44 16v36c0 27-19 43-44 54C35 107 16 91 16 64V28z" fill="#7CF5DC" fillOpacity={0.18} stroke="#7CF5DC" strokeWidth={4} />
          <path d="M27 38l12-5M27 48v-3M93 84c-3 6-7 10-12 14" stroke="#FFF" strokeWidth={4} />
        </g>
      )}
    </Ink>
  );
};

/** Round. That's all anybody's been able to establish. */
const Pompom: Drawing = ({ mood, forms }) => {
  const peckish = forms.includes('peckish');
  const starving = forms.includes('starving');
  const fur = starving ? '#E8DCC0' : '#FFF4D6';
  const ring = Array.from({ length: 13 }, (_, i) => {
    const angle = (i / 13) * Math.PI * 2;
    const r = starving ? 31 : 37;
    return [60 + r * Math.sin(angle), 64 - r * 0.94 * Math.cos(angle), starving ? 10 : 13] as const;
  });
  return (
    <Ink>
      <ellipse cx={60} cy={116} rx={34} ry={7} fill={INK} stroke="none" opacity={0.18} />
      <path d="M42 104c-4 8-3 12 2 13h9c2-4 1-9-1-13zM78 104c4 8 3 12-2 13h-9c-2-4-1-9 1-13z" fill="#FFB84D" />
      <Puff fill={fur} dots={ring} />
      <ellipse cx={60} cy={64} rx={starving ? 32 : 40} ry={starving ? 30 : 37} fill={fur} stroke="none" />
      {starving && <path d="M30 40l-8-10M44 29l-3-12M76 29l3-12M90 40l8-10M26 78l-11 5M94 78l11 5" stroke="#C9B78F" strokeWidth={3.5} />}
      {/* Nobody knows what this is for either. */}
      <path d={starving ? 'M60 30c0-8-3-13-10-13' : 'M60 26c0-10 4-16 12-18'} strokeWidth={7} />
      <path d={starving ? 'M60 30c0-8-3-13-10-13' : 'M60 26c0-10 4-16 12-18'} stroke="#FFB84D" strokeWidth={3} />
      <circle cx={starving ? 48 : 75} cy={starving ? 17 : 7} r={6.5} fill={starving ? '#B8B2A4' : '#FF6FA8'} />
      {starving ? (
        <>
          <circle cx={45} cy={62} r={12} fill="#FFF" />
          <circle cx={75} cy={62} r={12} fill="#FFF" />
          {/* It can only see one thing now. */}
          {[45, 75].map((x) => (
            <g key={x} strokeWidth={2}>
              <path d={`M${x - 6} 63c0-8 12-8 12 0z`} fill="#D98A3D" />
              <path d={`M${x - 6} 63h12c0 4-2 5-6 5s-6-1-6-5z`} fill="#F2C27A" />
            </g>
          ))}
          <path d="M49 84q5.5-6 11 0t11 0" />
        </>
      ) : mood === 'good' ? (
        <>
          <path d="M35 62q9-12 18 0M67 62q9-12 18 0" strokeWidth={4.2} />
          <path d="M48 72h24c0 11-5 16-12 16s-12-5-12-16z" fill="#C2303F" />
          <path d="M52 82c4-4 12-4 16 0-2 4-5 6-8 6s-6-2-8-6z" fill="#FF8FA3" stroke="none" />
        </>
      ) : (
        <>
          <circle cx={44} cy={61} r={10.5} fill={INK} stroke="none" />
          <circle cx={76} cy={61} r={10.5} fill={INK} stroke="none" />
          <g fill="#FFF" stroke="none">
            <circle cx={47.5} cy={57} r={4} />
            <circle cx={79.5} cy={57} r={4} />
            <circle cx={40.5} cy={65} r={2} />
            <circle cx={72.5} cy={65} r={2} />
          </g>
          {mood === 'bad' ? (
            <path d="M52 82q8-8 16 0" />
          ) : peckish ? (
            <>
              <path d="M52 74h16c0 8-3 11-8 11s-8-3-8-11z" fill="#C2303F" strokeWidth={3} />
              <path d="M66 78c-2 7-2 13 2 13s4-6-1-13z" fill="#8FE3FF" strokeWidth={2.4} />
            </>
          ) : (
            <path d="M52 75q4 5 8 0 4 5 8 0" />
          )}
        </>
      )}
      {!starving && <Cheeks y={74} gap={29} color="#FF7F8F" />}
      {/* It was going to share. */}
      {!peckish && !starving && mood !== 'bad' && (
        <g>
          <path d="M44 103c0-14 32-14 32 0z" fill="#D98A3D" />
          <path d="M44 103h32c0 7-5 9-16 9s-16-2-16-9z" fill="#F2C27A" />
          <path d="M53 97l1 2M60 95v2M67 97l-1 2" stroke="#FFF4D6" strokeWidth={2.5} />
        </g>
      )}
      <path d={starving || peckish ? 'M34 92c-6 2-8 8-4 11 5 1 8-3 9-8M86 92c6 2 8 8 4 11-5 1-8-3-9-8' : 'M34 94c-4 6 0 12 6 11 4-1 6-5 5-9M86 94c4 6 0 12-6 11-4-1-6-5-5-9'} fill={fur} />
    </Ink>
  );
};

export const WONDERS_ART = {
  grit: Ruts,
  burst: BarryBurst,
  madoria: Madoria,
  hexa: Hexa,
  gearshift: Gearshift,
  overdrive: Overdrive,
  pompom: Pompom,
} as const;
