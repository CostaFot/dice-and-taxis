import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, Eyes, INK, Ink, Mouth } from '../kit.tsx';

/** Eight from science fiction, or thereabouts. How a portrait works is in `../portraits.tsx`. */

const OLIVE = '#4C6350';
const SAGE = '#78836A';
const BRASS = '#B18A50';
const GUN = '#383B40';
const PARCHMENT = '#D0C6A9';

/** What's behind the glass. It's a lamp, and it's red because that's the bulb that was left. */
const GLASS = '#D9271F';
const LIT = '#FF7A5C';

/** One of his windows, as wide as `open` says. The point's on the outside and up, so he looks at everything as if it's about to be written down. */
const Pane = ({ mood }: Pick<Parameters<Drawing>[0], 'mood'>) => {
  const shape = mood === 'good'
    ? 'M57.500 69.500Q50 58.500 37 58.500q1.500 7 5 9.500 6-4.500 15.500 1.500z'
    : mood === 'bad'
      ? 'M57.500 70.500Q50 60 36.500 55.500 38 66 47 70.500q5 2 10.500 0z'
      : 'M57.500 70Q50 60.500 37.500 57.500 38.500 67 46.500 71q5.500 2 11-1z';
  return (
    <>
      <path d={shape} fill={GLASS} stroke={INK} strokeWidth={3} />
      <path d={shape} fill="none" stroke={LIT} strokeWidth={1.2} transform="translate(48 65) scale(.72) translate(-48 -65)" />
    </>
  );
};

