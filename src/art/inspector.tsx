import type { ReactNode } from 'react';
import type { CityId } from '../game/types.ts';
import { INK, Ink } from './kit.tsx';
import { At, Limb, Words } from './props.tsx';
import type { SceneArt } from './scenes.tsx';

/**
 * Inspector Yesterday and what he gets about in. He's the same man every time: a brass head with a key in the side
 * of it, two lenses that don't match, a moustache off a broom, and a slot for a mouth. The badge goes on everything
 * he owns. What's different is the hat, the coat, and the size of the thing he's sitting in.
 */

const BRASS = '#E8AE3C';
const SHADE = '#B97A1E';
const LENS = '#B8FFF0';
const OXBLOOD = '#A3213A';

/** His badge: an hourglass, on its side, so that no time's passing. */
export const Badge = ({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={12} fill={OXBLOOD} stroke={INK} strokeWidth={2.4} />
    <path d="M-7.5-5.5v11L0 0zM7.5-5.5v11L0 0z" fill="#FFE9B0" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
  </g>
);

const HATS: Record<CityId, ReactNode> = {
  normal: (
    <>
      <path d="M-23-55c-1-32 47-32 46 0z" fill="#3A2A3A" />
      <path d="M-23-62q23 6 46 0v8h-46z" fill={OXBLOOD} strokeWidth={2} />
      <path d="M-35-55q35 9 70 0q4 7-5 8-30 6-60 0-9-1-5-8z" fill="#3A2A3A" />
    </>
  ),
  // It doesn't touch him. Nothing about him's been cleared for contact.
  future: (
    <>
      <path d="M-20-54c0-9 40-9 40 0z" fill="#E9F3F7" />
      <g className="hover">
        <ellipse cx={0} cy={-70} rx={33} ry={8} fill="#2B3448" />
        <ellipse cx={0} cy={-71} rx={21} ry={4.5} fill="#00E5FF" strokeWidth={2} />
      </g>
    </>
  ),
  fantasy: (
    <>
      <path d="M2-84c-8-16 10-24 26-14 10 6 10 22 2 30-2-12-12-18-28-16z" fill={OXBLOOD} />
      <path d="M8-86c8-4 16 0 20 8" strokeWidth={1.8} />
      <path d="M-27-48c-3-44 57-44 54 0z" fill="#DCE4EA" />
      <path d="M-4-83h8v35h-8z" fill={BRASS} strokeWidth={2} />
      <path d="M-31-50h62v7h-62z" fill={BRASS} strokeWidth={2.4} />
    </>
  ),
  // It's for keeping the water off his hat.
  eldritch: (
    <>
      <path d="M-18-54c-1-18 37-18 36 0z" fill="#22355C" />
      <path d="M-24-55q24 8 48 0l3 6q-27 9-54 0z" fill={BRASS} strokeWidth={2.4} />
      <path d="M0-66v-14q0-7 8-7h6" stroke={INK} strokeWidth={8} />
      <path d="M0-66v-14q0-7 8-7h6" stroke={BRASS} strokeWidth={3.6} />
      <path d="M14-93l12-3v18l-12-3z" fill={OXBLOOD} strokeWidth={2.2} />
    </>
  ),
};

const COATS: Record<CityId, ReactNode> = {
  normal: (
    <>
      <path d="M-40 44c-2-30 8-40 26-42h28c18 2 28 12 26 42z" fill="#C79A5E" />
      <path d="M-14 1L-3 26-20 20zM14 1L3 26 20 20z" fill="#E2BC84" strokeWidth={2.2} />
    </>
  ),
  future: (
    <>
      <path d="M-40 44c-2-32 6-40 24-42h32c18 2 26 10 24 42z" fill="#F4F8FA" />
      <path d="M-16 2v9q16 7 32 0V2" fill="#2B3448" strokeWidth={2.2} />
      <path d="M-34 20l12 4M34 20l-12 4" stroke="#00B8D4" strokeWidth={3} />
    </>
  ),
  fantasy: (
    <>
      <path d="M-44 44c-3-30 6-42 28-42h32c22 0 31 12 28 42z" fill="#5B3A8C" />
      <path d="M-46 18c0-12 8-17 20-17l3 14zM46 18c0-12-8-17-20-17l-3 14z" fill="#DCE4EA" strokeWidth={2.4} />
    </>
  ),
  eldritch: (
    <>
      <path d="M-42 44c-2-32 6-42 26-42h32c20 0 28 10 26 42z" fill="#E9C23C" />
      <path d="M-26 3l10 14 16-9 16 9 10-14" fill="#F7DC74" strokeWidth={2.4} />
      <path d="M-34 30h12M34 30H22" stroke="#B4871A" strokeWidth={3} />
    </>
  ),
};

/** Him, from the waist up, with his chin at y = 0. */
export const Yesterday = ({ city, x, y, s = 1, slip = true }: { city: CityId; x: number; y: number; s?: number; slip?: boolean }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.8}>
      {COATS[city]}
      <path d="M-5 4h10l3 22-8 8-8-8z" fill={OXBLOOD} strokeWidth={2.2} />
      {/* The key. Nobody's ever seen who winds it. */}
      <path d="M25-30h10" strokeWidth={5} />
      <path d="M35-30c0-14 17-16 17-6 0 3-2 5-5 6 3 1 5 3 5 6 0 10-17 8-17-6z" fill={SHADE} />
      <path d="M-26-46q0-10 10-10h32q10 0 10 10v34q0 14-14 14h-24q-14 0-14-14z" fill={BRASS} />
      <path d="M-20-6q20 8 40 0" stroke={SHADE} strokeWidth={2.4} />
      <circle cx={-11} cy={-33} r={8} fill={LENS} />
      <circle cx={12} cy={-34} r={11} fill={LENS} stroke={OXBLOOD} strokeWidth={5} />
      <circle cx={12} cy={-34} r={13.5} strokeWidth={2} />
      <circle cx={12} cy={-34} r={8.5} strokeWidth={2} />
      <g className="blink" fill={INK} stroke="none">
        <circle cx={-10} cy={-32} r={3} />
        <circle cx={13} cy={-33} r={4} />
      </g>
      {slip && <path d="M-8-7h16v19l-4-3-4 3-4-3-4 3z" fill="#FFF" strokeWidth={2} />}
      {slip && <path d="M-4 0h8M-4 4h5" strokeWidth={1.6} />}
      <path d="M-12-8h24" strokeWidth={4.5} />
      <path d="M-19-13l2-9h34l2 9z" fill="#5A2E1E" strokeWidth={2.4} />
      <path d="M-12-21l-1 7M-6-21v7M0-21v7M6-21v7M12-21l1 7" strokeWidth={1.5} />
      {HATS[city]}
    </Ink>
  </At>
);

