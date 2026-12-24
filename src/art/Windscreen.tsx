import { memo, type ReactNode } from 'react';
import { driver } from '../content/drivers.ts';
import { TRAITS } from '../content/traits.ts';
import type { CityId, ConditionId, DriverId, FormId, Roll, SceneId, You } from '../game/types.ts';
import type { Light } from './backdrops.tsx';
import { HangingDice } from './Dice.tsx';
import { INK, Ink, type Mood, Puff } from './kit.tsx';
import { Face } from './portraits.tsx';
import { At, Words } from './props.tsx';
import { type SceneArt, SCENES } from './scenes.tsx';
import { backdropOf } from './views.ts';

/** Things coming down, twice over, so they can slip by one windscreen and start again. The two numbers scatter them without any clumps. */
const falling = (many: number, thing: (x: number, y: number, i: number) => ReactNode) =>
  Array.from({ length: many }, (_, i) => {
    const [x, y] = [Math.round(((i * 0.7549) % 1) * 370), Math.round(((i * 0.5698) % 1) * 236)];
    return (
      <g key={i}>
        {thing(x, y, i)}
        {thing(x, y - 236, i)}
      </g>
    );
  });

const LEAVES = ['#FFB21A', '#E07A1F', '#E5281E', '#FFD60A'];
const GLITTER = ['#FF5BB8', '#FFD60A', '#3FE0D4', '#FFF', '#B98CFF'];

type Veil = readonly [color: string, opacity: number];

/** A fork of lightning, coming down from here. */
const Bolt = ({ x, y, s = 1, late = false }: { x: number; y: number; s?: number; late?: boolean }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.6}>
      <path className={late ? 'bolt bolt-late' : 'bolt'} d="M4 0l-16 38 11-3-9 30 13-5-6 34 25-46-12 3 12-27-12 3 9-27z" fill="#FFF06B" />
    </Ink>
  </At>
);

interface Sky {
  /** Up in the sky, behind everything that's happening. */
  up?: ReactNode;
  /** The light behind whatever's happening, and in front of it. */
  far?: Veil;
  near?: Veil;
  /** What comes down on the car, and the colour of it if it's rain. */
  falls?: ReactNode;
  drops?: string;
  /** It's going back. */
  rises?: boolean;
}

