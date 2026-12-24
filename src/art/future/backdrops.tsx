import type { Backdrops, Light } from '../backdrops.tsx';
import { INK, Ink } from '../kit.tsx';
import { At, Limb, Words } from '../props.tsx';

/**
 * Future City through the windscreen: blocks as big as towns, a road over your head, and somebody
 * else's neon. The same seven views as Normal City has, so anything that can happen there can happen here.
 */

export interface Metro {
  sky: string;
  haze: string;
  sun: string;
  far: string;
  walls: readonly [string, string, string];
  slit: string;
  road: string;
  kerb: string;
  line: string;
  /** The roads in the air. */
  deck: string;
  edge: string;
  sand: readonly [string, string, string];
  water: string;
  /** Whatever's underground, or in the shade of something that is. */
  dark: readonly [string, string, string];
  neon: readonly [cyan: string, pink: string, lime: string];
}

export const METRO: Record<Light, Metro> = {
  day: {
    sky: '#9CD0DA',
    haze: '#D3E3E2',
    sun: '#FFF0B4',
    far: '#A9BCC6',
    walls: ['#D6D3C7', '#93A2AD', '#B9C3C8'],
    slit: '#46535F',
    road: '#566270',
    kerb: '#A3ADB2',
    line: '#FFB31A',
    deck: '#5C6875',
    edge: '#FF8A1F',
    sand: ['#F0CB8E', '#E3AF69', '#F9DFB0'],
    water: '#12959A',
    dark: ['#3B4551', '#59646F', '#2A323C'],
    neon: ['#00C9DD', '#FF2F92', '#A5DE00'],
  },
  dusk: {
    sky: '#F0706B',
    haze: '#FFB58C',
    sun: '#FFE9B0',
    far: '#C95B78',
    walls: ['#F0A78F', '#8A5078', '#B96C8B'],
    slit: '#FFE27A',
    road: '#5E3553',
    kerb: '#A8677F',
    line: '#FFC233',
    deck: '#512C4D',
    edge: '#FF9A3D',
    sand: ['#E88E6A', '#C96A5C', '#FFB98A'],
    water: '#3B4A97',
    dark: ['#3F1F40', '#64365C', '#2C132D'],
    neon: ['#35E6FF', '#FF2F92', '#D4FF3D'],
  },
  night: {
    sky: '#0F172B',
    haze: '#1F2D4B',
    sun: '#DDF6FF',
    far: '#24314F',
    walls: ['#33415F', '#26314A', '#41507A'],
    slit: '#7FE9FF',
    road: '#1E273C',
    kerb: '#3B4A70',
    line: '#FFA31A',
    deck: '#1A2338',
    edge: '#00D5EA',
    sand: ['#4C4660', '#3A364F', '#5E5673'],
    water: '#0C6B84',
    dark: ['#141B2C', '#232E47', '#0C111D'],
    neon: ['#00F0FF', '#FF3DA4', '#CAFF2E'],
  },
};

const VX = 150;
const VY = 100;

/** A point on a wall that runs towards the vanishing point: how far along, and how far down it. */
const on = (top: number, bottom: number) => (x: number, share: number) => {
  const out = Math.abs(x - VX);
  return `${x.toFixed(1)} ${(VY - top * out + (top + bottom) * out * share).toFixed(1)}`;
};

/** Concrete, with slits in it. Somebody lives behind every one. */
function Slab({ from, to, top, bottom, fill, slit, rows, cols = 1 }: { from: number; to: number; top: number; bottom: number; fill: string; slit: string; rows: number; cols?: number }) {
  const at = on(top, bottom);
  return (
    <>
      <path d={`M${at(from, 0)}L${at(to, 0)}L${at(to, 1)}L${at(from, 1)}z`} fill={fill} />
      <g fill={slit} strokeWidth={1.3}>
        {Array.from({ length: rows * cols }, (_, i) => {
          const [c, r] = [i % cols, Math.floor(i / cols)];
          const [x0, x1] = [from + ((to - from) * (c + 0.14)) / cols, from + ((to - from) * (c + 0.86)) / cols];
          const [y0, y1] = [0.06 + (0.76 * r) / rows, 0.06 + (0.76 * (r + 0.5)) / rows];
          return <path key={i} d={`M${at(x0, y0)}L${at(x1, y0)}L${at(x1, y1)}L${at(x0, y1)}z`} />;
        })}
      </g>
    </>
  );
}

