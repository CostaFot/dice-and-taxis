import { createServer } from 'vite';
import { APPOINTMENTS } from '../src/content/appointments.ts';
import { CHAT } from '../src/content/chat.ts';
import { CITIES, OPEN } from '../src/content/cities.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { driver, DRIVERS } from '../src/content/drivers.ts';
import { PACKED, PACKS, REGULARS } from '../src/content/packs.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { GOSSIP } from '../src/content/gossip.ts';
import { PERK_LIST } from '../src/content/perks.ts';
import { EVERY_DAY, SHORT_DAYS, SURGE_REASONS } from '../src/content/words.ts';
import { FORMS, MOVES, POWERS } from '../src/content/powers.ts';
import { SONGS } from '../src/content/songs.ts';
import { cityOf } from '../src/game/city.ts';
import { advance, perform } from '../src/game/engine.ts';
import { PRESSES } from '../src/content/papers/index.ts';
import { nameIn, plain } from '../src/game/gossip.ts';
import { frontPage } from '../src/game/paper.ts';
import { isTurn, movesNow, owe } from '../src/game/powers.ts';
import { slipIn } from '../src/game/familiar.ts';
import { citiesFor, type History, historyWith, loadoutFor, milestoneOf, newSave, type Save, scoreRun } from '../src/game/progress.ts';
import { remarks } from '../src/game/remark.ts';
import { startRun } from '../src/game/run.ts';
import { partingFrom } from '../src/game/singing.ts';
import { timeLeft } from '../src/game/time.ts';
import { bigIn } from '../src/game/track.ts';
import { SOMEBODY } from '../src/game/you.ts';
import { standingAt } from '../src/game/companies.ts';
import type { Theme } from '../src/sound/themes/theme.ts';
import { isDialogue } from '../src/ui/format.ts';
import { sayToday } from '../src/ui/today.ts';
import { COMPANIES, COMPANY_IDS, STANDINGS, WORKS_FOR } from '../src/content/companies.ts';
import { FAMILIAR, LOYALTY, OPENS_AT } from '../src/game/tuning.ts';
import type { Band, CityId, ConditionId, Driver, DriverId, Gossip, Highlight, Loyalty, Ride, Run } from '../src/game/types.ts';
import { dayWith, play as playedBy, type Style, STYLES } from './bot.ts';
import { browser, type Page, sleep } from './browser.ts';
import { at, booking, called, fork, meet, newRun, riding, until } from '../test/helpers.ts';

/**
 * Looks for anything that spills, overlaps, gets cut short or is too small to press.
 *
 * npm run screens          the city to choose, the countdown, everything that can be going on, the inspector, the biggest sums, every driver's report, the results coming up a bit at a time, every choice, every driver, everything they can turn into, the cards that explain it, their dossier, the emblems that say where they drive and everything they say about each other and to the player, the photo, who's travelling, everything a day can bring, a phone on its side, the front page with and without the city's two papers commenting on every size of phone, then a few days played through the real buttons
 * npm run screens -- 10    ten days instead
 *
 * Set PORT if something else is using 5199, and ONLY=papers,comments,play for some of it.
 */
const DAYS = Number(process.argv[2] ?? 3);
const PORT = Number(process.env.PORT ?? 5199);
const HOME = `http://localhost:${PORT}/`;

/** The heights are what's left once the browser has had its share. */
const PHONES = [
  [360, 640],
  [375, 553],
  [375, 664],
  [390, 844],
  [430, 932],
] as const;
/** Enough of them for anything that takes a while. */
const THREE = [PHONES[0], PHONES[2], PHONES[3]];

const BANDS: readonly Band[] = ['disaster', 'rough', 'fine', 'brilliant'];

/** Something in each city that you can go through or round, on the first journey of the day. */
const CROSSROADS: Partial<Record<CityId, ConditionId>> = { normal: 'pigeons', future: 'parkingRevolt', fantasy: 'dragon', eldritch: 'roofCount' };

/** Runs in the page. */
function look(): string[] {
  const found: string[] = [];
  const phone = (document.querySelector('.phone') as HTMLElement).getBoundingClientRect();
  const say = (what: string, element: Element) => found.push(`${what}: ${element.textContent.trim().slice(0, 50)}`);
  for (const element of document.querySelectorAll<HTMLElement>('.phone :is(button, h1, p, li, dd, span)')) {
    if (element.getClientRects().length === 0 || element.closest('svg, [popover], .unseen')) continue;
    const box = element.getBoundingClientRect();
    const scrolls = element.closest('.scroll, .rows') !== null;
    // Drivers slide in from the side, so they're allowed to be off it.
    if (!element.closest('.row') && (box.right > phone.right + 1 || box.left < phone.left - 1)) say('off the side', element);
    if (!scrolls && !element.closest('.unlocks') && box.bottom > phone.bottom + 1) say('off the bottom', element);
    if (element.scrollWidth > element.clientWidth + 1 && element.clientWidth > 0 && getComputedStyle(element).overflowX === 'hidden') say('cut short', element);
    if (element.matches('.ability') && element.scrollWidth > element.clientWidth) say('cut short', element);
    if (element.matches('.row-line, .gauge, .move, .choice, .ability') && element.scrollHeight > element.clientHeight + 1) say('cut short', element);
    // A badge can't be any bigger without covering something else, and neither can an emblem.
    const least = element.matches('.badge-trait') ? 26 : element.matches('.emblem') ? 24 : 43.5;
    if (element.matches('button:not(.pill-home, .link)') && (!scrolls || element.matches('.badge-trait, .emblem')) && box.height < least) say('too small to press', element);
  }
  // Whatever can be pressed has an edge, which could be on something inside it. Pictures and underlined words are neither here nor there.
  const shadow = (element: Element, part?: string) => getComputedStyle(element, part).boxShadow;
  for (const button of document.querySelectorAll<HTMLElement>('.app button:not(.link, .opens, .me, .photo-top .me, .profile .photo, .stranger, .unreleased, .emblem, .villain > button, .dossier-face, .switch)')) {
    if (button.getClientRects().length === 0) continue;
    if ([button, ...button.querySelectorAll('span')].every((part) => shadow(part) === 'none') && shadow(button, '::before') === 'none') say('doesn’t look like a button', button);
  }
  for (const element of document.querySelectorAll<HTMLElement>('.app :not(svg *, button, button *)')) if (/inset/.test(shadow(element)) && /0px [23]px 0px 0px/.test(shadow(element))) say('looks like a button and isn’t one', element);
  // A browser lets people select what's in a dialog, whatever the app says about the rest.
  for (const box of document.querySelectorAll('dialog[open], [popover]')) if (![...box.querySelectorAll('*'), box].every((part) => getComputedStyle(part).userSelect === 'none')) say('can be selected', box);
  // Two or three words each, side by side. Any more and it's a paragraph again.
  for (const line of document.querySelectorAll('.going-on-does, .where, .so-far')) if (line.getBoundingClientRect().height > (line.querySelector('.going-on-why') ? 40 : 26)) say('takes more than a line', line);
  // The minutes left are on the map, which isn't much of one on a short phone.
  const [sign, face] = ['.going', '.me'].map((which) => document.querySelector(which)?.getBoundingClientRect());
  if (sign && face && sign.top < face.bottom && sign.right > face.left) say('behind your face', document.querySelector('.going') as Element);
  // So are the ones you've got while you're choosing, and those hang down over whatever's in the windscreen.
  const note = document.querySelector('.clock-note');
  const under = note?.getBoundingClientRect();
  for (const other of note ? document.querySelectorAll('.me, .view .gauge, .view .opens') : []) {
    const box = other.getBoundingClientRect();
    if (under && under.right > box.left && under.left < box.right && under.bottom > box.top && under.top < box.bottom) say('runs into the minutes left', other);
  }
  // However a list of results went, they're all the same size and what they're about starts in the same place.
  for (const list of document.querySelectorAll('.highlights, .moves-it')) {
    const labels = [...list.querySelectorAll<HTMLElement>('.result')];
    if (new Set(labels.map((label) => [label.offsetWidth, label.offsetHeight].join('×'))).size > 1) say('results of different sizes', list);
    if (new Set([...list.querySelectorAll('.highlight > p')].map((words) => Math.round(words.getBoundingClientRect().left))).size > 1) say('titles that don’t line up', list);
    for (const label of labels) if (label.scrollWidth > label.clientWidth + 1) say('cut short', label);
  }
  // What a ride would leave you with is the exception, because no better and no worse is an answer.
  for (const change of document.querySelectorAll('.change:not(.wallet *)')) if (/±|[+−]ƒ0(?!\d)/.test(change.textContent)) say('comes to nothing', change);
  // The 8 belongs to the line, so nothing else is allowed near it.
  const goal = document.querySelector('.track-goal')?.getBoundingClientRect();
  for (const sum of goal ? document.querySelectorAll('.sums > li') : []) if (goal && sum.getBoundingClientRect().top < goal.bottom - 1) say('runs into the 8', sum);
  for (const panel of document.querySelectorAll('.facts, .stepper p')) if (panel.scrollWidth > panel.clientWidth + 1) say('wider than its panel', panel);
  // The paper hides whatever's off the bottom of it, and the photo gives way before that. It might still
  // be on its way in, so these go by the size it's going to be.
  const paper = document.querySelector('.paper');
  if (paper && paper.scrollHeight > paper.clientHeight + 1) say('off the paper', paper);
  // With two comments and what happened under it there's only so much to give.
  if (paper && (paper.querySelector('.press') as HTMLElement).offsetHeight < (paper.matches('.paper-comments') ? 90 : 110)) say('no room for the photo', paper);
  // The strip's only as tall as one line, and the second one lands on the checkers.
  for (const line of document.querySelectorAll<HTMLElement>('.results-top strong')) if (line.offsetHeight > 30) say('takes two lines', line);
  // Two names on a line there, and one of the papers has a very long one.
  for (const line of document.querySelectorAll<HTMLElement>('.rival > figcaption')) {
    // Old typefaces think they're taller than anything they've got in them.
    if (line.scrollWidth > line.clientWidth + 1 || line.scrollHeight > line.clientHeight + 4) say('no room for the names', line);
  }
  // Whatever they're saying goes under the button, however much of it there is.
  const shut = document.querySelector('.dossier-shut span');
  const bubble = document.querySelector('.dossier .speech');
  if (shut && bubble && bubble.getBoundingClientRect().top < shut.getBoundingClientRect().bottom) say('under the close button', bubble);
  const next = document.querySelector('.dossier-next span');
  if (next && bubble && bubble.getBoundingClientRect().right > next.getBoundingClientRect().left) say('under the arrow', bubble);
  for (const row of document.querySelectorAll('.row:not(.row-empty)')) {
    const box = row.getBoundingClientRect();
    const who = row.querySelector('.row-who') as HTMLElement;
    // Whatever comes after their name is the end of it.
    const end = row.querySelector('.row-name > :last-child')?.getBoundingClientRect();
    const prices = [...row.querySelectorAll('.row-price > *')].map((price) => price.getBoundingClientRect());
    if (end && prices.some((price) => end.right > price.left && end.bottom > price.top && end.top < price.bottom)) say('runs into the price', row);
    // A joke that doesn't fit has gone off the side.
    const lines = [...who.children].map((line) => line.getBoundingClientRect()).filter((line) => line.height > 0 && line.left < box.right);
    if (lines.some((line) => line.top < box.top - 0.5 || line.bottom > box.bottom + 0.5)) say('too tall for its row', row);
  }
  return found;
}

const problems = new Map<string, Set<string>>();

const report = (problem: string, where: string) => problems.set(problem, (problems.get(problem) ?? new Set()).add(where));

async function check(page: Page, where: string): Promise<void> {
  for (const problem of [...(await page.ask<string[]>(`(${look.toString()})()`)), ...page.errors().map((error) => `error: ${error}`)]) report(problem, where);
}

/** Somebody the way `slots.ts` keeps them, as something to write in a script. */
const passenger = (save: Save, run: Run | null = null, gone = false): string => JSON.stringify(JSON.stringify({ save, run, at: 1, ...(gone && { gone }) }));

/** Opens the app with this much behind you, and in the middle of this day if there is one. */
async function start(page: Page, save: Save, run?: Run): Promise<void> {
  // The app saves on its way out, which would write over what's just been put there.
  await page.ask(`localStorage.setItem('dice-and-taxis:passenger-1', ${passenger(save, run)});
    Storage.prototype.setItem = Storage.prototype.removeItem = () => {}`);
  await page.go(HOME);
}

/** Every gauge there is, for somebody who's been told about them all. Otherwise they'd open while something else was being looked at. */
const GAUGES = Object.values(POWERS).flatMap(({ meter }) => meter?.id ?? []);
/** And about the stopped clock, which has words next to it until they have, and what they're here to do on their first day. */
const TOLD: Save['explained'] = [...GAUGES, 'clock', 'welcome'];
/** How much taller those make a card. */
const FIRST = 25;

/** The same, for somebody who's had this many days already. */
async function open(page: Page, run: Run, days = 1, rest: Partial<Save> = {}): Promise<void> {
  await start(page, { ...newSave(), days, explained: TOLD, ...rest }, run);
  await page.ask(`document.querySelector('.where-to').click()`);
  await sleep(80);
}

/** Every perk there is, for somebody who's never asked to pick one. */
const perks = Object.fromEntries(PERK_LIST.map((perk) => [perk.id, perk.ranks]));

/** Something that helps or hurts this driver, for the little number after their trait. */
const affects = ({ traits, hidden, city = 'normal' }: Driver): ConditionId[] =>
  CONDITION_LIST.filter((item) => item.city === city && [...traits, hidden].some((id) => item.traitMods?.[id])).map(({ id }) => id).slice(0, 1);

const SHEET_TOP = `document.querySelector('.sheet').getBoundingClientRect().top`;

/**
 * Everybody at once, in a list that shows as many as there'd usually be: as strangers, as friends and saying no.
 * Then each of them gets tapped, because nothing but the panel is allowed to change when they are.
 */
