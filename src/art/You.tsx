import { memo, type ReactNode } from 'react';
import type { BeardId, ClothesId, ColourId, CompanyId, ExtraId, Expression, Feeling, HairId, SkinId, You } from '../game/types.ts';
import { INK, Ink, Puff } from './kit.tsx';
import { Limb } from './props.tsx';

/**
 * The player's own face, on the same 120 × 120 board as the drivers. It's built in layers, so
 * any hair goes with any beard, and the day is drawn on top: bags, plasters, sweat.
 */

/** `shade` is for eyelids, bags and freckles. */
const SKIN: Record<SkinId, { tone: string; shade: string }> = {
  one: { tone: '#FBDCC4', shade: '#E5AC8E' },
  two: { tone: '#F3C09A', shade: '#D6946A' },
  three: { tone: '#DDA273', shade: '#B97C4E' },
  four: { tone: '#B97B4F', shade: '#925932' },
  five: { tone: '#8F5A3A', shade: '#6A3E27' },
  six: { tone: '#754A36', shade: '#4E2C1E' },
};

/** `dark` is for eyebrows, and for strands unless there's a `strand`. */
export const HAIR_PAINT: Record<ColourId, { hair: string; dark: string; strand?: string }> = {
  black: { hair: '#40384F', dark: '#1C1B2E', strand: '#756A92' },
  brown: { hair: '#66432F', dark: '#3F2618', strand: '#9A6B4E' },
  chestnut: { hair: '#A2592F', dark: '#6B3418' },
  ginger: { hair: '#F07C35', dark: '#B24A10' },
  blonde: { hair: '#F8D35E', dark: '#B98519' },
  grey: { hair: '#DADEE7', dark: '#7F8699' },
  pink: { hair: '#FF86B6', dark: '#C23A76' },
  blue: { hair: '#559FF2', dark: '#2159A8' },
};

/** What a headscarf, a turban or a hat is made of. It always goes with the clothes. */
const CLOTH: Record<ClothesId, { cloth: string; fold: string }> = {
  suit: { cloth: '#3DBB6C', fold: '#23824A' },
  hoodie: { cloth: '#35C9B0', fold: '#1D8F7C' },
  jumper: { cloth: '#E2543B', fold: '#A93420' },
  gown: { cloth: '#8CC4E8', fold: '#4F8FBB' },
  hivis: { cloth: '#FF7A2F', fold: '#C04F0C' },
  dinner: { cloth: '#6C5CE7', fold: '#4738B4' },
  stripes: { cloth: '#2F4E9E', fold: '#1B3170' },
  holiday: { cloth: '#FF8FB8', fold: '#CF4F80' },
  football: { cloth: '#FFC93C', fold: '#C48F0C' },
  pearls: { cloth: '#C65BD6', fold: '#8B31A0' },
};

interface Paint {
  tone: string;
  shade: string;
  hair: string;
  dark: string;
  strand: string;
  cloth: string;
  fold: string;
}

/* Clothes */

const SHOULDERS = 'M8 124c1-24 20-30 52-30s51 6 52 30z';

/** What a company puts its favourite in: a jacket in its paint, a shirt, a tie and a brass button. */
const Jacket = ({ company }: { company: CompanyId }) => (
  <>
    <path d={SHOULDERS} style={{ fill: `var(--livery-${company})` }} />
    <path d="M43 94l17 26 17-26-6-5H49z" fill="#fff" />
    <path d="M60 103l-5.5 5 3 14h5l3-14z" fill="#FFC93C" strokeWidth={2.8} />
    <path d="M45 93l-13 9 11 5-3 6 19 11M75 93l13 9-11 5 3 6-19 11" style={{ fill: `var(--livery-${company})` }} strokeWidth={3} />
    <circle cx={90} cy={111} r={4} fill="#FFD60A" strokeWidth={2.2} />
  </>
);

const flower = (x: number, y: number, fill: string, r = 4) => (
  <g key={`${x}-${y}`} stroke="none">
    {[0, 72, 144, 216, 288].map((turn) => (
      <circle key={turn} cx={x} cy={y - r} r={r * 0.8} fill={fill} transform={`rotate(${turn} ${x} ${y})`} />
    ))}
    <circle cx={x} cy={y} r={r * 0.6} fill="#FFF3B0" />
  </g>
);

