import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, INK, Ink, Mouth } from '../kit.tsx';

/** Four from science fiction, or thereabouts. How a portrait works is in `../portraits.tsx`. */

const OLIVE = '#4C6350';
const SAGE = '#78836A';
const BRASS = '#B18A50';
const GUN = '#383B40';
const PARCHMENT = '#D0C6A9';

/** Half of him's shoulder. The other half's the other shoulder. */
const Mariner: Drawing = ({ mood }) => (
  <Ink>
    <path d="M30 124V92h60v32z" fill={OLIVE} />
    <g>
      <path d="M-2 126c-3-34 6-56 26-58 16 0 22 14 20 58zM122 126c3-34-6-56-26-58-16 0-22 14-20 58z" fill={BRASS} />
      <path d="M3 126c-2-30 6-49 21-50 12 0 17 13 15 50zM117 126c2-30-6-49-21-50-12 0-17 13-15 50z" fill={OLIVE} strokeWidth={2.6} />
      <path d="M13 122v-20q6-13 12 0v20M107 122v-20q-6-13-12 0v20" fill={GUN} strokeWidth={2.6} />
    </g>
    {/* A practical collar. It's been in the wars, and it's got the paperwork. */}
    <path d="M36 92q24 12 48 0l4 16q-28 13-56 0z" fill={GUN} />
    <path d="M52 108h26l-2 16H54z" fill={PARCHMENT} strokeWidth={2.6} />
    <path d="M57 114h16M58 119h11" stroke={INK} strokeWidth={2} />
    <circle cx={65} cy={108} r={2.6} fill={BRASS} strokeWidth={1.8} />
    <path d="M37 50h46v26c0 14-9 23-23 23s-23-9-23-23z" fill="#D7A27E" />
    <Cheeks y={74} gap={15} color="#C9614A" />
    {/* His chin got its own medal. */}
    <path d="M57 93q3-3 6 0" strokeWidth={2.6} />
    <path d="M42 87l4 3M78 87l-4 3" stroke="#9A6A4E" strokeWidth={2.4} />
    {mood === 'good' ? (
      <path d="M45 65q5-6 10 0M65 65q5-6 10 0" strokeWidth={3.6} />
    ) : (
      <g className="blink" fill={INK} stroke="none">
        <circle cx={50} cy={64} r={3.2} />
        <circle cx={70} cy={64} r={3.2} />
      </g>
    )}
    <path d={mood === 'bad' ? 'M43 55l13 5M77 55l-13 5' : 'M43 58l13 1M77 58l-13 1'} strokeWidth={4.4} />
    <path d="M60 64l-3 9h6" strokeWidth={2.8} />
    {/* He isn't shouting. That's how far his mouth opens. */}
    {mood === 'bad' ? (
      <Mouth mood="bad" y={82} w={17} />
    ) : (
      <>
        <path d={mood === 'good' ? 'M47 78h26q0 13-13 13T47 78z' : 'M49 79h22v8q-11 4-22 0z'} fill="var(--maroon)" strokeWidth={3} />
        <path d="M51 79h18v3H51z" fill="#FFF" stroke="none" />
      </>
    )}
    {/* The helmet's half church and half bucket. */}
    <path d="M32 54C30 30 42 18 60 12c18 6 30 18 28 42l-6 4c-2-10-10-13-22-13s-20 3-22 13z" fill={OLIVE} />
    <path d="M33 52l-1 26 7 9 5-6-4-22zM87 52l1 26-7 9-5-6 4-22z" fill={OLIVE} />
    <path d="M46 21q-5 11-4 26M74 21q5 11 4 26" stroke={GUN} strokeWidth={2.6} />
    <path d="M28 55q6-13 32-13t32 13l-5 5q-6-9-27-9t-27 9z" fill={BRASS} />
    {/* It's a window. There's a lamp behind it, for looking under the car. */}
    <path d="M50 44V31Q52 21 60 17q8 4 10 14v13q-10-2-20 0z" fill={BRASS} strokeWidth={2.8} />
    <path d="M54.500 40v-8q1.500-7 5.500-10 4 3 5.500 10v8q-5.500-1-11 0z" fill="#FFE59A" strokeWidth={2.2} />
    <path d="M60 24v16" strokeWidth={2} />
    <path d="M38 36q3-9 10-14" stroke={SAGE} strokeWidth={3.4} />
  </Ink>
);

