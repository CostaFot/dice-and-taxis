import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'vite';
import { browser } from './browser.ts';
import type { Tried } from './playback.ts';

/**
 * Plays every instrument in the themes' orchestra a few notes, and works out how far to turn each
 * one down so that they come out about as loud as each other.
 *
 * npm run instruments                    all of them, and writes `src/sound/themes/trims.ts`
 * npm run instruments -- lute fiddle     just these
 * npm run instruments -- --save=folder   keeps them, as WAVs
 */
const TRIMS = 'src/sound/themes/trims.ts';
/** In LUFS. A drum's over before anybody's measured it, so it gets less. */
const NOTE = -21;
const DRUM = -25;
const LOW = ['upright', 'fingers', 'sub', 'reese', 'rubber', 'fmBass', 'tuba', 'gamba', 'cello', 'bassoon', 'bassClarinet', 'trombone', 'viol', 'acid', 'men', 'wall', 'chug'];
const HIGH = ['glock', 'celesta', 'handbell', 'crystal', 'chimes', 'toy', 'recorder', 'whistle', 'saw', 'ocarina', 'flute', 'xylo', 'blip', 'oohs', 'women'];

const flags = process.argv.slice(2);
const folder = flags.find((flag) => flag.startsWith('--save='))?.slice(7);
const wanted = flags.filter((flag) => !flag.startsWith('--'));

const server = await createServer({ server: { port: 0, hmr: false }, logLevel: 'warn' });
await server.listen();
const page = await browser();
await page.go(server.resolvedUrls?.local[0] ?? 'http://localhost/');
const all = await page.ask<{ id: string; drum: boolean }[]>(`import('/scripts/playback.ts').then((it) => it.instruments())`);
if (folder) mkdirSync(folder, { recursive: true });
const trims = new Map([...readFileSync(TRIMS, 'utf8').matchAll(/(\w+): ([\d.]+)/g)].map(([, id, value]) => [id as string, Number(value)] as const));
for (const { id, drum } of all) {
  if (wanted.length > 0 && !wanted.includes(id)) continue;
  const notes = drum ? ['A3', 'A3', 'A3'] : LOW.includes(id) ? ['E2', 'E3', 'C4'] : HIGH.includes(id) ? ['C5', 'G5', 'D6'] : ['C3', 'C4', 'G4', 'E5'];
  const it = await page.ask<{ notes: Tried[]; wav?: string }>(`import('/scripts/playback.ts').then((it) => it.tryOut(${JSON.stringify(id)}, ${JSON.stringify(notes)}, 0.6, ${Boolean(folder)}))`);
  if (folder && it.wav) writeFileSync(join(folder, `${id}.wav`), Buffer.from(it.wav, 'base64'));
  // Half of what counts is what gets out of a phone, or anything deep would come out too quiet.
  const heard = it.notes.reduce((sum, { loud, phone }) => sum + (loud + Math.max(phone, loud - 10)) / 2, 0) / it.notes.length;
  const trim = 10 ** (((drum ? DRUM : NOTE) - heard) / 20);
  if (Math.abs(trim / (trims.get(id) ?? 0) - 1) > 0.06) trims.set(id, Number(trim.toPrecision(2)));
  console.log(id.padEnd(13), String(trims.get(id)).padEnd(6), it.notes.map((n) => `${n.hz} ${n.loud.toFixed(1)} (${n.phone.toFixed(1)}) ${n.peak.toFixed(2)} ${n.took.toFixed(0)}ms`).join('   '));
}
for (const error of page.errors()) console.log(`error: ${error}`);
await page.close();
await server.close();
const lines = all.filter(({ id }) => trims.has(id)).map(({ id }) => `  ${id}: ${trims.get(id)},`);
writeFileSync(TRIMS, `/** How far to turn each player down so they're all about as loud as each other. Written by \`npm run instruments\`. */\nexport const TRIMS: Readonly<Record<string, number>> = {\n${lines.join('\n')}\n};\n`);
