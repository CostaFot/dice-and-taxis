import type { ReactNode } from 'react';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Board, Car, Limb, Person, Words } from '../props.tsx';
import type { SceneArt } from '../scenes.tsx';
import { DEEP } from './backdrops.tsx';
import { GreenDuck, Hooded, Librarian, LowTider, Officer, Paper } from './folk.tsx';

/** What Eldritch City gets up to, from the back seat. How a scene works is in `../scenes.tsx`. */

/** Two lines of writing that nobody's going to read. */
const Lines = ({ x = -9, y = -8, w = 18, n = 3, gap = 6 }: { x?: number; y?: number; w?: number; n?: number; gap?: number }) => (
  <path d={Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}h${i === n - 1 ? w * 0.6 : w}`).join('')} strokeWidth={1.6} />
);

const Star = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-9l2.5 6.5L9 0 2.5 2.5 0 9-2.5 2.5-9 0l6.5-2.5z" fill="#FFE98A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
);

const Towel = ({ x, y, s = 1, flip, a, b }: { x: number; y: number; s?: number; flip?: boolean; a: string; b: string }) => (
  <At x={x} y={y} s={s} flip={flip}>
    <Ink width={2.6}>
      <path d="M-40 0L-28-20h70L34 0z" fill={a} />
    </Ink>
    <path d="M-22-1l11-18M0-1l9-18M20-1l8-18" stroke={b} strokeWidth={5} />
  </At>
);

/** Lying down, with the day off. */
const Lounger = ({ x, y, s = 1, flip, skin, top, fin }: { x: number; y: number; s?: number; flip?: boolean; skin: string; top: string; fin?: string }) => (
  <At x={x} y={y} s={s} flip={flip}>
    <Limb d="M8-13h24M8-10l10-14 12 13" color={skin} width={6} />
    <Ink width={2.6}>
      <path d="M-14-20q12-5 24-1v12q-12 4-24 0z" fill={top} />
      {fin && <path d="M-26-27c-3-7-2-12 2-16 2 4 5 6 8 7 2 3 2 6 1 10z" fill={fin} strokeWidth={2.2} />}
      <circle cx={-24} cy={-18} r={11} fill={skin} />
      <path d="M-32-24h9v6h-8zM-22-24h8v6h-8z" fill={INK} strokeWidth={1.8} />
      <path d="M-28-12q4 3 8 0" strokeWidth={2.2} />
    </Ink>
    <Limb d="M-12-16q-10 12-20 8" color={skin} width={5} />
  </At>
);

export const ELDRITCH_SCENES = {
  fogGuest: {
    inside: () => (
      <>
        <Puff
          width={3.4}
          fill="#E6EEE6"
          dots={[[22, 226, 34], [146, 224, 34], [40, 176, 36], [128, 176, 36], [84, 140, 42], [58, 124, 28], [110, 124, 28], [84, 214, 56], [84, 104, 26]]}
        />
        <g fill="none" stroke="#B9CCC4" strokeWidth={4} strokeLinecap="round">
          <path d="M28 176q8-14 20-12M118 208q14 2 18-12M60 190q10 8 22 4" />
        </g>
        <Ink width={3}>
          {/* Its hat's its own. */}
          <path d="M54 92c-1-34 61-34 60 0z" fill="#22355C" />
          <path d="M40 92q44 12 88 0-2 9-14 10-30 4-60 0-12-1-14-10z" fill="#22355C" />
          <path d="M55 86q29 9 58 0" stroke="#D9A33A" strokeWidth={4} />
          <g className="blink">
            <circle cx={70} cy={124} r={8} fill="#FFF" />
            <circle cx={98} cy={124} r={8} fill="#FFF" />
            <path d="M74 128v.1M102 128v.1" strokeWidth={7} />
          </g>
          <path d="M61 112l14 2M107 112l-14 2" strokeWidth={3.4} />
          <path d="M76 142h14" />
        </Ink>
        {/* It's got a train to meet. */}
        <Limb d="M134 186q22-6 12-30" color="#E6EEE6" width={17} edge={3} />
        <Ink width={2.6}>
          <path d="M136 164l20-5 3 11-20 5z" fill="#905826" />
          <circle cx={148} cy={165} r={9} fill="#FFF3DC" />
          <path d="M148 160v5l4 2" strokeWidth={2.2} />
        </Ink>
        <At x={78} y={250} s={1.55}>
          <Ink width={2.4}>
            <path d="M-8-38v-6h16v6" strokeWidth={3.2} />
            <rect x={-34} y={-38} width={68} height={42} rx={4} fill="#7A3F22" />
            <path d="M-34-22h68" stroke="#D9A33A" strokeWidth={3} />
            <path d="M-5-26H5v8H-5z" fill="#D9A33A" strokeWidth={2} />
          </Ink>
        </At>
        <Puff width={3} fill="#E6EEE6" dots={[[36, 204, 13], [122, 204, 13]]} />
      </>
    ),
  },
  twoMoons: {
    outside: () => (
      <>
        <At x={176} y={36} s={0.3}>
          <Ink width={7}>
            <circle r={58} fill="#FFF6D4" />
            <path d="M-26-6q8-9 16 0M10-6q8-9 16 0M-9 22q9 7 18 0" strokeWidth={8} />
          </Ink>
        </At>
        <ellipse cx={96} cy={184} rx={82} ry={10} fill={INK} opacity={0.22} />
        <g className="bob">
          <Ink width={3.4}>
            <circle cx={94} cy={104} r={82} fill="#F4F1D8" />
          </Ink>
          <path d="M94 25a79 79 0 0 1 0 158 104 104 0 0 0 0-158z" fill="#D5DFC4" />
          <g fill="none" stroke="#D5DFC4" strokeWidth={6} strokeLinecap="round">
            <path d="M34 62q18-18 34-12M26 142q12 20 30 24M50 38q8-5 16-5" />
          </g>
          <Ink width={3.4}>
            <g className="blink">
              <ellipse cx={62} cy={96} rx={12} ry={15} fill="#FFF" />
              <ellipse cx={108} cy={96} rx={12} ry={15} fill="#FFF" />
              <path d="M66 99v6M112 99v6" strokeWidth={9} />
            </g>
            <path d="M48 82l-7-6M54 77l-4-8M120 77l5-8M126 83l8-5" />
            <path d="M68 130q17 14 34 0" />
          </Ink>
          <g fill="#FF9DB5" opacity={0.7}>
            <circle cx={42} cy={122} r={10} />
            <circle cx={128} cy={122} r={10} />
          </g>
        </g>
        <Car x={176} y={196} s={0.62} color="var(--teal)" />
      </>
    ),
  },
  rainUp: {
    outside: () => (
      <>
        <g stroke="#DDF6FF" strokeWidth={4} strokeLinecap="round">
          {[[20, 40], [48, 100], [70, 30], [92, 130], [120, 64], [144, 20], [160, 116], [186, 58], [36, 160], [176, 168], [112, 176], [66, 152]].map(([x = 0, y = 0]) => (
            <path key={x} d={`M${x} ${y}v16M${x - 4} ${y + 4}l4-5 4 5`} fill="none" />
          ))}
        </g>
        {/* She's worked it out. */}
        <Person x={106} y={158} s={1.45} top="var(--violet)" legs="#22355C" look="happy" arms="hips" skin="#C68A5E" />
        <At x={106} y={148} s={1.3}>
          <Ink width={2.6}>
            <path d="M-46-14Q-38 16 0 18 38 16 46-14q-10 7-20 0-13 7-26 0-13 7-26 0-10 7-20 0z" fill="var(--cab)" />
            <path d="M-26-14q4 24 26 32M26-14q-4 24-26 32M0-14v32" strokeWidth={1.8} />
          </Ink>
        </At>
      </>
    ),
    inside: () => (
      <>
        {/* The puddle's on the ceiling, where it's supposed to be. */}
        <path d="M-10-10h380v14q-40 14-80 6t-88 6-94-4-70 8-48-6z" fill="#7FCBE0" stroke={INK} strokeWidth={3} />
        <g stroke="#7FCBE0" strokeWidth={6} strokeLinecap="round">
          <path d="M14 236v-40M40 236v-22M66 236v-52M150 236v-34M176 236v-56" />
        </g>
        <g fill="#7FCBE0" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" className="hover">
          <path d="M14 172q9 13 0 18-9-5 0-18zM40 190q8 12 0 17-8-5 0-17zM66 158q9 13 0 18-9-5 0-18zM150 176q9 13 0 18-9-5 0-18zM176 154q9 13 0 18-9-5 0-18z" />
        </g>
      </>
    ),
  },
  starRobes: {
    outside: () => (
      <>
        {/* They've lined up. It's not the answer that anybody wanted. */}
        <g className="twinkle">
          {[[80, 28, 1], [92, 12, 0.9], [112, 10, 1.1], [126, 24, 1], [120, 40, 0.9], [106, 48, 1], [106, 68, 1.2]].map(([x = 0, y = 0, s = 1]) => (
            <Star key={`${x}${y}`} x={x} y={y} s={s} />
          ))}
        </g>
        <path d="M80 28l12-16 20-2 14 14-6 16-14 8v20" fill="none" stroke="#FFE98A" strokeWidth={2} strokeDasharray="3 5" opacity={0.85} />
        <Hooded x={36} y={196} s={1.35} robe="#3D4288" arms="hips" look="worried" skin="#8F5A3A" />
        <Hooded x={176} y={196} s={1.35} flip robe="#1D7472" arms="wave" look="flat" skin="#5FBFB2" />
        <Hooded x={106} y={206} s={1.5} robe="#7A2F63" arms="hold" look="worried">
          <g transform="translate(0 -26)">
            <path d="M-24-10h48v22h-48z" fill="#FFF3DC" strokeWidth={2} />
            <path d="M-28-13q4 13 0 28M28-13q-4 13 0 28" strokeWidth={5} />
            <path d="M-16-4h30M-16 1h24M-16 6h28" strokeWidth={1.6} />
          </g>
        </Hooded>
      </>
    ),
  },
  greenBeach: {
    outside: () => (
      <>
        <g className="glow">
          <path d="M100 2v-12M134 14l9-9M66 14l-9-9M148 46h13M52 46H39M134 78l9 9M66 78l-9 9" stroke="#B4FF3F" strokeWidth={6} strokeLinecap="round" />
          <circle cx={100} cy={46} r={34} fill="#A9F548" stroke={INK} strokeWidth={3} />
        </g>
        <Ink width={3}>
          <path d="M84 42h13v7h-12zM103 42h13v7h-12zM97 44h6" fill={INK} strokeWidth={2} />
          <path d="M90 60q10 8 20 0" />
        </Ink>
        <Limb d="M168 176L176 100" color="#FFF3DC" width={4} edge={2.2} />
        <Ink width={2.6}>
          <path d="M136 108q6-34 42-30 34 6 34 42z" fill="var(--flame)" />
          <path d="M156 111q2-26 22-33 14 14 12 38z" fill="#FFF" />
        </Ink>
        <Towel x={66} y={128} s={0.8} a="var(--cab)" b="#FFF" />
        <Lounger x={68} y={126} s={0.8} skin="#C68A5E" top="var(--violet)" />
        <Towel x={134} y={170} s={1.2} flip a="var(--teal)" b="#FFF" />
        <Lounger x={132} y={168} s={1.2} flip skin="#7C9FE0" top="var(--orange)" fin="#FFD98A" />
        <Towel x={40} y={166} s={1.05} a="var(--pink)" b="#FFF3DC" />
        <Lounger x={42} y={164} s={1.05} skin="#F1BF98" top="var(--blue)" />
      </>
    ),
  },
  tideGuest: {
    inside: () => (
      <>
        <path d="M-10 250V178q22-14 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0 44 0v72z" fill="#2C8C9C" stroke={INK} strokeWidth={3.4} />
        <path d="M-10 206q22-12 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0 44 0" fill="none" stroke="#7FD6D2" strokeWidth={4} strokeLinecap="round" />
        {/* It's only looking. */}
        <g className="bob">
          <path d="M24 250C6 170 18 96 78 82c40-8 66 16 62 44-2 14-18 18-26 8-6-10-20-10-24 4-6 26 14 60 26 112z" fill="#3FA9B4" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M40 200c-6-40 4-84 40-98M56 232c-6-26-4-60 6-84" fill="none" stroke="#8FE3DC" strokeWidth={5} strokeLinecap="round" />
          <Puff width={2.6} fill="#F4FFFA" dots={[[66, 86, 9], [84, 78, 11], [104, 78, 11], [122, 86, 10], [136, 100, 9], [140, 116, 8]]} />
          <Ink width={3}>
            <g className="blink">
              <circle cx={72} cy={122} r={9} fill="#FFF" />
              <circle cx={98} cy={116} r={9} fill="#FFF" />
              <path d="M76 127v.1M102 121v.1" strokeWidth={7} />
            </g>
          </Ink>
        </g>
        <Limb d="M96 190q24-22 46-10" color="#3FA9B4" width={14} edge={3} />
        <At x={156} y={224} s={1.4}>
          <Ink width={2.6}>
            <path d="M-16-26q16-34 32 0" strokeWidth={3.4} />
            <path d="M-24-26h48l-5 34h-38z" fill="var(--flame)" />
            <path d="M-24-26q24 12 48 0" fill="#8E1414" />
          </Ink>
        </At>
        {/* None of this is the tide's. */}
        <Ink width={2.4}>
          <path d="M118 158l20-9 5 9-20 11z" fill="#FFF" />
          <path d="M150 164c-4-14 6-24 14-22-2 6 0 14 2 18z" fill="var(--cab)" />
          <path d="M26 170l16-5 3 10-16 5zM26 170l9 1 7-6" fill="#FFF" />
          <path d="M178 176v-14h12v14z" fill="var(--violet)" />
        </Ink>
      </>
    ),
  },
  streetFold: {
    back: 'old',
    outside: () => (
      <>
        <g transform="translate(200 4) rotate(180)">
          <Person x={56} y={0} s={1.15} top="var(--pink)" legs="#22355C" arms="wave" look="worried" skin="#C68A5E" />
          <Person x={122} y={2} s={1.05} top="var(--cab)" legs="#6B2F63" arms="up" look="happy" />
          <LowTider x={178} y={0} s={1} top="var(--violet)" legs="#22355C" arms="hips" />
        </g>
        {/* It's coming down, from where it's standing. */}
        <g className="hover">
          <At x={98} y={124} turn={164}>
            <Ink width={2.6}>
              <path d="M-15 0c-2-22 32-22 30 0z" fill="var(--orange)" />
              <path d="M-27 0q27 8 54 0-3 8-14 8h-26q-11 0-14-8z" fill="var(--orange)" />
              <path d="M-15-3q15 5 30 0" stroke="#7A2F16" strokeWidth={4} />
            </Ink>
          </At>
        </g>
        <path d="M90 170v-18M104 178v-22M118 168v-14" stroke="#FFF" strokeWidth={3} strokeLinecap="round" />
      </>
    ),
  },
  armchair: {
    outside: () => (
      <g>
        <ellipse cx={100} cy={192} rx={82} ry={9} fill={INK} opacity={0.22} />
        <Ink width={3.2}>
          <path d="M48 176v16M152 176v16" strokeWidth={10} />
          <path d="M48 178v12M152 178v12" stroke="#905826" strokeWidth={5} />
          <path d="M44 150C34 96 42 54 100 54s66 42 56 96z" fill="#8A3F86" />
          <path d="M60 84q40-22 80 0M58 116q42 14 84 0" stroke="#5E2A5C" strokeWidth={3} />
          <path d="M100 58v14M76 62l5 13M124 62l-5 13" stroke="#5E2A5C" strokeWidth={2.6} />
          <path d="M54 134h92v30H54z" fill="#A95BA4" />
          {/* Arms, folded. */}
          <path d="M22 180v-46c0-20 34-20 36 0v14h16v32zM178 180v-46c0-20-34-20-36 0v14h-16v32z" fill="#A95BA4" />
          <path d="M22 178h156" strokeWidth={3.2} />
          <path d="M40 126v.1M160 126v.1" stroke="#D9A33A" strokeWidth={8} />
          <g className="blink">
            <circle cx={82} cy={94} r={9.5} fill="#FFF" />
            <circle cx={118} cy={94} r={9.5} fill="#FFF" />
            <path d="M82 97v.1M118 97v.1" strokeWidth={8} />
          </g>
          <path d="M68 78l22 7M132 78l-22 7" strokeWidth={5} />
          <path d="M88 118q12-8 24 0" />
        </Ink>
        <g className="hover">
          <Paper x={172} y={86} s={1.15} turn={9} w={30} h={46}>
            <Lines x={-10} y={-7} w={20} n={4} gap={5} />
            <path d="M-15 23l5-4 5 4 5-4 5 4 5-4 5 4" strokeWidth={2} fill="#FFF" />
          </Paper>
          <Words x={171} y={68} size={7.5} fill="var(--flame-deep)" lines={['RECEIPT']} />
        </g>
      </g>
    ),
  },
  longThing: {
    outside: () => (
      <>
        <ellipse cx={160} cy={186} rx={240} ry={9} fill={INK} opacity={0.22} />
        {/* There's a front, and there's a back. They're both somewhere else. */}
        <g className="bob">
          <path d="M-60 66q220-34 480 0v100q-240 26-480 0z" fill="#4F86B8" stroke={INK} strokeWidth={3.6} />
          <path d="M-60 140q220 22 480 0v26q-240 26-480 0z" fill="#CFE3EE" stroke={INK} strokeWidth={3} />
          <g fill="none" stroke="#7FB2DA" strokeWidth={7} strokeLinecap="round">
            <path d="M-30 80q90-14 150-15M176 66q70 2 140 14" />
          </g>
          <g fill="none" stroke="#2F5E8C" strokeWidth={4} strokeLinecap="round">
            <path d="M20 92q-10 26 0 46M190 88q-10 28 0 52M290 94q-10 26 0 46" />
          </g>
        </g>
        <Board x={104} y={128} post={0} s={1.25} w={78} h={26} size={15} lines={['MIDDLE']} fill="var(--cab)" />
        <g className="hover">
          <Ink width={2.8}>
            <path d="M38 48V22l16-4v24" />
            <ellipse cx={33} cy={48} rx={6} ry={4.5} fill={INK} />
            <ellipse cx={49} cy={43} rx={6} ry={4.5} fill={INK} />
            <path d="M150 40V16q10 2 10 12" />
            <ellipse cx={145} cy={40} rx={6} ry={4.5} fill={INK} />
          </Ink>
        </g>
        {/* Somebody's got to see it over. */}
        <Person x={28} y={200} s={0.86} top="var(--lime)" legs="#22355C" arms="wave" look="calm" skin="#8F5A3A">
          <path d="M-14-66c0-16 28-16 28 0zM-18-66h36" fill="#22355C" />
          <Limb d="M25-34V-102" color="#FFF" width={3} edge={1.8} />
          <circle cx={25} cy={-112} r={14} fill="var(--flame)" />
          <path d="M17-112h16" stroke="#FFF" strokeWidth={5} />
        </Person>
      </>
    ),
  },
  wardrobeRace: {
    back: 'harbour',
    outside: () => (
      <>
        {/* Second. */}
        <g transform="translate(176 122) scale(0.62)">
          <Ink width={3}>
            <path d="M-38-16h76c0 26-10 34-20 34h-36c-10 0-20-8-20-34z" fill="#F4F8FA" />
            <path d="M-44-17h88" strokeWidth={7} />
            <path d="M-44-17h88" stroke="#CFE3EE" strokeWidth={3} />
            <path d="M34-18v-14q0-6-8-6" stroke="#D9A33A" strokeWidth={5} />
          </Ink>
          <Person x={-4} y={-4} s={0.86} top="var(--orange)" arms="up" look="angry" />
        </g>
        <g className="bob">
          <Limb d="M48 142L16 178M88 144L64 182M128 144l-14 38" color="#C98C4E" width={5} edge={2.4} />
          <Ink width={3}>
            <path d="M6 180q8-6 16 2l-6 10q-8 0-12-4zM54 184q8-6 16 2l-6 10q-8 0-12-4zM104 184q8-6 16 2l-6 10q-8 0-12-4z" fill="#C98C4E" />
            <path d="M12 104l150-10 16 14-6 52-150 6-14-14z" fill="#8A4B22" />
            <path d="M12 104l150-10 16 14-152 8z" fill="#B46A34" />
            <path d="M26 116l152-8-6 52-150 6z" fill="#9C5828" />
            <path d="M98 112l-4 51" />
            <path d="M36 124l50-3-3 34-49 2zM108 120l56-3-4 34-54 3z" fill="#B46A34" strokeWidth={2.2} />
            <path d="M90 136v.1M104 135v.1" stroke="#D9A33A" strokeWidth={8} />
            {/* The rail's still in it, so they've put up a shirt. */}
            <path d="M88 104V28" strokeWidth={6} />
            <path d="M88 34l-22 8-10 20 12 6 6-6v34q18 6 34-2V58l8 4 10-10-16-16z" fill="#FFF" />
            <path d="M80 34l8 10 10-10" strokeWidth={2.4} />
          </Ink>
          <circle cx={92} cy={74} r={13} fill="var(--flame)" stroke={INK} strokeWidth={2.6} />
          <Words x={92} y={74} size={17} fill="#FFF" lines={['1']} />
        </g>
        <path d="M-10 168q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0" fill="none" stroke="#FFF" strokeWidth={4.5} strokeLinecap="round" opacity={0.9} />
      </>
    ),
  },
  librarians: {
    outside: () => (
      <>
        <Librarian x={54} y={198} s={1.85} look="flat" arms="hold" skin="#E8C9A8">
          <g transform="translate(0 -26)">
            <path d="M-15-11h30v24h-30z" fill="#A3213A" strokeWidth={2} />
            <path d="M-15-11h5v24h-5z" fill="#7A1730" strokeWidth={1.8} />
            <path d="M-6-5H11M-6 0h12" stroke="#FFE98A" strokeWidth={2} />
          </g>
        </Librarian>
        {/* They're not saying it. They're only holding the finger. */}
        <Librarian x={144} y={198} s={1.85} flip robe="#2F5080" look="flat" skin="#5FBFB2">
          <Limb d="M14-41q10 2 2-9" color="#2F5080" />
          <path d="M3-53q7-5 10 0t-6 6z" fill="#5FBFB2" strokeWidth={2.2} />
          <path d="M3-54v-7" strokeWidth={5.4} />
          <path d="M3-54v-7" stroke="#5FBFB2" strokeWidth={2.4} />
        </Librarian>
        <Paper x={100} y={36} s={1.2} turn={-7} w={66} h={34}>
          <path d="M-27-9H27M-27-3H14" strokeWidth={1.6} />
        </Paper>
        <At x={104} y={42} turn={-7}>
          <Ink width={3}>
            <path d="M-26-3h52v18h-52z" stroke="var(--flame-deep)" />
          </Ink>
          <Words x={0} y={6} size={15} fill="var(--flame-deep)" lines={['LATE']} />
        </At>
      </>
    ),
  },
  streetDoor: {
    outside: () => (
      <>
        <path className="glow" d="M54 30h92l18 160H36z" fill="#FFE98A" opacity={0.4} />
        <Ink width={3.2}>
          <path d="M46 186V42q54-34 108 0v144z" fill="#FFF3DC" />
          <path d="M58 186V56h84v130z" fill="#1D7472" />
          <path d="M62 50q38-24 76 0z" fill="#FFE98A" />
          <path d="M100 34v16M80 40l5 10M120 40l-5 10" strokeWidth={2.4} />
          <path d="M68 66h26v36H68zM106 66h26v36h-26zM68 134h26v42H68zM106 134h26v42h-26z" fill="#2A8F8C" strokeWidth={2.6} />
          <path d="M72 110h56v16H72z" fill={INK} />
          <path d="M68 107h64" stroke="#D9A33A" strokeWidth={5} />
          <path d="M132 118v.1" stroke="#D9A33A" strokeWidth={10} />
          <circle cx={100} cy={84} r={5} fill="#D9A33A" strokeWidth={2.2} />
        </Ink>
        {/* It's open. */}
        <g className="blink">
          <circle cx={90} cy={118} r={5.5} fill="#FFF" />
          <circle cx={110} cy={118} r={5.5} fill="#FFF" />
          <circle cx={91} cy={118.5} r={2.6} fill={INK} />
          <circle cx={111} cy={118.5} r={2.6} fill={INK} />
        </g>
        <Ink width={2.8}>
          <path d="M34 200l12-14h108l12 14z" fill="#B8864A" />
        </Ink>
        <Words x={100} y={193} size={11} lines={['WELCOME BACK']} />
        <Ink width={2.4}>
          <path d="M160 188v-18h14v18z" fill="#FFF" />
          <path d="M163 170v-7h8v7" fill="#CFE3EE" />
          <path d="M20 190l4-22h16l4 22z" fill="var(--orange)" />
        </Ink>
        <Puff width={2.4} fill="#3E9A6B" dots={[[26, 156, 8], [38, 156, 8], [32, 146, 9]]} />
      </>
    ),
  },
  roofCount: {
    outside: () => {
      const guest = (x: number, y: number, s: number, fill: string, hat?: ReactNode) => (
        <At x={x} y={y} s={s}>
          <Ink width={2.6 / s}>
            <path d="M-15 0c-6-26 4-36 15-36s21 10 15 36q-15 5-30 0z" fill={fill} />
            <g className="blink">
              <circle cx={-5.5} cy={-22} r={4.6} fill="#FFF" strokeWidth={1.8} />
              <circle cx={5.5} cy={-22} r={4.6} fill="#FFF" strokeWidth={1.8} />
              <path d="M-4-21v.1M7-21v.1" strokeWidth={4} />
            </g>
            <path d="M-3-12q3 2 6 0" strokeWidth={2} />
            {hat}
          </Ink>
        </At>
      );
      return (
        <>
          {guest(24, 74, 0.9, '#7C5FC0')}
          {guest(58, 62, 1, '#3E9A6B', <path d="M-11-35c-1-15 23-15 22 0zM-17-35h34" fill="var(--flame)" />)}
          {guest(92, 74, 0.86, '#E0824A')}
          <Ink width={3}>
            <path d="M-10 118L10 70h96l20 48z" fill="#2F5080" />
            <path d="M-10 118h136v90H-10z" fill="#F5ECD2" />
            <path d="M4 100h104M12 85h88" stroke="#1E3658" strokeWidth={2.6} />
            <path d="M16 136h26v30H16zM66 136h26v30H66z" fill="#FFCF4D" />
            <path d="M29 136v30M79 136v30" strokeWidth={2.2} />
          </Ink>
          <Limb d="M142 206L118 44M168 206L144 44" color="#C98C4E" width={4.5} edge={2.2} />
          <Ink width={2.4}>
            <path d="M121 64h26M125 88h26M129 112h26M133 136h26M137 160h26M141 184h26" stroke={INK} strokeWidth={6.5} />
            <path d="M121 64h26M125 88h26M129 112h26M133 136h26M137 160h26M141 184h26" stroke="#C98C4E" strokeWidth={2.6} />
          </Ink>
          <Person x={148} y={140} s={1.36} top="#1D7472" legs="#3A2A3A" arms="hold" look="calm" skin="#D79B6E">
            <path d="M-14-66c0-17 28-17 28 0zM-14-66h34" fill="#D9A33A" />
            <g transform="translate(-2 -26)">
              <path d="M-13-13h26v28h-26z" fill="#FFF" strokeWidth={2} />
              <path d="M-8-7v9M-4-7v9M0-7v9M4-7v9M-10 1L6-7M-8 7v5M-4 7v5" strokeWidth={1.7} />
            </g>
          </Person>
        </>
      );
    },
  },
  greenDuck: {
    outside: ({ light }) => (
      <>
        <Ink width={3.2}>
          <path d="M-20 250v-52q30-22 130-24t150 18v58z" fill={light === 'night' ? '#C98F0A' : 'var(--cab)'} />
          <path d="M40 214q10-26 26-38M180 216q-8-26-24-39" strokeWidth={2.6} />
        </Ink>
        <GreenDuck x={106} y={182} s={1.92} />
      </>
    ),
  },
  nothingToSee: {
    back: 'field',
    outside: ({ light }) => {
      const tones = DEEP[light];
      return (
        <>
          {/* It's a shoe. There's a leg in it. It goes up. */}
          <Ink width={3.6}>
            <path d="M70-20h70v128q32 6 52 22 12 10 10 28H56q-2-50 14-90z" fill="#7C5FC0" />
            <path d="M52 156h152v14H52z" fill="#3A2A5C" />
            <path d="M66 60h78" strokeWidth={4} />
            <path d="M66 46h78v16H66z" fill="#F4E8F0" />
            <path d="M108 86l30-8M110 100l32-8M116 114l32-10" stroke="#FFF" strokeWidth={5} />
          </Ink>
          {/* He's done as far as the ankle. */}
          <path d="M54-30h40l-2 18 6 12-8 16 6 18-8 14 6 18-10 14 4 20-8 16H50z" fill={tones.sky} />
          <path d="M50 100l30-8 6 20-6 20 4 16H46z" fill={tones.haze} />
          <path d="M66 26q10-6 18 0" fill="none" stroke="#FFF" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
          <Person x={42} y={200} s={1.42} top="#FFF" legs="#FFF" arms="wave" look="happy" skin="#EFB48D">
            <path d="M-14-66c0-14 28-14 28 0zM-18-66h36" fill="#FFF" />
            <Limb d="M25-70l8-18" color="#C98C4E" width={3.6} edge={2} />
            <path d="M22-100l24 8-4 11-24-8z" fill={tones.sky} />
            <path d="M-26-16h18v16h-18z" fill={tones.sky} />
            <path d="M-26-16q9-14 18 0" strokeWidth={2} />
          </Person>
        </>
      );
    },
  },
  lowTidePlumber: {
    back: 'harbour',
    outside: () => (
      <>
        <g fill="none" stroke="#BDEBFF" strokeWidth={5} strokeLinecap="round" className="hover">
          <path d="M172 150q-2-40-22-52M178 150q0-54 4-66M184 150q4-38 20-46" />
        </g>
        <Puff width={2.4} fill="#EDFBFF" dots={[[166, 158, 8], [180, 154, 10], [194, 158, 8]]} />
        <LowTider x={92} y={200} s={1.95} skin="#8E9BE0" fin="#FFC46B" top="#FFF3DC" legs="#C8553D" arms="wave" look="worried">
          <path d="M-14-22v-16h28v16q-14 6-28 0z" fill="#C8553D" />
          <path d="M-10-38l-2-9M10-38l2-9" stroke="#C8553D" strokeWidth={5} />
          <path d="M-6-34H6v9H-6z" fill="#E07A5E" strokeWidth={1.8} />
          <path d="M-2-35v-6M2-35v-8" stroke="var(--steel)" strokeWidth={2.4} />
          <Limb d="M25-72V-94" color="#C98C4E" width={3.4} edge={2} />
          <path d="M15-94c0-14 20-14 20 0z" fill="var(--flame)" />
        </LowTider>
        <Ink width={2.8}>
          <path d="M28 178q12-12 24 0" strokeWidth={4} />
          <path d="M18 178h44v20H18z" fill="var(--blue)" />
          <path d="M18 186h44M36 183h8v7h-8z" fill="#D9A33A" strokeWidth={2.2} />
        </Ink>
      </>
    ),
  },
  noSuchForm: {
    outside: () => (
      <>
        {/* Nothing. With a sheet on it. */}
        <Ink width={3}>
          <path d="M118 176c-4-40 2-78 12-96 2-26 20-36 34-26 12-14 34-4 34 18 14 20 18 62 16 104q-12 8-22 0-10 8-20 0-12 8-22 0-10 8-32 0z" fill="#E6E9E0" />
          <path d="M136 92q-6 40-4 74M160 66q4 46 0 100M186 84q8 40 6 80" stroke="#A9B4AC" strokeWidth={2.6} />
        </Ink>
        <Officer x={72} y={200} s={2} arms="hold" look="flat" skin="#8F5A3A">
          <path d="M-14-60c-5-24 33-24 28 0-1-8-5-11-14-11s-13 3-14 11z" fill="#241A2E" />
        </Officer>
        <Paper x={76} y={146} s={1.6} w={40} h={48} turn={-3}>
          <path d="M-14 13H14" strokeWidth={1.8} />
          <path d="M-14 9l4 5M-10 9l-4 5" stroke="var(--flame)" strokeWidth={2} />
        </Paper>
        <At x={76} y={140} turn={-3}>
          <Words x={0} y={-6} size={14.5} lines={['I HAVE', 'NOT', 'SEEN IT']} />
        </At>
      </>
    ),
  },
  swapTray: {
    outside: () => (
      <g transform="translate(0 -22)">
        <Person x={92} y={222} s={2.35} top="#7A2F63" legs="#3E3658" arms="hold" look="happy" skin="#D79B6E">
          <path d="M-15-56c-6-28 36-28 30 0-2-9-6-13-15-13s-13 4-15 13z" fill="#2F7A62" />
          <path d="M-15-70q15 8 30 0" stroke="var(--cab)" strokeWidth={4} />
          <circle cx={-15} cy={-53} r={2.6} fill="var(--cab)" strokeWidth={1.6} />
          <circle cx={15} cy={-53} r={2.6} fill="var(--cab)" strokeWidth={1.6} />
        </Person>
        <Ink width={3}>
          <path d="M46 116L32 160M138 116l14 44" stroke="#D9A33A" strokeWidth={4} />
          <path d="M14 158h156l-8 26H22z" fill="#B46A34" />
          <path d="M14 158h156" strokeWidth={6} />
          {/* A bit of weather. */}
          <path d="M28 156v-28q0-6 6-6h18q6 0 6 6v28z" fill="#CFF2F0" fillOpacity={0.9} />
          <path d="M32 122v-6h22v6" fill="#D9A33A" />
          <path d="M33 134c0-6 9-7 11-2 6-1 8 6 3 8H35c-4 0-5-4-2-6z" fill="#FFF" strokeWidth={2} />
          <path d="M37 145v4M43 146v4M49 145v4" stroke="#2F7FB0" strokeWidth={2.4} />
          {/* Somebody's second name. */}
          <path d="M70 156v-14h32v14z" fill="#FFF3DC" />
          <path d="M76 149h20" strokeWidth={2} />
          {/* A key to it. */}
          <path d="M112 150a6 6 0 1 1 12 0a6 6 0 1 1-12 0M124 150h20M137 150v6M143 150v6" strokeWidth={6} />
          <path d="M112 150a6 6 0 1 1 12 0a6 6 0 1 1-12 0M124 150h20M137 150v6M143 150v6" stroke="#D9A33A" strokeWidth={2.6} />
        </Ink>
        <Words x={86} y={149} size={9} lines={['NEIL']} />
        <Board x={92} y={194} post={0} w={86} h={20} size={14} lines={['SWAPS']} fill="var(--cab)" />
      </g>
    ),
  },
  inlandShip: {
    back: 'field',
    outside: () => (
      <>
        <ellipse cx={104} cy={192} rx={86} ry={9} fill={INK} opacity={0.24} />
        <Ink width={3.2}>
          <path d="M104 78V-20" strokeWidth={7} />
          <path d="M98-6q-46 18-54 72 30 8 54 2zM110-6q42 20 52 72-30 8-52 2z" fill="#FFF3DC" />
          <path d="M66 26q14-6 32-6M110 20q20 0 32 8M50 54q24 4 48 0M110 54q26 4 46 0" stroke="#D0C5A8" strokeWidth={2.6} />
          <path d="M14 96h180q-6 60-40 88-46 12-98 0-36-28-42-88z" fill="#7A3F22" />
          <path d="M14 96h180l-3 16H17z" fill="#D9A33A" />
          <path d="M104 112v78" strokeWidth={5} />
          <path d="M24 134q80 16 160 0M36 158q68 14 136 0" strokeWidth={2.4} />
          <path d="M58 130v.1M150 130v.1" stroke="#FFE98A" strokeWidth={13} />
        </Ink>
        <Person x={136} y={104} s={0.96} flip top="#22355C" legs="#22355C" arms="hips" look="angry" skin="#E8B08A">
          <path d="M-11-57c0 14 22 14 22 0-4 3-7 2-11 2s-7 1-11-2z" fill="#F4EFFA" />
          <path d="M-19-68q19-20 38 0-19 8-38 0z" fill="#22355C" />
          <path d="M-14-68q14 5 28 0" stroke="#D9A33A" strokeWidth={3} />
        </Person>
        <Board x={52} y={176} post={0} s={1} w={54} h={19} size={12} lines={['SORRY']} />
      </>
    ),
  },
  curtainPerson: {
    outside: () => (
      <>
        <Car x={38} y={150} s={0.78} color="var(--teal)" front />
        <Car x={170} y={146} s={0.72} color="var(--flame)" front />
        <At x={100} y={196} s={1.5}>
          {/* It's a nice print. They were in a dining room. */}
          <Limb d="M-14-44q-16-2-22-20" color="#E9A23B" width={9} />
          <Ink width={2.4}>
            <path d="M-22 0q4-26 8-48 14-8 28 0 4 22 8 48-6 4-9-2-5 5-9 0-4 5-8 0-5 5-9 0-3 6-9 2z" fill="#E9A23B" />
            <path d="M-9-44l-4 40M0-46v42M9-44l4 40" stroke="#B87318" strokeWidth={2.2} />
            <path d="M-14-47q14 8 28 0" stroke="#A3213A" strokeWidth={4.5} />
            <circle cx={0} cy={-62} r={14} fill="#E9A23B" />
            <path d="M-17-74h34" strokeWidth={6} />
            <path d="M-17-74h34" stroke="#D9A33A" strokeWidth={2.6} />
            <circle cx={-19} cy={-74} r={3.6} fill="#D9A33A" strokeWidth={2} />
            <circle cx={19} cy={-74} r={3.6} fill="#D9A33A" strokeWidth={2} />
            <circle cx={-5} cy={-62} r={3.2} fill="#FFF" strokeWidth={1.8} />
            <circle cx={5} cy={-62} r={3.2} fill="#FFF" strokeWidth={1.8} />
            <path d="M-5-62v.1M5-62v.1" strokeWidth={2.4} />
            <path d="M-4-54q4-3 8 0" strokeWidth={2.2} />
            <path d="M-40-78c0-5 4-7 7-4 4-3 8 0 7 4l-2 11h-9z" fill="#FFF" strokeWidth={2} />
          </Ink>
          <Limb d="M14-44q14 4 16 14" color="#E9A23B" width={9} />
        </At>
        <path d="M145 150q12 16 28 6t28 8 44-4 130 6" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M145 150q12 16 28 6t28 8 44-4 130 6" fill="none" stroke="#E9A23B" strokeWidth={3} strokeLinecap="round" />
      </>
    ),
  },
  endlessStairs: {
    outside: () => {
      const him = (x: number, y: number, s: number, flip?: boolean) => (
        <Person x={x} y={y} s={s} flip={flip} top="#C98C4E" legs="#3E3658" look={flip ? 'worried' : 'dead'} arms="shake" skin="#D79B6E">
          <path d="M-14-66c0-14 28-14 28 0z" fill="#5A2E1E" />
        </Person>
      );
      return (
        <>
          <Ink width={3}>
            <path d="M20 192v-20h20v-20h20v-20h20v-20h20V92h20v20h20v20h20v20h20v20h20v20z" fill="#CFE0D8" />
            <path d="M40 172v20M60 152v40M80 132v60M100 112v80M120 112v80M140 132v60M160 152v40M180 172v20" stroke="#8FB2AF" strokeWidth={2.4} />
            <path d="M20 172h20M40 152h20M60 132h20M80 112h20M100 92h20M120 112h20M140 132h20M160 152h20M180 172h20" strokeWidth={4.5} />
          </Ink>
          {him(30, 172, 0.9)}
          {him(110, 92, 0.9)}
          {him(171, 152, 0.9, true)}
          <path d="M64 58Q104-24 158 72" fill="none" stroke="#FFF" strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" />
          <path d="M148 66l11 9 3-14" fill="none" stroke="#FFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    },
  },
  changeForm: {
    outside: () => (
      <>
        <path className="glow" d="M52 60h100v130H52z" fill="#7FF0DC" opacity={0.45} />
        {/* Nearly ready. */}
        <Ink width={3}>
          <path d="M60 58C36 30 14 26 4 32c8 7 9 14 7 21 9 0 14 5 16 11 11-2 22 0 33 6zM144 58c24-28 46-32 56-26-8 7-9 14-7 21-9 0-14 5-16 11-11-2-22 0-33 6z" fill="#FF9C7A" />
          <path d="M44 194V56h118v138" strokeWidth={8} />
          <path d="M44 194V56h118v138" stroke="#D9A33A" strokeWidth={3.6} />
          <path d="M46 60h114v114q-10 8-19 0-10 8-19 0-10 8-19 0-10 8-19 0-10 8-19 0-10 8-19 0z" fill="#FFF3DC" />
        </Ink>
        <path d="M60 62v112M84 62v112M108 62v112M132 62v112" stroke="#1F7F86" strokeWidth={9} />
        <Ink width={3}>
          <path d="M38 58h130" strokeWidth={8} />
          <path d="M38 58h130" stroke="#D9A33A" strokeWidth={3.6} />
          {/* She's left it on the hook. */}
          <path d="M150 66l22 4 14 26-10 6-6-8 2 44h-28l4-46z" fill="#C8553D" />
          <path d="M160 70l-2 66" strokeWidth={2.2} />
        </Ink>
        <Board x={98} y={126} post={0} w={76} h={22} size={13} lines={['ONE MOMENT']} />
        <Paper x={44} y={156} s={1.5} turn={-8} w={34} h={42}>
          <path d="M-13-17h26v5h-26z" fill="#2F5080" strokeWidth={1.6} />
          <circle cx={-6} cy={-4} r={4.5} fill="#F1C7A6" strokeWidth={1.6} />
          <circle cx={7} cy={-4} r={4.5} fill="#5FC3BB" strokeWidth={1.6} />
          <path d="M-12 6h24M-12 11h16" strokeWidth={1.5} />
          <path d="M-12 17h24" stroke="var(--flame)" strokeWidth={1.8} />
        </Paper>
      </>
    ),
  },
  noStopping: {
    back: 'roundabout',
    outside: () => (
      <>
        {/* Round, and round, and round. */}
        <g fill="none" stroke={INK} strokeWidth={5} opacity={0.4}>
          <ellipse cx={108} cy={160} rx={128} ry={36} />
          <ellipse cx={108} cy={160} rx={138} ry={43} />
          <ellipse cx={108} cy={160} rx={121} ry={31} />
        </g>
        <At x={76} y={206} s={1.25}>
          <Limb d="M0 0v-60" color="var(--steel)" width={5} edge={2.4} />
          <Ink width={3}>
            <circle cx={0} cy={-92} r={36} fill="var(--flame)" />
            <circle cx={0} cy={-92} r={27} fill="#FFF" />
          </Ink>
          <Words x={0} y={-92} size={11} lines={['NO', 'STOPPING']} />
        </At>
        <At x={176} y={196} s={0.9}>
          <Limb d="M0 0v-40" color="var(--steel)" width={5} edge={2.4} />
          <Ink width={3}>
            <path d="M-30-68h60v28h-60z" fill="var(--blue)" />
            <path d="M-14-54a14 9 0 1 1 6 7M-13-42l4-6 7 3" stroke="#FFF" strokeWidth={4} />
          </Ink>
        </At>
      </>
    ),
  },
  fieldWork: {
    back: 'street',
    outside: () => (
      <>
        {/* Figure one. */}
        <Ink width={3}>
          <path d="M32 200l20-74M146 200l-20-74" stroke="#8A5A34" strokeWidth={7} />
          <path d="M14 18h146v124H14z" fill="#C98C4E" />
          <path d="M22 26h130v108H22z" fill="#2F5E4D" />
        </Ink>
        <g fill="none" stroke="#F4FFF0" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={82} cy={74} r={9} />
          <path d="M82 83v24M82 107l-9 18M82 107l9 18M82 90l-14 9M82 90l14-6M96 103V52M72 55q24-26 48 0-6-5-12 0-6-5-12 0-6-5-12 0-6-5-12 0zM96 103q0 7 6 5" />
          <path d="M126 82l-20-14M112 67l-7 0 2 7M52 122h12M59 117l6 5-6 5" stroke="#FFC94D" />
        </g>
        <Words x={130} y={92} size={16} fill="#FFC94D" lines={['WHY?']} />
        <Words x={38} y={118} size={13} fill="#FFC94D" lines={['ONLY', 'TWO']} />
        <Words x={46} y={42} size={15} fill="#F4FFF0" lines={['PEOPLE']} />
        {/* The class. He's brought his own water. */}
        <At x={190} y={168} s={0.92}>
          <Ink width={2.8}>
            <path d="M-22-50h44q13 14 13 28 0 20-19 24h-32q-19-4-19-24 0-14 13-28z" fill="#BDEBFF" />
            <path d="M-33-32q8-5 16 0t17 0 17 0 16 0q2 6 2 10 0 20-19 24h-32q-19-4-19-24 0-4 2-10z" fill="#5CC8F2" />
            <path d="M-26-50h52" strokeWidth={6} />
            <path d="M12-14q9-9 15-8-3 8 0 16-7 1-15-8z" fill="#FF8A1F" />
            <path d="M-19-14c4-13 26-13 32 0-6 13-28 13-32 0z" fill="#FF8A1F" />
            <circle cx={-9} cy={-16} r={2} fill={INK} stroke="none" />
            <path d="M-17-11q4 2 7 0" strokeWidth={2} />
            <path d="M-21-25L-4-32l17 6-17 7z" fill="#22355C" strokeWidth={2.4} />
            <path d="M13-26v8" stroke="var(--cab)" strokeWidth={2.6} />
          </Ink>
        </At>
      </>
    ),
  },
  bootKnock: {
    back: 'old',
    outside: () => (
      <>
        {/* She's got the form out already. She's only got to tick it. */}
        <At x={84} y={104} turn={-4}>
          <Ink width={3.2}>
            <path d="M-62-78H62V92H-62z" fill="#B46A34" />
            <path d="M-54-68H54V84H-54z" fill="#FFF" />
            <path d="M-22-86h44v16h-44z" fill="#C9D3D6" />
            <path d="M-46-22h17v17h-17zM-46 6h17v17h-17zM-46 34h17v17h-17z" fill="#FFF3DC" strokeWidth={2.8} />
            <path d="M-46-34H46" strokeWidth={2.2} />
          </Ink>
          <Words x={0} y={-51} size={19} lines={['A NOISE WAS']} />
          <g fill={INK} stroke="none" fontFamily="var(--display)" fontWeight={900} fontSize={17}>
            <text x={-20} y={-7}>THE WIND</text>
            <text x={-20} y={21}>A CAT</text>
            <text x={-20} y={49} fill="var(--flame)">OTHER</text>
          </g>
          <g fill={INK} stroke="none" fontFamily="var(--display)" fontWeight={700} fontSize={12} textAnchor="end">
            <text x={48} y={66} fill="var(--flame)">(SEE PAGES 2 TO 46)</text>
          </g>
        </At>
        {/* From behind you. */}
        <g className="hover">
          <g transform="rotate(8 188 132)">
            <g stroke={INK} strokeWidth={6} strokeLinejoin="round" fill="#FFF" fontFamily="var(--display)" fontWeight={900} fontSize={24} textAnchor="middle" paintOrder="stroke">
              <text x={186} y={124}>KNOCK</text>
              <text x={194} y={148}>KNOCK</text>
            </g>
          </g>
        </g>
      </>
    ),
  },
  shortWay: {
    back: 'roundabout',
    outside: () => (
      <>
        {/* Somebody's covered it up, to be on the safe side. */}
        <Limb d="M62 200V96" color="var(--steel)" width={6} edge={2.8} />
        <Ink width={3.2}>
          <rect x={4} y={18} width={118} height={90} rx={8} fill="#2F5080" />
          <rect x={10} y={24} width={106} height={78} rx={5} stroke="#FFF" strokeWidth={2.6} />
          <path d="M104 50H42M60 33L38 50l22 17" strokeWidth={14} />
          <path d="M104 50H42M60 33L38 50l22 17" stroke="#FFF" strokeWidth={8} />
          <path d="M22 74l80-4 1 22-80 3z" fill="#FFF3DC" strokeWidth={2.8} />
          <path d="M18 78l10-8M97 95l10-8" stroke="#EBCB6E" strokeWidth={7} />
        </Ink>
        <Words x={62} y={83} size={15} lines={['YOU KNOW']} />
        {/* It's on page eleven to forty. It's watching. */}
        <At x={146} y={196} s={0.88}>
          <Limb d="M-4 0v-46" color="#E5A33A" width={3} edge={2} />
          <Ink width={2.8}>
            <path d="M-26-42c4-20 24-30 38-24 14 7 14 22 2 27-12 5-28 4-40-3z" fill="#A9BCCB" />
            <path d="M-26-42c10 2 24-2 32-14" stroke="#5E7488" />
            <path d="M8-58c14-10 14-18 6-26-9-9-8-20 2-24" strokeWidth={13} />
            <path d="M8-58c14-10 14-18 6-26-9-9-8-20 2-24" stroke="#E6EEF2" strokeWidth={7.6} />
            <path d="M12-118c12-5 20 1 19 9-1 7-13 9-20 4-5-4-4-11 1-13z" fill="#E6EEF2" />
            <path d="M9-112l31 6-30 5z" fill="#E5A33A" transform="translate(20 0)" />
            <path d="M20-117q-12-5-24 1" strokeWidth={4} />
            <circle cx={22} cy={-111} r={2.1} fill={INK} stroke="none" />
            <path d="M18-115l7 1" strokeWidth={2.2} />
          </Ink>
        </At>
      </>
    ),
  },
  moonRope: {
    back: 'harbour',
    outside: () => (
      <>
        {/* In front of where it was, so that there's only the one. */}
        <g transform="translate(42 0)">
         <g className="bob">
          <Ink width={3.4}>
            <circle cx={104} cy={44} r={50} fill="#FFF6D4" />
          </Ink>
          <path d="M122-3a49 49 0 0 1 0 94 68 68 0 0 0 0-94z" fill="#EBDDA6" />
          <Ink width={3.2}>
            {/* It hasn't said no. */}
            <path className="blink" d="M86 48v7M116 48v7" strokeWidth={8} />
            <path d="M79 40q6-4 11-1M112 38q6-5 12 0" strokeWidth={3} />
            <ellipse cx={101} cy={70} rx={5} ry={6} fill="var(--maroon)" />
            <path d="M56 24q48 14 96 0" strokeWidth={10} />
            <path d="M56 24q48 14 96 0" stroke="#E2B877" strokeWidth={5.4} />
          </Ink>
         </g>
        </g>
        <Ink width={3}>
          <path d="M22 200v-54" stroke="#5A4630" strokeWidth={9} />
          <path d="M98 26L20 142q-3 12 9 12h176" strokeWidth={10} />
          <path d="M98 26L20 142q-3 12 9 12h176" stroke="#E2B877" strokeWidth={5.4} />
          {/* Joan did the bow. */}
          <path d="M98 25q-20-8-18-20 14-2 18 20zM98 25q-22 4-22 16 14 4 22-16z" fill="#E2B877" strokeWidth={2.8} />
        </Ink>
        <Person x={92} y={205} s={1.25} top="var(--pink)" legs="#5A4630" skin="#8F5A3A" arms="out" look="happy">
          <Puff width={2.4} fill="#E6E0EA" dots={[[-10, -70, 6], [0, -75, 7], [10, -70, 6], [13, -61, 5]]} />
        </Person>
        <LowTider x={138} y={205} s={1.25} top="var(--teal)" legs="#22355C" arms="out" look="happy" />
        <Person x={184} y={205} s={1.25} top="#C8553D" legs="#22355C" skin="#F1C7A6" arms="out" look="happy">
          <path d="M-14-65c0-17 28-17 28 0z" fill="#4E62C9" />
          <path d="M-15-65h30" stroke="#FFF1B0" strokeWidth={4} />
          <circle cx={0} cy={-80} r={4} fill="#FFF1B0" strokeWidth={2} />
        </Person>
      </>
    ),
  },
} satisfies Record<string, SceneArt>;

