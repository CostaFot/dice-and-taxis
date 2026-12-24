import type { ReactNode } from 'react';
import type { Backdrops, Light } from '../backdrops.tsx';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Limb, Words } from '../props.tsx';

/**
 * Fantasy City through the windscreen: old stone, tall roofs, and nothing quite upright. The same seven
 * views as Normal City has, so anything that can happen there can happen here.
 */

export interface Realm {
  sky: string;
  haze: string;
  sun: string;
  far: string;
  /** Plaster, lavender stone and sandstone. */
  walls: readonly [string, string, string];
  beam: string;
  roofs: readonly [plum: string, burgundy: string, green: string, orange: string];
  glass: string;
  road: string;
  cobble: string;
  kerb: string;
  grass: string;
  tree: readonly [string, string];
  water: string;
  /** Under a bridge, or as good as. */
  dark: readonly [string, string, string];
  magic: readonly [cyan: string, gold: string, violet: string];
}

export const REALM: Record<Light, Realm> = {
  day: {
    sky: '#9DB6F5',
    haze: '#E6DFFB',
    sun: '#FFF1B0',
    far: '#B7A8DE',
    walls: ['#FFF0CF', '#CFC5DF', '#EBD6AE'],
    beam: '#7A4A32',
    roofs: ['#7D3F7A', '#A63648', '#3F7A58', '#DC7030'],
    glass: '#5D5C94',
    road: '#DDAE70',
    cobble: '#B58248',
    kerb: '#EFDDB6',
    grass: '#7CBF62',
    tree: ['#2F8A55', '#69B769'],
    water: '#2FA6BD',
    dark: ['#5E4C6E', '#8A779B', '#3C2D49'],
    magic: ['#16C0C9', '#FFC42E', '#A259E6'],
  },
  dusk: {
    sky: '#9A5BC4',
    haze: '#FFB48A',
    sun: '#FFE9B0',
    far: '#74438F',
    walls: ['#FFD3B0', '#C192BF', '#E3A79A'],
    beam: '#5A2348',
    roofs: ['#5E2A72', '#97254F', '#4C5B8C', '#E0603A'],
    glass: '#FFE98A',
    road: '#B8697E',
    cobble: '#8A4563',
    kerb: '#DE969A',
    grass: '#8D7A5E',
    tree: ['#5E4A80', '#8C669A'],
    water: '#5A3AA6',
    dark: ['#4A2A58', '#6B4276', '#301A3E'],
    magic: ['#2FE6DC', '#FFD447', '#C07BFF'],
  },
  night: {
    sky: '#191238',
    haze: '#3A2A6B',
    sun: '#E9F6FF',
    far: '#31265F',
    walls: ['#5F5393', '#463D77', '#524886'],
    beam: '#1F1640',
    roofs: ['#5B2D6E', '#6E2B56', '#285A5E', '#7C3C44'],
    glass: '#FFCF4A',
    road: '#40346E',
    cobble: '#2A2050',
    kerb: '#5B4E90',
    grass: '#1C4A48',
    tree: ['#1D5A4A', '#2F7D60'],
    water: '#1A5A8F',
    dark: ['#231A44', '#3A2E66', '#150E2E'],
    magic: ['#2FF0E0', '#FFD447', '#C07BFF'],
  },
};

