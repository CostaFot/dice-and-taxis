import { useEffect, useRef, useState } from 'react';
import { agree, consent, firstTime, tester } from './analytics.ts';

const ID = 'about-testing';

/**
 * For testers only: a line on the home screen that says it's a test build and whether anything's being recorded, and
 * the card that asks. The card opens by itself once, and after that only from the line.
 */
export function Tester() {
  const ref = useRef<HTMLDivElement>(null);
  const [agreed, setAgreed] = useState(consent);
  useEffect(() => {
    if (firstTime()) ref.current?.showPopover();
  }, []);
  if (!tester) return null;
  const answer = (yes: boolean) => () => {
    agree(yes);
    setAgreed(yes);
    ref.current?.hidePopover();
  };
  return (
    <>
      <p className="testing">
        Test build. {agreed ? 'Your choices are being recorded.' : 'Nothing is being recorded.'}{' '}
        <button type="button" className="link" popoverTarget={ID}>
          Change
        </button>
      </p>
      <div ref={ref} id={ID} className="about" popover="auto" role="dialog" aria-label="This is a test build">
        <article className="rules-card">
          <h3>This is a test build</h3>
          <p>
            Can we record what you pick? That’s your drivers, answers and perks, how long you take, how your journeys go and your level. It’s saved under
            the name “{tester}”.
          </p>
          <p>We use Google Analytics, which stores cookies on this phone.</p>
          <p>
            {agreed
              ? 'You can stop at any time. That removes the cookies, but not what’s already been sent.'
              : 'You can play either way, and change your mind here at any time.'}
          </p>
          <footer>
            <button type="button" className="button button-quiet" onClick={answer(false)}>
              {agreed ? 'Stop recording' : 'No thanks'}
            </button>
            <button type="button" className="button" onClick={answer(true)}>
              {agreed ? 'Keep recording' : 'Yes, record it'}
            </button>
          </footer>
        </article>
      </div>
    </>
  );
}