async function cast(page: Page): Promise<void> {
  const refusals = Math.max(...DRIVERS.map(({ reject }) => reject.length));
  for (const slots of [3, 4]) {
    for (const city of new Set(DRIVERS.map((d) => d.city ?? 'normal'))) {
      const locals = DRIVERS.filter((d) => (d.city ?? 'normal') === city);
      // A list with nobody else on it would be shorter than it ever is.
      const people = [...locals, ...DRIVERS.filter((d) => !locals.includes(d)).slice(0, Math.max(0, slots - locals.length))];
      const day = startRun({ seed: 1, city, loadout: { ...loadoutFor(newSave()), slots }, known: [] });
      perform(day, { type: 'start' });
      day.market.held = false;
      for (let i = 0; i < 400 && !day.market.slots.every(Boolean); i++) advance(day, 0.1);
      day.market.wave = 99;
      // Something for everybody who likes something, because there's a number for that.
      for (const way of day.journey.ways) way.meets = [...new Set(people.flatMap(affects))];
      const [offer] = day.market.slots;
      if (!offer) throw new Error('Nobody about');
      for (const [width, height] of PHONES) {
        await page.size(width, height);
        // Where everything is with an ordinary list, and before anybody's been tapped, which is where it has to stay.
        await open(page, day);
        const still = await page.ask<number>(SHEET_TOP);
        const tall = await page.ask<number>(`document.querySelector('.rows').offsetHeight`);
        const where = `${width}×${height}, ${slots} drivers`;
        const crowd = async (known: boolean, refusal: number | null) => {
          const run = structuredClone(day);
          run.known = known ? people.map(({ id }) => id) : [];
          run.met = run.known;
          run.market.slots = people.map((d, i) => ({ ...offer, key: 1000 + i, driver: d.id, left: 600, stay: 600 }));
          if (refusal !== null) for (const [i, d] of people.entries()) Object.assign(run.market.slots[i] as object, { says: d.reject[refusal % d.reject.length], saysFor: 600 });
          await open(page, run);
          await page.ask(`(() => { const rows = document.querySelector('.rows'); rows.style.setProperty('--slots', ${slots}); rows.style.maxHeight = '${tall}px'; })()`);
          await sleep(400);
          await check(page, `${where}${known ? ', known' : refusal === null ? '' : ', saying no'}`);
          const count = (what: string) => page.ask<number>(`document.querySelectorAll('.rows ${what}').length`);
          if ((await count('.opens-stranger')) !== (known ? 0 : people.length)) report('the wrong people are new', where);
          if ((await count('.city-emblem')) !== people.filter((d) => d.city).length) report('the wrong people only work here', where);
          // The whole row's a button as well, so whatever's on top of the folder is what a tap gets.
          const buried = await page.ask<number>(`[...document.querySelectorAll('.rows .opens-tab')].filter((tab) => {
            const { x, y, width, height } = tab.getBoundingClientRect();
            const hit = document.elementFromPoint(x + width / 2, y + height / 2);
            return hit?.closest('.rows') && !hit.closest('.opens');
          }).length`);
          if (buried > 0) report('tapping the folder picks the driver and doesn’t open the dossier', where);
        };
        for (let i = 0; i < refusals; i++) await crowd(false, i);
        for (const known of [false, true]) {
          await crowd(known, null);
          // The panel's the same however long the list is.
          if (slots === 3) for (const [i, d] of people.entries()) {
            await page.ask(`document.querySelectorAll('.row-pick')[${i}].click()`);
            await sleep(20);
            for (const problem of await page.ask<string[]>(`(${look.toString()})()`)) if (!/runs into|too tall/.test(problem)) report(problem, `${where}, ${d.id}`);
            if (Math.abs((await page.ask<number>(SHEET_TOP)) - still) > 0.5) report(`moves when you tap: ${d.name}`, where);
          }
        }
      }
    }
  }
  const [narrowest] = PHONES;
  await page.size(...narrowest);
  // Anything that's going on puts a number on somebody's badge, and most drivers can turn up in any city.
  for (const { id, city, traitMods } of CONDITION_LIST) {
    if (!traitMods) continue;
    const run = startRun({ seed: 1, city, loadout: loadoutFor(newSave()), known: [] });
    perform(run, { type: 'start' });
    run.market.held = false;
    for (let i = 0; i < 400 && !run.market.slots.some(Boolean); i++) advance(run, 0.1);
    const offer = run.market.slots.find(Boolean);
    if (!offer) throw new Error('Nobody about');
    run.market.wave = 99;
    for (const way of run.journey.ways) way.meets = [id];
    const people = DRIVERS.filter((d) => (d.city ?? city) === city && [...d.traits, d.hidden].some((trait) => traitMods[trait]));
    run.market.slots = people.map((d, i) => ({ ...offer, key: 1000 + i, driver: d.id, left: 600, stay: 600 }));
    await open(page, run);
    await sleep(400);
    const short = await page.ask<string[]>(`[...document.querySelectorAll('.rows .trait')].filter((badge) => badge.getClientRects().length > 0 && badge.scrollWidth > badge.clientWidth + 1).map((badge) => badge.closest('.row').querySelector('.row-name').textContent + ', ' + badge.textContent)`);
    for (const each of short) report(`cut short: ${each}`, id);
  }
  // Once you're in, their name's next to what they're charging, and at the end of a bad day that's three figures.
  for (const d of DRIVERS) {
    const run = riding(d.id, d.city ? { city: d.city } : {});
    (run.ride as Ride).fare = 125;
    await open(page, run);
    await check(page, `${narrowest.join('×')}, on the way with ${d.id}`);
  }
}

/** Everybody's dossier, with nothing in it, some of it and all of it, saying everything they've got to say. */
async function dossiers(page: Page): Promise<void> {
  // The wordiest thing that's really happened with each of them.
  const past: Partial<Record<DriverId, History>> = {};
  const words = ({ first, last, review, news }: History) => [first?.to, last?.to, review?.text, news?.text].join('').length;
  for (let seed = 0; seed < 300; seed++) {
    const run = startRun({ seed, loadout: loadoutFor(newSave()) });
    playedBy(run, STYLES[seed % STYLES.length] as Style);
    for (const [id, history] of Object.entries(historyWith(newSave(), run)) as [DriverId, History][]) {
      const known = past[id];
      if (!known || words(history) > words(known)) past[id] = history;
    }
  }
  const met = DRIVERS.map((d) => d.id);
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const trips of [0, FAMILIAR.facts[1], FAMILIAR.talent]) {
      const history = trips === 0 ? {} : Object.fromEntries(met.map((id) => [id, { first: null, last: null, review: null, news: null, ...past[id], trips }]));
      await start(page, { ...newSave(), days: 9, met, known: trips === 0 ? [] : met, history });
      for (const [i, d] of DRIVERS.entries()) {
        await page.ask(`document.querySelectorAll('.met .opens')[${i}].click()`);
        // It's smaller than it's going to be while it's on its way in.
        await page.ask(`document.getAnimations().forEach((each) => each.effect.getTiming().iterations !== Infinity && each.finish())`);
        for (let line = 0; line <= d.idle.length; line++) {
          await check(page, `${width}×${height}, ${d.short} after ${trips} journeys`);
          await page.ask(`document.querySelector('.dossier-face').click()`);
        }
        await page.ask(`document.querySelector('.dossier-shut').click()`);
        // It takes a moment when the machine's busy.
        const open = () => page.ask<boolean>(`document.querySelector('.dossier') !== null`);
        for (let waited = 0; waited < 50 && (await open()); waited++) await sleep(20);
        if (await open()) throw new Error(`Can’t shut ${d.name}’s dossier`);
      }
    }
  }
}

/**
 * Drivers with more to them: everything they can turn into, everything you can ask of them, and what you owe
 * anybody afterwards. Nothing on the road scrolls, and nobody should have to scroll to a way out of a disaster.
 */
async function powers(page: Page): Promise<void> {
  const has = Object.entries(POWERS) as [DriverId, NonNullable<(typeof POWERS)[DriverId]>][];
  const road: Record<string, Run> = {};
  for (const [id, { meter, moves, asks }] of has) {
    if (asks) road[`${id}, asking`] = called(id);
    for (const from of meter?.forms.map((form) => form.from) ?? [0]) {
      // As they are, and then once they've been asked for each thing, which is on screen until it's used up.
      for (const move of [null, ...moves.filter((each) => MOVES[each].at.includes('road'))]) {
        const run = riding(id);
        run.money = 995;
        if (run.ride && meter) run.ride.gauge = from;
        if (meter?.owed) for (let i = 0; i < from; i++) owe(run, id);
        if (move) perform(run, { type: 'move', move });
        road[`${id}, ${from}${move ? `, ${move}` : ''}`] = run;
      }
    }
  }

  // The most there ever is to read when it's gone badly and there's a way out of it.
  const pleas: Record<string, Run> = {};
  for (const [id, { moves }] of has) {
    if (!moves.some((move) => MOVES[move].at.includes('bad'))) continue;
    const found: { run: Run; name: string; words: number }[] = [];
    for (const item of ENCOUNTERS) {
      if (item.onlyTrait || item.not?.includes(id)) continue;
      for (let seed = 0; seed < 12; seed++) {
        const run = riding(id, { seed });
        run.money = 995;
        run.seen = [item.id];
        meet(run, item.id, item.needs?.slice());
        perform(run, item.choices ? { type: 'choose', choice: seed % 2 } : { type: 'continue' });
        until(run, () => run.encounter?.stage !== 'rolling');
        const { outcome, stage } = run.encounter ?? {};
        if (stage === 'result' && outcome && movesNow(run).length > 0) found.push({ run, name: item.id, words: outcome.text.length + (outcome.minutes ? 20 : 0) + (outcome.money ? 20 : 0) });
      }
    }
    for (const { run, name } of found.sort((a, b) => b.words - a.words).slice(0, 3)) pleas[`${id} making up for ${name}`] = run;
  }

  const owing = (seed: number, money: number): Run => {
    const run = newRun({ seed });
    for (const to of ['madoria', 'vito', 'madoria'] as const) owe(run, to);
    run.money = money;
    return run;
  };
  const market = owing(1, 995);
  perform(market, { type: 'start' });

  const scrolls = `(() => { const words = document.querySelector('.sheet .scroll'); return words !== null && words.scrollHeight > words.clientHeight + 1; })()`;
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const [name, run] of Object.entries({ ...road, ...pleas })) {
      await open(page, run);
      const where = `${width}×${height}, ${name}`;
      await check(page, where);
      if (await page.ask<boolean>(scrolls)) report('has to scroll', where);
      // Everything there is to know about it opens over the top.
      if (!(await page.ask<boolean>(`(() => { const gauge = document.querySelector('.gauge'); gauge?.click(); return gauge !== null; })()`))) continue;
      await sleep(30);
      const spills = await page.ask<boolean | null>(`(() => { const card = document.querySelector(':popover-open .rules-card'); return card && (card.scrollHeight > card.clientHeight + 1 || card.offsetHeight + ${FIRST + 24} > innerHeight); })()`);
      if (spills === null) report('nothing opens from the gauge', where);
      else if (spills) report('has to scroll the card about the gauge', where);
    }
    for (const [name, run] of Object.entries({ 'owing two people': owing(1, 995), 'owing two people and broke': owing(1, 5), 'owing two people, booking': market })) {
      await open(page, run);
      await check(page, `${width}×${height}, ${name}`);
    }
  }
}

const CARD = `document.querySelector(':popover-open')`;
const isOpen = (page: Page) => page.ask<boolean>(`${CARD} !== null`);
/** The middle of something, for a finger. */
const middle = (page: Page, selector: string) =>
  page.ask<[number, number]>(`(() => { const { x, y, width, height } = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [x + width / 2, y + height / 2]; })()`);

/**
 * The cards that explain things. Everybody's badges, and whether what's on them fits. Then the clock, which has to
 * stop for a card however it's opened and start again however it's closed, and a gauge, which opens its own once.
 */
