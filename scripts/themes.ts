import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { VOLUMES } from '../src/sound/themes/volumes.ts';
import type { CityId, Theme } from '../src/sound/themes/theme.ts';
import { readSection } from '../src/sound/themes/theme.ts';
import { browser } from './browser.ts';
import type { Heard } from './playback.ts';
import { clashes, hunt, picture, relay, slips } from './score.ts';

/**
 * Goes through the drivers' themes on paper, then plays each one into a file and measures it.
 *
 * npm run themes                          everybody, everywhere
 * npm run themes -- vito cardboard        just these
 * npm run themes -- vito --city=fantasy   just that one
 * npm run themes -- --paper               doesn't play them
 * npm run themes -- --save=folder         keeps what it played, as WAVs, with a picture of each
 * npm run themes -- --seconds=90          a longer ride. It's 60 usually
 *
 * Playing them also works out how far to turn each one up or down so that they're all as loud as each
 * other, and writes it in `src/sound/themes/volumes.ts`.
 */
const flags = process.argv.slice(2);
const flag = (name: string): string | undefined => flags.find((it) => it.startsWith(`--${name}=`))?.slice(name.length + 3);
const folder = flag('save');
const seconds = Number(flag('seconds') ?? 60);
const only = flag('city') as CityId | undefined;
const wanted = flags.filter((it) => !it.startsWith('--'));
const paper = flags.includes('--paper');

const FOLDER = 'src/sound/themes/drivers';
const themes: Theme[] = [];
for (const file of readdirSync(FOLDER)) {
  const id = file.replace('.ts', '');
  if (wanted.length === 0 || wanted.includes(id)) themes.push(((await import(pathToFileURL(join(FOLDER, file)).href)) as { theme: Theme }).theme);
}
if (folder) mkdirSync(folder, { recursive: true });

const server = paper ? null : await createServer({ server: { port: 0, hmr: false }, logLevel: 'warn' });
await server?.listen();
const page = server ? await browser() : null;
await page?.go(server?.resolvedUrls?.local[0] ?? '');

/** What they all come out at. Half of it's what a phone makes of it, since that's what most people have. */
const WANTED = -23;
const PHONE = -26.5;
const volumes: Record<string, number> = { ...VOLUMES };

let bad = 0;
for (const theme of themes) {
  for (const [city, { band }] of Object.entries(theme.cities) as [CityId, { band: () => import('../src/sound/themes/theme.ts').Arrangement }][]) {
    if (only && city !== only) continue;
    const music = band();
    const long = (['open', 'body', 'close'] as const).map((place) => readSection(music[place]).steps * music.step);
    const alone = hunt(theme.motif, music);
    const found = alone.length > 0 ? alone : relay(theme.motif, music);
    const slipped = slips(music);
    bad += slipped.length;
    const treads = clashes(music);
    console.log(`\n${theme.id} · ${city}   ${(60 / (music.step * music.beat)).toFixed(0)} bpm   open ${long[0]?.toFixed(1)}s, body ${long[1]?.toFixed(1)}s, close ${long[2]?.toFixed(1)}s`);
    console.log(`  tune: ${found.length === 0 ? 'NOWHERE' : (['open', 'body', 'close'] as const).map((place) => `${place} ${found.filter((it) => it.place === place).length}`).join(', ')}${found.length ? ` · by ${[...new Set(found.map(({ by }) => by))].join(', ')}` : ''}`);
    for (const slip of slipped) console.log(`  SLIP ${slip}`);
    if (treads.length) console.log(`  close together: ${treads.slice(0, 6).map(({ place, at, what }) => `${place} bar ${Math.floor(at / music.bar) + 1} ${what}`).join('; ')}${treads.length > 6 ? ` and ${treads.length - 6} more` : ''}`);
    if (folder) writeFileSync(join(folder, `${theme.id}_${city}.svg`), picture(theme, city, music));
    if (!page || slipped.length) continue;
    const it = await page.ask<Heard>(`Promise.all([import('/scripts/playback.ts'), import('/${FOLDER}/${theme.id}.ts')]).then(([it, { theme }]) => it.ride(theme.cities.${city}.band(), '${city}', ${seconds}, ${Boolean(folder)}))`);
    if (folder && it.wav) writeFileSync(join(folder, `${theme.id}_${city}.wav`), Buffer.from(it.wav, 'base64'));
    console.log(`  whole ${it.whole.toFixed(1)}  loudest ${it.loudest.toFixed(1)}  phone ${it.phone.toFixed(1)}  peak ${it.peak.toFixed(2)}  ready ${it.ready.toFixed(0)}ms  busy ${(it.busy * 100).toFixed(1)}%`);
    console.log(`  ${it.shape.map((value) => (value < -60 ? '·' : value.toFixed(0))).join(' ')}`);
    const off = (WANTED - it.whole + Math.max(-9, Math.min(9, PHONE - it.phone))) / 2;
    volumes[`${theme.id}/${city}`] = Number((10 ** (off / 20)).toPrecision(3));
  }
}
if (page) {
  const lines = Object.entries(volumes).sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, value]) => `  '${id}': ${value},`);
  writeFileSync('src/sound/themes/volumes.ts', `/** How far to turn each theme up or down, so that they're all as loud as each other. Written by \`npm run themes\`. */\nexport const VOLUMES: Readonly<Record<string, number>> = {\n${lines.join('\n')}\n};\n`);
}
for (const error of page?.errors() ?? []) console.log(`error: ${error}`);
await page?.close();
await server?.close();
if (bad) process.exitCode = 1;
