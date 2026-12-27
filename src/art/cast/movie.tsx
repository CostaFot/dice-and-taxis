import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, Eyes, INK, Ink, Mouth, Puff } from '../kit.tsx';

/**
 * The Movie pack. How a portrait works is in `../portraits.tsx`.
 * The background is the colour of their car, so whatever they've got on is never that.
 */

const ORANGE = '#FF6B1A';
const MAT = '#2F6BD8';
const HAIR = '#D9CBB8';
const SKIN = '#E3A97F';
const SOOT = '#4A3A33';

/** One flame, standing on `x`, `y`. */
const Flame = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M0 0C-14-4-13-18-5-26q0 9 5 9C-4-27 2-35 8-41q-2 13 6 20 8 9 2 16-5 6-16 5z" fill="#FFC53D" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M1-2q-8-2-5-11 3 5 6 3-1-8 4-13 0 8 5 11 3 9-10 10z" fill={ORANGE} />
  </g>
);

const Val: Drawing = ({ mood, forms }) => {
  const alight = forms.includes('alight');
  return (
    <Ink>
      {alight && (
        <>
          <Flame x={18} y={80} size={1.1} />
          <Flame x={102} y={76} size={1.25} />
        </>
      )}
      {/* Leathers, padded at the shoulders, with a crash-mat stripe down the middle. */}
      <path d="M8 124c1-22 18-32 40-34h24c22 2 39 12 40 34z" fill="#23306B" />
      <path d="M12 112q7-16 26-18l5 10q-16 2-22 14zM108 112q-7-16-26-18l-5 10q16 2 22 14z" fill={MAT} strokeWidth={3} />
      <path d="M20 108l12-8M100 108l-12-8" stroke="#8FB4F5" strokeWidth={2.6} />
      <path d="M50 82h20v14l-10 10-10-10z" fill={SKIN} />
      <path d="M40 88l14 6 6 14-16-6zM80 88l-14 6-6 14 16-6z" fill={MAT} />
      <path d="M60 108v16" stroke="#FFC53D" strokeWidth={6} />
      <path d="M36 58c-8-3-9 12 1 13M84 58c8-3 9 12-1 13" fill={SKIN} />
      <path d="M60 26c-17 0-25 13-25 32s11 34 25 34 25-15 25-34-8-32-25-32z" fill={SKIN} />
      {/* Short, and sticking up at the back from the last window. */}
      <path d="M33 56C24 34 34 18 50 18L47 6l14 10 10-12 1 13 14-4-6 12c10 8 11 20 6 33-2-10-5-16-10-20-11 8-25 8-37 2-3 5-5 10-6 16z" fill={HAIR} />
      <path d="M45 26q9-6 20-4M74 27q7 5 8 13M37 40q2-9 8-13" stroke="#A8957C" strokeWidth={2.6} />
      <Eyes mood={mood} y={60} gap={11} />
      <path d={mood === 'bad' ? 'M41 47l13-3M79 47l-13-3' : 'M42 46q6-4 12-1M78 46q-6-4-12-1'} stroke="#8C7860" strokeWidth={3.4} />
      <path d="M59 66q-2 6 3 6" strokeWidth={2.8} />
      <Mouth mood={mood} y={79} />
      <Cheeks y={73} gap={16} />
      {/* An old one, from a good take. */}
      <path d="M71 80l7-5M73 76l3 4" stroke="#9A5F45" strokeWidth={2.2} />
      {/* Goggles, as far as anybody knows. They're her glasses, and only her dossier says so. */}
      <path d="M36 55q-6 1-7 6M84 55q6 1 7 6" stroke="#241C2E" strokeWidth={7} />
      <g fill="#BFE9FF" fillOpacity={0.3} stroke="#FFC53D" strokeWidth={5}>
        <rect x={37} y={50} width={21} height={20} rx={9} />
        <rect x={62} y={50} width={21} height={20} rx={9} />
      </g>
      <g strokeWidth={2.4}>
        <rect x={34.5} y={47.5} width={26} height={25} rx={11.5} />
        <rect x={59.5} y={47.5} width={26} height={25} rx={11.5} />
        <path d="M41 55l5-3M66 55l5-3" stroke="#FFF" />
      </g>
      {alight && (
        <>
          <g fill={SOOT} stroke="none" opacity={0.55}>
            <ellipse cx={45} cy={76} rx={6} ry={4} />
            <ellipse cx={72} cy={36} rx={8} ry={4.5} />
            <ellipse cx={30} cy={106} rx={7} ry={6} />
          </g>
          <Flame x={62} y={18} size={0.55} />
        </>
      )}
    </Ink>
  );
};

