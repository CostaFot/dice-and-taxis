import type { ReactNode } from 'react';
import { INK, Ink, Puff } from './kit.tsx';
import { Lamp } from './props.tsx';

/** What's outside the windscreen before anything happens. 360 wide, road level at about y = 180. */

export type Light = 'day' | 'dusk' | 'night';

export type BackdropId = 'street' | 'old' | 'field' | 'harbour' | 'bridge' | 'underpass' | 'roundabout';

/** One of each, for a city. */
export type Backdrops = Record<BackdropId, (props: { light: Light }) => ReactNode>;

export interface Tones {
  sky: string;
  far: string;
  walls: readonly [string, string, string];
  road: string;
  kerb: string;
  line: string;
  window: string;
  grass: string;
  water: string;
  sun: string;
}

export const TONES: Record<Light, Tones> = {
  day: {
    sky: '#35BDF5',
    far: '#7ADAFF',
    walls: ['#FFB21A', '#FF6B4A', '#FFE08A'],
    road: '#6E5A64',
    kerb: '#F3E3C8',
    line: '#FFD60A',
    window: '#FFF6DC',
    grass: '#4CC94A',
    water: '#1CA0F0',
    sun: '#FFE94A',
  },
  dusk: {
    sky: '#FF4F8B',
    far: '#C92D68',
    walls: ['#F7C98B', '#D94F3D', '#8C2F4A'],
    road: '#8A6A5C',
    kerb: '#E8CFA8',
    line: '#FFF1D6',
    window: '#FFE27A',
    grass: '#B98A3E',
    water: '#8E2A5E',
    sun: '#FFE3A8',
  },
  night: {
    sky: '#25081F',
    far: '#4A1238',
    walls: ['#6B1F4F', '#4A163C', '#7E2A4A'],
    road: '#2E1A2A',
    kerb: '#6B3F5C',
    line: '#FFD60A',
    window: '#FFD60A',
    grass: '#1F5A4A',
    water: '#2A2F7A',
    sun: '#FFF1D6',
  },
};

const VX = 150;
const VY = 100;

/** A row of windows on a wall running towards the vanishing point. */
function Wall({
  from,
  to,
  top,
  bottom,
  fill,
  window,
  cols,
  rows,
}: {
  from: number;
  to: number;
  top: number;
  bottom: number;
  fill: string;
  window: string;
  cols: number;
  rows: number;
}) {
  const high = (x: number) => VY - top * Math.abs(x - VX);
  const low = (x: number) => VY + bottom * Math.abs(x - VX);
  const at = (x: number, share: number) => `${x.toFixed(1)} ${(high(x) + (low(x) - high(x)) * share).toFixed(1)}`;
  const windows: ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    const x0 = from + ((to - from) * (c + 0.28)) / cols;
    const x1 = from + ((to - from) * (c + 0.72)) / cols;
    for (let r = 0; r < rows; r++) {
      const y0 = 0.08 + (0.72 * (r + 0.15)) / rows;
      const y1 = 0.08 + (0.72 * (r + 0.72)) / rows;
      windows.push(<path key={`${c}-${r}`} d={`M${at(x0, y0)}L${at(x1, y0)}L${at(x1, y1)}L${at(x0, y1)}z`} />);
    }
  }
  return (
    <>
      <path d={`M${at(from, 0)}L${at(to, 0)}L${at(to, 1)}L${at(from, 1)}z`} fill={fill} />
      <g fill={window} strokeWidth={1.6}>
        {windows}
      </g>
    </>
  );
}

const Sky = ({ tones, light, low }: { tones: Tones; light: Light; low?: boolean }) => (
  <>
    <rect x={-40} y={-40} width={440} height={300} fill={tones.sky} />
    <circle cx={light === 'dusk' ? 128 : 96} cy={light === 'dusk' ? 86 : 38} r={light === 'dusk' ? 20 : 13} fill={tones.sun} />
    {light === 'night' && (
      <g fill="#fff">
        {[[40, 24], [66, 52], [128, 20], [150, 48], [22, 60], [330, 30], [205, 26]].map(([x, y]) => (
          <circle key={`${x}`} cx={x} cy={y} r={1.2} />
        ))}
      </g>
    )}
    {light !== 'night' && !low && (
      <g fill="#fff" opacity={light === 'day' ? 0.95 : 0.5}>
        <path d="M30 40c0-9 13-11 17-4 9-3 14 9 5 12H34c-7 0-9-6-4-8zM168 26c0-7 10-9 14-3 7-2 11 7 4 10h-15c-6 0-8-5-3-7z" />
      </g>
    )}
  </>
);

const Road = ({ tones }: { tones: Tones }) => (
  <>
    <path d="M150 100L400 190v70H-40v-68z" fill={tones.kerb} />
    <Ink width={2.4}>
      <path d="M146 100h8l190 100v60H-60v-60z" fill={tones.road} />
    </Ink>
    <path d="M149 108h2l1 9h-4zM147.5 124h5l2 15h-9zM144 148h12l4 26h-20z" fill={tones.line} />
  </>
);