/** What the weather does to the view. */
const SKY: Partial<Record<ConditionId, Sky>> = {
  rain: { far: ['#54407E', 0.42], drops: '#fff' },
  fog: { far: ['#F6E6E0', 0.62], near: ['#FFF0E6', 0.2] },
  zombies: { near: ['var(--lime)', 0.17] },
  deepOne: { near: ['var(--violet)', 0.2] },
  golden: { far: ['#FFC21A', 0.26], near: ['#FFC21A', 0.08] },
  leaves: {
    falls: (
      <g className="flutter">
        {falling(16, (x, y, i) => (
          <path d={`M${x} ${y}q6-9 14-4-3 9-14 4z`} fill={LEAVES[i % 4]} stroke={INK} strokeWidth={1.6} transform={`rotate(${(i * 53) % 180} ${x} ${y})`} />
        ))}
      </g>
    ),
  },
  snow: {
    far: ['#DDF0FF', 0.3],
    falls: (
      <g className="flutter" fill="#fff">
        {falling(40, (x, y, i) => (
          <circle cx={x} cy={y} r={2 + (i % 3)} />
        ))}
      </g>
    ),
  },
  aurora: {
    up: (
      <g fill="none" strokeLinecap="round">
        <path className="glow" d="M-20 34q50-34 100-6t100-8 100 2 110-16" stroke="#FF2F92" strokeWidth={24} opacity={0.6} />
        <path className="glow" d="M-20 58q60-26 110-2t96-10 90 4 110-18" stroke="#00E5D0" strokeWidth={20} opacity={0.7} style={{ animationDelay: '-0.5s' }} />
        <path className="glow" d="M-20 78q54-20 104 0t100-6 90 2 110-14" stroke="#B6F23C" strokeWidth={12} opacity={0.75} style={{ animationDelay: '-0.2s' }} />
      </g>
    ),
    near: ['#00E5D0', 0.07],
  },
  acidRain: { far: ['#6E8F1E', 0.4], near: ['#B6F23C', 0.08], drops: '#C8FF3D' },
  surgeStorm: {
    far: ['#2A2466', 0.42],
    up: (
      <>
        <Bolt x={54} y={-8} />
        <Bolt x={164} y={-18} s={0.75} late />
      </>
    ),
  },
  sandstorm: {
    far: ['#D98F45', 0.52],
    near: ['#EDB068', 0.24],
    falls: (
      <g transform="rotate(74 180 118)" stroke="#FFE3B0" strokeWidth={3} strokeLinecap="round" opacity={0.7}>
        <g className="rain">
          {Array.from({ length: 44 }, (_, i) => {
            const [x, y] = [((i * 0.7549) % 1) * 520 - 40, ((i * 0.5698) % 1) * 400 - 80];
            return <path key={i} d={`M${x} ${y}l-7 ${18 + (i % 4) * 9}M${x + 58} ${y - 200}l-7 ${18 + (i % 4) * 9}`} />;
          })}
        </g>
      </g>
    ),
  },
  paidRain: {
    up: (
      <>
        <rect x={-60} y={-60} width={480} height={150} fill="#5B7FA8" opacity={0.4} />
        {[[74, 24, 1], [236, 14, 0.8]].map(([x = 0, y = 0, s = 1]) => (
          <At key={x} x={x} y={y} s={s}>
            <Puff width={2.8} fill="#fff" dots={[[-34, 4, 15], [-14, -5, 18], [10, -7, 19], [32, 3, 15], [0, 8, 16]]} />
            <Words x={0} y={2} size={12} lines={['OMNICORP']} />
          </At>
        ))}
      </>
    ),
    drops: '#9FE8FF',
  },
  frogfall: {
    far: ['#2E7F78', 0.36],
    falls: (
      <g className="flutter">
        {falling(9, (x, y, i) => (
          <g transform={`translate(${x} ${y}) rotate(${(i * 71) % 360}) scale(0.8)`}>
            <Ink width={2}>
              <path d="M-7 4l-7 7M7 4l7 7M-7-4l-6-7M7-4l6-7" stroke={INK} strokeWidth={5} />
              <path d="M-7 4l-7 7M7 4l7 7M-7-4l-6-7M7-4l6-7" stroke="#5DB83F" strokeWidth={2.4} />
              <ellipse cx={0} cy={0} rx={8} ry={10} fill="#5DB83F" />
              <circle cx={-4.5} cy={-9} r={3.4} fill="#FFF" strokeWidth={1.6} />
              <circle cx={4.5} cy={-9} r={3.4} fill="#FFF" strokeWidth={1.6} />
            </Ink>
          </g>
        ))}
      </g>
    ),
    drops: '#D8FFF0',
  },
  spellstorm: {
    far: ['#4A1F86', 0.42],
    up: (
      <>
        <Bolt x={58} y={-10} />
        <Bolt x={158} y={-20} s={0.8} late />
        <g fill="none" strokeWidth={3} strokeLinecap="round" className="twinkle">
          <path d="M24 60v10M19 65h10M112 34v12M106 40h12M176 78v10M171 83h10" stroke="#FF8AD8" />
          <path d="M88 82v8M84 86h8M140 66v8M136 70h8M40 20v8M36 24h8" stroke="#7DF5EA" />
        </g>
      </>
    ),
    near: ['#A259E6', 0.08],
  },
  tailwind: {
    far: ['#E4ECFF', 0.2],
    // It's behind you, so it all goes the same way as you do.
    falls: (
      <g className="hover" fill="none" stroke="#FFF" strokeWidth={3} strokeLinecap="round" opacity={0.75}>
        <path d="M-10 178q60-34 112-52 12-4 12 3t-9 5M-10 118q58-14 116-14 10 0 9 7t-9 5M10 40q60 22 104 44 9 5 5 10t-11 1M330 172q-62-30-118-46-10-3-10 4t9 5M340 120q-60-12-112-10" />
      </g>
    ),
  },
  wishes: {
    up: (
      <g fill="none" strokeWidth={8} opacity={0.75}>
        {['var(--flame)', 'var(--orange)', 'var(--cab)', 'var(--go)', 'var(--blue)', 'var(--violet)'].map((stroke, i) => (
          <circle key={stroke} cx={150} cy={190} r={170 - i * 8} stroke={stroke} />
        ))}
      </g>
    ),
    near: ['#FFF1B0', 0.08],
  },
  glitterhail: {
    far: ['#FF9BD6', 0.24],
    falls: (
      <g className="flutter">
        {falling(30, (x, y, i) => (
          <path d={`M${x} ${y}l4-5 4 5-4 5z`} fill={GLITTER[i % 5]} stroke={INK} strokeWidth={1.2} />
        ))}
      </g>
    ),
  },
  visitingFog: {
    far: ['#EAF1E6', 0.6],
    near: ['#EAF1E6', 0.18],
    // Some of it's on its way to a meeting.
    up: (
      <g className="hover">
        {[[70, 74, 0.8], [182, 62, 0.62]].map(([x = 0, y = 0, s = 1]) => (
          <At key={x} x={x} y={y} s={s}>
            <Puff width={2.8} fill="#E6EEE6" dots={[[-26, 8, 13], [-8, 0, 17], [14, 2, 16], [30, 10, 11], [2, 12, 16]]} />
            <Ink width={2.6}>
              <path d="M-9-14c0-17 24-17 24 0z" fill="#22355C" />
              <path d="M-17-14h40" strokeWidth={5} />
              <path d="M-3 1v.1M10 1v.1" strokeWidth={5} />
            </Ink>
          </At>
        ))}
      </g>
    ),
  },
  secondMoon: {
    up: (
      <g className="hover">
        <circle className="glow" cx={78} cy={44} r={48} fill="#FFE98A" opacity={0.4} />
        <Ink width={2.8}>
          <circle cx={78} cy={44} r={32} fill="#FFF6D4" />
          <path d="M66 42v.1M88 42v.1" strokeWidth={7} />
          <path d="M70 54q8 7 16 0" />
        </Ink>
      </g>
    ),
    near: ['#FFE98A', 0.09],
  },
  risingRain: { far: ['#2F6C88', 0.38], drops: '#D6F6FF', rises: true },
  starsRight: {
    far: ['#1B1650', 0.46],
    up: (
      <>
        <path d="M22 78l26-34 34 12 30-30 40 22 30-26" fill="none" stroke="#FFE98A" strokeWidth={2} strokeDasharray="3 6" strokeLinecap="round" opacity={0.8} />
        <g fill="#FFE98A" stroke={INK} strokeWidth={1.8} strokeLinejoin="round">
          {[[22, 78], [48, 44], [82, 56], [112, 26], [152, 48], [182, 22]].map(([x = 0, y = 0]) => (
            <path key={x} className="twinkle" d={`M${x} ${y - 9}l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z`} />
          ))}
        </g>
      </>
    ),
  },
  greenSun: {
    up: (
      <>
        <g className="glow" stroke="#B4FF3F" strokeWidth={6} strokeLinecap="round">
          <path d="M100-4V-14M58 14l-9-9M142 14l9-9M52 50H38M148 50h14M66 82l-9 9M134 82l9 9" />
        </g>
        <circle cx={100} cy={48} r={34} fill="#A9F548" stroke={INK} strokeWidth={2.8} />
      </>
    ),
    near: ['#9BE82F', 0.16],
  },
};

