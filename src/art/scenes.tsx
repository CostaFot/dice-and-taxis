import type { ReactNode } from 'react';
import type { SceneId, You } from '../game/types.ts';
import { type BackdropId, type Light, TONES } from './backdrops.tsx';
import { ONAIR_SCENES } from './cast/onair-scenes.tsx';
import { SCIFI_SCENES } from './cast/scifi-scenes.tsx';
import { ELDRITCH_SCENES } from './eldritch/scenes.tsx';
import { FANTASY_SCENES } from './fantasy/scenes.tsx';
import { FUTURE_SCENES } from './future/scenes.tsx';
import { INSPECTOR_SCENES } from './inspector.tsx';
import { INK, Ink, Puff } from './kit.tsx';
import { NORMAL_SCENES } from './normal/scenes.tsx';
import { At, Board, Car, Cone, Goose, Limb, Person, Smoke, Suitcase, Words } from './props.tsx';

/**
 * One picture per encounter, seen from the back seat. `outside` is through the windscreen and
 * `inside` is in the car with you. Keep the subject left of x = 200: the mirror and the dice
 * hang on the right.
 */
export interface SceneArt {
  back?: BackdropId;
  /** `you` is for anywhere the player's face might turn up. */
  outside?: (props: { light: Light; you?: You }) => ReactNode;
  inside?: (props: { light: Light }) => ReactNode;
  /** Degrees the world leans by. */
  lean?: number;
}

const Bunting = ({ y = 26 }: { y?: number }) => (
  <Ink width={2}>
    <path d={`M-10 ${y}q90 34 190 4t200 2`} />
    {[8, 34, 60, 86, 112, 138, 164, 190, 340].map((x, i) => {
      const drop = y + Math.sin((x / 200) * Math.PI) * 16 + 1;
      return <path key={x} d={`M${x} ${drop}h14l-7 13z`} fill={['var(--pink)', 'var(--cab)', 'var(--teal)', '#2E8BFF'][i % 4]} />;
    })}
  </Ink>
);

const Scarf = ({ a, b }: { a: string; b: string }) => (
  <g>
    <path d="M-11-49q11 7 22 0l2 6q-13 8-26 0zM6-46l8 20 7-3-8-19z" fill={a} strokeWidth={2.2} />
    <path d="M9-39l7-3M12-32l7-3M-5-45.5l-1 6M3-45l0 6" stroke={b} strokeWidth={2.6} />
  </g>
);

const TrafficLight = ({ x, y, s = 1, on = 'red' }: { x: number; y: number; s?: number; on?: 'red' | 'green' }) => (
  <At x={x} y={y} s={s}>
    <Limb d="M0 0v-62" color="var(--tarmac)" width={4} edge={2.2} />
    <Ink width={2.6}>
      <rect x={-10} y={-104} width={20} height={48} rx={5} fill="#3A1F2C" />
      <circle cx={0} cy={-95} r={5.5} fill={on === 'red' ? 'var(--flame)' : '#5E3140'} strokeWidth={1.6} />
      <circle cx={0} cy={-80} r={5.5} fill="#5E492D" strokeWidth={1.6} />
      <circle cx={0} cy={-65} r={5.5} fill={on === 'green' ? '#2FE08A' : '#23533E'} strokeWidth={1.6} />
    </Ink>
  </At>
);

