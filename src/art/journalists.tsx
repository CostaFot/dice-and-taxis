import type { ReactNode } from 'react';
import type { TitleId } from '../game/edition.ts';
import { INK, Ink, Puff } from './kit.tsx';

/**
 * Whoever writes for the two papers. They're printed, so each one is drawn in their own paper's ink
 * on their own paper's stock, plus the one or two colours it can afford. The paints are set on
 * `.rival` in comments.css: `--stock`, `--spot` and `--tint`, with `--outline` for the ink.
 */

const STOCK = 'var(--stock)';
const SPOT = 'var(--spot)';
const TINT = 'var(--tint)';

/** In the middle of a sentence, and it's in capitals. */
const Rex = (
  <Ink>
    <rect x={-4} y={-4} width={128} height={128} fill={SPOT} stroke="none" />
    <path d="M60 64L-10 20v26zM60 64L10-20h26zM60 64L84-20h28zM60 64l70-34v26zM60 64l70 22v24zM60 64L-10 84v24z" fill={TINT} stroke="none" opacity={0.5} />
    <path d="M6 124c2-22 16-30 34-33l20 9 20-9c18 3 32 11 34 33z" fill="#fff" />
    <path d="M27 95l5 29M93 95l-5 29" strokeWidth={6.5} />
    <path d="M42 90l18 14 18-14-4-8H46z" fill="#fff" />
    <path d="M57 101l9 2 1 8 7 13H55l4-13z" fill={SPOT} strokeWidth={3} />
    <path d="M60 22c-22 0-29 13-29 29 0 9-2 13-1 22 2 17 15 24 30 24s28-7 30-24c1-9-1-13-1-22 0-16-7-29-29-29z" fill={STOCK} />
    <path d="M32 56c-9-3-10 14 0 15M88 56c9-3 10 14 0 15" fill={STOCK} />
    <path d="M32 47c0-6 2-10 4-13l48 0c2 3 4 7 4 13-5-3-8-5-9-9-10 3-28 3-38 0-1 4-4 6-9 9z" fill={INK} strokeWidth={2} />
    <path d="M26 36C28 14 42 6 60 6s32 8 34 30c-20 5-48 5-68 0z" fill={SPOT} />
    <path d="M20 38c12-7 68-7 80 0-2 9-14 11-40 11S22 47 20 38z" fill={TINT} />
    <path d="M37 53l16 6M83 53l-16 6" strokeWidth={5.5} />
    <circle cx={47} cy={63} r={4.4} fill="#fff" strokeWidth={2.4} />
    <circle cx={73} cy={63} r={4.4} fill="#fff" strokeWidth={2.4} />
    <circle cx={48} cy={63.6} r={1.7} fill={INK} stroke="none" />
    <circle cx={72} cy={63.6} r={1.7} fill={INK} stroke="none" />
    <path d="M57 66c-4 5 0 8 6 6" strokeWidth={2.8} />
    <path d="M41 78c6-4 32-4 38 0 1 10-7 16-19 16s-20-6-19-16z" fill={SPOT} strokeWidth={3} />
    <path d="M44 78.500c8-2.5 24-2.5 32 0l-1.5 4.500h-29z" fill="#fff" stroke="none" />
    <path d="M51 91c3-6 15-6 18 0-4 2-14 2-18 0z" fill={TINT} stroke="none" />
    <path d="M91 47l15-13 4 5-16 13z" fill="#fff" strokeWidth={2.8} />
    <path d="M106 34l6-2-2 7z" fill={INK} strokeWidth={2} />
  </Ink>
);