/** Half of him's shoulder. The other half's the other shoulder. Nobody's seen what's in between, and it's too late to ask. */
const Mariner: Drawing = ({ mood }) => (
  <Ink>
    <path d="M30 124V92h60v32z" fill={OLIVE} />
    <g transform={mood === 'bad' ? 'translate(0 -6)' : mood === 'good' ? 'translate(0 2)' : undefined}>
      <path d="M-2 132c-3-40 6-62 26-64 16 0 22 14 20 64zM122 132c3-40-6-62-26-64-16 0-22 14-20 64z" fill={BRASS} />
      <path d="M3 132c-2-36 6-55 21-56 12 0 17 13 15 56zM117 132c2-36-6-55-21-56-12 0-17 13-15 56z" fill={OLIVE} strokeWidth={2.6} />
      <path d="M13 128v-26q6-13 12 0v26M107 128v-26q-6-13-12 0v26" fill={GUN} strokeWidth={2.6} />
    </g>
    {/* A practical collar. It's been in the wars, and it's got the paperwork. */}
    <path d="M36 92q24 12 48 0l4 16q-28 13-56 0z" fill={GUN} />
    <path d="M52 108h26l-2 16H54z" fill={PARCHMENT} strokeWidth={2.6} />
    <path d="M57 114h16M58 119h11" stroke={INK} strokeWidth={2} />
    <circle cx={65} cy={108} r={2.6} fill={BRASS} strokeWidth={1.8} />
    {/* The front's a pair of church doors. They're shut. */}
    <path d="M35 48h50v30l-6 14-19 9-19-9-6-14z" fill={GUN} />
    <path d="M60 50v24" strokeWidth={2.6} />
    <path d="M38 76l4.500 13M82 76l-4.500 13" stroke="#5B6068" strokeWidth={2.6} />
    <Pane mood={mood} />
    <g transform="translate(120 0) scale(-1 1)"><Pane mood={mood} /></g>
    {mood === 'good' && <path d="M43 72.500q5-2.500 9.500 0M77 72.500q-5-2.500-9.500 0" stroke={LIT} strokeWidth={1.6} />}
    {/* His voice comes out of an organ. That's why it's all in capitals. */}
    <path d="M44.500 77v9l4 3v-12zM50 76v14.500l4.200 2V76zM55.800 75v18.200l4.200 2 4.200-2V75zM65.800 76v16.500l4.200-2V76zM71.500 77v12l4-3v-9z" fill={BRASS} strokeWidth={2} />
    <path d="M46.500 81v2.500M52.100 81v3M60 80.500v4M67.900 81v3M73.500 81v2.500" strokeWidth={1.8} />
    {/* The helmet's half church and half bucket. */}
    <path d="M32 54C30 30 42 18 60 12c18 6 30 18 28 42l-6 4c-2-10-10-13-22-13s-20 3-22 13z" fill={OLIVE} />
    <path d="M33 52l-1 28 7 10 5-7-4-24zM87 52l1 28-7 10-5-7 4-24z" fill={OLIVE} />
    <path d="M46 21q-5 11-4 26M74 21q5 11 4 26" stroke={GUN} strokeWidth={2.6} />
    <path d={mood === 'bad' ? 'M28 55q6-13 32-10 26-3 32 10l-5 5q-6-7-27-2-21-5-27 2z' : 'M28 55q6-13 32-13t32 13l-5 5q-6-9-27-9t-27 9z'} fill={BRASS} />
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

const GOLD = '#D0AE68';
const SILVER = '#D8D2C3';

/** Everybody's accounted for. You can see it in her shoulders. */
const Flockhart: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 124c2-20 14-29 34-32h32c20 3 32 12 34 32z" fill="#F1EAD8" />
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
    <path d="M40 88l20 13 20-13 3 11-23 15-23-15z" fill="#B3293F" />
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
const SNOW = '#F4F4F7';
const PALE = '#C9C9D4';

/** She'd rather not discuss them. */
const Una: Drawing = ({ mood }) => (
  <Ink>
    {/* The old grey dress. */}
    <path d="M14 124l4-18 26-14h32l26 14 4 18z" fill={MAUVE} />
    <path d="M78 26c18 4 24 20 22 40l-3 34-20-8z" fill={PALE} />
    <path d="M50 80h20v20H50z" fill="#CDBFB2" />
    <path d="M51 88h18M51 94h18" stroke={VIOLET} strokeWidth={2.4} />
    <g transform={mood === 'bad' ? 'rotate(-5 60 88)' : mood === 'good' ? 'rotate(3 60 88)' : undefined}>
      <path d="M38 54c0-17 8-27 22-27s22 10 22 27c0 18-9 34-22 34S38 72 38 54z" fill={IVORY} />
      {/* Where she was put together. You'd have to be looking. */}
      <path d="M44 74q4 7 9 10M41 68l5 2" stroke={MAUVE} strokeWidth={2.2} />
      <path d="M36 50C32 26 44 14 62 14c20 0 32 14 30 38-1 14 2 26-2 40q-8-2-11-10c3-14 2-26-3-40-14 2-26-2-32-8-1 6-4 12-8 16z" fill={SNOW} />
      <path d="M52 22q10-5 20 0M84 40q3 18 1 40M76 30q8 8 9 20" stroke={PALE} strokeWidth={2.8} />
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
    {/* Two straps of a collar, the same on both sides, and a clasp where they meet. */}
    <path d="M32 95l20-6 14 35H40zM88 95l-20-6-14 35h26z" fill={SLATE} />
    <circle cx={60} cy={115} r={4} fill={CHAMPAGNE} />
  </Ink>
);

/** A flying helmet he's never given back, a neck scarf, and the face of somebody about to tell you something. */
const Wally: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 124c2-22 18-32 38-34h24c20 2 36 12 38 34z" fill="#3E5C8A" />
    <path d="M50 82h20v14H50z" fill="#E8B48C" />
    <path d="M38 90q22 16 44 0l4 10q-26 18-52 0z" fill="#F2EDE0" />
    <path d="M70 102l10 22H66l-3-20z" fill="#F2EDE0" />
    <path d="M36 58c-7-3-8 11 1 12M84 58c7-3 8 11-1 12" fill="#E8B48C" />
    <path d="M60 30c-17 0-25 12-25 30s11 33 25 33 25-15 25-33-8-30-25-30z" fill="#E8B48C" />
    {/* Straw-coloured, and it won't go flat. */}
    <path d="M38 46q2-12 16-12l-4-9 12 6 6-10 2 11q12 3 12 16-10-8-20-5-12-4-24 3z" fill="#F4CE5A" />
    <Eyes mood={mood} y={62} gap={11} />
    <path d={mood === 'bad' ? 'M42 51l12-3M78 51l-12-3' : 'M42 51q6-6 12-2M78 49q-6-4-12 1'} stroke="#B58A2E" strokeWidth={3.2} />
    <path d="M59 67q-2 7 4 6" strokeWidth={2.8} />
    <Mouth mood={mood} y={80} w={17} />
    <Cheeks y={74} gap={16} />
    <g fill="#8A6A4A" stroke="none">
      <circle cx={45} cy={71} r={1.2} />
      <circle cx={50} cy={74} r={1.2} />
      <circle cx={75} cy={71} r={1.2} />
      <circle cx={70} cy={74} r={1.2} />
    </g>
    {/* The goggles stay up. Mirrors are for people who miss. */}
    <path d="M32 44q28-12 56 0" stroke="#3A2A1C" strokeWidth={6} />
    <g fill="#BFE9FF" strokeWidth={3}>
      <ellipse cx={49} cy={37} rx={10} ry={8} />
      <ellipse cx={71} cy={37} rx={10} ry={8} />
    </g>
    <path d="M45 35l5-3M67 35l5-3" stroke="#FFF" strokeWidth={2.4} />
    {/* The medal, out of its sock for the occasion. */}
    <path d="M30 100l5 12 5-12z" fill="#FF5A6B" />
    <circle cx={35} cy={116} r={6} fill="#FFD60A" />
  </Ink>
);

