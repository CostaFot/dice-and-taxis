import { Fragment, type ReactNode, type RefObject, useLayoutEffect, useMemo, useRef, useState } from 'react';
import '@fontsource/alice/400.css';
import '@fontsource/almendra/400.css';
import '@fontsource/almendra/700.css';
import '@fontsource/anton/400.css';
import '@fontsource/archivo-narrow/500.css';
import '@fontsource/archivo-narrow/700.css';
import '@fontsource/im-fell-english/400.css';
import '@fontsource/michroma/400.css';
import '@fontsource/newsreader/500.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/800-italic.css';
import '@fontsource/saira-condensed/500.css';
import '@fontsource/saira-condensed/700.css';
import '@fontsource/spirax/400.css';
import '@fontsource/unifrakturcook/700.css';
import '@fontsource/vt323/400.css';
import '@fontsource/zilla-slab/700.css';
import '../styles/edition.css';
import { Journalist } from '../art/journalists.tsx';
import { Emblem } from '../art/mastheads.tsx';
import { edition, type Piece, type Press, type Title, type TitleId } from '../game/edition.ts';
import type { Milestone, Save } from '../game/progress.ts';
import type { CityId, Run } from '../game/types.ts';

/**
 * Both of a city's papers at once, about the same day. There's nothing to press and nowhere to
 * scroll to: a lead each, one more headline between them, and whatever fits.
 *
 * It arrives in a piece of its own, along with its typefaces, because most days don't need it.
 */

/** What each city's papers are set in, so that it can be here before they are. */
const TYPE: Record<CityId, readonly string[]> = {
  normal: ['400 20px Anton', '700 20px "Playfair Display"', 'italic 800 20px "Playfair Display"', '500 20px Newsreader'],
  future: ['400 20px Michroma', '700 20px "Saira Condensed"', '500 20px "Saira Condensed"', '400 20px VT323'],
  fantasy: ['400 20px Almendra', '700 20px Almendra', '700 20px UnifrakturCook', '400 20px "IM Fell English"'],
  eldritch: ['400 20px Spirax', '400 20px Alice', '700 20px "Zilla Slab"', '500 20px "Archivo Narrow"', '700 20px "Archivo Narrow"'],
};

export const typeFor = (city: CityId): Promise<unknown> => Promise.all(TYPE[city].map((font) => document.fonts.load(font)));

const MARKERS: Record<Milestone, string> = {
  perfect: 'Five out of five',
  first: 'First edition',
  best: 'Best day yet',
  none: 'None out of five',
};

/** How each name's broken up at the top of the page. */
const NAMES: Record<TitleId, readonly [small: string, big: string]> = {
  redLight: ['The', 'Red Light'],
  gildedGazette: ['The Gilded', 'Gazette'],
  optimisedTimes: ['The Optimised', 'Times'],
  nullSignal: ['', 'Null Signal'],
  bentQuill: ['The Bent', 'Quill'],
  royalChronicle: ['The Royal', 'Chronicle'],
  drownedHerald: ['The Drowned', 'Herald'],
  rationalObserver: ['The Rational', 'Observer'],
};

/** Words that stay small in a headline. */
const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'into', 'of', 'on', 'or', 'the', 'to', 'upon', 'with']);

/** The way respectable papers still do it. */
const inCapitals = (headline: string): string =>
  headline
    .split(' ')
    .map((word, i, { length }) => (i > 0 && i < length - 1 && SMALL.has(word.replace(/[^\p{L}]/gu, '')) ? word : word.replace(/^[^\p{L}]*\p{L}|-\p{L}/gu, (start) => start.toUpperCase())))
    .join(' ');

const CAPITALS: ReadonlySet<TitleId> = new Set(['gildedGazette', 'royalChronicle']);

