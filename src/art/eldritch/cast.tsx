import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, INK, Ink, Mouth } from '../kit.tsx';

/** The two who only drive in Eldritch City. How a portrait works is in `../portraits.tsx`. */

/** What she's like with the tide out, on the turn, and in. The glasses and the badge stay on. */
const TIDES = [
  { skin: '#F1C7A6', shade: '#DFA683', hair: '#A9B4BC', strand: '#7E8B95', lens: '#FFFFFF', cheek: '#FF8E7F' },
  { skin: '#BFE0CC', shade: '#93C4B1', hair: '#7FA9A4', strand: '#3F7F72', lens: '#F2FFF4', cheek: '#FF9DA0' },
  { skin: '#5FC3BB', shade: '#379A98', hair: '#2F7A62', strand: '#7FCB8C', lens: '#E6FFD6', cheek: '#FF9FC0' },
] as const;

const Evelyn: Drawing = ({ mood, forms }) => {
  const tide = forms.includes('highWater') ? 2 : forms.includes('halfTide') ? 1 : 0;
  const { skin, shade, hair, strand, lens, cheek } = TIDES[tide];
  return (
    <Ink>
      {/* The fins go through the bob, because there was already a gap there for a pencil. */}
      {tide > 0 && (
        <path
          d={tide === 2 ? 'M36 62C22 40 10 38 2 42c5 5 6 9 5 14 5 0 8 3 9 7 4 0 7 2 9 6zM84 62c14-22 26-24 34-20-5 5-6 9-5 14-5 0-8 3-9 7-4 0-7 2-9 6z' : 'M36 62c-8-13-16-14-22-12 4 4 4 7 3 10 5 1 8 4 10 8zM84 62c8-13 16-14 22-12-4 4-4 7-3 10-5 1-8 4-10 8z'}
          fill={tide === 2 ? '#FF9C7A' : '#A8D6C2'}
        />
      )}
      {/* A bob. It's a regulation bob, and it's the same one afterwards. */}
      <path d="M25 90C16 52 26 18 60 18s44 34 35 72c-8 5-18 4-22-2H47c-4 6-14 7-22 2z" fill={hair} />
      {tide === 2 && <path d="M31 88q4 9-2 15M42 88q2 8-3 13M89 88q-4 9 2 15M78 88q-2 8 3 13" stroke={hair} strokeWidth={6} />}
      <path d="M8 122c1-20 16-28 52-28s51 8 52 28z" fill="#C8553D" />
      <path d="M44 94l16 26 16-26z" fill="#FFF3DC" />
      <path d="M50 84h20v11c0 9-20 9-20 0z" fill={shade} />
      <path d="M43 95l17 27M77 95l-17 27" stroke="#8E3527" strokeWidth={2.6} />
      <ellipse cx={60} cy={63} rx={24} ry={27} fill={skin} />
      <path d="M34 66c-3-28 8-39 26-39s29 11 26 39c-6-5-9-13-10-20-9 5-25 6-32 0-1 7-4 15-10 20z" fill={hair} />
      <path d="M46 31q-9 6-10 18M74 31q9 6 10 18M60 28v10" stroke={strand} strokeWidth={tide === 2 ? 4 : 2.6} />
      <Cheeks y={74} gap={15} color={cheek} />
      {/* Her glasses. They're on a chain, for when there's a current. */}
      <g strokeWidth={3}>
        <path d="M37 64q-7 14-1 32M83 64q7 14 1 32" stroke="#D9A33A" strokeWidth={2.4} />
        <path d="M37 58q11-4 20 1 0 14-10 14-9 0-10-15zM83 58q-11-4-20 1 0 14 10 14 9 0 10-15z" fill={lens} />
        <path d="M57 61q3-2 6 0" />
      </g>
      {mood === 'good' ? (
        <path d="M42 66q5-7 10 0M68 66q5-7 10 0" strokeWidth={3} />
      ) : (
        <g className="blink" fill={INK} stroke="none">
          <circle cx={47.5} cy={65} r={mood === 'bad' ? 2.4 : tide === 2 ? 4 : 3.3} />
          <circle cx={72.5} cy={65} r={mood === 'bad' ? 2.4 : tide === 2 ? 4 : 3.3} />
        </g>
      )}
      <path d={mood === 'bad' ? 'M41 52l11-4M79 52l-11-4' : 'M41 51q6-4 11-1M79 51q-6-4-11-1'} strokeWidth={2.8} />
      {tide < 2 && <path d="M58 74q2 2 4 0" strokeWidth={2.4} />}
      <Mouth mood={mood} y={81} w={mood === 'good' ? 13 : 11} />
      {/* The badge. There's a photograph of each of them on it. */}
      <path d="M43 95q-2 8 1 12" stroke="#2F5080" strokeWidth={3.4} />
      <g transform="rotate(-4 38 112)">
        <path d="M26 104h28v18H26z" fill="#FFF" strokeWidth={2.6} />
        <path d="M26 104h28v4H26z" fill="#2F5080" strokeWidth={1.8} />
        <circle cx={34} cy={114} r={3.4} fill={TIDES[0].skin} strokeWidth={1.8} />
        <circle cx={45} cy={114} r={3.4} fill={TIDES[2].skin} strokeWidth={1.8} />
      </g>
      <path d="M84 104v9M80 104v7" stroke="#2F5080" strokeWidth={3} />
    </Ink>
  );
};

