/** The paints things are thrown in. The colours themselves are the ones in `src/styles`. */
export type Paint =
  | 'cab'
  | 'pink'
  | 'flame'
  | 'orange'
  | 'sky'
  | 'blue'
  | 'teal'
  | 'go'
  | 'lime'
  | 'violet'
  | 'cream'
  | 'steel'
  | 'tarmac'
  | 'leather'
  | 'star'
  | 'secret'
  | 'good'
  | 'bad'
  | 'outline'
  // Only on the map.
  | 'water'
  | 'wet'
  | 'rain'
  | 'puddle'
  | 'fog'
  | 'fog-shade'
  | 'undead'
  | 'eerie'
  | 'beam'
  | 'foam'
  | 'sucker'
  | 'golden'
  | 'frost'
  | 'snow'
  | 'acid'
  | 'acid-wet'
  | 'acid-puddle'
  | 'sand'
  | 'dust';

/** What a paint looks like at this spot. It depends on the time of day. */
export function paints(element: Element): (name: Paint) => string {
  const styles = getComputedStyle(element);
  const found = new Map<Paint, string>();
  return (name) => {
    let color = found.get(name);
    if (color === undefined) {
      color = styles.getPropertyValue(`--${name}`).trim();
      found.set(name, color);
    }
    return color;
  };
}