const ORANGE = '#C4683E';
const SAND = '#D0A16B';
const COAL = '#33383D';
const STEEL = '#8A979E';

/** A hand like a small van. */
const Glove = ({ up }: { up: boolean }) => (
  <g transform={up ? 'translate(97 92)' : 'translate(88 32) rotate(-24)'}>
    {up ? (
      <>
        <path d="M-12 32V8q0-8 8-8l2-16q8-5 12 2l-1 14h5q7 1 7 8v24z" fill={COAL} />
        <path d="M-2 8h20M-2 16h21M-2 24h20" stroke={STEEL} strokeWidth={2.6} />
        <path d="M-12 7h9v20h-9z" fill={ORANGE} strokeWidth={2.6} />
      </>
    ) : (
      <>
        <path d="M-14 8c-2-12 6-18 14-18s18 4 16 16l-3 16h-24z" fill={COAL} />
        <path d="M-7-7v9M1-9V2M9-6v8" stroke={STEEL} strokeWidth={2.6} />
        <path d="M-10 20h24l6 66H-4z" fill={ORANGE} />
        <path d="M-9 32h25" stroke={SAND} strokeWidth={5} />
      </>
    )}
  </g>
);

/** Nobody's seen his face. So it's all in the helmet, and how far his shoulders have come up. */
const DriverGuy: Drawing = ({ mood }) => {
  const [tilt, drop] = mood === 'good' ? [5, 0] : mood === 'bad' ? [-7, 9] : [0, 0];
  return (
    <Ink>
      <path d="M46 84h28v18H46z" fill="#20262C" />
      <g transform={mood === 'bad' ? 'translate(0 7)' : undefined}>
        <path d="M22 132c-2-28 8-36 38-36s40 8 38 36z" fill={ORANGE} />
        <path d="M2 128c-2-24 8-34 24-32 10 1 12 8 11 32zM118 128c2-24-8-34-24-32-10 1-12 8-11 32z" fill={ORANGE} />
        <path d="M6 112q8-9 26-6M114 112q-8-9-26-6" stroke={SAND} strokeWidth={5} />
        <path d="M42 104h36l-5 24H47z" fill={COAL} />
        <path d="M50 111h20M51 118h18" stroke={STEEL} strokeWidth={3} />
      </g>
      <g transform={`translate(0 ${drop}) rotate(${tilt} 60 90)`}>
        <path d="M24 54C24 24 38 10 60 10s36 14 36 44v18c0 14-10 22-20 24H44c-10-2-20-10-20-24z" fill={ORANGE} />
        <path d="M52 11h16l2 25H50z" fill={SAND} strokeWidth={2.8} />
        <path d="M24 46l-7 4v22l8 5M96 46l7 4v22l-8 5" fill={COAL} />
        {/* It's a windscreen. He had one spare. */}
        <path d="M30 44q2-9 11-9h38q9 0 11 9l3 21q-1 7-9 7H36q-8 0-9-7z" fill="#20262C" />
        <path d="M36 42l12-1-9 24-6-1zM54 41h5l-9 25h-5z" fill="#4C5963" stroke="none" />
        <path d="M61 72L79 46" stroke={STEEL} strokeWidth={3} />
        <path d="M71 40l13 11" stroke={INK} strokeWidth={4} />
        <path d="M43 78h34l-5 16H48z" fill={COAL} />
        <path d="M51 82v8M57 82v9M63 82v9M69 82v8" stroke={STEEL} strokeWidth={3} />
        <path d="M33 34q3-11 12-16" stroke="#EFA57E" strokeWidth={3.6} />
        <path d="M85 80l5-6M80 30l8 7" stroke="#7D3A1E" strokeWidth={2.6} />
      </g>
      {mood !== 'calm' && <Glove up={mood === 'good'} />}
    </Ink>
  );
};