async function cards(page: Page): Promise<void> {
  const day = booking();
  until(day, () => day.market.slots.every(Boolean));
  const [offer] = day.market.slots;
  if (!offer) throw new Error('Nobody about');
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const known of [false, true]) {
      const run = structuredClone(day);
      run.known = known ? DRIVERS.map(({ id }) => id) : [];
      run.market.wave = 99;
      run.market.slots = DRIVERS.map((d, i) => ({ ...offer, key: 1000 + i, driver: d.id, left: 600, stay: 600 }));
      await open(page, run);
      const spills = await page.ask<string[]>(`[...document.querySelectorAll('.badge-trait')].flatMap((badge) => {
        badge.click();
        const card = document.querySelector(':popover-open .rules-card');
        const wrong = !card ? 'nothing opens from it' : card.scrollHeight > card.clientHeight + 1 || card.offsetHeight + ${FIRST + 24} > innerHeight ? 'has to scroll its card' : card.scrollWidth > card.clientWidth + 1 ? 'wider than its card' : null;
        card?.parentElement.hidePopover();
        return wrong ? [badge.closest('.row').querySelector('.row-name').textContent + ', ' + badge.textContent + ': ' + wrong] : [];
      })`);
      for (const spill of spills) report(spill, `${width}×${height}${known ? ', known' : ''}`);
      if (await page.ask<boolean>(`document.querySelector('.row.picked') !== null`)) report('a badge picks the driver it’s on', `${width}×${height}`);
    }
  }

  await page.size(390, 844);
  const clock = `document.querySelector('.pill-clock').textContent + document.querySelector('.countdown-track + circle')?.getAttribute('stroke-dashoffset')`;
  /** Whether anything changes in a second and a half. A driver's patience runs out a good deal quicker than the day. */
  const ticks = async () => {
    const was = await page.ask<string>(clock);
    await sleep(1500);
    return (await page.ask<string>(clock)) !== was;
  };
  await open(page, day);
  await sleep(500);
  if (!(await ticks())) report('the clock isn’t going', 'before any card');
  // The last one, which isn't underneath its own card.
  const badge = await middle(page, '.row-slot:last-child .badge-trait');
  const close: Record<string, () => Promise<unknown>> = {
    'its button': async () => page.tap(...(await middle(page, ':popover-open footer .button'))),
    'a tap on somebody else': async () => page.tap(...(await middle(page, '.row-slot:last-child .price'))),
    'a tap on its badge': () => page.tap(...badge),
    'the back button': () => page.escape(),
    'turning the page into something else': () => page.ask(`${CARD}.remove()`),
  };
  for (const [how, shut] of Object.entries(close)) {
    await page.tap(...badge);
    await sleep(300);
    if (!(await isOpen(page))) report('a tap on a badge doesn’t open its card', how);
    if (await ticks()) report('the clock goes on behind a card', how);
    await shut();
    await sleep(200);
    if (await isOpen(page)) report(`the card won’t close`, `${how}, on ${await page.ask<string>(`document.elementFromPoint(${badge}).className`)}`);
    if (await page.ask<boolean>(`document.querySelector('.row.picked') !== null`)) report('closing a card presses what’s behind it', how);
    if (!(await ticks())) report('the clock never starts again', how);
  }

  // Everybody with a gauge, for somebody who's never seen one, and then again for somebody who has.
  for (const [id, { meter }] of Object.entries(POWERS) as [DriverId, NonNullable<(typeof POWERS)[DriverId]>][]) {
    if (!meter) continue;
    const run = called(id);
    await open(page, run, 1, { explained: GAUGES.filter((each) => each !== meter.id) });
    await sleep(1000);
    if ((await page.ask<string | undefined>(`${CARD}?.id`)) !== 'about-gauge') {
      report('doesn’t explain itself the first time', id);
      continue;
    }
    if ((await page.ask<number>(`document.querySelectorAll(':popover-open').length`)) !== 1) report('more than one card at once', id);
    const rules = `${CARD}.querySelector('.rules-card').textContent`;
    const itself = await page.ask<string>(rules);
    // What's stopped is in the corner, and the first time it says so.
    const corner = `(() => { const card = ${CARD}.getBoundingClientRect(); const { right, top } = ${CARD}.querySelector('.stopped-clock').getBoundingClientRect(); return [card.right - right, top - card.top].map(Math.round).join(); })()`;
    const [words, where] = [await page.ask<string>(`${CARD}.querySelector('.about-clock').textContent`), await page.ask<string>(corner)];
    if (!words.includes('The clock’s stopped')) report('doesn’t say what the watch means the first time', id);
    await page.tap(...(await middle(page, ':popover-open footer .button')));
    await sleep(1200);
    if (await isOpen(page)) report('explains itself twice', id);
    await page.ask(`document.querySelector('.gauge').click()`);
    // It grows on its way in.
    await sleep(300);
    if ((await page.ask<string>(rules)) !== itself) report('says something else when it’s asked', id);
    if ((await page.ask<string>(`${CARD}.querySelector('.about-clock').textContent`)).trim() !== '') report('says what the watch means twice', id);
    if ((await page.ask<string>(corner)) !== where) report('the watch isn’t where it was', id);
  }

  // In the middle of something, with whatever you can ask of them on the same card.
  await page.size(375, 553);
  for (const [id, { meter }] of Object.entries(POWERS) as [DriverId, (typeof POWERS)[DriverId] & {}][]) {
    if (!meter) continue;
    const run = riding(id);
    run.money = 95;
    if (run.ride && !meter.owed) run.ride.gauge = Math.min(3, meter.most);
    meet(run, 'roadworks', []);
    await open(page, run);
    await page.ask(`document.querySelector('.gauge').click()`);
    if (await page.ask<boolean>(`(() => { const card = ${CARD}.querySelector('.rules-card'); return card.scrollHeight > card.clientHeight + 1; })()`)) report('has to scroll its card in the middle of something', id);
  }
  await page.size(390, 844);

  // On its side, nothing opens until it's the right way up, and a card that was open still is.
  await open(page, called('grit'), 1, { explained: [] });
  await page.size(844, 390);
  await sleep(1200);
  if (await isOpen(page)) report('opens a card on a phone that’s on its side', 'grit');
  await page.size(390, 844);
  await sleep(1200);
  if (!(await isOpen(page))) report('never opens the card once it’s been turned back', 'grit');
  await page.size(844, 390);
  await sleep(200);
  if (await page.ask<boolean>(`(() => { const seen = ${CARD}; return seen !== null && getComputedStyle(seen).visibility !== 'hidden'; })()`)) report('a card on top of being asked to turn it round', 'grit');
  await page.size(390, 844);
  await sleep(200);
  if (!(await isOpen(page))) report('turning it round and back loses the card', 'grit');
  if (await ticks()) report('the clock goes on behind a card', 'after being on its side');
}

/** The end of a ride with somebody who could be paid to wait: before, after, and when there isn't the money. */
async function waiting(page: Page): Promise<void> {
  const longest = DRIVERS.reduce((a, b) => (b.short.length > a.short.length ? b : a)).id;
  const there = riding(longest, { loadout: loadoutFor({ ...newSave(), perks: { meter: 1 } }) });
  if (there.ride) there.ride.stops = [];
  until(there, () => there.phase === 'results');
  const states: Record<string, (run: Run) => void> = {
    asking: () => {},
    agreed: (run) => perform(run, { type: 'wait' }),
    'not enough money': (run) => Object.assign(run, { money: 15 }),
  };
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const [name, set] of Object.entries(states)) {
      const run = structuredClone(there);
      set(run);
      await open(page, run);
      if (!(await page.ask<boolean>(`document.querySelector('.waiting') !== null`))) report('nobody’s asked to wait', name);
      await check(page, `${width}×${height}, having somebody wait, ${name}`);
    }
  }
}

/**
 * The list of drivers before anybody's been tapped: with nobody in it, with every button there is, and with every
 * driver in turn being the one who's just turned up. Whatever they say, nothing under it is allowed to move.
 */
async function kerb(page: Page): Promise<void> {
  const link = `document.querySelector('.panel-nobody .link').getBoundingClientRect().top`;
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const [slots, abilities] of [[3, ['sobStory', 'check']], [4, ['sobStory', 'check', 'voucher']], [4, ['sobStory', 'check', 'voucher', 'airplane']]] as const) {
      const where = `${width}×${height}, ${slots} drivers and ${abilities.length + 1} buttons`;
      const run = startRun({ seed: 1, loadout: { ...loadoutFor(newSave()), slots, abilities: [...abilities] }, known: [] });
      perform(run, { type: 'start' });
      run.market.wave = 99;
      run.market.fill = run.market.slots.map(() => 99);
      const [offer] = run.market.slots;
      if (!offer) throw new Error('Nobody about');
      const nobody = structuredClone(run);
      nobody.market.slots.fill(null);
      await open(page, nobody, 0);
      await check(page, `${where}, nobody there`);
      const still = await page.ask<number>(link);
      if ((await page.ask<number>(`document.querySelectorAll('.coming').length`)) !== slots) report('doesn’t say that somebody’s coming', where);
      // They all have the same buttons over them, so once is enough.
      for (const d of slots === 3 ? DRIVERS : DRIVERS.slice(0, 1)) {
        run.market.slots = run.market.slots.map((_, i) => (i === 0 ? { ...offer, key: 1000, driver: d.id, left: 600, stay: 600 } : null));
        await open(page, run, 0);
        await check(page, `${where}, ${d.id} says hello`);
        if (Math.abs((await page.ask<number>(link)) - still) > 0.5) report(`moves when they say hello: ${d.name}`, where);
      }
    }
  }
}

/**
 * How every driver's end of a journey looks with the most there is to say: what each star went on, the wordier of their
 * two reviews, and then each kind of thing that can come out about them. It's allowed to scroll, and nothing else.
 */
async function reports(page: Page): Promise<void> {
  const why = [
    { label: 'Paid extra', stars: 1 },
    { label: 'You haggled', stars: -1 },
    { label: 'You shouted', stars: -1 },
    { label: 'Two disasters', stars: -4 },
  ];
  const words = (run: Run) => Object.values(slipIn(run) ?? {}).join('').length;
  const OOPS = (id: DriverId): Highlight => ({ driver: id, title: 'That noise', text: 'The engine falls out. It looks relieved.', minutes: 0, money: 35, good: false, news: '' });
  const states = Object.fromEntries(
    DRIVERS.flatMap(({ id, short, review, hidden, city = 'normal' }) => {
      const after = (trips: number, set: (run: Run) => void = () => {}): Run => {
        const run = riding(id, { city, trips: { [id]: trips - 1 } });
        if (run.ride) run.ride.stops = [];
        until(run, () => run.phase === 'results');
        const [result] = run.results;
        if (!result?.review) throw new Error(`${short} never got there`);
        Object.assign(result.review, { stars: 1, why, text: review.good.length > review.bad.length ? review.good : review.bad });
        set(run);
        return run;
      };
      // Everything they could have turned into, for whoever brought you and for whoever didn't quite.
      const forms = [...(POWERS[id]?.meter?.forms.map(({ form }) => form) ?? []), ...(POWERS[id]?.moves.flatMap((move) => MOVES[move].form ?? MOVES[move].boost?.form ?? []) ?? [])];
      const turned = forms.filter((form) => isTurn(FORMS[form])).flatMap((form) => [
        [`${short}, still ${form}`, after(1, (run) => Object.assign(run.results[0] ?? {}, { partings: [{ driver: id, forms: [form], turned: form }] }))],
        [`${short}, ${form} until then`, after(1, (run) => Object.assign(run.results[0] ?? {}, { review: null, partings: [{ driver: id, forms: [form], turned: form }], highlights: [OOPS(id)], drivers: [id, 'doris'] }))],
      ]);
      const learned = (run: Run) => Object.assign(run.results[0] ?? {}, { learned: { driver: id, trait: hidden } });
      // Whichever of their facts has the most to it, and then what they turn out to be good at, for the few who are.
      const facts = FAMILIAR.facts.map((trips) => after(trips)).sort((a, b) => words(b) - words(a));
      const talent = after(FAMILIAR.talent);
      // Everything a singer can say or sing at the kerb, on days when it comes up.
      const { alone, duet, bye = '' } = SONGS[id] ?? {};
      const songs = [...(alone && duet ? [alone.whole, duet.whole, bye] : [])].map((says) => {
        const run = after(1, (it) => Object.assign(it.results[0]?.review ?? {}, { stars: says === bye ? 1 : 5 }));
        while (partingFrom(run)?.says !== says) run.seed += 1;
        return [`${short}, “${says}”`, run];
      });
      return [...songs, [`${short}’s secret`, after(1, learned)], [`something about ${short}`, facts[0]], ...(slipIn(talent) ? [[`${short}’s talent`, talent]] : []), ...turned];
    }),
  ) as Record<string, Run>;
  // Every way a roll can go and no roll at all, with the longest names there are, for one driver and for two.
  const titles = ENCOUNTERS.map(({ title }) => title).sort((a, b) => b.length - a.length);
  for (const drivers of [['kev'], ['kev', 'doris']] as DriverId[][]) {
    for (const index of [0, 3, 4]) {
      const run = riding('doris');
      if (run.ride) run.ride.stops = [];
      until(run, () => run.phase === 'results');
      const highlights = ([...BANDS, null] as const).map((band, i): Highlight => ({
        driver: drivers[i % drivers.length] ?? 'kev',
        title: titles[i] ?? '',
        text: '',
        minutes: -12,
        money: 125,
        good: true,
        encounter: { id: 'roadworks', band, because: null, conditions: [] },
      }));
      Object.assign(run.results[0] ?? {}, { highlights, drivers });
      run.index = index;
      states[`${drivers.length} drivers and every result, on journey ${index + 1}`] = run;
    }
  }
  for (const [width, height] of THREE) {
    await page.size(width, height);
    for (const [name, run] of Object.entries(states)) {
      await open(page, run);
      if (run.results[0]?.review && (await page.ask<number>(`document.querySelectorAll('.report > .portrait').length`)) !== 1) report('not one picture of the driver', name);
      await check(page, `${width}×${height}, the report from ${name}`);
      await page.ask(`document.querySelector('.sheet .scroll').scrollTop = 9999`);
      await check(page, `${width}×${height}, the end of the report from ${name}`);
    }
    // The most the companies ever have to say about it: one of them's started to like you, and its rival's stopped.
    for (const id of COMPANY_IDS) {
      const run = riding(DRIVERS.find((d) => WORKS_FOR[d.id] === id && !d.city)?.id ?? 'doris');
      if (run.ride) run.ride.stops = [];
      until(run, () => run.phase === 'results');
      Object.assign(run.results[0]?.review ?? {}, { stars: 5 });
      const loyalty = { ...newSave().loyalty, [id]: LOYALTY.step - 1, [COMPANIES[id].rival]: LOYALTY.step };
      for (const days of [LOYALTY.quiet - 1, LOYALTY.quiet]) {
        await open(page, run, days, { loyalty });
        const where = `${width}×${height}, what ${id} makes of day ${days + 1}`;
        const said = await page.ask<number>(`document.querySelectorAll('.report-companies :is(li, p)').length`);
        if (said !== (days < LOYALTY.quiet ? 0 : 4)) report('the wrong number of things about the companies', where);
        await check(page, where);
      }
    }
  }
}

/**
 * The end of a ride the way it really comes up, a bit at a time: the money going into the purse or out of it, then the
 * driver's report, which waits until somebody can see it. Nothing's allowed to move, and it all has to turn up.
 */