const CLOTHES: Record<ClothesId, (paint: Paint) => ReactNode> = {
  suit: () => (
    <>
      <path d={SHOULDERS} fill="#3F4F86" />
      <path d="M43 95l17 24 17-24-6-5H49z" fill="#fff" />
      <path d="M60 103l-5.5 5 3 14h5l3-14z" fill="#3DBB6C" strokeWidth={2.8} />
      <path d="M43 94l-6 8 8 4-1 5 12 14M77 94l6 8-8 4 1 5-12 14" strokeWidth={3} />
    </>
  ),
  hoodie: () => (
    <>
      <path d="M29 100c4-16 58-16 62 0l-14 16H43z" fill="#1D8F7C" />
      <path d={SHOULDERS} fill="#35C9B0" />
      <path d="M36 95c8 16 40 16 48 0 4 3 5 7 4 10-12 14-44 14-56 0-1-3 0-7 4-10z" fill="#2BB39C" />
      <path d="M50 110v12M70 110v9" stroke="#fff" strokeWidth={3.4} />
    </>
  ),
  jumper: () => (
    <>
      <path d={SHOULDERS} fill="#E2543B" />
      <path d="M44 92c6 10 26 10 32 0l4 6c-8 14-32 14-40 0z" fill="#A93420" />
      <path d="M14 117l8-8 8 8 8-8 8 8 7-6 7 6 7-6 7 6 8-8 8 8 8-8 8 8" stroke="#FFF3E0" strokeWidth={3.6} />
      <path d="M21 119.5v.01M99 119.5v.01" stroke="#FFC93C" strokeWidth={4.5} />
    </>
  ),
  gown: () => (
    <>
      <path d={SHOULDERS} fill="#8CC4E8" />
      <path d="M46 92h28L62 122h-4z" fill="#FFF7E8" />
      <path d="M52 97v13M60 98v20M68 97v13" stroke="#E2543B" strokeWidth={2.6} />
      <path d="M43 90c-6 4-9 9-8 14l22 20h8l20-20c1-5-2-10-8-14L62 120h-4z" fill="#5FA2CF" />
    </>
  ),
  hivis: () => (
    <>
      <path d={SHOULDERS} fill="#39405E" />
      <path d="M27 98l15-4 18 24 18-24 15 4 3 26H24z" fill="#DDF23A" />
      <path d="M33 97l5 27M87 97l-5 27" stroke="#8E95A8" strokeWidth={8} />
      <path d="M33 97l5 27M87 97l-5 27" stroke="#F5F7FA" strokeWidth={4.6} />
      <path d="M46 92l14 18 14-18z" fill="#39405E" />
    </>
  ),
  dinner: () => (
    <>
      <path d={SHOULDERS} fill="#2E2A40" />
      <path d="M42 95l18 29 18-29-7-6H49z" fill="#fff" />
      <path d="M42 94c-6 8-2 20 14 30M78 94c6 8 2 20-14 30" stroke="#5A5478" strokeWidth={4} />
      <path d="M60 103l-13-7v14zM60 103l13-7v14z" fill="#6C5CE7" strokeWidth={3} />
      <circle cx={60} cy={103} r={3} fill="#6C5CE7" strokeWidth={2.6} />
    </>
  ),
  stripes: () => (
    <>
      <path d={SHOULDERS} fill="#fff" />
      <path d="M17 107q43-12 86 0M11 117q49-13 98 0" stroke="#2F4E9E" strokeWidth={5} />
      <path d="M40 94q20 16 40 0l-4-5H44z" fill="#fff" />
      <path d="M40 94q20 16 40 0" />
      <path d={SHOULDERS} />
    </>
  ),
  holiday: ({ tone }) => (
    <>
      <path d={SHOULDERS} fill="#17A8A0" />
      {flower(26, 111, '#FF8FB8')}
      {flower(94, 111, '#FFC93C')}
      {flower(42, 118, '#fff', 3.4)}
      {flower(80, 119, '#FF8FB8', 3.4)}
      <path d="M46 90h28L60 116z" fill={tone} />
      <path d="M45 89L34 98l18 12 8 6-3-10zM75 89l11 9-18 12-8 6 3-10z" fill="#2BC4BB" />
    </>
  ),
  football: () => (
    <>
      <path d={SHOULDERS} fill="#FFC93C" />
      <path d="M33 97v27M87 97v27" stroke="#2F6BFF" strokeWidth={7} />
      <path d="M44 92l16 15 16-15-3-4H47z" fill="#2F6BFF" />
      <path d="M57 112l5-2v13" strokeWidth={4.6} />
      <path d={SHOULDERS} />
    </>
  ),
  pearls: ({ tone }) => (
    <>
      <path d={SHOULDERS} fill={tone} />
      <path d="M26 124c0-10 4-16 10-20 6 10 42 10 48 0 6 4 10 10 10 20z" fill="#C65BD6" />
      <path d="M36 104l-3-9M84 104l3-9" stroke="#C65BD6" strokeWidth={5} />
      <g fill="#fff" strokeWidth={2.2}>
        {[[42, 95], [49, 101.5], [57, 104.5], [65, 104.3], [73, 100.8], [79, 94.5]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={4} />
        ))}
      </g>
    </>
  ),
};

/* Hair, and what people wear instead of it */

interface Hair {
  back?: (paint: Paint) => ReactNode;
  front?: (paint: Paint) => ReactNode;
  /** Where strands come loose from as the day goes on. Leave out when nothing can. */
  loose?: readonly [number, number];
  hidesEars?: boolean;
  /** Needs a step back to fit in a small picture. */
  big?: boolean;
}

