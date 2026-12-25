import type { City, Point, RoadKind } from '../game/city.ts';
import { random, type Rng } from '../game/rng.ts';
import type { CityId, DistrictId } from '../game/types.ts';

/**
 * Everything that stands between the streets. It's worked out once from the streets themselves, and
 * every shape of one colour in one square of the map becomes a single path, because a phone would
 * rather draw a few big things than two thousand small ones.
 */

/** Which colour something is. They're all in palette.css, and different in every city. */
export type Pot =
  | 'shadow'
  | 'wall'
  | 'wall2'
  | 'roof1'
  | 'roof2'
  | 'roof3'
  | 'roof4'
  | 'roof5'
  | 'ground'
  | 'light'
  | 'shade'
  | 'glass'
  | 'glow1'
  | 'glow2'
  | 'glow3'
  | 'tree'
  | 'tree2';

/** In the order they're drawn. */
const ORDER: readonly Pot[] = ['ground', 'shadow', 'wall', 'wall2', 'roof1', 'roof2', 'roof3', 'roof4', 'roof5', 'light', 'shade', 'glass', 'glow1', 'glow2', 'glow3', 'tree', 'tree2'];
/** Too small to see from far away. */
const FINE: ReadonlySet<Pot> = new Set(['glass', 'shade', 'light']);

/** Part of a city, in map units. */
export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export const touches = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/** Whether a straight line goes through a box. */
export function crosses(a: Point, b: Point, { left, right, top, bottom }: Box): boolean {
  let [from, to] = [0, 1];
  for (const [start, along, low, high] of [[a.x, b.x - a.x, left, right], [a.y, b.y - a.y, top, bottom]] as const) {
    if (along === 0 && (start < low || start > high)) return false;
    if (along === 0) continue;
    const [near, far] = [(low - start) / along, (high - start) / along].sort((one, other) => one - other) as [number, number];
    [from, to] = [Math.max(from, near), Math.min(to, far)];
  }
  return from <= to;
}

export interface Tile {
  key: string;
  /** Everything in it's in here, shadows and all. */
  box: Box;
  shapes: readonly { pot: Pot; d: string; fine: boolean }[];
}

/** How wide each road is drawn, edge to edge. */
export const WIDTHS: Record<CityId, Record<RoadKind, number>> = {
  normal: { main: 27, side: 17, lane: 12, ferry: 5 },
  future: { main: 34, side: 21, lane: 13, ferry: 5 },
  fantasy: { main: 23, side: 15, lane: 11, ferry: 5 },
  eldritch: { main: 24, side: 15, lane: 11, ferry: 5 },
};

/** How far past the streets there's still a city. */
const FROM = -360;
const TO = 1560;
const CELL = 4;
const ACROSS = (TO - FROM) / CELL;
const TILE = 320;
/** The furthest any building sticks out of the plot it's on. */
const EAVES = 10;