/** He's a different shape when he's pleased. He's a different shape when he isn't, and he's trying to hide behind it. */
const SHAPES = {
  calm: 'M6 122C2 92 14 84 20 68 26 40 38 30 60 30s34 10 40 38c6 16 18 24 14 54z',
  good: 'M12 122c-4-14-2-22 2-30C4 86-4 70 4 56c8-10 18 0 20 10 4-24 16-38 36-38s32 14 36 38c2-10 12-20 20-10 8 14 0 30-10 36 4 8 6 16 2 30z',
  bad: 'M0 122c-4-20 8-26 20-34 8-6 6-20 14-32 8-10 16-14 26-14 14 0 22 8 28 20 4 10 4 18 12 24 14 6 22 16 20 36z',
} as const;

const GREEN = '#3E9A6B';
const LIGHT = '#74C596';
const DARK = '#237052';

const Shoggoth: Drawing = ({ mood }) => {
  const y = mood === 'good' ? 58 : mood === 'bad' ? 68 : 62;
  return (
    <Ink>
      <path d={SHAPES[mood]} fill={GREEN} />
      {/* He's the same all the way through. He's checked. */}
      <path
        d={mood === 'bad' ? 'M30 122c-2-14 10-22 30-22s34 8 32 22z' : 'M26 122c-2-18 10-28 34-28s36 10 34 28z'}
        fill={LIGHT}
        stroke="none"
      />
      <path
        d={mood === 'good' ? 'M33 60q3-14 12-20M10 64q1-6 5-6M110 64q-1-6-5-6' : mood === 'bad' ? 'M38 66q3-10 9-13M14 106q4-7 11-9' : 'M30 68q4-18 14-26M16 106q2-9 8-14'}
        stroke={LIGHT}
        strokeWidth={4.5}
      />
      <path d={mood === 'bad' ? 'M104 108q-3-7-9-10M100 118h-8' : 'M103 108q-2-9-8-14M106 118h-7'} stroke={DARK} strokeWidth={3} />
      {mood === 'good' ? (
        <path d="M37 60q8-12 16 0M67 60q8-12 16 0" strokeWidth={4} />
      ) : (
        <>
          <g className="blink">
            <circle cx={45} cy={y} r={11} fill="#FFF" strokeWidth={3} />
            <circle cx={75} cy={y} r={11} fill="#FFF" strokeWidth={3} />
            <g fill={INK} stroke="none">
              <circle cx={mood === 'bad' ? 42 : 47} cy={y + (mood === 'bad' ? 4 : 1)} r={5} />
              <circle cx={mood === 'bad' ? 72 : 77} cy={y + (mood === 'bad' ? 4 : 1)} r={5} />
            </g>
            <g fill="#FFF" stroke="none">
              <circle cx={mood === 'bad' ? 43.6 : 48.6} cy={y + (mood === 'bad' ? 2.4 : -0.6)} r={1.7} />
              <circle cx={mood === 'bad' ? 73.6 : 78.6} cy={y + (mood === 'bad' ? 2.4 : -0.6)} r={1.7} />
            </g>
          </g>
          {mood === 'bad' && <path d="M35 57l13-6M85 57l-13-6" strokeWidth={3.4} />}
        </>
      )}
      <Cheeks y={y + 15} gap={27} color="#FF8FA8" />
      <Mouth mood={mood} y={mood === 'good' ? 74 : mood === 'bad' ? 86 : 81} w={mood === 'good' ? 26 : 18} />
      {/* A bow tie. He was told to smarten up, and he asked where. */}
      <g transform={mood === 'bad' ? 'translate(1 4) rotate(-9 60 104)' : mood === 'good' ? 'translate(0 2)' : undefined}>
        <path d="M60 104L42 95q-5 9 0 18zM60 104l18-9q5 9 0 18z" fill="var(--flame)" />
        <path d="M55 100h10v8H55z" fill="var(--flame)" strokeWidth={3} />
        <path d="M46 101l6 2M74 101l-6 2" stroke="#8E1414" strokeWidth={2.2} />
      </g>
      {/* The hat's the right size for whoever they were expecting. */}
      <g transform={mood === 'bad' ? 'translate(4 14) rotate(9 60 30)' : mood === 'good' ? 'translate(0 -3) rotate(-7 60 30)' : undefined}>
        <path d="M37 28c-5-8 2-17 23-17s28 9 23 17z" fill="#22355C" />
        <path d="M39 26h42v8H39z" fill="var(--cab)" strokeWidth={3} />
        <path d="M45 30h4M53 30h4M61 30h4M69 30h4" strokeWidth={4} strokeLinecap="butt" />
        <path d="M37 34q23-5 46 0-5 8-23 8t-23-8z" fill="#14213C" strokeWidth={3} />
        <circle cx={60} cy={19} r={4} fill="#D9A33A" strokeWidth={2.2} />
      </g>
    </Ink>
  );
};

export const ELDRITCH_ART = { evelyn: Evelyn, shoggoth: Shoggoth } satisfies Partial<Record<DriverId, Drawing>>;