const HAIR: Record<HairId, Hair> = {
  crop: {
    loose: [62, 20],
    front: ({ hair, strand }) => (
      <>
        <path d="M31 60C22 32 38 17 60 17s38 15 29 43c-3-5-5-12-6-20-15 3-31 3-46 0-1 8-3 15-6 20z" fill={hair} />
        <path d="M43 28q7-5 15-5M70 25q5 2 8 6" stroke={strand} strokeWidth={2.6} />
      </>
    ),
  },
  quiff: {
    loose: [76, 12],
    front: ({ hair, strand }) => (
      <>
        <path d="M31 60c-7-16-5-29 5-36C42 9 72 3 85 14c9 4 10 13 7 21 1 9 0 17-3 25-3-4-5-9-6-15-16 1-32-3-40-10 0 10-6 19-12 25z" fill={hair} />
        <path d="M45 30c5-10 17-16 32-14M57 36c6-6 15-10 26-10" stroke={strand} strokeWidth={2.6} />
      </>
    ),
  },
  curls: {
    loose: [62, 13],
    front: ({ hair, strand }) => (
      <>
        <Puff
          fill={hair}
          dots={[
            [32, 54, 7], [29, 42, 9], [35, 30, 10], [46, 21, 10.5], [60, 17, 11], [74, 21, 10.5], [85, 30, 10], [91, 42, 9], [88, 54, 7],
            [45, 36, 8], [59, 32, 9], [74, 36, 8],
          ]}
        />
        <path d="M42 24q4-4 8-1M66 20q5-2 8 2M55 31q4-3 8 0" stroke={strand} strokeWidth={2.4} />
      </>
    ),
  },
  afro: {
    big: true,
    loose: [38, 10],
    back: ({ hair }) => (
      <Puff
        fill={hair}
        dots={[
          [24, 68, 11], [17, 54, 13], [18, 37, 14], [28, 22, 14], [43, 12, 14], [60, 9, 14], [77, 12, 14], [92, 22, 14], [102, 37, 14], [103, 54, 13],
          [96, 68, 11], [60, 40, 36],
        ]}
      />
    ),
    front: ({ hair, strand }) => (
      <>
        <path d="M31 62c-3-24 4-38 29-38s32 14 29 38c-3-16-10-23-29-23s-26 7-29 23z" fill={hair} stroke="none" />
        <path d="M31.5 62c2-16 9.5-23 28.5-23s26.5 7 28.5 23" />
        <path d="M27 32q3-5 8-6M56 15q5-2 9 0M90 33q3 3 3 8" stroke={strand} strokeWidth={2.6} />
      </>
    ),
  },
  locs: {
    loose: [64, 18],
    hidesEars: true,
    back: ({ hair, strand }) => (
      <>
        {['M38 28C20 40 22 70 16 98', 'M42 26C26 44 30 76 25 106', 'M82 28c18 12 16 42 22 70', 'M78 26c16 18 12 50 17 80'].map((d) => (
          <g key={d}>
            <Limb d={d} color={hair} width={8} edge={3} />
            <path d={d} stroke={strand} strokeWidth={5} strokeDasharray="1 8" />
          </g>
        ))}
      </>
    ),
    front: ({ hair, strand }) => (
      <>
        <path d="M32 58c-7-26 6-41 28-41s35 15 28 41c-3-5-5-9-6-14-14-6-30-6-44 0-1 5-3 9-6 14z" fill={hair} />
        <path d="M60 18v20M48 21c-2 6-4 12-4 19M72 21c2 6 4 12 4 19M38 30c-2 5-3 9-3 14M82 30c2 5 3 9 3 14" stroke={strand} strokeWidth={2.6} />
        {['M34 46C28 58 32 72 28 86', 'M86 46c6 12 2 26 6 40'].map((d) => (
          <g key={d}>
            <Limb d={d} color={hair} width={7} edge={3} />
            <path d={d} stroke={strand} strokeWidth={4.5} strokeDasharray="1 8" />
          </g>
        ))}
        <path d="M25.5 79l7 1M88 79.5l7-1" stroke="#FFC93C" strokeWidth={4.5} />
      </>
    ),
  },
  bob: {
    loose: [60, 17],
    hidesEars: true,
    back: ({ hair }) => <path d="M22 90c-7-42 4-74 38-74s45 32 38 74c-8 6-16 5-22 1H44c-6 4-14 5-22-1z" fill={hair} />,
    front: ({ hair, strand }) => (
      <>
        <path d="M34 78c-14-40 2-61 26-61s40 21 26 61c-3-10-3-24-5-32-14 3-28 3-42 0-2 8-2 22-5 32z" fill={hair} />
        <path d="M50 22c-3 8-4 14-4 22M62 20c1 8 1 16 0 26M73 23c2 7 3 13 3 20" stroke={strand} strokeWidth={2.4} />
      </>
    ),
  },
  long: {
    loose: [66, 17],
    hidesEars: true,
    back: ({ hair }) => <path d="M14 124c4-24 0-38 4-64 4-28 18-45 42-45s38 17 42 45c4 26 0 40 4 64z" fill={hair} />,
    front: ({ hair, strand }) => (
      <>
        <path d="M60 18c-22 0-33 16-31 44 0 24 3 42-7 62h12c6-18 3-44 2-68 11-5 19-15 24-29 5 14 13 24 24 29-1 24-4 50 2 68h12c-10-20-7-38-7-62 2-28-9-44-31-44z" fill={hair} />
        <path d="M60 19v7M34 44c-2 20 1 42-3 62M86 44c2 20-1 42 3 62" stroke={strand} strokeWidth={2.4} />
      </>
    ),
  },
  bun: {
    big: true,
    loose: [70, 23],
    back: ({ hair, strand }) => (
      <>
        <g transform="rotate(-24 60 12)">
          <path d="M34 9h48v6H34z" fill="#FFC93C" strokeWidth={2.6} />
          <path d="M34 9l-8 3 8 3z" fill="#F7E3C6" strokeWidth={2.6} />
          <path d="M82 9h5v6h-5z" fill="#FF8FB8" strokeWidth={2.6} />
        </g>
        <circle cx={60} cy={13} r={12} fill={hair} />
        <path d="M53 15c0-8 13-8 13-1 0 5-8 5-8 1" stroke={strand} strokeWidth={2.4} />
      </>
    ),
    front: ({ hair, strand }) => (
      <>
        <path d="M31 60c-7-26 7-38 29-38s36 12 29 38c-2-12-12-21-29-21s-27 9-29 21z" fill={hair} />
        <path d="M60 24v13M47 27c-4 3-7 8-9 14M73 27c4 3 7 8 9 14" stroke={strand} strokeWidth={2.4} />
      </>
    ),
  },
  bunches: {
    loose: [62, 19],
    back: ({ hair, strand }) => (
      <>
        <path d="M26 54C8 50 2 70 8 92c10 4 18-4 20-16z" fill={hair} />
        <path d="M94 46c18-6 26 14 20 36-10 4-20-4-22-16z" fill={hair} />
        <path d="M14 66c-2 6-2 12-1 18M107 58c2 6 1 12 0 17" stroke={strand} strokeWidth={2.4} />
      </>
    ),
    front: ({ hair, strand, cloth }) => (
      <>
        <path d="M60 19c-23 0-36 14-30 39 4-2 6-5 7-10 11-3 19-10 23-19 4 9 12 16 23 19 1 5 3 8 7 10 6-25-7-39-30-39z" fill={hair} />
        <path d="M60 20v9M42 28c-3 3-5 7-6 12M78 28c3 3 5 7 6 12" stroke={strand} strokeWidth={2.4} />
        <circle cx={27} cy={57} r={5.5} fill={cloth} strokeWidth={3} />
        <circle cx={93} cy={50} r={5.5} fill={cloth} strokeWidth={3} />
      </>
    ),
  },
  mohawk: {
    big: true,
    back: ({ hair, strand }) => (
      <>
        <path d="M43 42L31 20l12 5-2-20 12 13L60 0l7 18L79 5l-2 20 12-5-12 22z" fill={hair} />
        <path d="M50 34l-3-13M60 34V15M70 34l3-13" stroke={strand} strokeWidth={2.6} />
      </>
    ),
    front: ({ hair, dark }) => (
      <>
        <path d="M33 56c0-12 5-20 12-24l3 8c-6 4-9 8-11 16zM87 56c0-12-5-20-12-24l-3 8c6 4 9 8 11 16z" fill={dark} stroke="none" opacity={0.3} />
        <path d="M46 34c2 7 26 7 28 0-6-5-22-5-28 0z" fill={hair} />
      </>
    ),
  },
  combover: {
    loose: [44, 25],
    back: ({ hair }) => <Puff fill={hair} dots={[[29, 68, 6], [27, 58, 7], [29, 48, 6.5], [91, 68, 6], [93, 58, 7], [91, 48, 6.5]]} />,
    front: ({ hair }) => (
      <>
        {['M33 45C40 26 66 20 85 40', 'M34 50c9-16 32-21 52-4', 'M35 40c8-16 30-22 46-9'].map((d) => (
          <Limb key={d} d={d} color={hair} width={2.8} edge={1.7} />
        ))}
      </>
    ),
  },
  bald: {
    front: () => <path d="M43 42q5-7 13-8" stroke="#fff" strokeWidth={4.5} opacity={0.75} />,
  },
  scarf: {
    hidesEars: true,
    back: ({ fold }) => <path d="M20 122c6-20 4-40 4-60h72c0 20-2 40 4 60z" fill={fold} />,
    front: ({ cloth, fold }) => (
      <>
        <path
          d="M60 13c-30 0-39 22-39 47 0 22 3 38-1 60 16 8 64 8 80 0-4-22-1-38-1-60 0-25-9-47-39-47zM60 34c18 0 25.5 12 25.5 28 0 20-10 33.5-25.5 33.5S34.5 82 34.5 62c0-16 7.5-28 25.5-28z"
          fill={cloth}
          fillRule="evenodd"
        />
        <path d="M32 90c10 18 44 20 58 2M27 106c20 14 48 10 66-6M40 24c5-4 12-5 19-5" stroke={fold} strokeWidth={3} />
      </>
    ),
  },
  turban: {
    front: ({ cloth, fold }) => (
      <>
        <path d="M27 52C15 24 34 7 60 7s45 17 33 45c-9-10-20-13-33-13s-24 3-33 13z" fill={cloth} />
        <path d="M60 39c-9-9-22-12-36-6M60 39C58 24 46 15 32 17M60 39c9-9 22-12 36-6M60 39c2-15 14-24 28-22M60 39c-1-12-4-22-9-31" stroke={fold} strokeWidth={2.8} />
        <path d="M52 40l8-8 8 8c-5-1.5-11-1.5-16 0z" fill="#fff" strokeWidth={2.8} />
      </>
    ),
  },
  bobble: {
    big: true,
    front: ({ cloth, fold }) => (
      <>
        <Puff fill="#fff" width={3} dots={[[54, 9, 6], [61, 5, 6], [67, 10, 6], [60, 13, 6]]} />
        <path d="M31 46c-3-22 9-31 29-31s32 9 29 31z" fill={cloth} />
        <path d="M44 20c-4 6-5 12-5 18M60 16v22M76 20c4 6 5 12 5 18" stroke={fold} strokeWidth={3} />
        <rect x={27} y={36} width={66} height={14} rx={7} fill="#fff" />
        <path d="M37 40v6M46.5 40v6M56 40v6M65.5 40v6M75 40v6M84 40v6" stroke={fold} strokeWidth={2.8} />
      </>
    ),
  },
};