/** Something for sale. Nobody's sure what. */
function Neon({ x, y, w = 13, h = 40, color, marks }: { x: number; y: number; w?: number; h?: number; color: string; marks: 'bars' | 'eye' | 'arrow' | 'noodle' }) {
  return (
    <At x={x} y={y}>
      <Ink width={2.4}>
        <rect x={-w / 2} y={0} width={w} height={h} rx={2.5} fill={INK} />
        <g className="glow" stroke={color} strokeWidth={2.6}>
          {marks === 'bars' && <path d={`M${-w * 0.22} 7h${w * 0.44}M${-w * 0.22} 14h${w * 0.44}M0 14v${h * 0.3}M${-w * 0.22} ${h - 8}h${w * 0.44}`} />}
          {marks === 'eye' && <path d={`M${-w * 0.28} ${h / 2}q${w * 0.28} -8 ${w * 0.56} 0-${w * 0.28} 8-${w * 0.56} 0zM0 ${h / 2 - 0.5}v1`} />}
          {marks === 'arrow' && <path d={`M0 7v${h - 15}M${-w * 0.24} ${h - 14}l${w * 0.24} 6 ${w * 0.24}-6`} />}
          {marks === 'noodle' && <path d={`M${-w * 0.26} ${h * 0.55}h${w * 0.52}q0 8-${w * 0.26} 8t-${w * 0.26}-8zM${-w * 0.12} ${h * 0.42}q3-4 0-8M${w * 0.14} ${h * 0.42}q3-4 0-8`} />}
        </g>
      </Ink>
    </At>
  );
}

const Air = ({ tones, light }: { tones: Metro; light: Light }) => (
  <>
    <rect x={-40} y={-40} width={440} height={300} fill={tones.sky} />
    <circle cx={light === 'dusk' ? 132 : 104} cy={light === 'dusk' ? 82 : 34} r={light === 'dusk' ? 24 : 12} fill={tones.sun} />
    <path d="M-40 74q60-12 130-4t130-6 180 4v60H-40z" fill={tones.haze} opacity={light === 'night' ? 0.7 : 0.8} />
  </>
);

const Skyline = ({ fill }: { fill: string }) => (
  <path d="M86 106V70h9V46h15v14h7V34h5V18h4v16h5v30h8V52h13v22h7V40h12v18h6V30h14v34h9v42z" fill={fill} />
);

/** Slate, and amber down the middle. */
const Road = ({ tones }: { tones: Metro }) => (
  <>
    <path d="M150 100L400 190v70H-40v-68z" fill={tones.kerb} />
    <Ink width={2.4}>
      <path d="M146 100h8l190 100v60H-60v-60z" fill={tones.road} />
    </Ink>
    <path d="M149 108h2l1 9h-4zM147.5 124h5l2 15h-9zM144 148h12l4 26h-20z" fill={tones.line} />
    <path d="M143 106L-34 196M157 106l172 90" fill="none" stroke={tones.line} strokeWidth={1.8} opacity={0.7} />
  </>
);

/** One of the Skyways, going over. There's always somebody on it doing better than you. */
const Overhead = ({ tones, y = 52 }: { tones: Metro; y?: number }) => (
  <g transform={`translate(0 ${y})`}>
    <Ink width={2.4}>
      <path d="M107 8h8v66h-8zM189 10h8v60h-8z" fill={tones.deck} />
      <path d="M-40-4Q160 0 400 12v13Q160 13-40 10z" fill={tones.deck} />
    </Ink>
    <path d="M-40 1Q160 5 400 17" fill="none" stroke={tones.edge} strokeWidth={2.6} />
    <Ink width={1.7}>
      <path d="M116-1v-4l9-6h8l3 5v5z" fill={tones.neon[1]} />
      <path d="M150 0v-6h15l5 3v4z" fill={tones.walls[0]} />
      <path d="M121-5h6M152-3h3" strokeWidth={1.2} />
    </Ink>
  </g>
);

