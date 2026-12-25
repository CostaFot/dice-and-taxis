import '@fontsource/almendra/700.css';
import '@fontsource/anton/400.css';
import '@fontsource/michroma/400.css';
import '@fontsource/playfair-display/800-italic.css';
import '@fontsource/spirax/400.css';
import '@fontsource/unifrakturcook/700.css';
import '@fontsource/vt323/400.css';
import '@fontsource/zilla-slab/700.css';
import '../styles/comments.css';
import { Journalist } from '../art/journalists.tsx';
import { Emblem } from '../art/mastheads.tsx';
import type { Press } from '../game/edition.ts';
import type { CityId } from '../game/types.ts';

/**
 * What the city's two papers make of the Detour's story: a face, a name the way the paper prints it, and
 * a sentence or two. It arrives in a piece of its own, along with the typefaces, because most days don't need it.
 */

/** What each city's papers have their names in, so that it can be here before they are. */
const TYPE: Record<CityId, readonly string[]> = {
  normal: ['400 20px Anton', 'italic 800 20px "Playfair Display"'],
  future: ['400 20px Michroma', '400 20px VT323'],
  fantasy: ['700 20px Almendra', '700 20px UnifrakturCook'],
  eldritch: ['400 20px Spirax', '700 20px "Zilla Slab"'],
};

export const typeFor = (city: CityId): Promise<unknown> => Promise.all(TYPE[city].map((font) => document.fonts.load(font)));

export function Comments({ titles, says }: { titles: Press['titles']; says: readonly [string, string] }) {
  return (
    <div className="comments">
      {titles.map(({ id, name, by }, i) => (
        <figure key={id} className={`rival rival-${id}`}>
          <Journalist of={id} />
          <figcaption>
            <span className="rival-name">
              <Emblem of={id} />
              {name}
            </span>
            <span className="rival-by">{by}</span>
          </figcaption>
          <blockquote>“{says[i]}”</blockquote>
        </figure>
      ))}
    </div>
  );
}
