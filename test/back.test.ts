import { describe, expect, it } from 'vitest';
import { type Out, trail } from '../src/ui/back.ts';

/** A browser's history, which gets where it's sent only when it's let. */
function browser() {
  const entries = [0];
  let at = 0;
  let sent = 0;
  return {
    history: {
      pushState: ({ back }: { back: number }) => {
        entries.splice(++at, Infinity, back);
      },
      go: (by = 0) => {
        sent += by;
      },
    },
    /** Arrives, and says how far in that is. */
    move(by = sent) {
      sent = 0;
      at = Math.max(0, Math.min(entries.length - 1, at + by));
      return entries[at] as number;
    },
    get behind() {
      return at;
    },
    get sent() {
      return sent;
    },
  };
}

/** A game with things open on top of each other, and what going back shuts. */
function game() {
  const phone = browser();
  const open: string[] = [];
  const shut: string[] = [];
  const inside = (): Out[] =>
    open.map((name) => () => {
      shut.push(name);
      open.splice(open.indexOf(name), 1);
    });
  const back = trail(phone.history, inside);
  return {
    phone,
    open,
    shut,
    back,
    into(...names: string[]) {
      open.push(...names);
      back.sync();
    },
    /** Somebody taps, and something opens. */
    tap(...names: string[]) {
      open.push(...names);
      back.tapped();
    },
    /** Somebody swipes. */
    swipe(by = 1) {
      back.arrived(phone.move(-by));
    },
    /** Shut with its own button. */
    close(name: string) {
      open.splice(open.indexOf(name), 1);
      back.sync();
    },
  };
}

describe('going back', () => {
  it('leaves the game from the home screen, where there’s nothing to get out of', () => {
    const { phone, back } = game();
    back.sync();
    expect(phone.behind).toBe(0);
  });

  it('gets out of nothing if the browser hasn’t gone anywhere', () => {
    const g = game();
    g.open.push('day');
    g.back.arrived(0);
    expect(g.shut).toEqual([]);
    expect(g.phone.behind).toBe(1);
  });

  it('gets out of one thing at a time, the top one first', () => {
    const g = game();
    g.into('day');
    g.into('dossier');
    g.into('card');
    expect(g.phone.behind).toBe(3);
    g.swipe();
    expect(g.shut).toEqual(['card']);
    g.swipe();
    g.swipe();
    expect(g.shut).toEqual(['card', 'dossier', 'day']);
    expect(g.phone.behind).toBe(0);
  });

  it('gets out of the lot, if it goes that far in one', () => {
    const g = game();
    g.into('day', 'card');
    g.swipe(2);
    expect(g.shut).toEqual(['card', 'day']);
  });

  it('has nothing left over once something’s shut with its own button', () => {
    const g = game();
    g.into('day');
    g.close('day');
    g.back.arrived(g.phone.move());
    expect(g.phone.behind).toBe(0);
    expect(g.shut).toEqual([]);
  });

  it('waits to get where it’s going before it adds anything', () => {
    const g = game();
    g.into('day');
    g.close('day');
    g.tap('where');
    g.back.arrived(g.phone.move());
    expect(g.phone.behind).toBe(1);
    g.swipe();
    expect(g.shut).toEqual(['where']);
  });

  it('adds nothing when one screen takes over from another', () => {
    const g = game();
    g.into('where');
    g.open.splice(0, 1, 'day');
    g.back.sync();
    expect(g.phone.behind).toBe(1);
    expect(g.phone.sent).toBe(0);
  });

  it('waits for a tap before it adds one for whatever’s opened by itself since it last moved', () => {
    const g = game();
    g.into('day', 'dossier');
    g.swipe();
    g.into('card');
    expect(g.phone.behind).toBe(1);
    g.back.tapped();
    expect(g.phone.behind).toBe(2);
  });

  it('won’t go forwards to what’s been shut', () => {
    const g = game();
    g.into('day');
    g.swipe();
    g.swipe(-1);
    expect(g.phone.sent).toBe(-1);
    g.back.arrived(g.phone.move());
    expect(g.phone.behind).toBe(0);
    expect(g.shut).toEqual(['day']);
  });
});
