import type { Paint } from './paint.ts';

/** The light show behind and out of the boot. Flat colour with hard edges, like everything else that's drawn. */

type Color = (name: Paint) => string;

const RAYS = 10;

/** Light spreading out from a point until it fills the screen, `share` of the way there. `strong` is how much the rays stand out. */
export function paintRays(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  from: { x: number; y: number },
  turn: number,
  share: number,
  strong: number,
  color: Color,
): void {
  context.clearRect(0, 0, width, height);
  if (share <= 0) return;
  const far = Math.hypot(Math.max(from.x, width - from.x), Math.max(from.y, height - from.y)) * 1.02 * share;
  const disc = new Path2D();
  disc.arc(from.x, from.y, far, 0, Math.PI * 2);
  context.fillStyle = color('cab');
  context.fill(disc);
  context.fillStyle = color('orange');
  context.globalAlpha = strong;
  context.beginPath();
  for (let i = 0; i < RAYS; i++) {
    const start = turn + (i / RAYS) * Math.PI * 2;
    context.moveTo(from.x, from.y);
    context.arc(from.x, from.y, far, start, start + Math.PI / RAYS);
    context.closePath();
  }
  context.fill();
  context.globalAlpha = 1;
}

export interface Beam {
  /** Degrees off straight up. */
  lean: number;
  /** How much of its length it's grown. */
  share: number;
}

const BANDS: readonly Paint[] = ['pink', 'cream', 'violet', 'cream', 'sky', 'cream', 'lime', 'cream'];

/** Beams of colour running up and out of the boot. */
export function paintBeams(
  context: CanvasRenderingContext2D,
  from: { x: number; y: number },
  long: number,
  wide: readonly [bottom: number, top: number],
  beams: readonly Beam[],
  run: number,
  color: Color,
): void {
  const band = long / 7;
  for (const [i, { lean, share }] of beams.entries()) {
    if (share <= 0) continue;
    context.save();
    context.translate(from.x, from.y);
    context.rotate((lean * Math.PI) / 180);
    const half = (up: number) => (wide[0] + (wide[1] - wide[0]) * (up / long)) / 2;
    const top = long * share;
    const slip = (run % 1) * band;
    const first = Math.floor(run) + i * 3;
    for (let n = 0; n * band - band + slip < top; n++) {
      const low = Math.max(0, n * band - band + slip);
      const high = Math.min(top, n * band + slip);
      if (high <= low) continue;
      context.fillStyle = color(BANDS[(((n - first) % BANDS.length) + BANDS.length) % BANDS.length] as Paint);
      context.beginPath();
      context.moveTo(-half(low), -low);
      context.lineTo(half(low), -low);
      context.lineTo(half(high), -high - 0.5);
      context.lineTo(-half(high), -high - 0.5);
      context.fill();
    }
    context.beginPath();
    context.moveTo(-half(0), 0);
    context.lineTo(-half(top), -top);
    context.moveTo(half(0), 0);
    context.lineTo(half(top), -top);
    context.lineWidth = Math.max(2, long / 170);
    context.strokeStyle = color('outline');
    context.stroke();
    context.restore();
  }
}
