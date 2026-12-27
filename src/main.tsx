import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800-italic.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow-semi-condensed/500.css';
import '@fontsource/barlow-semi-condensed/700.css';
import '@fontsource-variable/shantell-sans';
import './styles/palette.css';
import './styles/cities.css';
import './styles/art.css';
import './styles/map.css';
import './styles/app.css';
import './styles/countdown.css';
import './styles/cutin.css';
import './styles/power.css';
import './styles/inspector.css';
import './styles/you.css';
import './styles/where.css';
import './styles/unlocks.css';
import './styles/emblems.css';
import './styles/fx.css';
import './styles/paper.css';
import './styles/dossier.css';
import './styles/soundtest.css';
import './styles/report.css';
import './styles/companies.css';
import './styles/track.css';
import './styles/perks.css';
import './styles/sideways.css';
import './styles/brief.css';
import './styles/welcome.css';
import './styles/buttons.css';
import { listen } from './sound/desk.ts';
import { App } from './ui/App.tsx';
import { shakeHeads } from './ui/nope.ts';
import { run } from './ui/store.ts';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
listen();
shakeHeads();
run();