/** Shower cap, a towel round her neck, and a dressing gown that's tied up to the chin. */
const Shelley: Drawing = ({ mood }) => (
  <Ink>
    {/* Straight out of the shower. */}
    <path d="M50 82h20v9c4 6 14 7 24 9 14 3 20 10 21 24H5c1-14 7-21 21-24 10-2 20-3 24-9z" fill="#F0C3A0" />
    <path d="M46 101l9 3M74 101l-9 3" stroke="#C99672" strokeWidth={2.4} />
    {/* The towel. She takes it seriously. */}
    <path d="M27 108q33 11 66 0l3 16H24z" fill="#FFF" />
    <path d="M26 115q34 10 68 0" stroke="#7C5CFF" strokeWidth={2.6} fill="none" />
    <path d="M36 58c-7-3-8 11 1 12M84 58c7-3 8 11-1 12" fill="#F0C3A0" />
    <path d="M60 30c-17 0-25 12-25 30s11 33 25 33 25-15 25-33-8-30-25-30z" fill="#F0C3A0" />
    {/* One bit got wet. */}
    <path d="M43 46q-4 12 1 22 1-12 8-20z" fill="#8A4B2A" strokeWidth={2.6} />
    <Eyes mood={mood} y={62} gap={11} />
    {mood === 'calm' && <path d="M45 59l-4-3M75 59l4-3" strokeWidth={2.8} />}
    <path d={mood === 'good' ? 'M42 52q6-6 12-2M78 52q-6-6-12-2' : 'M42 53l12-5M78 53l-12-5'} stroke="#8A4B2A" strokeWidth={3} />
    <path d="M59 68q-2 6 3 6" strokeWidth={2.8} />
    <Mouth mood={mood} y={81} />
    <Cheeks y={74} gap={16} />
    <path d="M28 46C16 14 40 4 60 4s44 10 32 42q-3 8-9 3-5 7-11 1-6 7-12 1-6 7-12 0-5 6-11-1-6 5-9-4z" fill="#FFD93D" />
    <path d="M30 40q30-14 60 0" stroke="#E9A300" strokeWidth={4} />
    <path d="M40 31l-3-14M52 27l-2-19M68 27l2-19M80 31l3-14" stroke="#E9A300" strokeWidth={2.4} />
    <g fill="#FFF" stroke="none">
      <circle cx={44} cy={18} r={3.4} />
      <circle cx={61} cy={13} r={3} />
      <circle cx={76} cy={20} r={3.4} />
      <circle cx={33} cy={32} r={2.4} />
      <circle cx={87} cy={32} r={2.4} />
    </g>
    {/* Bubbles, and somebody to keep watch. */}
    <g fill="#E9FBFF" strokeWidth={2.2}>
      <circle cx={13} cy={60} r={5} />
      <circle cx={21} cy={74} r={3.2} />
      <circle cx={106} cy={52} r={3.8} />
    </g>
    <g transform="translate(93 101) scale(1.75)">
      <path d="M-13 4q0 12 14 12t16-16q-6 5-12 3 4-5 2-10-3-7-10-5t-6 9q0 3 2 5-6-1-6 2z" fill="#FFD93D" strokeWidth={1.9} />
      <path d="M-11-4l-9 2 9 5z" fill="#FF8A3D" strokeWidth={1.6} />
      <circle cx={-4} cy={-8} r={1.6} fill={INK} stroke="none" />
    </g>
  </Ink>
);