function Street({ light }: { light: Light }) {
  const tones = METRO[light];
  const [a, b, c] = tones.walls;
  return (
    <>
      <Air tones={tones} light={light} />
      <Skyline fill={tones.far} />
      <Road tones={tones} />
      <Ink width={2.4}>
        <Slab from={122} to={98} top={1.3} bottom={0.49} fill={c} slit={tones.slit} rows={6} />
        <Slab from={180} to={210} top={1.1} bottom={0.36} fill={b} slit={tones.slit} rows={6} />
      </Ink>
      <Overhead tones={tones} />
      <Ink width={2.4}>
        <Slab from={98} to={50} top={0.62} bottom={0.49} fill={b} slit={tones.slit} rows={4} cols={2} />
        <Slab from={50} to={-24} top={1.25} bottom={0.49} fill={a} slit={tones.slit} rows={9} cols={2} />
        <Slab from={210} to={266} top={0.7} bottom={0.36} fill={a} slit={tones.slit} rows={5} cols={2} />
        <Slab from={266} to={390} top={0.95} bottom={0.36} fill={c} slit={tones.slit} rows={8} cols={3} />
      </Ink>
      <Neon x={57} y={64} color={tones.neon[0]} marks="bars" h={44} />
      <Neon x={106} y={78} color={tones.neon[1]} marks="arrow" w={10} h={26} />
      <Neon x={204} y={84} color={tones.neon[2]} marks="noodle" w={13} h={28} />
    </>
  );
}

/** Down where the shops are, with somebody else's road for a roof. */
function Lane({ light }: { light: Light }) {
  const tones = METRO[light];
  const [dark, shade, darkest] = tones.dark;
  const front = (from: number, to: number, bottom: number, fill: string, awning: string, i: number) => {
    const at = on(0.36, bottom);
    const [near, far] = Math.abs(to - VX) > Math.abs(from - VX) ? [to, from] : [from, to];
    return (
      <g key={i}>
        <path d={`M${at(from, 0)}L${at(to, 0)}L${at(to, 1)}L${at(from, 1)}z`} fill={fill} />
        <path d={`M${at(from + (to - from) * 0.12, 0.42)}L${at(from + (to - from) * 0.88, 0.42)}L${at(from + (to - from) * 0.88, 0.94)}L${at(from + (to - from) * 0.12, 0.94)}z`} fill={light === 'day' ? '#FFE9B0' : tones.slit} />
        <path d={`M${at(from, 0.24)}L${at(to, 0.24)}L${at(near + (near < VX ? 9 : -9), 0.46)}L${at(far + (near < VX ? 5 : -5), 0.46)}z`} fill={awning} />
      </g>
    );
  };
  return (
    <>
      <rect x={-40} y={-40} width={440} height={300} fill={shade} />
      <rect x={112} y={52} width={78} height={60} fill={tones.haze} />
      <path d="M122 104V72h10V60h9v18h9V66h12v14h8V70h10v34z" fill={tones.far} />
      <path d="M150 100L400 190v70H-40v-68z" fill={tones.kerb} />
      <Ink width={2.4}>
        <path d="M146 100h8l150 100v60H-20v-60z" fill={tones.road} />
        {front(116, 92, 0.52, shade, tones.neon[2], 0)}
        {front(92, 44, 0.52, dark, tones.neon[1], 1)}
        {front(44, -40, 0.52, shade, tones.edge, 2)}
        {front(184, 214, 0.4, dark, tones.neon[0], 3)}
        {front(214, 276, 0.4, shade, tones.neon[1], 4)}
        {front(276, 400, 0.4, dark, tones.line, 5)}
        {/* The underneath of the road over your head. */}
        <path d="M-40-40h440v60L190 76h-78L-40 22z" fill={darkest} />
        <path d="M-40 22L112 76h78L400 20M30-40l100 116M210-40L168 76M340-40L186 76M-40-6L118 72" strokeWidth={2} opacity={0.7} />
      </Ink>
      <Limb d="M-20 40L104 84" color={tones.edge} width={4} edge={1.8} />
      <Limb d="M-20 54L104 88" color={tones.walls[1]} width={3} edge={1.6} />
      <path d="M150 112l2 10h-5zM146 130h8l2 18h-12z" fill={tones.line} opacity={0.75} />
      <Neon x={80} y={56} color={tones.neon[0]} marks="noodle" w={17} h={34} />
      <Neon x={22} y={26} color={tones.neon[1]} marks="bars" w={18} h={52} />
      <Neon x={206} y={70} color={tones.neon[2]} marks="eye" w={16} h={22} />
      <g fill={light === 'day' ? '#FFF0B4' : tones.neon[0]} className="glow">
        {[[52, 50], [92, 66], [128, 78], [170, 80]].map(([x = 0, y = 0]) => (
          <circle key={x} cx={x} cy={y} r={2.6} stroke={INK} strokeWidth={1.4} />
        ))}
      </g>
    </>
  );
}