/** She's seen you. She's decided not to have. */
const Penelope = (
  <Ink width={2.6}>
    <rect x={-4} y={-4} width={128} height={128} fill={TINT} stroke="none" />
    <ellipse cx={60} cy={60} rx={56} ry={57} fill={STOCK} stroke={SPOT} strokeWidth={3} />
    <ellipse cx={60} cy={60} rx={51} ry={52} stroke={SPOT} strokeWidth={1.2} />
    <path d="M22 110c6-14 20-18 30-20h20c10 2 20 6 26 18-10 7-24 10-38 10s-28-2-38-8z" fill={INK} />
    <path d="M52 68c1 10 0 18-3 25 7 6 17 6 23 0-3-7-4-15-3-25z" fill={STOCK} />
    <g transform="rotate(-9 60 56)">
      <Puff dots={[[52, 17, 11], [68, 15, 11], [60, 9, 9], [45, 29, 9], [76, 27, 9]]} fill={INK} width={2} />
      <path d="M43 44c-1-15 6-22 18-22s18 8 17 22c-1 17-7 31-17 31S44 61 43 44z" fill={STOCK} />
      <path d="M42 46c-2-17 6-26 19-26s20 9 18 26c-4-7-6-11-8-15-8 3-16 3-21 0-3 4-5 9-8 15z" fill={INK} strokeWidth={1.6} />
      <path d="M47 17c6 5 20 5 27-1" stroke={SPOT} strokeWidth={3.4} />
      <path d="M46 47q5 5 11 1M65 48q6 4 11-1" />
      <path d="M46 47l-3 2M49 50l-2 3M73 50l2 3M76 47l3 2" strokeWidth={1.8} />
      <path d="M46 41q5-4 10-1M65 36q6-5 11-1" strokeWidth={2.4} />
      <path d="M61 47c1 5 4 9 3 11-1 1-3 1-4 0" strokeWidth={2} />
      <path d="M56 66c2-3 4-2 5-1 1-1 3-2 5 1-3 3-7 3-10 0z" fill={SPOT} strokeWidth={1.6} />
      <circle cx={72} cy={61} r={1.3} fill={INK} stroke="none" />
      <circle cx={43} cy={57} r={2.8} fill={STOCK} stroke={SPOT} strokeWidth={2} />
      <circle cx={79} cy={56} r={2.8} fill={STOCK} stroke={SPOT} strokeWidth={2} />
    </g>
    {[[47, 84], [52, 88], [58, 90], [64, 90], [70, 88], [75, 84], [44, 93], [51, 98], [59, 100], [67, 99], [74, 95]].map(([x, y]) => (
      <circle key={`${x} ${y}`} cx={x} cy={y} r={3.2} fill="#fff" strokeWidth={1.5} />
    ))}
    <path d="M96 116L91 74" stroke={SPOT} strokeWidth={3.6} />
    <circle cx={84} cy={64} r={7.5} fill="#fff" fillOpacity={0.55} stroke={SPOT} strokeWidth={2.8} />
    <circle cx={100} cy={62} r={7.5} fill="#fff" fillOpacity={0.55} stroke={SPOT} strokeWidth={2.8} />
    <path d="M91 63h2" stroke={SPOT} strokeWidth={2.8} />
  </Ink>
);