/** Sunglasses, a huge smile and a sunset behind him. Broken bones don't stop the smile. */
const Dash: Drawing = ({ mood, forms }) => {
  const tripped = forms.includes('tripped');
  return (
    <Ink>
      <path d="M6 76a54 54 0 0 1 108 0z" fill="#FFC53D" stroke="none" />
      <path d="M8 62h104v5H8zM6 72h108v5H6z" fill="#FF6B5A" stroke="none" />
      <path d="M8 124c2-22 18-31 40-34h24c22 3 38 12 40 34z" fill="#C62F3C" />
      <path d="M16 108l10 16M104 108l-10 16" stroke="#FF8A3D" strokeWidth={4} />
      <path d="M50 80h20v18l-10 14-10-14z" fill="#C98B62" />
      <path d="M38 89l12 7 10 18-18-9 4-5zM82 89l-12 7-10 18 18-9-4-5z" fill="#FFF" />
      <path d="M36 58c-8-3-9 12 1 13M84 58c8-3 9 12-1 13" fill="#C98B62" />
      <path d="M36 52q0-24 24-24t24 24v18q-2 12-14 22l-10 3-10-3Q38 82 36 70z" fill="#C98B62" />
      <path d="M43 80q3 8 10 11M77 80q-3 8-10 11" stroke="#9A6244" strokeWidth={2.2} />
      <path d="M58 93v-4h4v4" strokeWidth={2.2} />
      {/* The hair does its own stunts, and it's never had a double. */}
      <path d="M34 58C24 40 28 22 42 16 50 2 74 0 86 10q10-2 14 4-8 0-8 6 6 14-6 38-1-17-9-24-14 9-33 7-5 6-6 17z" fill="#4A2A18" />
      <path d="M44 24q10-12 28-13M52 32q14-2 26-13M38 44q-2-10 3-17" stroke="#8A5A34" strokeWidth={3} />
      <g fill="#241C2E" stroke="#FFC53D" strokeWidth={2.8}>
        <path d="M37 53h21q1 16-11 16t-10-16zM62 53h21q1 16-10 16t-11-16z" />
      </g>
      <path d="M58 56q2-2 4 0" stroke="#FFC53D" strokeWidth={3} />
      <path d="M42 57l6-1M67 57l6-1" stroke="#FF8A3D" strokeWidth={2.8} />
      <path d={mood === 'bad' && !tripped ? 'M41 47l13 3M79 47l-13 3' : 'M41 48q6-5 13-2M79 48q-6-5-13-2'} stroke="#3A2418" strokeWidth={3.4} />
      <path d="M60 64l-2 8h5" strokeWidth={2.6} />
      {/* All his teeth, whatever's happened. */}
      <path d={mood === 'bad' && !tripped ? 'M48 82q12 6 24 0z' : 'M43 76q17 4 34 0-3 13-17 13t-17-13z'} fill="#FFF" />
      {!(mood === 'bad' && !tripped) && <path d="M46 81q14 3 28 0" strokeWidth={1.8} />}
      {mood === 'good' && <path d="M88 76l3 6 6 2-6 2-3 6-3-6-6-2 6-2z" fill="#FFF" strokeWidth={2} />}
      {tripped && (
        <>
          <path d="M40 38l19-10 4 8-19 10z" fill="#FFF" />
          <path d="M47 39l5-3" stroke="#D8C7A8" />
          <path d="M84 122L70 96l10-6 20 28z" fill="#FFF" />
          <path d="M75 100l10-6M80 110l11-6" />
        </>
      )}
    </Ink>
  );
};

