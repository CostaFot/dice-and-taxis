import { workOut } from './orchestra.ts';

/** Works notes out, one after another, where it can't make the car on the map stutter. */
addEventListener('message', ({ data }: MessageEvent<string[]>) => {
  for (const name of data) {
    const sample = workOut(name);
    postMessage({ name, sample }, { transfer: sample.data.map(({ buffer }) => buffer) });
  }
});