const veil = ([color, opacity]: Veil) => <rect x={-60} y={-60} width={480} height={320} fill={color} opacity={opacity} />;

const Rain = ({ color, rises }: { color: string; rises?: boolean }) => (
  <g className={rises ? 'rain-up' : 'rain'} stroke={color} strokeWidth={2} strokeLinecap="round" opacity={0.75}>
    {Array.from({ length: 34 }, (_, i) => {
      const x = (i * 67) % 380;
      const y = (i * 41) % 200;
      if (rises) return <path key={i} d={`M${x} ${y - 10}v17M${x} ${y + 190}v17`} />;
      return <path key={i} d={`M${x} ${y - 30}l-5 17M${x} ${y - 230}l-5 17`} />;
    })}
  </g>
);

/** What a city condition does to the view, on top of whatever's happening. */
function Weather({ conditions }: { conditions: readonly ConditionId[] }) {
  return (
    <>
      {conditions.map((id) => {
        const { near, falls, drops, rises } = SKY[id] ?? {};
        return (
          <g key={id}>
            {near && veil(near)}
            {falls}
            {drops && <Rain color={drops} rises={rises} />}
          </g>
        );
      })}
      {conditions.includes('aliens') && (
        <g className="hover">
          {[[42, 30, 0.42], [168, 44, 0.3]].map(([x = 0, y = 0, s = 1]) => (
            <At key={x} x={x} y={y} s={s}>
              <Ink width={5}>
                <path d="M-18-8c0-22 36-22 36 0z" fill="#CCFBF1" />
                <ellipse cx={0} cy={0} rx={42} ry={11} fill="#C29BFF" />
              </Ink>
            </At>
          ))}
        </g>
      )}
    </>
  );
}