/** A form, with a cross where the answer goes. */
const Form = ({ x, y, s = 1, turn = 0, no }: { x: number; y: number; s?: number; turn?: number; no?: boolean }) => (
  <At x={x} y={y} s={s} turn={turn}>
    <Ink width={2.2}>
      <path d="M-11-15h22v30h-22z" fill="#FFF" />
      <path d="M-6-9H6M-6-4H6M-6 1h7" strokeWidth={1.6} />
      {no && <path d="M-3 5l7 7M4 5l-7 7" stroke={OXBLOOD} strokeWidth={2.6} />}
    </Ink>
  </At>
);

/** The Pursuit Cabinet: three drawers, four mudguards and a horn. */
const Cabinet = () => (
  <>
    <g className="smoke" fill="#FFF" stroke={INK} strokeWidth={2.2} opacity={0.9}>
      <circle cx={178} cy={92} r={9} />
      <circle cx={189} cy={78} r={6} />
    </g>
    <Limb d="M152 150h20q6 0 6-7v-34" color="var(--steel)" width={8} />
    <Ink width={3}>
      <path d="M40 158h24v20H40zM136 158h24v20h-24z" fill={INK} />
      <path d="M52 92h96v76H52z" fill="#5F8A78" />
      <path d="M52 92h9v76h-9z" fill="#47695B" strokeWidth={2} />
    </Ink>
    <Yesterday city="normal" x={100} y={74} s={0.92} />
    {/* The top drawer's the cab, and it's open. */}
    <Ink width={3}>
      <path d="M44 86h112v30H44z" fill="#79A896" />
      <path d="M50 124h100v19H50z" fill="#79A896" />
      <path d="M56 86l4-9h14l3 9zM128 86l3-7h13l3 7z" fill="#FFE9B0" strokeWidth={2} />
      <path d="M86 98h28v10H86z" fill="#FFF" strokeWidth={2} />
      <path d="M88 138q12 7 24 0" strokeWidth={4} />
      <path d="M30 160c0-20 34-22 38-2zM170 160c0-20-34-22-38-2z" fill="#47695B" />
      <circle cx={48} cy={143} r={10.5} fill="#FFF199" />
      <circle cx={152} cy={143} r={10.5} fill="#FFF199" />
      <path d="M34 160h132v10H34z" fill="var(--steel)" />
      <path d="M80 147h40v20H80z" fill="#FFF" strokeWidth={2.2} />
    </Ink>
    <Words x={100} y={157.5} size={14} lines={['PV 1']} />
    <Words x={100} y={131} size={11} lines={['YOU']} />
    <Badge x={62} y={101} s={0.85} />
    <g className="flash-a">
      <circle cx={48} cy={143} r={8.5} fill="#FF9A0A" />
    </g>
    <At x={164} y={106}>
      <Ink width={2.6}>
        <path d="M-9 6l14-3 12-9v18L5 9z" fill={BRASS} />
        <circle cx={-12} cy={5} r={6} fill="#3A2A3A" />
      </Ink>
    </At>
    <Limb d="M66 82q-24 2-30-18" color="#C79A5E" width={9} />
    <Form x={30} y={50} s={1.15} turn={-9} no />
    <circle cx={36} cy={64} r={5} fill={BRASS} stroke={INK} strokeWidth={2.4} />
  </>
);