function Street({ light }: { light: Light }) {
  const tones = TONES[light];
  const [a, b, c] = tones.walls;
  return (
    <>
      <Sky tones={tones} light={light} />
      <path d="M96 104V84h8V72h10v12h7V62h9v18h9V70h12v12h9V58h11v20h8V68h12v36z" fill={tones.far} />
      <Road tones={tones} />
      <Ink width={2.4}>
        <Wall from={118} to={96} top={0.75} bottom={0.49} fill={c} window={tones.window} cols={1} rows={3} />
        <Wall from={96} to={54} top={0.5} bottom={0.49} fill={b} window={tones.window} cols={2} rows={3} />
        <Wall from={54} to={-20} top={0.82} bottom={0.49} fill={a} window={tones.window} cols={3} rows={4} />
        <Wall from={180} to={206} top={0.55} bottom={0.36} fill={a} window={tones.window} cols={1} rows={2} />
        <Wall from={206} to={262} top={0.8} bottom={0.36} fill={c} window={tones.window} cols={2} rows={4} />
        <Wall from={262} to={380} top={0.56} bottom={0.36} fill={b} window={tones.window} cols={3} rows={3} />
      </Ink>
      <Lamp x={196} y={128} s={0.55} lit={light !== 'day'} />
    </>
  );
}

function OldTown({ light }: { light: Light }) {
  const tones = TONES[light];
  const plaster = light === 'day' ? ['#FFF3D9', '#FFDC96', '#FFE9CC'] : light === 'dusk' ? ['#FFC3A8', '#F58FA0', '#FFAF9C'] : ['#6B2A55', '#571F48', '#63264F'];
  const beam = light === 'night' ? '#2A0A1E' : light === 'dusk' ? '#7A1230' : '#8A3B1E';
  const roof = light === 'night' ? '#2A0A1E' : light === 'dusk' ? '#A31A3C' : 'var(--flame)';
  const house = (x: number, w: number, base: number, high: number, fill: string) => (
    <g key={x}>
      <path d={`M${x} ${base}V${high}l${w / 2} ${-w * 0.55}L${x + w} ${high}V${base}z`} fill={fill} />
      <path d={`M${x} ${high}h${w}M${x} ${(base + high) / 2}h${w}M${x + w / 2} ${high}v${(base - high) / 2}M${x} ${(base + high) / 2}l${w / 2} ${(high - base) / 2}l${w / 2} ${(base - high) / 2}`} stroke={beam} strokeWidth={3.5} />
      <rect x={x + w * 0.2} y={(base + high) / 2 + 7} width={w * 0.22} height={13} fill={tones.window} strokeWidth={2} />
      <rect x={x + w * 0.58} y={(base + high) / 2 + 7} width={w * 0.22} height={13} fill={tones.window} strokeWidth={2} />
      <path d={`M${x - 5} ${high + 3}l${w / 2 + 5} ${-w * 0.55 - 5}l${w / 2 + 5} ${w * 0.55 + 5}`} stroke={roof} strokeWidth={6} />
    </g>
  );
  return (
    <>
      <Sky tones={tones} light={light} />
      <path d="M150 100L400 178v80H-40v-68z" fill={tones.kerb} />
      <Ink width={2.4}>
        {house(108, 34, 122, 82, plaster[2] as string)}
        {house(62, 50, 134, 70, plaster[1] as string)}
        {house(-14, 78, 152, 58, plaster[0] as string)}
        {house(172, 36, 124, 80, plaster[0] as string)}
        {house(212, 60, 134, 66, plaster[2] as string)}
        {house(278, 90, 150, 60, plaster[1] as string)}
        <path d="M142 118h20l130 80v60H-20v-60z" fill={tones.road} />
      </Ink>
      <g fill="none" stroke={tones.kerb} strokeWidth={1.8} opacity={0.6}>
        <path d="M128 130q22 6 46 0M104 146q46 9 92 0M76 164q74 12 148 0M50 182q100 14 202 0" />
        <path d="M146 120l-22 76M158 120l24 76M152 119v80" />
      </g>
    </>
  );
}

function Field({ light }: { light: Light }) {
  const tones = TONES[light];
  return (
    <>
      <Sky tones={tones} light={light} />
      <path d="M-20 116q70-46 150-16t130-12 130 14v120H-20z" fill={tones.grass} opacity={0.75} />
      <Ink width={2.4}>
        <path d="M-20 128q90-22 190-10t220-8v130H-20z" fill={tones.grass} />
      </Ink>
      <Puff width={2.4} fill={light === 'night' ? '#173F35' : light === 'dusk' ? '#8A6A2E' : '#2FA84A'} dots={[[196, 114, 9], [210, 110, 11], [226, 112, 10], [242, 110, 11], [258, 112, 10], [276, 110, 12], [296, 111, 11], [316, 109, 12], [336, 110, 12]]} />
      <g fill="none" stroke={INK} opacity={0.35} strokeWidth={5} strokeLinecap="round" strokeDasharray="1 9">
        <path d="M150 126q-14 26-58 66M168 126q18 30 66 64" />
      </g>
    </>
  );
}