/** Everything is going extremely well. */
const Vera = (
  <Ink width={2.8}>
    <rect x={-4} y={-4} width={128} height={128} fill={TINT} stroke="none" />
    <path d="M-4 30h128M-4 60h128M-4 90h128M30-4v128M60-4v128M90-4v128" stroke="#fff" strokeWidth={1.2} opacity={0.7} />
    <circle cx={60} cy={54} r={49} fill={SPOT} stroke="none" />
    <path d="M28 82c-9-52 6-70 32-70s41 18 32 70z" fill={INK} />
    <path d="M6 124l6-24c2-6 8-8 16-9l22-5h20l22 5c8 1 14 3 16 9l6 24z" fill="#fff" />
    <path d="M44 88l16 24 16-24 6 4-14 32H52L38 92z" fill={INK} />
    <path d="M50 78h20v14L60 104 50 92z" fill={STOCK} />
    <path d="M60 26c-17 0-22 12-22 28s8 32 22 32 22-16 22-32-5-28-22-28z" fill={STOCK} />
    <path d="M33 72C28 34 38 18 60 18s32 16 27 54c-6 2-9 0-9-4 2-12 2-20 0-27-12 1-26-2-32-7-4 8-6 20-4 34 0 4-3 6-9 4z" fill={INK} strokeWidth={1.6} />
    <path d="M43 46q6-4 12-1M65 45q6-3 12 1" strokeWidth={2.8} />
    <ellipse cx={50} cy={55} rx={5.6} ry={6} fill="#fff" />
    <ellipse cx={70} cy={55} rx={5.6} ry={6} fill="#fff" />
    <circle cx={50} cy={55} r={3.1} fill={SPOT} strokeWidth={1.6} />
    <circle cx={70} cy={55} r={3.1} fill={SPOT} strokeWidth={1.6} />
    <path d="M60 58v5" strokeWidth={2} />
    <path d="M45 67c9 3 21 3 30 0 1 10-6 15-15 15s-16-5-15-15z" fill="#fff" />
    <path d="M52.5 69v11M60 69.500V82M67.5 69v11" strokeWidth={1.3} opacity={0.5} />
    <path d="M32 54C30 18 90 18 88 54" strokeWidth={3.4} stroke="#fff" />
    <rect x={26} y={50} width={10} height={17} rx={5} fill={SPOT} />
    <rect x={84} y={50} width={10} height={17} rx={5} fill={SPOT} />
    <path d="M31 67c0 12 6 16 13 17" strokeWidth={2.6} />
    <rect x={42} y={81} width={9} height={5.5} rx={2.7} fill={SPOT} strokeWidth={2} />
    <path d="M95 14l2.5 6.500L104 23l-6.5 2.500L95 32l-2.5-6.500L86 23l6.5-2.500z" fill="#fff" stroke="none" />
  </Ink>
);

const Hood = (
  <Ink width={3}>
    <path d="M4 126c0-26 14-36 28-40h56c14 4 28 14 28 40z" fill={TINT} />
    <path d="M60 6C30 6 20 32 22 60c1 14 4 24 12 32h52c8-8 11-18 12-32 2-28-8-54-38-54z" fill={TINT} />
    <path d="M60 24c-20 0-27 16-26 38 1 18 10 32 26 32s25-14 26-32c1-22-6-38-26-38z" fill={INK} />
    <path d="M60 34c-14 0-19 11-18 26s7 26 18 26 17-11 18-26-4-26-18-26z" fill="#c9d6e2" stroke="none" />
    <path d="M42 52c4-16 12-18 18-18s14 2 18 18c-6-6-12-5-16-9-4 4-14 3-20 9z" fill={INK} stroke="none" />
    <path d="M53 78q8-5 14-1" stroke="#0b1020" />
    <path d="M59 66q-2 4 2 4" stroke="#0b1020" strokeWidth={2.2} />
    <path d="M46 80l4 5M70 84l4-5M57 88l1-4" stroke="#0b1020" strokeWidth={1.6} />
    <path d="M44 96l-3 22M76 96l3 22" stroke="#fff" />
    <circle cx={41} cy={119} r={2.6} fill="#fff" stroke="none" />
    <circle cx={79} cy={119} r={2.6} fill="#fff" stroke="none" />
  </Ink>
);

/** Identity protected. His name's just there, but his identity's protected. */
const Patch = (
  <g>
    <rect x={-4} y={-4} width={128} height={128} fill={STOCK} />
    <g opacity={0.85} fill={SPOT}>
      <rect x={-4} y={24} width={40} height={3} />
      <rect x={82} y={40} width={42} height={5} />
      <rect x={-4} y={72} width={22} height={7} />
      <rect x={96} y={86} width={30} height={3} />
    </g>
    {Hood}
    <svg x={0} y={30} width={120} height={9} viewBox="0 30 120 9">
      <g transform="translate(7 0)">{Hood}</g>
    </svg>
    <svg x={0} y={86} width={120} height={7} viewBox="0 86 120 7">
      <g transform="translate(-8 0)">{Hood}</g>
    </svg>
    <rect x={32} y={51} width={57} height={14} fill={SPOT} />
    <g fill="#fff">
      <rect x={38} y={56.5} width={12} height={3} />
      <rect x={53} y={56.5} width={5} height={3} />
      <rect x={61} y={56.5} width={21} height={3} />
    </g>
    <path d="M0 10.500h120M0 30.500h120M0 50.500h120M0 70.500h120M0 90.500h120M0 110.500h120" stroke="#000" strokeWidth={1.4} opacity={0.22} />
  </g>
);

