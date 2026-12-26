import { OPEN } from '../src/content/cities.ts';
import { COMPANIES, COMPANY_IDS } from '../src/content/companies.ts';
import { CONDITIONS } from '../src/content/conditions.ts';
import { INSPECTOR } from '../src/content/inspector.ts';
import { PERK_LIST } from '../src/content/perks.ts';
import { NOBODY, standingAt } from '../src/game/companies.ts';
import { bank, chaseFor, journeysOn, levelFor, loadoutFor, markedIn, newSave, onBasics, OPENINGS, perkChoices, perksOwed, type Save, scoreRun, takePerk, tripsIn } from '../src/game/progress.ts';
import { pick } from '../src/game/rng.ts';
import { startRun } from '../src/game/run.ts';
import { chooseCompany, promisedIn, trackDay } from '../src/game/track.ts';
import { CHASE, JOURNEYS, LOYALTY, TRACK } from '../src/game/tuning.ts';
import type { CompanyId, Run } from '../src/game/types.ts';
import { play, STYLES, type Style, type Trace } from './bot.ts';

/**
 * npm run simulate           a few thousand days for each kind of player
 * npm run simulate -- 500    fewer days
 * npm run simulate -- 500 future    somewhere else
 */
const DAYS = Number(process.argv[2] ?? 2000);
const CITY = OPEN.find((id) => id === (process.argv[3] ?? 'normal'));
if (!CITY) throw new Error(`There’s ${OPEN.join(', ')}`);

const maxed: Save = { ...newSave(), allOpen: true, perks: Object.fromEntries(PERK_LIST.map((perk) => [perk.id, perk.ranks])) };

/** Who turns up for them. Nobody's a beginner in a city that wasn't open to one. */
const basics = (save: Save): boolean => CITY === 'normal' && onBasics(save);

const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length);
const percent = (value: number) => `${(value * 100).toFixed(0)}%`.padStart(4);

function report(label: string, save: Save, style: Style, quick = false) {
  const runs: Run[] = [];
  const traces: Trace[] = [];
  for (let seed = 1; seed <= DAYS; seed++) {
    // The inspector's about as often as he would be for one person playing every day.
    const chase = seed % CHASE.every[0] === 0 ? { chase: { again: seed % 2 === 0 } } : {};
    const run = startRun({ seed: seed * 7907, city: CITY, loadout: loadoutFor(save, quick), known: save.known, basics: basics(save), quick, ...(!quick && chase) });
    traces.push(play(run, style));
    runs.push(run);
  }
  const kept = runs.map((run) => run.results.filter((result) => result.onTime).length);
  const reached = Array.from({ length: JOURNEYS }, (_, i) => runs.filter((run) => run.results.length > i));
  const onTimeAt = reached.map((list, i) => mean(list.map((run) => (run.results[i]?.onTime ? 1 : 0))));
  console.log(
    `${label.padEnd(22)} finish ${percent(mean(runs.map((run) => (run.ending === 'complete' ? 1 : 0))))}` +
      `  perfect ${percent(mean(kept.map((n) => (n === JOURNEYS ? 1 : 0))))}` +
      `  broke ${percent(mean(runs.map((run) => (run.ending === 'broke' ? 1 : 0))))}` +
      `  kept ${mean(kept).toFixed(2)}` +
      `  on time ${onTimeAt.map(percent).join('')}` +
      `  score ${mean(runs.map((run) => scoreRun(run).total)).toFixed(0).padStart(4)}` +
      `  mins ${(mean(traces.map((trace) => trace.seconds)) / 60).toFixed(1)}`,
  );
  return { runs, traces };
}

console.log(`${DAYS} days each, in ${CITY}. "on time" is per journey, for those who got that far.\n`);
for (const style of STYLES) report(`${style.name}, new player`, newSave(), style);
console.log();
for (const style of STYLES) report(`${style.name}, every perk`, maxed, style);
console.log('\nshort days, where perfect and the later columns don’t apply');
for (const style of STYLES) report(`${style.name}, new player`, newSave(), style, true);
for (const style of STYLES) report(`${style.name}, every perk`, maxed, style, true);

const human = STYLES[0] as Style;
/** Somebody new, apart from these companies having heard of them. */
const knownTo = (ids: readonly CompanyId[]): Save => ({ ...newSave(), days: LOYALTY.quiet, loyalty: { ...NOBODY, ...Object.fromEntries(ids.map((id) => [id, LOYALTY.step])) } });
console.log();
for (const id of COMPANY_IDS) report(`human, ${COMPANIES[id].short}`, knownTo([id]), human);
report('human, all three', knownTo(COMPANY_IDS), human);

const { runs, traces } = report('\nhuman again', newSave(), human);

const journeys = runs.flatMap((run) => run.results);
console.log(`\nper booking: ${mean(traces.map((t) => t.bookingSeconds / Math.max(1, t.offers))).toFixed(1)}s, refused ${percent(
  traces.reduce((s, t) => s + t.refusals, 0) / traces.reduce((s, t) => s + t.offers, 0),
)}`);
console.log(`per day: ${mean(traces.map((t) => t.strandings)).toFixed(2)} breakdowns, ${mean(traces.map((t) => t.cancellations)).toFixed(2)} cancellations`);
console.log('money after each journey:', Array.from({ length: JOURNEYS }, (_, i) =>
  mean(runs.flatMap((run) => (run.results[i] ? [run.results[i].moneyAfter] : []))).toFixed(0)).join(' → '));
const missed = Object.groupBy(journeys, (journey) => journey.missed ?? 'onTime');
console.log('journeys:', Object.entries(missed).map(([why, list]) => `${why} ${percent((list?.length ?? 0) / journeys.length).trim()}`).join(', '));