const NAVY = '#24405F';
const GOLD = '#D0AE68';
const SILVER = '#D8D2C3';

/** Everybody's accounted for. You can see it in her shoulders. */
const Flockhart: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 124c2-20 14-29 34-32h32c20 3 32 12 34 32z" fill={NAVY} />
    <path d="M12 113q5-15 23-18l5 9q-14 3-18 15zM108 113q-5-15-23-18l-5 9q14 3 18 15z" fill={GOLD} strokeWidth={3} />
    <path d="M60 104v20" stroke={GOLD} strokeWidth={4} />
    <circle cx={52} cy={112} r={2.8} fill={GOLD} strokeWidth={1.8} />
    <circle cx={68} cy={112} r={2.8} fill={GOLD} strokeWidth={1.8} />
    {/* Up at the back, and it's stayed there through three evacuations. */}
    <path d="M47 14c-1-9 27-9 26 0 3 6-2 11-13 11S44 20 47 14z" fill={SILVER} />
    <path d="M34 60C28 34 40 19 60 19s32 15 26 41l-4 12H38z" fill={SILVER} />
    <path d="M49 82h22v18H49z" fill="#8F5F43" stroke="none" />
    <path d="M38 56c0-16 8-25 22-25s22 9 22 25c0 19-9 33-22 33S38 75 38 56z" fill="#B27A56" />
    <Cheeks y={72} gap={14} color="#C9503F" />
    {mood === 'good' ? (
      <path d="M44 61q5-6 10 0M66 61q5-6 10 0" strokeWidth={3.6} />
    ) : (
      <g className="blink">
        <path d="M43 61q6-7 12 0-6 5-12 0zM65 61q6-7 12 0-6 5-12 0z" fill="#FFF" strokeWidth={2.4} />
        <circle cx={49} cy={60.500} r={3} fill={INK} stroke="none" />
        <circle cx={71} cy={60.500} r={3} fill={INK} stroke="none" />
      </g>
    )}
    <path d={mood === 'bad' ? 'M43 52l11-1M66 49q6-4 11 2' : 'M43 52q6-4 11-1M77 52q-6-4-11-1'} stroke="#6E6759" strokeWidth={3.4} />
    <path d="M60 64l-2 7h4" strokeWidth={2.6} />
    {/* It's gone wrong, and that's as wrong as it gets. */}
    {mood === 'bad' ? <path d="M52 80h15" /> : <Mouth mood={mood} y={79} w={mood === 'good' ? 13 : 12} />}
    <path d="M37 60c-3-20 5-31 23-31s26 11 23 31c-5-6-7-12-8-18-10 1-20-1-26-6-2 9-6 17-12 24z" fill={SILVER} />
    <path d="M44 27q8-5 17-4M78 33q5 6 5 14M54 12q6-3 12 0" stroke="#A79F8B" strokeWidth={2.6} />
    <path d="M40 88l20 13 20-13 3 11-23 15-23-15z" fill="#34566D" />
    <path d="M40 88l20 13 20-13" stroke={GOLD} strokeWidth={3} />
    {/* A star, for the fleet. The other thing's for the rest of them. */}
    <g transform="translate(88 110)">
      <path d="M0-9l2.600 6 6.400.500-5 4.200 1.600 6.300L0 4.600-5.600 8-4 1.700-9-2.500l6.400-.500z" fill={GOLD} strokeWidth={2} />
      <path d="M-15 13V-4q0-7 5-7t4 6" stroke={INK} strokeWidth={5} />
      <path d="M-15 13V-4q0-7 5-7t4 6" stroke={SILVER} strokeWidth={2.4} />
    </g>
  </Ink>
);