const Hatch = ({ d }: { d: string }) => <path d={d} strokeWidth={1.7} />;

/** Thinking about something. It isn't this. */
const Marnie = (
  <Ink width={3}>
    <rect x={-4} y={-4} width={128} height={128} fill={STOCK} stroke="none" />
    <Hatch d="M2 12h14M2 20h9M104 12h14M109 20h9M2 98h9M2 106h7M110 98h8M112 106h6M2 58h7M112 58h6" />
    <Puff dots={[[60, 14, 12], [50, 18, 9], [71, 19, 9], [60, 24, 10]]} fill={TINT} width={2.6} />
    <path d="M30 88c-8-14-8-36 0-48 7-10 18-15 30-15s24 5 31 15c8 12 7 34-1 48z" fill={TINT} />
    <path d="M10 124c2-22 18-30 34-33h32c16 3 32 11 34 33z" fill={SPOT} />
    <path d="M51 82h18v12l-9 9-9-9z" fill={STOCK} />
    <path d="M60 32c-18 0-24 13-24 28s9 29 24 29 24-14 24-29-6-28-24-28z" fill={STOCK} />
    <path d="M35 58c-1-18 8-29 25-29s26 10 25 29c-4-7-7-13-8-18-6 5-12 6-17 2-6 5-13 5-18 1-2 5-4 10-7 15z" fill={TINT} strokeWidth={2.6} />
    <path d="M40 50q6-6 12-3M67 45q7-3 11 3" strokeWidth={2.4} />
    <circle cx={48} cy={60} r={7} fill="#fff" />
    <circle cx={73} cy={60} r={7} fill="#fff" />
    <circle cx={49.5} cy={57.5} r={2.7} fill={INK} stroke="none" />
    <circle cx={75.5} cy={57.5} r={2.7} fill={INK} stroke="none" />
    <path d="M60 64q-3 5 1 6" strokeWidth={2.2} />
    <ellipse cx={61} cy={78} rx={4} ry={3} fill={INK} strokeWidth={1.6} />
    <g fill={INK} stroke="none">
      {[[42, 70], [46, 72.5], [50, 70.5], [71, 71], [75, 73], [79, 70]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.1} />
      ))}
    </g>
    <path d="M44 92l16 14 16-14 6 4-22 20-22-20z" fill={SPOT} />
    <circle cx={60} cy={110} r={4.5} fill={STOCK} />
    <path d="M70 24c8-6 13-14 19-23 4 0 10 1 13 3-3 10-14 17-30 22z" fill="#fff" />
    <path d="M65 28L98 4M84 9l1 7M91 6l1 6M78 14l1 6" strokeWidth={1.8} />
    <path d="M48 20L31 7" strokeWidth={2.4} />
    <path d="M31 12c-6 1-9-3-8-7 2 1 3 0 3-3 3 1 4 0 6-3 1 4 3 4 6 3-1 3 0 4 2 5-1 4-5 6-9 5z" fill={SPOT} strokeWidth={2} />
  </Ink>
);