/** Strands that have given up, one for each stage of the day. */
const STRANDS = ['M0 5c-3-9 2-14 9-14', 'M-9 7c-3-8-9-10-15-9', 'M9 7c3-7 9-9 15-7', 'M-3 5c-6-6-3-14-9-19'] as const;

const Strands = ({ at: [x, y], paint, n }: { at: readonly [number, number]; paint: Paint; n: number }) => (
  <g transform={`translate(${x} ${y})`} className="you-strands">
    {STRANDS.slice(0, n).map((d) => (
      <Limb key={d} d={d} color={paint.hair} width={2.8} edge={2} />
    ))}
  </g>
);

/* Beards */

const BEARD: Record<BeardId, ((paint: Paint) => ReactNode) | null> = {
  none: null,
  stubble: ({ dark }) => (
    <path d="M33 66c0 19 10 30 27 30s27-11 27-30c-3 8-8 11-14 9-8-3-18-3-26 0-6 2-11-1-14-9z" fill={dark} stroke="none" opacity={0.26} />
  ),
  moustache: ({ hair }) => <path d="M60 74c-5-6-17-4-24 5-2 3 0 5 3 4 8-1 16-1 21-4 5 3 13 3 21 4 3 1 5-1 3-4-7-9-19-11-24-5z" fill={hair} />,
  goatee: ({ hair }) => <path d="M47 77c-2 14 4 25 13 25s15-11 13-25c-3 2-5 1-6-2-4-3-10-3-14 0-1 3-3 4-6 2z" fill={hair} />,
  beard: ({ hair, strand }) => (
    <>
      <path d="M31.5 60c-2 27 9 44 28.5 44s30.5-17 28.5-44c-3 10-7 15-13 14-8-5-23-5-31 0-6 1-10-4-13-14z" fill={hair} />
      <path d="M45 94q3 4 7 5M75 93q-3 4-7 6" stroke={strand} strokeWidth={2.4} />
    </>
  ),
  wizard: ({ hair, strand }) => (
    <>
      <path d="M31.5 60c-4 20-2 40 6 52 4 6 12 8 16 16 8-4 24-4 30-16 7-14 8-32 5-52-3 10-7 15-13 14-8-5-23-5-31 0-6 1-10-4-13-14z" fill={hair} />
      <path d="M44 96c1 8 4 14 8 19M60 98v18M76 96c-1 8-3 13-7 18" stroke={strand} strokeWidth={2.4} />
    </>
  ),
};