const MAUVE = '#B9A6A0';
const VIOLET = '#6C687C';
const SLATE = '#373B47';
const CHAMPAGNE = '#D9C98A';
const IVORY = '#EFE6D8';

/** She'd rather not discuss them. */
const Una: Drawing = ({ mood }) => (
  <Ink>
    {/* The coat was drawn by an architect. One side of it's still going up. */}
    <path d="M14 124l4-20 26-12h34l28 14 4 18z" fill={MAUVE} />
    <path d="M78 26c18 4 24 20 22 40l-3 34-20-8z" fill={VIOLET} />
    <path d="M50 80h20v20H50z" fill="#CDBFB2" />
    <path d="M51 88h18M51 94h18" stroke={VIOLET} strokeWidth={2.4} />
    <g transform={mood === 'bad' ? 'rotate(-5 60 88)' : mood === 'good' ? 'rotate(3 60 88)' : undefined}>
      <path d="M38 54c0-17 8-27 22-27s22 10 22 27c0 18-9 34-22 34S38 72 38 54z" fill={IVORY} />
      {/* Where she was put together. You'd have to be looking. */}
      <path d="M44 74q4 7 9 10M41 68l5 2" stroke={MAUVE} strokeWidth={2.2} />
      <path d="M36 50C32 26 44 14 62 14c20 0 32 14 30 38-1 14 2 26-2 40q-8-2-11-10c3-14 2-26-3-40-14 2-26-2-32-8-1 6-4 12-8 16z" fill={VIOLET} />
      <path d="M52 22q10-5 20 0M84 40q3 18 1 40M76 30q8 8 9 20" stroke="#958FAB" strokeWidth={2.8} />
      <path d="M36 42l-4 5 1 14 6 3" fill={SLATE} strokeWidth={2.8} />
      <circle cx={34.500} cy={54} r={2.2} fill={CHAMPAGNE} stroke="none" />
      <path d={mood === 'bad' ? 'M43 42l10-4M77 42l-10-4' : mood === 'good' ? 'M43 40q5-5 11-3M77 40q-5-5-11-3' : 'M43 41h10M77 41H67'} stroke={SLATE} strokeWidth={2.8} />
      <path d="M33 47h54l-1 10c-1 10-7 14-14 14-6 0-9-4-10-11h-4c-1 7-4 11-10 11-7 0-13-4-14-14z" fill="#22252E" />
      <path d="M34 48h52" stroke={CHAMPAGNE} strokeWidth={3} />
      <path d="M40 54l5 9M69 54l5 9" stroke="#5B6072" strokeWidth={3.4} />
      <path d="M59 71l-1 3h3" stroke="#A8988D" strokeWidth={2.2} />
      {/* The left end of it's been up since Tuesday. */}
      <path d={mood === 'good' ? 'M53 78q7 6 13-1' : mood === 'bad' ? 'M54 80q6-3 12 0' : 'M54 79h12'} stroke={SLATE} strokeWidth={3} />
    </g>
    <path d="M22 124l16-30 24 30z" fill={SLATE} />
    <path d="M62 124l14-32 14-26 14 6-4 52z" fill={IVORY} />
    <path d="M76 92l22-6M71 104l28-4M67 115l32-2" stroke={MAUVE} strokeWidth={2.6} />
    <path d="M38 94l24 30 14-32" strokeWidth={3} />
    <path d="M27 116l7-13" stroke={CHAMPAGNE} strokeWidth={3} />
  </Ink>
);

export const SCIFI_ART = { mariner: Mariner, driverGuy: DriverGuy, flockhart: Flockhart, una: Una } satisfies Partial<Record<DriverId, Drawing>>;
