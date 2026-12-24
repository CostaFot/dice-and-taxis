import { memo, type ReactNode } from 'react';
import { driver } from '../content/drivers.ts';
import { TRAITS } from '../content/traits.ts';
import type { ConditionId, DriverId, FormId, Roll, SceneId } from '../game/types.ts';
import { BACKDROPS, type Light } from './backdrops.tsx';
import { HangingDice } from './Dice.tsx';
import { INK, Ink, type Mood } from './kit.tsx';
import { Face } from './portraits.tsx';
import { At, Words } from './props.tsx';
import { type SceneArt, SCENES } from './scenes.tsx';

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

type Veil = readonly [color: string, opacity: number];

/** What the weather does to the light behind whatever's happening, and in front of it, and what it drops on the car. */
const SKY: Partial<Record<ConditionId, { far?: Veil; near?: Veil; falls?: ReactNode }>> = {
  rain: { far: ['#54407E', 0.42] },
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
};

const veil = ([color, opacity]: Veil) => <rect x={-60} y={-60} width={480} height={320} fill={color} opacity={opacity} />;

/** What a city condition does to the view, on top of whatever's happening. */
function Weather({ conditions }: { conditions: readonly ConditionId[] }) {
  return (
    <>
      {conditions.map((id) => {
        const { near, falls } = SKY[id] ?? {};
        return (
          <g key={id}>
            {near && veil(near)}
            {falls}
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
      {conditions.includes('rain') && (
        <g className="rain" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.75}>
          {Array.from({ length: 34 }, (_, i) => {
            const x = (i * 67) % 380;
            const y = (i * 41) % 200;
            return <path key={i} d={`M${x} ${y - 30}l-5 17M${x} ${y - 230}l-5 17`} />;
          })}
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
export const Outside = memo(function Outside({ scene, light, conditions }: { scene: SceneId | null; light: Light; conditions: readonly ConditionId[] }) {
  const art: SceneArt = scene ? SCENES[scene] : {};
  const Backdrop = BACKDROPS[art.back ?? 'street'];
  return (
    <g transform={art.lean ? `rotate(${art.lean} 180 120)` : undefined}>
      <Backdrop light={light} />
      {conditions.map((id) => {
        const { far } = SKY[id] ?? {};
        return far && <g key={id}>{veil(far)}</g>;
      })}
      {art.outside?.({ light })}
      <Weather conditions={conditions} />
    </g>
  );
});

const LOOSE = [3, 5, 2];

export function Windscreen({
  scene,
  id,
  mood,
  forms,
  light,
  conditions,
  meter,
  roll,
  seen,
  rolling,
}: {
  scene: SceneId;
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
}) {
  const d = driver(id);
  const faces = roll?.dice ?? seen ?? (d.traits.some((trait) => TRAITS[trait].bestOfThree) ? LOOSE : LOOSE.slice(0, 2));
  return (
    <svg className="windscreen" viewBox="0 0 360 236" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <Outside scene={scene} light={light} conditions={conditions} />
      <path d="M22 206L70-10h34L44 206z" fill="#fff" opacity={0.1} />
      {conditions.includes('rain') && <Wipers />}
      {/* The car around the glass. */}
      <path d="M-10-10h380v256h-380zM22 10Q8 90 4 190Q180 160 356 190Q352 90 338 10Q180-2 22 10z" fill="var(--leather)" fillRule="evenodd" stroke={INK} strokeWidth={3.2} />
      <Dashboard color={d.car} meter={meter} />
      {SCENES[scene].inside?.({ light })}
      <Mirror id={id} mood={mood} forms={forms} />
      <HangingDice x={262} y={90} color={d.dice} faces={faces} kept={roll?.kept} rolling={rolling} />
    </svg>
  );
}