/** The Walk-In Office: a desk, a lamp and somewhere to queue, on legs. It wears sensible shoes. */
const Office = () => (
  <>
    <path className="glow" d="M100 26L4 186h64z" fill="#00E5FF" opacity={0.3} />
    <Limb d="M34 96q-26 18-14 40l6 26M170 96q26 18 14 40l-6 26" color="#8797A8" width={13} edge={3} />
    <Ink width={3}>
      <circle cx={20} cy={130} r={9} fill="#2B3448" />
      <circle cx={184} cy={130} r={9} fill="#2B3448" />
      <path d="M24 24h156v98H24z" fill="#4B5A74" />
      <path d="M33 33h138v80H33z" fill="#FFF1C9" />
      <path d="M33 48h138M50 33v15M154 33v15" strokeWidth={2} />
      <path d="M18 14h168v14H18z" fill="#2B3448" />
    </Ink>
    <Words x={102} y={21.5} size={12} fill="#8CFFEA" lines={['PLEASE TAKE A NUMBER']} />
    <Ink width={2.4}>
      <path d="M138 56h26v28h-26z" fill="#FFF" />
      <path d="M143 63h16M143 69h16M143 75h9" strokeWidth={1.6} />
      <path d="M40 58h22v16H40z" fill="#17060C" />
    </Ink>
    <Words x={51} y={66.5} size={11} fill="#FF5B8E" lines={['0003']} />
    <Yesterday city="future" x={102} y={96} s={0.66} />
    <Ink width={3}>
      {/* The lamp, and the desk. */}
      <path d="M46 112V92l12-8" strokeWidth={3.4} />
      <path d="M52 80l16 2-3 12-16-6z" fill={OXBLOOD} strokeWidth={2.2} />
      <path d="M30 111h144v14H30z" fill="#C98C4E" />
      <path d="M36 125h132v22H36z" fill="#A96F38" />
      <path d="M78 129h48v13H78z" fill="#17060C" strokeWidth={2} />
      <path d="M130 103h22v8h-22zM132 97h22v6h-22z" fill="#FFF" strokeWidth={2} />
    </Ink>
    <Words x={102} y={135.8} size={9.5} fill="#8CFFEA" lines={['OFFICIAL']} />
    <Badge x={54} y={136} s={0.72} />
    <Ink width={3}>
      <path d="M2 178c-2-16 12-22 24-18l20 8q8 3 6 10z" fill="#2A1A20" />
      <path d="M202 178c2-16-12-22-24-18l-20 8q-8 3-6 10z" fill="#2A1A20" />
      <path d="M22 164l8 6M182 164l-8 6" stroke="#FFF" strokeWidth={2} />
    </Ink>
  </>
);

