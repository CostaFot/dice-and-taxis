import type { ReactNode } from 'react';
import type { Backdrops, Light } from '../backdrops.tsx';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Limb, Words } from '../props.tsx';

/**
 * Eldritch City through the windscreen: tall damp houses, brass, and sea where there shouldn't be any. The
 * same seven views as Normal City has. There's always something a long way off, and nobody mentions it.
 */

export interface Deep {
  sky: string;
  haze: string;
  sun: string;
  far: string;
  /** Ivory, sea grey, and the one that's been under. */
  walls: readonly [string, string, string];
  trim: string;
  roofs: readonly [navy: string, teal: string, green: string, brass: string];
  glass: string;
  road: string;
  mark: string;
  kerb: string;
  grass: string;
  tree: readonly [string, string];
  water: string;
  /** Under the harbour. */
  dark: readonly [string, string, string];
  glow: readonly [lime: string, gold: string, mint: string];
}

export const DEEP: Record<Light, Deep> = {
  day: {
    sky: '#9ACFC8',
    haze: '#EFF4DE',
    sun: '#FFF6C8',
    far: '#7CACAE',
    walls: ['#F5ECD2', '#BCD0C9', '#8FB2AF'],
    trim: '#2C5160',
    roofs: ['#2F5080', '#1D7472', '#5D9170', '#BE8C3C'],
    glass: '#35606B',
    road: '#98B3AB',
    mark: '#6C918C',
    kerb: '#DDE0C6',
    grass: '#74B083',
    tree: ['#2C7A5C', '#69B187'],
    water: '#1F7C88',
    dark: ['#37606C', '#6E959B', '#1E3C48'],
    glow: ['#A4E83C', '#FFCF4D', '#3FD6B0'],
  },
  dusk: {
    sky: '#7A6CB8',
    haze: '#FFC9A2',
    sun: '#FFF0B8',
    far: '#574D92',
    walls: ['#FFE3CC', '#BBB2DA', '#948ABC'],
    trim: '#33225C',
    roofs: ['#3D4288', '#2A6F86', '#6C72A6', '#D67F4A'],
    glass: '#D8F58A',
    road: '#9082AC',
    mark: '#6B5E8E',
    kerb: '#DDB9C4',
    grass: '#5F8296',
    tree: ['#3C6A80', '#6C97A4'],
    water: '#1F5C82',
    dark: ['#3A3368', '#5D5492', '#221C48'],
    glow: ['#B4FF3F', '#FFD447', '#3FF0C4'],
  },
  night: {
    sky: '#0C2230',
    haze: '#1B4A54',
    sun: '#E9FFF0',
    far: '#173B46',
    walls: ['#4F767B', '#3B5D65', '#2D4B55'],
    trim: '#081A22',
    roofs: ['#294676', '#1C5C5F', '#326652', '#80602E'],
    glass: '#FFD257',
    road: '#31505A',
    mark: '#1D343D',
    kerb: '#4C6E72',
    grass: '#15493F',
    tree: ['#17564C', '#2A7A66'],
    water: '#0E4E63',
    dark: ['#16323E', '#2B5160', '#0A1C25'],
    glow: ['#B4FF3F', '#FFD447', '#3FF0C4'],
  },
};