/** A boiler suit and a hard hat with his number on, and he's ever so sorry. */
const Colin: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 124c2-22 18-31 40-34h20c22 3 38 12 40 34z" fill="#3D4654" />
    <path d="M17 110l18-8M103 110l-18-8" stroke="#F5D000" strokeWidth={5} />
    <path d="M50 80h20v20H50z" fill="#EBB894" />
    <path d="M42 90l18 14-12 9-12-18zM78 90l-18 14 12 9 12-18z" fill="#566173" />
    <path d="M60 106v18" strokeWidth={3} />
    <path d="M22 110h17v14H22z" fill="#F5D000" strokeWidth={2.8} />
    <path d="M32 112l-6 7h9m-3-4v8" strokeWidth={2.4} />
    <path d="M36 58c-9-4-10 13 1 14M84 58c9-4 10 13-1 14" fill="#EBB894" />
    <path d="M60 30c-18 0-25 12-25 30s11 33 25 33 25-15 25-33-7-30-25-30z" fill="#EBB894" />
    <path d="M36 46c-2 8-2 14 1 20l5-5V46zM84 46c2 8 2 14-1 20l-5-5V46z" fill="#8A5A34" />
    <Eyes mood={mood} y={60} gap={11} />
    <path d={mood === 'good' ? 'M42 50q6-6 12-2M78 50q-6-6-12-2' : 'M42 52q5-6 12-6M78 52q-5-6-12-6'} stroke="#6B4222" strokeWidth={3.4} />
    <path d="M59 64q-4 10 4 9" strokeWidth={2.8} />
    <Mouth mood={mood} y={80} w={12} />
    <Cheeks y={73} gap={16} />
    {mood !== 'good' && <path d="M84 50q-5 8 0 10t4-4z" fill="#9BE3FF" strokeWidth={2.2} />}
    {/* Issued by the second mastermind. He's kept it very nice. */}
    <path d="M31 40c0-21 12-32 29-32s29 11 29 32z" fill="#F5D000" />
    <path d="M53 9h14v31H53z" fill="#241C2E" strokeWidth={2.8} />
    <path d="M24 40q36-9 72 0l-2 8q-34-7-68 0z" fill="#F5D000" />
    <path d="M38 30q2-10 10-15" stroke="#FFF3A8" strokeWidth={3.4} />
    <path d="M63 16l-7 12h10m-3-7v14" stroke="#F5D000" strokeWidth={2.8} />
    {/* Gerald. Still in his bag. */}
    <g transform="translate(94 103)">
      <Puff fill="#C98B52" width={2.6} dots={[[-8, -9, 4.5], [8, -9, 4.5], [0, -2, 10]]} />
      <path d="M-3 1q3 3 6 0" strokeWidth={2} />
      <circle cx={-4} cy={-4} r={1.6} fill={INK} stroke="none" />
      <circle cx={4} cy={-4} r={1.6} fill={INK} stroke="none" />
      <path d="M-14-16h28l2 36h-32z" fill="#DDF4FF" fillOpacity={0.35} strokeWidth={2.6} />
      <path d="M-14-16h28" stroke="#FF5A5A" strokeWidth={3.4} />
    </g>
  </Ink>
);

