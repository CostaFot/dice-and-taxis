/**
 * The phone's back button, or a swipe from the edge of it. By itself the browser would leave the game, from wherever
 * anybody had got to in it. So each thing there is to get out of puts an entry in the browser's history, and going back
 * gets out of the one on top, the same as its own button would. From the home screen there's none, and back leaves.
 *
 * The entries have nothing in them. Going back can shut a card or go to the home screen, and it can't bring back a day
 * as it was, so nobody gets another go at a bad roll with it.
 */

/** Gets out of one thing. */
export type Out = () => void;

export function trail(history: Pick<History, 'pushState' | 'go'>, inside: () => Out[]) {
  /** How many of our entries are behind wherever the browser is. */
  let at = 0;
  /** It's been asked to move and hasn't got there. */
  let going = false;
  /**
   * Whether there's been a tap since the browser last moved. An entry that's added without one can have Chrome skip
   * all of them, and then back leaves the game. So whatever opens by itself waits for the next tap to get its own.
   */
  let touched = true;

  const go = (by: number) => {
    going = true;
    touched = false;
    history.go(by);
  };

  /** Puts in or takes out entries until there's one for each thing to get out of. */
  const sync = (): void => {
    if (going) return;
    const want = inside().length;
    while (touched && at < want) history.pushState({ back: ++at }, '');
    if (at > want) {
      go(want - at);
      at = want;
    }
  };

  return {
    sync,
    tapped(): void {
      touched = true;
      sync();
    },
    /** The browser's got somewhere, which is `depth` of our entries in. */
    arrived(depth: number): void {
      if (going) {
        going = false;
        at = depth;
        sync();
      } else if (depth > at) {
        // Forwards, or a reload that's left us part of the way along. There's nothing there to go to.
        go(at - depth);
      } else if (depth < at) {
        const out = inside().slice(depth).reverse();
        at = depth;
        touched = false;
        for (const leave of out) leave();
      } else {
        sync();
      }
    },
  };
}

/** The `depth` of a history entry, which is none for one that isn't ours. */
export const depthOf = (state: unknown): number => (state as { back?: number } | null)?.back ?? 0;