export const SCENES: Record<SceneId, SceneArt> = {
  ...NORMAL_SCENES,
  ...FUTURE_SCENES,
  ...FANTASY_SCENES,
  ...ELDRITCH_SCENES,
  ...INSPECTOR_SCENES,
  ...ONAIR_SCENES,
  ...SCIFI_SCENES,
  police: {
    outside: () => (
      <>
        <g className="flash-a">
          <rect x={-10} y={0} width={380} height={200} fill="var(--blue)" opacity={0.16} />
        </g>
        <Car
          x={190}
          y={172}
          s={1.25}
          color="#FAF6F7"
          front
          roof={
            <>
              <path d="M-30-24h60" stroke="var(--blue)" strokeWidth={4} />
              <path className="flash-a" d="M-11-52h11v7h-11z" fill="var(--blue)" />
              <path className="flash-b" d="M0-52h11v7H0z" fill="var(--blue)" />
            </>
          }
        />
        <Person x={84} y={196} s={1.85} top="#23276B" legs="#241A4A" skin="#E8B08A" arms="hold" look="happy">
          <path d="M-13-64c-3-14 8-18 13-18s16 4 13 18z" fill="#713C19" />
          <path d="M-15-66c1-14 29-14 30 0-8 4-22 4-30 0z" fill="#241A4A" />
          <path d="M-14-68h28" stroke="#FFF" strokeWidth={4} strokeDasharray="4 4" />
          <path d="M-14-40h28M-14-30h28" stroke="var(--lime)" strokeWidth={4} />
          <rect x={-8} y={-34} width={15} height={11} fill="#FFF" strokeWidth={2.2} />
          <path d="M-5-30h9M-5-27h6" strokeWidth={1.4} />
        </Person>
      </>
    ),
  },
  camera: {
    outside: () => (
      <>
        <At x={92} y={186}>
          <Limb d="M0 0v-78" color="#9C8890" width={9} />
          <Ink width={3.2}>
            <path d="M-38-140h70l10 10v46H-38z" fill="var(--cab)" />
            <path d="M-38-84h80v10h-80z" fill="var(--cab-deep)" />
            <circle cx={-14} cy={-108} r={16} fill="#FFF" />
            <circle cx={-14} cy={-108} r={9} fill="#4A2B3A" />
            <circle cx={-17} cy={-111} r={3} fill="#FFF" stroke="none" />
            <rect x={12} y={-122} width={20} height={26} rx={3} fill="#FFF" />
          </Ink>
        </At>
        <g className="flash-a" transform="translate(26 6)">
          <Ink width={3}>
            <path d="M116 44l8 20 21-7-12 19 19 10-22 5 5 22-18-13-13 18-2-22-22 2 15-16-13-17 22 3z" fill="#FFF6B0" />
          </Ink>
        </g>
      </>
    ),
  },
  shoe: {
    outside: () => (
      <>
        <At x={94} y={190} s={1.5}>
          <Ink width={2.6}>
            <ellipse cx={2} cy={3} rx={60} ry={7} fill={INK} stroke="none" opacity={0.25} />
            <path d="M-52-50c2 14 2 28-2 44h34l4-7c16 6 34 9 62 7 6-1 9-5 7-11-4-11-22-13-36-19-10-4-17-11-23-20-6 7-30 12-46 6z" fill="#33222E" />
            <path d="M-54-6h34l4-7c16 6 34 9 62 7l-1 6H-55z" fill="#C97A3A" />
            <path d="M-54 0h31v5h-31zM14 0h32q5 0 4 5H14z" fill="#E9EDF5" />
            <path d="M-52-50c16 6 40 1 46-6l4 6c-10 9-34 12-50 7z" fill="#5B4152" />
            <path d="M6-34l-9 7M14-29l-8 8M23-25l-7 8" stroke="#FFF" strokeWidth={3.4} />
            <path d="M44-19c-5-6-13-8-20-10" stroke="#FFF" strokeWidth={4} opacity={0.75} />
            <path d="M-44-36c2 8 2 14 1 20" stroke="#FFF" strokeWidth={4} opacity={0.5} />
          </Ink>
        </At>
        <g className="shine">
          <Ink width={2.4}>
            <path d="M160 118l5 15 15 5-15 5-5 15-5-15-15-5 15-5zM34 92l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#FFF6B0" />
          </Ink>
        </g>
      </>
    ),
  },
  roadworks: {
    outside: () => (
      <>
        <At x={42} y={186} s={1.15}>
          <Limb d="M-10 0l10-40M10 0L0-40" color="var(--steel)" width={3} edge={2} />
          <Ink width={3}>
            <path d="M0-92l33 56h-66z" fill="#FFF" stroke="var(--flame)" strokeWidth={7} />
            <path d="M-5-46l5-14 6 6-3 8M0-60l-8 6M10-44c-4-6-10-3-12 0z" strokeWidth={3} />
            <circle cx={1} cy={-66} r={3} fill={INK} />
          </Ink>
        </At>
        <Ink width={2.6}>
          <ellipse cx={168} cy={174} rx={40} ry={10} fill="#3A232C" />
          <path d="M122 176c6-10 14-14 22-8" fill="#B0733B" />
        </Ink>
        <Person x={128} y={184} s={1.65} top="#FF9A0A" legs="#5C4152" arms="hold" look="flat">
          <path d="M-14-64c0-20 28-20 28 0z" fill="var(--cab)" />
          <path d="M-17-64h34" strokeWidth={3.4} />
          <path d="M-13-38h26M-13-29h26" stroke="#E6FF4D" strokeWidth={4} />
          <path d="M-2-28L4 2" stroke="#905008" strokeWidth={4} />
          <path d="M-1 0h11l-3 12h-6z" fill="var(--steel)" />
        </Person>
        <Cone x={200} y={180} s={1.5} />
      </>
    ),
  },
  geese: {
    outside: () => (
      <>
        <Goose x={152} y={128} s={0.55} />
        <Goose x={176} y={134} s={0.65} flip />
        <Goose x={122} y={140} s={0.75} />
        <Goose x={202} y={152} s={0.9} />
        <Goose x={154} y={164} s={1.05} />
        <Goose x={74} y={192} s={2.15} />
      </>
    ),
  },
  parcel: {
    outside: () => (
      <At x={98} y={190} s={1.12}>
        <Limb d="M-14 0v-20" color="#5C4152" width={9} />
        <Limb d="M14 0v-20" color="#5C4152" width={9} />
        <Ink width={3.2}>
          <path d="M-24 2c0-8 16-8 16 0zM8 2c0-8 16-8 16 0z" fill={INK} />
          <path d="M-52-24l5-98h94l7 98z" fill="#E1A253" />
          <path d="M-8-122l-2 98h18l-2-98z" fill="#F6D59B" />
          <path d="M-52-60h104" stroke="#905008" strokeWidth={3} />
          <path d="M0-122c-16-18-28-2-4 0 14 2 34-16 4 0" fill="var(--flame)" />
          <path d="M-44-46h22v14h-22z" fill="#FFF" strokeWidth={2.2} />
          <path d="M34-80v22M27-65l7 8 7-8" stroke="var(--flame)" strokeWidth={4} />
        </Ink>
        <Words x={-28} y={-92} size={11} fill="var(--flame)" lines={['FRAGILE', '-ISH']} />
        <circle cx={-56} cy={-62} r={7} fill="#F1BF98" stroke={INK} strokeWidth={3} />
        <circle cx={57} cy={-62} r={7} fill="#F1BF98" stroke={INK} strokeWidth={3} />
      </At>
    ),
  },
  celebrity: {
    outside: () => (
      <>
        <Ink width={2.2}>
          <path className="twinkle" d="M30 66l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#FFF199" />
          <path className="twinkle" style={{ animationDelay: '-.8s' }} d="M160 50l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#FFF199" />
        </Ink>
        <Person x={86} y={194} s={1.85} top="#FFF" legs="#F7F3F5" skin="#E3A678" arms="wave" look="happy">
          <path d="M-14-64c-5-18 10-26 22-20 10 0 10 12 5 20-3-6-8-9-13-9s-11 3-14 9z" fill="#3E2212" />
          <path d="M-11-64h9v4c0 4-9 4-9 0zM2-64h9v4c0 4-9 4-9 0zM-2-63h4" fill={INK} strokeWidth={2} />
          <path d="M-5-48l5 9 5-9" fill="var(--pink)" />
          <path d="M-7-55h14q-2 6-7 6t-7-6z" fill="#FFF" strokeWidth={2.2} />
        </Person>
        <At x={170} y={190} s={1.3}>
          <Ink width={2.6}>
            <path d="M-14 0c-4-20 0-36 12-36s18 14 16 36z" fill="#D28633" />
            <circle cx={-2} cy={-42} r={14} fill="#D28633" />
            <path d="M-18-44c-5-16 10-22 16-20 10-2 20 6 15 21 5 2 4 10-2 9-2-10-4-15-8-19-6 2-12 0-15-1-1 5-1 12-2 19-7 2-9-6-4-9z" fill="#FFF" />
            <circle cx={-6} cy={-42} r={1.8} fill={INK} stroke="none" />
            <circle cx={4} cy={-42} r={1.8} fill={INK} stroke="none" />
            <ellipse cx={-1} cy={-36} rx={3.4} ry={2.4} fill={INK} />
            <path d="M-4-22l4 8 4-8" fill="#FFF" strokeWidth={2.2} />
          </Ink>
        </At>
      </>
    ),
  },
  engine: {
    outside: ({ light }) => (
      <>
        <Ink width={3}>
          <path d="M10 196l20-32q76-14 170 0l24 32z" fill="#9C8890" />
          <path d="M34 166L16 96q90-26 176-4l4 72" fill="#DDD0CE" />
          <path d="M34 108q70-18 142-3" stroke="#9C8890" strokeWidth={3} />
        </Ink>
        <Smoke>
          <Puff width={3} fill={light === 'night' ? '#A58591' : '#F7F3F5'} dots={[[70, 150, 22], [104, 140, 27], [142, 148, 23], [82, 118, 20], [122, 108, 24], [98, 84, 18], [134, 78, 14], [112, 56, 13]]} />
        </Smoke>
        <At x={106} y={160} s={1.5}>
          <Ink width={2.4}>
            <path d="M-9 0c-3-10 0-16 5-17-7-9 0-20 9-18 10 2 10 14 5 19 5 3 7 9 5 16z" fill="var(--cab)" />
            <path d="M-3-27l-13 1c-2 6 6 8 14 6z" fill="var(--orange)" />
            <circle cx={2} cy={-28} r={1.8} fill={INK} stroke="none" />
          </Ink>
        </At>
        <Ink width={3}>
          <path d="M40 78l6-7 6 7 6-7 6 7 6-7" stroke="var(--tarmac)" strokeWidth={4} />
          <path d="M160 58l9-5 9 5v10l-9 5-9-5z" fill="var(--steel)" />
          <circle cx={169} cy={63} r={4} fill="#FFF" />
        </Ink>
      </>
    ),
  },
  field: {
    back: 'field',
    outside: () => (
      <>
        <At x={96} y={192} s={1.5}>
          <Ink width={2.8}>
            <path d="M28-14v14M46-14v14M8-12v12" stroke="#FFF" strokeWidth={6} />
            <path d="M-6-20c-2-28 6-34 26-34h30c14 0 18 16 14 38-10 10-60 10-70-4z" fill="#FFF" />
            <path d="M22-54c-3 14 10 20 17 12 3-4 3-9 1-12zM48-28c6-8 18-6 17 4-1 6-14 8-17 2z" fill={INK} stroke="none" />
            <path d="M62-44q12 2 9 20" />
            <path d="M-30-66l-9-7 2 12M0-66l9-7-2 12" fill="#F9E7CA" />
            <path d="M-30-62c-8-2-14 2-13 6 5 4 11 2 14-1M1-62c8-2 14 2 13 6-5 4-11 2-14-1" fill="#FFF" />
            <path d="M-32-58c0-14 34-14 34 0l-4 24c-2 12-24 12-26 0z" fill="#FFF" />
            <path d="M-32-58c0-12 14-13 17-11 1 12-3 18-15 19z" fill={INK} stroke="none" />
            <path d="M-30-38c0-10 30-10 30 0s-4 17-15 17-15-7-15-17z" fill="#FEB1B8" />
            <circle cx={-20} cy={-36} r={2} fill={INK} stroke="none" />
            <circle cx={-10} cy={-36} r={2} fill={INK} stroke="none" />
            <circle cx={-24} cy={-54} r={3.4} fill="#FFF" strokeWidth={1.6} />
            <circle cx={-6} cy={-54} r={2.6} fill={INK} stroke="none" />
            <circle cx={-24} cy={-54} r={1.7} fill={INK} stroke="none" />
            <path d="M-20-27q5 3 10 0M-10-27l12 5" stroke={INK} />
            <path d="M0-22q5-4 7 1" stroke="#2FA84A" strokeWidth={3} />
          </Ink>
        </At>
        <Board x={200} y={176} s={1} w={44} h={18} post={26} fill="var(--cream)" lines={['ROAD?']} size={11} />
      </>
    ),
  },
  parade: {
    outside: () => (
      <>
        <Bunting y={20} />
        <Person x={160} y={176} s={1.15} top="var(--teal)" arms="up" look="happy">
          <ellipse cx={0} cy={-86} rx={22} ry={7} fill="var(--flame)" />
          <path d="M-4-93h8" strokeWidth={5} />
        </Person>
        <Person x={34} y={180} s={1.25} top="var(--orange)" arms="up" look="happy" skin="#8F5A3A">
          <ellipse cx={0} cy={-86} rx={22} ry={7} fill="#2E8BFF" />
          <path d="M-4-93h8" strokeWidth={5} />
        </Person>
        <Person x={98} y={196} s={1.85} top="var(--pink)" legs="var(--violet)" arms="up" look="happy">
          <path d="M-32-80c0-12 64-12 64 0-8 7-56 7-64 0z" fill="#DDD0CE" />
          <path d="M-22-83q22-6 44 0" stroke="#FFF" strokeWidth={3} />
          <path d="M-7-90q7-8 14 0" strokeWidth={4} />
          <path d="M-9-73l3-5 6 4 6-4 3 5z" fill="var(--cab)" />
        </Person>
        <g className="confetti">
          {[[20, 60, 'var(--cab)'], [60, 40, '#2E8BFF'], [140, 52, 'var(--pink)'], [184, 74, 'var(--teal)'], [70, 96, 'var(--orange)'], [130, 100, 'var(--cab)'], [12, 110, 'var(--pink)'], [196, 110, 'var(--violet)']].map(([x, y, c]) => (
            <rect key={`${x}`} x={x as number} y={y as number} width={6} height={4} fill={c as string} transform={`rotate(${(x as number) * 3} ${x} ${y})`} />
          ))}
        </g>
      </>
    ),
  },
  stranger: {
    outside: () => <TrafficLight x={150} y={170} s={1.2} />,
    inside: () => (
      <>
        <Person x={76} y={356} s={3.15} top="#6D5A46" skin="#EFB48D" look="calm">
          <path d="M-7-48l7 9 7-9" fill="#FFF" strokeWidth={2} />
          <path d="M-13-70c0-19 26-19 26 0z" fill="#3A1F2C" />
          <path d="M-20-69c10 5 30 5 40 0" strokeWidth={5} />
          <path d="M-13-70q13 4 26 0" stroke="#C23A1E" strokeWidth={3} />
          <path d="M-7-56q3-4 7 0 4-4 7 0-7 3-14 0z" fill="#8C7A66" strokeWidth={1.6} />
        </Person>
        <Suitcase x={150} y={244} s={1.7} color="#905826" />
      </>
    ),
  },
  loot: {
    outside: ({ light }) => (
      <At x={150} y={150} s={1}>
        <Ink width={2.6}>
          <path d="M-46-10v-54l46-24 46 24v54z" fill={light === 'day' ? '#F5EFDF' : '#BEB3D3'} />
          <path d="M-46-64h92M-34-58v46M-14-58v46M14-58v46M34-58v46" strokeWidth={4} />
          <path d="M-52-10h104v8H-52z" fill="#DDD0CE" />
          <path className="flash-a" d="M-10-92c0-12 20-12 20 0z" fill="var(--flame)" />
        </Ink>
        <Words x={0} y={-71} size={9} lines={['BANK']} />
      </At>
    ),
    inside: () => (
      <>
        <Person x={66} y={352} s={3.05} top="#FFF" skin="#F1BF98" look="worried">
          <path d="M-13.5-43h27M-14-35h28" stroke={INK} strokeWidth={4.5} />
          <path d="M-13-70c0-18 26-18 26 0z" fill="#3A1F2C" />
          <path d="M-15-69h30" strokeWidth={4} />
          <path d="M-13-66c5-4 21-4 26 0v5c-5 4-10 3-13 0-3 3-8 4-13 0z" fill={INK} strokeWidth={1.6} />
          <ellipse cx={-5.5} cy={-63} rx={3} ry={2.4} fill="#FFF" stroke="none" />
          <ellipse cx={5.5} cy={-63} rx={3} ry={2.4} fill="#FFF" stroke="none" />
          <circle cx={-4.5} cy={-63} r={1.3} fill={INK} stroke="none" />
          <circle cx={6.5} cy={-63} r={1.3} fill={INK} stroke="none" />
        </Person>
        <At x={158} y={244} s={1.5}>
          <Ink width={2.8}>
            <path d="M-28 4c-14-26 6-50 20-54l-6-10h28l-6 10c16 4 34 30 20 54z" fill="#DFB06B" />
            <path d="M-9-50h18" stroke="#905008" strokeWidth={4} />
          </Ink>
          <Words x={0} y={-22} size={15} lines={['LOOT']} />
        </At>
      </>
    ),
  },
  suits: {
    outside: () => (
      <>
        {/* The one who does the talking, and the one who doesn't need to. */}
        <Person x={142} y={196} s={2.2} top="#2B2440" legs="#2B2440" skin="#E8B08A" arms="hold" look="flat">
          <path d="M-6-48l6 9 6-9z" fill="#FFF" strokeWidth={1.8} />
          <path d="M-2-42h4l1.5 14L0-24l-3.5-4z" fill="var(--flame)" strokeWidth={1.6} />
          <path d="M-13.5-68c0-9 27-9 27 0z" fill="#3A1F2C" />
          <path d="M-11-65h9v5h-9zM2-65h9v5H2z" fill={INK} />
          <path d="M-2-63h4" strokeWidth={2} />
        </Person>
        <Person x={64} y={198} s={1.6} top="#4A3F6B" legs="#4A3F6B" skin="#F1BF98" arms="out" look="happy">
          <path d="M-6-48l6 9 6-9z" fill="#FFF" strokeWidth={1.8} />
          <path d="M-2-42h4l1.5 14L0-24l-3.5-4z" fill="var(--pink)" strokeWidth={1.6} />
          <path d="M-13-68c0-16 26-16 26 0z" fill="#6B5B8C" />
          <path d="M-20-68h40" strokeWidth={4.5} />
          <path d="M-13-71h26" stroke="var(--pink)" strokeWidth={3} />
          <path d="M-6-56q3-3 6 0 3-3 6 0" stroke="#5E432E" strokeWidth={3} />
        </Person>
      </>
    ),
  },
  getaway: {
    outside: ({ light }) => (
      <>
        <At x={88} y={150} s={0.95}>
          <Ink width={2.6}>
            <path d="M-46-10v-54l46-24 46 24v54z" fill={light === 'day' ? '#F5EFDF' : '#BEB3D3'} />
            <path d="M-46-64h92M-34-58v46M-14-58v46M14-58v46M34-58v46" strokeWidth={4} />
            <path d="M-52-10h104v8H-52z" fill="#DDD0CE" />
            <path className="flash-a" d="M-10-92c0-12 20-12 20 0z" fill="var(--flame)" />
          </Ink>
          <Words x={0} y={-71} size={9} lines={['BANK']} />
        </At>
        <Car
          x={158}
          y={184}
          s={1.55}
          color="#4A3F6B"
          front
          roof={
            <>
              <path d="M-9-46c-5-9 3-14 6-15l-2-4h10l-2 4c4 1 10 6 6 15z" fill="#DFB06B" strokeWidth={2.2} />
              <g className="flash-b" fill="var(--orange)">
                <circle cx={-26} cy={-25} r={3.6} />
                <circle cx={26} cy={-25} r={3.6} />
              </g>
              {/* Somebody has to stay with the car. */}
              <circle cx={7} cy={-34} r={4.6} fill="#F1BF98" strokeWidth={1.8} />
              <path d="M2.6-36h9v3h-9z" fill={INK} strokeWidth={1} />
            </>
          }
        />
        <Person x={32} y={196} s={1.45} top="#FFF" legs="#4A2B3A" skin="#F1BF98" arms="wave" look="happy">
          <path d="M-13.5-43h27M-14-35h28" stroke={INK} strokeWidth={4.5} />
          <path d="M-13-70c0-18 26-18 26 0z" fill="#3A1F2C" />
          <path d="M-15-69h30" strokeWidth={4} />
          <path d="M-13-66c5-4 21-4 26 0v5c-5 4-10 3-13 0-3 3-8 4-13 0z" fill={INK} strokeWidth={1.6} />
          <path d="M-8-63q2.5-3 5 0M3-63q2.5-3 5 0" stroke="#FFF" strokeWidth={2} />
          {/* The pens. */}
          <path d="M22-74l-5-13M25-75v-14M28-74l5-13" stroke="var(--blue)" strokeWidth={2.6} />
        </Person>
      </>
    ),
  },
  horse: {
    inside: () => (
      <At x={98} y={240} s={1.75}>
        <Ink width={2.8}>
          {/* The neck, which stops. */}
          <path d="M-6-4c-2-18-2-34 4-46l30-4c8 14 12 32 12 50z" fill="#F3E3CC" />
          <path d="M-6-4q23-8 46 0-22 9-46 0z" fill="#E2CBA8" />
          <path d="M34-50c10 10 12 30 8 44l-7-3c1-14-1-26-7-36z" fill="#C85A3E" />
          {/* The head, looking at you. */}
          <path d="M-2-86c12-8 28-4 32 8 4 11 0 22-10 26-10 3-16 6-26 12-9 6-22 5-26-3-3-8 1-15 9-19 8-4 14-14 21-24z" fill="#F3E3CC" />
          <path d="M6-90l3-15 9 11zM19-91l7-13 5 14z" fill="#F3E3CC" />
          <path d="M8-91c-6 6-9 14-6 22 6-3 10-10 12-20z" fill="#C85A3E" />
          <circle cx={9} cy={-72} r={6} fill="#FFF" strokeWidth={2.2} />
          <circle className="look" cx={8} cy={-71} r={2.4} fill={INK} stroke="none" />
          <circle cx={-24} cy={-52} r={1.6} fill={INK} stroke="none" />
          <path d="M-29-42q9 9 23-1" strokeWidth={2.6} />
          <path d="M-22-39l1 4M-16-38v4M-11-39.5l1 4" strokeWidth={1.6} />
          <circle cx={-2} cy={-54} r={4.5} fill="var(--pink)" stroke="none" opacity={0.5} />
          {/* Yesterday's paper, showing through. */}
          <path d="M-14-50l7-3M17-60l8-3M16-56l7-3M6-20h12M4-14h15M22-30h9" stroke="#B9A17F" strokeWidth={1.4} />
        </Ink>
        {/* Tied round what there is of its neck. */}
        <At x={22} y={-7} turn={-4}>
          <Ink width={2.4}>
            <path d="M-23-23l5-13M21-23l-3-14" strokeWidth={1.8} />
            <rect x={-26} y={-24} width={52} height={24} rx={2} fill="#FFF" />
          </Ink>
          <Words x={0} y={-12} size={8.5} lines={['THIS IS', 'A WARNING']} />
        </At>
      </At>
    ),
  },
  border: {
    outside: () => (
      <>
        <Ink width={2.8}>
          <path d="M66 126h72l20 48H46z" fill="#FFF7E2" />
          <path d="M80 128l-8 44M102 128v44M124 128l8 44M62 140h80M54 156h96" stroke="#D9CBB4" strokeWidth={2} />
          <path d="M54 162q24-16 46-9t48-14" stroke="var(--blue)" strokeWidth={5} opacity={0.7} />
          <path d="M106 128l-10 12 13 10-10 20" stroke="var(--flame)" strokeWidth={4} strokeDasharray="6 7" />
        </Ink>
        <Person x={34} y={190} s={1.65} top="#C23A1E" legs="#3A1F2C" skin="#E8B08A" arms="shake" look="angry">
          <path d="M-13-68c0-16 26-16 26 0z" fill="#3A1F2C" />
          <path d="M-20-68h40" strokeWidth={4.5} />
          <path d="M-13-71h26" stroke="#C23A1E" strokeWidth={3} />
          <path d="M21-64l8-13" stroke="var(--blue)" strokeWidth={3.4} />
        </Person>
        <Person x={170} y={190} s={1.65} flip top="#1F8A5B" legs="#3A1F2C" skin="#F1BF98" arms="shake" look="angry">
          <path d="M-14-66c-3-18 31-18 28 0-6-5-22-5-28 0z" fill="#F0B83C" />
          <path d="M-7-49q7 5 14 0" stroke="#F0B83C" strokeWidth={4} />
          <path d="M21-64l8-13" stroke="var(--blue)" strokeWidth={3.4} />
        </Person>
      </>
    ),
  },
  notes: {
    outside: () => (
      <>
        <Ink width={2.8}>
          <path d="M42 140V52M158 140V52" stroke="var(--steel)" strokeWidth={5} />
        </Ink>
        <Person x={98} y={204} s={1.8} top="#8C5BD6" legs="#4A2B3A" skin="#F1BF98" arms="wave" look="happy">
          <path d="M-13-66c0-16 26-16 26 0-8-4-18-4-26 0z" fill="#5E432E" />
          <path d="M-6-56q3-3 6 0 3-3 6 0" stroke="#5E432E" strokeWidth={2.6} />
          <path d="M15-79h21v12H15z" fill="#9BE3A8" strokeWidth={2} />
          <circle cx={25.5} cy={-73} r={2.6} strokeWidth={1.6} />
        </Person>
        <Ink width={2.8}>
          <path d="M30 134h140v9H30z" fill="#DFB06B" />
          <path d="M36 143h128v44H36z" fill="#B0733B" />
          <path d="M26 62l10-28h128l10 28z" fill="#FFF" />
          <path d="M46 34l-6 28h22l4-28zM84 34l-2 28h22l1-28zM123 34l2 28h22l-4-28z" fill="var(--pink)" strokeWidth={2} />
          {/* Not quite dry. */}
          {[46, 134].map((x) => (
            <path key={x} d={`M${x} 63h21v13h-21zM${x + 8} 67h5v5h-5z`} fill="#9BE3A8" strokeWidth={2} />
          ))}
          <path d="M52 116h26v18H52zM56 110h26v18H56z" fill="#9BE3A8" strokeWidth={2} />
          <rect x={52} y={40} width={96} height={17} rx={3} fill="#FFF7E2" strokeWidth={2.2} />
        </Ink>
        <Words x={100} y={48.5} size={12} lines={['GENUINE-ISH']} />
        <Words x={100} y={159} size={19} fill="#FFF7E2" lines={['ƒ50 FOR ƒ20']} />
      </>
    ),
  },
  van: {
    outside: () => (
      <>
        <At x={154} y={170} s={1.25}>
          <Ink width={2.8}>
            <path d="M-30-6h12v7h-12zM18-6h12v7H18z" fill={INK} />
            <path d="M-32-6v-58c0-6 4-8 8-8h48c4 0 8 2 8 8v58z" fill="#FFF" />
            <path d="M-25-44l3-20h44l3 20z" fill="#BDEBFF" />
            <path d="M-32-22h64" />
            <circle cx={-23} cy={-30} r={5} fill="#FFF199" />
            <circle cx={23} cy={-30} r={5} fill="#FFF199" />
            <path d="M-12-32h24M-12-27h24" strokeWidth={2.4} />
          </Ink>
        </At>
        <Person x={76} y={198} s={1.95} top="#F3F1F1" legs="var(--blue)" skin="#F2806B" arms="shake" look="angry">
          <path d="M-13-66c0-8 3-10 6-10M13-66c0-8-3-10-6-10" strokeWidth={3} />
          <path d="M-30-46l18-4 4 28-19 3z" fill="#FFF" />
          <path d="M-26-41l11-2M-25-36l11-2M-24-31l11-2M-23-26l8-1" strokeWidth={1.5} />
          <path d="M-30-46l18-4 4 28" stroke="#BDEBFF" strokeWidth={1.6} />
          <path d="M8-78l3-6M14-74l6-4" stroke="var(--flame)" strokeWidth={2.6} />
        </Person>
      </>
    ),
  },
  toll: {
    back: 'bridge',
    outside: () => (
      <>
        <At x={92} y={196} s={1.5}>
          <Ink width={2.8}>
            <path d="M-34 4c-6-40 6-62 34-62s40 22 34 62z" fill="#5CC43C" />
            <path d="M-31 0c-3-28 3-46 14-50l7 54zM31 0c3-28-3-46-14-50l-7 54z" fill="#FF9A0A" />
            <path d="M-30-14l19 2M30-14l-19 2M-28-28l15 2M28-28l-15 2" stroke="#E6FF4D" strokeWidth={4.5} />
            <path d="M-24-66l-18-12 6 24zM24-66l18-12-6 24z" fill="#5CC43C" />
            <path d="M-26-64c0-24 52-24 52 0 0 20-10 28-26 28s-26-8-26-28z" fill="#74D14A" />
            <path d="M-14-84c4-10 8-6 8-2 4-8 10-6 8 0 6-4 10 0 8 4" fill="#5E432E" />
            <circle cx={-10} cy={-66} r={5} fill="#FFF199" strokeWidth={2} />
            <circle cx={10} cy={-66} r={4} fill="#FFF199" strokeWidth={2} />
            <circle cx={-10} cy={-65} r={1.8} fill={INK} stroke="none" />
            <circle cx={10} cy={-65} r={1.8} fill={INK} stroke="none" />
            <ellipse cx={0} cy={-56} rx={8} ry={6} fill="#5CC43C" />
            <path d="M-13-46q13 7 26 0" />
            <path d="M-9-45l2-7 4 8M9-45l-2-7-4 8" fill="#FFF" strokeWidth={2} />
          </Ink>
          <Limb d="M32-34q14 0 14-14" color="#74D14A" width={9} />
          <Ink width={2.6}>
            <rect x={36} y={-76} width={20} height={30} rx={3} fill="#4A2B3A" />
            <rect x={39.5} y={-72} width={13} height={8} fill="#9BF4C4" strokeWidth={1.4} />
            <path d="M41-59h2M46-59h2M50-59h1M41-54h2M46-54h2M50-54h1" stroke="#FFF" strokeWidth={2.4} />
          </Ink>
        </At>
        <At x={214} y={182}>
          <Limb d="M0 0v-40" color="var(--tarmac)" width={6} />
          <Limb d="M4-34H-60" color="#FFF" width={6} />
          <path d="M-10-34h-10M-32-34h-10M-54-34h-5" stroke="var(--flame)" strokeWidth={6} />
        </At>
      </>
    ),
  },
  briefcase: {
    inside: () => (
      <At x={104} y={232} s={1.75}>
        <g className="glow">
          <path d="M-52-56l-20-26M-24-66l-8-32M24-66l8-32M52-56l20-26M0-68v-34" stroke="var(--cab)" strokeWidth={7} strokeLinecap="round" opacity={0.9} />
        </g>
        <Ink width={2.8}>
          <path d="M-12-54v-8q0-5 5-5H7q5 0 5 5v8" strokeWidth={4} />
          <rect x={-42} y={-54} width={84} height={52} rx={6} fill="#92451A" />
          <path d="M-42-32h84" stroke="#FFE45C" strokeWidth={5} />
          <path d="M-42-35h84M-42-29h84" strokeWidth={2} />
          <rect x={-27} y={-38} width={11} height={12} rx={2} fill="var(--cab-deep)" strokeWidth={2.2} />
          <rect x={16} y={-38} width={11} height={12} rx={2} fill="var(--cab-deep)" strokeWidth={2.2} />
        </Ink>
      </At>
    ),
  },
  phone: {
    inside: () => (
      <At x={100} y={214} s={1.2}>
        <Limb d="M0 6v-28" color="var(--tarmac)" width={9} />
        <g className="ring">
          <Ink width={3}>
            <rect x={-36} y={-142} width={72} height={122} rx={12} fill="#2A121F" />
            <rect x={-29} y={-134} width={58} height={106} rx={6} fill="#7EE7B3" />
            <circle cx={0} cy={-100} r={19} fill="#FFE1C9" />
            <Puff width={2.6} fill="#BC98EA" dots={[[-16, -108, 7], [-9, -118, 8], [2, -121, 8], [12, -116, 8], [17, -106, 7]]} />
            <circle cx={-6} cy={-100} r={2} fill={INK} stroke="none" />
            <circle cx={7} cy={-100} r={2} fill={INK} stroke="none" />
            <path d="M-6-91q6 5 13 0" strokeWidth={2.6} />
            <circle cx={-13} cy={-44} r={9} fill="var(--go)" strokeWidth={2.4} />
            <circle cx={14} cy={-44} r={9} fill="var(--flame)" strokeWidth={2.4} />
          </Ink>
          <Words x={0} y={-68} size={17} lines={['MUM']} />
        </g>
        <Ink width={4}>
          <path className="wave" d="M-50-106q-12 24 0 48M-62-114q-18 32 0 64" />
          <path className="wave" d="M50-106q12 24 0 48M62-114q18 32 0 64" />
        </Ink>
      </At>
    ),
  },
  roundabout: {
    back: 'roundabout',
    outside: () => (
      <>
        <Ink width={2.8}>
          <path d="M108 52l44 92H64z" fill="#F7D377" />
          <path d="M108 52l44 92h-22z" fill="#DFB043" />
          <path d="M90 90h36M80 110h56M72 128h72" strokeWidth={1.8} />
          <path d="M108 40l20 42H88z" fill="#FFF3CA" />
          <path d="M96 68q12-13 24 0-12 11-24 0z" fill="#FFF" strokeWidth={2.2} />
          <circle className="look" cx={108} cy={67.5} r={3.6} fill={INK} stroke="none" />
          <path d="M108 26v-9M126 36l7-6M90 36l-7-6M134 54h9M82 54h-9" stroke="var(--cab)" strokeWidth={3.4} />
        </Ink>
        <At x={26} y={182} s={1.1}>
          <Limb d="M0 0v-50" color="var(--steel)" width={4} />
          <Ink width={2.8}>
            <circle cx={0} cy={-68} r={20} fill="var(--blue)" />
            <path d="M-9-62a11 11 0 0 1 3-15M4-79a11 11 0 0 1 8 12M8-57a11 11 0 0 1-14 1" stroke="#FFF" strokeWidth={4.5} />
          </Ink>
        </At>
      </>
    ),
  },
  hearse: {
    outside: () => (
      <>
        <Person x={28} y={172} s={1.15} top="#59414A" legs="#3A1A2A" look="worried" arms="wave">
          <path d="M16-74h18M20-74v-9h10v9" fill="#3A1F2C" />
        </Person>
        <Person x={206} y={164} s={0.95} top="#6B505A" legs="#3A1A2A" look="worried" arms="wave" flip>
          <path d="M16-74h18M20-74v-9h10v9" fill="#3A1F2C" />
        </Person>
        <At x={114} y={184} s={1.7}>
          <Ink width={2.6}>
            <path d="M-27-5h12v7h-12zM15-5h12v7H15z" fill={INK} />
            <path d="M-29-6v-24l6-30c1-4 45-4 46 0l6 30v24z" fill="#33242A" />
            <path d="M-21-32l4-23h34l4 23z" fill="#D5ECF5" />
            <path d="M-12-32l3-12h18l3 12z" fill="#B16326" />
            <Puff width={2} fill="#FF8DB4" dots={[[-7, -46, 4.5], [0, -49, 5], [7, -46, 4.5]]} />
            <circle cx={-22} cy={-20} r={4} fill="var(--flame)" />
            <circle cx={22} cy={-20} r={4} fill="var(--flame)" />
            <path d="M-13-24h26v11h-26z" fill="#FFF" strokeWidth={2} />
          </Ink>
          <Words x={0} y={-18.5} size={8} lines={['BYE']} />
        </At>
      </>
    ),
  },
  arrow: {
    outside: () => (
      <Person x={96} y={198} s={2} top="#3E8F4E" legs="#6D5A46" skin="#F6D9C4" arms="wave" look="happy">
        <path d="M-15-68c-1-16 31-16 30 0z" fill="#C23A1E" />
        <path d="M-22-67c12 5 32 5 44 0" stroke="#97351E" strokeWidth={5} />
        <path d="M-34-82L34-68" stroke="#EDD58E" strokeWidth={4} />
        <path d="M-34-82l-9-6 1 6-6 3zM34-68l3-6 8 9-12 3z" fill="#DDD0CE" />
        <path d="M8-66q4 6 2 12" stroke="var(--flame-deep)" strokeWidth={3} />
        <circle cx={10} cy={-51} r={2.2} fill="var(--flame-deep)" stroke="none" />
      </Person>
    ),
  },
  update: {
    inside: () => (
      <At x={104} y={214} s={1.15}>
        <Limb d="M0 8v-24" color="var(--tarmac)" width={10} />
        <Ink width={3.2}>
          <rect x={-74} y={-116} width={148} height={98} rx={10} fill="#2A121F" />
          <rect x={-66} y={-108} width={132} height={82} rx={4} fill="#0B3FC4" />
        </Ink>
        <g className="spin" style={{ transformOrigin: '0px -84px' }}>
          <circle cx={0} cy={-84} r={11} fill="none" stroke="#FFF" strokeWidth={4} strokeDasharray="46 24" strokeLinecap="round" />
        </g>
        <Words x={0} y={-58} size={10.5} fill="#FFF" lines={['Installing 1 of 214']} weight={700} />
        <rect x={-48} y={-46} width={96} height={6} rx={3} fill="#0A2A8A" />
        <rect className="loading" x={-48} y={-46} width={96} height={6} rx={3} fill="#4DE8FF" />
        <Words x={0} y={-33} size={7} fill="#BFD6FF" lines={['Please don’t touch anything']} weight={600} />
      </At>
    ),
  },
  soup: {
    lean: 7,
    inside: () => (
      <At x={104} y={224} s={1.7}>
        <g className="slosh">
          <Ink width={2.8}>
            <path d="M-40-48c2 30 16 44 40 44s38-14 40-44z" fill="#FFF" />
            <path d="M-38-32c18 5 58 5 76 0" stroke="#2E8BFF" strokeWidth={4} />
            <ellipse cx={0} cy={-48} rx={40} ry={10} fill="var(--flame)" />
            <path d="M-26-50q10 5 22 1M8-46q9 3 18-2" stroke="#FE9D8A" strokeWidth={3} />
            <path d="M14-50l34-34" stroke="var(--steel)" strokeWidth={6} />
            <path d="M-44-66q-9-9 1-16 6 9-1 16zM-24-74q-7-9 1-14 5 8-1 14zM-58-46q-9-6-2-13 7 7 2 13z" fill="var(--flame)" strokeWidth={2.4} />
          </Ink>
        </g>
        <path className="smoke" d="M-8-64c-8-9 8-12 0-22M10-66c-8-9 8-12 0-22" stroke="#FFF" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      </At>
    ),
  },
  argument: {
    outside: () => (
      <At x={90} y={182} s={1.35}>
        <Ink width={2.8}>
          <circle cx={6} cy={-6} r={9} fill="#4A2B3A" />
          <circle cx={6} cy={-6} r={3.5} fill="#DDD0CE" />
          <path d="M58-10h18" strokeWidth={4} />
          <path d="M-54-14c-4-40 4-58 30-58h48c26 0 36 20 36 58z" fill="#FDF3DB" />
          <path d="M-55-34h114" stroke="var(--orange)" strokeWidth={8} />
          <rect x={-40} y={-62} width={28} height={20} rx={4} fill="#BDEBFF" />
          <rect x={26} y={-62} width={24} height={20} rx={4} fill="#BDEBFF" />
          <path d="M-6-14v-48h22v48z" fill="#FFF" />
          <circle cx={11} cy={-38} r={1.8} fill={INK} stroke="none" />
          <path d="M-40-62h28M-33-62v8q-7 1-7-8M-19-62v8q7 1 7-8" fill="#FF8DB4" strokeWidth={2} />
        </Ink>
      </At>
    ),
    inside: () => (
      <At x={104} y={236} s={1.25} turn={-3}>
        <Ink width={2.8}>
          <path d="M-74 2l6-42 30 8 32-9 32 9 32-8 6 42z" fill="#FEF8E8" />
          <path d="M-38-32l-3 34M-6-41v43M26-32l3 34" strokeWidth={1.8} />
          <path d="M-60-12q20-20 40-8t50-12" stroke="var(--sky)" strokeWidth={4} />
          <path d="M-52-26l40 20M10-34L40-4" stroke="#FF9A0A" strokeWidth={3.5} />
          <path d="M-14-25q-10-6-14 4M-31-25l3 5 5-3" stroke="var(--flame)" strokeWidth={3} />
          <path d="M46-26q10-4 12 6M62-24l-4 5-5-3" stroke="var(--blue)" strokeWidth={3} />
        </Ink>
      </At>
    ),
  },
  race: {
    outside: () => (
      <>
        <TrafficLight x={186} y={166} s={1.05} />
        <At x={88} y={184} s={1.7}>
          <Ink width={2.6}>
            <path className="flame" d="M-34-10c-12-4-10 8-26 2 6 10 18 10 26 6z" fill="var(--cab)" />
            <path d="M-34-46h20M-30-46v10M-18-46v10" strokeWidth={3.4} />
            <path d="M-36-48h26" stroke="var(--pink)" strokeWidth={5} />
            <path d="M-36-8c-2-18 4-24 14-26l10-14h26l12 16c12 0 16 8 16 24z" fill="var(--pink)" />
            <path d="M-18-34l8-10h20l8 10z" fill="#BDEBFF" />
            <path d="M-37-14h78" stroke="var(--cab)" strokeWidth={4} />
            <circle cx={-2} cy={-36} r={6} fill="#F1BF98" strokeWidth={2} />
            <path d="M-9-39c0-8 14-8 14 0h5" fill="var(--blue)" strokeWidth={2.4} />
            <circle cx={-20} cy={-6} r={9} fill={INK} />
            <circle cx={-20} cy={-6} r={4} fill="var(--cab)" strokeWidth={1.6} />
            <circle cx={24} cy={-6} r={9} fill={INK} />
            <circle cx={24} cy={-6} r={4} fill="var(--cab)" strokeWidth={1.6} />
          </Ink>
        </At>
        <Ink width={4}>
          <path className="wave" d="M20 100l-10-12M40 88l-4-16M8 122l-14-4" />
        </Ink>
      </>
    ),
  },
  flood: {
    back: 'underpass',
    outside: ({ light }) => (
      <>
        <Ink width={2.6}>
          <path d="M-20 140q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v90H-20z" fill={TONES[light].water} />
          <path d="M30 158q10-5 20 0M150 154q10-5 20 0M212 166q10-5 20 0M286 156q10-5 20 0" stroke="#FFF" strokeWidth={2.6} />
        </Ink>
        <Person x={100} y={186} s={1.35} top="var(--cab)" arms="wave" look="happy" skin="#EFB48D">
          <path d="M-13-66c0-18 26-18 26 0l6 5h-38z" fill="var(--cab)" />
          <path d="M-8-54q8 12 16 0" fill="#D5D3CD" />
        </Person>
        <Ink width={2.8}>
          <path className="bob" d="M46 158h108c0 16-10 26-24 26H70c-14 0-24-10-24-26z" fill="var(--orange)" />
          <path d="M46 160h108" stroke="#FFF" strokeWidth={4} />
          <path d="M66 148l-38 38" stroke="#905008" strokeWidth={5} />
          <path className="hop" d="M184 142c8-12 22-10 26 0-4 9-18 11-26 0zM184 142l-9-7v14z" fill="#FF8DB4" />
        </Ink>
        <Board x={100} y={42} w={52} h={18} post={-9} fill="#FFF" lines={['1.9 m']} size={11} />
      </>
    ),
  },
  fog: {
    outside: () => (
      <>
        <rect x={-20} y={-20} width={400} height={230} fill="#E7DFE2" opacity={0.72} />
        <g opacity={0.75}>
          <Person x={98} y={186} s={1.55} top="#907E84" legs="#705D64" skin="#CBBCB4" arms="wave" look="worried">
            <path d="M22-78h10v-8H22z" fill="var(--tarmac)" />
          </Person>
          <path className="glow" d="M144 60L200 20v84z" fill="#FFF6B0" opacity={0.8} />
        </g>
        <g fill="#F4EFF1" className="drift">
          <ellipse cx={60} cy={156} rx={90} ry={16} opacity={0.9} />
          <ellipse cx={210} cy={132} rx={110} ry={15} opacity={0.8} />
          <ellipse cx={40} cy={92} rx={80} ry={12} opacity={0.75} />
          <ellipse cx={250} cy={174} rx={120} ry={18} opacity={0.9} />
        </g>
      </>
    ),
  },
  fans: {
    outside: () => (
      <>
        <Person x={150} y={166} s={1.15} top="var(--blue)" arms="up" look="angry" skin="#C98F65">
          <Scarf a="var(--blue)" b="#FFF" />
        </Person>
        <Person x={28} y={170} s={1.25} top="var(--blue)" arms="up" look="angry">
          <Scarf a="var(--blue)" b="var(--cab)" />
        </Person>
        <Person x={194} y={180} s={1.45} top="var(--blue)" arms="shake" look="angry" skin="#F2B08F" flip>
          <Scarf a="var(--blue)" b="#FFF" />
        </Person>
        <Person x={76} y={196} s={1.8} top="var(--blue)" arms="up" look="angry" skin="#F2A58F">
          <Scarf a="var(--blue)" b="var(--cab)" />
          <path d="M-13-68c0-14 26-14 26 0z" fill="var(--blue)" />
          <circle cx={0} cy={-80} r={4} fill="var(--cab)" />
        </Person>
        <Person x={138} y={198} s={1.7} top="var(--blue)" arms="hips" look="flat" skin="#8F5A3A">
          <Scarf a="var(--blue)" b="#FFF" />
        </Person>
      </>
    ),
  },
  busStop: {
    outside: () => (
      <>
        <At x={104} y={182} s={1.25}>
          <Ink width={2.8}>
            <path d="M-72 0v-84h136V0" fill="#BDEBFF" fillOpacity={0.55} />
            <path d="M-80-84h152v-10H-80z" fill="var(--flame)" />
          </Ink>
        </At>
        {[[24, '#3E8F4E', 'flat'], [58, '#C29BFF', 'flat'], [92, 'var(--cab)', 'worried'], [126, 'var(--orange)', 'flat'], [160, '#2E8BFF', 'worried']].map(([x, top, look], i) => (
          <Person key={x as number} x={x as number} y={i % 2 ? 188 : 194} s={i % 2 ? 1.25 : 1.35} top={top as string} look={look as 'flat'} skin={['#F1BF98', '#8F5A3A', '#F7CBAA', '#C98F65', '#EFB48D'][i] as string}>
            {i === 0 && <path d="M-13-68c0-14 26-14 26 0z" fill="#4A2B3A" />}
            {i === 1 && <path d="M-14-60c-4-24 32-24 28 0-4-8-8-11-14-11s-10 3-14 11z" fill="#30241E" />}
            {i === 2 && <Puff width={2.2} fill="#F4F1FB" dots={[[-11, -67, 5], [-5, -73, 6], [5, -73, 6], [11, -67, 5]]} />}
            {i === 3 && <path d="M-13-66c2-14 24-14 26 0-8-3-18-3-26 0z" fill="#713C19" />}
            {i === 4 && <path d="M-12-72l8-4 4 3 4-3 8 4" strokeWidth={3} />}
          </Person>
        ))}
        <Board x={196} y={184} w={46} h={30} post={58} fill="#FFF" lines={['BUS', 'Monday']} size={10} />
      </>
    ),
  },
  drum: {
    outside: () => (
      <>
        {[[20, 158], [44, 162], [150, 160], [174, 164], [198, 158], [8, 176], [192, 180]].map(([x, y], i) => (
          <Person key={x} x={x} y={y} s={1.05} top={i % 2 ? '#FFF' : 'var(--flame-deep)'} arms="up" look="happy" skin={['#F1BF98', '#8F5A3A', '#E8B08A'][i % 3] as string} />
        ))}
        <Person x={100} y={176} s={1.6} top="var(--flame-deep)" arms="up" look="happy" skin="#F2B08F">
          <Limb d="M-21-70l12-18M21-70l-12-18" color="#DFB06B" width={3} edge={1.8} />
          <path d="M-13-68c0-14 26-14 26 0z" fill="#FFF" />
        </Person>
        <Ink width={3.2}>
          <circle className="thump" cx={100} cy={156} r={42} fill="#FFF" />
          <circle className="thump" cx={100} cy={156} r={42} stroke="var(--flame-deep)" strokeWidth={8} />
          <circle className="thump" cx={100} cy={156} r={47} />
        </Ink>
        <Words x={100} y={150} size={17} fill="var(--flame-deep)" lines={['AWAY']} />
      </>
    ),
  },
  zombie: {
    outside: () => (
      <>
        <Person x={172} y={148} s={0.7} skin="#96C680" top="#87727A" arms="out" look="dead" />
        <Person x={34} y={156} s={0.85} skin="#87BB72" top="#8E687B" arms="out" look="dead" flip />
        <Person x={112} y={196} s={1.95} skin="#A0CE88" top="#8F7D83" legs="#5F4B52" arms="out" look="dead">
          <path d="M-12-72l5-5 3 4 4-6 4 6 5-4 3 6" strokeWidth={2.6} />
          <path d="M-13-44c0 8 2 16 3 23M13-44c0 8-2 16-3 23" stroke="#FF9A0A" strokeWidth={6} />
          <path d="M-5-48l5 18 5-18" stroke="var(--blue)" strokeWidth={2.2} />
          <rect x={-6} y={-32} width={12} height={9} rx={1.5} fill="#FFF" strokeWidth={1.8} />
          <path d="M-3-29h6M-3-26h4" strokeWidth={1.2} />
          <path d="M6-70l5 5M11-71l-5 6" stroke="var(--flame-deep)" strokeWidth={2} />
          <path d="M-30-46l3-4 4 5 4-5" stroke="#2E8BFF" strokeWidth={2} />
        </Person>
      </>
    ),
  },
  ufo: {
    outside: () => (
      <>
        <path className="glow" d="M66 66h76l64 134H4z" fill="#D4FF3A" opacity={0.55} />
        <g className="hover">
          <At x={104} y={66} s={1.45}>
            <Ink width={2.6}>
              <path d="M-26-10c0-32 52-32 52 0z" fill="#CCFBF1" />
              <path d="M-10-12c-2-16 20-16 20 0z" fill="#74D14A" />
              <ellipse cx={-4} cy={-18} rx={2.6} ry={3.6} fill={INK} stroke="none" />
              <ellipse cx={4} cy={-18} rx={2.6} ry={3.6} fill={INK} stroke="none" />
              <path d="M8-14l10-9M18-23l1-4M18-23l4-1" stroke="#74D14A" strokeWidth={3} />
              <path d="M-56 0c6-16 106-16 112 0-6 14-106 14-112 0z" fill="#C29BFF" />
              <path d="M-46 4c20 6 72 6 92 0" stroke="#8D66D7" strokeWidth={3} />
              {[-36, -18, 0, 18, 36].map((x, i) => (
                <circle key={x} className={i % 2 ? 'flash-a' : 'flash-b'} cx={x} cy={x === 0 ? 2 : 1} r={3.6} fill="#FFE45C" strokeWidth={1.8} />
              ))}
            </Ink>
          </At>
        </g>
        <At x={106} y={166} turn={-18}>
          <Ink width={2.4}>
            <path d="M-20-10c0-10 8-12 22-12s20 4 20 12-8 12-22 12-20-3-20-12z" fill="#FFF" />
            <path d="M-26-20c-8-6-14 4-8 12 4 6 14 4 16-2M-14 0l-5 10M-4 2l-1 11M10 2l4 10M18-2l8 8" fill="#FEB1B8" />
            <path d="M-4-22c0 8 10 9 13 3 1-2 0-3-1-3z" fill={INK} stroke="none" />
          </Ink>
        </At>
      </>
    ),
  },
  tentacle: {
    back: 'harbour',
    outside: () => (
      <g className="sway">
        <Limb d="M-30 176C40 200 60 170 74 132S60 50 100 36s56 26 30 40-30-14-12-14" color="#8B46E0" width={30} edge={3.4} />
        <path d="M-24 188C44 210 78 178 90 138S74 62 104 52" fill="none" stroke="#B985EC" strokeWidth={9} strokeLinecap="round" />
        <Ink width={2.2}>
          {[[-2, 193, 7], [22, 193, 7], [46, 184, 7], [66, 168, 6.5], [80, 148, 6], [87, 126, 5.5], [88, 104, 5], [88, 84, 4.5], [93, 67, 4]].map(([x, y, r]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={r} fill="#FFC2D8" />
          ))}
        </Ink>
        <At x={150} y={94} s={0.9} turn={24}>
          <Ink width={2.8}>
            <rect x={-26} y={-26} width={60} height={38} rx={6} fill="var(--flame)" />
            <path d="M-20-19h12v12h-12zM-3-19H9V-7H-3zM14-19h12v12H14z" fill="#CFF3FF" strokeWidth={2} />
            <circle cx={-12} cy={13} r={6} fill={INK} />
            <circle cx={20} cy={13} r={6} fill={INK} />
          </Ink>
        </At>
      </g>
    ),
  },
  baggage: {
    back: 'roundabout',
    outside: () => (
      <>
        <g className="taxiing">
          <At x={50} y={58} s={1.05} turn={-8}>
            <Ink width={2.6}>
              <path d="M-40-4c0-6 6-9 14-9h50c10 0 18 5 18 10s-8 8-18 8h-50c-8 0-14-3-14-9z" fill="#FFF" />
              <path d="M-34-10l-8-16h9l12 14zM-4 2l-14 18h10L12 3z" fill="var(--blue)" />
              <path d="M-14-4h30" stroke="var(--sky)" strokeWidth={3} strokeDasharray="1 7" />
            </Ink>
          </At>
        </g>
        <Board x={108} y={146} w={74} h={22} post={36} fill="var(--cab)" lines={['BAGGAGE ↻']} size={12} />
        <Suitcase x={186} y={156} s={0.95} color="#2E8BFF" turn={8} />
        <Suitcase x={32} y={172} s={1.25} color="var(--teal)" turn={-8} />
        <Suitcase x={92} y={190} s={1.75} color="var(--flame)" turn={-4} />
        <Suitcase x={158} y={184} s={1.35} color="var(--cab)" turn={10} />
      </>
    ),
  },
  oneWay: {
    back: 'old',
    outside: () => (
      <>
        <At x={62} y={190} s={1.2}>
          <Limb d="M0 0v-118" color="var(--steel)" width={5} />
          {[
            { y: -114, flip: false, turn: -4 },
            { y: -90, flip: true, turn: 5 },
            { y: -66, flip: false, turn: 9 },
          ].map(({ y, flip, turn }) => (
            <g key={y} transform={`rotate(${turn} 0 ${y})`}>
              <Ink width={2.8}>
                <path d={flip ? `M34 ${y - 10}h-58l-14 10 14 10h58z` : `M-34 ${y - 10}h58l14 10-14 10h-58z`} fill="var(--blue)" />
              </Ink>
              <Words x={flip ? 3 : -3} y={y} size={12} fill="#FFF" lines={['ONE WAY']} />
            </g>
          ))}
        </At>
        <At x={158} y={190} s={1.35}>
          <Ink width={2.8}>
            <path d="M-6 4c-8-22-8-34-2-46l-8-4c-8 2-12-6-6-12l18-18c4-8 6-10 8-10l2 7c16 4 24 22 26 83z" fill="#B16326" />
            <path d="M6-78c18 4 28 24 28 82h-8c0-46-8-66-24-74z" fill="#4F2A10" />
            <circle cx={-2} cy={-62} r={2.4} fill={INK} stroke="none" />
            <circle cx={-18} cy={-51} r={1.5} fill={INK} stroke="none" />
            <path d="M-16-45q6 1 10-2M-6-68l5 1" strokeWidth={2.2} />
            <path d="M-8-44l10-28" stroke="var(--flame)" strokeWidth={3.4} />
          </Ink>
        </At>
      </>
    ),
  },
  gull: {
    outside: () => (
      <g className="hover">
        <At x={104} y={-6} s={1.5}>
          <Ink width={2.8}>
            <path d="M-34-10c0 22 10 34 18 44 4 6 4 14 5 20 2 14 28 14 30 0 1-8 1-14 6-22 6-10 14-22 14-42z" fill="#FFF" />
            <path d="M-34-10c-2 18 4 26 12 36 4-14 2-26-1-36zM39-10c2 18-5 26-13 36-4-14-2-26 1-36z" fill="#CABBC0" />
            <circle cx={-4} cy={50} r={3.6} fill="#FFE45C" strokeWidth={2} />
            <circle cx={13} cy={50} r={3.6} fill="#FFE45C" strokeWidth={2} />
            <circle cx={-4} cy={50.5} r={1.4} fill={INK} stroke="none" />
            <circle cx={13} cy={50.5} r={1.4} fill={INK} stroke="none" />
            <path d="M-9 56l7-2M18 56l-7-2" strokeWidth={2.2} />
            <path d="M-3 60c4 16 11 16 15 0-4-4-11-4-15 0z" fill="#FF9A0A" />
            <circle cx={5} cy={70} r={1.6} fill="var(--flame)" stroke="none" />
          </Ink>
          <g transform="rotate(-10 6 88)">
            <Ink width={2.6}>
              <rect x={-16} y={72} width={42} height={28} rx={5} fill="#2A121F" />
              <rect x={-11} y={76} width={30} height={20} rx={2} fill="#BDEBFF" />
              <path d="M-7 81h14M-7 86h20M-7 91h10" strokeWidth={2} />
            </Ink>
          </g>
        </At>
      </g>
    ),
  },
  // Somebody Clementine used to be. Nothing here moves.
  crossing: {
    outside: ({ light }) => (
      <>
        <rect x={-60} y={-60} width={480} height={320} fill={light === 'night' ? '#1B1233' : '#6F5E93'} opacity={0.42} />
        <g fill="#FFF" opacity={0.9}>
          {[-14, 22, 58, 94, 130, 166, 202].map((x) => (
            <path key={x} d={`M${x} 160h20l3 26h-28z`} />
          ))}
        </g>
        <path d="M84 178l26 0 34 40H42z" fill="#1B1233" opacity={0.45} />
        <TrafficLight x={172} y={166} s={1.2} />
        <Person
          x={96}
          y={180}
          s={1.62}
          top="#F3EBCB"
          legs="#D9D3E3"
          skin="#F1DAD3"
          look="flat"
          behind={
            <>
              <path d="M-15-70c-9 14-10 34-8 50h46c2-16 1-36-8-50z" fill="#B9D3EA" />
              <path d="M-7-73c-9-12-20-9-18 1 1 8 11 10 18 5zM7-73c9-12 20-9 18 1-1 8-11 10-18 5z" fill="#B9D3EA" />
            </>
          }
        >
          <path d="M-14-60c-2-22 30-22 28 0-3-3-5-6-6-9-5 0-9-1-12-4-2 5-5 9-10 13z" fill="#B9D3EA" />
          <path d="M-16-24l-3 8h38l-3-8z" fill="#F3EBCB" />
        </Person>
      </>
    ),
  },
};