/** Turns `*what happened*` into the start of a story, and `[whatever]` into a black bar if somebody’s been at it. */
function told(story: string, cut = false): ReactNode {
  return story.split(/(\*[^*]+\*|\[[^\]]+\])/).map((part, i) => {
    if (part.startsWith('*')) return <b key={i}>{part.slice(1, -1)}</b>;
    if (part.startsWith('[')) {
      const word = part.slice(1, -1);
      return cut ? (
        <span key={i} className="rival-cut">
          <span aria-hidden="true">{word}</span>
          <span className="unseen">(removed)</span>
        </span>
      ) : (
        <Fragment key={i}>{word}</Fragment>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

const headlineFor = (paper: TitleId, headline: string): string => (CAPITALS.has(paper) ? inCapitals(headline) : headline);

function Masthead({ id }: Pick<Title, 'id'>) {
  const [small, big] = NAMES[id];
  return (
    <header className="rival-name" aria-hidden="true">
      <Emblem of={id} />
      <span data-name={big}>
        {small && <small>{small}</small>}
        {big}
      </span>
    </header>
  );
}

function Rival({ title: { id, name, by, stamp }, piece: { headline, story, mark, cut } }: { title: Title; piece: Piece }) {
  return (
    <article className={`rival rival-${id}`} aria-label={name}>
      <Masthead id={id} />
      <h2>{headlineFor(id, headline)}</h2>
      <div className="rival-by">
        <div className="rival-face">
          <Journalist of={id} />
          {mark && mark === stamp && <em className="rival-stamp">{mark}</em>}
        </div>
        <p>
          <strong>{by.name}</strong> {by.role}
        </p>
      </div>
      <p className="rival-story">{told(story, cut)}</p>
      {mark && mark !== stamp && <p className="rival-mark">{mark}</p>}
    </article>
  );
}

/** Headlines are somewhere between these, in pixels. */
const HEADLINE = { least: 17, most: 54 };

/** How many things can go when there isn't room: what they've scribbled on it, then some of the picture, then a size of type. */
const SQUEEZES = 3;

/** And how many sizes the reading can go up when there's too much. */
const SPARES = [2, 1, 0];

/** Sets a paper with the biggest headline that leaves room for everything else. False if there wasn't any. */
function setPaper(paper: HTMLElement): boolean {
  const headline = paper.querySelector('h2');
  if (!headline) return true;
  const fits = (size: number): boolean => {
    headline.style.fontSize = `${size}px`;
    return paper.scrollHeight <= paper.clientHeight && headline.scrollWidth <= headline.clientWidth;
  };
  paper.dataset.spare = '0';
  for (let squeeze = 0; squeeze <= SQUEEZES; squeeze++) {
    paper.dataset.squeeze = String(squeeze);
    if (!fits(HEADLINE.least)) continue;
    let [low, high] = [HEADLINE.least, HEADLINE.most];
    while (high - low > 0.5) {
      const size = (low + high) / 2;
      if (fits(size)) low = size;
      else high = size;
    }
    const size = Math.floor(low * 2) / 2;
    for (const spare of SPARES) {
      paper.dataset.spare = String(spare);
      if (fits(size)) break;
    }
    return true;
  }
  return false;
}

/** Keeps both papers set, whatever the phone does. True once they've been done in the right type. */
function useSetting(ref: RefObject<HTMLElement | null>, city: CityId): boolean {
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    const page = ref.current;
    if (!page) return;
    const papers = [...page.querySelectorAll<HTMLElement>('.edition-pair > .rival')];
    const setAll = () => {
      delete page.dataset.tight;
      if (!papers.map(setPaper).includes(false)) return;
      // A tall story under two long ones, on a short phone. The slogans make room.
      page.dataset.tight = '';
      papers.forEach(setPaper);
    };
    const done = () => {
      setAll();
      setReady(true);
    };
    // It'd sooner come out in the wrong type than not come out.
    const late = setTimeout(done, 1500);
    typeFor(city)
      .catch(() => {})
      .finally(() => {
        clearTimeout(late);
        done();
      });
    const watch = new ResizeObserver(setAll);
    watch.observe(page);
    return () => {
      clearTimeout(late);
      watch.disconnect();
    };
  }, [ref, city]);
  return ready;
}

interface EditionProps {
  run: Run;
  /** The save as it was that morning. */
  before: Save;
  city: CityId;
  press: Press;
  /** How many days there have been. */
  number: number;
  children?: ReactNode;
}

export function Edition({ run, before, city, press, number, children }: EditionProps) {
  const { milestone, leads, extra } = useMemo(() => edition(run, before, press), [run, before, press]);
  const ref = useRef<HTMLElement>(null);
  const ready = useSetting(ref, city);
  const { titles } = press;
  const third = titles[extra.by];
  return (
    <section ref={ref} className={ready ? 'edition edition-lands' : 'edition'}>
      <header className="edition-top">
        <h1>{press.city}</h1>
        <p>{MARKERS[milestone]}</p>
        <p>Day {number}</p>
      </header>
      <div className="edition-pair">
        <Rival title={titles[0]} piece={leads[0]} />
        <Rival title={titles[1]} piece={leads[1]} />
      </div>
      <aside className={`rival edition-extra rival-${third.id}`}>
        <h3>{headlineFor(third.id, extra.headline)}</h3>
        <p>Also in {third.name}</p>
      </aside>
      <footer className="edition-foot">
        {titles.map(({ id, slogan }) => (
          <p key={id} className={`slogan-${id}`}>
            {slogan}
          </p>
        ))}
      </footer>
      {children}
    </section>
  );
}
