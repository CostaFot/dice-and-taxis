import { useEffect } from 'react';
import { Booking } from './Booking.tsx';
import { Brief } from './Brief.tsx';
import { Boundary, Broken } from './Broken.tsx';
import { DayOver } from './DayOver.tsx';
import { Encounter } from './Encounter.tsx';
import { lightFor } from './format.ts';
import { Home } from './Home.tsx';
import { Results } from './Results.tsx';
import { Cancelled, Ride } from './Ride.tsx';
import { type State, useStore } from './store.ts';

function Screen({ save, run, screen, finished }: State) {
  if (screen === 'over' && finished) return <DayOver run={finished.run} before={finished.before} save={save} />;
  if (screen === 'broken') return <Broken />;
  if (screen !== 'day' || !run) return <Home save={save} run={run} />;
  const { ride, encounter } = run;
  const first = save.days === 0 && run.index === 0;
  switch (run.phase) {
    case 'booking':
      return <Booking run={run} first={first} />;
    case 'pickup':
    case 'ride':
      return ride && <Ride run={run} ride={ride} />;
    case 'encounter':
      return ride && encounter && <Encounter run={run} ride={ride} active={encounter} first={first && run.seen.length === 1} />;
    case 'cancelled':
      return ride && <Cancelled run={run} ride={ride} />;
    case 'results':
      return <Results run={run} />;
    default:
      return <Brief run={run} first={first} />;
  }
}

const TOP = { day: '#eef2e8', dusk: '#f3d9c9', night: '#262b47' };

export function App() {
  const state = useStore();
  const { run, screen } = state;
  const light = screen === 'day' && run ? lightFor(run) : 'day';
  const { phase } = run ?? {};
  // The phone's own status bar takes the colour of whatever is at the top of the screen.
  let top = TOP[light];
  if (screen === 'over' || screen === 'broken' || (screen === 'day' && phase === 'results')) top = light === 'night' ? '#16231f' : '#ffffff';
  else if (screen === 'day' && phase === 'encounter') top = '#2a2740';
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', top);
  }, [top]);
  return (
    <div className={`app app-${light === 'night' ? 'dark' : 'light'}`}>
      <main className="phone">
        <Boundary key={screen}>
          <Screen {...state} />
        </Boundary>
      </main>
    </div>
  );
}
