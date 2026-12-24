import type { ReactNode } from 'react';
import type { LandmarkId } from '../game/types.ts';
import { INK, Ink } from './kit.tsx';

/**
 * The places people give directions by. Each stands on 0,0 and goes up from there, about eighty
 * across and eighty tall. Walls and roofs take the city's own colours, so they get dark when it does.
 */

/** A bit brighter than what's round them, once it's dark. */
const WALL = 'var(--sight-wall, var(--pot-wall))';
const STONE = 'var(--sight-stone, var(--pot-wall2))';
const PANE = 'var(--pot-glass)';
const R1 = 'var(--pot-roof1)';
const R2 = 'var(--pot-roof2)';
const R3 = 'var(--pot-roof3)';
const R4 = 'var(--pot-roof4)';
const R5 = 'var(--pot-roof5)';
const TREE = 'var(--pot-tree)';
const TREE2 = 'var(--pot-tree2)';
const G1 = 'var(--pot-glow1)';
const G2 = 'var(--pot-glow2)';
const G3 = 'var(--pot-glow3)';

/** A row of panes, from x to x + w. */
const Panes = ({ x, y, w, h, n, fill = PANE, wide = 0.5 }: { x: number; y: number; w: number; h: number; n: number; fill?: string; wide?: number }) => (
  <path d={Array.from({ length: n }, (_, i) => `M${x + (w / n) * (i + (1 - wide) / 2)} ${y}h${(w / n) * wide}v${h}h${-(w / n) * wide}z`).join('')} fill={fill} stroke="none" />
);

/** People, a long way off. */
const Queue = ({ x, n, gap = 5 }: { x: number; n: number; gap?: number }) => (
  <g stroke="none" fill={INK}>
    {Array.from({ length: n }, (_, i) => (
      <path key={i} d={`M${x + i * gap} 0v-5.5a1.7 1.7 0 0 1 3.4 0V0zM${x + i * gap + 1.7}-7.2a1.8 1.8 0 1 0-.01 0z`} />
    ))}
  </g>
);

const Say = ({ x, y, size, children, fill = INK }: { x: number; y: number; size: number; children: string; fill?: string }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke="none" textAnchor="middle" fontFamily="var(--display)" fontWeight={900}>
    {children}
  </text>
);

const Stand = ({ children, w = 3 }: { children: ReactNode; w?: number }) => <Ink width={w}>{children}</Ink>;

