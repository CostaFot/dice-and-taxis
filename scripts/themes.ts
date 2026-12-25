import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { DRIVERS } from '../src/content/drivers.ts';
import { INSPECTOR } from '../src/content/inspector.ts';
import { VOLUMES } from '../src/sound/themes/volumes.ts';
import type { CityId, Theme } from '../src/sound/themes/theme.ts';
import { readSection } from '../src/sound/themes/theme.ts';
import { INSPECTOR_THEME, type Shade } from '../src/sound/themes/inspector.ts';
import { grates, keyFor } from '../src/sound/themes/shade.ts';
import { browser } from './browser.ts';
import type { Heard } from './playback.ts';
import { alike, carriers, clashes, hunt, picture, relay, slips } from './score.ts';

/**
 * Goes through the drivers' themes on paper, then plays each one into a file and measures it.
 *
 * npm run themes                          everybody, everywhere
 * npm run themes -- vito cardboard        just these
 * npm run themes -- vito --city=fantasy   just that one
 * npm run themes -- --paper               doesn't play them
 * npm run themes -- --save=folder         keeps what it played, as WAVs, with a picture of each
 * npm run themes -- --seconds=90          a longer ride. It's 60 usually
 * npm run themes -- --balance             only says whose band is louder than their tune
 * npm run themes -- --list                only writes `docs/themes.md`, which says what each one's about
 * npm run themes -- inspector             the inspector's, by itself and then under everybody else's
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
const list = flags.includes('--list');
const paper = list || flags.includes('--paper');
const balance = flags.includes('--balance');

const FOLDER = 'src/sound/themes/drivers';
const all: Theme[] = [];
for (const file of readdirSync(FOLDER)) all.push(((await import(pathToFileURL(join(FOLDER, file)).href)) as { theme: Theme }).theme);
const themes = all.filter(({ id }) => !list && (wanted.length === 0 || wanted.includes(id)));
if (folder) mkdirSync(folder, { recursive: true });

const PLACES: Record<CityId, string> = { normal: 'Normal City', future: 'Future City', fantasy: 'Fantasy City', eldritch: 'Eldritch City' };
const nth = (id: string) => DRIVERS.findIndex((it) => it.id === id) + 1 || 999;
const nameOf = (id: string) => DRIVERS.find((it) => it.id === id)?.name ?? `${id} (not in the game yet)`;

/** What every tune's about, for people. It comes out of the same files as the music, so it can't be out of date. */
function written(): string {
  const about = [...all].sort((a, b) => nth(a.id) - nth(b.id)).map(({ id, motif, idea, cities }) =>
    [`## ${nameOf(id)}`, idea, `\`${motif.replace(/\s+/g, ' ')}\``, (Object.entries(cities) as [CityId, { how: string }][]).map(([city, { how }]) => `- **${PLACES[city]}:** ${how}`).join('\n')].join('\n\n'),
  );
  const { motif, idea, cities } = INSPECTOR_THEME;
  const his = `## ${INSPECTOR.name}\n\nThis one goes under whatever the driver's playing, in their time and in a key that suits it. ${idea}\n\n\`${motif}\`\n\n${(Object.entries(cities) as [CityId, Shade][]).map(([city, { how }]) => `- **${PLACES[city]}:** ${how}`).join('\n')}`;
  return `${INTRO}\n\n${[...about, his].join('\n\n')}\n`;
}

const INTRO = `# Drivers’ themes

Every driver has one tune, which is theirs, and every city has its own band. The driver owns the tune
and the city changes its voice. This is what each tune is trying to say, how it goes, and what each
city does with it.

Written by \`npm run themes -- --list\` from the files in \`src/sound/themes/drivers\`, so change those
and not this. The notation is in \`src/sound/band.ts\`.`;

if (list || (wanted.length === 0 && !balance)) writeFileSync('docs/themes.md', written());

const server = paper ? null : await createServer({ server: { port: 0, hmr: false }, logLevel: 'warn' });
await server?.listen();
const page = server ? await browser() : null;
await page?.go(server?.resolvedUrls?.local[0] ?? '');

/** What they all come out at. Half of it's what a phone makes of it, since that's what most people have. */
const WANTED = -23;
const PHONE = -26.5;
const volumes: Record<string, number> = { ...VOLUMES };

/** Nobody can follow a tune that's this far under everything else. A phone hasn't got the bass, so it's usually kinder. */
const buried = ({ room, phone }: { room: number; phone: number }): boolean => room < -3 || phone < -1;