/** An eye of the thing underneath. It's shut when it's pleased, and tiny when it isn't. */
const peeper = (x: number, y: number, r: number, mood: string) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#FFF" />
    {mood === 'good' ? <path d={`M${x - r * 0.55} ${y + 1}q${r * 0.55} ${-r * 0.8} ${r * 1.1} 0`} /> : <circle cx={x} cy={y} r={mood === 'bad' ? r * 0.22 : r * 0.42} fill={INK} stroke="none" />}
  </g>
);

/** Far too much of something, holding up a face that it cut out of a magazine. */
const Anthropomorph: Drawing = ({ mood }) => (
  <Ink>
    <path d="M20 66Q2 58 8 38q2-8 9-4-5 12 8 18M100 66q18-8 12-28-2-8-9-4 5 12-8 18M34 34Q22 20 30 8M86 34q12-14 4-26" stroke={INK} strokeWidth={12} />
    <path d="M20 66Q2 58 8 38q2-8 9-4-5 12 8 18M100 66q18-8 12-28-2-8-9-4 5 12-8 18M34 34Q22 20 30 8M86 34q12-14 4-26" stroke="#19D3C5" strokeWidth={6} />
    <path d="M8 124c0-20 8-30 10-50 2-30 18-48 42-48s40 18 42 48c2 20 10 30 10 50z" fill="#19D3C5" />
    {peeper(31, 49, 10, mood)}
    {peeper(89, 49, 10, mood)}
    {peeper(60, 35, 8, mood)}
    {/* Its hat, and some slime. */}
    <path d="M38 25h44M45 25q0-19 15-19t15 19z" fill="#3A3346" />
    <g fill="#C4F000" strokeWidth={2.2}>
      <path d="M20 96q6 10 0 13t-6-3q1-5 6-10z" />
      <path d="M101 98q5 9 0 12t-5-3q1-4 5-9z" />
    </g>
    <path d="M18 82q10 26 26 16M102 82q-10 26-26 16" fill="none" />
    <path d="M20 84l6 9 3-6 4 10 4-5 3 8M100 84l-6 9-3-6-4 10-4-5-3 8" stroke="#FFF" strokeWidth={3} />
    {/* The stick, the hand, the face it cut out of a magazine. */}
    <g transform={mood === 'bad' ? 'rotate(14 60 90) translate(10 6)' : 'rotate(-4 60 74)'}>
      <path d="M60 94v30" stroke={INK} strokeWidth={9} />
      <path d="M60 94v30" stroke="#C98B4B" strokeWidth={4} />
      <path d="M60 46c-17 0-24 11-24 27s11 29 24 29 24-13 24-29-7-27-24-27z" fill="#FFD7B5" />
      <path d="M36 66q-2-26 24-24t24 24q-12-4-18-14-12 14-30 14z" fill="#8A4B2A" />
      <Eyes mood="calm" y={72} gap={9} />
      <path d="M46 83q14 16 28 0z" fill="#FFF" />
      <path d="M53 84v6M60 84v8M67 84v6" strokeWidth={1.6} />
    </g>
    <path d="M60 105l-13-7v14zM60 105l13-7v14z" fill="#FF5A4A" strokeWidth={2.8} />
    <path d="M52 112q-10 2-8 9t16 5 15-7-9-8z" fill="#19D3C5" />
    <path d="M50 114v6M57 113v7" strokeWidth={2.4} />
  </Ink>
);