async function arrivals(page: Page): Promise<void> {
  const now = `(() => {
    const card = document.querySelector('.report');
    const receipt = document.querySelector('.receipt');
    const box = document.querySelector('.scroll');
    return {
      purse: document.querySelector('.purse').textContent,
      made: document.querySelector('.made').textContent,
      flying: document.querySelectorAll('.made-flies').length,
      waits: card.classList.contains('report-waits'),
      lands: card.classList.contains('report-lands'),
      full: card.querySelectorAll('.star:not(.star-off)').length,
      seen: card.getBoundingClientRect().top + 46 <= box.getBoundingClientRect().bottom,
      receipt: Math.round(receipt.offsetTop),
    };
  })()`;
  interface Now {
    purse: string;
    made: string;
    flying: number;
    waits: boolean;
    lands: boolean;
    full: number;
    seen: boolean;
    receipt: number;
  }
  for (const [width, height] of [PHONES[0], PHONES[1], PHONES[3]]) {
    await page.size(width, height);
    for (const [name, fare, spare] of [['up', 5, 9], ['down', 60, 9], ['missed', 30, -6]] as const) {
      const run = riding('doris', { trips: { doris: 1 } });
      Object.assign(run.ride ?? {}, { stops: [] });
      run.clock = run.journey.deadline - (run.ride?.left ?? 0) - spare;
      run.ledger = [{ kind: 'fare', label: 'Fare', amount: -fare }];
      run.highlights = Array.from({ length: 4 }, (_, i): Highlight => ({ driver: 'doris', title: `That noise ${i}`, text: '', minutes: 1, money: 0, good: false, news: '' }));
      const before = run.money + fare;
      const where = `${width}×${height}, getting there and it’s gone ${name}`;
      await open(page, run);
      for (let i = 0; i < 600 && !(await page.ask<boolean>(`document.querySelector('.results-title') !== null`)); i++) await sleep(20);
      const early = await page.ask<Now>(now);
      if (early.purse !== `ƒ${before}`) report(`the purse starts at ${early.purse}, not ƒ${before}`, where);
      if (!early.waits || early.full > 0) report('the report’s there before its time', where);
      await sleep(4600);
      let late = await page.ask<Now>(now);
      const sum = Number(late.made.replace('−', '-').replace(/[^\d-]/g, ''));
      if (late.purse !== `ƒ${before + sum}`) report(`the purse stops at ${late.purse}, not ƒ${before + sum}`, where);
      if (late.seen === late.waits) report(late.seen ? 'the report never turned up' : 'the report didn’t wait to be looked at', where);
      await check(page, where);
      if (!late.seen) {
        await page.ask(`document.querySelector('.report').scrollIntoView({ block: 'center' })`);
        await sleep(1800);
        late = await page.ask<Now>(now);
      }
      if (!late.lands || late.full === 0) report('no report, even for somebody looking at it', where);
      if (late.receipt !== early.receipt) report(`everything moved by ${late.receipt - early.receipt}`, where);
      await check(page, `${where}, and the report`);
    }
  }
}

/** More money than anybody's going to have, with every button there is: on offer, haggled over, being thought about, and with nobody chosen. */
async function sums(page: Page): Promise<void> {
  const day = startRun({ seed: 1, loadout: loadoutFor({ ...newSave(), perks }) });
  perform(day, { type: 'start' });
  Object.assign(day, { money: 995 });
  Object.assign(day.journey, { pay: 235 });
  day.market.wave = 99;
  const longest = DRIVERS.reduce((a, b) => (b.short.length > a.short.length ? b : a)).id;
  const [offer] = day.market.slots;
  if (!offer) throw new Error('Nobody about');
  Object.assign(offer, { driver: longest, ask: 240, left: 60, stay: 60 });
  const states: Record<string, (run: Run) => void> = {
    'nobody chosen': () => {},
    'everything used': (run) => {
      perform(run, { type: 'select', key: offer.key });
      for (const ability of ['check', 'voucher', 'sobStory', 'airplane'] as const) perform(run, { type: 'ability', ability });
      run.market.selected = null;
    },
    haggling: (run) => {
      perform(run, { type: 'select', key: offer.key });
      perform(run, { type: 'ability', ability: 'voucher' });
      perform(run, { type: 'bid', amount: 235 });
    },
    'far too late': (run) => {
      run.clock += timeLeft(run).spare + 12;
      perform(run, { type: 'select', key: offer.key });
    },
    asking: (run) => {
      perform(run, { type: 'select', key: offer.key });
      perform(run, { type: 'offer' });
      if (run.market.bid) run.market.bid.left = 60;
    },
  };
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const [name, change] of Object.entries(states)) {
      const run = structuredClone(day);
      change(run);
      await open(page, run);
      await check(page, `${width}×${height}, ${name}`);
    }
  }
}

/** The countdown at every stage of worry, next to the longest name there is for somewhere to be. */
async function nerves(page: Page): Promise<void> {
  const day = startRun({ seed: 1, loadout: loadoutFor(newSave()) });
  perform(day, { type: 'start' });
  day.journey.appointment = APPOINTMENTS.reduce((a, b) => (b.title.length > a.title.length ? b : a)).id;
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const chosen of [false, true]) {
      for (const spare of [14, 4, 2, -28]) {
        const run = structuredClone(day);
        run.market.wave = 99;
        const somebody = run.market.slots.find((offer) => offer !== null);
        if (chosen && somebody) perform(run, { type: 'select', key: somebody.key });
        run.clock += timeLeft(run).spare - spare;
        await open(page, run);
        await check(page, `${width}×${height}, ${spare} minutes to spare`);
      }
    }
    // And then in the car, on the way to wherever has the longest name.
    for (const { id } of [day.journey.appointment, APPOINTMENTS.reduce((a, b) => (b.place.length > a.place.length ? b : a)).id].map((id) => ({ id }))) {
      for (const spare of [14, 2, -28]) {
        const run = riding('doris');
        run.journey.appointment = id;
        run.clock += timeLeft(run).spare - spare;
        await open(page, run);
        await check(page, `${width}×${height}, on the way to ${id} with ${spare} minutes to spare`);
      }
    }
  }
}

/** Everything the city can do, with some weather on top, before you set off and once you're looking for a cab. */
async function goingOn(page: Page): Promise<void> {
  for (const [width, height] of THREE) {
    await page.size(width, height);
    for (const { id, city, group } of CONDITION_LIST) {
      const weather = CONDITION_LIST.find((other) => other.city === city && other.group === 'weather' && group !== 'weather');
      const run = startRun({ seed: 1, city, loadout: loadoutFor(newSave()), conditions: [id, ...(weather && group !== 'strange' ? [weather.id] : [])] });
      Object.assign(run.journey, { surge: 1.3, surgeReason: SURGE_REASONS.reduce((a, b) => (b.length > a.length ? b : a)) });
      await open(page, run);
      const where = `${width}×${height}, ${id}`;
      await check(page, where);
      if (await page.ask<boolean>(`(() => { const words = document.querySelector('.sheet .scroll'); return words.scrollHeight > words.clientHeight + 1; })()`)) report('an appointment that has to scroll', where);
      if (await page.ask<boolean>(`!document.querySelector('.ride-length, .which-way') && document.querySelector('.stage').clientHeight >= 170`)) report('nothing on the map about how long it takes', where);
      const wrong = await page.ask<string[]>(`[...document.querySelectorAll('.be-there, .going-on')].flatMap((line) => {
        line.click();
        const card = document.querySelector(':popover-open');
        const box = card?.getBoundingClientRect();
        const wrong = !card ? 'nothing opens from it' : box.top < ${FIRST / 2} || box.bottom > innerHeight - ${FIRST / 2} || card.scrollHeight > card.clientHeight + 1 || card.scrollWidth > card.clientWidth + 1 ? 'doesn’t fit on its card' : null;
        card?.hidePopover();
        return wrong ? [line.textContent + ': ' + wrong] : [];
      })`);
      for (const problem of wrong) report(problem, where);
      perform(run, { type: 'start' });
      await open(page, run);
      await check(page, `${width}×${height}, ${id}, booking`);
    }
  }
}

/** Everywhere there is to go, in every city. A day only draws five of them, and the narrowest phone's where they'd run over. */
async function places(page: Page): Promise<void> {
  const [width, height] = PHONES[0];
  await page.size(width, height);
  for (const { id, city = 'normal', at } of APPOINTMENTS) {
    const run = startRun({ seed: 1, city, loadout: loadoutFor(newSave()) });
    Object.assign(run.journey, { appointment: id, to: cityOf(city).near(...at) });
    await open(page, run);
    await check(page, `${width}×${height}, going to ${id}`);
  }
}

/**
 * Everything there is to choose between. All of an encounter has to be there without scrolling, or the player
 * would be choosing without having read it.
 */
async function choices(page: Page): Promise<void> {
  const scrolls = `(() => { const words = document.querySelector('.sheet .scroll'); return words.scrollHeight > words.clientHeight + 1; })()`;
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const item of ENCOUNTERS) {
      const { id, needs, not, onlyTrait, choices } = item;
      // The way it usually goes, and every other way it's told.
      for (const { when, setup = item.setup } of [{ when: undefined }, ...(item.variants ?? [])]) {
        const because = CONDITION_LIST.find((condition) => condition.id === when);
        const city = because ? because.city : (when as CityId | undefined);
        const cast = DRIVERS.filter((d) => !not?.includes(d.id) && (!onlyTrait || [...d.traits, d.hidden].includes(onlyTrait)) && (!city || (d.city ?? city) === city));
        // Whoever's got the most to say about it, and whoever's name takes up the most room in it.
        // If there's a line for this one in particular, it's the only one they'll use.
        const most = (d: Driver): string => (d.saysAt?.[id] ? [d.saysAt[id]] : remarks(d, item).flat()).reduce((a, b) => (b.length > a.length ? b : a));
        const chatty = cast.reduce((a, b) => (most(b).length > most(a).length ? b : a));
        const longest = cast.reduce((a, b) => (b.short.length > a.short.length ? b : a));
        for (const d of new Set(setup.includes('{driver}') ? [chatty, longest] : [chatty])) {
          const run = riding(d.id, city ? { city } : {});
          run.money = 995;
          meet(run, id, because ? [because.id] : needs?.slice());
          if (run.encounter) run.encounter.says = most(d);
          // Anything that can happen on an ordinary day could be the first ever, and that comes with a tip.
          run.seen = [id];
          // So could the first time the clock's ever stopped, and that comes with some words.
          await open(page, run, needs || because ? 1 : 0, { explained: GAUGES });
          const where = `${width}×${height}, ${id} with ${d.id}${when ? ` in ${when}` : ''}`;
          await check(page, where);
          if (await page.ask<boolean>(scrolls)) report(`has to scroll: ${id}`, where);
          if (choices && !(await page.ask<boolean>(`document.querySelector('.clock-note strong') !== null`))) report('nothing about how long there is while you choose', where);
          if (when || d !== chatty || !choices?.some(({ cost }) => cost)) continue;
          // Not being able to afford one of them, and pressing it anyway.
          run.money = 0;
          await open(page, run);
          await sleep(400);
          await page.ask(`document.querySelector('.choice[aria-disabled="true"]').click()`);
          await sleep(60);
          if (!(await page.ask<boolean>(`document.querySelector('.view .toast') !== null`))) report(`doesn’t say why not: ${id}`, where);
          await check(page, `${where}, broke`);
        }
      }
    }
  }

  const words = ({ title, blurb }: (typeof APPOINTMENTS)[number]) => title.length + blurb.length;
  const crossroads = CONDITION_LIST.filter(({ ways }) => ways).map(({ id, city }) => {
    const run = fork(1, CROSSROADS[city]);
    // Some of them hardly ever ask on the first journey of a day, so they all borrow a crossroads that does.
    run.conditions = run.conditions.map((item) => ({ ...item, id }));
    const wordiest = APPOINTMENTS.filter((item) => (item.city ?? 'normal') === city).reduce((a, b) => (words(b) > words(a) ? b : a));
    Object.assign(run.journey, { event: id, appointment: wordiest.id });
    for (const way of run.journey.ways) way.meets = way.meets.map(() => id);
    return { id, run };
  });
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const { id, run } of crossroads) {
      for (const index of [1, 4]) {
        await open(page, { ...run, index });
        const where = `${width}×${height}, which way with ${id}`;
        await check(page, where);
        if (await page.ask<boolean>(scrolls)) report(`has to scroll: ${id}`, where);
      }
    }
  }
}

/** Dice that are only hanging there swing with a finger that goes across them. The ones that matter don't, and nor does anything a finger goes past. */
async function swipes(page: Page): Promise<void> {
  const dice = `(() => { const boxes = [...document.querySelectorAll('.dice-die, .logo .die-hop')].map((die) => die.getBoundingClientRect()); return [Math.min(...boxes.map(({ left }) => left)), Math.max(...boxes.map(({ right }) => right)), (boxes[0].top + boxes[0].bottom) / 2]; })()`;
  const swung = `(() => { const dice = [...document.querySelectorAll('.die-swiped')]; return dice.map((die) => die.style.getPropertyValue('--side')).join(); })()`;
  const across = async (where: string, by: number, down: number, wanted: string) => {
    const [left, right, middle] = await page.ask<[number, number, number]>(dice);
    // The change log's button is right up against the ones at home, and a finger that starts on that is pressing it.
    const [from, to] = by > 0 ? [left + 16, right + 10] : [right + 10, left + 16];
    await page.swipe(...[0, 0.25, 0.5, 0.75, 1].map((t): [number, number] => [from + (to - from) * t, middle + down]));
    await sleep(80);
    const got = await page.ask<string>(swung);
    if (got !== wanted) report(`a swipe does ${got || 'nothing'} and not ${wanted || 'nothing'}`, where);
  };
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    const run = riding('kev');
    meet(run, 'toll');
    run.seen = ['toll'];
    await open(page, run);
    await sleep(500);
    await across(`${width}×${height}, under the dice`, 1, 60, '');
    await across(`${width}×${height}, an encounter`, 1, 0, '1,1');
    await across(`${width}×${height}, an encounter, back again`, -1, 0, '-1,-1');
    perform(run, { type: 'choose', choice: 0 });
    await open(page, run);
    await across(`${width}×${height}, while they roll`, 1, 0, '');
    await start(page, { ...newSave(), days: 1, you: SOMEBODY });
    await sleep(500);
    await across(`${width}×${height}, home`, 1, 0, '1,1');
  }
}

