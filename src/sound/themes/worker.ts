import { workOut } from './orchestra.ts';

/**
 * Works notes out, one after another, where it can't make the car on the map stutter. If somebody else's are wanted
 * before it's finished, nobody's waiting for the rest of these.
 */
let names: string[] = [];
let busy = false;

function next(): void {
  const name = names.shift();
  busy = name !== undefined;
  if (name === undefined) return;
  const sample = workOut(name);
  postMessage({ name, sample }, { transfer: sample.data.map(({ buffer }) => buffer) });
  // A new list can only get in between two of them.
  setTimeout(next);
}

addEventListener('message', ({ data }: MessageEvent<string[]>) => {
  names = [...data];
  if (!busy) next();
});
