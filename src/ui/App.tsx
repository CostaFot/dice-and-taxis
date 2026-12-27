import { Air } from '../fx/Burst.tsx';
import { Booking } from './Booking.tsx';
import { Brief } from './Brief.tsx';
import { Boundary, Broken } from './Broken.tsx';
import { CutInCard } from './CutIn.tsx';
import { DayOver } from './DayOver.tsx';
import { Dossier } from './Dossier.tsx';
import { Encore } from './Encore.tsx';
import { Encounter } from './Encounter.tsx';
import { FeelCard } from './Feel.tsx';
import { lightFor } from './format.ts';
import { Home } from './Home.tsx';
import { FIELD, STRIP, useSideways, useStatusBar } from './hooks.ts';
import { Results } from './Results.tsx';
import { Road } from './Ride.tsx';
import { Sideways } from './Sideways.tsx';
import { type State, useStore } from './store.ts';
import { Where } from './Where.tsx';

function Screen({ who, save, run, screen, finished }: State) {
  if (screen === 'over' && finished) return <DayOver run={finished.run} before={finished.before} save={save} />;
  if (screen === 'broken') return <Broken />;
  if (screen === 'where') return <Where />;
  if (screen !== 'day' || !run) return <Home key={who} save={save} run={run} />;
  const { ride, encounter } = run;
  const first = save.days === 0 && run.index === 0;
  switch (run.phase) {
    case 'booking':
      return <Booking run={run} first={first} />;
    case 'pickup':
    case 'ride':
    case 'cancelled':
      return ride && <Road run={run} ride={ride} />;
    case 'encounter':
      return ride && encounter && <Encounter run={run} ride={ride} active={encounter} first={first && run.seen.length === 1} />;
    case 'results':
      return <Results run={run} />;
    default:
      return <Brief run={run} first={first} />;
  }
}

export function App() {
  const state = useStore();
  const turned = useSideways();
  const { run, screen, dossier } = state;
  const today = screen === 'over' ? state.finished?.run : screen === 'day' ? run : null;
  const light = today ? lightFor(today) : 'day';
  useStatusBar(screen === 'day' || screen === 'over' ? STRIP : FIELD[light]);
  return (
    <div className={`app app-${light} ${turned ? 'app-sideways' : ''}`}>
      <main className="phone">
        <Boundary key={screen}>
          <Screen {...state} />
          {screen === 'day' && run && <CutInCard resolving={run.phase === 'encounter'} />}
          {dossier && <Dossier {...dossier} />}
        </Boundary>
        <Air />
        <Encore />
        <FeelCard />
      </main>
      {turned && <Sideways />}
    </div>
  );
}
