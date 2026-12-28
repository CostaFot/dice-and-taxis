/**
 * node scripts/balance.ts                        everything, about an hour on four cores
 * node scripts/balance.ts kev doris           these drivers, on their own and at every stage, and their packs
 * node scripts/balance.ts kev=4 doris=2       the same, judged against these stars and not the ones they've got
 * node scripts/balance.ts --only=packs        drivers, stages, packs, difficulty, progression or rules, with commas between
 * node scripts/balance.ts --days=400          fewer days, for a rough answer
 * node scripts/balance.ts --out=report.md     keeps the report as well
 *
 * It says what isn't what was expected, by `balance/rules.ts`, and never what to do about it.
 * It only fails if it can't run. Deviations aren't failures.
 */
import { writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { COMPANY_IDS, WORKS_FOR } from '../src/content/companies.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { PACKS } from '../src/content/packs.ts';
import { POWERS } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { traitIdsOf } from '../src/game/familiar.ts';
import { DICE, FARE, MARKET, STARS } from '../src/game/tuning.ts';
import type { CityId, Driver, DriverId, Stars } from '../src/game/types.ts';
import { bandText, type Deviation, judge, judgeJourneys, judgePack, judgeStage, starsFor } from './balance/checks.ts';
import { type Careers, type Day, type Job, measure, type Prices, type Solo } from './balance/measure.ts';
import { DIFFICULTY, NUMBERS, PACK_RULES, PLAIN, PRICES, PROGRESSION } from './balance/rules.ts';

if (!isMainThread) {
  parentPort?.on('message', (job: Job) => parentPort?.postMessage(measure(job)));
} else {
  await main();
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const option = (name: string) => args.find((arg) => arg.startsWith(`--${name}=`))?.split('=')[1];
  const unknown = args.find((arg) => arg.startsWith('--') && !/^--(only|days|out)=./.test(arg));
  if (unknown) throw new Error(`Don’t know ${unknown}. There’s --only=, --days= and --out=.`);

  const AREAS = ['drivers', 'stages', 'packs', 'difficulty', 'progression', 'rules'] as const;
  const only = option('only')?.split(',');
  const stray = only?.find((area) => !(AREAS as readonly string[]).includes(area));
  if (stray) throw new Error(`Don’t know ${stray}. There’s ${AREAS.join(', ')}.`);

  const days = Number(option('days') ?? 2000);
  if (!(days >= 1)) throw new Error('--days wants a number');

  const targets = new Map<DriverId, Stars>();
  const named: Driver[] = [];
  for (const arg of args.filter((each) => !each.startsWith('--'))) {
    const [id, stars] = arg.split('=');
    const found = DRIVERS.find((d) => d.id === id);
    if (!found) throw new Error(`No driver called ${id}. They go by their ids in src/content/drivers.ts.`);
    if (stars !== undefined && !STARS.includes(Number(stars) as Stars)) throw new Error(`${arg}: stars go from 1 to 5`);
    if (!named.includes(found)) named.push(found);
    if (stars !== undefined) targets.set(found.id, Number(stars) as Stars);
  }
  /** The stars somebody's judged against. */
  const target = (d: Driver): Stars => targets.get(d.id) ?? d.stars;

  // Naming drivers is asking about them, and not about the whole game.
  const wants = (area: (typeof AREAS)[number]) => (only ? only.includes(area) : named.length === 0 || ['drivers', 'stages', 'packs'].includes(area));
  const subjects = named.length > 0 ? named : [...DRIVERS];
  const packs = PACKS.filter((pack) => named.length === 0 || pack.drivers.some((id) => named.some((d) => d.id === id)));

  /* Playing */

  const size = Math.max(1, availableParallelism());
  const workers = Array.from({ length: size }, () => new Worker(new URL(import.meta.url)));
  const waiting: { job: Job; done: (result: never) => void; failed: (why: Error) => void }[] = [];
  const idle = [...workers];
  let played = 0;
  let asked = 0;
  const next = () => {
    while (idle.length > 0 && waiting.length > 0) {
      const worker = idle.pop() as Worker;
      const { job, done, failed } = waiting.shift() as (typeof waiting)[number];
      const failure = (why: Error) => failed(why);
      worker.once('error', failure);
      worker.once('message', (result) => {
        worker.off('error', failure);
        process.stderr.write(`\r${++played} of ${asked} measured `);
        idle.push(worker);
        done(result as never);
        next();
      });
      worker.postMessage(job);
    }
  };
  /** The same job is only ever played once. */
  const results = new Map<string, Promise<unknown>>();
  const run = <T>(job: Job): Promise<T> => {
    const key = JSON.stringify(job);
    let result = results.get(key);
    if (!result) {
      asked++;
      result = new Promise((done, failed) => {
        waiting.push({ job, done, failed });
        queueMicrotask(next);
      });
      results.set(key, result);
    }
    return result as Promise<T>;
  };

  const homeOf = (d: Driver): CityId => d.city ?? 'normal';
  const alone = (d: Driver | null, city: CityId, many: number, how: 'equal' | 'own' = 'equal', stars: Stars = 3) =>
    run<Solo>({ kind: 'solo', id: d?.id ?? null, city, how, stars, days: many });
  /** Cities are measured over fewer days, because there are three more of them. */
  const stageDays = Math.max(1, Math.round(days * 0.3));

  /** How much noisier this run is than a full one. */
  const wider = Math.max(1, Math.sqrt(2000 / days));

  const deviations: Deviation[] = [];
  const accepted: string[] = [];
  const tables: string[] = [];
  const checked: string[] = [];

  /* Drivers, and packs, which need them measured */

  const needed = new Map<DriverId, Driver>();
  if (wants('drivers') || wants('stages')) for (const d of subjects) needed.set(d.id, d);
  if (wants('packs')) for (const id of packs.flatMap((pack) => pack.drivers)) needed.set(id, DRIVERS.find((d) => d.id === id) as Driver);

  const measured = new Map<DriverId, Solo>(await Promise.all([...needed.values()].map(async (d) => [d.id, await alone(d, homeOf(d), days)] as const)));

  if (wants('drivers')) {
    const plain = await alone(null, 'normal', days);
    checked.push(`drivers: ${subjects.length}, ${days} days each on equal price and dice. A plain taxi scores ${plain.kept.toFixed(2)}.`);
    if (Math.abs(plain.kept - PLAIN.score) > PLAIN.within) {
      deviations.push({
        area: 'drivers',
        subject: 'The yardstick (a taxi with no traits)',
        expected: `${PLAIN.score}`,
        measured: plain.kept.toFixed(2),
        comment: `The star bands were set around ${PLAIN.score}. The game has moved since, and the bands haven’t. Every driver here is read against the bands as written.`,
      });
    }
    for (const d of subjects) {
      const { kept } = measured.get(d.id) as Solo;
      const judged = judge(d, kept, target(d), POWERS[d.id] !== undefined, wider);
      if (judged.deviation) deviations.push(judged.deviation);
      if (judged.accepted) accepted.push(judged.accepted);
    }
    if (named.length > 0) {
      const rows = await Promise.all(
        subjects.map(async (d) => {
          const own = await alone(d, homeOf(d), days, 'own', target(d));
          const { kept } = measured.get(d.id) as Solo;
          return `| ${d.name} | ${d.stars}★ | ${target(d)}★ | ${bandText(target(d))} | ${kept.toFixed(2)} | ${starsFor(kept)}★ | ${own.kept.toFixed(2)} |`;
        }),
      );
      tables.push(['| Driver | Has | Judged as | Band | Equal terms | Plays like | Own price, dice and fare as judged |', '| --- | --- | --- | --- | --- | --- | --- |', ...rows].join('\n'));
    }
    if (targets.size > 0) {
      // What moving them does to the three companies, which keep level at every rating.
      for (const stars of STARS) {
        const counts = COMPANY_IDS.map((id) => DRIVERS.filter((d) => target(d) === stars && WORKS_FOR[d.id] === id).length);
        if (Math.max(...counts) - Math.min(...counts) > 1) {
          deviations.push({ area: 'drivers', subject: `Taxi companies at ${stars}★, with the targets`, expected: 'no more than one apart', measured: COMPANY_IDS.map((id, i) => `${id} ${counts[i]}`).join(', '), comment: 'test/companies.test.ts holds them to this.' });
        }
      }
    }
  }

  if (wants('stages')) {
    const cities = DIFFICULTY.order.cities;
    const plainHome = await alone(null, 'normal', stageDays);
    const plainFull = await alone(null, 'normal', days);
    await Promise.all(
      subjects.map(async (d) => {
        const label = `${d.name} (${d.id})`;
        const full = measured.get(d.id) ?? (await alone(d, homeOf(d), days));
        const journeys = judgeJourneys(label, full.journeys, (await alone(null, homeOf(d), days)).journeys, target(d), wider);
        if (journeys) deviations.push(journeys);
        for (const city of cities.filter((each) => (d.city ? each === d.city && each !== 'normal' : each !== 'normal'))) {
          const [there, plain] = await Promise.all([alone(d, city, stageDays), alone(null, city, stageDays)]);
          const off = judgeStage(label, city, there.kept, plain.kept, plainHome.kept, target(d), wider);
          if (off) deviations.push(off);
        }
      }),
    );
    checked.push(`stages: ${subjects.length} drivers in each city they work, ${stageDays} days each, and journey by journey at home. A plain taxi’s journeys in Normal City: ${plainFull.journeys.map((rate) => `${Math.round(rate * 100)}%`).join(', ')}.`);
  }

  if (wants('packs')) {
    for (const pack of packs) {
      const members = pack.drivers.map((id) => {
        const d = DRIVERS.find((each) => each.id === id) as Driver;
        return { id, name: d.name, stars: target(d), traits: traitIdsOf(d).map((trait) => TRAITS[trait]), kept: (measured.get(id) as Solo).kept };
      });
      deviations.push(...judgePack(pack, members));
      // Without `drivers`, or with others named, the members haven't been judged yet.
      for (const member of members) {
        if (wants('drivers') && subjects.some((d) => d.id === member.id)) continue;
        const d = DRIVERS.find((each) => each.id === member.id) as Driver;
        const judged = judge(d, member.kept, target(d), POWERS[d.id] !== undefined, wider);
        if (judged.deviation) deviations.push(judged.deviation);
        if (judged.accepted) accepted.push(judged.accepted);
      }
      checked.push(`packs: ${pack.name}, ${members.length} of ${PACK_RULES.places}, ${members.reduce((sum, m) => sum + m.kept, 0).toFixed(1)} appointments added up.`);
    }
  }

  /* The game as a whole */

  const percent = (share: number) => share * 100;
  const off = (area: Deviation['area'], subject: string, expected: string, measuredAs: string, comment: string) =>
    deviations.push({ area, subject, expected, measured: measuredAs, comment });
  const near = (subject: string, share: number, expected: number, from: string) => {
    const got = percent(share);
    if (Math.abs(got - expected) <= DIFFICULTY.within) return;
    off('stages', subject, `about ${expected}%`, `${got.toFixed(0)}%`, `${got > expected ? 'Easier' : 'Harder'} than written in ${from}.`);
  };

  if (wants('difficulty')) {
    const whole = (city: CityId, quick = false, perks = false) => run<Day>({ kind: 'day', city, days, quick, perks });
    const [cities, short, perks] = await Promise.all([
      Promise.all(DIFFICULTY.order.cities.map(async (city) => ({ city, ...(await whole(city)) }))),
      whole('normal', true),
      whole('normal', false, true),
    ]);
    const home = cities[0] as Day;
    for (const [city, expected] of Object.entries(DIFFICULTY.finish.by)) near(`New player finishes a full day, ${city}`, (cities.find((each) => each.city === city) as Day).finish, expected, DIFFICULTY.finish.from);
    near('New player keeps all five, normal', home.perfect, DIFFICULTY.perfect.normal, DIFFICULTY.perfect.from);
    near('New player finishes a short day, normal', short.finish, DIFFICULTY.short.normal, DIFFICULTY.short.from);
    if (percent(perks.finish) < DIFFICULTY.perks.finishAtLeast) off('stages', 'Every perk, finishes a full day', `${DIFFICULTY.perks.finishAtLeast}% or more`, `${percent(perks.finish).toFixed(0)}%`, DIFFICULTY.perks.from);
    near('Every perk, keeps all five', perks.perfect, DIFFICULTY.perks.perfect, DIFFICULTY.perks.from);
    cities.slice(1).forEach((city, i) => {
      const before = cities[i] as (typeof cities)[number];
      if (percent(city.finish - before.finish) > 2) off('stages', `${city.city} against ${before.city}`, `${city.city} no easier`, `${percent(city.finish).toFixed(0)}% against ${percent(before.finish).toFixed(0)}% finished`, DIFFICULTY.order.from);
    });
    for (const { city, onTime } of cities) {
      const last = onTime.at(-1) as number;
      const gentlest = Math.min(onTime[0] as number, onTime[1] as number);
      const hardestMiddle = Math.max(...onTime.slice(2));
      if (last > Math.min(...onTime) + 0.02 || gentlest < hardestMiddle - 0.02) {
        off('stages', `How the day goes, ${city}`, 'first two highest, last lowest', onTime.map((rate) => `${percent(rate).toFixed(0)}%`).join(', '), DIFFICULTY.journeys.from);
      }
    }
    tables.push(['| Day, new player | Finished | All kept | On time, journey by journey |', '| --- | --- | --- | --- |', ...[...cities.map((c) => [c.city, c] as const), ['short, normal', short] as const, ['every perk, normal', perks] as const].map(([name, d]) => `| ${name} | ${percent(d.finish).toFixed(0)}% | ${percent(d.perfect).toFixed(0)}% | ${d.onTime.map((rate) => `${percent(rate).toFixed(0)}%`).join(', ')} |`)].join('\n'));
    checked.push(`difficulty: ${days} days of each.`);
  }

  if (wants('progression')) {
    const careers = Math.max(10, Math.round(days * 0.1));
    const [opened, asks] = await Promise.all([
      run<Careers>({ kind: 'careers', careers, days: 14 }),
      run<Prices>({ kind: 'prices', days: days * 2 }),
    ]);
    const when = (day: number | null) => (day === null || day === Infinity ? 'not in 14' : `day ${day}`);
    for (const [name, [half, most]] of Object.entries(opened)) {
      const expected = PROGRESSION.opens[name];
      if (!expected) off('progression', `${name} opens`, 'written down', `${when(half)} and ${when(most)}`, `Nothing in the check says when. ${PROGRESSION.from}.`);
      else if (half !== expected[0] || most !== expected[1]) off('progression', `${name} opens (half, nine in ten)`, `${when(expected[0])} and ${when(expected[1])}`, `${when(half)} and ${when(most)}`, PROGRESSION.from);
    }
    for (const [stars, expected] of Object.entries(PRICES.asks)) {
      const got = asks[Number(stars)];
      // Nobody asked, so there is no price to judge. A missing rating is the next check's job.
      if (got === undefined) continue;
      if (Math.abs(got - expected) > PRICES.within) off('progression', `${stars}★ asking price, first journey`, `about ƒ${expected}`, `ƒ${got}`, PRICES.from);
    }
    // Each set of people somebody can be offered has to have every rating, or that rating's share quietly goes to the others.
    for (const city of DIFFICULTY.order.cities) {
      for (const basics of city === 'normal' ? [true, false] : [false]) {
        const pool = DRIVERS.filter((d) => !traitIdsOf(d).some((id) => TRAITS[id].nightsOnly) && (d.city ? d.city === city : !basics || !POWERS[d.id]));
        const counts = STARS.map((stars) => pool.filter((d) => d.stars === stars).length);
        if (counts.some((n) => n < 3)) off('progression', `Who can turn up by day, ${city}${basics ? ', before level 4' : ''}`, 'three or more of every rating', counts.map((n, i) => `${i + 1}★ ${n}`).join(', '), 'test/content.test.ts asks this of everybody together.');
      }
    }
    checked.push(`progression: ${careers} new players over 14 days, and what’s asked on ${days * 2} first journeys.`);
  }

  if (wants('rules')) {
    const same = (subject: string, expected: readonly number[], actual: readonly number[]) => {
      if (expected.join() !== actual.join()) off('rules', subject, expected.join(', '), actual.join(', '), `tuning.ts and ${NUMBERS.from} disagree.`);
    };
    same('Stars on the dice', NUMBERS.dice, STARS.map((s) => DICE.stars[s]));
    same('Fares by stars', NUMBERS.fare, STARS.map((s) => FARE.stars[s]));
    same('Extra on top by stars', NUMBERS.premium, STARS.map((s) => FARE.premium[s]));
    same('In a hundred on offer, first journey', NUMBERS.firstJourney, STARS.map((s) => MARKET.mix[s][0]));
    same('In a hundred on offer, last journey', NUMBERS.lastJourney, STARS.map((s) => MARKET.mix[s][1]));
    checked.push('rules: tuning.ts against the decisions.');
  }

  await Promise.all(workers.map((worker) => worker.terminate()));
  process.stderr.write('\n');

  /* The report */

  const cell = (text: string) => text.replaceAll('|', '\\|');
  const lines = ['# Balance check', '', ...checked.map((each) => `- ${each}`), ''];
  if (days < 2000) lines.push(`Run on ${days} days where a full check has 2000, so small gaps may be chance.`, '');
  const count = (area: Deviation['area']) => deviations.filter((each) => each.area === area).length;
  const areas = (['rules', 'drivers', 'packs', 'stages', 'progression'] as const).filter((area) => count(area) > 0);
  lines.push(`## Deviations: ${deviations.length}${areas.length > 0 ? ` (${areas.map((area) => `${area} ${count(area)}`).join(', ')})` : ''}`, '');
  if (count('stages') > 0) lines.push('No written rule says how one driver should do in one city or on one journey. Those rows go by this check’s own: stars should mean the same everywhere.', '');
  for (const area of areas) {
    const found = deviations.filter((each) => each.area === area).sort((a, b) => a.subject.localeCompare(b.subject));
    if (found.length === 0) continue;
    lines.push(`### ${area}`, '', '| Subject | Expected | Measured | Comment |', '| --- | --- | --- | --- |', ...found.map((each) => `| ${cell(each.subject)} | ${cell(each.expected)} | ${cell(each.measured)} | ${cell(each.comment)} |`), '');
  }
  if (accepted.length > 0) lines.push('## Agreed exceptions', '', ...[...new Set(accepted)].map((each) => `- ${each}`), '');
  if (tables.length > 0) lines.push('## Figures', '', tables.join('\n\n'), '');
  const report = lines.join('\n');
  console.log(report);
  const out = option('out');
  if (out) writeFileSync(out, report);
}