/** Sky, mist, and the one that's a long way off. It was a bit further to the left this morning. */
const Air = ({ tones, light, bare }: { tones: Deep; light: Light; bare?: boolean }) => (
  <>
    <rect x={-40} y={-40} width={440} height={300} fill={tones.sky} />
    <circle cx={light === 'dusk' ? 168 : 186} cy={light === 'dusk' ? 74 : 32} r={light === 'dusk' ? 24 : 15} fill={tones.sun} />
    {light === 'night' ? (
      <g fill="#EFFFF2">
        {[[26, 20, 1.3], [66, 40, 1], [112, 14, 1.4], [142, 44, 1], [224, 20, 1.2], [94, 58, 0.9], [330, 24, 1.3]].map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
    ) : (
      <path d="M-20 34h70M22 41h64M210 26h70M236 33h60" stroke={tones.haze} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    )}
    {!bare && (
      <path d="M-40 104V92q40-40 74-24 20 10 34-8 12-14 22 2 16 26 44 30 34 4 56-8 18-10 30 4 10 12 30 8 40-10 150 0v24z" fill={tones.far} opacity={0.65} />
    )}
    <path d="M-40 92q70-14 140-5t140-4 160 4v44H-40z" fill={tones.haze} opacity={light === 'night' ? 0.8 : 0.9} />
  </>
);

/** The way things look from here: the library, the lighthouse that isn't by the sea, and the cathedral when it's up. */
const Skyline = ({ tones, x = 150, y = 104, s = 1, lit }: { tones: Deep; x?: number; y?: number; s?: number; lit?: boolean }) => (
  <At x={x} y={y} s={s}>
    <path d="M-44 2v-22q0-16 13-20v-6h4v6q13 4 13 20V2z" fill={tones.far} />
    <path d="M-6 2v-46l7-24 7 24v12h6v-20l5-16 5 16V2z" fill={tones.far} />
    <path d="M32 2l4-48h9l4 48zM34-46v-9l6.5-6 6.5 6v9z" fill={tones.far} />
    {lit && <path className="glow" d="M40-51l52-13v24z" fill={tones.glow[1]} opacity={0.55} />}
    <circle cx={40.5} cy={-51} r={2.8} fill={tones.glow[1]} />
  </At>
);

/** Flagstones. They're laid in curves, and all the curves are the same one. */
const Road = ({ tones }: { tones: Deep }) => (
  <>
    <path d="M-40 112L130 104h40l230 8v148H-40z" fill={tones.kerb} />
    <Ink width={2.4}>
      <path d="M146 100h8l190 100v60H-60v-60z" fill={tones.road} />
    </Ink>
    <g fill="none" stroke={tones.mark} strokeWidth={1.9} strokeLinecap="round">
      <path d="M138 109q14 5 30 0M120 121q32 9 64 0M92 138q58 16 120 0M52 160q100 24 206 0M4 187q146 32 298 0" />
      <path d="M152 111l-3 12M134 124l-14 16M172 124l12 16M108 142l-26 24M152 128v18M196 142l28 24M152 152l-3 24M70 168l-34 26M236 168l36 26" opacity={0.8} />
    </g>
  </>
);

/** Tall, narrow and leaning in to listen. One round window at the top, for whoever's up there. */
function House({
  x,
  w,
  base,
  high,
  lean = 0,
  wall,
  roof,
  tones,
  lit,
  stilts,
}: {
  x: number;
  w: number;
  base: number;
  high: number;
  lean?: number;
  wall: string;
  roof: string;
  tones: Deep;
  /** What's coming out of the round window. */
  lit?: string;
  /** How far off the ground it starts, for when the ground isn't there. */
  stilts?: number;
}) {
  const foot = base - (stilts ?? 0);
  const at = (share: number, y: number) => (x + w * share + (lean * (base - y)) / (base - high)).toFixed(1);
  const pane = (from: number, to: number, y: number, h: number, fill: string) => (
    <>
      <path d={`M${at(from, y)} ${y}V${y + h}H${at(to, y)}V${y}q${(-w * (to - from)) / 2} ${(-w * (to - from) * 0.7).toFixed(1)} ${(-w * (to - from)).toFixed(1)} 0z`} fill={fill} strokeWidth={1.9} />
      <path d={`M${at((from + to) / 2, y)} ${y - 2}V${y + h}`} strokeWidth={1.3} />
    </>
  );
  const h = foot - high;
  const slope = w * 0.42;
  const eye = high - slope * 0.7;
  return (
    <>
      {stilts && <path d={`M${at(0.14, base)} ${base}V${foot}M${at(0.5, base)} ${base - 3}V${foot}M${at(0.86, base)} ${base}V${foot}M${at(0.14, base)} ${base - 3}L${at(0.5, foot)} ${foot}L${at(0.86, base)} ${base - 3}`} strokeWidth={4.4} />}
      <path d={`M${at(0.74, high)} ${high}V${high - slope * 2.3}h${(w * 0.14).toFixed(1)}V${high}z`} fill={tones.walls[2]} />
      <path d={`M${at(0.04, foot)} ${foot}L${at(0.04, high)} ${high}H${at(0.96, high)}L${at(0.96, foot)} ${foot}z`} fill={wall} />
      {/* A roof with two goes at it. */}
      <path
        d={`M${at(-0.06, high)} ${high + 3}L${at(0.1, high - slope)} ${high - slope}L${at(0.36, high)} ${(high - slope * 1.75).toFixed(1)}H${at(0.64, high)}L${at(0.9, high - slope)} ${high - slope}L${at(1.06, high)} ${high + 3}z`}
        fill={roof}
      />
      <circle cx={Number(at(0.5, eye))} cy={eye} r={w * 0.13} fill={lit ?? tones.glass} strokeWidth={2} />
      {pane(0.16, 0.4, high + h * 0.17, h * 0.24, tones.glass)}
      {pane(0.6, 0.84, high + h * 0.17, h * 0.24, lit ? tones.glass : wall === tones.walls[0] ? tones.glow[1] : tones.glass)}
      <path d={`M${at(0.04, foot)} ${(high + h * 0.55).toFixed(1)}H${at(0.96, foot)}`} strokeWidth={3} stroke={tones.trim} />
      <path d={`M${at(0.2, foot)} ${foot}V${(foot - h * 0.27).toFixed(1)}q${(w * 0.13).toFixed(1)} ${(-w * 0.14).toFixed(1)} ${(w * 0.26).toFixed(1)} 0V${foot}z`} fill={roof} strokeWidth={2} />
      {pane(0.6, 0.86, high + h * 0.7, h * 0.16, tones.glass)}
    </>
  );
}

/** Brass, on a stalk, with a hood. What's in it is green, and it's never been lit. */
export const Glowlamp = ({ x, y, s = 1, tones, flip, on }: { x: number; y: number; s?: number; tones: Deep; flip?: boolean; on?: boolean }) => (
  <At x={x} y={y} s={s} flip={flip}>
    {on && <circle cx={15} cy={-60} r={17} fill={tones.glow[0]} opacity={0.32} className="glow" />}
    <Limb d="M0 0v-62q0-14 15-12" color={tones.roofs[3]} width={3.6} edge={2} />
    <Ink width={2.2}>
      <path d="M7-68q8-10 16 0z" fill={tones.roofs[3]} />
      <circle cx={15} cy={-61} r={6.5} fill={on ? tones.glow[0] : '#E6F2DC'} />
      <path d="M-5 0h10" strokeWidth={4} />
    </Ink>
  </At>
);

/** Hung out over the pavement. They sell exactly what's in the picture, so read it carefully. */
function Sign({ x, y, s = 1, fill, flip, children }: { x: number; y: number; s?: number; fill: string; flip?: boolean; children: ReactNode }) {
  return (
    <At x={x} y={y} s={s}>
      <Ink width={2.2}>
        <path d={flip ? 'M16-15H-9M0-15v5' : 'M-16-15H9M0-15v5'} />
        <circle cx={0} cy={0} r={11} fill={fill} />
        {children}
      </Ink>
    </At>
  );
}

const Key = () => <path d="M-6 0a3.2 3.2 0 1 1 6.4 0a3.2 3.2 0 1 1-6.4 0M0 0h7M4 0v3.5M7 0v3.5" stroke="#FFF6DC" strokeWidth={2.4} />;
const Jar = () => <path d="M-4-6h8M-5-3h10v9H-5zM-5 1h10" stroke="#FFF6DC" strokeWidth={2.2} />;
const Moon = () => <path d="M2-7a7 7 0 1 0 5 10a6 6 0 0 1-5-10z" fill="#FFF6DC" strokeWidth={1.6} />;

/** The Old Market. Everybody's awning's a slightly different height, and it's to do with what they sell. */
function Market({ light }: { light: Light }) {
  const tones = DEEP[light];
  const [ivory, grey, sunk] = tones.walls;
  const [navy, teal, green, brass] = tones.roofs;
  const on = light !== 'day';
  return (
    <>
      <Air tones={tones} light={light} />
      <Skyline tones={tones} x={150} lit={on} />
      <Road tones={tones} />
      <Ink width={2.4}>
        <House x={108} w={24} base={121} high={82} lean={3} wall={grey} roof={teal} tones={tones} />
        <House x={62} w={40} base={138} high={66} lean={5} wall={ivory} roof={navy} tones={tones} lit={tones.glow[0]} />
        <House x={-18} w={72} base={164} high={50} lean={10} wall={sunk} roof={green} tones={tones} />
        <House x={174} w={28} base={122} high={80} lean={-3} wall={ivory} roof={brass} tones={tones} />
        <House x={208} w={50} base={136} high={62} lean={-6} wall={grey} roof={navy} tones={tones} />
        <House x={266} w={90} base={158} high={48} lean={-12} wall={ivory} roof={teal} tones={tones} lit={tones.glow[2]} />
        <path d="M54 124l-8 9q26 6 54-2l-4-9z" fill={teal} />
        <path d="M212 121l-6 9q26 5 52 2l-4-10z" fill={brass} />
        <path d="M68 123l-4 11M82 122l-1 12M226 121l-1 11M240 122l2 11" stroke={ivory} strokeWidth={4} />
      </Ink>
      <Sign x={112} y={114} s={0.75} fill={navy}>
        <Moon />
      </Sign>
      <Sign x={201} y={112} s={0.8} fill={teal} flip>
        <Jar />
      </Sign>
      <Sign x={262} y={104} s={1} fill={navy} flip>
        <Key />
      </Sign>
      <Glowlamp x={44} y={172} s={1.05} tones={tones} on={on} />
    </>
  );
}

/** The Folded Quarter. The other side of the street's up there. They can see you as well. */
function Folded({ light }: { light: Light }) {
  const tones = DEEP[light];
  const [ivory, grey, sunk] = tones.walls;
  const [navy, teal, green, brass] = tones.roofs;
  return (
    <>
      <Air tones={tones} light={light} bare />
      {/* The rest of the street, on its way back over. */}
      <g transform="translate(300 62) rotate(180)">
        <Ink width={2.2}>
          <path d="M-60 90V46q200 14 420 0v44z" fill={tones.road} />
          <House x={8} w={34} base={50} high={18} wall={ivory} roof={teal} tones={tones} />
          <House x={56} w={40} base={52} high={14} lean={-3} wall={grey} roof={navy} tones={tones} lit={tones.glow[1]} />
          <House x={150} w={32} base={53} high={20} wall={ivory} roof={brass} tones={tones} />
          <House x={196} w={42} base={52} high={12} lean={3} wall={sunk} roof={green} tones={tones} />
          <House x={256} w={34} base={50} high={18} wall={ivory} roof={navy} tones={tones} />
        </Ink>
        <path d="M-40 57q200 13 400 0" fill="none" stroke={tones.mark} strokeWidth={2} strokeDasharray="10 7" />
      </g>
      <Road tones={tones} />
      <Ink width={2.4}>
        {/* And the bit that joins them up. */}
        <path d="M132 108q-6-30 6-62h24q12 32 6 62z" fill={tones.road} />
        <path d="M138 96h24M136 84h28M136 72h28M137 60h26" stroke={tones.mark} strokeWidth={1.8} />
        <House x={64} w={44} base={138} high={82} lean={7} wall={grey} roof={teal} tones={tones} />
        <House x={-20} w={72} base={166} high={78} lean={16} wall={ivory} roof={navy} tones={tones} lit={tones.glow[2]} />
        <House x={196} w={48} base={136} high={84} lean={-8} wall={ivory} roof={brass} tones={tones} />
        <House x={262} w={92} base={160} high={76} lean={-18} wall={sunk} roof={green} tones={tones} />
        {/* Stairs, for people. */}
        <path d="M232 154v-10h9v-10h9v-10h9v-10h9v40z" fill={ivory} strokeWidth={2} />
      </Ink>
      <Glowlamp x={56} y={170} s={0.9} tones={tones} on={light !== 'day'} />
    </>
  );
}

/** Ordinary Heights. It's got the same house in it eleven times, and they'd like you to say how nice it is. */
function Heights({ light }: { light: Light }) {
  const tones = DEEP[light];
  const wall = light === 'day' ? '#F2E2BC' : light === 'dusk' ? '#F0C9A8' : '#6B7468';
  const roof = light === 'day' ? '#C98F63' : light === 'dusk' ? '#B4675A' : '#4A4246';
  const Same = ({ x, y, s, twitch }: { x: number; y: number; s: number; twitch?: boolean }) => (
    <At x={x} y={y} s={s}>
      <Ink width={2.4 / s}>
        <path d="M-22 0v-28h44V0z" fill={wall} />
        <path d="M-27-26L0-46l27 20z" fill={roof} />
        <path d="M-15-22h12v11h-12zM4 0v-19h11V0z" fill={tones.glass} />
        <path d={twitch ? 'M-15-22h7l-7 11z' : 'M-15-22h4v11h-4zM-7-22h4v11h-4z'} fill="#FFF" strokeWidth={1.2} />
      </Ink>
    </At>
  );
  return (
    <>
      <Air tones={tones} light={light} />
      <Ink width={2.4}>
        <path d="M-20 116q90-14 190-7t220-5v150H-20z" fill={tones.grass} />
        <path d="M147 108h9q26 32 128 92v60H14v-60q108-56 133-92z" fill={tones.road} />
        {/* The lighthouse. They've put a hedge round it. */}
        <path d="M94 112l4-58h16l4 58z" fill="#FFF6E4" />
        <path d="M96 92l20-7M95 106l22-8M98 77l17-6" stroke={tones.roofs[1]} strokeWidth={6} />
        <path d="M96 54v-12h20v12z" fill={tones.glow[1]} />
        <path d="M93 42l13-11 13 11z" fill={tones.roofs[0]} />
        <path d="M92 55h28" strokeWidth={4} />
      </Ink>
      {light !== 'day' && <path className="glow" d="M96 48L-30 20v48zM116 48l130-30v52z" fill={tones.glow[1]} opacity={0.35} />}
      <g fill="none" stroke="#FFF" strokeWidth={3} strokeLinecap="round" strokeDasharray="9 9" opacity={0.75}>
        <path d="M151 114v86" />
      </g>
      <Same x={78} y={126} s={0.62} />
      <Same x={194} y={124} s={0.62} twitch />
      <Same x={40} y={146} s={0.98} twitch />
      <Same x={240} y={142} s={1} />
      <Same x={-12} y={186} s={1.62} />
      <Same x={312} y={182} s={1.7} twitch />
      <Puff width={2.2} fill={tones.tree[0]} dots={[[74, 152, 7], [84, 150, 7], [94, 144, 6], [222, 148, 7], [212, 144, 6], [204, 140, 5]]} />
      <Puff width={2.4} fill={tones.tree[0]} dots={[[34, 184, 11], [50, 178, 11], [64, 170, 10], [266, 176, 11], [252, 169, 10], [240, 162, 9]]} />
    </>
  );
}

const Waves = ({ d }: { d: string }) => <path d={d} fill="none" stroke="#FFF" strokeWidth={2} opacity={0.55} strokeLinecap="round" />;

/** The Drowned Harbour. Some of it's still doing business. */
function Harbour({ light }: { light: Light }) {
  const tones = DEEP[light];
  const [ivory, grey, sunk] = tones.walls;
  const [navy, teal, green, brass] = tones.roofs;
  return (
    <>
      <Air tones={tones} light={light} />
      <rect x={-40} y={100} width={440} height={70} fill={tones.water} />
      <Skyline tones={tones} x={66} y={103} s={0.9} lit={light === 'night'} />
      <Waves d="M0 112h26M52 124h30M118 110h30M150 128h26M20 138h28M268 114h30M322 128h30M96 138h22M206 112h16" />
      <Ink width={2.4}>
        {/* The upstairs of a street. */}
        <path d="M196 124V96l14-15 14 15v28z" fill={sunk} />
        <path d="M192 97l18-20 18 20z" fill={green} />
        <circle cx={210} cy={106} r={5} fill={tones.glow[1]} strokeWidth={2} />
        <path d="M236 126v-20h30v20z" fill={grey} />
        <path d="M231 107l8-15h24l8 15z" fill={navy} />
        <path d="M244 112h6v8h-6zM254 112h6v8h-6z" fill={tones.glass} strokeWidth={1.8} />
        <path d="M190 124q8 5 16 0t16 0 16 0 16 0 18 0v8h-82z" fill={tones.water} stroke="none" />
        {/* A crane, and what it's got hold of. It's only a crate. */}
        <path d="M24 154V60M36 154V60M24 74l12 14-12 14 12 14-12 14 12 14" strokeWidth={3} />
        <path d="M20 62h20l54-20-4-7-54 16H20z" fill={brass} />
        <path d="M86 42v36" />
        <path d="M76 78h20v18H76z" fill={ivory} />
        <path d="M76 87h20M86 78v18" strokeWidth={1.8} />
        <path d="M-20 150h420v110H-20z" fill={tones.kerb} />
        <path d="M-20 163h420v97H-20z" fill={tones.road} />
        <path d="M54 152v-12q6-8 12 0v12zM196 152v-12q6-8 12 0v12zM340 152v-12q6-8 12 0v12z" fill={teal} />
        <path d="M66 145q64 14 130 0" strokeWidth={2.6} />
        <path d="M288 158v-24q12-5 24 0v24q-12 5-24 0zM288 141q12 4 24 0M288 151q12 4 24 0" fill={navy} />
      </Ink>
      <g fill="none" stroke={tones.mark} strokeWidth={2} strokeLinecap="round">
        <path d="M-10 174h400M-22 187h420M40 164v10M120 174v13M200 164v10M280 174v13M340 164v10M70 187v14M160 187v14M240 187v14" />
      </g>
    </>
  );
}

/** The Usual Causeway. The cathedral's up. It's had a wash. */
function Causeway({ light }: { light: Light }) {
  const tones = DEEP[light];
  const [ivory, grey, sunk] = tones.walls;
  const [navy, teal, green, brass] = tones.roofs;
  const on = light !== 'day';
  return (
    <>
      <Air tones={tones} light={light} />
      <path d="M-40 102h440v160H-40z" fill={tones.water} />
      <Waves d="M6 116h24M286 114h30M320 128h34M30 130h18M250 124h20M60 120h16" />
      <Ink width={2.4}>
        <path d="M100 110V72h22V44l10-26 10 26v10h18V44l10-26 10 26v28h22v38z" fill={grey} />
        <path d="M121 45l11-30 11 30zM159 45l11-30 11 30z" fill={navy} />
        <path d="M96 74l14-14h12v14zM206 74l-14-14h-12v14z" fill={teal} />
        <circle cx={151} cy={68} r={9.5} fill={tones.glow[0]} />
        <path d="M151 58.5v19M141.5 68h19" strokeWidth={1.8} />
        <path d="M143 110V92q8-10 16 0v18z" fill={tones.trim} />
        <path d="M106 100V86q5-6 10 0v14zM186 100V86q5-6 10 0v14z" fill={tones.glass} strokeWidth={1.8} />
        {/* It hasn't dried off yet. */}
        <path d="M127 45v14M137 45v8M165 45v8M175 45v16M112 74v9M190 74v8" stroke={green} strokeWidth={3.4} />
        <path d="M143 106h15l196 94v60H-76v-60z" fill={tones.road} />
        <path d="M-76 192L122 108v-8L-76 176zM376 196L178 108v-8l198 80z" fill={sunk} />
        <path d="M84 117l5 3M44 134l7 4M-4 155l9 5M216 117l-5 3M258 135l-7 4M306 156l-9 5" stroke={ivory} strokeWidth={5} />
      </Ink>
      <g fill="none" stroke={tones.mark} strokeWidth={1.9} strokeLinecap="round">
        <path d="M130 117q20 6 42 0M106 130q44 11 90 0M72 148q76 18 158 0M24 173q126 26 254 0" />
        <path d="M151 120v13M124 136l-14 14M178 136l14 14M151 141v20M92 156l-26 24M210 156l28 24" opacity={0.8} />
      </g>
      <Glowlamp x={96} y={120} s={0.6} tones={tones} on={on} flip />
      <Glowlamp x={204} y={120} s={0.6} tones={tones} on={on} />
      <Glowlamp x={28} y={152} s={1.05} tones={tones} on={on} flip />
      <path d="M262 100q8-5 16 0t16 0" fill="none" stroke={brass} strokeWidth={2.4} strokeLinecap="round" />
    </>
  );
}

/** Under the harbour. There's a window in it, so that everybody knows where they are. */
function Tunnel({ light }: { light: Light }) {
  const tones = DEEP[light];
  const [dark, shade, darkest] = tones.dark;
  const [, gold, mint] = tones.glow;
  const brass = tones.roofs[3];
  return (
    <>
      <rect x={-40} y={-40} width={440} height={300} fill={shade} />
      <path d="M104 126V82q0-34 46-34t46 34v44z" fill={tones.haze} />
      <path d="M112 126v-30q8-8 16 0v30zM170 126v-38l8-14 8 14v38z" fill={tones.far} />
      <Ink width={2.4}>
        <path d="M-40-40h440v300H-40zM98 130V82q0-40 52-40t52 40v48z" fill={dark} fillRule="evenodd" />
        <path d="M-40 260V190L104 128h92l204 74v58z" fill={tones.road} />
        <path d="M98 130V82q0-40 52-40t52 40v48" strokeWidth={9} />
        <path d="M98 130V82q0-40 52-40t52 40v48" stroke={brass} strokeWidth={5} />
        <path d="M58 146V70q2-68 92-68t94 68v78M4 170V52Q10-34 150-34T298 52v118" stroke={shade} strokeWidth={6} />
        {/* The window. Whoever's out there's having a look as well. */}
        <circle cx={30} cy={88} r={28} fill={brass} />
        <circle cx={30} cy={88} r={21} fill={tones.water} />
        <path d="M18 92q8-9 18-1l6-5v11l-6-4q-10 8-18-1z" fill={mint} strokeWidth={2} />
        <path d="M23 91.5v0.1" strokeWidth={3.4} />
        <path d="M30 63v-5M30 113v5M5 88H0M55 88h5" strokeWidth={3.6} />
        <path d="M262-40v96q0 16 16 16h120" strokeWidth={13} />
        <path d="M262-40v96q0 16 16 16h120" stroke={tones.roofs[1]} strokeWidth={8} />
        <path d="M254 34h16M300 64v16" strokeWidth={5} />
        <path d="M322 214v-58h30v66z" fill={darkest} />
      </Ink>
      <path d="M-40 160l138-34M202 128l198 52" stroke={mint} strokeWidth={2.4} opacity={0.6} fill="none" />
      <g fill={gold} stroke={INK} strokeWidth={2} className="glow">
        <circle cx={82} cy={64} r={6} />
        <circle cx={220} cy={64} r={6} />
        <circle cx={112} cy={24} r={5} />
        <circle cx={188} cy={24} r={5} />
      </g>
      <g fill="none" stroke={tones.mark} strokeWidth={2} strokeLinecap="round">
        <path d="M100 140q50 10 104 0M62 158q90 18 182 0M10 182q140 26 286 0" />
      </g>
      <path className="blink" d="M150 42v7M176 46v6" stroke={tones.water} strokeWidth={2.6} strokeLinecap="round" />
    </>
  );
}

/** There's a statue on it, with a sheet over. Nobody's asked. The water goes up, and that's all it does. */
function Fountain({ light }: { light: Light }) {
  const tones = DEEP[light];
  const [ivory, grey, sunk] = tones.walls;
  const [navy, teal, green, brass] = tones.roofs;
  return (
    <>
      <Air tones={tones} light={light} />
      <Skyline tones={tones} x={214} y={106} s={0.85} lit={light !== 'day'} />
      <rect x={-20} y={108} width={420} height={150} fill={tones.road} />
      <g fill="none" stroke={tones.mark} strokeWidth={2} strokeLinecap="round">
        <path d="M-10 118h400M-20 187h420M-10 199h400M230 126q44 22 18 50M262 122q50 26 20 62" />
      </g>
      <Ink width={2.4}>
        <House x={-30} w={44} base={132} high={70} lean={3} wall={grey} roof={navy} tones={tones} />
        <House x={300} w={64} base={146} high={64} lean={-7} wall={ivory} roof={teal} tones={tones} lit={tones.glow[0]} />
        <ellipse cx={108} cy={154} rx={112} ry={27} fill={tones.kerb} />
        <path d="M4 148v7q0 20 104 20t104-20v-7z" fill={grey} />
        <ellipse cx={108} cy={148} rx={104} ry={20} fill={ivory} />
        <ellipse cx={108} cy={148} rx={93} ry={15} fill={tones.water} />
        <path d="M78 148v-13h60v13q-30 8-60 0z" fill={sunk} />
        {/* It's got three points that you'd expect, and one that you wouldn't. */}
        <path d="M82 137q2-30 10-50 0-14 12-18 6-12 16-3 14 3 13 18 14-6 16 8-4 6-14 5 1 24 5 40-8 6-14 1-6 6-14 1-8 5-15 0-8 4-15-2z" fill="#F7F5EA" />
        <path d="M100 92q-4 20-4 42M116 88q4 22 2 44M128 100q2 16 1 32" strokeWidth={1.8} />
        <path d="M88 118q22 8 46 0" stroke={brass} strokeWidth={3.4} />
      </Ink>
      <g fill="none" stroke="#FFF" strokeWidth={3} strokeLinecap="round" opacity={0.85} className="hover">
        <path d="M36 146q-2-46-14-62M44 146q2-52 12-72M172 146q-2-52-12-72M180 146q2-46 14-62" />
      </g>
      <Puff width={2} fill={green} dots={[[24, 160, 5], [32, 163, 5], [186, 162, 5], [178, 165, 4]]} />
      <At x={264} y={150} s={0.72}>
        <Limb d="M0 0v-46" color={brass} width={4} edge={2} />
        <Ink width={2.6}>
          <path d="M-20-78h40L0-44z" fill="#FFF" />
          <path d="M-20-78h40L0-44z" stroke="var(--flame)" strokeWidth={5} />
        </Ink>
        <Words x={0} y={-67} size={7} lines={['GIVE', 'WAY']} />
      </At>
    </>
  );
}

export const ELDRITCH_BACKDROPS: Backdrops = {
  street: Market,
  old: Folded,
  field: Heights,
  harbour: Harbour,
  bridge: Causeway,
  underpass: Tunnel,
  roundabout: Fountain,
};
