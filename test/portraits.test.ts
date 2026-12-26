import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Face } from '../src/art/portraits.tsx';
import { DRIVERS } from '../src/content/drivers.ts';

/**
 * A driver is drawn on the colour of their car, so whatever they've got on has to be told from it. This looks at their
 * top half's clothes, which is the first filled path that starts along the bottom of the board. It can't see hats or
 * hair, so look at those in `/gallery.html?only=portraits`.
 */
const palette = readFileSync(new URL('../src/styles/palette.css', import.meta.url), 'utf8');

/** How far apart two colours look, in CIELAB. About 2 is only just different. */
const APART = 13;

/** Ruts is meant to be a shape in the dark, in front of his bars. */
const MEANT = ['grit'];

const paint = (colour: string): string => {
  const name = /^var\(--([\w-]+)\)$/.exec(colour)?.[1];
  return name ? paint(new RegExp(`--${name}:\\s*([^;]+);`).exec(palette)?.[1] ?? '') : colour;
};

function lab(colour: string): [number, number, number] {
  const full = colour.length === 4 ? colour.replace(/[0-9a-f]/gi, '$&$&') : colour;
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => {
    const part = parseInt(full.slice(at, at + 2), 16) / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047);
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b);
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

function clothesOf(markup: string): string | undefined {
  for (const [path] of markup.matchAll(/<path [^>]*>/g)) {
    const start = / d="M\s*-?[\d.]+[ ,]+([\d.]+)/.exec(path)?.[1];
    const fill = / fill="([^"]+)"/.exec(path)?.[1];
    if (Number(start) >= 110 && fill && fill !== 'none') return fill;
  }
}

describe('the portraits', () => {
  const dressed = DRIVERS.flatMap((d) => {
    const fill = clothesOf(renderToStaticMarkup(createElement(Face, { id: d.id, mood: 'calm' })));
    return fill && !MEANT.includes(d.id) ? [{ id: d.id, fill: paint(fill), car: d.car }] : [];
  });

  it('have clothes to look at, nearly all of them', () => {
    expect(dressed.length).toBeGreaterThan(DRIVERS.length * 0.8);
  });

  it.each(dressed)('show what $id has got on against the colour of their car', ({ fill, car }) => {
    const [from, to] = [lab(fill), lab(car)];
    expect(Math.hypot(from[0] - to[0], from[1] - to[1], from[2] - to[2]), `${fill} on ${car}`).toBeGreaterThanOrEqual(APART);
  });
});