/** A premiere frock, a headscarf and dark glasses. Nobody's looked twice. */
const Ruby: Drawing = ({ mood }) => (
  <Ink>
    {/* It's all very discreet, apart from the hair. */}
    <path d="M24 98C6 82 14 62 20 52c-4-24 14-42 40-42s44 18 40 42c6 10 14 30-4 46z" fill="#F2CF6B" />
    <path d="M24 66q-6 10 2 20M96 66q6 10-2 20" stroke="#C99A2E" strokeWidth={3} />
    <path d="M12 124c2-20 16-30 36-34h24c20 4 34 14 36 34z" fill="#4B2A86" />
    <g fill="#FFE9A8" stroke="none">
      {[[26, 112], [40, 118], [80, 118], [94, 112], [53, 112], [68, 110]].map(([x = 0, y = 0]) => (
        <path key={x} d={`M${x} ${y - 4}l1.2 2.8 2.8 1.2-2.8 1.2L${x} ${y + 4}l-1.2-2.8L${x - 4} ${y}l2.8-1.2z`} />
      ))}
    </g>
    <path d="M50 80h20v14l-10 10-10-10z" fill="#D89A74" />
    <Puff fill="#FFF6E8" width={2.8} dots={[[30, 104, 8], [38, 97, 8], [46, 95, 7], [74, 95, 7], [82, 97, 8], [90, 104, 8]]} />
    <circle cx={60} cy={108} r={5} fill="#7FE9F5" strokeWidth={2.6} />
    <path d="M60 28c-17 0-24 12-24 31s10 34 24 34 24-15 24-34-7-31-24-31z" fill="#D89A74" />
    <path d="M32 60C24 28 40 12 60 12s36 16 28 48q-4-20-14-27-14 8-30 4-8 8-12 23z" fill="#C9355F" />
    <g fill="#FFF" stroke="none">
      <circle cx={44} cy={23} r={3} />
      <circle cx={62} cy={19} r={3} />
      <circle cx={77} cy={27} r={3} />
      <circle cx={35} cy={38} r={2.4} />
    </g>
    <path d="M46 34q10-8 26-2-12 8-26 2z" fill="#F2CF6B" strokeWidth={2.6} />
    <path d={mood === 'bad' ? 'M41 46l13-3M79 46l-13-3' : 'M41 47q6-5 13-2M79 47q-6-5-13-2'} stroke="#8A4B2A" strokeWidth={3} />
    <g fill="#241C2E" stroke="#FFF6E8" strokeWidth={3}>
      <path d="M35 51q11-5 22 1-1 15-11 15t-11-16zM85 51q-11-5-22 1 1 15 11 15t11-16z" />
    </g>
    <path d="M57 55q3-3 6 0" stroke="#FFF6E8" strokeWidth={3} />
    <path d="M41 56l6-2M68 56l6-2" stroke="#8C7BB5" strokeWidth={2.6} />
    <path d="M59 67q-1 5 3 5" strokeWidth={2.6} />
    {mood === 'good' ? (
      <path d="M48 77q12 4 24 0-2 11-12 11t-12-11z" fill="#FFF" stroke="#B0123F" strokeWidth={4} />
    ) : mood === 'bad' ? (
      <ellipse cx={60} cy={82} rx={6} ry={5} fill="var(--maroon)" stroke="#B0123F" strokeWidth={4} />
    ) : (
      <path d="M49 79c4-5 8-4 11-2 3-2 7-3 11 2-5 8-17 8-22 0z" fill="#B0123F" strokeWidth={2.4} />
    )}
    <Cheeks y={74} gap={17} />
    <circle cx={71} cy={75} r={1.8} fill={INK} stroke="none" />
    <path d="M34 78l-2 8M86 78l2 8" stroke="#FFE9A8" strokeWidth={4} />
    <circle cx={31} cy={90} r={4} fill="#7FE9F5" strokeWidth={2.4} />
    <circle cx={89} cy={90} r={4} fill="#7FE9F5" strokeWidth={2.4} />
  </Ink>
);

/** Black suit, perfect tie, and the good mug. */
const Hush: Drawing = ({ mood }) => (
  <Ink>
    {/* There's one lamp on. He's sat in front of it. */}
    <circle cx={60} cy={54} r={50} fill="#8E2F3C" stroke="none" />
    <circle cx={60} cy={54} r={39} fill="#B4463F" stroke="none" />
    {/* He's not had it cut since he retired. */}
    <path d="M60 12C34 12 27 32 29 56q0 22-8 42 12 6 22-2h34q10 8 22 2-8-20-8-42 2-44-31-44z" fill="#2B1D1A" />
    <path d="M10 124c2-22 18-31 40-34h20c22 3 38 12 40 34z" fill="#343A52" />
    <path d="M50 80h20v16l-10 10-10-10z" fill="#D7A27C" />
    <path d="M45 90l15 14 15-14 3 4-18 30-18-30z" fill="#FFF" />
    <path d="M55 103h10l-2 6 5 15H52l5-15z" fill="#C9CDD3" />
    <path d="M42 92l-7 8 6 4-5 4 22 16M78 92l7 8-6 4 5 4-22 16" fill="none" stroke="#8A93B8" strokeWidth={3} />
    <path d="M25 108l10-3 2 6-11 2z" fill="#FFF" strokeWidth={2.4} />
    <path d="M36 56c-8-3-9 12 1 13M84 56c8-3 9 12-1 13" fill="#D7A27C" />
    <path d="M60 24c-17 0-24 13-24 31v12q1 14 12 23l12 4 12-4q11-9 12-23V55c0-18-7-31-24-31z" fill="#D7A27C" />
    <Eyes mood={mood} y={58} gap={11} />
    {mood === 'calm' && <path d="M43 55h12M65 55h12" strokeWidth={3} />}
    <path d={mood === 'bad' ? 'M40 45l15 4M80 45l-15 4' : 'M40 48h15M65 48h15'} stroke="#2B1D1A" strokeWidth={4.2} />
    {/* A short beard, kept as well as the tie. */}
    <path d="M37 66q4 8 9 7 6-4 14-1 8-3 14 1 5 1 9-7 1 18-8 27l-10 7H55l-10-7q-9-9-8-27z" fill="#3A2822" strokeWidth={2.6} />
    <path d="M50 78q10-6 20 0 2 8-10 9t-10-9z" fill="#D7A27C" stroke="none" />
    <path d="M62 17C44 12 31 26 32 48q0 20-5 34 9-4 12-16-1-20 8-30 10-4 15-19 4 14 18 21 8 10 7 28 2 12 10 17-7-16-5-35 1-28-30-31z" fill="#2B1D1A" />
    <path d="M50 23q-9 5-12 18M70 24q11 6 15 20M34 62q0 8-2 13M87 62q0 8 2 13" stroke="#6B4C40" strokeWidth={2.6} />
    <path d="M60 58l-3 14h6" strokeWidth={2.8} />
    <path d={mood === 'good' ? 'M51 80q9 4 18-2' : mood === 'bad' ? 'M51 83q9-4 18 0' : 'M51 81h18'} strokeWidth={3.2} />
    {/* It's got a chip. */}
    <path d="M94 93q-4-6 1-10M103 92q4-6-1-11" stroke="#FFF" strokeWidth={2.6} />
    <path d="M85 98h26v20q0 6-6 6H91q-6 0-6-6z" fill="#FFF3D9" />
    <path d="M85 104q-10 0-9 7t9 7" />
    <path d="M94 98l4 7 5-7z" fill="#343A52" strokeWidth={2} />
    <path d="M91 112h14" stroke="#E5281E" strokeWidth={3} />
    {/* Three fingers, and one of them's out. */}
    <path d="M113 104q-9-2-9 4t7 5q-7 0-6 6t9 4" fill="#D7A27C" strokeWidth={2.8} />
  </Ink>
);