export const LANDMARKS: Record<LandmarkId, () => ReactNode> = {
  /* Normal City */

  clocktower: () => (
    <Stand>
      <path d="M-24 0h48v-12h-48z" fill={STONE} />
      <g transform="rotate(5)">
        <path d="M-14-10h28v-50h-28z" fill={WALL} />
        <path d="M-18-60h36L0-86z" fill="var(--flame)" />
        <circle cy={-45} r={11} fill="#fff" />
        <path d="M0-45v-7M0-45l5 3" strokeWidth={2.4} />
        <path d="M-5-10v-10a5 5 0 0 1 10 0v10z" fill="var(--maroon)" strokeWidth={2.4} />
      </g>
    </Stand>
  ),
  pigeons: () => (
    <Stand>
      <path d="M-40 0c0-7 18-12 40-12S40-7 40 0z" fill={STONE} />
      <path d="M-15-6h30l-3-26h-24z" fill={WALL} />
      <path d="M-20-33h40v-6h-40z" fill={R5} />
      <path d="M-20-48c2-9 12-14 22-13 1-8 6-13 12-12s9 7 7 13c-1 13-9 21-22 21-6 0-12-2-14-5l-12 2z" fill={R4} />
      <path d="M21-66l8 3-8 3z" fill="var(--orange)" strokeWidth={2.4} />
      <circle cx={14} cy={-66} r={1.9} fill={INK} stroke="none" />
      <path d="M-8-50c4 6 11 7 16 2" strokeWidth={2.4} />
      <g fill={R4} strokeWidth={2}>
        <path d="M-35-4c0-5 7-6 9-3l3-4c2 0 3 2 2 4-1 5-9 6-14 3zM24-3c0-5 7-6 9-3l3-4c2 0 3 2 2 4-1 5-9 6-14 3z" />
      </g>
    </Stand>
  ),
  cinema: () => (
    <Stand>
      <path d="M-38 0v-44h76V0z" fill={R2} />
      <path d="M-28-44v-10h56v10z" fill={R5} />
      <path d="M-9-84H9v50H-9z" fill="var(--flame)" />
      <Say x={0} y={-68} size={13} fill="#fff">F</Say>
      <Say x={0} y={-55} size={13} fill="#fff">I</Say>
      <Say x={0} y={-42} size={13} fill="#fff">M</Say>
      <path d="M-43-32h86v14h-86z" fill="#fff4c2" />
      <path d="M-34-25h20M-6-25h12M14-25h20" strokeWidth={3} />
      <path d="M-14 0v-18h28V0M0 0v-18" fill={PANE} strokeWidth={2.4} />
      <g fill="var(--cab)" stroke="none">
        {[-38, -26, -14, 14, 26, 38].map((x) => <circle key={x} cx={x} cy={-35.5} r={2} />)}
      </g>
    </Stand>
  ),
  mall: () => (
    <Stand>
      <path d="M-42 0v-30h84V0z" fill={R4} />
      <path d="M-30-30c0-32 60-32 60 0z" fill="#d6f3ff" />
      <path d="M-15-30c0-24 4-24 15-24s15 0 15 24M0-54v24M-27-42h54" strokeWidth={2} />
      <path d="M-24-34h48v-13h-48z" fill="var(--pink-deep)" />
      <Say x={0} y={-36.5} size={12} fill="#fff">3000</Say>
      <Panes x={-40} y={-14} w={80} h={14} n={9} fill={INK} wide={0.62} />
      <path d="M-34-22h10m-4-4 4 4-4 4M34-22H24m4-4-4 4 4 4M0-26v8m-4-4 4 4 4-4" strokeWidth={2.2} />
    </Stand>
  ),
  chapel: () => (
    <Stand>
      <path d="M-10 0v-28L12-44l22 16V0z" fill={WALL} />
      <path d="M-14-26 12-46l26 20" fill="none" strokeWidth={6} stroke={INK} />
      <path d="M-14-26 12-46l26 20" fill="none" strokeWidth={2} stroke={R1} />
      <path d="M-30 0v-46h20V0z" fill={WALL} />
      <path d="M-33-45h26l-13-24z" fill={R1} />
      <path d="M-20-69v-14h11m-5-5 6 5-6 5" fill="none" strokeWidth={2.8} />
      <path d="M8 0v-13a5 5 0 0 1 10 0V0z" fill="var(--maroon)" strokeWidth={2.4} />
      <circle cx={13} cy={-28} r={4.6} fill="var(--violet)" strokeWidth={2.4} />
      <path d="M-23-24v-8a3 3 0 0 1 6 0v8z" fill={PANE} strokeWidth={2.2} />
    </Stand>
  ),
  docks: () => (
    <Stand>
      <path d="M-34 0v-64M-22 0v-64M-34-32h12M-34-16h12M-34-48h12" strokeWidth={3.4} stroke={INK} />
      <path d="M-42-64h76v-9h-76z" fill="var(--orange)" />
      <path d="M-28-73v-9l34 9M20-64v20" strokeWidth={2.6} />
      <path d="M8-44h24v14H8z" fill="var(--flame)" />
      <path d="M-8 0v-14h24V0z" fill={R4} />
      <path d="M18 0v-14h22V0z" fill={R5} />
      <path d="M4-14v-14h24v14z" fill={R3} />
      <path d="M-2-11v8M4-11v8M10-11v8M24-11v8M30-11v8M10-25v8M16-25v8M22-25v8" strokeWidth={1.6} />
    </Stand>
  ),
  airport: () => (
    <Stand>
      <path d="M-46 4h92v-11h-92z" fill="var(--tarmac)" />
      <path d="M-38-1.500h76" stroke="#fff" strokeWidth={2.4} strokeDasharray="9 7" />
      <path d="M-40-7v-20h34v20z" fill={WALL} />
      <Panes x={-38} y={-20} w={30} h={7} n={4} wide={0.66} />
      <path d="M-6-7v-40H8v40z" fill={STONE} />
      <path d="M-13-47l3-15h22l3 15z" fill={PANE} />
      <path d="M-11-62h24" strokeWidth={4} />
      <path d="M1-62v-12" strokeWidth={2.4} />
      <g transform="translate(29 -56) rotate(-18)">
        <path d="M-15-3l-5-9h5l6 6H4L-3-16h6L14-5h5c5 0 5 6 0 6H-9c-4 0-6-2-6-4z" fill="#fff" strokeWidth={2.6} />
      </g>
    </Stand>
  ),
  laundrette: () => (
    <Stand>
      <path d="M-34 0v-68c0-3 2-5 5-5h58c3 0 5 2 5 5V0z" fill={WALL} />
      <path d="M-34-52h68" strokeWidth={2.4} />
      <circle cx={-22} cy={-62} r={4} fill="var(--flame)" strokeWidth={2.2} />
      <path d="M-10-66h36v8h-36z" fill={R3} strokeWidth={2.2} />
      <Say x={8} y={-59} size={8}>13</Say>
      <circle cy={-28} r={20} fill="#fff" />
      <circle cy={-28} r={14} fill="var(--sky)" />
      <path d="M-13-27c5-5 8 3 13-1s8 2 13-1" stroke="#fff" strokeWidth={3} />
      <path d="M-5-20c4 4 9 3 11-2" strokeWidth={4} stroke="var(--pink-deep)" />
      <path d="M-27 0v3M27 0v3" strokeWidth={5} />
    </Stand>
  ),
  postOffice: () => (
    <Stand>
      <path d="M-42 0h84v-6h-84z" fill={STONE} />
      <path d="M-37-6h74v-34h-74z" fill={WALL} />
      <path d="M-43-40h86L0-68z" fill={R5} />
      <path d="M-29-7v-32M-17-7v-32M17-7v-32M29-7v-32" strokeWidth={5.4} stroke={INK} />
      <path d="M-29-8v-30M-17-8v-30M17-8v-30M29-8v-30" strokeWidth={1.8} stroke="#fff" />
      <path d="M-8-6v-22H8v22z" fill="var(--maroon)" strokeWidth={2.4} />
      <path d="M-9-46H9v-11H-9z" fill="#fff" strokeWidth={2.2} />
      <path d="M-9-57l9 7 9-7" strokeWidth={2.2} />
      <path d="M0-68v-14l12 4-12 4" fill="var(--flame)" strokeWidth={2.4} />
    </Stand>
  ),
  buildingSite: () => (
    <Stand>
      <path d="M-34-6v-40h30v40z" fill={R1} />
      <Panes x={-32} y={-38} w={26} h={8} n={3} fill={INK} />
      <Panes x={-32} y={-22} w={26} h={8} n={3} fill={INK} />
      <path d="M-4-6v-58M14-6v-58M32-6v-40M-4-24h36M-4-44h36M-4-64h18" strokeWidth={3} />
      <path d="M-4-24l18-20M14-24l18-20M-4-44l18-20" strokeWidth={1.8} />
      <path d="M22-46v-36M-24-76h62M22-84l-40 8M22-84l14 8M-14-76v12" strokeWidth={2.8} stroke="var(--orange)" />
      <path d="M-19-64h10v7h-10z" fill={STONE} strokeWidth={2.4} />
      <path d="M-42 0v-13h84V0z" fill="var(--orange)" />
      <path d="M-34 0l9-13h9L-25 0zM-10 0l9-13h9L-1 0zM14 0l9-13h9L23 0z" fill={INK} stroke="none" />
    </Stand>
  ),

  /* Future City */

  stack: () => (
    <Stand>
      <path d="M-34 0v-16h68V0z" fill={STONE} />
      <path d="M-26-16v-15h56v15z" fill={WALL} />
      <path d="M-32-31v-14h52v14z" fill={R3} />
      <path d="M-20-45v-14h46v14z" fill={WALL} />
      <path d="M-24-59v-12h34v12z" fill={R2} />
      <path d="M-12-71v-11h26v11z" fill={WALL} />
      <path d="M-28-8h56M-20-23h44M-26-38h40M-14-52h34M-18-65h22M-7-76h16" strokeWidth={3.4} stroke={PANE} strokeDasharray="6 4" strokeLinecap="butt" />
      <path d="M2-82v-10" strokeWidth={2.2} />
      <circle cx={2} cy={-92} r={2.4} fill={G2} stroke="none" />
      <path d="M-5 0v-9H5v9z" fill={INK} stroke="none" />
    </Stand>
  ),
  block9000: () => (
    <Stand>
      <path d="M-42 0v-56h20v-14h30v10h34V0z" fill={R3} />
      <path d="M-42-44h84M-42-32h84M-42-20h84M-42-8h84" strokeWidth={1.8} />
      <Panes x={-41} y={-54} w={82} h={6} n={10} fill={G1} />
      <Panes x={-41} y={-41} w={82} h={6} n={10} />
      <Panes x={-41} y={-29} w={82} h={6} n={10} fill={G2} wide={0.3} />
      <Panes x={-41} y={-17} w={82} h={6} n={10} />
      <path d="M-32-60h40v-14h-40z" fill={INK} strokeWidth={2} transform="translate(0 -4)" />
      <Say x={-12} y={-66} size={13} fill="var(--pot-glow3)">9000</Say>
      <path d="M22-62c0 7 12 7 12 0zM28-62v-9" fill={WALL} strokeWidth={2.2} />
      <path d="M-20-14l18 1M10-26l16 1" strokeWidth={1.6} stroke="#fff" />
    </Stand>
  ),
  tribunal: () => (
    <Stand>
      <path d="M-44 0h88l-8-14h-72z" fill={STONE} />
      <path d="M-32-14h64l-6-18h-52z" fill={WALL} />
      <path d="M-21-32h42l-5-16h-32z" fill={R2} />
      <path d="M-4 0v-24H4V0z" fill={INK} stroke="none" />
      <path d="M0-48v-32M-24-74h48" strokeWidth={3.6} />
      <path d="M-24-74l-8 15h16zM24-74l-8 15h16z" fill="none" strokeWidth={2} />
      <path d="M-34-59h20c0 9-20 9-20 0z" fill={R4} strokeWidth={2.4} />
      <path d="M14-59h20c0 9-20 9-20 0z" fill={R4} strokeWidth={2.4} />
      <path d="M-29-59v-8h10v8z" fill="var(--blue)" strokeWidth={2} />
      <Say x={-24} y={-60.5} size={8} fill="#fff">P</Say>
      <circle cy={-81} r={3.6} fill={G2} strokeWidth={2} />
    </Stand>
  ),
  omnicorp: () => (
    <Stand>
      <path d="M-30 0v-12h60V0z" fill={STONE} />
      <path d="M-15-12L-6-72H6l9 60z" fill={R2} />
      <path d="M-4-72L0-96l4 24z" fill={WALL} />
      <path d="M-11-22h22M-10-32h20M-8-42h16" strokeWidth={2.6} stroke={PANE} />
      <circle cy={-60} r={15} fill="none" stroke={INK} strokeWidth={10} />
      <circle cy={-60} r={15} fill="none" stroke={G1} strokeWidth={5} />
      <path d="M-24-6h48" strokeWidth={3} stroke={G1} strokeDasharray="7 5" strokeLinecap="butt" />
    </Stand>
  ),
  emporium: () => (
    <Stand>
      <path d="M-40 0v-32l13-12v12l13-12v12l13-12v12h41V0z" fill={R4} />
      <path d="M-34-24h26v9h-26z" fill={INK} strokeWidth={2} />
      <path d="M-30-19.500h18" stroke={G3} strokeWidth={3} strokeDasharray="5 3" strokeLinecap="butt" />
      <path d="M2 0v-20h22V0z" fill={PANE} strokeWidth={2.4} />
      <path d="M8-44l-2-16 18-8" fill="none" strokeWidth={9} />
      <path d="M8-44l-2-16 18-8" fill="none" strokeWidth={4} stroke={G2} />
      <circle cx={6} cy={-60} r={5} fill={WALL} strokeWidth={2.4} />
      <path d="M24-68l10-8M24-68l12 3M34-76l5 3M36-65l5-3" strokeWidth={3} stroke={INK} />
      <path d="M-28-6v-3h14v3" strokeWidth={2} />
      <path d="M0-38h34" strokeWidth={5} stroke={G1} />
    </Stand>
  ),
  eye: () => (
    <Stand>
      <path d="M-22 0h44l-9-14h-26z" fill={STONE} />
      <path d="M-8-14l3-34H5l3 34z" fill={WALL} />
      <path d="M-34-58c8-14 21-20 34-20s26 6 34 20c-8 14-21 20-34 20s-26-6-34-20z" fill="#fff" />
      <circle cy={-58} r={13} fill={G1} />
      <circle cy={-58} r={6} fill={INK} stroke="none" />
      <circle cx={-4} cy={-62} r={2.6} fill="#fff" stroke="none" />
      <path d="M-26-70l-6-7M0-78v-9M26-70l6-7" strokeWidth={2.6} />
      <path d="M-6-24H6" strokeWidth={2.2} />
    </Stand>
  ),
  plant: () => (
    <Stand>
      <path d="M-40-10v-38h12v-24h9v24h6v-32h9v32h42v38z" fill={R4} />
      <path d="M-28-64h9M-13-72h9" strokeWidth={3} stroke={G3} />
      <path d="M-34-40h12v10h-12zM-16-40h12v10h-12zM2-40h12v10H2z" fill={PANE} strokeWidth={2} />
      <path d="M-42 0h84v-9h-84z" fill={INK} />
      <path d="M-34-4.500h68" stroke={G3} strokeWidth={2.6} strokeDasharray="4 5" strokeLinecap="butt" />
      {[-26, -3, 20].map((x) => (
        <g key={x} transform={`translate(${x} -9)`}>
          <path d="M-6 0v-8H6v8z" fill={WALL} strokeWidth={2.2} />
          <path d="M-5-8v-9H5v9z" fill={x === -3 ? '#ffc9a3' : R3} strokeWidth={2.2} />
          <path d="M-2-13v.01M2-13v.01" strokeWidth={2.6} />
        </g>
      ))}
      <path d="M22-48v-12h14v12" fill={STONE} strokeWidth={2.4} />
    </Stand>
  ),
  reservoir: () => (
    <Stand>
      <path d="M-20 0l5-34M20 0l-5-34M-9 0v-34M9 0v-34M-19-12h38M-17-23h34" strokeWidth={3} />
      <path d="M-30-54c0-16 13-24 30-24s30 8 30 24-13 22-30 22-30-6-30-22z" fill={R2} />
      <path d="M-29-52h58" strokeWidth={2.4} />
      <path d="M0-72c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17z" fill="var(--sky)" strokeWidth={2.4} />
      <path d="M-34 0h68v-6h-68z" fill={STONE} />
      <path d="M14-40h10v6" strokeWidth={2.4} />
      <path d="M24-32v.01M24-26v.01" strokeWidth={3} stroke="var(--sky)" />
    </Stand>
  ),
  graveyard: () => (
    <Stand>
      <path d="M-44 0c4-18 16-24 28-22 4-12 26-16 34-2 14-2 24 10 26 24z" fill={R5} />
      <g transform="translate(-13 -24) rotate(-14)">
        <path d="M-15 0v-26c0-3 2-5 5-5h20c3 0 5 2 5 5V0z" fill={R3} />
        <circle cx={-6} cy={-16} r={4.6} fill={G1} strokeWidth={2.2} />
        <path d="M3-19l7 6M10-19l-7 6" strokeWidth={2.4} />
        <path d="M-6-5H7" strokeWidth={2.4} />
        <path d="M0-31v-9" strokeWidth={2.4} />
        <circle cy={-42} r={2.8} fill={G2} strokeWidth={2} />
      </g>
      <g transform="translate(20 -20) rotate(24)">
        <path d="M-16 0v-8l6-8H8l8 8v8z" fill={R4} strokeWidth={2.6} />
        <circle cx={-8} r={4} fill={INK} stroke="none" />
        <circle cx={9} r={4} fill={INK} stroke="none" />
      </g>
      <path d="M-30-3h7v-7h8M4-4l6-7 6 7M28-4v-8" strokeWidth={2.4} />
    </Stand>
  ),
  platform: () => (
    <Stand>
      <path d="M-42 0v-10h84V0z" fill={STONE} />
      <path d="M-42-10h84" stroke={G3} strokeWidth={3.4} strokeDasharray="8 6" strokeLinecap="butt" />
      <path d="M-28-10v-44M28-10v-44" strokeWidth={4} />
      <path d="M-44-54c14-15 74-15 88 0l-6 5c-20-8-56-8-76 0z" fill={R4} />
      <path d="M-22-13v-21c0-4 3-6 7-6h36c9 0 15 9 16 18v9z" fill={WALL} />
      <path d="M-16-33h12v9h-12zM0-33h12v9H0zM16-33h7c4 0 7 5 8 9H16z" fill={PANE} strokeWidth={2.2} />
      <path d="M-22-18h58" stroke={G1} strokeWidth={3} />
      <circle cy={-73} r={9} fill={INK} strokeWidth={2} />
      <path d="M0-79a6 6 0 1 0 .01 0M-5-68l10-10" stroke={G2} strokeWidth={2.4} />
    </Stand>
  ),

  /* Fantasy City */

  college: () => (
    <Stand>
      <path d="M-36 0v-28h72V0z" fill={WALL} />
      <path d="M-42 0v-44h15V0z" fill={STONE} />
      <path d="M-45-43h21l-9-26z" fill={R1} />
      <path d="M26 0v-54h13V0z" fill={STONE} />
      <path d="M23-53h19L34-84z" fill={R3} />
      <path d="M-22-28v-20h13v20z" fill={STONE} />
      <path d="M-25-47h19l-14-20z" fill={R4} />
      <path d="M4-28v-34h13v34z" fill={STONE} transform="rotate(4 10 -28)" />
      <path d="M3-60h20l-8-26z" fill={R2} />
      <path d="M-10 0v-17C-10-29 10-29 10-17V0z" fill={INK} />
      <path d="M-5 0v-18M0 0v-22M5 0v-18" strokeWidth={1.8} stroke={G2} />
      <path d="M-34-32v-6M32-40v-6M10-44v-6" strokeWidth={3.4} stroke={PANE} />
      <path d="M36-88l1.5 3 3.5.500-2.5 2.5.500 3.5-3-1.5-3 1.5.500-3.5-2.5-2.5 3.5-.500z" fill={G1} strokeWidth={1.6} />
    </Stand>
  ),
  mayor: () => (
    <Stand>
      <path d="M-42 0h84v-6h-84z" fill={STONE} />
      <path d="M-36-6v-42h72v42z" fill={WALL} />
      <path d="M-42-48h84v-8h-84z" fill={R5} />
      <path d="M-26-56h52L0-74z" fill={R5} />
      <path d="M-5-74v-9H5v9M0-83v-10l11 4-11 4" fill={R2} strokeWidth={2.4} />
      <path d="M-14-6v-30c0-13 28-13 28 0v30z" fill={R2} />
      <path d="M0-6v-39M-4-22v.01M4-22v.01" strokeWidth={2.4} />
      <Panes x={-35} y={-40} w={19} h={12} n={2} />
      <Panes x={16} y={-40} w={19} h={12} n={2} />
      <Panes x={-35} y={-22} w={19} h={10} n={2} />
      <Panes x={16} y={-22} w={19} h={10} n={2} />
      <Queue x={9} n={5} gap={6} />
    </Stand>
  ),
  guilds: () => (
    <Stand>
      <path d="M-40 0v-32h80V0z" fill={WALL} />
      <path d="M-44-31h88l-8-20h-72z" fill={R3} />
      <path d="M-14-31v-22L0-72l14 19v22z" fill={WALL} />
      <path d="M-19-51L0-77l19 26" fill="none" strokeWidth={6.5} />
      <path d="M-19-51L0-77l19 26" fill="none" strokeWidth={2.2} stroke={R4} />
      <circle cy={-48} r={6} fill={PANE} strokeWidth={2.4} />
      <path d="M-7 0v-18a7 7 0 0 1 14 0V0z" fill={INK} stroke="none" />
      <path d="M-35-28h11v20l-5.5-4-5.5 4z" fill={R2} strokeWidth={2.2} />
      <path d="M-20-28h9v15l-4.5-3-4.5 3z" fill={G2} strokeWidth={2.2} />
      <path d="M11-28h9v15l-4.5-3-4.5 3z" fill={G1} strokeWidth={2.2} />
      <path d="M24-28h11v20l-5.5-4-5.5 4z" fill={R1} strokeWidth={2.2} />
      <path d="M-34-51v-12h10l-3 3 3 3h-10M30-51v-16h10l-3 3 3 3H30" fill={G2} strokeWidth={2.2} />
    </Stand>
  ),
  tankard: () => (
    <Stand>
      <g transform="skewX(-5)">
        <path d="M-32 0v-30h50V0z" fill={WALL} />
        <path d="M-36-29h58l-4-7h-50z" fill={STONE} />
        <path d="M-34-36v-20h54v20z" fill={WALL} />
        <path d="M-40-55h66L12-80h-38z" fill={R4} />
        <path d="M-32-15h50M-20 0v-30M4 0v-30M-34-46h54M-22-36v-20M6-36v-20" strokeWidth={2} />
        <path d="M-17-10h12v-13h-12zM-18-41h9v-10h-9zM-4-41h9v-10h-9z" fill="var(--cab)" strokeWidth={2.2} />
        <path d="M7 0v-17h9V0z" fill={INK} stroke="none" />
      </g>
      <path d="M22-44h20M34-44v5" strokeWidth={3} />
      <g transform="rotate(16 34 -39)">
        <path d="M25-39h15v17H25z" fill={G2} strokeWidth={2.4} />
        <path d="M40-35c7-1 7 10 0 9" strokeWidth={2.4} />
        <path d="M24-39c0-6 6-5 8-3 2-4 9-3 9 3z" fill="#fff" strokeWidth={2.2} />
      </g>
    </Stand>
  ),
  bridge: () => (
    <Stand w={2.6}>
      {([[-46, -34, R4], [-26, -8, R1], [-6, 18, R3], [16, -32, R2], [36, -6, R4], [56, 20, R1]] as const).map(([x, y, roof], i) => (
        <g key={i} transform={`translate(${x - 5} ${y + 8})`}>
          <path d="M-9 0v-13H9V0z" fill={i % 2 ? STONE : WALL} />
          <path d="M-12-12h24L4-26h-8z" fill={roof} />
          <path d="M-5-3v-6h4v6zM3 0v-8h4v8z" fill={PANE} strokeWidth={1.4} />
        </g>
      ))}
    </Stand>
  ),
  shrine: () => (
    <Stand w={2.8}>
      <ellipse cy={-8} rx={41} ry={12} fill={R5} />
      <path d="M-12-14v-34h24v34z" fill={WALL} />
      <path d="M-18-47h36L0-72z" fill={R1} />
      <circle cy={-78} r={4.5} fill={G2} strokeWidth={2.2} />
      <path d="M-5-14v-14a5 5 0 0 1 10 0v14z" fill={INK} stroke="none" />
      <path d="M-38-6v-20h15v20z" fill={STONE} />
      <path d="M-42-25h23L-30-40z" fill={R4} />
      <path d="M23-6v-22h15v22z" fill={STONE} />
      <path d="M19-27h23L31-44z" fill={G1} />
      <path d="M-20 1v-13h12V1z" fill={WALL} />
      <path d="M-23-11h18l-9-11z" fill={G3} />
      <path d="M8 1v-12h12V1z" fill={WALL} />
      <path d="M5-10h18L14-21z" fill={R2} />
      <circle cx={-14} cy={-5} r={3} fill="#fff" strokeWidth={1.6} />
      <path d="M-15-5.500v.01M-13-5.500v.01M-15-4v.01M-13-4v.01" strokeWidth={1.2} />
      <path d="M13-8v5h4" strokeWidth={2.2} />
    </Stand>
  ),
  taxOffice: () => (
    <Stand>
      <path d="M32-14c14-2 14-18 6-24 0 8-6 10-10 8z" fill={R3} />
      <path d="M-38 0v-34h70V0z" fill={STONE} />
      <path d="M-43-34h80v-9h-80z" fill={WALL} />
      <path d="M-35-43v-7h8v7M-18-43v-7h8v7M-1-43v-7h8v7M16-43v-7h8v7" fill={WALL} strokeWidth={2.4} />
      <path d="M-30-43c-5-13 6-16 3-29 9 6 7 13 6 17 5-2 5-6 5-9 6 9 2 16-3 21z" fill="var(--orange)" strokeWidth={2.6} />
      <path d="M-34-6c-2-9 3-10 1-18 7 5 5 12 7 18zM16-20c2-6 0-8 3-12 3 5 5 7 4 12z" fill={INK} stroke="none" opacity={0.45} />
      <path d="M-9 0v-20h16V0z" fill={INK} stroke="none" />
      <path d="M-17-25h32v-6h-32z" fill={G2} strokeWidth={2} />
      <path d="M-22-18h8v8h-8zM12-18h8v8h-8z" fill={PANE} strokeWidth={2} />
      <Queue x={13} n={5} gap={6} />
    </Stand>
  ),
  market: () => (
    <Stand w={2.6}>
      {([[-24, -38, R2, -4], [16, -42, G1, 5], [-30, -8, G2, 3], [2, -2, R3, -3], [31, -12, R4, 4]] as const).map(([x, y, tint, lean], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${lean})`}>
          <path d="M-12-5v-12h24v12z" fill={WALL} />
          <path d="M-15-16l4-13h22l4 13z" fill="#fff" />
          <path d="M-15-16l4-13h5.500l-2 13zM-2.5-16l1-13h5l1.5 13zM9-16L7.5-29H11l4 13z" fill={tint} strokeWidth={1.6} />
          <path d="M-8-5l-3 6M8-5l3 6" strokeWidth={2.6} />
          <path d="M-7-8.500v.01M-2-8.500v.01M3-8.500v.01M8-8.500v.01" strokeWidth={4} stroke={tint} />
        </g>
      ))}
      <path d="M-4-52c5-4 9-3 12 1m-5 1 5-1 1-5" strokeWidth={2.4} />
      <path d="M12-26c-5 3-9 2-12-1m5-1-5 1v5" strokeWidth={2.4} />
    </Stand>
  ),
  cemetery: () => (
    <Stand>
      <path d="M-42 0c4-9 80-9 84 0z" fill={TREE2} />
      <path d="M12-4v-28h22v28z" fill={WALL} />
      <path d="M8-31h30L23-48z" fill={R1} />
      <path d="M23-48v-12M18-55h10" strokeWidth={2.8} />
      <path d="M19-4v-12a4 4 0 0 1 8 0v12z" fill={INK} stroke="none" />
      <path d="M-30-6c3-18 0-28-8-38M-30-30c4-8 10-10 14-18M-31-20c-6-3-9-8-10-14M-22-41c-2-6 0-12 2-15" strokeWidth={3.6} />
      <path d="M-16-2v-24c0-10 18-10 18 0v24z" fill={STONE} transform="rotate(-5 -7 -2)" />
      <path d="M-15-22l2.5-6 3 3.5 3-3.5 3 3.5 2.5-3.5.500 6z" fill={G2} strokeWidth={1.8} transform="rotate(-5 -7 -2) translate(1 4)" />
      <path d="M-30 1v-11c0-6 10-6 10 0V1z" fill={STONE} transform="rotate(8 -25 0)" strokeWidth={2.4} />
      <path d="M3 2v-9c0-5 8-5 8 0v9z" fill={STONE} transform="rotate(10 7 0)" strokeWidth={2.4} />
    </Stand>
  ),
  forestGate: () => (
    <Stand>
      <path d="M-44 0l17-58L-10 0z" fill={TREE} />
      <path d="M12 0l17-66L45 0z" fill={TREE} />
      <path d="M-36-10l9-36 9 36zM20-12l9-40 9 40z" fill={TREE2} stroke="none" />
      <path d="M-24 0v-42h48V0h-11v-15c0-16-26-16-26 0V0z" fill={STONE} />
      <path d="M-28-41h56v-7h-56z" fill={WALL} />
      <path d="M-26-48v-7h8v7M-9-48v-7h8v7M8-48v-7h8v7" fill={WALL} strokeWidth={2.4} />
      <path d="M-5 0c8-5-5-8 2-13 3-2 6-3 5-7h2c3 5-1 7-3 9-5 5 9 6 5 11z" fill="var(--road-major)" strokeWidth={1.8} />
      <path d="M-14-30v.01M14-30v.01" strokeWidth={5.5} stroke={G2} />
      <path d="M-30-22v.01M-24-22v.01M26-26v.01M32-26v.01" strokeWidth={3.2} stroke={INK} />
    </Stand>
  ),

  /* Eldritch City */

  foldedHouse: () => (
    <Stand>
      <path d="M2 0v-50h28V0z" fill={STONE} />
      <path d="M-3-49h38L18-72z" fill={R2} />
      <path d="M-30 0v-26h32V0z" fill={WALL} />
      {/* The spare room. It came like this. */}
      <path d="M-34-46h36L-16-22z" fill={R4} />
      <path d="M-30-46v-24h28v24z" fill={WALL} />
      <path d="M-21-70v14h9v-14z" fill="var(--maroon)" strokeWidth={2.4} />
      <path d="M-7-62v6" strokeWidth={3.4} stroke={PANE} />
      <path d="M-24-8v8M-24-8h9v8" fill={INK} strokeWidth={2.4} />
      <path d="M30-6h7v-7h-7v-7h7v-7h-7v-7h7v-7h-7" fill="none" strokeWidth={2.6} />
      <path d="M11-34v7M22-34v7" strokeWidth={4} stroke={PANE} />
      <path d="M12-12h9v12h-9z" fill="var(--maroon)" strokeWidth={2.4} transform="rotate(90 16.500 -8)" />
    </Stand>
  ),
  department: () => (
    <Stand>
      <path d="M-44 0h62v-6h-62z" fill={STONE} />
      <path d="M-40-6v-44h54v44z" fill={WALL} />
      <path d="M-45-49h64L-13-74z" fill={R1} />
      <circle cx={-13} cy={-58} r={5.5} fill={G1} strokeWidth={2.4} />
      <path d="M-35-8v-39h7v39zM-19-8v-39h7v39zM-3-8v-39h7v39z" fill={STONE} strokeWidth={2.4} />
      <path d="M-26-10v-14h5v14M-10-10v-14h5v14" fill={INK} strokeWidth={1.8} />
      {/* The new wing. It opened in the spring. */}
      <path d="M20-6v-44h24v44z" fill="none" strokeWidth={2.2} strokeDasharray="4 4" />
      <path d="M28-6v-16h9v16" fill="none" strokeWidth={2.2} strokeDasharray="3 3" />
      <path d="M22 0h24" strokeWidth={3} />
      <Queue x={27} n={3} gap={5} />
    </Stand>
  ),
  library: () => (
    <Stand>
      <path d="M-40 0v-42h80V0z" fill={WALL} />
      <path d="M0-38C-14-50-32-50-46-42l6-28c14-6 30-4 40 6 10-10 26-12 40-6l6 28C32-50 14-50 0-38z" fill={R1} />
      <path d="M0-40c-11-9-25-11-37-7l4-19c12-4 24-2 33 7 9-9 21-11 33-7l4 19c-12-4-26-2-37 7z" fill="#f4ecd2" strokeWidth={2.4} />
      <path d="M0-40v-20M-28-58c8-2 15 0 21 4M-29-51c8-2 16 0 22 4M28-58c-8-2-15 0-21 4M29-51c-8-2-16 0-22 4" fill="none" strokeWidth={1.8} />
      <path d="M-32-6v-22a5 5 0 0 1 10 0v22zM22-6v-22a5 5 0 0 1 10 0v22z" fill={PANE} strokeWidth={2.4} />
      <path d="M-12 0v-20C-12-32 12-32 12-20V0z" fill="var(--maroon)" />
      <path d="M-15-19L15-5M15-19L-15-5" stroke={G2} strokeWidth={2.8} strokeDasharray="4 2.500" />
      <circle cy={-12} r={4.2} fill={G2} strokeWidth={2} />
    </Stand>
  ),
  quietTower: () => (
    <Stand>
      <path d="M-24 0c6-8 42-8 48 0z" fill={TREE2} />
      <path d="M-13-1c-1-20 5-38 1-58h24c4 20-1 38 1 58z" fill={WALL} />
      <path d="M-16-58h32v-7h-32z" fill={STONE} />
      <path d="M-13-64c-3-12 8-12 13-24 5 12 16 12 13 24z" fill={R3} />
      <path d="M-4-44v-6c0-6 8-6 8 0v6z" fill={G2} strokeWidth={2.4} />
      <path d="M-9-28h6M4-18h6M-8-10h5M5-34h4" strokeWidth={2} opacity={0.5} />
    </Stand>
  ),
  lighthouse: () => (
    <Stand>
      <path d="M-14-6l4-52h20l4 52z" fill="#f4ecd2" />
      <path d="M-13-20l1-12h24l1 12zM-11-44l1-10h20l1 10z" fill={R2} strokeWidth={2.4} />
      <path d="M8-66l34-12v20zM-8-66l-34-9v16z" fill={G2} stroke="none" opacity={0.6} />
      <path d="M-14-57h28v-4h-28z" fill={STONE} strokeWidth={2.4} />
      <path d="M-8-60v-12H8v12z" fill={G2} />
      <path d="M-11-71h22L0-84z" fill={R1} />
      <path d="M-5-6v-9a5 5 0 0 1 10 0v9z" fill="var(--maroon)" strokeWidth={2.4} />
      {/* The neighbours have asked it to keep the hedge down. */}
      <path d="M-42 0v-11c0-5 24-5 24 0V0zM18 0v-11c0-5 24-5 24 0V0z" fill={TREE} />
      <path d="M-17 0v-9M-11 0v-9M11 0v-9M17 0v-9M-18-6h8M10-6h8" strokeWidth={2.4} />
    </Stand>
  ),
  exchange: () => (
    <Stand>
      <path d="M-44 0h88v-7h-88z" fill={STONE} />
      <path d="M-38-7v-30h76v30z" fill={WALL} />
      <path d="M-42-36C-42-78 42-78 42-36z" fill={R3} />
      <path d="M-22-37c0-22 8-30 22-31M22-37c0-22-8-30-22-31M0-37v-31" fill="none" strokeWidth={2.2} />
      <path d="M-6-67v-8H6v8M0-75v-7" fill={R4} strokeWidth={2.6} />
      <path d="M-13-7v-16C-13-34 13-34 13-23v16z" fill={INK} />
      <path d="M-6-14H6l-3-3M6-20H-6l3 3" fill="none" stroke={G1} strokeWidth={2.4} />
      <path d="M-33-10v-17h13v17zM20-10v-17h13v17z" fill={PANE} strokeWidth={2.4} />
      <path d="M-36-27h19l3 6h-25zM17-27h19l3 6H14z" fill={R4} strokeWidth={2.4} />
    </Stand>
  ),
  duckPond: () => (
    <Stand>
      <ellipse cy={-22} rx={43} ry={22} fill="var(--water)" />
      <path d="M-30-30h14M8-36h16M-8-10h18" stroke="#fff" strokeWidth={2} opacity={0.6} />
      {[[-20, -18, 1], [16, -24, -1], [4, -8, 1]].map(([x, y, way]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${way} 1)`}>
          <path d="M-9 0c-2-7 4-8 9-6 0-9 11-10 11-2 0 5-2 5-2 8 0 4-16 5-18 0z" fill="#7fe04a" strokeWidth={2.4} />
          <path d="M10-9l6 2-6 2z" fill={G2} strokeWidth={1.8} />
          <path d="M-4-1c1-3 5-3 5 0s-4 2-3 0" fill="none" strokeWidth={1.6} />
        </g>
      ))}
      <path d="M-40 0h22M-37 0v-5M-21 0v-5M-41-6h24M-40-11h22" strokeWidth={2.8} />
      <path d="M31 0v-17M24-17h15v-10H24z" fill="#f4ecd2" strokeWidth={2.4} />
      <path d="M27-24h9M27-21h6" strokeWidth={1.6} />
    </Stand>
  ),
  baths: () => (
    <Stand>
      <path d="M-42 0v-30h84V0z" fill={WALL} />
      <path d="M-46-29h92v-6h-92z" fill={STONE} />
      <path d="M-20-35c0-26 40-26 40 0z" fill={R3} />
      <path d="M-10-36c1-12 5-18 10-19 5 1 9 7 10 19" fill="none" strokeWidth={2.2} />
      <path d="M-38-35c0-14 18-14 18 0zM20-35c0-14 18-14 18 0z" fill={R1} />
      <path d="M-35 0v-15c0-9 15-9 15 0V0z" fill={PANE} strokeWidth={2.4} />
      <path d="M-7.500 0v-15c0-9 15-9 15 0V0z" fill={PANE} strokeWidth={2.4} />
      <path d="M20 0v-15c0-9 15-9 15 0V0z" fill={INK} strokeWidth={2.4} />
      <path d="M20 0v-6c4-3 11 3 15 0v6z" fill="var(--water)" stroke="none" />
      <path d="M17-14h21" strokeWidth={2.4} />
      <path d="M22-15h7v10h-7z" fill={G1} strokeWidth={2} />
      <path d="M-8-64c4-4-3-7 1-12M6-62c4-4-3-7 1-12" stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.8} />
    </Stand>
  ),
  cathedral: () => (
    <Stand>
      <g transform="rotate(-4)">
        <path d="M-30 0v-46h60V0z" fill={WALL} />
        <path d="M-34-45L0-74l34 29z" fill={R1} />
        <path d="M-40 0v-58h15V0z" fill={STONE} />
        <path d="M-43-57h21l-10-25z" fill={R2} />
        <path d="M25 0v-48h14V0z" fill={STONE} />
        <path d="M22-47h20L32-68z" fill={R2} />
        <circle cy={-46} r={10} fill={G3} />
        <path d="M0-56v20M-10-46h20M-7-53L7-39M7-53L-7-39" strokeWidth={1.8} />
        <path d="M-11 0v-14C-11-24 0-30 0-30s11 6 11 16V0z" fill={INK} />
        <path d="M-32-40v9M32-34v8" strokeWidth={4} stroke={PANE} />
        <path d="M-26-45c4 6-3 9 1 16M20-45c-3 5 3 8 0 13M-38-57c3 4-1 6 1 10" fill="none" stroke={TREE} strokeWidth={3} />
      </g>
      <path d="M-46 3c4-9 10-3 15-6s10-3 15 0 10 3 16 0 11-3 16 0 10 0 15 0 11-3 15 6z" fill="var(--water)" />
      <path d="M-34 0h10M14 0h13" stroke="#fff" strokeWidth={1.8} opacity={0.7} />
    </Stand>
  ),
  pier: () => (
    <Stand>
      <path d="M-34 0L-7-62H7L34 0z" fill={R4} />
      <path d="M-29-10h58M-23-24h46M-17-38h34M-12-50h24" strokeWidth={1.8} />
      <path d="M-40 0v-40h9V0zM31 0v-40h9V0z" fill={WALL} />
      <path d="M-44-39h88v-13h-88z" fill={R1} />
      <Say x={0} y={-42} size={10} fill="#f4ecd2">
        PIER
      </Say>
      <path d="M-22-52v-10h4v10M18-52v-10h4v10M-24-61h48v-6h-48z" fill={STONE} strokeWidth={2.2} />
      <path d="M-12-67v-6h2v6M10-67v-6h2v6M-13-72h26v-3.500h-26z" fill={WALL} strokeWidth={1.8} />
      <path d="M-6-75.500v-4M6-75.500v-4M-7-80h14" strokeWidth={1.6} />
      <circle cx={-35.500} cy={-45.500} r={3} fill={G2} strokeWidth={1.8} />
      <circle cx={35.500} cy={-45.500} r={3} fill={G2} strokeWidth={1.8} />
    </Stand>
  ),
};
