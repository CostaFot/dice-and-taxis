import { RELEASES } from '../content/changes.ts';
import { levelFor, perkChoices, type Save } from '../game/progress.ts';
import type { Action, PerkId, Run } from '../game/types.ts';
import { eventsBetween, started, type Tracked } from './events.ts';
import * as slots from './slots.ts';

/**
 * Analytics for testers, and nobody else. It's only there while the address has `?tester=name` on it: without that
 * nothing's shown, recorded or fetched, so the bots and everybody else never come near it. Even with it, nothing's sent
 * until they've said yes on the card (`Tester.tsx`), which is also where they can stop. The phone only remembers what
 * they said.
 */

/** A web app's config is made to be public. It says where to send things, and doesn't let anybody read them. */
const CONFIG = {
  apiKey: 'AIzaSyDl75jktM4UlMZQfRDY7oi8TAvWVA2Mxjo',
  authDomain: 'dice-and-taxis.firebaseapp.com',
  projectId: 'dice-and-taxis',
  storageBucket: 'dice-and-taxis.firebasestorage.app',
  messagingSenderId: '1092742094876',
  appId: '1:1092742094876:web:ecdd8d0e0230e99ec3ffd9',
  measurementId: 'G-YCQKK6H7DS',
};

const TESTER_KEY = 'dice-and-taxis:tester';
/** A day started with any of these isn't a day anybody played. */
const RIGGED = ['seed', 'city', 'stage', 'chase', 'unusual', 'open', 'comeback'];

interface Tester {
  name: string;
  /** What they said to the card. Missing until they've said. */
  agreed?: boolean;
  /** The card has opened by itself, which it only does once. */
  shown?: true;
}

const kept = (): Tester | null => slots.read<Tester>(TESTER_KEY, (value) => typeof value.name === 'string');

/** Google Analytics won't send anything while this is set. */
function gag(on: boolean): void {
  (window as unknown as Record<string, boolean>)[`ga-disable-${CONFIG.measurementId}`] = on;
}

/** Takes its cookies off the phone, wherever on the address it put them. */
function forget(): void {
  gag(true);
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim();
    if (!name?.startsWith('_ga')) continue;
    const parts = location.hostname.split('.');
    for (const domain of ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

type Send = (event: Tracked) => void;

async function connect(name: string): Promise<Send | null> {
  const [{ initializeApp }, { getAnalytics, isSupported, logEvent, setUserId, setUserProperties }] = await Promise.all([import('firebase/app'), import('firebase/analytics')]);
  if (!(await isSupported())) return null;
  const analytics = getAnalytics(initializeApp(CONFIG));
  setUserId(analytics, name);
  setUserProperties(analytics, { app_version: RELEASES[0].version });
  return (event) => logEvent(analytics, event.name, event.values);
}

/** Who's testing, going by the address. */
function whoIsIt(): string | null {
  // The tests load the store without a browser round it.
  if (typeof location === 'undefined') return null;
  const name = new URLSearchParams(location.search).get('tester');
  if (!name || name === 'off' || !/^[\w-]{1,24}$/.test(name)) return null;
  const had = kept();
  if (had?.name !== name) {
    // Somebody else's yes doesn't count.
    if (had?.agreed) forget();
    slots.write(TESTER_KEY, { name } satisfies Tester);
  }
  return name;
}

export const tester = whoIsIt();

/** What they've said, if they have. */
export const consent = (): boolean | undefined => (tester ? kept()?.agreed : undefined);

/** Whether the card should open by itself: the first time on this phone, and never again. */
export function firstTime(): boolean {
  const had = tester ? kept() : null;
  if (!had || had.shown || had.agreed !== undefined) return false;
  slots.write(TESTER_KEY, { ...had, shown: true } satisfies Tester);
  return true;
}

let sending: Promise<Send | null> | null = null;

/** Nothing's sent while somebody's developing. A blocker can stop Firebase arriving, and then it's just not sent. */
function start(): void {
  if (!tester || import.meta.env.DEV) return;
  gag(false);
  sending ??= connect(tester).catch(() => null);
}

if (consent()) start();

/** Yes or no to the card. They can change their mind as often as they like. */
export function agree(agreed: boolean): void {
  if (!tester) return;
  slots.write(TESTER_KEY, { name: tester, agreed, shown: true } satisfies Tester);
  if (agreed) start();
  else forget();
}

const rigged = (): boolean => RIGGED.some((key) => new URLSearchParams(location.search).has(key));

/** Nothing that goes wrong in here is worth stopping the game for. */
function track(events: () => Tracked[], save: Save): void {
  if (!sending || !consent() || rigged()) return;
  try {
    const level = levelFor(save.points).number;
    const found = events().map(({ name, values }) => ({ name, values: { ...values, level } }));
    if (found.length === 0) return;
    void sending.then((send) => send && consent() && found.forEach(send)).catch(() => {});
  } catch (error) {
    console.warn(error);
  }
}

/** When the screen they're looking at turned up. */
let since = 0;
const screenOf = ({ phase, encounter }: Run): string => `${phase} ${encounter?.stage ?? ''}`;

export function trackDay(run: Run, save: Save): void {
  since = performance.now();
  track(() => [started(run)], save);
}

export function trackChange(before: Run, after: Run, action: Action | undefined, save: Save): void {
  const seconds = (performance.now() - since) / 1000;
  if (screenOf(before) !== screenOf(after)) since = performance.now();
  track(() => eventsBetween(before, after, action, seconds), save);
}

export function trackPerk(id: PerkId, before: Save): void {
  track(() => {
    const held = Object.entries(before.perks).map(([perk, rank]) => `${perk}:${rank}`);
    const offered = perkChoices(before).map((perk) => perk.id);
    return [{ name: 'perk_taken', values: { perk: id, offered: offered.join(',').slice(0, 100), held: held.join(',').slice(0, 100) } }];
  }, before);
}