/** A beige anorak, thinning hair and a paper number. Look straight at him. */
const Dennis: Drawing = ({ mood }) => (
  <Ink>
    {/* Wardrobe gave him the brown one. Wardrobe always gives him the brown one. */}
    <path d="M10 124c2-22 18-31 40-34h20c22 3 38 12 40 34z" fill="#8A5F43" />
    <path d="M50 80h20v20H50z" fill="#E9B995" />
    <path d="M42 90l18 34 18-34-8-3H50z" fill="#FFF8E8" />
    <path d="M42 90l18 10-10 9zM78 90l-18 10 10 9z" fill="#FFF8E8" strokeWidth={3} />
    <path d="M57 101h6l3 23H54z" fill="#E4573D" strokeWidth={2.8} />
    <path d="M36 58c-9-4-10 13 1 14M84 58c9-4 10 13-1 14" fill="#E9B995" />
    <path d="M60 28c-18 0-25 13-25 32s11 32 25 32 25-13 25-32-7-32-25-32z" fill="#E9B995" />
    {/* A side parting, doing its best. */}
    <path d="M35 54c-4-22 8-31 27-31 18 0 27 11 23 31q-4-12-10-15-16 8-32 3-5 4-8 12z" fill="#6B4A32" />
    <path d="M45 31q14-6 30 3" stroke="#A8876B" strokeWidth={3} />
    <Eyes mood={mood} y={60} gap={11} />
    <path d={mood === 'good' ? 'M42 48q6-5 12-2M78 48q-6-5-12-2' : 'M42 52q6-5 12-4M78 52q-6-5-12-4'} stroke="#5E4535" strokeWidth={3} />
    <path d="M60 62q-3 10 3 10" strokeWidth={2.8} />
    <Mouth mood={mood} y={81} w={11} />
    <Cheeks y={73} gap={16} />
    {/* Extra number 37, pinned on well inside the picture, so it can be read by whoever never looks. */}
    <circle cx={83} cy={104} r={11} fill="#FFD60A" strokeWidth={3} />
    <text x={83} y={108.5} textAnchor="middle" fontSize={13} fontWeight={900} fontFamily="system-ui, sans-serif" fill={INK} stroke="none">
      37
    </text>
  </Ink>
);

export const MOVIE_ART = { val: Val, shelley: Shelley, dash: Dash, colin: Colin, ruby: Ruby, hush: Hush, dennis: Dennis } satisfies Partial<Record<DriverId, Drawing>>;