const n = (value: number) => Math.round(value * 10) / 10;
const box = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
const poly = (...at: number[]) => {
  let d = `M${n(at[0] as number)} ${n(at[1] as number)}`;
  for (let i = 2; i < at.length; i += 2) d += `L${n(at[i] as number)} ${n(at[i + 1] as number)}`;
  return `${d}z`;
};
const disc = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0z`;

/** Somewhere to put a building, and the means to draw it. */
interface Plot {
  x: number;
  y: number;
  w: number;
  h: number;
  put: (pot: Pot, d: string) => void;
  /** A number from 0 to 1, different every time. */
  r: () => number;
  one: <T>(of: readonly T[]) => T;
}

type Build = (plot: Plot) => void;

/** What a district is made of: what gets built, how big, and how much room it wants round it. */
interface Style {
  sizes: readonly (readonly [w: readonly [number, number], h: readonly [number, number], build: Build, howOften: number])[];
  gap: number;
  /** The share of places left empty. */
  empty: number;
  /** The share of what's empty that gets a tree. */
  trees: number;
  /** How keen it is on the first thing in its list, which goes in before anything else. */
  big?: number;
}

const ROOFS = ['roof1', 'roof2', 'roof3', 'roof4', 'roof5'] as const;

/* Normal City: seen from above and a little to the south, so there's a roof and a front. */

const windows = ({ put }: Plot, x: number, y: number, w: number, h: number, across: number, down: number, pot: Pot = 'glass') => {
  const [cw, ch] = [w / across, h / down];
  let d = '';
  for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) d += box(x + cw * (i + 0.25), y + ch * (j + 0.25), cw * 0.5, ch * 0.5);
  put(pot, d);
};

const house: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const wall = h * 0.36;
  const [a, b] = [(r() - 0.5) * 2.4, (r() - 0.5) * 2.4];
  put('shadow', box(x + 1.5, y + 3, w, h));
  put('wall', box(x + 0.8, y + h - wall - 1, w - 1.6, wall + 1));
  put(one(ROOFS), poly(x, y + a, x + w, y + b, x + w + 0.6, y + h - wall, x - 0.6, y + h - wall));
  put('light', poly(x, y + (h - wall) * 0.5, x + w, y + (h - wall) * 0.5, x + w + 0.6, y + h - wall, x - 0.6, y + h - wall));
  put('shade', box(x + w * 0.68, y + 1.4 + (h - wall) * 0.12, 3, 4.4));
  windows(plot, x + 1, y + h - wall, w - 2, wall, w > 20 ? 3 : 2, 1);
};

const flat: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const wall = h * (0.3 + r() * 0.16);
  put('shadow', box(x + 2, y + 3, w, h));
  put(r() < 0.5 ? 'wall' : 'wall2', box(x, y + h - wall, w, wall));
  put(one(ROOFS), poly(x + (r() - 0.5) * 2, y, x + w + (r() - 0.5) * 2, y + (r() - 0.5) * 2, x + w, y + h - wall, x, y + h - wall));
  put('light', box(x + 2.4, y + 2.4, w - 4.8, h - wall - 4.8));
  put('shade', box(x + w * (0.2 + r() * 0.4), y + (h - wall) * 0.3, w * 0.18, (h - wall) * 0.28));
  windows(plot, x + 1, y + h - wall + 0.6, w - 2, wall - 1, Math.max(2, Math.round(w / 8)), Math.max(1, Math.round(wall / 8)));
};

const block: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const wall = h * (0.56 + r() * 0.14);
  put('shadow', box(x + 2.6, y + 4, w, h));
  put(r() < 0.4 ? 'wall' : 'wall2', box(x, y + h - wall, w, wall));
  put(one(ROOFS), box(x, y, w, h - wall));
  put('light', box(x + 2.4, y + 2, w - 4.8, h - wall - 4));
  put('shade', box(x + w - 3.4, y + h - wall, 3.4, wall));
  windows(plot, x + 1.5, y + h - wall + 1.5, w - 6, wall - 5, Math.max(2, Math.round(w / 7)), Math.max(2, Math.round(wall / 7)));
};

const terrace: Build = (plot) => {
  const { x, y, w, h, put, r } = plot;
  const each = 10.5;
  const many = Math.max(2, Math.floor(w / each));
  const wide = w / many;
  const wall = h * 0.42;
  put('shadow', box(x + 1.5, y + 3, w, h));
  for (let i = 0; i < many; i++) {
    put(i % 2 ? 'wall' : 'wall2', box(x + wide * i, y + h - wall, wide, wall));
    put(ROOFS[Math.floor(r() * 3)] as Pot, box(x + wide * i, y, wide + 0.3, h - wall));
    put('shade', box(x + wide * i + wide * 0.6, y + 1.5, 2.2, 3.4));
  }
  put('light', box(x, y + (h - wall) * 0.5, w, (h - wall) * 0.5));
  windows(plot, x, y + h - wall, w, wall, many, 1);
};

const shed: Build = ({ x, y, w, h, put, r, one }) => {
  const wall = h * 0.24;
  put('shadow', box(x + 2.6, y + 4, w, h));
  put('wall2', box(x, y + h - wall, w, wall));
  put(one(['roof3', 'roof4', 'roof5']), box(x, y, w, h - wall));
  const teeth = Math.max(3, Math.round(w / 11));
  let d = '';
  for (let i = 0; i < teeth; i++) d += box(x + (w / teeth) * i, y, w / teeth / 2, h - wall);
  put('light', d);
  put('shade', box(x + w * (0.12 + r() * 0.5), y + h - wall + 1.5, w * 0.2, wall - 1.5));
};

const carPark: Build = ({ x, y, w, h, put, r }) => {
  put('ground', box(x, y, w, h));
  const many = Math.floor(w / 7);
  let lines = '';
  for (const top of [y + 2, y + h - 12]) for (let i = 0; i <= many; i++) lines += box(x + 1 + ((w - 3) / many) * i, top, 0.9, 10);
  put('light', lines);
  for (const top of [y + 3, y + h - 11]) for (let i = 0; i < many; i++) if (r() < 0.62) put(ROOFS[Math.floor(r() * 5)] as Pot, box(x + 2.6 + ((w - 3) / many) * i, top, 4, 8));
};

/* Future City: slabs on slabs, in concrete. */

const slits = ({ put }: Plot, x: number, y: number, w: number, h: number, step: number, pot: Pot = 'glass') => {
  let d = '';
  for (let at = y + step * 0.5; at < y + h - 1; at += step) d += box(x + 2.4, at, w - 4.8, step * 0.32);
  put(pot, d);
};

const mega: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const base = Math.min(26, h * 0.26);
  const roof = one(['roof1', 'roof2', 'roof3'] as const);
  put('shadow', box(x + 5, y + 6, w, h));
  put('wall2', box(x, y + h - base, w, base));
  put(roof, box(x, y, w, h - base));
  slits(plot, x, y + h - base, w, base, 6);
  // Another one on top, off to one side, because somebody was told to.
  let [ax, ay, aw, ah] = [x + w * (0.08 + r() * 0.2), y + h * 0.05, w * (0.4 + r() * 0.24), h * 0.6];
  for (let tier = 0; tier < 2 && aw > 18 && ah > 22; tier++) {
    const wall = Math.min(30, ah * 0.5);
    put('shade', box(ax + 3, ay + 5, aw, ah - 1));
    put('wall', box(ax, ay + ah - wall, aw, wall));
    put(ROOFS[(ROOFS.indexOf(roof) + tier + 1) % 3] as Pot, box(ax, ay, aw, ah - wall));
    slits(plot, ax, ay + ah - wall, aw, wall, 5);
    [ax, ay, aw, ah] = [ax + aw * 0.2, ay - 1, aw * 0.5, ah * 0.6];
  }
  if (r() < 0.6) {
    const [cx, cy] = [x + w * (0.78 + r() * 0.06), y + h * 0.24];
    put('light', disc(cx, cy, Math.min(11, w * 0.12)));
    put('shade', disc(cx, cy, Math.min(6, w * 0.06)));
  }
  let vents = '';
  for (let i = 0; i < 3; i++) vents += box(x + w * 0.72 + i * 6, y + (h - base) * 0.7, 3.4, 7);
  put('shade', vents);
};

const slab: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const wall = h * (0.5 + r() * 0.2);
  put('shadow', box(x + 4, y + 5, w, h));
  put(r() < 0.5 ? 'wall' : 'wall2', box(x, y + h - wall, w, wall));
  put(one(['roof1', 'roof2', 'roof3'] as const), box(x, y, w, h - wall));
  slits(plot, x, y + h - wall, w, wall, 5.4);
  put('shade', box(x + w * 0.44, y + h - wall, 3, wall));
  put('light', box(x + 2, y + 2, w - 4, 2));
};

const neon: Build = (plot) => {
  slab(plot);
  const { x, y, w, h, put, r, one } = plot;
  const glow = one(['glow1', 'glow2', 'glow3'] as const);
  if (r() < 0.6) put(glow, box(x + 2, y + h * 0.5, w - 4, 3.4));
  if (r() < 0.6) put(glow, box(x + (r() < 0.5 ? 2 : w - 6), y + h * 0.42, 4, h * 0.46));
  if (r() < 0.3) put(one(['glow1', 'glow2'] as const), disc(x + w / 2, y + h * 0.24, Math.min(6, w * 0.18)));
};

const works: Build = ({ x, y, w, h, put, r }) => {
  const wall = h * 0.3;
  put('shadow', box(x + 4, y + 5, w, h));
  put('wall2', box(x, y + h - wall, w, wall));
  put(r() < 0.6 ? 'roof4' : 'roof5', box(x, y, w, h - wall));
  let ribs = '';
  for (let at = x + 4; at < x + w - 4; at += 9) ribs += box(at, y, 2, h - wall);
  put('shade', ribs);
  // Tanks, and a chimney or two.
  const many = Math.floor(w / 26);
  for (let i = 0; i < many; i++) {
    const [cx, cy, size] = [x + 14 + i * 26, y + h * 0.3, 7 + r() * 3];
    put('shade', disc(cx + 2, cy + 3, size));
    put(r() < 0.5 ? 'wall' : 'roof1', disc(cx, cy, size));
    put('light', disc(cx - size * 0.25, cy - size * 0.25, size * 0.45));
  }
  put('wall', box(x + w - 11, y + h * 0.1, 6, h * 0.62));
  put('glow3', box(x + w - 11, y + h * 0.1, 6, 3));
};

const pod: Build = ({ x, y, w, h, put, r }) => {
  const size = Math.min(w, h) / 2;
  put('shadow', disc(x + size + 2, y + size + 3, size));
  put(r() < 0.6 ? 'roof5' : 'wall', disc(x + size, y + size, size));
  put('light', disc(x + size * 0.75, y + size * 0.7, size * 0.5));
  put('shade', box(x + size - 2, y + size * 1.4, 4, size * 0.6));
};

const wreck: Build = ({ x, y, w, h, put, r }) => {
  put('shadow', box(x + 1.5, y + 2, w, h * 0.6));
  put(r() < 0.5 ? 'roof4' : 'wall2', poly(x, y + h * 0.3, x + w * 0.3, y, x + w * 0.8, y + h * 0.1, x + w, y + h * 0.5, x + w * 0.9, y + h * 0.7, x, y + h * 0.7));
  put('shade', `${disc(x + w * 0.24, y + h * 0.72, h * 0.14)}${disc(x + w * 0.76, y + h * 0.72, h * 0.14)}`);
};

/* Fantasy City: everything from the front, and nothing quite upright. */

const cottage: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const roof = h * (0.5 + r() * 0.1);
  const lean = (r() - 0.5) * 3;
  const pitch = w * (0.16 + r() * 0.16);
  put('shadow', box(x + 1.6, y + h * 0.4, w, h * 0.6 + 2));
  put(r() < 0.6 ? 'wall' : 'wall2', poly(x + 1.4, y + roof - 1, x + w - 1.4, y + roof - 1, x + w - 1, y + h, x + 1, y + h));
  put(one(ROOFS.slice(0, 4)), poly(x - 0.8, y + roof, x + pitch + lean, y, x + w - pitch + lean, y + (r() - 0.5) * 2, x + w + 0.8, y + roof));
  put('light', poly(x - 0.8, y + roof, x + pitch + lean, y, x + pitch + lean + 3, y, x + w * 0.3, y + roof));
  if (r() < 0.5) put('shade', box(x + w * 0.64, y + 0.5, 2.8, roof * 0.6));
  put('glass', `${box(x + w * 0.2, y + roof + (h - roof) * 0.24, w * 0.18, (h - roof) * 0.36)}${box(x + w * 0.62, y + roof + (h - roof) * 0.24, w * 0.18, (h - roof) * 0.36)}`);
  put('shade', box(x + w * 0.42, y + h - (h - roof) * 0.56, w * 0.15, (h - roof) * 0.56));
};

const turret: Build = ({ x, y, w, h, put, r, one }) => {
  const roof = h * 0.46;
  const lean = (r() - 0.5) * 4;
  put('shadow', box(x + 1.6, y + h * 0.5, w, h * 0.5 + 2));
  put('wall2', poly(x + 1.6, y + roof - 1, x + w - 1.6, y + roof - 1, x + w - 0.8, y + h, x + 0.8, y + h));
  put(one(['roof1', 'roof2', 'roof3'] as const), poly(x - 0.8, y + roof, x + w / 2 + lean, y, x + w + 0.8, y + roof));
  put('light', poly(x - 0.8, y + roof, x + w / 2 + lean, y, x + w * 0.36, y + roof));
  put(r() < 0.4 ? 'glow1' : 'glass', box(x + w * 0.36, y + roof + 3, w * 0.28, 5));
  put('shade', box(x + w * 0.34, y + h - 6, w * 0.32, 6));
};

const hall: Build = ({ x, y, w, h, put, r, one }) => {
  const roof = h * 0.5;
  const tint = one(ROOFS.slice(0, 4));
  put('shadow', box(x + 2, y + h * 0.4, w, h * 0.6 + 2));
  put('wall', box(x + 1, y + roof - 1, w - 2, h - roof + 1));
  put(tint, box(x - 1, y + roof * 0.34, w + 2, roof * 0.7));
  let [gables, lights, panes] = ['', '', ''];
  const many = Math.max(2, Math.round(w / 15));
  for (let i = 0; i < many; i++) {
    const at = x + (w / many) * i;
    gables += poly(at, y + roof, at + w / many / 2, y + (r() - 0.5) * 2, at + w / many, y + roof);
    lights += poly(at, y + roof, at + w / many / 2, y, at + w / many / 2, y + roof);
    panes += box(at + w / many / 2 - 2, y + roof + 3, 4, (h - roof) * 0.44);
  }
  put(tint, gables);
  put('light', lights);
  put('glass', panes);
  put('shade', box(x + w / 2 - 3, y + h - 8, 6, 8));
};

const stall: Build = ({ x, y, w, h, put, one }) => {
  const tint = one(['roof1', 'roof2', 'roof3', 'roof4', 'glow1', 'glow2'] as const);
  put('shadow', box(x + 1, y + h * 0.4, w, h * 0.6 + 1));
  put('wall', box(x + 1, y + h * 0.5, w - 2, h * 0.5));
  put('wall', box(x - 0.6, y, w + 1.2, h * 0.56));
  let d = '';
  for (let i = 0; i < 3; i++) d += box(x - 0.6 + ((w + 1.2) / 6) * (i * 2), y, (w + 1.2) / 6, h * 0.56);
  put(tint, d);
  put('shade', box(x + 1, y + h * 0.56, w - 2, 1.6));
};

const grave: Build = ({ x, y, w, h, put, r }) => {
  const lean = (r() - 0.5) * 2.6;
  put('shadow', box(x + 1, y + h - 2, w, 2.4));
  put(r() < 0.5 ? 'wall2' : 'roof5', poly(x, y + h, x + lean, y + 2.4, x + w * 0.25 + lean, y, x + w * 0.75 + lean, y, x + w + lean, y + 2.4, x + w, y + h));
};

const tree: Build = ({ x, y, w, put, r }) => {
  const size = w / 2;
  put('shadow', disc(x + size + 1, y + size + 2, size));
  put('tree', disc(x + size, y + size, size));
  if (r() < 0.7) put('tree2', disc(x + size * 0.8, y + size * 0.75, size * 0.5));
};

const fir: Build = ({ x, y, w, h, put }) => {
  put('shadow', box(x + 2, y + h - 2, w, 3));
  put('tree', poly(x, y + h, x + w / 2, y, x + w, y + h));
  put('tree2', poly(x, y + h, x + w / 2, y, x + w * 0.42, y + h));
};

/* Eldritch City: from the front, and a bit wider at the top than anybody would build it. */

const gambrel: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const roof = h * (0.44 + r() * 0.08);
  const [mid, lean] = [x + w / 2, (r() - 0.5) * 2.4];
  put('shadow', box(x + 1.8, y + h * 0.5, w - 1, h * 0.5 + 2));
  put(r() < 0.6 ? 'wall' : 'wall2', poly(x, y + roof - 1, x + w, y + roof - 1, x + w - 2, y + h, x + 2, y + h));
  put(one(ROOFS.slice(0, 4)), poly(x - 1, y + roof, x + w * 0.14, y + roof * 0.42, mid + lean, y, x + w * 0.86, y + roof * 0.42, x + w + 1, y + roof));
  put('light', poly(x - 1, y + roof, x + w * 0.14, y + roof * 0.42, mid + lean, y, mid, y + roof));
  put(r() < 0.24 ? 'glow1' : 'glass', disc(mid, y + roof * 0.7, Math.min(3, w * 0.13)));
  windows(plot, x + 2, y + roof + 1.5, w - 4, (h - roof) * 0.5, w > 22 ? 3 : 2, 1);
  put('shade', box(mid - 2, y + h - (h - roof) * 0.44, 4, (h - roof) * 0.44));
};

/** Three sides of a box, and it's up to you which way up. */
const folded: Build = ({ x, y, w, h, put, r, one }) => {
  const [mid, dip] = [x + w / 2, Math.min(w * 0.27, h * 0.24)];
  const tint = one(ROOFS.slice(0, 4));
  put('shadow', poly(x + 2, y + h - dip + 3, mid + 2, y + h - dip * 2 + 3, x + w + 2, y + h - dip + 3, mid + 2, y + h + 3));
  if (r() < 0.55) {
    put('wall', poly(x, y + dip, mid, y + dip * 2, mid, y + h, x, y + h - dip));
    put('wall2', poly(x + w, y + dip, mid, y + dip * 2, mid, y + h, x + w, y + h - dip));
    put(tint, poly(x, y + dip, mid, y, x + w, y + dip, mid, y + dip * 2));
  } else {
    put('wall', poly(x, y + dip, mid, y, mid, y + h - dip * 2, x, y + h - dip));
    put('wall2', poly(x + w, y + dip, mid, y, mid, y + h - dip * 2, x + w, y + h - dip));
    put(tint, poly(x, y + h - dip, mid, y + h - dip * 2, x + w, y + h - dip, mid, y + h));
  }
  // Stairs up one side, whichever side that is.
  const [step, rise] = [w * 0.1, h * 0.09];
  let d = '';
  for (let i = 0; i < 4; i++) d += box(x + 2 + step * i, y + h * 0.66 - rise * i, step, rise * 0.55);
  put('shade', d);
  put(r() < 0.3 ? 'glow1' : 'glass', box(x + w * 0.64, y + h * 0.42, w * 0.16, h * 0.15));
};

const bureau: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const [top, foot] = [h * 0.2, 5];
  put('shadow', box(x + 2, y + h * 0.4, w, h * 0.6 + 3));
  put(r() < 0.5 ? 'wall' : 'wall2', box(x + 1, y + top - 1, w - 2, h - top + 1));
  put(one(['roof1', 'roof2', 'roof5'] as const), poly(x + w * 0.12, y, x + w * 0.88, y, x + w + 1, y + top, x - 1, y + top));
  put('light', box(x, y + top, w, 2.4));
  const many = Math.max(2, Math.round(w / 9));
  let d = '';
  for (let i = 0; i <= many; i++) d += box(x + 1.6 + ((w - 5.4) / many) * i, y + top + 3, 2.2, h - top - foot - 3);
  put('light', d);
  windows(plot, x + 2, y + top + 4, w - 4, h - top - foot - 5, many, Math.max(2, Math.round(h / 13)));
  // Somebody's working late on the one you asked about.
  if (r() < 0.3) put('glow1', box(x + w * 0.5 - 2, y + top * 0.36, 4, top * 0.5));
  put('shade', box(x, y + h - foot, w, foot));
};

/** Every one of them's the same. They were asked to be. */
const same: Build = ({ x, y, h, put }) => {
  const [w, roof] = [16, 10];
  const foot = y + h;
  const top = foot - 22;
  put('shadow', box(x + 1.6, top + 11, w, 13));
  put('wall', box(x + 1, top + roof - 1, w - 2, 22 - roof + 1));
  put('roof5', poly(x - 1, top + roof, x + w / 2, top, x + w + 1, top + roof));
  put('light', poly(x - 1, top + roof, x + w / 2, top, x + w / 2, top + roof));
  put('glass', `${box(x + 2.6, foot - 9.4, 3.6, 3.6)}${box(x + 9.8, foot - 9.4, 3.6, 3.6)}`);
  put('shade', box(x + 6.7, foot - 6.4, 2.6, 6.4));
};

const stilts: Build = (plot) => {
  const { x, y, w, h, put, r, one } = plot;
  const [roof, legs] = [h * 0.36, h * 0.24];
  const floor = y + h - legs;
  put('ground', box(x - 1, y + h - 4, w + 2, 5));
  let d = '';
  for (const at of [0.1, 0.46, 0.82]) d += box(x + w * at, floor - 1, 2.2, legs);
  put('shade', d);
  put(r() < 0.5 ? 'wall' : 'wall2', box(x + 1, y + roof - 1, w - 2, h - roof - legs + 1));
  put(one(['roof2', 'roof3', 'roof4'] as const), poly(x - 1.4, y + roof, x + w * 0.2, y + 1, x + w * 0.8, y, x + w + 1.4, y + roof));
  put('light', poly(x - 1.4, y + roof, x + w * 0.2, y + 1, x + w * 0.5, y + 0.6, x + w * 0.44, y + roof));
  windows(plot, x + 2, y + roof + 1.4, w - 4, h - roof - legs - 3, w > 22 ? 3 : 2, 1, r() < 0.2 ? 'glow2' : 'glass');
};

const shell: Build = ({ x, y, w, h, put, r, one }) => {
  const [mid, half] = [x + w / 2, w / 2];
  const base = y + h;
  const spring = base - Math.max(5, h - half);
  const dome = (a: number, b: number) => `M${n(a)} ${n(spring)}a${n((b - a) / 2)} ${n(half)} 0 0 1 ${n(b - a)} 0z`;
  put('shadow', box(x + 1.6, spring + 2, w, base - spring));
  put('wall', box(x + 1, spring - 1, w - 2, base - spring + 1));
  put(one(['roof1', 'roof2', 'roof3'] as const), dome(x, x + w));
  put('light', dome(x + w * 0.1, mid));
  put('shade', `${box(mid - 0.7, spring - half * 0.96, 1.4, half * 0.9)}${box(mid - 2.4, base - 6, 4.8, 6)}`);
  put(r() < 0.34 ? 'glow1' : 'glass', `${disc(x + w * 0.24, spring + 3.4, 1.9)}${disc(x + w * 0.76, spring + 3.4, 1.9)}`);
};

const nave: Build = ({ x, y, w, h, put, r, one }) => {
  const [mid, roof] = [x + w / 2, h * 0.48];
  put('shadow', box(x + 1.8, y + h * 0.5, w, h * 0.5 + 2));
  put('wall2', box(x + 1, y + roof - 1, w - 2, h - roof + 1));
  put(one(['roof1', 'roof2'] as const), poly(x - 1, y + roof, mid, y, x + w + 1, y + roof));
  put('light', poly(x - 1, y + roof, mid, y, mid, y + roof));
  put(r() < 0.5 ? 'glow3' : 'glass', disc(mid, y + roof * 0.74, w * 0.13));
  put('shade', poly(mid - w * 0.14, y + h, mid - w * 0.14, y + h - 7, mid, y + h - 11, mid + w * 0.14, y + h - 7, mid + w * 0.14, y + h));
};

/** A boat, upside down, with somebody's washing machine in it. */
const hull: Build = ({ x, y, w, h, put, r, one }) => {
  const keel = y + h * 0.1;
  const rim = y + h * 0.66;
  put('shadow', box(x + 2.4, rim, w, h * 0.34 + 3));
  put('wall2', box(x + 3, rim - 1, w - 6, y + h - rim + 1));
  put(one(['roof1', 'roof2', 'roof3', 'roof4'] as const), poly(x - 1, rim, x + w * 0.1, y + h * 0.3, x + w * 0.3, keel, x + w * 0.8, keel, x + w * 0.96, y + h * 0.28, x + w + 1, rim));
  put('light', `${poly(x, rim - h * 0.12, x + w * 0.05, y + h * 0.42, x + w * 0.97, y + h * 0.42, x + w, rim - h * 0.12)}${box(x + w * 0.3, keel - 1.4, w * 0.5, 2.4)}`);
  put('shade', box(x + w * (0.2 + r() * 0.4), rim + 1, w * 0.18, y + h - rim - 1));
  put('glass', box(x + w * 0.78, rim + 2.4, 4, 4));
};

/** Kelp, going by the look of it. It's a long way up from the sea. */
const kelp: Build = ({ x, y, w, h, put, r }) => {
  const foot = y + h;
  const lean = (r() - 0.5) * 5;
  put('shadow', box(x + 1, foot - 1.4, w, 2.6));
  put('tree', poly(x + w * 0.32, foot, x + w * 0.02, y + h * 0.5, x + w * 0.3 + lean, y + h * 0.06, x + w * 0.36, y + h * 0.5, x + w * 0.56, foot));
  put('tree2', poly(x + w * 0.44, foot, x + w * 0.58, y + h * 0.56, x + w * 0.86 - lean, y + h * 0.2, x + w * 0.94, y + h * 0.62, x + w * 0.66, foot));
};

/* Who gets what. */

const TOWN: Style = { gap: 3, empty: 0.06, trees: 0.5, sizes: [[[15, 24], [20, 27], house, 3], [[20, 34], [24, 34], flat, 3]] };

const STYLES: Partial<Record<DistrictId, Style>> = {
  muchHonking: { gap: 3, empty: 0.03, trees: 0.4, sizes: [[[20, 34], [30, 46], block, 3], [[22, 38], [24, 36], flat, 3], [[14, 20], [20, 26], house, 1]] },
  contraflow: { big: 0.12, gap: 4, empty: 0.06, trees: 0.6, sizes: [[[24, 40], [40, 62], block, 4], [[30, 48], [28, 40], flat, 2]] },
  oldToll: { gap: 2, empty: 0.05, trees: 0.5, sizes: [[[12, 19], [17, 24], house, 5], [[20, 28], [20, 28], flat, 1]] },
  extraTime: { gap: 5, empty: 0.03, trees: 0.4, sizes: [[[42, 84], [18, 22], terrace, 6], [[21, 42], [18, 22], terrace, 3], [[14, 20], [18, 22], house, 1]] },
  laybyOnSea: { gap: 4, empty: 0.12, trees: 0.4, sizes: [[[32, 54], [19, 24], terrace, 2], [[14, 20], [20, 26], house, 3], [[22, 34], [26, 34], flat, 1]] },
  upperIdling: { gap: 7, empty: 0.34, trees: 0.5, sizes: [[[28, 48], [24, 34], flat, 2], [[40, 64], [26, 38], carPark, 1], [[16, 22], [20, 26], house, 2]] },
  hardShoulder: { big: 0.3, gap: 6, empty: 0.1, trees: 0.2, sizes: [[[46, 84], [36, 54], shed, 3], [[44, 74], [28, 40], carPark, 1], [[24, 36], [24, 32], flat, 2], [[14, 20], [20, 26], house, 1]] },
  culDeSac: { gap: 8, empty: 0.26, trees: 0.9, sizes: [[[15, 21], [20, 25], house, 1]] },

  dueProcess: { big: 0.7, gap: 8, empty: 0.08, trees: 0, sizes: [[[66, 100], [70, 120], mega, 3], [[26, 44], [46, 72], slab, 3], [[16, 26], [30, 44], slab, 2]] },
  synergyHeights: { big: 0.5, gap: 8, empty: 0.06, trees: 0, sizes: [[[50, 84], [80, 130], mega, 2], [[24, 40], [60, 96], slab, 4], [[16, 26], [34, 50], slab, 2]] },
  dryDock: { gap: 10, empty: 0.42, trees: 0, sizes: [[[40, 70], [40, 60], works, 1], [[22, 34], [30, 44], slab, 2], [[14, 22], [14, 22], pod, 2]] },
  upsell: { big: 0.5, gap: 6, empty: 0.03, trees: 0, sizes: [[[40, 70], [56, 90], neon, 2], [[20, 34], [40, 70], neon, 5], [[14, 20], [26, 40], neon, 3]] },
  standardLiving: { big: 0.9, gap: 8, empty: 0.03, trees: 0, sizes: [[[60, 94], [70, 110], mega, 4], [[24, 40], [44, 70], slab, 2], [[16, 24], [30, 44], slab, 2]] },
  underneath: { big: 0.4, gap: 6, empty: 0.06, trees: 0, sizes: [[[40, 72], [50, 84], mega, 2], [[22, 36], [40, 60], neon, 3], [[14, 22], [28, 40], slab, 3]] },
  output: { big: 0.6, gap: 7, empty: 0.06, trees: 0, sizes: [[[56, 90], [46, 74], works, 3], [[30, 46], [36, 54], works, 3], [[14, 24], [26, 40], slab, 2]] },
  outOfScope: { gap: 16, empty: 0.72, trees: 0, sizes: [[[14, 26], [14, 26], pod, 2], [[18, 28], [12, 18], wreck, 2]] },

  quibbleHill: { gap: 3, empty: 0.08, trees: 0.6, sizes: [[[28, 44], [30, 40], hall, 2], [[14, 20], [24, 32], cottage, 4], [[10, 13], [34, 44], turret, 1]] },
  misspell: { gap: 3, empty: 0.08, trees: 0.5, sizes: [[[10, 14], [34, 50], turret, 4], [[14, 21], [24, 32], cottage, 4], [[28, 40], [30, 40], hall, 1]] },
  underbridge: { gap: 4, empty: 0.16, trees: 0.6, sizes: [[[14, 21], [23, 30], cottage, 5], [[26, 38], [26, 34], hall, 1]] },
  littleDues: { big: 0.1, gap: 2, empty: 0.04, trees: 0.4, sizes: [[[28, 46], [30, 40], hall, 3], [[13, 19], [23, 31], cottage, 5]] },
  gravely: { gap: 6, empty: 0.3, trees: 0.5, sizes: [[[6, 8], [8, 11], grave, 7], [[14, 19], [22, 29], cottage, 2]] },
  edgewise: { gap: 5, empty: 0.24, trees: 1, sizes: [[[14, 20], [22, 30], cottage, 2], [[12, 18], [22, 32], fir, 3]] },
  theShuffle: { gap: 3, empty: 0.06, trees: 0.2, sizes: [[[16, 22], [16, 21], stall, 3], [[14, 20], [23, 30], cottage, 5], [[26, 36], [28, 36], hall, 1]] },
  lastOrders: { gap: 2, empty: 0.05, trees: 0.5, sizes: [[[14, 21], [24, 32], cottage, 5], [[28, 42], [28, 38], hall, 2]] },

  oldMarket: { gap: 2, empty: 0.03, trees: 0.4, sizes: [[[13, 19], [24, 33], gambrel, 6], [[16, 22], [16, 21], stall, 1], [[18, 24], [22, 28], shell, 1]] },
  unusualAffairs: { big: 0.3, gap: 5, empty: 0.05, trees: 0.4, sizes: [[[30, 46], [38, 58], bureau, 4], [[20, 28], [32, 44], bureau, 3], [[15, 20], [26, 34], gambrel, 1]] },
  folded: { gap: 4, empty: 0.05, trees: 0.4, sizes: [[[20, 28], [30, 42], folded, 5], [[15, 20], [24, 32], folded, 3], [[14, 19], [26, 34], gambrel, 1]] },
  university: { gap: 4, empty: 0.14, trees: 0.9, sizes: [[[26, 38], [32, 42], gambrel, 3], [[15, 21], [26, 34], gambrel, 3], [[20, 28], [24, 32], shell, 1]] },
  ordinary: { gap: 7, empty: 0.1, trees: 0.4, sizes: [[[16, 16], [22, 22], same, 1]] },
  drownedHarbour: { gap: 4, empty: 0.12, trees: 0.3, sizes: [[[30, 48], [24, 32], hull, 3], [[20, 28], [22, 28], hull, 2], [[14, 20], [26, 34], gambrel, 2]] },
  lowTide: { gap: 5, empty: 0.12, trees: 0.6, sizes: [[[16, 23], [24, 31], stilts, 5], [[28, 38], [26, 32], stilts, 2], [[17, 24], [22, 28], shell, 2]] },
  sunkenCathedral: { gap: 3, empty: 0.12, trees: 0.6, sizes: [[[16, 23], [28, 38], nave, 4], [[17, 24], [22, 28], shell, 2]] },
};

/** What grows where nothing's built. */
const WILD: Record<CityId, Build> = { normal: tree, future: pod, fantasy: tree, eldritch: kelp };

/** Rooms for the landmarks, as a share of the size they're drawn at. */
export const LANDMARK_ROOM = { half: 46, above: 82, below: 9 };

/** Where a line straight across at this height goes in and out of a shape, from left to right. */
function shoresAt(y: number, shape: readonly Point[]): number[] {
  const at: number[] = [];
  shape.forEach((a, i) => {
    const b = shape[(i + 1) % shape.length] as Point;
    if (a.y > y !== b.y > y) at.push(((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x);
  });
  return at.sort((one, other) => one - other);
}

export const inside = ({ x, y }: Point, shape: readonly Point[]): boolean => shoresAt(y, shape).filter((shore) => x < shore).length % 2 === 1;

/** Which squares of the map have something in them already. */
function taken(city: City): Uint8Array {
  const grid = new Uint8Array(ACROSS * ACROSS);
  const spread = (a: Point, b: Point, reach: number) => {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const long = dx * dx + dy * dy || 1;
    const low = (value: number) => Math.max(0, Math.floor((value - reach - FROM) / CELL));
    const high = (value: number) => Math.min(ACROSS - 1, Math.ceil((value + reach - FROM) / CELL));
    for (let row = low(Math.min(a.y, b.y)); row <= high(Math.max(a.y, b.y)); row++) {
      for (let col = low(Math.min(a.x, b.x)); col <= high(Math.max(a.x, b.x)); col++) {
        const [x, y] = [FROM + (col + 0.5) * CELL, FROM + (row + 0.5) * CELL];
        const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / long));
        if ((x - a.x - dx * t) ** 2 + (y - a.y - dy * t) ** 2 < reach * reach) grid[row * ACROSS + col] = 1;
      }
    }
  };
  const widths = WIDTHS[city.id];
  const kerb = city.id === 'future' ? 7 : 5;
  for (const road of city.roads) {
    // What's underneath doesn't take up any room.
    if (road.tunnel || road.level < 0 || road.kind === 'ferry') continue;
    spread(city.node(road.a), city.node(road.b), widths[road.kind] / 2 + kerb);
  }
  for (const stub of city.stubs) spread(stub.from, stub.to, widths[stub.kind] / 2 + kerb);
  for (let i = 1; i < city.river.length; i++) spread(city.river[i - 1] as Point, city.river[i] as Point, city.plan.riverWidth / 2 + 9);
  for (const { at: [x, y] } of city.plan.landmarks) {
    const { half, above, below } = LANDMARK_ROOM;
    for (let row = Math.floor((y - above - FROM) / CELL); row <= (y + below - FROM) / CELL; row++) {
      for (let col = Math.floor((x - half - FROM) / CELL); col <= (x + half - FROM) / CELL; col++) grid[row * ACROSS + col] = 1;
    }
  }
  const cell = (at: number) => Math.max(0, Math.min(ACROSS, Math.floor((at - FROM) / CELL)));
  for (const { x, y, rx, ry } of city.plan.parks) {
    for (let row = cell(y - ry - 6); row < cell(y + ry + 6 + CELL); row++) {
      const down = ((FROM + (row + 0.5) * CELL - y) / (ry + 6)) ** 2;
      for (let col = cell(x - rx - 6); col < cell(x + rx + 6 + CELL); col++) if (((FROM + (col + 0.5) * CELL - x) / (rx + 6)) ** 2 + down < 1) grid[row * ACROSS + col] = 1;
    }
  }
  // The sea's done a row at a time: it starts at one shore and stops at the next.
  for (let row = 0; row < ACROSS; row++) {
    const shores = shoresAt(FROM + (row + 0.5) * CELL, city.sea);
    for (let i = 0; i < shores.length; i += 2) {
      for (let col = cell((shores[i] as number) - CELL); col < ACROSS; col++) {
        const x = FROM + (col + 0.5) * CELL;
        if (x >= (shores[i + 1] as number)) break;
        if (x >= (shores[i] as number)) grid[row * ACROSS + col] = 1;
      }
    }
  }
  return grid;
}

/** How many rows of the city get done at a time. */
const ROWS = 16;

/** It takes a while, so it stops for breath every few rows, in case there's something else to do. */
function* build(city: City): Generator<void, Tile[]> {
  const grid = taken(city);
  const rng: Rng = { rng: 41 };
  const r = () => random(rng);
  const between = ([low, high]: readonly [number, number]) => low + (high - low) * r();
  const one = <T>(of: readonly T[]): T => of[Math.floor(r() * of.length)] as T;
  const tiles = new Map<string, Map<Pot, string>>();
  const boxes = new Map<string, Box>();

  const free = (col: number, row: number, wide: number, tall: number): boolean => {
    if (col + wide > ACROSS || row + tall > ACROSS) return false;
    for (let y = row; y < row + tall; y++) for (let x = col; x < col + wide; x++) if (grid[y * ACROSS + x]) return false;
    return true;
  };
  const fill = (col: number, row: number, wide: number, tall: number) => {
    for (let y = row; y < Math.min(ACROSS, row + tall); y++) for (let x = col; x < Math.min(ACROSS, col + wide); x++) grid[y * ACROSS + x] = 1;
  };
  const raise = (x: number, y: number, w: number, h: number, how: Build) => {
    const key = `${Math.floor((x - FROM) / TILE)} ${Math.floor((y - FROM) / TILE)}`;
    const tile = tiles.get(key) ?? new Map<Pot, string>();
    tiles.set(key, tile);
    const box = boxes.get(key) ?? { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
    boxes.set(key, {
      left: Math.min(box.left, x - EAVES),
      right: Math.max(box.right, x + w + EAVES),
      top: Math.min(box.top, y - EAVES),
      bottom: Math.max(box.bottom, y + h + EAVES),
    });
    how({ x, y, w, h, r, one, put: (pot, d) => tile.set(pot, (tile.get(pot) ?? '') + d) });
  };

  /** What's built here. The first half asks for the same places as the second. */
  const styles: Style[] = [];
  const styleAt = (col: number, row: number): Style => (styles[row * ACROSS + col] ??= STYLES[city.districtAt({ x: FROM + col * CELL, y: FROM + row * CELL })] ?? TOWN);

  yield;
  // The biggest things first, wherever there's room for one, or they'd never get in.
  for (let row = 0; row < ACROSS; row++) {
    if (row % ROWS === 0) yield;
    for (let col = 0; col < ACROSS; col++) {
      if (grid[row * ACROSS + col]) continue;
      const { sizes, gap, big = 0 } = styleAt(col, row);
      const size = sizes[0];
      if (big === 0 || !size) continue;
      const w = between(size[0]);
      const h = between(size[1]);
      const wide = Math.ceil((w + gap) / CELL);
      const tall = Math.ceil((h + gap) / CELL);
      if (!free(col, row, wide, tall)) continue;
      if (r() > big) {
        // Leave this bit for something smaller.
        col += Math.floor(wide / 2);
        continue;
      }
      raise(FROM + col * CELL + gap / 2, FROM + row * CELL + gap / 2, w, h, size[2]);
      fill(col, row, wide, tall);
    }
  }
  for (let row = 0; row < ACROSS; row++) {
    if (row % ROWS === 0) yield;
    for (let col = 0; col < ACROSS; col++) {
      if (grid[row * ACROSS + col]) continue;
      const x = FROM + col * CELL;
      const y = FROM + row * CELL;
      const { sizes, gap, empty, trees } = styleAt(col, row);
      if (r() < empty) {
        const size = 9 + r() * 8;
        const cells = Math.ceil((size + 3) / CELL);
        if (r() < trees && free(col, row, cells, cells)) raise(x, y, size, size, WILD[city.id]);
        fill(col, row, cells, cells);
        continue;
      }
      // A favourite first, then whatever will go in.
      let pick = r() * sizes.reduce((sum, [, , , often]) => sum + often, 0);
      const first = Math.max(0, sizes.findIndex(([, , , often]) => (pick -= often) < 0));
      for (let i = -1; i < sizes.length; i++) {
        const [across, down, how] = sizes[i < 0 ? first : i] as Style['sizes'][number];
        const w = i < 0 ? between(across) : across[0];
        const h = i < 0 ? between(down) : down[0];
        const wide = Math.ceil((w + gap) / CELL);
        const tall = Math.ceil((h + gap) / CELL);
        if (!free(col, row, wide, tall)) continue;
        raise(x + gap / 2, y + gap / 2, w, h, how);
        fill(col, row, wide, tall);
        break;
      }
    }
  }
  yield;
  plant(city, raise, r);

  return [...tiles].map(([key, pots]) => ({
    key,
    box: boxes.get(key) as Box,
    shapes: ORDER.filter((pot) => pots.has(pot)).map((pot) => ({ pot, d: pots.get(pot) as string, fine: FINE.has(pot) })),
  }));
}

/** Trees for the parks, and rather more of them for the forest. */
function plant(city: City, raise: (x: number, y: number, w: number, h: number, how: Build) => void, r: () => number): void {
  const widths = WIDTHS[city.id];
  const streets = [...city.roads.map(({ a, b, kind }) => ({ from: city.node(a) as Point, to: city.node(b) as Point, kind })), ...city.stubs];
  const clear = ({ x, y }: Point, room: number) =>
    streets.every(({ from, to, kind }) => {
      const [dx, dy] = [to.x - from.x, to.y - from.y];
      const t = Math.max(0, Math.min(1, ((x - from.x) * dx + (y - from.y) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(x - from.x - dx * t, y - from.y - dy * t) > widths[kind] / 2 + room;
    });
  for (const park of city.plan.parks) {
    const forest = city.id === 'fantasy';
    const [step, how] = forest ? [21, fir] : [27, tree];
    for (let y = park.y - park.ry; y < park.y + park.ry; y += step * 0.8) {
      for (let x = park.x - park.rx; x < Math.min(TO - 90, park.x + park.rx); x += step) {
        const p = { x: x + (r() - 0.5) * step, y: y + (r() - 0.5) * step };
        const size = 10 + r() * 9;
        const near = ((p.x - park.x) / (park.rx - 9)) ** 2 + ((p.y - park.y) / (park.ry - 9)) ** 2;
        const taken = city.plan.landmarks.some(({ at: [lx, ly] }) => Math.abs(p.x - lx) < 52 && p.y > ly - 92 && p.y < ly + 26);
        if (near > 1 || taken || r() > (forest ? 0.94 : 0.5) || !clear(p, size * 0.6)) continue;
        if (forest) raise(p.x - size * 0.6, p.y - size, size * 1.2, size * 1.9, how);
        else raise(p.x - size / 2, p.y - size / 2, size, size, how);
      }
    }
  }
}

const built = new Map<CityId, Tile[]>();
const sites = new Map<CityId, ReturnType<typeof build>>();

/** Puts up a few more of a city's buildings, and says whether that's all of them. */
export function buildSome(city: City): boolean {
  if (built.has(city.id)) return true;
  const site = sites.get(city.id) ?? build(city);
  sites.set(city.id, site);
  const { done, value } = site.next();
  if (!done) return false;
  built.set(city.id, value);
  sites.delete(city.id);
  return true;
}

/** All of them, and whatever isn't there yet goes up now. */
export function buildingsOf(city: City): readonly Tile[] {
  while (!buildSome(city));
  return built.get(city.id) as Tile[];
}