/** He has just found a comma. */
const Barnaby = (
  <Ink width={2.8}>
    <rect x={-4} y={-4} width={128} height={128} fill={TINT} stroke="none" />
    <ellipse cx={60} cy={60} rx={56} ry={57} fill={STOCK} stroke={SPOT} strokeWidth={3.4} />
    <path d="M14 116c4-18 18-24 32-26h28c14 2 28 8 32 26-14 6-78 6-92 0z" fill={SPOT} />
    <Puff dots={[[33, 40, 11], [30, 56, 11], [31, 72, 11], [87, 40, 11], [90, 56, 11], [89, 72, 11], [40, 25, 11], [80, 25, 11], [52, 17, 10], [68, 17, 10], [60, 20, 10]]} fill="#fff" width={2.6} />
    <path d="M25 40q6 6 14 2M22 56q7 6 15 1M23 72q7 6 15 0M95 40q-6 6-14 2M98 56q-7 6-15 1M97 72q-7 6-15 0" strokeWidth={1.6} />
    <path d="M60 28c-15 0-20 11-20 26s8 34 20 34 20-19 20-34-5-26-20-26z" fill={STOCK} />
    <path d="M42 41c10-7 26-7 36 0-2-10-8-15-18-15s-16 5-18 15z" fill="#fff" strokeWidth={2.2} />
    <path d="M44 49l13 4M76 48l-12 5" strokeWidth={4.6} />
    <path d="M47 58q4-3 9 0" strokeWidth={2.6} />
    <circle cx={51.5} cy={59.5} r={1.7} fill={INK} stroke="none" />
    <circle cx={71} cy={59} r={7} fill="#fff" fillOpacity={0.7} stroke={SPOT} strokeWidth={2.8} />
    <circle cx={70} cy={60} r={2.1} fill={INK} stroke="none" />
    <path d="M77 63c4 8 3 18 2 27" stroke={SPOT} strokeWidth={1.6} />
    <path d="M60 56c1 7 6 13 3 16-2 2-6 1-7-1" strokeWidth={2.4} />
    <path d="M52 81q8-6 16 0" strokeWidth={2.6} />
    <path d="M56 86h8" strokeWidth={1.6} />
    <path d="M32 96c2-8 8-7 10-3 1-7 9-7 10-2 2-6 14-6 16 0 1-5 9-5 10 2 2-4 8-5 10 3 0 8-7 8-9 4-2 7-9 6-11 2-3 6-14 6-16 0-2 4-9 5-11-2-2 4-9 4-9-4z" fill="#fff" />
    <path d="M47 95l-2 8M56 94v9M65 94v9M74 95l2 8" strokeWidth={1.4} />
  </Ink>
);