const Air = ({ tones, light }: { tones: Realm; light: Light }) => (
  <>
    <rect x={-40} y={-40} width={440} height={300} fill={tones.sky} />
    <circle cx={light === 'dusk' ? 176 : 184} cy={light === 'dusk' ? 78 : 30} r={light === 'dusk' ? 22 : 13} fill={tones.sun} />
    {light === 'night' ? (
      <>
        <circle cx={190} cy={27} r={11} fill={tones.sky} />
        <g fill="#FFF">
          {[[26, 20, 1.3], [70, 38, 1], [118, 16, 1.5], [146, 40, 1], [222, 18, 1.2], [96, 56, 0.9], [330, 24, 1.3]].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
      </>
    ) : (
      <path d="M104 40c0-8 11-10 15-3 8-3 13 8 4 11h-17c-7 0-8-6-2-8zM8 30c0-8 11-10 15-3 8-3 13 8 4 11H10c-7 0-8-6-2-8z" fill={tones.haze} opacity={0.85} />
    )}
    <path d="M-40 86q70-16 140-6t140-4 160 4v50H-40z" fill={tones.haze} opacity={light === 'night' ? 0.8 : 0.9} />
  </>
);

/** The castle on its hill, and the College behind it. The College is taller. There've been letters. */
const Castle = ({ tones, x = 150, y = 104, s = 1 }: { tones: Realm; x?: number; y?: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <path d="M-52 2q14-22 34-24h36q20 4 34 24z" fill={tones.far} />
    <path d="M-20-20v-20l5-11 5 11v8h5v-22l6-15 6 15v18h4v-12l5-12 5 12v28z" fill={tones.far} />
    <path d="M33 0v-62l4-16 4 16V0z" fill={tones.far} />
    <circle cx={37} cy={-82} r={2.6} fill={tones.magic[0]} className="glow" />
  </At>
);

/** Sandstone, laid by the yard, and by somebody who was looking at something else. */
const Road = ({ tones }: { tones: Realm }) => (
  <>
    <path d="M-40 112L130 104h40l230 8v148H-40z" fill={tones.kerb} />
    <Ink width={2.4}>
      <path d="M146 100h8l190 100v60H-60v-60z" fill={tones.road} />
    </Ink>
    <g fill="none" stroke={tones.cobble} strokeLinecap="round">
      <path d="M140 108q12 4 26 0M124 119q28 7 56 0M100 134q52 12 104 0M66 154q88 19 176 0M22 180q132 27 264 0" strokeWidth={1.8} strokeDasharray="7 5" />
      <path d="M133 113q18 5 38 0M112 126q40 9 80 0M84 143q70 15 140 0M46 166q110 23 220 0" strokeWidth={1.8} strokeDasharray="4 8" />
    </g>
  </>
);

/** Two storeys, the top one wider than the bottom one, and a roof with ideas. */
function House({
  x,
  w,
  base,
  high,
  lean = 0,
  wall,
  roof,
  tones,
  peak = 1,
  lit,
}: {
  x: number;
  w: number;
  base: number;
  high: number;
  lean?: number;
  wall: string;
  roof: string;
  tones: Realm;
  peak?: number;
  /** Somebody in there's doing something that they shouldn't. */
  lit?: string;
}) {
  const mid = base - (base - high) * 0.46;
  const at = (share: number, y: number) => (x + w * share + (lean * (base - y)) / (base - high)).toFixed(1);
  const top = high - w * peak;
  const pane = (from: number, to: number, y: number, h: number, fill: string) => (
    <>
      <path d={`M${at(from, y)} ${y}V${y + h}H${at(to, y)}V${y}q${(-w * (to - from)) / 2} ${-h * 0.5} ${-w * (to - from)} 0z`} fill={fill} strokeWidth={2} />
      <path d={`M${at((from + to) / 2, y)} ${y - h * 0.25}V${y + h}M${at(from, y)} ${y + h * 0.45}H${at(to, y)}`} strokeWidth={1.4} />
    </>
  );
  return (
    <>
      <path d={`M${at(0.1, base)} ${base}L${at(0.1, mid)} ${mid}H${at(0.9, mid)}L${at(0.9, base)} ${base}z`} fill={tones.walls[2]} />
      <path d={`M${at(0.72, high)} ${high - w * peak * 0.2}V${top + w * 0.14}h${w * 0.13}v${w * peak * 0.8}z`} fill={tones.walls[1]} />
      <path d={`M${at(0, mid)} ${mid}L${at(0, high)} ${high}H${at(1, high)}L${at(1, mid)} ${mid}z`} fill={wall} />
      <path
        d={`M${at(0.03, mid)} ${mid - 2}H${at(0.97, mid)}M${at(0.03, high)} ${high + 6}L${at(0.24, mid)} ${mid}M${at(0.97, high)} ${high + 6}L${at(0.76, mid)} ${mid}`}
        stroke={tones.beam}
        strokeWidth={3.4}
      />
      {pane(0.34, 0.66, high + (mid - high) * 0.34, (mid - high) * 0.42, lit ?? tones.glass)}
      {pane(0.52, 0.78, mid + (base - mid) * 0.3, (base - mid) * 0.3, tones.glass)}
      <path d={`M${at(0.2, base)} ${base}V${mid + (base - mid) * 0.36}q${w * 0.1} ${-w * 0.1} ${w * 0.2} 0V${base}z`} fill={roof} strokeWidth={2} />
      <path
        d={`M${Number(at(0, high)) - 6} ${high + 4}Q${at(0.36, high)} ${high - w * peak * 0.26} ${at(0.5, high - 12)} ${top}Q${at(0.66, high)} ${high - w * peak * 0.26} ${Number(at(1, high)) + 6} ${high + 4}z`}
        fill={roof}
      />
    </>
  );
}

/** What they sell, for people who can't read. Hung out over the road, for people who can't duck. */
function Sign({ x, y, s = 1, fill, flip, children }: { x: number; y: number; s?: number; fill: string; flip?: boolean; children: ReactNode }) {
  return (
    <At x={x} y={y} s={s}>
      <Ink width={2.2}>
        <path d={flip ? 'M16-13H-10M-6-13v4M6-13v4' : 'M-16-13H10M-6-13v4M6-13v4'} />
        <rect x={-10} y={-9} width={20} height={19} rx={3} fill={fill} />
        {children}
      </Ink>
    </At>
  );
}

/** A lantern on a bracket. What's in it isn't fire, but it's been asked to behave as if it were. */
const Lantern = ({ x, y, s = 1, color, lit }: { x: number; y: number; s?: number; color: string; lit: boolean }) => (
  <At x={x} y={y} s={s}>
    {lit && <circle cx={0} cy={0} r={15} fill={color} opacity={0.3} className="glow" />}
    <Ink width={2}>
      <path d="M0-13v5" />
      <path d="M-5-6h10l2 12H-7zM-6-6l6-5 6 5" fill={lit ? color : '#F4E8F0'} />
      <path d="M-8 6H8" />
    </Ink>
  </At>
);

const Boot = () => <path d="M-3-5h5v7l5 2v2h-10z" fill="#FFF0CF" strokeWidth={1.6} />;
const Kettle = () => <path d="M-6-1h11v7H-6zM5 1l4-3M-3-1q2.5-5 5 0" fill="#FFF0CF" strokeWidth={1.6} />;
const Fish = () => <path d="M-7 1q6-6 11 0l4-3v7L4 2q-5 5-11-1zM-3.5 0.5v0.1" fill="#FFF0CF" strokeWidth={1.6} />;

function Street({ light }: { light: Light }) {
  const tones = REALM[light];
  const [cream, stone] = tones.walls;
  const [plum, burgundy, green, orange] = tones.roofs;
  return (
    <>
      <Air tones={tones} light={light} />
      <Castle tones={tones} x={152} />
      <Road tones={tones} />
      <Ink width={2.4}>
        <House x={106} w={26} base={121} high={82} lean={4} wall={stone} roof={green} tones={tones} peak={0.9} />
        <House x={62} w={42} base={138} high={66} lean={-5} wall={cream} roof={orange} tones={tones} peak={0.8} />
        <House x={-16} w={74} base={164} high={52} lean={9} wall={stone} roof={plum} tones={tones} peak={0.85} lit={tones.magic[0]} />
        <House x={178} w={30} base={122} high={80} lean={-5} wall={cream} roof={burgundy} tones={tones} />
        <House x={212} w={54} base={136} high={60} lean={6} wall={stone} roof={plum} tones={tones} peak={0.8} />
        <House x={272} w={92} base={156} high={52} lean={-10} wall={cream} roof={green} tones={tones} peak={0.7} />
      </Ink>
      <Sign x={76} y={118} s={0.95} fill={green}>
        <Boot />
      </Sign>
      <Sign x={205} y={116} s={0.8} fill={burgundy} flip>
        <Kettle />
      </Sign>
      <Lantern x={118} y={112} s={0.7} color={tones.magic[1]} lit={light !== 'day'} />
      <Sign x={262} y={112} s={0.95} fill={orange} flip>
        <Fish />
      </Sign>
    </>
  );
}

/** The Shuffle. It was a different street this morning, and it hasn't put everything back the right way up. */
function Shuffle({ light }: { light: Light }) {
  const tones = REALM[light];
  const [cream, stone, sand] = tones.walls;
  const [plum, burgundy, green, orange] = tones.roofs;
  return (
    <>
      <Air tones={tones} light={light} />
      <path d="M-40 114L130 108h40l230 6v146H-40z" fill={tones.kerb} />
      <Ink width={2.4}>
        <House x={112} w={24} base={120} high={84} lean={11} wall={sand} roof={orange} tones={tones} peak={0.8} />
        <House x={174} w={28} base={122} high={80} lean={-13} wall={stone} roof={green} tones={tones} peak={0.8} />
        {/* This one went back in upside down. They've asked it to try again. */}
        <g transform="translate(164 190) rotate(180)">
          <House x={56} w={48} base={132} high={84} lean={-8} wall={cream} roof={burgundy} tones={tones} peak={0.6} />
        </g>
        <House x={-34} w={76} base={166} high={50} lean={18} wall={stone} roof={plum} tones={tones} peak={0.7} />
        <House x={208} w={52} base={138} high={62} lean={-20} wall={cream} roof={plum} tones={tones} peak={0.75} lit={tones.magic[2]} />
        <House x={272} w={92} base={160} high={56} lean={-34} wall={sand} roof={orange} tones={tones} peak={0.62} />
        <path d="M142 117h20l138 83v60H-24v-60z" fill={tones.road} />
        {/* The stairs were for something. */}
        <path d="M196 122v-9h7v-8h7v-8h7v-8h7v33z" fill={tones.walls[1]} strokeWidth={2} />
      </Ink>
      <g fill="none" stroke={tones.cobble} strokeWidth={1.9} strokeLinecap="round">
        <path d="M134 127q20 5 36 0M116 138q36 8 72 0M90 154q62 13 122 0M54 176q100 19 192 0" strokeDasharray="6 5" />
        <path d="M125 132q28 6 54 0M104 145q50 10 98 0M74 164q82 15 156 0" strokeDasharray="3 8" />
      </g>
      <At x={48} y={176} s={0.95}>
        <Limb d="M0 0v-54" color={tones.beam} width={4} edge={2} />
        <Ink width={2.2}>
          <path d="M-22-54h30l7 6-7 6h-30z" fill={cream} />
          <path d="M20-39h-30l-7 6 7 6h30z" fill={cream} />
          <path d="M-15-45l16-6M-15-51l16 6" stroke="var(--flame)" strokeWidth={2.6} />
        </Ink>
      </At>
    </>
  );
}

/** A tree that's been here longer than the road has, and has mentioned it. */
const Tree = ({ x, y, s = 1, tones, eyes }: { x: number; y: number; s?: number; tones: Realm; eyes?: boolean }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.6}>
      <path d="M-11 0q6-14 3-46h16q-3 32 3 46l-7-4-4 5-4-5z" fill={tones.beam} />
    </Ink>
    <Puff width={2.6} fill={tones.tree[0]} dots={[[-24, -56, 18], [24, -58, 18], [-12, -80, 20], [14, -82, 19], [0, -60, 20]]} />
    <path d="M-28-66q6-10 16-10M-10-94q8-7 18-3" fill="none" stroke={tones.tree[1]} strokeWidth={5} strokeLinecap="round" />
    {eyes && (
      <Ink width={1.8}>
        <g className="blink">
          <circle cx={-6} cy={-58} r={5} fill="#FFF" />
          <circle cx={9} cy={-58} r={5} fill="#FFF" />
          <path d="M-5-57v0.100M10-57v0.100" strokeWidth={4} />
        </g>
      </Ink>
    )}
  </At>
);

/** Where the city stops, by agreement with the trees. */
function Forest({ light }: { light: Light }) {
  const tones = REALM[light];
  const [deep, bright] = tones.tree;
  return (
    <>
      <Air tones={tones} light={light} />
      <path d="M-40 112l12-34 12 26 14-42 14 40 12-30 12 32 14-46 14 48 12-34 12 34 14-28 12 24 12-20 12 20 14-32 12 30 14-44 14 44 12-30 14 32 14-48 14 46 14-32 14 34 14-42 14 44 14-26 14 30v30H-40z" fill={tones.far} />
      <Ink width={2.4}>
        <path d="M-20 122q90-20 190-9t220-7v140H-20z" fill={tones.grass} />
        <path d="M147 112h9q26 30 128 88v60H14v-60q108-54 133-88z" fill={tones.road} />
      </Ink>
      <g fill="none" stroke={tones.cobble} strokeWidth={3} strokeLinecap="round" strokeDasharray="1 8">
        <path d="M148 120q-22 34-92 72M156 120q24 34 88 72" />
      </g>
      <Tree x={112} y={126} s={0.42} tones={tones} />
      <Tree x={196} y={126} s={0.46} tones={tones} />
      <Tree x={66} y={140} s={0.8} tones={tones} />
      <Tree x={238} y={138} s={0.78} tones={tones} eyes />
      <Tree x={4} y={168} s={1.45} tones={tones} eyes />
      <Tree x={318} y={162} s={1.4} tones={tones} />
      <Puff width={2.2} fill={deep} dots={[[88, 146, 6], [98, 144, 7], [215, 142, 6], [207, 144, 5]]} />
      <Ink width={2}>
        <path d="M40 176v-9h7v9zM33 168c1-11 20-11 21 0z" fill="#FFF0CF" />
        <path d="M33 168c1-11 20-11 21 0z" fill="var(--flame)" />
        <path d="M54 180v-6h5v6zM50 175c1-8 13-8 14 0z" fill="var(--flame)" />
      </Ink>
      <path d="M20 190q3-8 6 0M274 176q3-8 6 0M288 186q3-9 7 0" fill="none" stroke={bright} strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

/** The quay, with the castle over the water. */
function Quay({ light }: { light: Light }) {
  const tones = REALM[light];
  const [cream, stone] = tones.walls;
  const [plum, burgundy, , orange] = tones.roofs;
  return (
    <>
      <Air tones={tones} light={light} />
      <Castle tones={tones} x={76} y={102} s={1.15} />
      <path d="M-20 102v-10h14v-9l7-7 7 7v9h160v-8l6-8 6 8v5h12v-12l7-9 7 9v13h22v-9h14v9h154v10z" fill={tones.far} />
      <rect x={-20} y={100} width={420} height={66} fill={tones.water} />
      <path d="M0 112h26M46 122h30M118 110h30M186 118h26M20 134h28M268 112h30M322 128h30M96 136h22" stroke="#FFF" strokeWidth={2} opacity={0.55} strokeLinecap="round" />
      <Ink width={2.4}>
        <path d="M226 118V60" strokeWidth={4} />
        <path d="M222 66q-32 10-34 40 20 6 34 4z" fill={cream} />
        <path d="M230 62q26 16 30 44l-30 6z" fill={cream} />
        <path d="M205 82q8-5 17-6M236 88q8 4 18 4" stroke={burgundy} strokeWidth={4} />
        <path d="M226 60V48l14 4-14 5" fill={orange} />
        <path d="M184 116h88q-6 18-18 20h-54q-12-4-16-20z" fill={tones.beam} />
        <path d="M186 124h82" strokeWidth={1.8} />
        <path d="M-20 150h420v90H-20z" fill={tones.kerb} />
        <path d="M-20 163h420v80H-20z" fill={tones.road} />
        <path d="M-4 150v-13q5-6 10 0v13M62 150v-13q5-6 10 0v13M208 150v-13q5-6 10 0v13M330 150v-13q5-6 10 0v13" fill={stone} />
        <path d="M290 158v-24q12-5 24 0v24q-12 5-24 0zM290 141q12 4 24 0M290 151q12 4 24 0" fill={plum} />
        <path d="M313 160v-20q10-4 20 0v20q-10 4-20 0zM313 147q10 3 20 0" fill={tones.beam} />
      </Ink>
      <g fill="none" stroke={tones.cobble} strokeWidth={2} strokeLinecap="round" strokeDasharray="8 6">
        <path d="M-10 172h400M-22 182h420M-10 193h400" />
      </g>
    </>
  );
}

/** The Great River Bridge. People live on it. They were only crossing. */
function Bridge({ light }: { light: Light }) {
  const tones = REALM[light];
  const [cream, stone, sand] = tones.walls;
  const [plum, burgundy, green, orange] = tones.roofs;
  return (
    <>
      <Air tones={tones} light={light} />
      <Castle tones={tones} x={210} y={103} s={0.8} />
      <path d="M-40 102h440v160H-40z" fill={tones.water} />
      <path d="M6 114h24M286 112h30M320 124h34M30 126h18" stroke="#FFF" strokeWidth={2} opacity={0.55} strokeLinecap="round" />
      <Ink width={2.4}>
        <path d="M143 106h15l196 94v60H-76v-60z" fill={tones.road} />
        {/* The gatehouse at the far end. */}
        <path d="M120 112V58h18v54zM162 112V58h18v54z" fill={stone} />
        <path d="M136 88V72h28v16q0-8-14-8t-14 8z" fill={sand} />
        <path d="M117 60l12-26 12 26zM159 60l12-26 12 26z" fill={plum} />
        <path d="M129 34v-8l9 3-9 3M171 34v-8l9 3-9 3" fill={orange} strokeWidth={1.8} />
        <path d="M126 72v7M174 72v7" strokeWidth={3} />
        {/* The walls, and whoever's moved in. */}
        <path d="M-76 192L122 108v-10L-76 172zM376 196L178 108v-10l198 78z" fill={stone} />
        <House x={60} w={36} base={130} high={78} lean={-4} wall={cream} roof={burgundy} tones={tones} peak={0.8} />
        <House x={-12} w={60} base={162} high={74} lean={5} wall={sand} roof={green} tones={tones} peak={0.75} />
        <House x={222} w={46} base={136} high={74} lean={5} wall={cream} roof={orange} tones={tones} peak={0.75} />
      </Ink>
      <g fill="none" stroke={tones.cobble} strokeWidth={1.9} strokeLinecap="round">
        <path d="M132 116q18 5 38 0M112 127q38 9 78 0M84 142q66 15 134 0M46 163q104 22 210 0" strokeDasharray="7 5" />
        <path d="M122 121q28 7 58 0M98 134q52 12 106 0M66 152q84 18 172 0" strokeDasharray="4 8" />
      </g>
    </>
  );
}

/** Underbridge. The doors are low, and the rents are lower, and so's the river, mostly. */
function Underbridge({ light }: { light: Light }) {
  const tones = REALM[light];
  const [dark, shade, darkest] = tones.dark;
  const [cyan, gold] = tones.magic;
  return (
    <>
      <rect x={-40} y={-40} width={440} height={300} fill={shade} />
      <path d="M96 128V74q0-30 54-30t54 30v54z" fill={tones.sky} />
      <path d="M96 128v-20h108v20z" fill={tones.water} />
      <path d="M112 96l7-13 7 13v12h-14zM172 100l6-12 6 12v8h-12z" fill={tones.far} />
      <Ink width={2.4}>
        <path d="M-40-40h440v300H-40zM90 132V74q0-36 60-36t60 36v58z" fill={shade} fillRule="evenodd" />
        <path d="M-40 260V188L104 128h92l204 74v58z" fill={tones.road} />
        <path d="M-40 204V60Q-6-10 90-6L104 44q-14 10-14 30v56zM400 214V64Q352-14 214-6l-16 50q12 10 12 30v56z" fill={dark} />
        <path d="M90 74q0-36 60-36t60 36" strokeWidth={9} />
        <path d="M90 74q0-36 60-36t60 36" stroke={tones.walls[1]} strokeWidth={5} />
        <path d="M94 57l9 4M107 45l7 7M126 38l4 9M150 36v9M174 38l-4 9M193 45l-7 7M206 57l-9 4" strokeWidth={1.8} />
        {/* Low doors. */}
        <path d="M18 180V124q12-16 26-4v52z" fill={darkest} />
        <path d="M22 178v-52q9-12 18-3v48z" fill={tones.roofs[2]} />
        <path d="M62 163v-36q8-10 16-3v33z" fill={tones.roofs[1]} />
        <path d="M250 162v-40q11-12 22 2v46z" fill={tones.roofs[3]} />
        <path d="M22 148v0.100M65 146v0.100M255 144v0.100" strokeWidth={5} />
        <path d="M-40 96l54-10M-40 130l50-10M50 78l34-4M52 100l34-3M214 92l40-4M286 96l80 6M280 130l90 8M320 60v38M0 60v30M66 56v20" strokeWidth={1.6} opacity={0.55} />
      </Ink>
      <Lantern x={52} y={96} s={0.95} color={gold} lit />
      <Lantern x={236} y={98} s={0.85} color={gold} lit />
      <g className="glow" stroke={INK} strokeWidth={1.6}>
        <path d="M84 158v-7h4v7zM80 152q6-9 12 0zM93 157v-5h3v5zM90 153q4.500-7 9 0zM222 154v-6h4v6zM218 149q6-9 12 0z" fill={cyan} />
      </g>
      <path d="M118 44v6M160 41v5M186 48v7" stroke={tones.water} strokeWidth={2.4} strokeLinecap="round" />
    </>
  );
}

/** Older than the city. Nobody knows what it was for, but you give way to the right. */
function Stones({ light }: { light: Light }) {
  const tones = REALM[light];
  const [, stone, sand] = tones.walls;
  const [plum, , green, orange] = tones.roofs;
  const slab = (x: number, y: number, w: number, h: number, lean = 0) => (
    <path key={x} d={`M${x} ${y}l${lean} ${-h}q${w * 0.5} ${-h * 0.09} ${w} 0L${x + w * 1.05} ${y}q${-w * 0.5} ${h * 0.05} ${-w * 1.05} 0z`} fill={stone} />
  );
  return (
    <>
      <Air tones={tones} light={light} />
      <Castle tones={tones} x={196} y={106} s={0.9} />
      <path d="M-40 112V84l10-12 10 12v6h14l9-22 9 22h12V76l8-14 8 14v14h20l8-14 8 14h34v22zM232 112V88h12l9-18 9 18h20V74l10-16 10 16v14h18l9-20 9 20h60v24z" fill={tones.far} />
      <rect x={-20} y={108} width={420} height={150} fill={tones.road} />
      <g fill="none" stroke={tones.cobble} strokeWidth={2} strokeLinecap="round" strokeDasharray="7 6">
        <path d="M-10 118h400M-20 186h420M-10 196h400M220 128q40 20 18 46" />
      </g>
      <Ink width={2.4}>
        <ellipse cx={108} cy={152} rx={112} ry={27} fill={tones.kerb} />
        <ellipse cx={108} cy={148} rx={104} ry={23} fill={tones.grass} />
        {/* The ones at the back, then the ones at the front. */}
        {slab(66, 138, 14, 42, 1)}
        {slab(98, 135, 14, 40)}
        {slab(134, 138, 14, 41, -1)}
        <path d="M62 97q28-6 54-2l1-9q-28-4-56 1z" fill={sand} />
        {slab(24, 154, 20, 62, 3)}
        {slab(168, 154, 20, 60, -3)}
        <path d="M22 94q28-8 60-6l2-11q-34-3-64 6z" fill={stone} />
      </Ink>
      <path d="M33 118q2-8 6-1t6-2M176 122q3-8 7-1" fill="none" stroke={tones.dark[1]} strokeWidth={2} strokeLinecap="round" />
      <At x={262} y={150} s={0.72}>
        <Limb d="M0 0v-46" color={tones.beam} width={4} edge={2} />
        <Ink width={2.6}>
          <path d="M-20-78h40L0-44z" fill="#FFF" />
          <path d="M-20-78h40L0-44z" stroke="var(--flame)" strokeWidth={5} />
        </Ink>
        <Words x={0} y={-67} size={7} lines={['GIVE', 'WAY']} />
      </At>
      <Ink width={2.4}>
        <House x={296} w={74} base={146} high={66} lean={-7} wall={tones.walls[0]} roof={light === 'day' ? green : plum} tones={tones} peak={0.7} />
        <path d="M-44 146V88h30v58z" fill={sand} />
        <path d="M-50 90q24-10 26-40 6 28 16 40z" fill={orange} />
      </Ink>
    </>
  );
}

export const FANTASY_BACKDROPS: Backdrops = {
  street: Street,
  old: Shuffle,
  field: Forest,
  harbour: Quay,
  bridge: Bridge,
  underpass: Underbridge,
  roundabout: Stones,
};