let bad = 0;
/** How much louder the tune is than the rest of the opening, for anybody: in the room, and out of a phone. */
const over: { who: string; room: number; phone: number }[] = [];
for (const theme of themes) {
  const close = all.filter(({ id }) => id !== theme.id).map((other) => [other.id, alike(theme, other)] as const).filter(([, notes]) => notes > 4);
  if (close.length > 0) console.log(`\n${theme.id} has ${close.map(([id, notes]) => `${notes} notes in a row that go the same way as ${id}`).join(', and ')}`);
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
    const tune = carriers(theme.motif, music);
    if (tune.length > 0 && tune.length < music.open.length) {
      const heard = await page.ask<{ tune: [number, number]; band: [number, number] }>(`Promise.all([import('/scripts/playback.ts'), import('/${FOLDER}/${theme.id}.ts')]).then(([it, { theme }]) => it.against(theme.cities.${city}.band(), '${city}', ${JSON.stringify(tune)}))`);
      const [room, phone] = heard.tune.map((loud, i) => loud - (heard.band[i] as number)) as [number, number];
      over.push({ who: `${theme.id}/${city}`, room, phone });
      console.log(`  against the band: ${room.toFixed(1)}, and ${phone.toFixed(1)} on a phone · ${tune.map((i) => music.open[i]?.by).join(', ')}${buried({ room, phone }) ? '   BURIED' : ''}`);
    } else console.log(`  against the band: ${tune.length ? 'everybody has it' : 'nobody has it by themselves'}`);
    if (balance) continue;
    const it = await page.ask<Heard>(`Promise.all([import('/scripts/playback.ts'), import('/${FOLDER}/${theme.id}.ts')]).then(([it, { theme }]) => it.ride(theme.cities.${city}.band(), '${city}', ${seconds}, ${Boolean(folder)}))`);
    if (folder && it.wav) writeFileSync(join(folder, `${theme.id}_${city}.wav`), Buffer.from(it.wav, 'base64'));
    console.log(`  whole ${it.whole.toFixed(1)}  loudest ${it.loudest.toFixed(1)}  phone ${it.phone.toFixed(1)}  peak ${it.peak.toFixed(2)}  ready ${it.ready.toFixed(0)}ms  busy ${(it.busy * 100).toFixed(1)}%`);
    console.log(`  ${it.shape.map((value) => (value < -60 ? '·' : value.toFixed(0))).join(' ')}`);
    const off = (WANTED - it.whole + Math.max(-9, Math.min(9, PHONE - it.phone))) / 2;
    volumes[`${theme.id}/${city}`] = Number((10 ** (off / 20)).toPrecision(3));
  }
}

if (over.some(buried)) console.log(`\nburied under their own band: ${over.filter(buried).sort((a, b) => a.phone + a.room - b.phone - b.room).map(({ who, room, phone }) => `${who} ${room.toFixed(1)}/${phone.toFixed(1)}`).join(', ')}`);

/* The inspector's isn't a theme, because it goes under theirs. By itself it only has to be as loud as one. */
const chased = !list && !balance && (wanted.length === 0 || wanted.includes('inspector'));
if (chased) {
  const grating: [string, number][] = [];
  for (const [city, { behind, closing, stopped }] of Object.entries(INSPECTOR_THEME.cities) as [CityId, Shade][]) {
    if (only && city !== only) continue;
    console.log(`\ninspector · ${city}   ${[...new Set([...behind, ...closing, ...stopped].map(({ by }) => by))].join(', ')}`);
    if (page) {
      for (const [name, times] of [['inspector-behind', [18, 0, 0]], ['inspector', [0, 24, 0]]] as const) {
        const it = await page.ask<Heard>(`import('/scripts/playback.ts').then((it) => it.pursuit('${city}', null, ${JSON.stringify(times)}, 1, ${Boolean(folder)}))`);
        console.log(`  ${name === 'inspector' ? 'stopped' : 'behind '}  whole ${it.whole.toFixed(1)}  loudest ${it.loudest.toFixed(1)}  phone ${it.phone.toFixed(1)}  peak ${it.peak.toFixed(2)}  ready ${it.ready.toFixed(0)}ms  busy ${(it.busy * 100).toFixed(1)}%`);
        const off = (WANTED - it.whole + Math.max(-9, Math.min(9, PHONE - it.phone))) / 2;
        const id = `${name}/${city}`;
        volumes[id] = Number(((volumes[id] ?? 1) * 10 ** (off / 20)).toPrecision(3));
        if (folder && it.wav) writeFileSync(join(folder, `${name}_${city}.wav`), Buffer.from(it.wav, 'base64'));
      }
    }
    for (const { id, cities } of all) {
      const music = cities[city]?.band();
      if (music) grating.push([`${id} in ${city}`, grates(music, behind, [keyFor(music, behind)])[0] ?? 0]);
    }
  }
  grating.sort(([, a], [, b]) => b - a);
  console.log(`\n  worst fits: ${grating.slice(0, 12).map(([who, much]) => `${who} ${(much * 100).toFixed(0)}%`).join(', ')}`);
}
if (page && !balance) {
  const lines = Object.entries(volumes).sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, value]) => `  '${id}': ${value},`);
  writeFileSync('src/sound/themes/volumes.ts', `/** How far to turn each theme up or down, so that they're all as loud as each other. Written by \`npm run themes\`. */\nexport const VOLUMES: Readonly<Record<string, number>> = {\n${lines.join('\n')}\n};\n`);
}
for (const error of page?.errors() ?? []) console.log(`error: ${error}`);
await page?.close();
await server?.close();
if (bad) process.exitCode = 1;