/** It’s about to begin, so she’s got the good hat out, and made a cake. There’s nobody there yet. */
const Cordelia = (
  <Ink width={2.8}>
    <rect x={-4} y={-4} width={128} height={128} fill={SPOT} stroke="none" />
    <circle cx={97} cy={39} r={17} fill={STOCK} stroke="none" />
    <path d="M-4 72h128v56H-4z" fill={INK} stroke="none" opacity={0.42} />
    <path d="M86 78h22M91 84h13M3 80h12M8 87h16M99 91h14" stroke={STOCK} strokeWidth={2} />
    <path d="M-4 5Q24 22 60 9t66-3" strokeWidth={1.8} />
    <path d="M3 9l11 3-7 10zM21 13l12-1-5 11zM84 7l12 2-7 9zM104 9l12-1-5 11z" fill={TINT} strokeWidth={2} />
    <path d="M8 126c2-20 15-28 33-31h36c18 3 31 11 33 31z" fill={INK} />
    <path d="M47 80h25v15c-7 6-18 6-25 0z" fill={STOCK} />
    <path d="M27 82c-9-7-5-15-3-21 3-8-2-14 5-23 7-8 18-12 30-12s23 4 30 12c7 9 2 15 5 23 2 6 6 14-3 21-5 4-11 2-14-2H41c-3 4-9 6-14 2z" fill="#fff" />
    <path d="M29 43c6 4 6 9 3 15s-2 12 3 17M90 43c-6 4-6 9-3 15s2 12-3 17" strokeWidth={1.8} />
    <path d="M60 32c-16 0-21 11-21 26s8 29 21 29 21-14 21-29-5-26-21-26z" fill={STOCK} />
    <path d="M38 57c-2-17 6-26 22-26s23 9 21 26c-4-7-9-12-14-14-8 4-17 5-23 2-2 4-4 7-6 12z" fill="#fff" strokeWidth={2.2} />
    <path d="M43 31L62-6l13 35c-9 5-23 6-32 2z" fill={TINT} />
    <path d="M55 8l12 1M49 19l22 1" stroke={SPOT} strokeWidth={4.6} />
    <circle cx={62} cy={-3} r={6} fill={STOCK} strokeWidth={2.2} />
    <path d="M43 32c-4 25 2 47 17 56M75 30c5 25 0 48-15 58" strokeWidth={1.3} />
    <path d="M44 51q6-6 12-2M65 49q7-4 12 2" strokeWidth={2.4} />
    <ellipse cx={51} cy={60} rx={5.4} ry={5.8} fill="#fff" strokeWidth={2.2} />
    <ellipse cx={71} cy={60} rx={5.4} ry={5.8} fill="#fff" strokeWidth={2.2} />
    <circle cx={53} cy={59.500} r={2.7} fill={INK} stroke="none" />
    <circle cx={73} cy={59.500} r={2.7} fill={INK} stroke="none" />
    <path d="M61 62c1 4 4 7 2 9-1 1-3 1-4 0" strokeWidth={2} />
    <path d="M46 71c9 6 21 6 30-1-2 9-8 12-15 12s-13-3-15-11z" fill={SPOT} strokeWidth={2.4} />
    <path d="M50 74.500c7 2.500 15 2.500 22-1l-2 4c-6 2.200-12 2.200-18 .5z" fill="#fff" stroke="none" />
    <path d="M36 93c4-4 9-2 11 1 3-4 8-4 13 1 5-5 10-5 13-1 2-3 7-5 11-1-3 8-12 12-24 12s-21-4-24-12z" fill="#fff" strokeWidth={2.4} />
    <path d="M72 100h40v18H72z" fill={STOCK} />
    <path d="M71 99c0-5 42-5 42 0 0 5-2 9-5 9s-3-3-6-3-3 4-6 4-3-4-6-4-3 5-6 5-3-5-6-5c-4 0-7-1-7-6z" fill={TINT} strokeWidth={2.4} />
    <path d="M92 96V86" stroke={INK} strokeWidth={6.5} />
    <path d="M92 95.500V86.500" stroke="#fff" strokeWidth={3} />
    <path d="M92 83c-5-3-2-8 0-11 2 3 5 8 0 11z" fill="#fff" strokeWidth={2} />
    <ellipse cx={92} cy={120} rx={27} ry={4.500} fill="#fff" />
  </Ink>
);