/* The face */

const EYES = [47.5, 72.5] as const;
const LINE = 62;

type Lids = readonly [left: number, right: number];

/** The part of an eye above (or below) a level, as a share of its height. */
function lid(x: number, y: number, r: number, share: number, below = false): string {
  const level = below ? y + r - 2 * r * share : y - r + 2 * r * share;
  const half = Math.sqrt(Math.max(0, r * r - (level - y) ** 2));
  return `M${x - half} ${level}A${r} ${r} 0 ${share > 0.5 ? 1 : 0} ${below ? 0 : 1} ${x + half} ${level}z`;
}

interface EyeProps {
  r?: number;
  pupil?: number;
  /** Where they're looking, `around` to let them wander, or `over` the top and down the other side. */
  at?: readonly [number, number] | 'around' | 'over';
  lids?: Lids;
  /** Degrees. Positive droops at the outside, negative scowls. */
  tilt?: number;
  /** Cheeks pushing up from below. */
  low?: number;
  shiny?: boolean;
  paint: Paint;
}

function OpenEyes({ r = 7.8, pupil = 4.3, at = 'around', lids = [0, 0], tilt = 0, low = 0, shiny, paint }: EyeProps) {
  const [dx, dy] = typeof at === 'string' ? [0, 0] : at;
  return (
    <>
      {EYES.map((x) => (
        <circle key={x} cx={x} cy={LINE} r={r} fill="#fff" strokeWidth={3} />
      ))}
      <g className={at === 'around' ? 'you-look' : at === 'over' ? 'you-roll' : undefined} stroke="none">
        {EYES.map((x) => (
          <g key={x}>
            <circle cx={x + dx} cy={LINE + dy} r={pupil} fill={INK} />
            {shiny && (
              <g fill="#fff">
                <circle cx={x + dx + pupil * 0.35} cy={LINE + dy + pupil * 0.4} r={pupil * 0.22} />
                <circle cx={x + dx - pupil * 0.3} cy={LINE + dy - pupil * 0.35} r={pupil * 0.4} />
              </g>
            )}
          </g>
        ))}
      </g>
      {EYES.map((x, i) => {
        const share = lids[i] ?? 0;
        return (
          <g key={x} strokeWidth={3} fill={paint.shade}>
            {share > 0 && <path d={lid(x, LINE, r, share)} transform={`rotate(${i === 0 ? -tilt : tilt} ${x} ${LINE})`} />}
            {low > 0 && <path d={lid(x, LINE, r, low, true)} fill={paint.tone} />}
          </g>
        );
      })}
    </>
  );
}

const BROWS = {
  rest: ['M38 50q8-6 17-2', 'M82 50q-8-6-17-2'],
  low: ['M38 52q8-3 17-1', 'M82 52q-8-3-17-1'],
  up: ['M38 44q8-7 17-3', 'M82 44q-8-7-17-3'],
  worried: ['M37 51q8-1 18-8', 'M83 51q-8-1-18-8'],
  angry: ['M37 44q10 2 18 8', 'M83 44q-10 2-18 8'],
  one: ['M38 51q8-2 17 0', 'M82 42q-9-8-18-1'],
} as const;

