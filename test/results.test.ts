import { describe, expect, it } from 'vitest';
import { madeOn } from '../src/game/money.ts';
import { newSave } from '../src/game/progress.ts';
import type { DriverId, JourneyResult, Ride, Run } from '../src/game/types.ts';
import { type Cue, cuesFor, RATES, SHOWS } from '../src/sound/cues.ts';
import type { State } from '../src/ui/store.ts';
import { riding, until } from './helpers.ts';

const state = (run: Run): State => ({ who: 0, save: newSave(), run, screen: 'day', finished: null, dossier: null, sound: { on: true, music: true }, feel: { finish: true }, next: null });

/** Everything that's heard on getting there, with this done to how it went first. */
function arriving(id: DriverId, change: (result: JourneyResult) => void, spare = 9): Cue[] {
  const was = riding(id);
  (was.ride as Ride).stops = [];
  was.clock = was.journey.deadline - (was.ride as Ride).left - spare;
  const run = structuredClone(was);
  until(run, () => run.phase === 'results');
  change(run.results[0] as JourneyResult);
  return cuesFor(state(was), state(run));
}

const played = (cues: Cue[], id: string) => cues.filter((cue) => 'play' in cue && cue.play === id);
const cameTo = (amount: number) => (result: JourneyResult) => Object.assign(result, { ledger: [{ kind: 'pay', label: 'It', amount }] });

describe('the results', () => {
  it('add up what an appointment came to', () => {
    expect(madeOn({ ledger: [{ kind: 'fare', label: 'Fare', amount: -40 }, { kind: 'pay', label: 'Pay', amount: 65 }] })).toBe(25);
    expect(madeOn({ ledger: [] })).toBe(0);
  });

  it('ring the till when the money gets to the purse, and drop a coin when it leaves', () => {
    const up = arriving('priya', cameTo(25));
    expect(played(up, 'kaching')).toEqual([{ at: SHOWS.lands, play: 'kaching', n: 25 }]);
    expect(played(up, 'coin')).toEqual([]);
    const down = arriving('priya', cameTo(-25));
    expect(played(down, 'coin')).toEqual([{ at: SHOWS.made, play: 'coin' }]);
    expect(played(down, 'kaching')).toEqual([]);
  });

  it('wait for the last star before anybody says or sings anything', () => {
    for (const [id, spare] of [['priya', 9], ['priya', -6], ['lyra', 9], ['viola', 9], ['lyra', -6]] as [DriverId, number][]) {
      for (let stars = 1; stars <= 5; stars++) {
        const cues = arriving(id, ({ review }) => Object.assign(review ?? {}, { stars }), spare);
        const [first] = cues.filter((cue) => 'says' in cue || 'sings' in cue);
        const last = SHOWS.report + RATES.first + RATES.gap * (stars - 1);
        // Something that comes out about them goes before what they say, and has already waited.
        const news = cues.find((cue) => 'play' in cue && ['rip', 'heavens', 'drama'].includes(cue.play));
        expect((news ?? first)?.at, `${id}, ${stars}`).toBeGreaterThan(last);
      }
    }
  });

  it('leave the driver’s stars to the screen, which knows when somebody’s looking', () => {
    expect(played(arriving('priya', () => {}), 'tink')).toEqual([]);
  });
});