function Harbour({ light }: { light: Light }) {
  const tones = TONES[light];
  return (
    <>
      <Sky tones={tones} light={light} low />
      <rect x={-20} y={98} width={400} height={70} fill={tones.water} />
      <path d="M0 110h26M50 118h34M120 108h30M196 114h30M262 108h38M20 130h28M318 122h30" stroke="#fff" strokeWidth={2} opacity={0.6} strokeLinecap="round" />
      <Ink width={2.4}>
        <path d="M268 98V52l44-16v10l-34 12v40zM300 98V50" fill="var(--flame)" />
        <path d="M312 46v18" strokeWidth={1.8} />
        <path d="M-20 148h400v90H-20z" fill={tones.kerb} />
        <path d="M-20 160h400v80H-20z" fill={tones.road} />
        <path d="M-10 148v-14h10v14M58 148v-14h10v14M208 148v-14h10v14M330 148v-14h10v14" fill="var(--tarmac)" />
        <path d="M-5 136q36 14 68 0M63 136q80 16 150 0M213 136q60 14 122 0" stroke="var(--steel)" strokeWidth={2.6} />
      </Ink>
      <path d="M20 184h40M100 184h40M180 184h40M260 184h40" stroke={tones.line} strokeWidth={4} />
    </>
  );
}

function Bridge({ light }: { light: Light }) {
  const tones = TONES[light];
  return (
    <>
      <Sky tones={tones} light={light} />
      <path d="M-20 100h400v70H-20z" fill={tones.water} />
      <path d="M20 112h24M250 110h30M306 122h34M60 126h18" stroke="#fff" strokeWidth={2} opacity={0.6} strokeLinecap="round" />
      <path d="M60 100V80h14V70h12v14h10V60h10v40zM196 100V76h12V64h14v16h12V70h10v30z" fill={tones.far} />
      <Ink width={2.4}>
        <path d="M144 100h12l200 100v60H-70v-60z" fill={tones.road} />
        <path d="M150 34v66M40 34v112M262 34v106" stroke="var(--flame)" strokeWidth={7} />
        <path d="M-30 80q80 40 180-44 60 80 230 30" strokeWidth={3} />
        <path d="M-20 158L146 98M360 178L154 98" stroke="var(--flame)" strokeWidth={5} />
      </Ink>
      <path d="M149 108h2l1 9h-4zM147.5 124h5l2 15h-9zM144 148h12l4 26h-20z" fill={tones.line} />
    </>
  );
}

function Underpass({ light }: { light: Light }) {
  const tones = TONES[light];
  return (
    <>
      <rect x={-40} y={-40} width={440} height={300} fill={tones.kerb} />
      <Ink width={2.4}>
        <path d="M-40 28h440v-60H-40z" fill={tones.walls[1]} />
        <path d="M-40 28h440v14H-40z" fill={tones.road} />
        <path d="M22 200V96c0-30 20-38 60-38h110c40 0 60 8 60 38v104z" fill="#331425" />
        <path d="M60 200v-86c0-16 12-22 34-22h84c22 0 34 6 34 22v86z" fill="#5C3A50" />
        <path d="M100 132c0-10 6-14 16-14h40c10 0 16 4 16 14v30h-72z" fill={tones.sky} />
        <path d="M-40 60h62M-40 100h58M-40 140h58M252 60h130M256 100h130M256 140h130M300 42v18M330 60v40M290 100v40M-10 60v40" strokeWidth={1.6} opacity={0.5} />
      </Ink>
    </>
  );
}

function Roundabout({ light }: { light: Light }) {
  const tones = TONES[light];
  return (
    <>
      <Sky tones={tones} light={light} />
      <path d="M-20 106V88h30V74h26v18h22V80h28v14h40V82h34v12h30V76h26v16h40V80h30v12h40v-8h40v40H-20z" fill={tones.far} />
      <rect x={-20} y={104} width={400} height={150} fill={tones.road} />
      <Ink width={2.4}>
        <ellipse cx={108} cy={150} rx={112} ry={27} fill={tones.kerb} />
        <ellipse cx={108} cy={146} rx={104} ry={23} fill={tones.grass} />
      </Ink>
      <path d="M236 128q30 14 16 36M10 184q100 24 200 0" fill="none" stroke={tones.line} strokeWidth={3} strokeDasharray="12 9" />
    </>
  );
}

/** Normal City's. The others have their own of each, and `views.ts` knows which is whose. */
export const BACKDROPS: Backdrops = {
  street: Street,
  old: OldTown,
  field: Field,
  harbour: Harbour,
  bridge: Bridge,
  underpass: Underpass,
  roundabout: Roundabout,
};