/** The Authorised Dragon: brass, riveted, and up to date with its paperwork. */
const Dragon = () => (
  <>
    <Ink width={3}>
      {/* Wings, like two umbrellas that have been told to. */}
      <path d="M76 104C58 60 30 40 6 40c8 12 8 22 4 34 10-2 16 2 20 12 8-4 16-2 22 8 8-4 16 0 22 12z" fill="#D8573F" />
      <path d="M76 104L6 40M76 104L10 74M76 104L30 86" strokeWidth={2.2} />
      <path d="M146 104c10-34 28-46 56-50-6 10-6 18-2 28-10 0-14 4-16 12-8-2-14 2-18 10-8-2-14 0-20 6z" fill="#D8573F" />
      <path d="M146 104l56-50M146 104l54-22" strokeWidth={2.2} />
      <path d="M72 176c-8-50 14-82 44-82s52 32 44 82z" fill={BRASS} />
      <path d="M92 176c-4-30 6-52 24-52s28 22 24 52z" fill="#FFE1A0" strokeWidth={2.2} />
      <path d="M95 148h42M93 162h46" strokeWidth={2} />
    </Ink>
    <Yesterday city="fantasy" x={122} y={88} s={0.7} slip={false} />
    <Limb d="M148 104q18 4 22-14" color="#5B3A8C" width={8} />
    <At x={172} y={80} turn={14}>
      <Ink width={2.4}>
        <path d="M-9 4H9v8H-9z" fill={OXBLOOD} />
        <path d="M-3-14h6l2 18h-10z" fill="#A8632B" />
        <circle cx={0} cy={-17} r={6} fill="#A8632B" />
      </Ink>
    </At>
    {/* Its neck comes round the front, so that it can see who it's talking to. */}
    <Limb d="M100 158C84 168 60 160 60 138" color={SHADE} width={24} edge={3} />
    <Ink width={3}>
      <path d="M36 98L24 76l20 12zM80 98l14-20-22 10z" fill="#FFE1A0" />
      <path d="M30 118c-2-22 12-32 28-32s32 10 30 32l-4 18q-26 12-50 0z" fill={BRASS} />
      <path d="M26 128q32-12 66 0l-2 18q-32 12-62 0z" fill={SHADE} />
      <circle cx={44} cy={108} r={8} fill={LENS} />
      <circle cx={74} cy={108} r={8} fill={LENS} />
      <path d="M34 99l18 5M84 99l-18 5" strokeWidth={3.4} />
      <circle cx={46} cy={109} r={3} fill={INK} stroke="none" />
      <circle cx={72} cy={109} r={3} fill={INK} stroke="none" />
      <circle cx={48} cy={132} r={2.6} fill={INK} stroke="none" />
      <circle cx={70} cy={132} r={2.6} fill={INK} stroke="none" />
      <path d="M34 142q25 9 50 0" strokeWidth={5} />
    </Ink>
    <g className="hover">
      <Form x={20} y={156} s={0.9} turn={-28} />
      <Form x={44} y={164} s={0.95} turn={8} no />
      <Form x={72} y={161} s={0.9} turn={24} />
    </g>
    <Ink width={2.4}>
      <path d="M90 150h56v18H90z" fill="#FFF" />
    </Ink>
    <Words x={118} y={159.5} size={13} lines={['DR 460 N']} />
    <Badge x={117} y={134} s={0.8} />
    <g className="smoke" fill="#FFF" stroke={INK} strokeWidth={2.2} opacity={0.9}>
      <circle cx={88} cy={58} r={6} />
      <circle cx={80} cy={46} r={4.5} />
    </g>
  </>
);

