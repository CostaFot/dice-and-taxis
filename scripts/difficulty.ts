/**
 * How hard each city is, and what makes it so.
 *
 * node scripts/difficulty.ts                    every city, 1000 days for each kind of player
 * node scripts/difficulty.ts future --days=300  one city, fewer days
 *
 * It only measures. What's expected is in scripts/balance/rules.ts, and `node scripts/balance.ts --only=difficulty`
 * compares the two.
 */
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { OPEN } from '../src/content/cities.ts';
import { PERK_LIST } from '../src/content/perks.ts';
import { loadoutFor, newSave, onBasics, type Save } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import { CHASE, JOURNEYS } from '../src/game/tuning.ts';
import type { CityId, JourneyResult, Run } from '../src/game/types.ts';
import { play, STYLES, type Style } from './bot.ts';

/** A share of fewer journeys than this moves too much to say anything about. */
const ENOUGH = 100;

const maxed: Save = { ...newSave(), allOpen: true, perks: Object.fromEntries(PERK_LIST.map((perk) => [perk.id, perk.ranks])) };

const share = (count: number, of: number) => (of > 0 ? `${((count / of) * 100).toFixed(0)}%` : '-');
const onTime = (journeys: readonly JourneyResult[]) => share(journeys.filter((journey) => journey.onTime).length, journeys.length);

interface Job {
  city: CityId;
  perks: boolean;
  style: number;
  days: number;
}
interface Done {
  row: string;
  /** Only from the one to balance for, as a new player. */
  journeys: JourneyResult[];
}

function measure({ city, perks, style, days }: Job): Done {
  const save = perks ? maxed : newSave();
  const who = STYLES[style] as Style;
  const runs = Array.from({ length: days }, (_, i) => {
    const seed = i + 1;
    // The inspector's about as often as he would be for one person playing every day.
    const chase = seed % CHASE.every[0] === 0 ? { chase: { again: seed % 2 === 0 } } : {};
    const run = startRun({ seed: seed * 7907, city, loadout: loadoutFor(save), known: save.known, basics: city === 'normal' && onBasics(save), ...chase });
    play(run, who);
    return run;
  });
  const count = (test: (run: Run) => boolean) => share(runs.filter(test).length, runs.length);
  const slots = Array.from({ length: JOURNEYS }, (_, i) => onTime(runs.flatMap((run) => run.results[i] ?? [])));
  const row = `| ${who.name}, ${perks ? 'every perk' : 'new player'} | ${count((run) => run.ending === 'complete')} | ${count((run) => run.results.filter((r) => r.onTime).length === JOURNEYS)} | ${count((run) => run.ending === 'broke')} | ${slots.join(', ')} |`;
  // The first style is the one to balance for.
  return { row, journeys: style === 0 && !perks ? runs.flatMap((run) => run.results) : [] };
}

if (!isMainThread) {
  parentPort?.on('message', (job: Job) => parentPort?.postMessage(measure(job)));
} else {
  await main();
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const days = Number(args.find((arg) => arg.startsWith('--days='))?.slice(7) ?? 1000);
  const named = args.filter((arg) => !arg.startsWith('--'));
  const unknown = [...args.filter((arg) => arg.startsWith('--') && !/^--days=\d+$/.test(arg)), ...named.filter((arg) => !OPEN.some((id) => id === arg))];
  if (unknown.length > 0 || !(days > 0)) throw new Error(`Don’t know ${unknown.join(', ') || 'that many days'}. There’s ${OPEN.join(', ')} and --days=.`);
  const cities: readonly CityId[] = named.length > 0 ? OPEN.filter((id) => named.includes(id)) : OPEN;

  const idle = Array.from({ length: Math.min(availableParallelism(), STYLES.length * 2) }, () => new Worker(new URL(import.meta.url)));
  const workers = [...idle];
  const waiting: ((worker: Worker) => void)[] = [];
  const run = async (job: Job): Promise<Done> => {
    const worker = idle.pop() ?? (await new Promise<Worker>((free) => waiting.push(free)));
    let done: (result: Done) => void = () => {};
    let failed: (error: Error) => void = () => {};
    const result = new Promise<Done>((resolve, reject) => {
      done = resolve;
      failed = reject;
    });
    // Only ours come off again. Taking every listener off a worker stops it hearing anything.
    worker.once('message', done).once('error', failed);
    worker.postMessage(job);
    try {
      return await result;
    } finally {
      worker.off('message', done).off('error', failed);
      const next = waiting.shift();
      if (next) next(worker);
      else idle.push(worker);
    }
  };

  for (const city of cities) {
    const jobs = [false, true].flatMap((perks) => STYLES.map((_, style) => ({ city, perks, style, days })));
    const done = await Promise.all(jobs.map(run));
    console.log(`\n## ${city}, ${days} full days for each kind of player\n`);
    console.log(`| Player | Finished | All kept | Broke | On time, journey 1 to ${JOURNEYS} |\n| --- | --- | --- | --- | --- |`);
    for (const { row } of done) console.log(row);
    const human = done.flatMap(({ journeys }) => journeys);

    const missed = Object.groupBy(human.filter((journey) => !journey.onTime), (journey) => journey.missed ?? 'no reason');
    console.log(`\nA new human player keeps ${onTime(human)} of ${human.length} journeys. Why the rest were missed: ${Object.entries(missed).map(([why, list]) => `${why} ${share(list?.length ?? 0, human.length)}`).join(', ')}.`);

    console.log('\n| Going on | Journeys | On time | Without it |\n| --- | --- | --- | --- |');
    const conditions = [...new Set(human.flatMap((journey) => journey.conditions ?? []))];
    const rows = conditions.map((id) => ({ id, during: human.filter((journey) => journey.conditions?.includes(id)) }));
    const rate = (list: readonly JourneyResult[]) => list.filter((journey) => journey.onTime).length / Math.max(1, list.length);
    for (const { id, during } of rows.filter(({ during }) => during.length >= ENOUGH).sort((a, b) => rate(a.during) - rate(b.during))) {
      console.log(`| ${id} | ${during.length} | ${onTime(during)} | ${onTime(human.filter((journey) => !journey.conditions?.includes(id)))} |`);
    }
    const rare = rows.filter(({ during }) => during.length < ENOUGH).map(({ id }) => id);
    if (rare.length > 0) console.log(`\nSeen on fewer than ${ENOUGH} journeys, so not judged: ${rare.join(', ')}.`);
  }
  await Promise.all(workers.map((worker) => worker.terminate()));
}
