import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/overpass';
import '@fontsource-variable/shantell-sans';
import './styles/art.css';
import './styles/map.css';
import './styles/app.css';
import { listen } from './sound/desk.ts';
import { App } from './ui/App.tsx';
import { run } from './ui/store.ts';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
listen();
run();