/** Past the last of the planning permission. */
function Desert({ light }: { light: Light }) {
  const tones = METRO[light];
  const [sand, shade, bright] = tones.sand;
  return (
    <>
      <Air tones={tones} light={light} />
      {/* The wall. It's to keep the desert in. */}
      <path d="M-40 98V78h70v-8h18v8h84v-8h18v8h92v-8h18v8h140v24z" fill={tones.far} />
      <path d="M-20 112q70-28 150-8t130-10 140 8v120H-20z" fill={bright} />
      <Ink width={2.4}>
        {/* It was going to be offices. */}
        <g transform="rotate(-13 40 120)">
          <path d="M44 66V44M52 66v-13" />
          <path d="M20 132V66h44v66z" fill={tones.walls[0]} />
          <path d="M56 132V66h12v66z" fill={tones.walls[1]} />
          <path d="M25 74h25v6H25zM25 86h25v6H25zM25 98h12v6H25zM42 98h8v6h-8zM25 110h25v6H25z" fill={tones.slit} strokeWidth={1.4} />
        </g>
        <path d="M-20 124q60-20 130-8t140-6 150 6v130H-20z" fill={sand} />
        <path d="M148 113h10l128 90v60H16v-60z" fill={tones.road} />
      </Ink>
      <path d="M152 118h3l2 9h-6zM149 134h8l3 16h-12zM145 158h15l5 24h-24z" fill={tones.line} />
      <Ink width={2.4}>
        <path d="M92 156q26-8 44 2 22 10 52 4-24 16-62 14t-50-6z" fill={shade} stroke="none" opacity={0.9} />
        <path d="M-20 160q50-14 82 4-20 14-46 40h-60zM400 158q-70-14-116 8 14 14 40 40h90z" fill={shade} />
      </Ink>
      <path d="M-6 142q22-7 40 0M250 134q26-8 48 0M306 148q18-5 34 0" fill="none" stroke={shade} strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

/** The dam, and what's left behind it. The marks say how full it used to be. */
function Reservoir({ light }: { light: Light }) {
  const tones = METRO[light];
  const [a, b] = tones.walls;
  return (
    <>
      <Air tones={tones} light={light} />
      <path d="M-40 98l40-26 34 14 40-24 46 30 50-18 40 22v60H-40z" fill={tones.far} />
      <rect x={-20} y={126} width={400} height={50} fill={tones.water} />
      <path d="M4 136h30M70 132h22M118 142h34M44 146h22" stroke="#FFF" strokeWidth={2} opacity={0.6} strokeLinecap="round" />
      <Ink width={2.4}>
        <path d="M-20 98h196v28H-20z" fill={tones.sand[1]} />
        <path d="M400 30L206 66q-34 20-34 80v20h230z" fill={a} />
        <path d="M400 46L212 78q-26 16-28 68" strokeWidth={2} />
        <path d="M226 100v46h22V94zM282 88v58h26V82zM344 74v72h30V68z" fill={b} />
      </Ink>
      <path d="M-20 104h196M-20 111h196M-20 119h196" stroke={tones.sand[0]} strokeWidth={2.4} opacity={0.8} />
      <Ink width={2}>
        <path d="M92 128V92h16v36z" fill="#FFF" />
        <path d="M100 98h8M103 104h5M100 110h8M103 116h5M100 122h8" strokeWidth={1.6} />
        <rect x={82} y={78} width={36} height={14} rx={2} fill={tones.line} />
      </Ink>
      <Words x={100} y={85} size={12} lines={['FULL']} />
      <Ink width={2.4}>
        <path d="M-20 154h400v90H-20z" fill={tones.kerb} />
        <path d="M-20 164h400v80H-20z" fill={tones.road} />
        <path d="M-14 154v-16h9v16M56 154v-16h9v16M130 154v-16h9v16M204 154v-16h9v16M330 154v-16h9v16" fill={tones.deck} />
        <path d="M-20 143h400" stroke={tones.edge} strokeWidth={4} />
      </Ink>
      <path d="M20 188h40M100 188h40M180 188h40M260 188h40" stroke={tones.line} strokeWidth={4} />
    </>
  );
}

/** Up on Skyway 4, where it says so. */
function Skyway({ light }: { light: Light }) {
  const tones = METRO[light];
  const [a, b, c] = tones.walls;
  return (
    <>
      <Air tones={tones} light={light} />
      <Skyline fill={tones.far} />
      <Ink width={2.4}>
        <path d="M-40 210V36h44v-22h30v196z" fill={b} />
        <path d="M46 190V62h14V48h22v142z" fill={c} />
        <path d="M230 190V46h34v-16h26v160z" fill={b} />
        <path d="M304 210V20h100v190z" fill={a} />
      </Ink>
      <g fill={tones.slit}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M-30 ${46 + i * 18}h58v7h-58zM52 ${68 + i * 14}h24v5H52zM236 ${54 + i * 16}h48v6h-48zM312 ${32 + i * 20}h80v8h-80z`} />
        ))}
      </g>
      <path d="M-40 150q100-20 190-14t250 6v60H-40z" fill={tones.haze} opacity={0.85} />
      <Ink width={2.4}>
        <path d="M143 100h14l196 100v60H-66v-60z" fill={tones.road} />
        <path d="M-66 200L143 100v-7L-66 186zM353 200L157 100v-7l196 93z" fill={tones.deck} />
      </Ink>
      <path d="M-66 189L143 94M353 189L157 94" fill="none" stroke={tones.edge} strokeWidth={3.4} />
      <path d="M149 108h2l1 9h-4zM147.5 124h5l2 15h-9zM144 148h12l4 26h-20z" fill={tones.line} />
      <Limb d="M44 156V38M252 148V38" color={tones.deck} width={5} edge={2.2} />
      <Ink width={2.6}>
        <path d="M40 34h216v10H40z" fill={tones.deck} />
        <rect x={58} y={24} width={96} height={30} rx={3} fill={tones.neon[0]} />
      </Ink>
      <Words x={106} y={39} size={20} lines={['SKYWAY 4']} />
    </>
  );
}

/** Service Level B. There's a perfectly good reason why it isn't on the leaflet. */
function Tunnel({ light }: { light: Light }) {
  const tones = METRO[light];
  const [dark, shade, darkest] = tones.dark;
  return (
    <>
      <rect x={-40} y={-40} width={440} height={300} fill={shade} />
      <Ink width={2.4}>
        <path d="M-40-40h440V24L186 78h-70L-40 14z" fill={dark} />
        <path d="M-40 212L112 120h76l212 90v60H-40z" fill={tones.road} />
        <path d="M112 78h76v42h-76z" fill={darkest} />
        <path d="M128 90h44v30h-44z" fill={tones.neon[0]} opacity={0.5} stroke="none" />
        <path d="M-40 14L112 78M400 24L188 78M-40 212l152-92M400 210l-212-90" />
        <path d="M22 40v136M72 61v83M232 67v72M298 50v118" strokeWidth={6} />
        <path d="M22 40v136M72 61v83M232 67v72M298 50v118" stroke={dark} strokeWidth={3} />
        <path d="M22 40L72-40M72 61l34-101M232 67l-30-107M298 50l-46-90" strokeWidth={2} opacity={0.6} />
      </Ink>
      <Limb d="M-40 60L112 92" color={tones.edge} width={6} edge={2} />
      <Limb d="M-40 80L112 97" color={tones.walls[0]} width={4} edge={1.8} />
      <Limb d="M-40 98L112 101" color={tones.neon[2]} width={3} edge={1.6} />
      <Limb d="M400 92L188 96" color={tones.edge} width={5} edge={2} />
      <g className="glow" stroke={tones.neon[0]} strokeLinecap="round">
        <path d="M150 71h4" strokeWidth={3} />
        <path d="M148 56h10" strokeWidth={5} />
        <path d="M145 30h18" strokeWidth={8} />
      </g>
      <path d="M149 124h4l2 9h-8zM146 142h10l4 20h-18z" fill={tones.line} />
      <Words x={48} y={122} size={34} fill={tones.line} lines={['B']} />
    </>
  );
}

/** Where they all go up, and round, and mostly come down again. */
function Spindle({ light }: { light: Light }) {
  const tones = METRO[light];
  const rings = [[30, 78], [62, 90], [94, 102]] as const;
  /** Half of one: round the back of the column, or round the front. */
  const ring = (y: number, r: number, side: 1 | -1) => (
    <g key={y} fill="none" strokeLinecap="round">
      <path d={`M${108 - r} ${y}c0 ${side * 20} ${r * 2} ${side * 20} ${r * 2} 0`} stroke={INK} strokeWidth={16} />
      <path d={`M${108 - r} ${y}c0 ${side * 20} ${r * 2} ${side * 20} ${r * 2} 0`} stroke={tones.deck} strokeWidth={11} />
      <path d={`M${108 - r} ${y - 1}c0 ${side * 20} ${r * 2} ${side * 20} ${r * 2} 0`} stroke={tones.edge} strokeWidth={2.4} />
    </g>
  );
  return (
    <>
      <Air tones={tones} light={light} />
      <Skyline fill={tones.far} />
      <Ink width={2.4}>
        <path d="M-40 130V52h34V36h30v94zM236 130V44h40V26h34v104zM322 130V58h80v72z" fill={tones.walls[1]} />
      </Ink>
      <rect x={-20} y={112} width={400} height={150} fill={tones.road} />
      {rings.map(([y, r]) => ring(y, r, -1))}
      <Ink width={2.4}>
        <path d="M96 160V8h24v152z" fill={tones.walls[0]} />
      </Ink>
      {rings.map(([y, r]) => ring(y, r, 1))}
      <Ink width={2.4}>
        <ellipse cx={108} cy={156} rx={104} ry={22} fill={tones.kerb} />
        <ellipse cx={108} cy={152} rx={96} ry={18} fill={tones.walls[2]} />
      </Ink>
      <path d="M232 134q32 14 16 36M10 188q100 22 200 0" fill="none" stroke={tones.line} strokeWidth={3} strokeDasharray="12 9" />
    </>
  );
}

export const FUTURE_BACKDROPS: Backdrops = {
  street: Street,
  old: Lane,
  field: Desert,
  harbour: Reservoir,
  bridge: Skyway,
  underpass: Tunnel,
  roundabout: Spindle,
};