const MOUTHS = {
  smile: <path d="M50 80q10 9 20 0" />,
  flat: <path d="M51 83h18" />,
  droop: <path d="M51 85q9-6 18 0" />,
  skew: <path d="M50 85q5-5 10-2t10-3" />,
  pout: <path d="M51 86q10-8 20-2" />,
  wobble: <path d="M47 84q4.3-5 8.6 0t8.6 0 8.6 0" />,
  small: <ellipse cx={60} cy={84} rx={4.5} ry={5.5} fill="#8E2437" strokeWidth={3} />,
  laugh: (
    <>
      <path d="M45 77h30q-1 16-15 16T45 77z" fill="#8E2437" />
      <path d="M52 90q8-6 16 0-3 3-8 3t-8-3z" fill="#FF7E86" stroke="none" />
      <path d="M45 77h30q-1 16-15 16T45 77z" />
    </>
  ),
  grin: (
    <>
      <path d="M38 74q22 8 44 0c0 13-9 20-22 20s-22-7-22-20z" fill="#fff" />
      <path d="M46 77v11M53 78.5V93M60 79v15M67 78.5V93M74 77v11M40 83q20 7 40 0" strokeWidth={2.2} />
    </>
  ),
  teeth: (
    <>
      <path d="M46 78h28q5 0 5 6t-5 6H46q-5 0-5-6t5-6z" fill="#fff" />
      <path d="M47.5 78v12M54 78v12M60 78v12M66 78v12M72.5 78v12M41 84h38" strokeWidth={2.2} />
    </>
  ),
  shout: (
    <>
      <path d="M60 74c9 0 13 5 12 12s-5 9-12 9-11-2-12-9 3-12 12-12z" fill="#8E2437" />
      <path d="M52 91q8-5 16 0-3 4-8 4t-8-4z" fill="#FF7E86" stroke="none" />
      <path d="M53 76.5q7-3 14 0l-1.5 3.5h-11z" fill="#fff" stroke="none" />
      <path d="M60 74c9 0 13 5 12 12s-5 9-12 9-11-2-12-9 3-12 12-12z" />
    </>
  ),
  pant: (
    <>
      <path d="M48 78h24q0 11-12 11T48 78z" fill="#8E2437" />
      <path className="you-tongue" d="M54.5 84h11v8.5a5.5 5.5 0 0 1-11 0z" fill="#FF7E86" strokeWidth={3} />
    </>
  ),
  dead: (
    <>
      <path d="M49 84h22" />
      <path d="M61 84h9v6.5a4.5 4.5 0 0 1-9 0z" fill="#FF7E86" strokeWidth={3} />
    </>
  ),
} as const;

interface Pose {
  eyes: Omit<EyeProps, 'paint'> | 'arcs' | 'shut' | 'wink' | 'squeeze' | 'crosses' | 'golden';
  brows: keyof typeof BROWS;
  mouth: keyof typeof MOUTHS;
}

const POSES: Record<Expression, Pose> = {
  fine: { eyes: {}, brows: 'rest', mouth: 'smile' },
  glad: { eyes: 'arcs', brows: 'rest', mouth: 'laugh' },
  grin: { eyes: { at: 'around', tilt: -16, lids: [0.26, 0.26], low: 0.16 }, brows: 'angry', mouth: 'grin' },
  sour: { eyes: { at: [-3.4, 1], lids: [0.36, 0.36] }, brows: 'low', mouth: 'pout' },
  wary: { eyes: { at: [-2.6, 2.2], lids: [0.3, 0] }, brows: 'one', mouth: 'flat' },
  plead: { eyes: { r: 9.6, pupil: 6.4, at: [0, 0], shiny: true }, brows: 'worried', mouth: 'wobble' },
  cross: { eyes: { at: [0, 1], tilt: -18, lids: [0.34, 0.34] }, brows: 'angry', mouth: 'pout' },
  gasp: { eyes: { r: 9.6, pupil: 3, at: [0, 0] }, brows: 'up', mouth: 'small' },
  wince: { eyes: 'squeeze', brows: 'worried', mouth: 'teeth' },
  ouch: { eyes: { r: 10.4, pupil: 2, at: [0, 0] }, brows: 'worried', mouth: 'shout' },
  tense: { eyes: { pupil: 3 }, brows: 'worried', mouth: 'wobble' },
  panic: { eyes: { r: 10, pupil: 2.2 }, brows: 'worried', mouth: 'teeth' },
  calm: { eyes: 'shut', brows: 'up', mouth: 'smile' },
  out: { eyes: 'crosses', brows: 'low', mouth: 'dead' },
  golden: { eyes: 'golden', brows: 'angry', mouth: 'grin' },
  behind: { eyes: { r: 8.8, pupil: 3.4, at: [-4.6, 0.6] }, brows: 'worried', mouth: 'small' },
  look: { eyes: { r: 8.6, pupil: 4.6, at: [0, 0] }, brows: 'up', mouth: 'smile' },
  blink: { eyes: 'shut', brows: 'rest', mouth: 'smile' },
  wink: { eyes: 'wink', brows: 'one', mouth: 'smile' },
  huh: { eyes: { r: 8.4, pupil: 3.8, at: [2.6, -2.6], lids: [0.22, 0] }, brows: 'one', mouth: 'skew' },
  rolls: { eyes: { r: 8.8, pupil: 4, at: 'over' }, brows: 'up', mouth: 'pout' },
};

/** How far a tired eyelid comes down. By the end the two of them have stopped agreeing. */
const TIRED: readonly Lids[] = [[0.25, 0.25], [0.3, 0.3], [0.38, 0.38], [0.48, 0.48], [0.66, 0.42]];

/** A resting face goes downhill with the day. Reactions don't: there's always energy for those. */
const RESTING: readonly (keyof typeof MOUTHS)[] = ['smile', 'smile', 'flat', 'droop', 'pant'];

const CORNERS = EYES.map((x, i) => ({ x, side: i === 0 ? 1 : -1 }));