/** Turning from one dossier to the next: by arrow, finger and key, in the order they're in at home, and round again. */
async function turns(page: Page): Promise<void> {
  const met: DriverId[] = ['doris', 'gary', 'kev', 'evelyn'];
  const inOrder = DRIVERS.filter(({ id }) => met.includes(id)).map(({ name }) => name);
  const who = () => page.ask<string | null>(`document.querySelector('.dossier-name h1')?.textContent ?? null`);
  const at = (which: string) => page.ask<string>(`(() => { const { x, y } = document.querySelector('.dossier-${which}').getBoundingClientRect(); return x + ',' + y; })()`);
  const enter = async (met: DriverId[], nth: number) => {
    await start(page, { ...newSave(), days: 9, met, allOpen: true });
    await page.ask(`document.querySelectorAll('.met .opens')[${nth}].click()`);
    await sleep(300);
  };
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    const where = `${width}×${height}, turning dossiers`;
    await enter(met, 0);
    const places = [await at('back'), await at('next')].join();
    const bad = await page.ask<string[]>(`[...document.querySelectorAll('.dossier-turn')].filter((arrow) => {
      const { left, right, width, height } = arrow.getBoundingClientRect();
      return left < 0 || right > innerWidth || width < 44 || height < 44;
    }).map((arrow) => arrow.ariaLabel)`);
    for (const arrow of bad) report(`the arrow for “${arrow}” is off the edge, or too small for a thumb`, where);
    const [x, y] = [width / 2, height / 2];
    const ways: [name: string, by: number, go: () => Promise<void>][] = [
      ['the right arrow', 1, async () => page.tap(...(await middle(page, '.dossier-next')))],
      ['the left arrow', -1, async () => page.tap(...(await middle(page, '.dossier-back')))],
      ['a finger going left', 1, () => page.swipe([x + 60, y], [x + 20, y + 4], [x - 20, y + 8], [x - 60, y + 10])],
      ['a finger going right', -1, () => page.swipe([x - 60, y], [x - 20, y + 4], [x + 20, y + 8], [x + 60, y + 10])],
      ['a finger that hardly moves', 0, () => page.swipe([x, y], [x - 10, y], [x - 25, y])],
      ['a finger going up', 0, () => page.swipe([x, y], [x - 10, y - 40], [x - 30, y - 80], [x - 50, y - 120])],
      ['the arrow keys', 1, () => page.ask(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))`)],
    ];
    let nth = 0;
    for (const [name, by, go] of [...ways, ...ways.slice(0, 1), ...ways.slice(0, 1), ...ways.slice(0, 1), ...ways.slice(1, 2)]) {
      await go();
      await sleep(300);
      nth = (nth + by + inOrder.length) % inOrder.length;
      if ((await who()) !== inOrder[nth]) {
        report(`${name} goes to ${await who()} and not ${inOrder[nth]}`, where);
        break;
      }
      if ([await at('back'), await at('next')].join() !== places) report('the arrows have moved', `${where}, ${name}`);
      await check(page, `${where}, ${name}`);
    }
  }
  const arrows = () => page.ask<number>(`document.querySelectorAll('.dossier-turn').length`);
  await enter(['doris'], 0);
  if ((await arrows()) !== 0) report('there are arrows and nobody to go to', 'turning dossiers');
  await open(page, riding('kev'), 1, { met });
  await page.ask(`document.querySelector('.opens').click()`);
  await sleep(200);
  if ((await who()) === null || (await arrows()) !== 0) report('you can leaf through everybody in the middle of a ride', 'turning dossiers');
}

/** Whether one thing's on top of another. */
const touching = (a: string, b: string) => `(() => {
  const [one, other] = [${JSON.stringify(a)}, ${JSON.stringify(b)}].map((which) => document.querySelector(which)?.getBoundingClientRect());
  return Boolean(one && other && one.right > other.left && one.left < other.right && one.bottom > other.top && one.top < other.bottom);
})()`;

/**
 * An emblem says which city it is, wherever the name isn't next to it: in a dossier, on the card of somebody who only
 * drives in one of them, and on a question mark at home. The name has to be on the phone and next to the emblem. A tap
 * anywhere puts it away and does nothing else.
 */
async function emblems(page: Page): Promise<void> {
  const NAME = '.emblem-name:popover-open';
  const says = () => page.ask<string | null>(`document.querySelector('${NAME}')?.textContent ?? null`);
  /** Taps this one and sees what it's called, then taps something else, which shouldn't notice. */
  const named = async (emblem: string, name: string, elsewhere: string, noticed: string, where: string) => {
    await page.tap(...(await middle(page, emblem)));
    await sleep(60);
    await settle(page);
    if ((await says()) !== name) return report(`it says ${await says()}`, `${where}, ${name}`);
    const off = await page.ask<boolean>(`(() => {
      const [name, phone] = ['${NAME}', '.phone'].map((which) => document.querySelector(which).getBoundingClientRect());
      return name.left < phone.left || name.right > phone.right || name.top < phone.top || name.bottom > phone.bottom;
    })()`);
    if (off) report('the name’s off the phone', `${where}, ${name}`);
    if (await page.ask<boolean>(touching(NAME, `${emblem} svg`))) report('the name’s on top of its emblem', `${where}, ${name}`);
    const was = await page.ask<string>(noticed);
    await page.tap(...(await middle(page, elsewhere)));
    await sleep(60);
    if ((await says()) !== null) report('the name won’t go away', `${where}, ${name}`);
    if ((await page.ask<string>(noticed)) !== was) report('putting a name away presses what’s behind it', `${where}, ${name}`);
  };

  const met = DRIVERS.map((d) => d.id);
  // Their pictures are in this order at home: the regulars, everybody else who isn't in a pack, and then pack by pack.
  const shelves = [REGULARS, met.filter((id) => !PACKED.has(id) && !REGULARS.includes(id)), ...PACKS.map((pack) => met.filter((id) => pack.drivers.includes(id)))].flat();
  const locals = DRIVERS.flatMap((d) => (d.city ? [{ id: d.id, city: d.city }] : []));
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    const phone = `${width}×${height}, emblems`;
    await start(page, { ...newSave(), days: 9, met, allOpen: true });
    // Everybody who drives in all of them has the same tag, so one of them will do.
    for (const { id, cities } of [{ id: met.find((each) => !driver(each).city) as DriverId, cities: OPEN }, ...locals.map((d) => ({ id: d.id, cities: [d.city] }))]) {
      await page.ask(`document.querySelectorAll('.met .opens')[${shelves.indexOf(id)}].click()`);
      await settle(page);
      const where = `${phone}, ${id}’s dossier`;
      if ((await page.ask<number>(`document.querySelectorAll('.dossier-cities .city-emblem').length`)) !== cities.length) report('not the cities they drive in', where);
      for (const [i, city] of cities.entries()) await named(`.dossier-cities .city-emblem:nth-of-type(${i + 1})`, CITIES[city].name, '.dossier-face', `document.querySelector('.dossier .speech').textContent`, where);
      await page.ask(`document.querySelector('.dossier-shut').click()`);
      for (let waited = 0; waited < 50 && (await page.ask<boolean>(`document.querySelector('.dossier') !== null`)); waited++) await sleep(20);
    }
    for (const { id, city } of locals) {
      const run = booking({ city, firstDay: false });
      const [offer] = run.market.slots;
      if (!offer) throw new Error('Nobody about');
      run.market.wave = 99;
      run.market.slots = run.market.slots.map((_, i) => (i === 1 ? { ...offer, key: 99, driver: id, left: 600, stay: 600 } : null));
      await open(page, run);
      await settle(page);
      await named('.row .city-emblem', CITIES[city].name, '.row-price', `String(document.querySelector('.row.picked') !== null)`, `${phone}, ${id}’s card`);
    }
    // Everybody's company, after their name, once they've been introduced. It says what they do for you if they do.
    for (const company of COMPANY_IDS) {
      const { name, does } = COMPANIES[company];
      // Nobody yet, somebody they've started to like, and their favourite, who gets a heart on it.
      for (const [points, favourite] of [[0, null], [LOYALTY.step, null], [LOYALTY.step, company]] as const) {
        const save = { ...newSave(), days: LOYALTY.quiet, favourite, loyalty: { ...newSave().loyalty, [company]: points } };
        const run = booking({ firstDay: false, loadout: loadoutFor(save) });
        const [offer] = run.market.slots;
        if (!offer) throw new Error('Nobody about');
        run.market.wave = 99;
        const theirs = DRIVERS.filter((d) => WORKS_FOR[d.id] === company && !d.city).slice(0, 2);
        run.market.slots = run.market.slots.map((_, i) => (theirs[i] ? { ...offer, key: 99 + i, driver: theirs[i].id, left: 600, stay: 600 } : null));
        const where = `${phone}, somebody from ${company} with ${points} points${favourite ? ', the favourite' : ''}`;
        await open(page, run, save.days - 1, { loyalty: save.loyalty, favourite });
        if (await page.ask<boolean>(`document.querySelector('.company-mark') !== null`)) report('a company nobody’s introduced', where);
        await open(page, run, save.days, { loyalty: save.loyalty, favourite });
        await settle(page);
        await check(page, where);
        for (const what of ['.row-price > *', '.city-emblem', '.traits', '.opens-tab']) if (await page.ask<boolean>(touching('.row .company-mark svg', `.row ${what}`))) report(`the company’s on top of ${what}`, where);
        const benefit = favourite ? does[1].short : points > 0 ? does[0].short : '';
        const standing = `${favourite ? 'Favourite' : STANDINGS[standingAt(points)]}, ${points} of ${LOYALTY.most} points`;
        await named('.row .company-mark', `${name}${benefit}${standing}`, '.row-price', `String(document.querySelector('.row.picked') !== null)`, where);
      }
    }
    // Nobody's met any of them, so there are two for each city.
    await start(page, { ...newSave(), days: 9, allOpen: true });
    await page.ask(`document.querySelector('.strangers').click()`);
    for (const [i, { city }] of locals.entries()) {
      await page.ask(`document.querySelectorAll('.unmet:has(.city-emblem)')[${i}].id = 'this'; document.getElementById('this').scrollIntoView({ block: 'center' })`);
      await sleep(40);
      await named('#this .city-emblem', CITIES[city].name, '#this .stranger', `String(document.querySelector('.about:popover-open') !== null)`, `${phone}, home`);
      await page.ask(`document.getElementById('this').removeAttribute('id')`);
    }
  }

  // The clock waits for somebody who's tapped one, and not for a mouse that's only on its way past.
  await page.size(390, 844);
  const run = booking({ city: 'eldritch', firstDay: false });
  const [offer] = run.market.slots;
  if (!offer) throw new Error('Nobody about');
  run.market.slots = [{ ...offer, driver: 'evelyn', left: 60, stay: 60 }, null, null];
  await open(page, run);
  await sleep(300);
  const at = await middle(page, '.row .city-emblem');
  const ticks = async () => {
    const clock = `document.querySelector('.coming > span').style.scale`;
    const was = await page.ask<string>(clock);
    await sleep(700);
    return (await page.ask<string>(clock)) !== was;
  };
  if (!(await ticks())) report('the clock isn’t going', 'emblems, before any of them');
  await page.tap(...at);
  await sleep(100);
  if (await ticks()) report('the clock goes on behind a name', 'emblems');
  await page.tap(...at);
  await sleep(100);
  if ((await says()) !== null) report('a second tap doesn’t put the name away', 'emblems');
  if (!(await ticks())) report('the clock never starts again', 'emblems');
  await page.point(...at);
  await sleep(100);
  if ((await says()) !== CITIES.eldritch.name) report('pointing at one doesn’t say what it is', 'emblems');
  if (!(await ticks())) report('the clock stops for a mouse that’s going past', 'emblems');
  await page.point(5, 5);
  await sleep(100);
  if ((await says()) !== null) report('the name stays after the mouse has gone', 'emblems');
}

/**
 * The sound test: which cities it has and what the closed ones say, whether every band's line fits without anything
 * moving, and whether it stops when it should. Nobody's listening, so it goes by what the buttons say.
 */
async function tunes(page: Page): Promise<void> {
  const trip = { day: 1, to: 'A tax return', spare: 3 };
  const been = { trips: 2, first: trip, last: trip, review: null, news: null };
  const met: DriverId[] = ['doris', 'kev', 'brenda'];
  // Brenda's from before anybody wrote down where, and Kev's never got you there.
  const save: Save = { ...newSave(), days: 9, met, allOpen: true, history: { doris: { ...been, cities: ['normal', 'future'] }, brenda: been } };
  const says = () => page.ask<string>(`document.querySelector('.tune-says').textContent`);
  const on = () => page.ask<string>(`[...document.querySelectorAll('.tune.picked')].map((button) => button.ariaLabel).join()`);
  const nth = (city: CityId) => `.tune:nth-of-type(${OPEN.indexOf(city) + 1})`;
  const enter = async (id: DriverId) => {
    await page.ask(`document.querySelectorAll('.met .opens')[${DRIVERS.filter((d) => met.includes(d.id)).findIndex((d) => d.id === id)}].click()`);
    await settle(page);
    await page.ask(`document.querySelector('.tunes')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
    await sleep(60);
  };
  const leave = async () => {
    await page.ask(`document.querySelector('.dossier-shut').click()`);
    for (let waited = 0; waited < 50 && (await page.ask<boolean>(`document.querySelector('.dossier') !== null`)); waited++) await sleep(20);
  };
  const lines = await Promise.all(
    DRIVERS.map(async ({ id }) => {
      const { theme } = (await import(`../src/sound/themes/drivers/${id}.ts`)) as { theme: Theme };
      return (Object.entries(theme.cities) as [CityId, { how: string }][]).map(([city, { how }]) => ({ what: `${id} in ${city}`, html: `<strong>${CITIES[city].name}.</strong> ${how}` }));
    }),
  );
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    const where = `${width}×${height}, the sound test`;
    await start(page, save);
    await enter('kev');
    if (await page.ask<boolean>(`document.querySelector('.tunes') !== null`)) report('there’s music from somebody who’s never got you there', where);
    await leave();
    await enter('brenda');
    if ((await page.ask<string>(`[...document.querySelectorAll('.tune')].map((button) => button.ariaDisabled).join()`)) !== 'false') report('not the one city she drives in', where);
    await leave();
    await enter('doris');
    if ((await page.ask<string>(`[...document.querySelectorAll('.tune')].map((button) => button.ariaDisabled).join()`)) !== 'false,false,true,true') report('not the cities she’s driven you in', where);
    await check(page, where);
    const tall = `document.querySelector('.tune-says').getBoundingClientRect().height`;
    const was = await page.ask<number>(tall);
    await page.tap(...(await middle(page, nth('fantasy'))));
    await sleep(60);
    if (!(await says()).includes(CITIES.fantasy.name)) report(`a closed one says “${await says()}”`, where);
    await check(page, `${where}, a closed one`);
    const grown = await page.ask<string[]>(`(() => {
      const panel = document.querySelector('.tune-says').cloneNode();
      document.querySelector('.tune-says').after(panel);
      const grown = ${JSON.stringify(lines.flat())}.filter(({ html }) => { panel.innerHTML = html; return panel.getBoundingClientRect().height > ${was} + 0.5; });
      panel.remove();
      return grown.map(({ what }) => what);
    })()`);
    for (const what of grown) report(`more than three rows about the band: ${what}`, where);
  }

  await page.size(390, 844);
  await start(page, save);
  await enter('doris');
  /** Presses one, and waits for them to finish tuning up. */
  const press = async (city: CityId) => {
    await page.tap(...(await middle(page, nth(city))));
    for (let waited = 0; waited < 400 && /tuning/.test(await says()); waited++) await sleep(50);
  };
  const quiet = async (after: string) => {
    await sleep(60);
    if ((await on()) !== '') report(`it’s still playing after ${after}`, 'the sound test');
  };
  await press('normal');
  if (!(await says()).startsWith(CITIES.normal.name)) report(`nothing plays, and it says “${await says()}”`, 'the sound test');
  await check(page, 'the sound test, playing');
  // Less movement doesn't mean that it's finished.
  for (const calm of [false, true]) {
    await page.calm(calm);
    await sleep(100);
    const far = await page.ask<number>(`new DOMMatrix(getComputedStyle(document.querySelector('.tune-left')).transform).a`);
    if (far <= 0 || far > 0.5) report(`the line says it’s ${Math.round(far * 100)}% through${calm ? ', with less movement' : ''}`, 'the sound test');
  }
  await page.calm(false);
  await press('future');
  if ((await on()) !== `Stop the one from ${CITIES.future.name}`) report(`two bands, or the wrong one: ${await on()}`, 'the sound test');
  await press('future');
  await quiet('a second press');
  await press('normal');
  await page.tap(...(await middle(page, nth('eldritch'))));
  await quiet('pressing one that’s closed');
  await press('normal');
  await page.tap(...(await middle(page, '.dossier-next')));
  await sleep(300);
  await page.tap(...(await middle(page, '.dossier-back')));
  await sleep(300);
  await quiet('going to somebody else and back');
  await page.ask(`document.querySelector('.tunes').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await press('normal');
  await leave();
  await enter('doris');
  await quiet('closing the dossier');
}

/** The inspector, everywhere he is that isn't his encounter, and that as well for somebody he's met. */
async function inspector(page: Page): Promise<void> {
  const known = Object.fromEntries(OPEN.map((city) => [city, 1]));
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const city of OPEN) {
      const day = { city, firstDay: false, conditions: CONDITION_LIST.filter((item) => item.city === city && item.rarity === 'common').slice(0, 2).map(({ id }) => id) };
      const where = `${width}×${height}, the inspector in ${city}`;
      // Somewhere he could be, and nobody's after you yet.
      for (const back of [false, true]) {
        const maybe = { ...day, unusual: true, ...(back && { chase: { on: 2, again: false, back } }) } as const;
        const how = `${where}, ${back ? 'back later' : 'maybe'}`;
        const quiet = newRun(maybe);
        perform(quiet, { type: 'start' });
        for (const [run, screen] of [[quiet, 'booking'], [riding('norman', maybe), 'ride']] as const) {
          await open(page, run);
          await check(page, `${how}, ${screen}`);
          if (height > 600 && !(await page.ask<boolean>(`document.querySelector('.badge-unusual') !== null`))) report('nothing on the map about it', `${how}, ${screen}`);
        }
        await page.ask(`document.getElementById('about-unusual')?.showPopover()`);
        await sleep(250);
        await check(page, `${how}, the card`);
      }
      for (const again of [false, true]) {
        const chase = { on: 0, again };
        await open(page, newRun({ ...day, chase }));
        await check(page, `${where}, brief`);
        const market = newRun({ ...day, chase });
        perform(market, { type: 'start' });
        await open(page, market);
        await check(page, `${where}, nobody picked`);
        const places = `JSON.stringify([...document.querySelectorAll('.stage, .pursuit, .trip, .rows, .row-slot, .ability')].map((element) => { const { top, left, bottom, right } = element.getBoundingClientRect(); return [top, left, bottom, right].map(Math.round); }))`;
        const before = await page.ask<string>(places);
        await page.ask(`document.querySelector('.row:not(.row-empty)').click()`);
        await sleep(400);
        if ((await page.ask<string>(places)) !== before) report('moves when a driver’s tapped, with the inspector about', where);
        perform(market, { type: 'select', key: market.market.slots.find((offer) => offer)?.key ?? 0 });
        const driving = riding('norman', { ...day, chase });
        const strip = `JSON.stringify(['.pursuit', '.sheet'].map((which) => { const { top, height } = document.querySelector(which)?.getBoundingClientRect() ?? {}; return [top, height].map(Math.round); }))`;
        let followed = '';
        for (const [run, screen] of [[market, 'booking'], [driving, 'ride']] as const) {
          await open(page, run);
          // It's really driving, so this can't wait until everything else has been looked at.
          followed = await page.ask<string>(strip);
          await check(page, `${where}, ${screen}`);
          // On the shortest one there's no map for the first two to be on, so the strip cuts them off.
          for (const other of [...(height > 600 ? ['.badges', '.me'] : []), '.toast', '.going', '.trip']) if (await page.ask<boolean>(touching('.pursuit > span', other))) report(`${other} is on top of the inspector`, `${where}, ${screen}`);
        }
        // They've lost him, and it can't take up any more room than having him there did.
        const lost = structuredClone(driving);
        const { catches: _, ...rest } = lost.ride as Ride;
        lost.chase = { ...chase, ended: 'away' };
        lost.ride = { ...rest, stops: [], done: 0.4, lost: 0.3 };
        await open(page, lost);
        if ((await page.ask<string>(strip)) !== followed) report('moves when he’s lost', where);
        await check(page, `${where}, lost`);
        if (!(await page.ask<boolean>(`document.querySelector('.pursuit-lost') !== null`))) report('nothing says he’s been lost', where);
        await page.ask(`document.getElementById('about-inspector').showPopover()`);
        await sleep(250);
        await check(page, `${where}, lost, the card`);
        driving.chase = { ...chase, ended: 'caught' };
        meet(driving, 'inspector');
        driving.seen = ['inspector'];
        if (driving.encounter) driving.encounter.says = 'Say nothing. Don’t even say “nothing”.';
        await open(page, driving);
        await check(page, `${where}, caught`);
        if (await page.ask<boolean>(`(() => { const words = document.querySelector('.sheet .scroll'); return words.scrollHeight > words.clientHeight + 1; })()`)) report('has to scroll: inspector', where);
      }
    }
    for (const [seen, caught] of [[{}, []], [known, []], [known, OPEN]] as const) {
      await start(page, { ...newSave(), days: 12, inspector: seen, inspectorCaught: [...caught] });
      await check(page, `${width}×${height}, villains, ${caught.length} of them`);
      if ((await page.ask<number>(`document.querySelectorAll('.villain-shadow').length`)) !== Object.keys(seen).length - caught.length) report('the wrong number of shadows', `${width}×${height}`);
      for (const city of caught) {
        await page.ask(`document.getElementById('villain-${city}').showPopover()`);
        await sleep(250);
        const fits = await page.ask<boolean>(`(() => { const card = document.getElementById('villain-${city}'); const box = card.getBoundingClientRect(); return box.top >= 0 && box.bottom <= innerHeight && card.scrollHeight <= card.clientHeight + 1 && card.scrollWidth <= card.clientWidth + 1; })()`);
        if (!fits) report('a villain doesn’t fit on their card', `${width}×${height}, ${city}`);
      }
    }
  }
}

/** Every page of the photo, on every size of phone. */
async function photo(page: Page): Promise<void> {
  // A clean start, which the app would undo by saving on its way out.
  await page.ask('localStorage.clear(); Storage.prototype.setItem = () => {}');
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    await page.go(HOME);
    await page.ask(`document.querySelector('.where-to').click()`);
    await sleep(80);
    for (let tab = 0; tab < 5; tab++) {
      await page.ask(`document.querySelectorAll('.photo-tabs button')[${tab}].click()`);
      const options = await page.ask<number>(`document.querySelectorAll('.photo-options > .photo').length`);
      for (let option = 0; option < options; option++) {
        await page.ask(`document.querySelectorAll('.photo-options > .photo')[${option}].click()`);
        await check(page, `${width}×${height}, photo`);
      }
    }
  }
}

/** The glow's switch, which is next to the one for the music. It works, it stays how it was left, and it's off whatever anybody says if the phone's been asked for less movement. */
async function glowSwitch(page: Page, where: string): Promise<void> {
  const opener = `document.querySelector('.corner [popovertarget="about-glow"]')`;
  const state = `document.querySelector('.switch')?.getAttribute('aria-checked') + (document.querySelector('.switch')?.disabled ? ', stuck' : '')`;
  const press = async (what: string) => {
    await page.ask(`${what}?.click()`);
    await sleep(60);
  };
  await press(`document.querySelector(':popover-open .button')`);
  if (await page.ask<boolean>(`${opener} !== null`)) report('there’s a switch for the glow and no sound', where);
  await press(`document.querySelector('.corner [aria-label="Sound"]')`);
  await check(page, `${where}, with the sound on`);
  await press(opener);
  if (!(await page.ask<boolean>(`document.querySelector(':popover-open .switch') !== null`))) {
    report('the glow’s card doesn’t open', where);
    return;
  }
  await check(page, `${where}, the glow’s card`);
  const seen = [await page.ask<string>(state)];
  const flick = async () => {
    await press(`document.querySelector('.switch')`);
    seen.push(await page.ask<string>(state));
  };
  await flick();
  await flick();
  await flick();
  await page.go(HOME);
  seen.push(await page.ask<string>(state));
  await flick();
  await page.calm(true);
  await page.go(HOME);
  seen.push(await page.ask<string>(state));
  await press(opener);
  await check(page, `${where}, the glow’s card, with less movement`);
  await page.calm(false);
  await press(`document.querySelector('.corner [aria-label="Sound"]')`);
  if (seen.join() !== ['true', 'false', 'true', 'false', 'false', 'true', 'false, stuck'].join()) report(`the glow’s switch goes ${seen.join('; ')}`, where);
}

/** The home screen, for somebody new and for somebody who's been at it a while, and then the change log. */
async function home(page: Page): Promise<void> {
  const everybody = DRIVERS.map(({ id }) => id);
  // They've read all of it for every other one.
  const history = Object.fromEntries(everybody.map((id) => [id, { trips: FAMILIAR.talent, first: null, last: null, review: null, news: null }]));
  const read = Object.fromEntries(everybody.map((id, i) => [id, i % 2 === 0 ? 9 : 0]));
  const saves: Record<string, Save> = {
    'home, the first day': newSave(),
    'home, after one': { ...newSave(), days: 1, met: everybody.slice(0, 5), you: SOMEBODY },
    'home, on the day the companies turn up': { ...newSave(), days: LOYALTY.quiet, met: everybody.slice(0, 12), you: SOMEBODY },
    'home, with something big tomorrow': { ...newSave(), days: LOYALTY.quiet + 1, met: everybody.slice(0, 12), loyalty: { crown: 38, velocity: 72, guild: 14 }, won: { crown: -12, velocity: 104, guild: -10 }, you: SOMEBODY },
    'home, with something big today': { ...at(OPENS_AT.everyone), perks, days: LOYALTY.quiet + 2, met: everybody.slice(0, 12), favourite: 'guild', you: SOMEBODY },
    'home, after a tie': { ...newSave(), days: LOYALTY.quiet + 4, met: everybody.slice(0, 12), wanted: [...COMPANY_IDS], you: SOMEBODY },
    'home, after a lot of them': { ...newSave(), days: 99, loyalty: { crown: 100, velocity: 100, guild: 100 }, best: 9999, points: 99999, perks, met: everybody, known: everybody, history, read, you: SOMEBODY },
  };
  // Somebody earlier on might have left it on.
  await page.ask(`localStorage.removeItem('dice-and-taxis:sound')`);
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const [name, save] of Object.entries(saves)) {
      await start(page, save);
      await sleep(80);
      const where = `${width}×${height}, ${name}`;
      await check(page, where);
      if (save.days === 0 && (await page.ask<number>(`document.querySelectorAll('.stranger, .villains').length`)) > (save.you ? 0 : 1)) report('a lot of question marks on the first day', where);
      await page.ask(`document.querySelector('.strangers')?.click()`);
      await sleep(40);
      if (save.met.length < DRIVERS.length && save.days > 0 && (await page.ask<number>(`document.querySelectorAll('.people-grid .stranger').length`)) !== DRIVERS.length - save.met.length) report('not everybody you haven’t met is there', where);
      await check(page, `${where}, with everybody`);
      const unreleased = save.days === 0 ? 0 : PACKS.reduce((sum, { places, drivers }) => sum + places - drivers.length, 0);
      if ((await page.ask<number>(`document.querySelectorAll('.pack .unreleased').length`)) !== unreleased) report('the packs have the wrong number of places still to come', where);
      if ((await page.ask<number>(`document.querySelectorAll('.company').length`)) !== (save.days < LOYALTY.quiet ? 0 : COMPANY_IDS.length)) report('the wrong number of companies', where);
      if ((await page.ask<number>(`new Set([...document.querySelectorAll('.company')].map((card) => Math.round(card.getBoundingClientRect().top))).size`)) > 1) report('the companies aren’t side by side', where);
      for (const id of save.days < LOYALTY.quiet ? [] : COMPANY_IDS) {
        await page.ask(`document.querySelector('[popovertarget="company-${id}"]').click()`);
        await sleep(30);
        const spills = await page.ask<boolean | null>(`(() => { const card = document.querySelector(':popover-open .company-card'); return card && (card.scrollHeight > card.clientHeight + 1 || card.scrollWidth > card.clientWidth + 1); })()`);
        if (spills === null) report('nothing opens from the company', `${where}, ${id}`);
        else if (spills) report('has to scroll the company’s card', `${where}, ${id}`);
        await check(page, `${where}, ${id}’s card`);
        await page.ask(`document.querySelector(':popover-open')?.hidePopover()`);
      }
      if ((await page.ask<number>(`document.querySelectorAll('.four-days').length`)) !== (save.days < LOYALTY.quiet ? 0 : 1)) report('the four days should be there once the companies are', where);
      if (save.days >= LOYALTY.quiet) {
        await page.ask(`document.querySelector('.four-days').click()`);
        await sleep(30);
        if (await page.ask<boolean>(`(() => { const card = document.querySelector(':popover-open .four-card'); return !card || card.scrollHeight > card.clientHeight + 1; })()`)) report('has to scroll the card about the four days', where);
        await check(page, `${where}, the four days’ card`);
        await page.ask(`document.querySelector(':popover-open')?.hidePopover()`);
      }
      const got = PERK_LIST.filter(({ id }) => save.perks[id]);
      if ((await page.ask<number>(`document.querySelectorAll('.owned-perk').length`)) !== got.length) report('not the perks they’ve got', where);
      for (const { id, name: perk } of got) {
        await page.ask(`document.querySelector('[popovertarget="perk-${id}"]').click()`);
        const said = await page.ask<string | null>(`(() => { const card = document.querySelector(':popover-open .perk-card'); return card && (card.scrollHeight > card.clientHeight + 1 || card.scrollWidth > card.clientWidth + 1 ? '' : card.querySelector('h3').textContent); })()`);
        if (said === null) report('nothing opens from the perk', `${where}, ${perk}`);
        else if (said === '') report('has to scroll the perk’s card', `${where}, ${perk}`);
        else if (said !== perk) report('somebody else’s card', `${where}, ${perk}`);
        await check(page, `${where}, ${perk}’s card`);
        await page.ask(`document.querySelector(':popover-open')?.hidePopover()`);
      }
      if (save.wanted.length > 0) {
        await page.ask(`document.querySelector('.where-to').click()`);
        await sleep(80);
        if ((await page.ask<number>(`document.querySelectorAll('.sheet-choosing .suitor').length`)) !== save.wanted.length) report('not the companies that want them', where);
        await check(page, `${where}, choosing one`);
        await page.ask(`document.querySelector('.suitor').click()`);
        await sleep(80);
        if (await page.ask<boolean>(`document.querySelector('.log-open') === null`)) report('should be home again once they’ve chosen', where);
      }
      await page.ask(`document.querySelector('.log-open').click()`);
      const card = await page.ask<[number, number, number] | null>(`(() => {
        const log = document.querySelector(':popover-open .log')?.getBoundingClientRect();
        return log ? [log.top, log.bottom, document.querySelector('.log .button').getBoundingClientRect().bottom] : null;
      })()`);
      if (!card) report('the change log doesn’t open', where);
      else if (card[0] < 0 || card[1] > height || card[2] > card[1]) report('the change log’s too tall', where);
      await glowSwitch(page, where);
    }
  }
  // What it says about today, where there's the least room for it. The button that gets them into a taxi has to be there under it.
  const [width, height] = PHONES[0];
  await page.size(width, height);
  const says = async (day: number, how: string, run?: Run) => {
    await start(page, { ...newSave(), days: day - 1, you: SOMEBODY }, run);
    await sleep(40);
    const where = `${width}×${height}, home on day ${day}${how}`;
    await check(page, where);
    const [said, button] = await page.ask<[string, number]>(`[document.querySelector('.today .lead').textContent, document.querySelector('.where-to').getBoundingClientRect().bottom]`);
    if (said !== sayToday(day, run ?? null)) report('doesn’t say what today’s like', where);
    if (button > height) report('the button’s under the edge of the phone', where);
  };
  for (let day = 1; day <= SHORT_DAYS.length + EVERY_DAY.length; day++) await says(day, '');
  for (const went of ['y', 'yy', 'yyy', 'yyyy', 'n', 'yn', 'yyyn']) {
    const run = newRun();
    run.results = [...went].map((made) => ({ onTime: made === 'y', highlights: [] as Highlight[] }) as Run['results'][number]);
    run.misses = run.results.filter(({ onTime }) => !onTime).length;
    run.index = went.length;
    await says(2, `, after ${went}`, run);
  }
}

/** Everybody who plays on this phone, with all sorts in the three places, and then deleting, undoing and switching for real. */
async function passengers(page: Page): Promise<void> {
  const run = newRun();
  perform(run, { type: 'start' });
  const old: Save = { ...newSave(), days: 1234, points: 9_999_999, you: SOMEBODY };
  const row = (n: number) => `document.querySelectorAll('.passenger')[${n}]`;
  const list = async (saves: readonly (Save | null)[], gone: readonly number[] = [], who = 0) => {
    await page.ask(`localStorage.clear();
      ${saves.map((save, i) => save && `localStorage.setItem('dice-and-taxis:passenger-${i + 1}', ${passenger(save, run, gone.includes(i))});`).filter(Boolean).join('\n')}
      localStorage.setItem('dice-and-taxis:who', '${who}');
      Storage.prototype.setItem = Storage.prototype.removeItem = () => {};`);
    await page.go(HOME);
    await page.ask(`document.querySelector('.not-you .link').click()`);
    await sleep(80);
  };
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    const where = `${width}×${height}, who’s travelling`;
    await list([old, null, null]);
    await check(page, `${where}, one of them`);
    await list([old, { ...old, days: 1 }, { ...old, you: null }], [], 2);
    await check(page, `${where}, all three`);
    await list([old, old, old], [0, 1, 2]);
    await check(page, `${where}, all deleted`);
  }
  await list([old, null, null]);
  await page.ask(`${row(0)}.querySelector('.link').click()`);
  await sleep(80);
  if (!(await page.ask<boolean>(`${row(0)}.matches('.passenger-gone')`))) report('can’t be deleted', 'who’s travelling');
  await page.ask(`${row(0)}.querySelector('.button').click()`);
  await sleep(80);
  if (await page.ask<boolean>(`${row(0)}.matches('.passenger-gone')`)) report('can’t be undone', 'who’s travelling');
  await page.ask(`${row(1)}.querySelector('.row-pick').click()`);
  await sleep(80);
  if ((await page.ask<string>(`document.querySelector('.today h1')?.textContent`)) !== 'Day 1') report('somebody new doesn’t start on day 1', 'who’s travelling');
}

/** On its side, a phone gets asked to turn round, and the clock waits. Half a phone's screen is only a small one. */
async function sideways(page: Page): Promise<void> {
  const run = booking();
  const clock = `document.querySelector('.meter')?.textContent`;
  for (const [width, height] of [[568, 320], [800, 300], [844, 390], [932, 430]] as const) {
    await page.size(390, 844);
    await open(page, run);
    await page.size(width, height);
    await sleep(100);
    const where = `${width}×${height}, on its side`;
    const cut = await page.ask<boolean | null>(`(() => { const it = document.querySelector('.sideways'); return it && (it.scrollHeight > it.clientHeight + 1 || it.scrollWidth > it.clientWidth + 1); })()`);
    if (cut === null) report('nobody’s asked to turn it round', where);
    else if (cut) report('doesn’t fit', where);
  }
  // Long enough for a minute to go by, if any are.
  const was = await page.ask<string>(clock);
  await sleep(6000);
  if ((await page.ask<string>(clock)) !== was) report('the clock’s still going', 'on its side');
  await page.size(390, 844);
  await sleep(6000);
  if (await page.ask<boolean>(`document.querySelector('.sideways') !== null`)) report('turning it back does nothing', 'on its side');
  if ((await page.ask<string>(clock)) === was) report('the clock never starts again', 'on its side');
  await page.size(412, 400);
  await sleep(100);
  if (await page.ask<boolean>(`document.querySelector('.sideways') !== null`)) report('asked to turn a phone that’s the right way up', '412×400');
}

/** Every city there is to go to, all on the one screen, with the ones that aren't open yet. */
async function where(page: Page): Promise<void> {
  await start(page, { ...at(OPENS_AT.cities.future - 1), perks, days: 1, you: SOMEBODY });
  await page.ask(`document.querySelector('.where-to').click()`);
  await sleep(200);
  if (!(await page.ask<boolean>(`document.querySelector('.sheet-brief') !== null`))) report('asked which city when there’s only one', 'which city');
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    // From the first level with anything to choose, until there's nothing left that isn't open.
    for (let level = OPENS_AT.cities.future; level <= OPENS_AT.cities.eldritch; level++) {
      const where = `${width}×${height}, which city at level ${level}`;
      const save = { ...at(level), perks, days: 1, you: SOMEBODY, bestIn: { normal: 1888, future: 1888, fantasy: 1888, eldritch: 1888 } };
      const open = citiesFor(save).length;
      await start(page, save);
      await page.ask(`document.querySelector('.where-to').click()`);
      await sleep(200);
      if ((await page.ask<string>(`['.where-city', '.where-closed'].map((which) => document.querySelectorAll(which).length).join()`)) !== `${open},${OPEN.length - open}`) report('not the cities it should be', where);
      await check(page, where);
      if (open === OPEN.length) continue;
      await page.ask(`document.querySelector('.where-closed').click()`);
      await sleep(80);
      if (!(await page.ask<boolean>(`document.querySelector('.where-closed') !== null`))) report('went to a city that isn’t open', where);
      await check(page, `${where}, asking for one that isn’t open`);
    }
    // Every big event there is, in every city at once.
    for (let round = 0; round < 6; round++) {
      const where = `${width}×${height}, which city, with something big in all of them, ${round + 1}`;
      // They've had all the others.
      const promised = OPEN.flatMap((city) => bigIn(city).filter((_, i, all) => i !== round % all.length).map(({ id }) => id));
      await start(page, { ...newSave(), days: LOYALTY.quiet + 2, allOpen: true, promised, you: SOMEBODY });
      await page.ask(`document.querySelector('.where-to').click()`);
      await sleep(200);
      if ((await page.ask<number>(`document.querySelectorAll('.where-event').length`)) !== OPEN.length) report('should say what’s on in all of them', where);
      const under = await page.ask<boolean>(`[...document.querySelectorAll('.where-city')].some((city) => { const range = document.createRange(); range.selectNodeContents(city.querySelector('.where-event')); return range.getBoundingClientRect().top < city.querySelector('.where-locals').getBoundingClientRect().bottom - 2 && range.getBoundingClientRect().right > city.querySelector('.where-locals').getBoundingClientRect().left; })`);
      if (under) report('what’s on goes under the faces', where);
      await check(page, where);
    }
    // With something going on in one of them, which can't make any difference to the size of anything.
    const sizes = `JSON.stringify([...document.querySelectorAll('.where-city')].map((element) => { const { top, height } = element.getBoundingClientRect(); return [top, height].map(Math.round); }))`;
    const before = await page.ask<string>(sizes);
    for (const [city, back] of OPEN.flatMap((city) => [[city, false], [city, true]] as const)) {
      const where = `${width}×${height}, ${back ? 'the inspector' : 'something going on'} in ${city}`;
      await start(page, { ...newSave(), days: 8, allOpen: true, inspectorSince: 0, inspectorDue: 9, inspectorNext: city, inspectorBack: back, you: SOMEBODY, bestIn: { normal: 1888, future: 1888, fantasy: 1888, eldritch: 1888 } });
      await page.ask(`document.querySelector('.where-to').click()`);
      await sleep(200);
      await check(page, where);
      if ((await page.ask<number>(`document.querySelectorAll('.where-unusual').length`)) !== 1) report('should say so once', where);
      if ((await page.ask<string>(sizes)) !== before) report('moves when there’s something going on', where);
      const inside = `(() => { const [label, map] = ['.where-unusual', '.where-city:has(.where-unusual) > span'].map((which) => document.querySelector(which).getBoundingClientRect()); return label.top >= map.top && label.bottom <= map.bottom && label.left >= map.left && label.right <= map.right; })()`;
      if (!(await page.ask<boolean>(inside))) report('the label doesn’t fit on the map', where);
      const faces = `(() => { const [label, faces] = ['.where-unusual', '.where-city:has(.where-unusual) .where-locals'].map((which) => document.querySelector(which).getBoundingClientRect()); return label.right > faces.left && label.bottom > faces.top; })()`;
      if (await page.ask<boolean>(faces)) report('the label’s on somebody’s face', where);
    }
  }
}

/**
 * What's new at the end of a day, for every number of people and every opening there could be with them, open from the
 * start. Then the busiest of them for somebody who'd rather press things.
 */
async function unlocks(page: Page): Promise<void> {
  const day = played.find((run) => run.city === 'normal' && run.ending === 'complete') as Run;
  // Whoever takes up the most room first.
  const people = DRIVERS.filter(({ id, city }) => !city && !POWERS[id]).sort((a, b) => b.short.length - a.short.length).map(({ id }) => id);
  const { everyone, cities } = OPENS_AT;
  /** From the last receipt to whatever's new, having got to this level from that one. With no levels, everything was open already. */
  const show = async (met: number, from?: number, to?: number, hello = false, verdict?: Loyalty) => {
    // Two levels at once takes a day worth more than most, so this one went home rich.
    const banked = from && to && to - from > 1 ? { ...day, money: 3000 } : day;
    const points = from && to ? Math.max(at(from).points, at(to).points - scoreRun(banked).total) : 0;
    // The companies say hello at the end of this one, or they did ages ago. One of them's got something for them already.
    // Or it's the last of the four days, and this is what they make of it.
    const save = { ...VETERAN, allOpen: !to, points, perks, companiesAfter: hello ? 4 : verdict ? 0 : 3, loyalty: verdict ?? { crown: 38, velocity: 72, guild: 14 }, won: verdict ?? newSave().won };
    const results = verdict ? day.results.map((result) => ({ ...result, review: null })) : day.results;
    await open(page, { ...banked, results, met: people.slice(0, met), phase: 'results', ending: null }, 3, save);
    // With things moving, the first tap only brings up the rest of the receipt.
    await press(page, '.results-title');
    await press(page, '.actions .button');
    if (!(await landed(page, '.paper'))) throw new Error('No paper before what’s new');
    await press(page, '.actions .button');
    await sleep(80);
    await press(page, '.actions .button');
    await sleep(80);
  };
  const cards = `document.querySelectorAll('.unlock').length + ',' + document.querySelectorAll('.unlock-back').length`;
  await page.size(360, 640);
  await page.calm(true);
  const mixes = [
    ['nothing else', 0],
    ['the drivers', 1, everyone - 1, everyone],
    ['a city', 1, cities.eldritch - 1, cities.eldritch],
    ['both', 2, cities.eldritch - 1, everyone],
    ['the companies', 1, undefined, undefined, true],
    ['the companies and the drivers', 2, everyone - 1, everyone, true],
    ['the companies and a city', 2, cities.eldritch - 1, cities.eldritch, true],
    ['the companies and both', 3, cities.eldritch - 1, everyone, true],
    ['a favourite', 1, undefined, undefined, false, { crown: 40, velocity: 60, guild: 100 }],
    ['a favourite and a city', 2, cities.eldritch - 1, cities.eldritch, false, { crown: 40, velocity: 60, guild: 100 }],
    ['no favourite', 1, undefined, undefined, false, { crown: 0, velocity: 0, guild: 0 }],
    ['two that want them', 1, undefined, undefined, false, { crown: 100, velocity: 60, guild: 100 }],
    ['three that want them', 1, undefined, undefined, false, { crown: 100, velocity: 100, guild: 100 }],
    ['three that want them and a city', 2, cities.eldritch - 1, cities.eldritch, false, { crown: 100, velocity: 100, guild: 100 }],
  ] as const;
  for (const [name, extra, from, to, hello, verdict] of mixes) {
    for (const met of [0, 1, 2, 3, 4, 5, 6, 7]) {
      if (met + extra === 0) continue;
      await show(met, from, to, hello, verdict);
      if ((await page.ask<string>(cards)) !== `${met + extra},0`) report('not the cards it should be', `what’s new, ${met} people and ${name}`);
      for (const [width, height] of PHONES) {
        await page.size(width, height);
        await sleep(80);
        const where = `${width}×${height}, what’s new, ${met} people and ${name}`;
        await check(page, where);
        // The least there's room for on the smallest phone with both of them is six, so it only has to fit when it can. The
        // companies only turn up once, so with the drivers or everything they get to scroll sooner.
        const over = await page.ask<number>(`document.querySelector('.unlocks').scrollHeight - document.querySelector('.unlocks').clientHeight`);
        if (over > 0 && (height >= 640 && met <= (extra === 3 ? 0 : hello && to === everyone ? 3 : 6))) report(`${over}px too tall`, where);
      }
      await page.size(360, 640);
    }
  }
  await show(1, undefined, undefined, false, { crown: 100, velocity: 60, guild: 100 });
  if (!(await page.ask<boolean>(`document.querySelector('.actions .button').disabled`))) report('goes on without a favourite', 'what’s new, two that want them');
  await press(page, '.suitor');
  await sleep(80);
  await check(page, 'what’s new, once they’ve chosen');
  if (await page.ask<boolean>(`document.querySelector('.actions .button').disabled || document.querySelector('.unlock-note') === null`)) report('doesn’t say who they chose', 'what’s new, two that want them');
  await page.calm(false);
  await show(6, cities.eldritch - 1, everyone);
  await check(page, 'what’s new, before any of it’s open');
  await press(page, '.unlock-back');
  await sleep(80);
  await press(page, '.actions .button');
  await sleep(3500);
  if ((await page.ask<string>(cards)) !== '8,0') report('one press doesn’t open all of it', 'what’s new');
  await check(page, 'what’s new, with everything open');
  await press(page, '.actions .button');
  await sleep(200);
  if (await page.ask<boolean>(`document.querySelector('.unlocks') !== null`)) report('there’s no way out of it', 'what’s new');

  // A city and all those faces together would be too much flashing, so the second one that's tapped waits for the first,
  // whatever else gets tapped in the meantime. They'd go by themselves in the end, but not this soon.
  for (const [first, second] of [['place', 'crowd'], ['crowd', 'place']]) {
    await show(1, cities.eldritch - 1, everyone);
    const tapped = await page.ask<string>(`(async () => {
      for (const which of ['${first}', '${second}', 'person']) {
        document.querySelector('.unlock-' + which + ' .unlock-back').click();
        await new Promise((done) => setTimeout(done, 40));
      }
      return ${cards};
    })()`);
    if (tapped !== '3,1') report('they both go off together', `what’s new, ${first} and then ${second}`);
    await sleep(1500);
    if ((await page.ask<string>(cards)) !== '3,0') report('it’s forgotten that somebody tapped it', `what’s new, ${first} and then ${second}`);
  }
}

/** Somebody who's seen it all, so that most days are ordinary. */
const VETERAN: Partial<Save> = { allOpen: true, best: 1e9, editions: Object.fromEntries(OPEN.map((city) => [city, 1])) };

/** From the last receipt to whatever's printed about the day, which has to be this. */
async function printed(page: Page, run: Run, save: Partial<Save>, paper: string): Promise<void> {
  await open(page, { ...run, phase: 'results', ending: null }, 1, save);
  await press(page, '.actions .button');
  if (!(await landed(page, paper))) throw new Error(`No ${paper}, seed ${run.seed}`);
}

/** Whether this got printed, once there's been time for it to come in from wherever it comes in from. */
async function landed(page: Page, paper: string): Promise<boolean> {
  const there = () => page.ask<boolean>(`document.querySelector('${paper}') !== null`);
  for (let tries = 0; tries < 100 && !(await there()); tries++) await sleep(30);
  await sleep(80);
  await settle(page);
  return there();
}

/** Gets everything to where it's going, except whatever goes round for ever. */
const settle = (page: Page) => page.ask(`document.getAnimations().forEach((each) => each.effect.getTiming().iterations !== Infinity && each.finish())`);

/** A few hundred days in each city that the bots have been through. */
const played = (Object.keys(PRESSES) as CityId[]).flatMap((city) =>
  Array.from({ length: 400 }, (_, seed): Run => {
    const run = startRun({ seed, city, loadout: loadoutFor(newSave()) });
    playedBy(run, STYLES[seed % STYLES.length] as Style);
    return run;
  }),
);

/** The wordiest front pages of the lot, because they leave the least room for the photo. */
async function papers(page: Page): Promise<void> {
  const save = { ...newSave(), ...VETERAN };
  const days = played
    .filter((run) => milestoneOf(run, save) === null)
    .map((run) => {
      const { lead, stories } = frontPage(run);
      return { run, words: [lead.news, lead.says, ...stories.slice(0, 6).map(({ news }) => news)].join('').length };
    });
  days.sort((a, b) => b.words - a.words);
  const longest = OPEN.flatMap((city) => days.filter(({ run }) => run.city === city).slice(0, 8));
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    for (const { run } of longest) {
      await printed(page, run, VETERAN, '.paper');
      await check(page, `${width}×${height}, the front page in ${run.city} on day ${run.seed}`);
    }
  }
}

/** Puts these in the bubble on a real ride, one after another. If one's too long, the map jumps when it's said. */
async function inBubble(page: Page, run: Run, bubble: string, lines: readonly string[]): Promise<void> {
  for (const [width, height] of PHONES) {
    await page.size(width, height);
    await open(page, run);
    const tooLong = await page.ask<string[]>(`Promise.all([document.fonts.ready, document.fonts.load('550 17px "Shantell Sans Variable"')]).then(() => {
      const bubble = document.querySelector(${JSON.stringify(bubble)});
      return ${JSON.stringify(lines)}.filter((line) => {
        bubble.innerHTML = line;
        return bubble.offsetHeight > parseFloat(getComputedStyle(bubble).minHeight) || bubble.scrollWidth > bubble.clientWidth;
      });
    })`);
    for (const line of tooLong) report(`too long for the bubble: ${line.replace(/<[^>]*>/g, '')}`, `${width}×${height}`);
  }
}

/** What somebody says, the way `Words` has it. The quote marks take up room as well, and so does handwriting. */
const spoken = (by: DriverId, says: string, line = says): string =>
  driver(by).byHand ? `<span class="by-hand">${line}</span>` : driver(by).silent ? `<em class="did">${line}</em>` : isDialogue(says) ? `<span>${line}</span>` : `<q>${line}</q>`;

/** Everything they say about each other. */
async function gossip(page: Page): Promise<void> {
  const [first] = GOSSIP as readonly [Gossip];
  const run = riding(first.speaker);
  Object.assign(run.ride as Ride, { says: plain(first), gossip: first.id });
  const lines = GOSSIP.map((line) => spoken(line.speaker, plain(line), line.segments.map((each) => (each.type === 'text' ? each.text : `<b class="mention">${nameIn(each, line.speaker)}</b>`)).join('')));
  await inBubble(page, run, '.driving .speech:has(.mention)', lines);
}

/** And everything they say to the player. */
async function chat(page: Page): Promise<void> {
  await inBubble(page, riding('doris'), '.driving .speech', CHAT.map(({ speaker, says }) => spoken(speaker, says)));
}

/** The wordiest of what the city's two papers have to say, on a first day in each city. */
async function comments(page: Page): Promise<void> {
  const save = { editions: {}, days: 1 };
  for (const city of OPEN) {
    const press = await PRESSES[city]();
    const wordy = Object.entries(press.covers).sort(([a, one], [b, other]) => [b, ...other].join('').length - [a, ...one].join('').length);
    const days = wordy.slice(0, 8).map(([news]) => dayWith(news, city, press));
    for (const [width, height] of PHONES) {
      await page.size(width, height);
      for (const run of days) {
        await printed(page, run, save, '.paper-comments');
        await check(page, `${width}×${height}, ${frontPage(run, press).lead.news}, in ${city}`);
      }
    }
  }
}

/** Presses one of these at random, if there are any. */
const press = (page: Page, selector: string) =>
  page.ask<boolean>(`(() => {
    const all = [...document.querySelectorAll(${JSON.stringify(selector)})].filter((button) => !button.disabled);
    all[Math.floor(Math.random() * all.length)]?.click();
    return all.length > 0;
  })()`);

/** Plays days badly, through the real buttons, at about twenty times the speed of life. */
async function play(page: Page, days: number): Promise<void> {
  let last = '';
  let since = Date.now();
  let over = 0;
  while (over < days) {
    const screen = await page.ask<string>(`document.querySelector('.sheet')?.className.match(/sheet-(?!page|encounter )([a-z0-9-]+)/)?.[1] ?? ''`);
    if (screen !== last) {
      await sleep(60);
      // What the city's two papers say comes in a piece of its own, and the page waits for it.
      if (screen === 'paper') await landed(page, '.paper');
      // A disaster shakes the car, and whatever's at the edge of it goes over. On a slow machine it's still rolling then.
      if (screen === 'encounter-result' || screen === 'encounter-rolling') await settle(page);
      await check(page, screen);
      if (screen === 'over') over += 1;
      last = screen;
      since = Date.now();
    } else if (Date.now() - since > 20000) {
      throw new Error(`Stuck on ${screen}`);
    }
    // Somebody's dossier is on top of whatever that was, and nothing happens until it's shut.
    if (await press(page, '.dossier-shut')) await sleep(40);
    // A card's in front of everything as well, and the clock's waiting for it.
    else if (await press(page, ':popover-open [popovertargetaction="hide"]')) await sleep(40);
    else if (Math.random() < 0.04) await press(page, '.opens');
    else if (Math.random() < 0.04) await press(page, '.badge-trait, .gauge');
    else if (screen === 'home') await press(page, '.where-to');
    else if (screen === 'where') await press(page, '.where-city');
    else if (screen === 'photo') await press(page, Math.random() < 0.8 ? '.photo-tabs button, .photo-options button, .photo-top button:last-child' : '.actions .button');
    else if (screen === 'encounter-setup') await press(page, '.choice');
    else if (screen.startsWith('perks')) await press(page, '.perk');
    else if (screen === 'choosing') await press(page, '.suitor');
    else if (screen === 'unlocks') await press(page, Math.random() < 0.5 ? '.unlock-back, .unlock-open .suitor' : '.actions .button');
    // The middle of it is a light show, which a tap anywhere skips.
    else if (screen.startsWith('boot')) await press(page, '.boot-skip, .actions .button');
    else if (screen === 'brief') await press(page, '.actions .button, .choice');
    else if (screen === 'booking') await press(page, Math.random() < 0.5 ? '.row-pick' : Math.random() < 0.85 ? '.button-offer' : '.ability');
    // Somebody who wants to know something before they'll set off.
    else if (screen === 'pickup') await press(page, '.choice');
    else if (screen === 'ride') await press(page, Math.random() < 0.02 ? '.move' : '.nothing');
    else await press(page, Math.random() < 0.8 ? '.actions .button' : '.actions .choice');
    await sleep(40);
  }
}

const ONLY = process.env.ONLY?.split(',');
const wanted = (part: string): boolean => ONLY === undefined || ONLY.includes(part);

const server = await createServer({ server: { port: PORT, strictPort: true, hmr: false }, logLevel: 'error' });
await server.listen();
const page = await browser();
try {
  await page.size(390, 844);
  await page.go(HOME);
  for (const [name, part] of Object.entries({ nerves, goingOn, places, inspector, sums, waiting, kerb, reports, arrivals, choices, swipes, cast, powers, cards, dossiers, turns, emblems, tunes, papers, comments, gossip, chat, photo, home, passengers, where, unlocks, sideways })) if (wanted(name)) await part(page);
  await page.before(`let now = 0; window.requestAnimationFrame = (next) => setTimeout(() => next((now += 100)), 4); window.cancelAnimationFrame = clearTimeout;`);
  // Whatever was checked last might have left half a day behind, and not one that anybody could finish.
  if (wanted('play')) await page.ask(`localStorage.clear()`);
  for (const [width, height] of wanted('play') ? THREE : []) {
    await page.size(width, height);
    await page.go(HOME);
    await play(page, DAYS);
  }
} catch (error) {
  // Whatever it had found by then is still worth hearing.
  report(`gave up: ${(error as Error).message}`, 'part of the way through');
} finally {
  await page.close();
  await server.close();
}

for (const [problem, places] of problems) console.log(`${problem}  (${[...places].slice(0, 4).join('; ')}${places.size > 4 ? '…' : ''})`);
console.log(problems.size === 0 ? 'Everything fits.' : `${problems.size} to look at.`);
process.exit(problems.size === 0 ? 0 : 1);