/** It’s the damp. It’s holding his umbrella for him. */
const Leonard = (
  <Ink width={2.8}>
    <rect x={-4} y={-4} width={128} height={128} fill={TINT} stroke="none" />
    <path d="M4 128C-6 84 4 34 40 22c34-11 66 4 78 36 8 22 8 46 6 70z" fill={INK} stroke="none" opacity={0.2} />
    <path d="M7 50v9M15 88v9M112 46v9M107 74v8M4 74v6" stroke="#fff" strokeWidth={2.4} />
    <path d="M9 128c1-20 12-28 28-32h28c16 4 27 12 28 32z" fill={SPOT} />
    <path d="M39 88h24v11l-12 14-12-14z" fill="#fff" />
    <path d="M48 98h7l-1 6 4 22H44l4-22z" fill={INK} strokeWidth={2} />
    <path d="M37 96l11 32M65 96l-11 32" strokeWidth={2.2} />
    <path d="M27 46h48v32c0 12-9 18-24 18s-24-6-24-18z" fill={STOCK} />
    <path d="M27 58c-8-2-8 13 0 13M75 58c8-2 8 13 0 13" fill={STOCK} />
    <path d="M26 56c-5-18 4-27 25-27s30 9 25 27c-4-4-6-7-6-11-14 3-28 1-36-5-2 6-4 11-8 16z" fill={INK} strokeWidth={1.6} />
    <path d="M36 33c8 6 22 8 34 6M41 30c9 5 20 6 29 5" stroke={STOCK} strokeWidth={1.2} />
    <path d="M31 53h15M56 50q8-5 15 1" strokeWidth={3.6} />
    <rect x={30} y={57} width={17.500} height={14} rx={2.500} fill="#fff" />
    <rect x={54.500} y={57} width={17.500} height={14} rx={2.500} fill="#fff" />
    <path d="M47.500 62.500h7" />
    <path d="M32 63h13.500M56.500 63h13.500" strokeWidth={2.2} />
    <circle cx={39} cy={66} r={2.4} fill={INK} stroke="none" />
    <circle cx={63} cy={66} r={2.4} fill={INK} stroke="none" />
    <path d="M51 66l-3 9h6" strokeWidth={2.2} />
    <path d="M39 78h24l4 7c-11 2-21 2-32 0z" fill={INK} strokeWidth={2} />
    <path d="M46 91h11" strokeWidth={2.4} />
    <g transform="rotate(-9 17 106)">
      <rect x={5} y={92} width={24} height={34} rx={4} fill="#fff" />
      <path d="M9 108a8 8 0 0 1 16 0z" fill={TINT} strokeWidth={2} />
      <path d="M17 107l6-5" strokeWidth={2.4} />
      <path d="M17 112c3 4 3.500 7 0 7s-3-3 0-7z" fill={INK} strokeWidth={1.4} />
    </g>
    <path d="M62 8l27 88" stroke={INK} strokeWidth={5} />
    <path d="M5 40C6 17 27 3 58-1c33-3 57 9 62 31-6-4-12-4-17 1-6-4-13-4-18 1-6-4-13-3-18 2-6-4-13-3-18 2-6-3-12-2-17 3-6-3-16-4-27 1z" fill={SPOT} />
    <path d="M58-1C44 9 34 21 32 39M59-1c-5 11-10 22-10 37M59-1c5 9 9 20 8 35M60-1c13 8 22 18 25 33M60-1c20 6 35 16 43 32" strokeWidth={1.8} />
    <path d="M140.6 117.8C138.8 116.5 134.1 112.7 130 110C126 107.4 120.5 103.8 116.4 101.9C112.3 100.1 108.9 99.8 105.5 98.9C102.1 98 98.5 97.3 95.9 96.7C93.4 96 91.7 96 90.2 95.3C88.7 94.5 87.6 93 86.9 92.3C86.2 91.5 85.7 91.7 85.8 90.8C86 89.9 87 87.8 87.7 87C88.4 86.1 88.9 85.9 89.9 85.7C90.9 85.6 92.9 85.5 93.7 85.9C94.5 86.3 93.9 86.9 94.7 88.3C95.5 89.7 97.4 94.4 98.4 94.4C99.4 94.3 100.8 90.1 100.8 87.8C100.8 85.4 100.1 81.9 98.3 80.1C96.6 78.3 93.2 77.1 90.3 76.9C87.4 76.8 83.6 77.6 81 79.3C78.5 81 75.8 84 74.9 87.2C74 90.3 74.2 94.8 75.4 98C76.5 101.3 79.1 104.5 81.8 106.7C84.5 109 88.7 110.3 91.8 111.7C94.9 113.1 97.7 113.9 100.5 115.1C103.4 116.3 106 116.9 108.9 118.6C111.8 120.3 114.7 122.8 117.8 125.4C120.9 128 125.8 132.7 127.4 134.2z" fill={STOCK} />
  </Ink>
);

const DRAWINGS: Record<TitleId, ReactNode> = {
  redLight: Rex,
  gildedGazette: Penelope,
  optimisedTimes: Vera,
  nullSignal: Patch,
  bentQuill: Marnie,
  royalChronicle: Barnaby,
  drownedHerald: Cordelia,
  rationalObserver: Leonard,
};

export const Journalist = ({ of }: { of: TitleId }) => (
  <svg viewBox="0 0 120 120" aria-hidden="true">
    {DRAWINGS[of]}
  </svg>
);
