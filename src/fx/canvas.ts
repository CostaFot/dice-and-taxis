import { stamp, STAMP_ROOM } from '../art/bits.ts';
import { type Bit, shown } from './air.ts';
import type { Paint } from './paint.ts';

/** Sharper than this costs a phone a lot and nobody can tell. */
const SHARPEST = 2;

export const sharpness = (sharpest = SHARPEST) => Math.min(sharpest, window.devicePixelRatio || 1);

/** Gives a canvas the pixels for the size it's shown at. Returns how many there are to a CSS pixel. */
export function fit(canvas: HTMLCanvasElement, sharpest = SHARPEST): number {
  const sharp = sharpness(sharpest);
  const width = Math.round(canvas.clientWidth * sharp);
  const height = Math.round(canvas.clientHeight * sharp);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  return sharp;
}

/** Where the air is on screen. Left out, it's the screen's own. */
export interface Camera {
  x: number;
  y: number;
  scale: number;
}

export function paintAir(
  context: CanvasRenderingContext2D,
  air: readonly Bit[],
  sharp: number,
  color: (name: Paint) => string,
  camera: Camera = { x: 0, y: 0, scale: 1 },
): void {
  for (const bit of air) {
    if (bit.age < 0) continue;
    const { size, alpha } = shown(bit);
    const x = (bit.x * camera.scale + camera.x) * sharp;
    const y = (bit.y * camera.scale + camera.y) * sharp;
    if (bit.look === 'ring') {
      const share = bit.age / bit.life;
      context.setTransform(sharp, 0, 0, sharp, x, y);
      context.globalAlpha = 1;
      context.lineWidth = bit.size * 0.11 * (1 - share);
      context.strokeStyle = color(bit.color);
      context.beginPath();
      context.arc(0, 0, (bit.size / 2) * (1 - (1 - share) ** 3), 0, Math.PI * 2);
      context.stroke();
      continue;
    }
    bit.image ??= stamp(bit.look, bit.color, color, bit.size * Math.max(1, bit.grow) * sharp);
    const across = size * STAMP_ROOM * sharp;
    const cos = Math.cos(bit.turn);
    const sin = Math.sin(bit.turn);
    const edge = bit.tumble ? Math.cos(bit.flip) : 1;
    context.setTransform(cos, sin, -sin * edge, cos * edge, x, y);
    context.globalAlpha = alpha;
    context.drawImage(bit.image, -across / 2, -across / 2, across, across);
  }
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.globalAlpha = 1;
}
