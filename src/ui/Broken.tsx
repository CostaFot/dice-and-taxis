import { Component, type ReactNode } from 'react';
import { Picture } from '../art/icons.tsx';
import { Sheet, SoundButton } from './parts.tsx';
import { game } from './store.ts';

/** Swaps a crash for a way out. Without it a broken day is a blank page, every time it's opened. */
export class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError = () => ({ failed: true });

  override componentDidCatch(): void {
    game.breakDown();
  }

  override render(): ReactNode {
    return this.state.failed ? null : this.props.children;
  }
}

export const Broken = () => (
  <Sheet name="broken" className="sheet-page">
    <SoundButton className="mute-float" />
    <div className="scroll">
      <Picture name="insurance" size={72} />
      <h1>The game’s broken down</h1>
      <p className="lead">That wasn’t you. Today’s lost, but you’ve still got your level, your perks and everyone you’ve met.</p>
    </div>
    <footer className="actions">
      <button type="button" className="button" onClick={game.home}>
        Home screen
      </button>
    </footer>
  </Sheet>
);
