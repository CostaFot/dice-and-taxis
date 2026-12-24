import type { ReactNode } from 'react';
import type { TitleId } from '../game/edition.ts';
import { INK, Ink } from './kit.tsx';

/** What each paper puts next to its name. Drawn on a board as tall as the name is, in the paper's own paints. */

const Lights = (
  <svg viewBox="0 0 30 64" aria-hidden="true">
    <rect x={3} y={2} width={24} height={60} rx={7} fill="var(--print)" />
    <circle cx={15} cy={14} r={8} fill="#ff4a3d" />
    <circle cx={15} cy={14} r={8} fill="none" stroke="#fff" strokeWidth={1.6} />
    <path d="M10.5 12a5 5 0 0 1 4-3.5" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    <circle cx={15} cy={32} r={7} fill="#4a4038" />
    <circle cx={15} cy={50} r={7} fill="#4a4038" />
  </svg>
);

const Ring = (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <circle cx={32} cy={32} r={23} fill="none" stroke="#2c3b5c" strokeWidth={9} />
    <path d="M32 9a23 23 0 1 1-20 11.5" fill="none" stroke="var(--spot)" strokeWidth={9} strokeLinecap="round" />
    <path d="M23 33l7 7 12-15" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Bent = (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <Ink width={2.8}>
      <path d="M58 4C42 2 28 10 24 24c-2 7 0 12-4 18 9 1 19-3 25-10 7-8 11-17 13-28z" fill="var(--stock)" />
      <path d="M53 9C40 16 30 26 22 40l-7 6 6 6-8 8" />
      <path d="M34 23l1-8M41 17l2-7M31 31l10 0M38 25l10-2" strokeWidth={1.8} />
    </Ink>
  </svg>
);

const Crest = (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <Ink width={2.8}>
      <path d="M12 24h40v14c0 13-9 20-20 24-11-4-20-11-20-24z" fill="var(--stock)" />
      <path d="M32 24v38M12 39h40" strokeWidth={2.2} />
      <path d="M14 26h16v11H14zM34 41h15c-2 9-8 14-15 18z" fill="var(--spot)" stroke="none" />
      <path d="M13 20L9 6l12 7L32 3l11 10 12-7-4 14z" fill="var(--spot)" />
      <circle cx={32} cy={14} r={2.2} fill={INK} stroke="none" />
    </Ink>
  </svg>
);

const EMBLEMS: Record<TitleId, ReactNode> = {
  redLight: Lights,
  gildedGazette: null,
  optimisedTimes: Ring,
  nullSignal: null,
  bentQuill: Bent,
  royalChronicle: Crest,
};

export const Emblem = ({ of }: { of: TitleId }) => EMBLEMS[of];
