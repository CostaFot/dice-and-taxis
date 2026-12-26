import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'vite';
import { browser } from './browser.ts';
import type { Measured } from './render.ts';

/**
 * Plays every sound into a file, works out how far up to turn it, and says which ones are silent,
 * won't stop, or can't be heard on a phone.
 *
 * npm run sounds                        all of them, and writes `src/sound/levels.ts`
 * npm run sounds -- airhorn music       just these, or just these folders
 * npm run sounds -- --save=folder       keeps them, as WAVs
 */
const LEVELS = 'src/sound/levels.ts';

/** How loud each kind of sound should be, in LUFS over its loudest 0.4 seconds. */
const FOLDERS: Record<string, number> = { app: -17, boot: -20, scene: -17, news: -18, horn: -18, form: -18, move: -19, voice: -19, song: -17, whole: -17, music: -20 };
const LOUDNESS: Record<string, number> = {
  ...Object.fromEntries(['airhorn', 'tada', 'heavens', 'rimshot', 'slide', 'boing', 'whoopee', 'trombone', 'pipe', 'boom', 'crash', 'levelUp', 'fanfare', 'flatFanfare', 'drama'].map((id) => [`app/${id}`, -15])),
  'boot/opening': -14,
  'app/tap': -34, 'app/pip': -30, 'app/photo': -24, 'app/level': -31, 'app/tick': -32, 'app/good': -24, 'app/bad': -24, 'app/clack': -23, 'app/rattle': -24, 'app/drumroll': -23,
  'app/cardoor': -21, 'app/engineStart': -21, 'app/drivesOff': -22, 'app/bolt': -20, 'app/shuffle': -22, 'app/gulp': -24, 'app/crickets': -24, 'app/hangUp': -20, 'app/poke': -25, 'app/toot': -27, 'app/bounce': -26, 'app/unlock': -19, 'app/squeal': -25, 'app/arrivals': -23, 'app/tink': -21,
  'music/lounge': -23, 'music/late': -20, 'music/won': -18, 'music/gotThere': -20,
};
/** Nothing goes past this, however short it is. The desk has a limiter for the last bit. */
const PEAK = 1.3;

const flags = process.argv.slice(2);
const folder = flags.find((flag) => flag.startsWith('--save='))?.slice(7);
const wanted = flags.filter((flag) => !flag.startsWith('--'));

// Whichever port's free, because there's usually something else running.
const server = await createServer({ server: { port: 5210, hmr: false }, logLevel: 'warn' });
await server.listen();
const page = await browser();
await page.go(server.resolvedUrls?.local[0] ?? 'http://localhost:5210/');
const all = await page.ask<string[]>(`import('/scripts/render.ts').then((it) => it.names())`);
const list = wanted.length > 0 ? all.filter((id) => wanted.some((want) => id === want || id.startsWith(`${want}/`) || id.endsWith(`/${want}`))) : all;
if (folder) mkdirSync(folder, { recursive: true });

/** What's already been worked out for sounds that still exist. */
const levels = new Map([...readFileSync(LEVELS, 'utf8').matchAll(/'(.+?)': ([\d.]+)/g)].map(([, id, value]) => [id as string, Number(value)] as const).filter(([id]) => all.includes(id)));

const fixed = (value: number, places = 1) => value.toFixed(places).padStart(6);
console.log(`${'sound'.padEnd(20)}   says  lasts   loud  phone   peak  level`);
for (const id of list) {
  const it = await page.ask<Measured>(`import('/scripts/render.ts').then((it) => it.measure(${JSON.stringify(id)}, ${Boolean(folder)}))`);
  if (folder && it.wav) writeFileSync(join(folder, `${id.replaceAll('/', '_')}.wav`), Buffer.from(it.wav, 'base64'));
  const target = LOUDNESS[id] ?? FOLDERS[id.split('/')[0] as string] ?? -18;
  // Half of what counts is what gets out of a phone, or anything deep would come out too quiet.
  const heard = (it.loud + Math.max(it.phone, it.loud - 10)) / 2;
  const level = Math.min(PEAK / it.peak, 10 ** ((target - heard) / 20));
  // No sound's ever quite the same twice, so a small difference isn't news.
  if (Math.abs(level / (levels.get(id) ?? 0) - 1) > 0.12) levels.set(id, Number(level.toPrecision(2)));
  const wrong = [
    it.peak < 0.02 && 'SILENT',
    level * it.peak > PEAK - 0.01 && `as loud as it can go, and ${(target - heard - 20 * Math.log10(level)).toFixed(0)} dB short`,
    it.lasts > it.says + 0.9 && `goes on ${(it.lasts - it.says).toFixed(1)}s longer than it says`,
    it.loud - it.phone > 10 && 'lost on a phone',
  ].filter(Boolean);
  console.log(`${id.padEnd(20)} ${fixed(it.says, 2)} ${fixed(it.lasts, 2)} ${fixed(it.loud)} ${fixed(it.phone)} ${fixed(it.peak, 2)} ${fixed(level, 2)}  ${wrong.join(', ')}`);
}
for (const error of page.errors()) console.log(`error: ${error}`);
await page.close();
await server.close();

const lines = all.filter((id) => levels.has(id)).map((id) => `  '${id}': ${levels.get(id)},`);
writeFileSync(LEVELS, `/** How far up to turn each sound so they all come out as loud as they should. Written by \`npm run sounds\`. */\nexport const LEVELS: Readonly<Record<string, number>> = {\n${lines.join('\n')}\n};\n`);