function Eyes({ pose, paint }: { pose: Pose; paint: Paint }) {
  switch (pose.eyes) {
    case 'arcs':
      return <path d="M39 65q8.5-13 17 0M64 65q8.5-13 17 0" strokeWidth={4} />;
    case 'shut':
      return <path d="M39 61q8.5 8 17 0M64 61q8.5 8 17 0" strokeWidth={4} />;
    case 'wink':
      return (
        <>
          <path d="M39 65q8.5-11 17 0" strokeWidth={4} />
          <circle cx={EYES[1]} cy={LINE} r={8.4} fill="#fff" strokeWidth={3} />
          <circle cx={EYES[1] - 0.8} cy={LINE} r={4.5} fill={INK} stroke="none" />
        </>
      );
    case 'squeeze':
      return <path d="M40 55l14 7-14 7M80 55l-14 7 14 7" strokeWidth={4} />;
    case 'crosses':
      return (
        <>
          {CORNERS.map(({ x }) => (
            <path key={x} d={`M${x - 6} ${LINE - 6}l12 12M${x + 6} ${LINE - 6}l-12 12`} strokeWidth={4.5} />
          ))}
        </>
      );
    case 'golden':
      return (
        <>
          {CORNERS.map(({ x }) => (
            <g key={x}>
              <circle className="glow" cx={x} cy={LINE} r={14} fill="#FFE27A" stroke="none" opacity={0.7} />
              <circle cx={x} cy={LINE} r={9} fill="#FFF3B0" stroke="#E89B00" strokeWidth={3.4} />
            </g>
          ))}
        </>
      );
    default:
      return <OpenEyes {...pose.eyes} paint={paint} />;
  }
}

/* Extras */

/** Behind the eyes, so that they stand out from the frames on any skin. */
const LENSES: Partial<Record<ExtraId, ReactNode>> = {
  round: <path d="M33.5 62a13.5 13.5 0 0 1 27 0 13.5 13.5 0 0 1-27 0zM59.5 62a13.5 13.5 0 0 1 27 0 13.5 13.5 0 0 1-27 0z" />,
  square: <path d="M34 51h24v21H34zM62 51h24v21H62z" />,
  monocle: <path d="M59.5 62a13.5 13.5 0 0 1 27 0 13.5 13.5 0 0 1-27 0z" />,
};

/** The light catching a lens. */
const Glint = ({ x }: { x: number }) => <path d={`M${x - 8.5} ${LINE - 3}q1-4 4.5-6`} stroke="#fff" strokeWidth={2.4} />;

const EXTRA: Record<ExtraId, ((paint: Paint) => ReactNode) | null> = {
  none: null,
  round: () => (
    <g stroke="#D9921A" strokeWidth={3.6}>
      <circle cx={47} cy={62} r={13.5} />
      <circle cx={73} cy={62} r={13.5} />
      <path d="M58.5 58q1.5-2 3 0M33.5 59l-5-2M86.5 59l5-2" />
      <Glint x={47} />
      <Glint x={73} />
    </g>
  ),
  square: () => (
    <g strokeWidth={4}>
      <rect x={33.5} y={51} width={24.5} height={21.5} rx={5} />
      <rect x={62} y={51} width={24.5} height={21.5} rx={5} />
      <path d="M58 58h4M33 57l-4-1M87 57l4-1" />
    </g>
  ),
  monocle: () => (
    <g stroke="#D9921A">
      <circle cx={73} cy={62} r={13.5} strokeWidth={4} />
      <path d="M86 66c8 12 5 32-6 44" strokeWidth={2.4} strokeDasharray="1 4" />
      <Glint x={73} />
    </g>
  ),
  hoops: () => (
    <g stroke="#E8A71C" strokeWidth={3.8}>
      <circle cx={28} cy={82} r={6.5} />
      <circle cx={92} cy={82} r={6.5} />
    </g>
  ),
  freckles: ({ shade }) => (
    <g fill={shade} stroke="none">
      {[[37, 73], [42, 76.5], [47, 74], [73, 74], [78, 76.5], [83, 73]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.9} />
      ))}
    </g>
  ),
};

/* What the day does to it */

const DROP = 'M0-7c4 5 6 7 6 11a6 6 0 0 1-12 0c0-4 2-6 6-11z';

/** Beads run down the face, and the last lot come off it altogether. */
const BEADS: readonly (readonly [x: number, y: number, size: number, delay: number])[][] = [
  [],
  [[86, 50, 0.85, 0]],
  [[86, 50, 1, 0], [33, 54, 0.85, 1], [79, 80, 0.7, 1.6]],
  [[87, 48, 1.15, 0], [32, 50, 1.05, 0.35], [81, 76, 0.85, 0.7], [38, 78, 0.85, 0.95], [60, 38, 0.8, 0.55]],
];

