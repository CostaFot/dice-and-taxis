/**
 * Sets a headline the way a tabloid does: broken wherever it comes out biggest, with every line as
 * large as it'll go. It works from a table of widths instead of asking the page, so it's right
 * before the first frame and the same everywhere.
 */

/** How wide each capital is in Barlow Condensed Black, in thousandths of the type size. */
const WIDE: Record<string, number> = {
  A: 531, B: 484, C: 476, D: 483, E: 444, F: 432, G: 478, H: 486, I: 240, J: 470, K: 517, L: 446, M: 566,
  N: 528, O: 484, P: 481, Q: 473, R: 490, S: 463, T: 499, U: 481, V: 521, W: 720, X: 503, Y: 508, Z: 424,
  0: 459, 1: 303, 2: 463, 3: 454, 4: 530, 5: 459, 6: 460, 7: 435, 8: 452, 9: 456,
  ' ': 200, '’': 231, '‘': 231, '“': 421, '”': 421, ',': 233, '.': 246, '-': 343, '?': 483, '!': 298, '&': 643,
};
const WIDEST = 720;

/** The height of a capital, as a share of the type size. */
export const CAPITAL = 0.703;
/** Between one line and the next, as a share of the width. */
export const GAP = 0.02;
/** The biggest line can be this many times the smallest. Past that it's two headlines. */
const APART = 2;
/** Words nobody would leave at the end of a line. */
const HANGING = new Set(['A', 'AT', 'FOR', 'FROM', 'IN', 'INTO', 'IS', 'IT’S', 'OF', 'OFF', 'ON', 'THE', 'TO', 'WITH', 'AND']);

export interface Line {
  text: string;
  /** Type size, in the same units as the width. */
  size: number;
}

export const widthOf = (text: string): number => [...text.toUpperCase()].reduce((sum, letter) => sum + (WIDE[letter] ?? WIDEST), 0) / 1000;

/** Every way of breaking it into this many lines or fewer. */
function* breaks(words: readonly string[], most: number): Generator<string[]> {
  if (words.length === 0) return;
  if (most > 1) {
    for (let n = 1; n < words.length; n++) {
      for (const rest of breaks(words.slice(n), most - 1)) yield [words.slice(0, n).join(' '), ...rest];
    }
  }
  yield [words.join(' ')];
}

export function setHeadline(headline: string, width: number, height: number): Line[] {
  let best: Line[] = [];
  let most = 0;
  for (const lines of breaks(headline.split(' '), 4)) {
    const room = height - GAP * width * (lines.length - 1);
    const wide = lines.map((line) => width / widthOf(line));
    // The biggest they can be together. Lines that run out of width leave their height to the rest.
    const up = [...wide].sort((a, b) => a - b);
    let left = room / CAPITAL;
    let cap = 0;
    for (const [i, size] of up.entries()) {
      cap = left / (up.length - i);
      if (size >= cap) break;
      left -= size;
      cap = size;
    }
    const smallest = Math.min(cap, up[0] as number);
    cap = Math.min(cap, smallest * APART);
    const sizes = wide.map((size) => Math.min(size, cap));
    const ink = lines.reduce((sum, line, i) => sum + widthOf(line) * (sizes[i] as number) ** 2, 0);
    const ends = lines.slice(0, -1);
    const clumsy = ends.filter((line) => HANGING.has((line.split(' ').at(-1) as string).toUpperCase())).length;
    const natural = ends.filter((line) => line.endsWith(',')).length;
    // How much of the width gets used, because a short line in the middle of it looks like a mistake.
    const full = lines.reduce((sum, line, i) => sum + (widthOf(line) * (sizes[i] as number)) / width, 0) / lines.length;
    const score = ink * full ** 0.8 * 0.9 ** clumsy * 1.15 ** natural;
    if (score > most) {
      most = score;
      best = lines.map((text, i) => ({ text, size: sizes[i] as number }));
    }
  }
  return best;
}