function Wipers() {
  return (
    <g fill="none" stroke={INK} strokeLinecap="round">
      <g className="wiper" style={{ transformOrigin: '92px 182px' }}>
        <path d="M92 182L26 106" strokeWidth={5} />
      </g>
      <g className="wiper" style={{ transformOrigin: '236px 182px' }}>
        <path d="M236 182l-66-76" strokeWidth={5} />
      </g>
    </g>
  );
}

function Dashboard({ color, meter }: { color: string; meter: string }) {
  return (
    <Ink width={3.2}>
      <path d="M-10 186q190-28 380 0v70H-10z" fill="#4A1B2B" />
      <path d="M-10 198q190-28 380 0" stroke={color} strokeWidth={6} />
      <path d="M-10 194q190-28 380 0M-10 202q190-28 380 0" strokeWidth={2} />
      <g className="dashboard-fare">
        <rect x={20} y={206} width={62} height={25} rx={5} fill="#17060C" />
        <Words x={51} y={219} size={17} fill="var(--cab)" lines={[meter]} weight={700} />
      </g>
      <rect x={98} y={204} width={58} height={27} rx={6} fill="#6B2F3F" />
      <path d="M106 212h42M106 218h42M106 224h42" strokeWidth={2.6} />
      <circle cx={174} cy={214} r={6} fill="#6B2F3F" strokeWidth={2.6} />
      <circle cx={192} cy={214} r={6} fill="#6B2F3F" strokeWidth={2.6} />
      <path d="M174 214l2-4M192 214l-3-3" strokeWidth={2} />
      <path d="M216 262a62 62 0 0 1 124 0" strokeWidth={17} />
      <path d="M216 262a62 62 0 0 1 124 0" stroke="#7E3B4B" strokeWidth={10.5} />
      <path d="M252 262c0-34 52-34 52 0z" fill={color} />
      <path d="M262 234l-16-10M294 234l16-10" strokeWidth={8} />
    </Ink>
  );
}

