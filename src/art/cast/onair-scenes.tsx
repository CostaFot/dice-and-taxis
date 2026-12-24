import type { SceneId } from '../../game/types.ts';
import { INK, Ink } from '../kit.tsx';
import { At, Limb, Person, Words } from '../props.tsx';
import type { SceneArt } from '../scenes.tsx';

/** What only happens to Tattie and to Misty. */

const Green = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <At x={x} y={y} s={s}>
    <Limb d="M0 0v-62" color="var(--tarmac)" width={4} edge={2.2} />
    <circle cx={0} cy={-65} r={15} fill="#2FE08A" opacity={0.3} />
    <Ink width={2.6}>
      <rect x={-10} y={-104} width={20} height={48} rx={5} fill="#3A1F2C" />
      <circle cx={0} cy={-95} r={5.5} fill="#5E3140" strokeWidth={1.6} />
      <circle cx={0} cy={-80} r={5.5} fill="#5E492D" strokeWidth={1.6} />
      <circle cx={0} cy={-65} r={6} fill="#2FE08A" strokeWidth={1.6} />
    </Ink>
  </At>
);

export const ONAIR_SCENES = {
  // Nobody's told him that she's a friend of theirs.
  chipVan: {
    outside: () => (
      <>
        <At x={100} y={174} s={1.12}>
          <Ink width={3}>
            <path d="M-62-6h26v13h-26zM34-6h26v13H34z" fill={INK} />
            <path d="M-78-4v-84c0-6 4-9 10-9H66c6 0 10 3 10 9v84z" fill="#FFF3DC" />
            <path d="M-52-84h92v52h-92z" fill="#5B2A33" />
          </Ink>
          <Person x={-2} y={8} s={1} top="#FFF" skin="#F1BF98" arms="down" look="flat">
            <path d="M-13-68l3-14h20l3 14z" fill="#FFF" />
            <path d="M-13-68h26" stroke="var(--blue)" strokeWidth={3.4} />
          </Person>
          <Ink width={3}>
            <path d="M-76.5-32H74.5v13H-76.5z" fill="#FFF3DC" stroke="none" />
            <path d="M-78-20H76v16H-78z" fill="var(--blue)" />
            {/* It's empty. It's been empty since eleven. */}
            <path d="M-46-46h22l-3 13h-16z" fill="#C9D3DA" strokeWidth={2.4} />
            <path d="M-40-45l2 11M-35-45v11M-30-45l-2 11" strokeWidth={1.8} />
            <path d="M-58-34h104v7H-58z" fill="#D8DEE2" />
            <path d="M-58-95h104l7 14q-7 7-14 0-7 7-15 0-7 7-15 0-7 7-15 0-7 7-15 0-7 7-15 0-7 7-15 0-6 6-14 0z" fill="#FFF" />
            <path d="M-43-95h15l-2 14q-8 7-15 0zM-13-95H2l2 14q-8 7-15 0zM17-95h15l5 14q-8 7-15 0z" fill="var(--flame)" />
          </Ink>
          <Ink width={2.6}>
            <path d="M52-60h18v22H52z" fill="#3A1F2C" />
            <path d="M55-53h12M55-46h8" stroke="#FFF" strokeWidth={2} />
            {/* A big plastic portion, on the roof. */}
            <path d="M-14-112l4-20h7l1 18zM-4-112v-26h7v25zM6-112l4-23 7 2-3 21z" fill="#FFD34D" />
            <path d="M-20-116H22l-6 20h-30z" fill="var(--flame)" />
          </Ink>
          <Words x={-1} y={-8} size={12} fill="#FFF" lines={['CHIPS']} />
        </At>
      </>
    ),
  },
  // It's a lovely evening for it.
  greenLights: {
    outside: () => (
      <>
        <Green x={156} y={132} s={0.42} />
        <Green x={136} y={142} s={0.62} />
        <Green x={106} y={156} s={0.94} />
        <Green x={56} y={184} s={1.5} />
        {/* This is the leaf. */}
        <g className="drift">
          <At x={166} y={112} s={1.1}>
            <Ink width={2.2}>
              <path d="M-10 6C-10-6 0-10 12-8 12 4 4 10-10 6zM-14 10q10-8 20-14" fill="var(--orange)" />
            </Ink>
          </At>
        </g>
      </>
    ),
  },
} satisfies Partial<Record<SceneId, SceneArt>>;
