import { beforeAll, describe, expect, it, vi } from 'vitest';
import { lot, onMap, onScreen, type Scene, trail, walk } from '../src/fx/ground.ts';
import { OUTSIDE } from '../src/fx/outside.ts';
import { CONDITION_LIST, CONDITIONS } from '../src/content/conditions.ts';
import { type CityNode, cityOf, type Point, roadId } from '../src/game/city.ts';
import { keyOf, type Trouble, troubleOf } from '../src/game/trouble.ts';

// There's no canvas here, so this is about whether what it's asked to draw makes sense.
vi.mock('../src/art/bits.ts', async (original) => ({ ...(await original<object>()), stamp: () => ({}) }));

/** Everything, everywhere it can be. */
const going = CONDITION_LIST.flatMap(({ id, sites = [undefined] }) => sites.map((site, i) => ({ id, ...(site && { site: i }) })));
const city = cityOf('normal');
let drawn = 0;

/** Real ones say nothing about a number that isn't one, and fall over at a circle smaller than nothing. */
function check(name: string, args: unknown[]): void {
  if (args.some((arg) => typeof arg === 'number' && !Number.isFinite(arg))) throw new Error(`${name}(${args.join()})`);
  if (name === 'arc' && Number(args[2]) < 0) throw new Error(`${name}(${args.join()})`);
  if (name === 'ellipse' && (Number(args[2]) < 0 || Number(args[3]) < 0)) throw new Error(`${name}(${args.join()})`);
  if (['drawImage', 'fill', 'stroke', 'fillRect'].includes(name)) drawn += 1;
}

const pen = () =>
  new Proxy({} as Record<string, unknown>, {
    get: (own, name: string) => own[name] ?? ((...args: unknown[]) => check(name, args)),
    set: (own, name: string, value) => {
      check(name, [value]);
      own[name] = value;
      return true;
    },
  });

beforeAll(() => {
  vi.stubGlobal('Path2D', function Path2D() {
    return pen();
  });
  // The fog paints on two of its own first.
  vi.stubGlobal('document', { createElement: () => ({ width: 0, height: 0, getContext: pen }) });
});

/** Looking at this spot from this far up. */
function scene(focus: Point, scale: number, now: number, since: number, heading: number | null, pin?: Point): Scene {
  const [width, height] = [390, 300];
  const camera = { x: width / 2 - focus.x * scale, y: height / 2 - focus.y * scale, scale };
  return { context: pen() as unknown as CanvasRenderingContext2D, width, height, sharp: 2, camera, color: (name) => name, since, now, focus, pin, heading };
}

describe('what’s going on outside', () => {
  it.each(going.map((item) => [keyOf(item), item] as const))('%s can be seen, from close up and from far away, driving and not', (_, item) => {
    const where = cityOf(CONDITIONS[item.id].city);
    const site = CONDITIONS[item.id].sites?.[item.site ?? 0];
    const way = trail(where, [[60, 600], ...(site ? [site.at] : []), [1060, 760], [560, 60]]);
    for (const scale of [0.15, 0.4, 0.95]) {
      const happening = OUTSIDE[item.id](where, troubleOf(item) as Trouble);
      drawn = 0;
      for (let frame = 0; frame < 300; frame++) {
        const now = frame / 20;
        const { x, y, angle } = walk(way, now * 120);
        // Stops for a bit every so often.
        const heading = frame % 200 < 150 ? (angle * 180) / Math.PI + 90 : null;
        const all = scene({ x, y }, scale, now, frame === 0 ? 0 : 1 / 20, heading, where.nodes[40]);
        happening.under?.(all);
        happening.over?.(all);
      }
      expect(drawn).toBeGreaterThan(0);
    }
  });

  it('knows where things are on the screen, and back again', () => {
    const all = scene({ x: 420, y: 810 }, 0.6, 0, 0, null);
    const there = { x: 333, y: 777 };
    expect(onMap(all, onScreen(all, there)).x).toBeCloseTo(there.x);
    expect(onMap(all, onScreen(all, there)).y).toBeCloseTo(there.y);
  });

  it('keeps everybody on real streets', () => {
    const way = trail(city, [[480, 330], [700, 400], [690, 800], [430, 780]], true);
    const joined = new Set(city.roads.map(({ a, b }) => roadId(a, b)));
    const stops = way.points as readonly CityNode[];
    for (let i = 1; i < stops.length; i++) expect(joined).toContain(roadId(stops[i - 1]?.id ?? 0, stops[i]?.id ?? 0));
    // Home again at the end of it.
    const home = { x: way.points[0]?.x, y: way.points[0]?.y };
    expect(walk(way, 0)).toMatchObject(home);
    expect(walk(way, way.long)).toMatchObject(home);
  });

  it('spreads them out, however many there are', () => {
    for (const share of [0.1, 0.25, 0.5]) {
      const taken = city.nodes.filter(({ id }) => lot(id) < share);
      expect(taken.length / city.nodes.length).toBeCloseTo(share, 1);
    }
  });
});