/** The Compliance Bell: it's been to the bottom of the sea, and it's written it up. The water's on the inside. */
const Bell = () => (
  <g transform="translate(5 -6) scale(0.92)">
    <path className="glow" d="M100 24L18 190h92z" fill="#FFE98A" opacity={0.28} />
    <Ink width={3}>
      <circle cx={48} cy={176} r={15} fill="#2A1A20" />
      <circle cx={152} cy={176} r={15} fill="#2A1A20" />
      <circle cx={48} cy={176} r={5} fill={BRASS} strokeWidth={2.2} />
      <circle cx={152} cy={176} r={5} fill={BRASS} strokeWidth={2.2} />
      {/* The bell. It's got a chain on it, for when he's finished. */}
      <path d="M100 26V-20" strokeWidth={9} />
      <path d="M100 26V-20" stroke="var(--steel)" strokeWidth={4} strokeDasharray="7 5" strokeLinecap="butt" />
      <path d="M24 170c4-26 8-40 8-72 0-46 28-72 68-72s68 26 68 72c0 32 4 46 8 72z" fill={BRASS} />
      <path d="M44 154c2-20 4-34 4-54 0-34 14-54 36-60" stroke="#FFDF8C" strokeWidth={5} />
      <path d="M84 26q0-12 16-12t16 12z" fill={SHADE} />
      <path d="M36 72h12M152 72h12M30 128h10M160 128h10" stroke={SHADE} strokeWidth={6} />
      <circle cx={100} cy={92} r={52} fill={SHADE} />
      <circle cx={100} cy={92} r={43} fill="#CFF2EA" />
    </Ink>
    <clipPath id="porthole">
      <circle cx={100} cy={92} r={41.5} />
    </clipPath>
    <g clipPath="url(#porthole)">
      <Yesterday city="eldritch" x={98} y={116} s={0.68} />
      {/* It's up to his collar. He's had it approved. */}
      <path d="M50 122q12-7 25 0t25 0 25 0 25 0v24H50z" fill="#2C8C9C" fillOpacity={0.8} stroke={INK} strokeWidth={2.4} />
    </g>
    <Ink width={3}>
      <circle cx={100} cy={92} r={42} />
      <path d="M100 38v5M100 141v5M46 92h5M149 92h5" strokeWidth={7} />
      <path d="M16 170h168v12H16z" fill={SHADE} />
      <path d="M72 150h56v18H72z" fill="#FFF" strokeWidth={2.4} />
    </Ink>
    <Words x={100} y={159.5} size={13} lines={['DB 20 M']} />
    <Badge x={150} y={152} s={0.85} />
    {/* The foghorn. Quietly. */}
    <Limb d="M34 104q-14-4-14-22" color={SHADE} width={7} />
    <Ink width={2.8}>
      <path d="M12 84l16-2 8-26q-18-10-34 0z" fill={OXBLOOD} />
      <path d="M2 56q17-10 34 0" strokeWidth={4} />
    </Ink>
    <path className="ring" d="M8 42q11-6 22 0M12 32q7-4 14 0" fill="none" stroke="#FFF" strokeWidth={3} strokeLinecap="round" />
    <Limb d="M166 112q24 2 24-24" color="#E9C23C" width={9} />
    <Form x={184} y={66} s={1.15} turn={8} no />
    <circle cx={189} cy={84} r={5} fill={BRASS} stroke={INK} strokeWidth={2.4} />
    <path d="M36 184q-6 8-14 6M164 184q8 9 18 5M100 184q2 8 10 9" fill="none" stroke="#7FCBE0" strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const INSPECTOR_SCENES = {
  inspectorCabinet: { outside: Cabinet },
  inspectorOffice: { outside: Office },
  inspectorDragon: { outside: Dragon },
  inspectorSuit: { outside: Bell },
} satisfies Record<string, SceneArt>;

/** The same from above, pointing right, for behind the taxi on the map. Each is about 32 long. */
const FROM_ABOVE: Record<CityId, ReactNode> = {
  normal: (
    <>
      <path d="M-13-10h7M-13 10h7M6-10h7M6 10h7" strokeWidth={4.5} />
      <rect x={-16} y={-9} width={28} height={18} rx={2} fill="#5F8A78" />
      <path d="M12-10h6v20h-6z" fill="#79A896" />
      <circle cx={2} cy={0} r={6.5} fill="#3A2A3A" />
      <circle cx={2} cy={0} r={3.8} fill="#3A2A3A" stroke={OXBLOOD} strokeWidth={1.8} />
      <circle cx={18} cy={-6.5} r={2} fill="#FFF199" strokeWidth={1.2} />
      <circle cx={18} cy={6.5} r={2} fill="#FFF199" strokeWidth={1.2} />
    </>
  ),
  future: (
    <>
      <path d="M-4-17h15q4 0 4 3.5t-4 3.5H-4zM-14 10H1q4 0 4 3.5T1 17h-15z" fill="#2A1A20" />
      <rect x={-13} y={-11} width={25} height={22} rx={2.5} fill="#4B5A74" />
      <rect x={-9.5} y={-7.5} width={18} height={15} fill="#FFF1C9" strokeWidth={1.4} />
      <path d="M4.5-7.5h4v15h-4z" fill="#C98C4E" strokeWidth={1.2} />
      <circle cx={-2} cy={0} r={4.5} fill="#00E5FF" strokeWidth={1.6} />
    </>
  ),
  fantasy: (
    <>
      <path d="M2-4C-2-20-14-22-18-22c3 5 2 9 0 12 5 0 8 3 10 7zM2 4C-2 20-14 22-18 22c3-5 2-9 0-12 5 0 8-3 10-7z" fill="#D8573F" />
      <path d="M-26 0l10-3v6z" fill={SHADE} />
      <ellipse cx={-3} cy={0} rx={14} ry={7} fill={BRASS} />
      <path d="M10-5l9 1.5q3 3.5 0 7L10 5z" fill={SHADE} />
      <circle cx={-3} cy={0} r={4.5} fill="#DCE4EA" strokeWidth={1.6} />
      <path d="M-3 0h-6" stroke={OXBLOOD} strokeWidth={3} />
    </>
  ),
  eldritch: (
    <>
      <path d="M-9-12h9M-9 12h9M7-10h6M7 10h6" strokeWidth={4.5} />
      <circle cx={0} cy={0} r={12.5} fill={SHADE} />
      <circle cx={0} cy={0} r={9} fill={BRASS} strokeWidth={1.6} />
      <path d="M12-5h6v10h-6z" fill="#CFF2EA" />
      <circle cx={0} cy={0} r={3} fill={SHADE} strokeWidth={1.4} />
      <path d="M-12 0h-6" strokeWidth={5} />
      <path d="M-12 0h-6" stroke={OXBLOOD} strokeWidth={2.4} />
    </>
  ),
};

export const FromAbove = ({ city }: { city: CityId }) => (
  <g fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
    {FROM_ABOVE[city]}
  </g>
);

/** What's more important than you are, once you've lost him. The other things on the map stand up, so these do. */
const STOPPED_FOR: Record<CityId, ReactNode> = {
  // With its ticket.
  normal: (
    <>
      <path d="M-13-8h26l-4 15H-9z" fill="#F2B21C" />
      <path d="M-14-10h28v4h-28z" fill="#FFD460" />
      <path d="M-8-10l5-6 6 3 4-3 2 6z" fill="#8797A8" />
      <path d="M-3-3h7v8h-7z" fill="#FFF" strokeWidth={1.4} />
      <path d="M-1 0h3M-1 2.5h3" stroke={OXBLOOD} strokeWidth={1.2} />
    </>
  ),
  future: (
    <>
      <path d="M-9-17H9V9H-9z" fill="#E0407E" />
      <path d="M-6-14h8v14h-8z" fill="#8CFFEA" strokeWidth={1.4} />
      <path d="M-6-9.5h8M-6-5h8" strokeWidth={1.2} />
      <path d="M-6 3h8v3h-8z" fill="#17060C" strokeWidth={1.2} />
      <circle cx={5.5} cy={-10} r={1.3} fill="#FFF" strokeWidth={1} />
    </>
  ),
  fantasy: (
    <>
      {[[-11, 3], [1, -4], [11, 5]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-6 0q0 5 6 5t6-6l-5 1-1-4q-1-4-4-3t-2 4z" fill="#FFF" strokeWidth={1.6} />
          <path d="M-4-4l-4 1 4 1" fill="#FF9A0A" strokeWidth={1.2} />
        </g>
      ))}
    </>
  ),
  // He's got a stick. It isn't long enough.
  eldritch: (
    <>
      <path d="M-15 3q-1-7 8-6 5-5 11-1 11-1 11 5 0 6-12 6-6 3-10 0-8 1-8-4z" fill="#4FB4D8" />
      <path d="M-8 3q4-2 8 0M3 0q3-1.5 6 0" stroke="#FFF" strokeWidth={1.4} />
      <path d="M0 4V-17" strokeWidth={4} />
      <path d="M0 3V-17" stroke="#FFE9B0" strokeWidth={1.6} />
    </>
  ),
};

/** By the side of the road, a little way in front of him. */
export function StoppedFor({ city, angle }: { city: CityId; angle: number }) {
  const turn = ((angle + 48) * Math.PI) / 180;
  return (
    <g transform={`translate(${(Math.cos(turn) * 34).toFixed(1)} ${(Math.sin(turn) * 34).toFixed(1)})`}>
      <g className="stopped-for" fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
        {STOPPED_FOR[city]}
      </g>
    </g>
  );
}

/** For the things he leaves on doors, at any size. */
export const Notice = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <Ink width={2.4}>
      <path d="M5 2.5h22v27H5z" fill="#FFF" />
      <path d="M9 23h14M9 26h8" strokeWidth={1.6} />
    </Ink>
    <Badge x={16} y={12.5} s={0.62} />
  </svg>
);