/** A hat that casts a shadow, one eyepiece for reading faces, and a poster of a man who's mostly chin. */
const Anita: Drawing = ({ mood }) => (
  <Ink>
    <path d="M8 124c2-22 18-32 40-34h24c22 2 38 12 40 34z" fill="#3C4A52" />
    <path d="M14 108q8-18 28-18l4 12q-16 0-24 14zM106 108q-8-18-28-18l-4 12q16 0 24 14z" fill="#9AA7AE" strokeWidth={3} />
    <path d="M50 82h20v14H50z" fill="#C98B62" />
    <path d="M36 60c-8-2-12 30-4 36M84 60c8-2 12 30 4 36" fill="#2A1B14" />
    <path d="M60 34c-17 0-24 11-24 28s10 31 24 31 24-14 24-31-7-28-24-28z" fill="#C98B62" />
    <Eyes mood={mood} y={62} gap={11} />
    <path d={mood === 'good' ? 'M42 52q6-5 12-1M78 50q-6-4-12 1' : 'M42 52l12 3M78 48q-6-2-12 5'} stroke="#2A1B14" strokeWidth={3.2} />
    <path d="M59 67q-2 6 3 6" strokeWidth={2.8} />
    <Mouth mood={mood} y={80} />
    {/* The eyepiece. */}
    <circle cx={71} cy={62} r={10} fill="#7FE3FF" fillOpacity={0.35} stroke="#FFD60A" strokeWidth={3.4} />
    <path d="M81 62h9" stroke="#FFD60A" strokeWidth={3.4} />
    <g transform="translate(0 -4)">
    <path d="M14 46q46-14 92 0-10 8-20 4H34q-10 4-20-4z" fill="#E0A63C" />
    <path d="M32 46c0-24 8-34 14-34q14 8 28 0c6 0 14 10 14 34q-28-8-56 0z" fill="#E0A63C" />
    <path d="M33 40q27-8 54 0" stroke="#3C4A52" strokeWidth={6} />
    </g>
    <g transform="rotate(8 98 104)">
      <path d="M84 88h26v32H84z" fill="#FFF3D9" />
      <circle cx={97} cy={101} r={6} fill="#E8B48C" strokeWidth={2} />
      <path d="M92 107q5 9 10 0" fill="#E8B48C" strokeWidth={2} />
      <path d="M89 93h16M89 116h16" strokeWidth={2.2} />
    </g>
  </Ink>
);

/** A crown of honeycomb, a high collar from the old days, and Keith. */
const Queen: Drawing = ({ mood }) => (
  <Ink>
    <path d="M28 96C10 80 14 52 30 46l8 40zM92 96c18-16 14-44-2-50l-8 40z" fill="#5B2A7A" />
    <path d="M10 124c2-22 18-32 38-34h24c20 2 36 12 38 34z" fill="#8B3FB0" />
    <path d="M44 92l16 20 16-20" fill="#FFD60A" />
    <path d="M50 82h20v14l-10 10-10-10z" fill="#E2B08A" />
    <path d="M34 56C24 80 30 92 40 96l4-40zM86 56c10 24 4 36-6 40l-4-40z" fill="#6A2440" />
    <path d="M60 32c-16 0-24 12-24 29s10 31 24 31 24-14 24-31-8-29-24-29z" fill="#E2B08A" />
    <path d="M36 52q2-18 24-18t24 18q-14 2-24-10-8 10-24 10z" fill="#6A2440" />
    <Eyes mood={mood} y={61} gap={11} />
    <path d="M44 55l-6-4M76 55l6-4" stroke="#C4F000" strokeWidth={3.4} />
    <path d={mood === 'bad' ? 'M42 50l12 4M78 50l-12 4' : 'M42 50q6-4 12-1M78 50q-6-4-12-1'} stroke="#6A2440" strokeWidth={3} />
    <path d="M59 66q-2 6 3 6" strokeWidth={2.8} />
    <Mouth mood={mood} y={79} />
    <Cheeks y={72} gap={15} />
    {/* Honeycomb. It's what the gold ran to. */}
    <path d="M36 36l-4-24 14 10 6-18 8 12 8-12 6 18 14-10-4 24q-24-10-48 0z" fill="#FFC53D" />
    <path d="M52 24l8-5 8 5v7l-8 4-8-4z" fill="#FF9F1C" strokeWidth={2.4} />
    {/* That's Keith. */}
    <g transform="translate(99 72) rotate(-14)">
      <ellipse cx={-2} cy={-8} rx={5} ry={7} fill="#E9FBFF" strokeWidth={2} />
      <ellipse cx={6} cy={-7} rx={4} ry={6} fill="#E9FBFF" strokeWidth={2} />
      <ellipse cx={1} cy={0} rx={11} ry={8} fill="#FFD60A" strokeWidth={2.6} />
      <path d="M-1-7v14M6-6v12" strokeWidth={3} />
      <circle cx={-6} cy={-2} r={1.4} fill={INK} stroke="none" />
    </g>
  </Ink>
);

export const SCIFI_ART = { mariner: Mariner, driverGuy: DriverGuy, flockhart: Flockhart, una: Una, wally: Wally, anthropomorph: Anthropomorph, anita: Anita, queen: Queen } satisfies Partial<Record<DriverId, Drawing>>;