/** The driver's face, in the mirror. Vesper isn't in it, for anyone paying attention. */
function Mirror({ id, mood, forms }: { id: DriverId; mood: Mood; forms?: readonly FormId[] }) {
  return (
    <g>
      <path d="M262 6v16" stroke={INK} strokeWidth={9} />
      <g className="mirror">
        <rect x={188} y={12} width={148} height={78} rx={24} fill="#6B2F3F" stroke={INK} strokeWidth={3.4} />
        <clipPath id="mirror-glass">
          <rect x={195} y={19} width={134} height={64} rx={18} />
        </clipPath>
        <g clipPath="url(#mirror-glass)">
          <rect x={190} y={14} width={144} height={74} fill={id === 'vesper' ? '#B08AA0' : driver(id).car} />
          {id === 'vesper' ? (
            <Ink width={3}>
              <path d="M232 92V52c0-12 60-12 60 0v40z" fill="#6A3A52" />
              <path d="M244 38h36c6 0 8 14 4 18h-44c-4-4-2-18 4-18z" fill="#7E4A64" />
              <path d="M206 92c6-20 12-28 26-30M318 92c-6-20-12-28-26-30" />
            </Ink>
          ) : (
            <g transform="translate(200 -3)">
              <Face id={id} mood={mood} forms={forms} />
            </g>
          )}
          <path d="M204 14l-22 74h20l22-74z" fill="#fff" opacity={0.28} />
        </g>
        <rect x={195} y={19} width={134} height={64} rx={18} fill="none" stroke={INK} strokeWidth={2.6} />
      </g>
    </g>
  );
}

/** Everything on the far side of the glass. With no scene it's an ordinary street. */
export const Outside = memo(function Outside({ scene, city, light, conditions, you }: { scene: SceneId | null; city: CityId; light: Light; conditions: readonly ConditionId[]; you?: You }) {
  const art: SceneArt = scene ? SCENES[scene] : {};
  const Backdrop = backdropOf(city, art.back ?? 'street');
  return (
    <g transform={art.lean ? `rotate(${art.lean} 180 120)` : undefined}>
      <Backdrop light={light} />
      {conditions.map((id) => {
        const { up, far } = SKY[id] ?? {};
        return (
          <g key={id}>
            {far && veil(far)}
            {up}
          </g>
        );
      })}
      {art.outside?.({ light, you })}
      <Weather conditions={conditions} />
    </g>
  );
});

const LOOSE = [3, 5, 2];

export function Windscreen({
  scene,
  city,
  id,
  mood,
  forms,
  light,
  conditions,
  meter,
  roll,
  seen,
  rolling,
  you,
  onKnock,
}: {
  scene: SceneId;
  city: CityId;
  id: DriverId;
  mood: Mood;
  /** What they've turned into, for the ones who do. */
  forms?: readonly FormId[];
  light: Light;
  conditions: readonly ConditionId[];
  meter: string;
  roll: Roll | null;
  /** The dice somebody already knows they're going to throw. */
  seen?: readonly number[];
  rolling: boolean;
  you?: You;
  /** When somebody taps the dice. They can't be tapped without it. */
  onKnock?: () => void;
}) {
  const d = driver(id);
  const faces = roll?.dice ?? seen ?? (d.traits.some((trait) => TRAITS[trait].bestOfThree) ? LOOSE : LOOSE.slice(0, 2));
  return (
    <svg className="windscreen" viewBox="0 0 360 236" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <Outside scene={scene} city={city} light={light} conditions={conditions} you={you} />
      <path d="M22 206L70-10h34L44 206z" fill="#fff" opacity={0.1} />
      {conditions.some((id) => SKY[id]?.drops) && <Wipers />}
      {/* The car around the glass. */}
      <path d="M-10-10h380v256h-380zM22 10Q8 90 4 190Q180 160 356 190Q352 90 338 10Q180-2 22 10z" fill="var(--leather)" fillRule="evenodd" stroke={INK} strokeWidth={3.2} />
      <Dashboard color={d.car} meter={meter} />
      {SCENES[scene].inside?.({ light })}
      <Mirror id={id} mood={mood} forms={forms} />
      <HangingDice x={262} y={90} color={d.dice} faces={faces} kept={roll?.kept} rolling={rolling} onKnock={onKnock} />
    </svg>
  );
}