function Sweat({ level }: { level: Feeling['sweat'] }) {
  return (
    <g fill="#7FD6FB" strokeWidth={2.6}>
      {(BEADS[level] ?? []).map(([x, y, size, delay]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${size})`}>
          <path className="you-bead" d={DROP} style={{ animationDelay: `${-delay}s` }} />
        </g>
      ))}
      {level === 3 &&
        [[16, 40, -52], [10, 60, -80], [104, 40, 52], [110, 60, 80]].map(([x, y, turn], i) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
            <path className="you-spray" d={DROP} style={{ animationDelay: `${i * -0.21}s` }} />
          </g>
        ))}
    </g>
  );
}

function Bags({ wear, paint }: { wear: number; paint: Paint }) {
  if (wear < 2) return null;
  const heavy = wear > 2;
  return (
    <g stroke={heavy ? '#6E4F86' : paint.shade} strokeWidth={heavy ? 3.4 : 3} fill="none" opacity={heavy ? 0.85 : 1}>
      <path d="M40 74.5q7.5 5 15 0M80 74.5q-7.5 5-15 0" />
    </g>
  );
}

const BlackEye = () => <ellipse cx={47} cy={63} rx={13.5} ry={12.5} fill="#7A4A97" stroke="none" opacity={0.62} />;

const Plaster = () => (
  <g transform="translate(80 78) rotate(-24)" strokeWidth={2.4}>
    <rect x={-10} y={-4.5} width={20} height={9} rx={4.5} fill="#FFD9B8" />
    <path d="M-3-4.5v9M3-4.5v9" strokeWidth={1.8} />
    <path d="M0 0v.01" strokeWidth={2.6} />
  </g>
);

const Smudge = () => (
  <path d="M34 76l9-3M35 82l11-4M40 86l6-2" stroke="#4B4038" strokeWidth={3} opacity={0.55} />
);

/** Nobody remembers the goose. */
const Feather = () => (
  <g transform="translate(94 40) rotate(38)" strokeWidth={2.6}>
    <path d="M0 14C-8 2-6-16 2-26c8 10 9 28-1 40z" fill="#fff" />
    <path d="M0 18C0 4 1-8 2-18M-3-4l4 3M7-8l-5 4M-2-13l4 3" strokeWidth={1.9} />
  </g>
);

const Stain = () => (
  <path d="M83 108c4-4 9-2 9 2 5 0 5 6 1 7 0 5-7 5-8 1-6 1-7-6-2-10z" fill="#6B3A1E" stroke="none" opacity={0.85} />
);

const Crack = ({ x }: { x: number }) => <path d={`M${x - 8} ${LINE - 9}l5 6-3 4 7 4-1 6`} stroke="#fff" strokeWidth={2} />;

const FLUSH = [0, 6, 20, 36];

/** All of it, just the face for small sizes, or what they've got on. */
const CROPS = { all: '0 0 120 120', face: '15 11 90 90', big: '9 0 102 102', chest: '18 38 84 84', suited: '7 13 106 106' };

export interface FaceProps extends Partial<Feeling> {
  you: You;
  crop?: 'all' | 'face' | 'chest' | 'suited';
  /** The company whose jacket they've got on, over whatever they chose. */
  uniform?: CompanyId | null;
}

/** The drawing alone, without a frame. */
export const YourFace = memo(function YourFace({ you, wear = 0, sweat = 0, face = 'fine', crop = 'all', uniform = null }: FaceProps) {
  const { hair, dark, strand = dark } = HAIR_PAINT[you.colour];
  const paint: Paint = { ...SKIN[you.skin], hair, dark, strand, ...CLOTH[you.clothes] };
  const { back, front, loose, hidesEars, big } = HAIR[you.hair];
  const covers = you.beard === 'beard' || you.beard === 'wizard' || you.beard === 'goatee';
  const pose = { ...POSES[face] };
  const resting = face === 'fine' || face === 'tense' || face === 'look';
  if (face === 'fine' || face === 'look' || face === 'blink') {
    pose.mouth = RESTING[wear] ?? 'smile';
    if (wear > 2 && face !== 'look') pose.brows = 'low';
  }
  if (resting && typeof pose.eyes === 'object') pose.eyes = { ...pose.eyes, lids: TIRED[wear], tilt: wear * 3 };

  // Hot, or past caring.
  const [tint, share] = face === 'out' ? ['#A9BFA0', 45] : ['#FF4A3D', FLUSH[sweat] ?? 0];
  const skin = { fill: `color-mix(in oklab, ${paint.tone}, ${tint} ${share}%)` };
  const lenses = LENSES[you.extra];
  const slipped = wear > 2 ? 'rotate(8 60 62)' : undefined;
  return (
    <svg className="you" viewBox={CROPS[big && crop === 'face' ? 'big' : big && crop === 'suited' ? 'all' : crop]} aria-hidden="true">
      <Ink>
        {back?.(paint)}
        <g className="you-body">
          <path d="M47 82v16c4 9 22 9 26 0V82z" style={skin} />
          {uniform ? <Jacket company={uniform} /> : CLOTHES[you.clothes](paint)}
          {wear > 1 && <Stain />}
        </g>
        <g className="you-head">
          {!hidesEars && <path d="M34 60c-9-5-12 13 1 16M86 60c9-5 12 13-1 16" style={skin} />}
          <path className="you-skin" d="M60 28c-20 0-28.5 14-28.5 34 0 21 12 35 28.5 35s28.5-14 28.5-35c0-20-8.5-34-28.5-34z" style={skin} />
          {you.extra === 'freckles' && EXTRA.freckles?.(paint)}
          {wear > 3 && <BlackEye />}
          <Bags wear={wear} paint={paint} />
          {lenses && (
            <g transform={slipped} fill="#fff" stroke="none" opacity={0.32}>
              {lenses}
            </g>
          )}
          <Eyes pose={pose} paint={paint} />
          <path d="M57 71.5q3 3 6 0" strokeWidth={3} />
          {BEARD[you.beard]?.(paint)}
          {covers && <ellipse cx={60} cy={84} rx={15} ry={9} stroke="none" style={skin} />}
          {MOUTHS[pose.mouth]}
          {wear > 2 && !covers && <Smudge />}
          {front?.(paint)}
          {loose && wear > 0 && <Strands at={loose} paint={paint} n={wear} />}
          <g stroke={paint.dark} strokeWidth={5.2}>
            <path d={BROWS[pose.brows][0]} />
            <path d={BROWS[pose.brows][1]} />
          </g>
          {lenses && (
            <g transform={slipped}>
              {EXTRA[you.extra]?.(paint)}
              {wear > 3 && <Crack x={you.extra === 'monocle' ? 73 : 47} />}
            </g>
          )}
          {you.extra === 'hoops' && you.hair !== 'scarf' && EXTRA.hoops?.(paint)}
          {wear > 2 && <Plaster />}
          {wear > 3 && <Feather />}
          <Sweat level={sweat} />
        </g>
      </Ink>
    </svg>
  );
});
