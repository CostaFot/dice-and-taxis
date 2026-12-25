import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Whether what's written on something can be read, in every theme there is. Stars are the same colour as the words
 * around them (`--ink` when they're filled in and `--ink-2` when they aren't), so this goes for them as well.
 */
const css = readFileSync(new URL('../src/styles/palette.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

type Colours = Record<string, string>;

const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, names = '', body = '']) => ({
  names: names.split(',').map((name) => name.trim()),
  colours: Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value])) as Colours,
}));

/** Everything these set between them, the last one winning. */
const mixed = (...selectors: string[]): Colours =>
  Object.assign({}, ...selectors.flatMap((selector) => rules.filter(({ names }) => names.includes(selector)).map(({ colours }) => colours)));

/** Every time of day, then the dark panels, then whichever one's chosen. */
const themes = [...new Set(rules.flatMap(({ names }) => names))].filter((name) => /^\.app-\w+$/.test(name));
const SURFACES: Record<string, Colours> = {
  ...Object.fromEntries(themes.map((theme) => [theme, mixed(':root', theme)])),
  ...Object.fromEntries(themes.map((theme) => [`${theme} .meter`, mixed(':root', theme, '.meter')])),
  ...Object.fromEntries(themes.map((theme) => [`${theme} .picked`, mixed(':root', theme, `${theme} .picked`)])),
};

function hex(colours: Colours, name: string): string {
  const value = colours[name] ?? '';
  const other = /^var\(--([\w-]+)\)$/.exec(value)?.[1];
  return other ? hex(colours, other) : value;
}

/** How bright it is, the way that WCAG works it out. */
function luminance(colour: string): number {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((at) => {
    const part = parseInt(colour.slice(at, at + 2), 16) / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(one: string, other: string): number {
  const [dark = 0, light = 0] = [luminance(one), luminance(other)].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

const READABLE = 4.5;

describe('the colours', () => {
  it('are found', () => {
    expect(themes).toEqual(expect.arrayContaining(['.app-day', '.app-dusk', '.app-night']));
    expect(contrast('#ffffff', '#000000')).toBeCloseTo(21);
  });

  it.each(Object.entries(SURFACES))('of stars and words can be read on %s', (_, colours) => {
    for (const on of ['field', 'card', 'secret-soft']) {
      for (const ink of ['ink', 'ink-2']) expect(contrast(hex(colours, ink), hex(colours, on)), `--${ink} on --${on}`).toBeGreaterThanOrEqual(READABLE);
    }
  });

  // What makes a button out of something, so it doesn't have to be as clear as a word does.
  it.each(Object.entries(SURFACES))('of the edge round a button can be seen on %s', (_, colours) => {
    for (const on of ['field', 'card']) expect(contrast(hex(colours, 'lip'), hex(colours, on)), `--lip on --${on}`).toBeGreaterThanOrEqual(3);
  });

  /** What the writing's on, and the edge that `.result` in app.css makes out of it, which is half of each. */
  const LABELS = ['disaster', 'rough', 'fine', 'brilliant', 'no-roll'];
  const between = (one: string, other: string) =>
    `#${[1, 3, 5].map((at) => Math.round((parseInt(one.slice(at, at + 2), 16) + parseInt(other.slice(at, at + 2), 16)) / 2).toString(16).padStart(2, '0')).join('')}`;

  it.each(Object.entries(SURFACES))('of how a roll went can be read, and seen, on %s', (_, colours) => {
    const ink = hex(colours, 'outline');
    for (const label of LABELS) {
      const of = hex(colours, label);
      expect(contrast(ink, of), `the words on --${label}`).toBeGreaterThanOrEqual(READABLE);
      // Either it stands out by itself or its edge does. The one that's a heading has a darker edge, and it's on the field.
      expect(Math.max(contrast(of, hex(colours, 'card')), contrast(between(of, ink), hex(colours, 'card'))), `--${label} on --card`).toBeGreaterThanOrEqual(3);
      expect(Math.max(contrast(of, hex(colours, 'field')), contrast(ink, hex(colours, 'field'))), `--${label} on --field`).toBeGreaterThanOrEqual(3);
    }
  });

  it('of how a roll went never depend on the time of day', () => {
    for (const label of LABELS) expect(new Set(Object.values(SURFACES).map((colours) => hex(colours, label))).size, label).toBe(1);
  });

  it.each(Object.entries(SURFACES))('of money, minutes and news can be read on a card on %s', (_, colours) => {
    for (const ink of ['good', 'bad', 'secret']) expect(contrast(hex(colours, ink), hex(colours, 'card')), `--${ink}`).toBeGreaterThanOrEqual(READABLE);
    expect(contrast(hex(colours, 'secret'), hex(colours, 'secret-soft'))).toBeGreaterThanOrEqual(READABLE);
  });
});