const asked = traces.flatMap((trace) => trace.ways);
const went = journeys.filter((journey) => (journey.conditions ?? []).some((id) => CONDITIONS[id].districts ?? CONDITIONS[id].sites)).length;
console.log(`which way: asked on ${((asked.length / journeys.length) * 100).toFixed(1)}% of journeys, which is ${percent(asked.length / Math.max(1, went)).trim()} of those with something local going on`);

const tally = (key: 'encounters' | 'bands') => {
  const all: Record<string, number> = {};
  for (const trace of traces) for (const [id, n] of Object.entries(trace[key])) all[id] = (all[id] ?? 0) + n;
  const total = Object.values(all).reduce((sum, n) => sum + n, 0);
  return Object.entries(all).sort((a, b) => b[1] - a[1]).map(([id, n]) => `${id} ${((n / total) * 100).toFixed(1)}%`).join(', ');
};
console.log('\ndice:', tally('bands'));
console.log('encounters:', tally('encounters'));

const chased = runs.filter((run) => run.chase);
const [away = [], caught = []] = (['away', 'caught'] as const).map((how) => chased.filter((run) => run.chase?.ended === how));
const visits = caught.flatMap((run) => run.results.flatMap(({ highlights }) => highlights.filter(({ encounter }) => encounter?.id === INSPECTOR.id)));
console.log(`the inspector: on ${percent(chased.length / runs.length).trim()} of days, lost on ${percent(away.length / chased.length).trim()} of those and caught them on ${percent(caught.length / chased.length).trim()}, which went well ${percent(mean(visits.map(({ good }) => (good ? 1 : 0)))).trim()} of the time, for ƒ${mean(visits.map(({ money }) => money)).toFixed(0)} and ${mean(visits.map(({ minutes }) => minutes)).toFixed(1)} minutes`);

/** How long it takes to get good, for somebody who plays the same way every time. */
const careers = Array.from({ length: Math.min(150, DAYS) }, (_, career) => {
  let save = newSave();
  let firstWin = 0;
  const levels: number[] = [];
  const repeats: number[] = [];
  const finished: number[] = [];
  const loyalty: number[][] = [];
  let slips = 0;
  const ties: number[] = [];
  for (let day = 1; day <= 20; day++) {
    const { known, met, heard } = save;
    // They only ever go to the one city, so he always comes to that.
    const run = startRun({ seed: career * 1000 + day, city: CITY, loadout: loadoutFor(save), known, met, heard, trips: tripsIn(save), shown: save.shown, journeys: journeysOn(save), firstDay: day === 1, basics: basics(save), ...chaseFor(save, markedIn(save) ?? CITY), promised: promisedIn(save, CITY) });
    play(run, human);
    repeats.push(run.seen.filter((id) => heard.includes(id)).length / Math.max(1, run.seen.length));
    const before = save.loyalty;
    const settles = trackDay(save) === TRACK.days;
    save = bank(save, run);
    if (settles) ties.push(save.wanted.length > 0 ? 1 : 0);
    // They don't mind which.
    if (save.wanted[0]) save = chooseCompany(save, pick({ rng: career * 1000 + day }, save.wanted));
    finished.push(run.ending === 'complete' ? 1 : 0);
    loyalty.push(COMPANY_IDS.map((id) => save.loyalty[id]));
    slips += COMPANY_IDS.filter((id) => standingAt(save.loyalty[id]) < standingAt(before[id])).length;
    while (perksOwed(save) > 0) save = takePerk(save, (perkChoices(save)[0] as { id: Parameters<typeof takePerk>[1] }).id);
    levels.push(levelFor(save.points).number);
    if (!firstWin && run.ending === 'complete') firstWin = day;
  }
  return { firstWin, levels, repeats, finished, loyalty, slips, ties };
});
const wins = careers.map((career) => career.firstWin).filter((day) => day > 0).sort((a, b) => a - b);
console.log(`\ncareers: first finished day is day ${wins[Math.floor(wins.length / 2)]} (median), ${percent(wins.length / careers.length)} manage it within 20`);
console.log('level after day 1, 3, 5, 10, 20:', [0, 2, 4, 9, 19].map((i) => mean(careers.map((c) => c.levels[i] ?? 0)).toFixed(1)).join(', '));
console.log('open after this many days, for half of them and for nine in ten:', OPENINGS.map((opening) => {
  const after = careers.map(({ levels }) => (levels.findIndex((level) => level >= opening.level) + 1 || Infinity)).sort((a, b) => a - b);
  return `${'city' in opening ? opening.city : `the other ${opening.drivers.length} drivers`} ${after[Math.floor(after.length / 2)]} and ${after[Math.floor(after.length * 0.9)]}`;
}).join(', '));
console.log('encounters they’ve had before, on day 2, 3, 4, 5, 10:', [1, 2, 3, 4, 9].map((i) => percent(mean(careers.map((c) => c.repeats[i] ?? 0))).trim()).join(', '));
console.log('finished on days 1–4, 5–12, 13–20:', [[0, 4], [4, 12], [12, 20]].map(([from, to]) => percent(mean(careers.flatMap((c) => c.finished.slice(from, to)))).trim()).join(', '));
console.log(`points with ${COMPANY_IDS.map((id) => COMPANIES[id].short).join(', ')} after day 4, 8, 12, 20:`, [3, 7, 11, 19].map((i) => COMPANY_IDS.map((_, which) => mean(careers.map((c) => c.loyalty[i]?.[which] ?? 0)).toFixed(0)).join('/')).join(', '));
console.log(`the fourth day ends in a tie ${percent(mean(careers.flatMap((c) => c.ties))).trim()} of the time`);
console.log(`a company thinks less of them ${mean(careers.map((c) => c.slips)).toFixed(1)} times in 20 days`);
