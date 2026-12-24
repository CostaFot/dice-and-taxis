import type { ReactNode } from 'react';
import { appointment } from '../content/appointments.ts';
import type { BackdropId, Light } from './backdrops.tsx';
import { INK, Ink, Puff } from './kit.tsx';
import { At, Board, Limb, Person, Words } from './props.tsx';
import { backdropOf } from './views.ts';

/**
 * Whatever they used instead of you. One picture for each appointment, for the front page on a day
 * you missed it. The same size as a scene, and the top right is where your own photo goes.
 */
interface PressArt {
  /** Somewhere outdoors, or a room of its own: the wall and the floor. */
  back: BackdropId | readonly [wall: string, floor: string];
  draw: (props: { light: Light }) => ReactNode;
}

const Room = ({ wall, floor }: { wall: string; floor: string }) => (
  <Ink width={2.4}>
    <rect x={-40} y={-40} width={440} height={204} fill={wall} />
    <path d="M-40 164h440v100H-40z" fill={floor} />
    <path d="M-40 154h440" strokeWidth={2} opacity={0.4} />
  </Ink>
);

const Eye = ({ x, y, r = 4.6, look = 0 }: { x: number; y: number; r?: number; look?: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#FFF" strokeWidth={2} />
    <circle cx={x + look} cy={y} r={r * 0.45} fill={INK} stroke="none" />
  </>
);

const Twinkle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.2}>
      <path d="M0-15l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#FFF199" />
    </Ink>
  </At>
);

const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.6}>
      <path d="M0 11C-18-1-12-14-4-12q4 1 4 5 0-4 4-5c8-2 14 11-4 23z" fill="var(--pink)" />
    </Ink>
  </At>
);

export const PRESS: Record<string, PressArt> = {
  dentist: {
    back: ['#A6EFE4', '#54C4B6'],
    draw: () => (
      <>
        <At x={146} y={204} s={2.75}>
          <Ink width={1.5}>
            <path d="M17-6c12 2 18-6 15-16" stroke={INK} strokeWidth={7} />
            <path d="M17-6c12 2 18-6 15-16" stroke="#D28633" strokeWidth={4.2} />
            <path d="M-17 0c-5-22 0-38 17-38s22 16 17 38z" fill="#D28633" />
            <path d="M-12 0c-1-9 9-9 9 0zM3 0c0-9 10-9 9 0z" fill="#EDB06A" />
            <circle cx={0} cy={-47} r={17} fill="#D28633" />
            <path d="M-13-58c-11-3-16 11-9 22 6-1 9-8 9-16zM13-58c11-3 16 11 9 22-6-1-9-8-9-16z" fill="#8A4A14" />
            <path d="M-13-32q13 9 26 0l3 14q-16 9-32 0z" fill="#EFFFFD" />
            <Eye x={-6} y={-53} r={3.4} />
            <Eye x={6} y={-53} r={3.4} />
            <path d="M-11-44q11 4 22 0-1 11-11 11t-11-11z" fill="var(--maroon)" />
            <path d="M-9-43.4l1 5h4l.6-4.2zM9-43.4l-1 5h-4l-.6-4.2z" fill="#FFF" strokeWidth={1.1} />
            <ellipse cx={0} cy={-46.5} rx={4.2} ry={2.8} fill={INK} />
          </Ink>
        </At>
        <Twinkle x={66} y={92} />
      </>
    ),
  },
  interview: {
    back: ['#FFE08A', '#B9743C'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <rect x={26} y={44} width={62} height={48} rx={2} fill="#FFF" />
          <path d="M34 78h46M42 84h30" strokeWidth={2} />
        </Ink>
        <Words x={57} y={62} size={13} lines={['STAFF', 'MEMBER']} />
        <At x={158} y={200} s={1.95}>
          <Ink width={2}>
            <path d="M0-30v18" strokeWidth={9} />
            <path d="M0-30v18" stroke="var(--steel)" strokeWidth={5} />
            <path d="M-25-3L0-14 25-3M0-14V0" strokeWidth={7.5} />
            <path d="M-25-3L0-14 25-3M0-14V0" stroke="var(--tarmac)" strokeWidth={4} />
            <circle cx={-25} cy={0} r={3.6} fill={INK} />
            <circle cx={25} cy={0} r={3.6} fill={INK} />
            <circle cx={0} cy={2} r={3.6} fill={INK} />
            <path d="M-31-40v-17h7M31-40v-17h-7" strokeWidth={6.5} />
            <path d="M-31-40v-17h7M31-40v-17h-7" stroke="var(--tarmac)" strokeWidth={3} />
            <rect x={-24} y={-83} width={48} height={44} rx={11} fill="#2E8BFF" />
            <rect x={-28} y={-42} width={56} height={13} rx={6} fill="#2E8BFF" />
            <path d="M-15-83l15 9 15-9" fill="#FFF" />
            <path d="M-3.5-75h7l-1.4 5 4 17-6.1 7-6.1-7 4-17z" fill="var(--flame)" />
            <rect x={8} y={-68} width={13} height={9} rx={1.5} fill="#FFF" strokeWidth={1.4} />
          </Ink>
          <Words x={14.5} y={-63.5} size={4.4} lines={['CHAIR']} />
        </At>
      </>
    ),
  },
  school: {
    back: ['#BDE8FF', '#E9B86B'],
    draw: () => (
      <>
        <Ink width={2.8}>
          <rect x={20} y={36} width={104} height={62} rx={3} fill="#2F6B55" stroke="#8A4B22" strokeWidth={6} />
        </Ink>
        <Words x={72} y={67} size={16} fill="#FFF" weight={700} lines={['A REAL ONE', 'THIS TIME']} />
        <Ink>
          <Limb d="M196 116c34 6 42 40 12 52s-20 34 24 34" color="#FFE08A" width={8} edge={2.6} />
        </Ink>
        <Person x={160} y={200} s={2} top="#F0AE00" legs="#6B4A1F" skin="#A86B42" arms="hips" look="happy">
          <path d="M-14-38h28M-14-30h28" stroke="#F4FFC2" strokeWidth={3.4} />
          <path d="M-18-66c0-24 36-24 36 0 3 1 4 4 0 4h-36c-4 0-3-3 0-4z" fill="var(--flame)" />
          <path d="M-5-74h10v6l-5 3-5-3z" fill="var(--cab)" strokeWidth={2} />
        </Person>
        <Person x={64} y={204} s={1.16} top="var(--violet)" arms="up" look="happy" skin="#F1BF98">
          <path d="M-14-62c-2-18 30-18 28 0-6-8-20-8-28 0z" fill="#7A3B12" />
        </Person>
        <Person x={262} y={206} s={1.16} top="var(--pink)" arms="up" look="happy" skin="#7B4A2A">
          <path d="M-14-60c-3-20 31-20 28 0-3-9-24-9-28 0z" fill={INK} />
          <circle cx={-14} cy={-70} r={5} fill={INK} />
          <circle cx={14} cy={-70} r={5} fill={INK} />
        </Person>
      </>
    ),
  },
  trial: {
    back: ['#DAD0FF', '#8F7BDC'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <path d="M24 150h70v14H24z" fill="#FFF" />
          <path d="M34 150v-34h12v34zM54 150v-24h12v24zM74 150v-40h12v40z" fill="#EFFBFF" />
          <path d="M34 150v-18h12v18zM54 150v-12h12v12zM74 150v-26h12v26z" fill="var(--lime)" />
        </Ink>
        <At x={164} y={202} s={2.35}>
          <Ink width={1.8}>
            <path d="M-8-6v5l-5 2M8-6v5l5 2" stroke={INK} strokeWidth={5} />
            <path d="M-8-6v5l-5 2M8-6v5l5 2" stroke="var(--orange)" strokeWidth={2.6} />
            <path d="M-23-9c-5-24 4-44 23-44s28 20 23 44c-8 7-38 7-46 0z" fill="#93A0B4" />
            <path d="M-13-50c-10 8-14 24-10 41 5 4 13 5 19 5v-26l-1-6zM13-50c10 8 14 24 10 41-5 4-13 5-19 5v-26l1-6z" fill="#FFF" />
            <path d="M-13-50l-3 13 6 1-2 5 10 5M13-50l3 13-6 1 2 5-10 5" strokeWidth={1.5} />
            <path d="M-13-52c1 9 25 9 26 0l-1-6h-24z" fill="#35B58A" />
            <circle cx={0} cy={-63} r={13.5} fill="#7E8CA3" />
            <Eye x={-6.5} y={-65} r={4.6} look={1} />
            <Eye x={6.5} y={-65} r={4.6} look={1} />
            <path d="M-4-60q4-3 8 0l-4 10z" fill="#FFC94A" />
            <path d="M-3-60q3-4 6 0" fill="#FFF" strokeWidth={1.4} />
            <path d="M9-26h8v7H9zM11-26v-6M14.5-26v-5" strokeWidth={1.5} />
            <path d="M22-34c9 2 10 12 2 15" fill="#FFF" />
          </Ink>
          <At x={33} y={-20} turn={10}>
            <Ink width={1.8}>
              <rect x={-9} y={-13} width={19} height={25} rx={2} fill="#C98A4B" />
              <rect x={-6} y={-9} width={13} height={18} fill="#FFF" strokeWidth={1.3} />
              <path d="M-3-4h7M-3 0h7M-3 4h4" strokeWidth={1.2} />
              <rect x={-3} y={-16} width={7} height={5} rx={1.5} fill="var(--steel)" strokeWidth={1.4} />
            </Ink>
          </At>
        </At>
      </>
    ),
  },
  court: {
    back: ['#D79A5E', '#7A3F1C'],
    draw: () => (
      <>
        <Ink width={2.4}>
          <path d="M-20 60h400M60-20V60M140-20V60M220-20V60M300-20V60" strokeWidth={2} opacity={0.4} />
        </Ink>
        <Person x={150} y={196} s={2.25} top="#F4F0F2" skin="#F1BF98" arms="down" look="worried">
          <path d="M-13-64c-3-16 29-18 26 0-6-6-20-6-26 0z" fill="#7A3B12" />
          <path d="M-12-44h24M-14-37h28M-15-30h30" stroke={INK} strokeWidth={3.2} />
          {/* A hand up against the lights, for a better look at the gallery. */}
          <Limb d="M12-41q15-1 12-20l-9-7" color="#F4F0F2" />
          <path d="M16-71l-12 2" stroke={INK} strokeWidth={8.5} />
          <path d="M16-71l-12 2" stroke="#F1BF98" strokeWidth={4.6} />
        </Person>
        <Ink width={3}>
          <path d="M44 150h212v100H44z" fill="#A85A28" />
          <path d="M36 138h228v14H36z" fill="#C9743A" />
          <path d="M62 166h50v60H62zM126 166h50v60h-50zM190 166h50v60h-50z" fill="#8F471B" strokeWidth={2.4} />
        </Ink>
      </>
    ),
  },
  hamster: {
    back: 'field',
    draw: () => (
      <>
        <Ink width={2.8}>
          <path d="M66 200c14-34 142-34 156 0-30 14-126 14-156 0z" fill="#8A4B22" />
        </Ink>
        <Board x={146} y={186} s={2.1} w={50} h={24} post={26} fill="#F6CF92" size={17} lines={['FARM']} />
        <At x={232} y={196} s={1}>
          <Ink width={3}>
            <path d="M-18 0L0-34 18 0" strokeWidth={5} />
            <circle cx={0} cy={-34} r={26} fill="#FFF" fillOpacity={0.35} />
            <circle cx={0} cy={-34} r={20} strokeWidth={2} />
            <path d="M-26-34h52M0-60v52M-18-52l36 36M18-52l-36 36" stroke="#2E8BFF" strokeWidth={2.4} />
            <circle cx={0} cy={-34} r={4} fill="var(--cab)" />
          </Ink>
        </At>
        {[[84, 'var(--pink)'], [100, 'var(--cab)'], [196, 'var(--pink)']].map(([x, color]) => (
          <At key={x} x={Number(x)} y={194} s={1}>
            <Ink width={2.2}>
              <path d="M0 0v-16" strokeWidth={3} />
              <Puff width={2} fill={String(color)} dots={[[-4, -18, 4], [4, -18, 4], [0, -23, 4], [0, -14, 4]]} />
            </Ink>
          </At>
        ))}
      </>
    ),
  },
  wedding: {
    back: ['#FFC7DB', '#F0719E'],
    draw: () => (
      <>
        <Ink width={3.4}>
          <path d="M58 158q92-30 184 0 14 24 0 46-92 24-184 0-14-22 0-46z" fill="var(--violet)" />
          <path d="M82 164q68-18 136 0" stroke="#B493FF" strokeWidth={4} />
          <path d="M54 156l-14-8M246 156l14-8M56 206l-14 8M244 206l14 8" stroke="var(--cab)" strokeWidth={7} />
        </Ink>
        <Ink width={3.6}>
          <path
            d="M150 62c30-2 52 18 54 46 1 30-22 54-54 55-31 0-54-24-54-54 0-28 24-48 54-47zm1 27c-15 0-27 9-27 24 0 14 12 24 27 24s26-10 26-24-11-24-26-24z"
            fill="#EDA73C"
            fillRule="evenodd"
          />
          <path d="M116 88q12-13 28-15M190 126q-6 14-20 20" stroke="#FFD98A" strokeWidth={5} />
          <path d="M108 120l5 3M122 144l4-4M186 92l5-3M160 152l2-5M176 80l2 5M136 78l-2 4" stroke="#A8601A" strokeWidth={3.4} />
        </Ink>
        <Twinkle x={80} y={64} s={1.1} />
        <Twinkle x={218} y={74} s={0.8} />
      </>
    ),
  },
  will: {
    back: ['#EBD9B4', '#A46A38'],
    draw: () => (
      <>
        <Ink width={2}>
          <path d="M20 34h58v44H20zM222 40h40v56h-40z" fill="#F8ECD2" stroke="none" />
          <circle cx={49} cy={28} r={2} fill={INK} />
          <circle cx={242} cy={34} r={2} fill={INK} />
        </Ink>
        <At x={148} y={204} s={2.5}>
          <Ink width={1.7}>
            <path d="M15-4c18 4 24-12 16-24" stroke={INK} strokeWidth={8} />
            <path d="M15-4c18 4 24-12 16-24" stroke="#4B3A55" strokeWidth={4.8} />
            <path d="M-17 0c-6-22 3-42 17-42s23 20 17 42z" fill="#4B3A55" />
            <path d="M-8 0c-1-8 7-8 7 0zM1 0c0-8 8-8 7 0z" fill="#FFF" />
            <path d="M-7-28c2 8 12 8 14 0l-7-10z" fill="#FFF" />
            <path d="M-16-52l-1-20 12 7h10l12-7-1 20c3 14-7 20-16 20s-19-6-16-20z" fill="#4B3A55" />
            <path d="M-12.5-54.5q6-5 9 0-1 5-4.5 5t-4.5-5zM3.5-54.5q3-5 9 0-1 5-4.5 5t-4.5-5z" fill="var(--cab)" strokeWidth={1.5} />
            <path d="M-13-55h10M3-55h10" strokeWidth={2.2} />
            <path d="M-8-54v4M8-54v4" strokeWidth={1.7} />
            <path d="M-2-46h4l-2 2.5z" fill="var(--pink)" strokeWidth={1.2} />
            <path d="M0-43q-2 3-5 2M0-43q2 3 5 2M-13-45l-9-2M-13-42l-9 1M13-45l9-2M13-42l9 1" strokeWidth={1.2} />
          </Ink>
          <At x={0} y={-24} turn={-8}>
            <Ink width={1.5}>
              <path d="M0-9v5" />
              <path d="M-11-4h22v11h-22z" fill="#FFF3D9" />
            </Ink>
            <Words x={0} y={1.5} size={7} lines={['YOURS']} />
          </At>
        </At>
      </>
    ),
  },
  duel: {
    back: 'roundabout',
    draw: () => (
      <>
        <Person x={138} y={206} s={1.85} top="#5B2A7A" legs="#FFF3D9" skin="#F1BF98" arms="up" look="happy">
          <path d="M-14-26l-4 14 9-4zM14-26l4 14-9-4z" fill="#5B2A7A" />
          <path d="M-7-48q7 10 14 0l-2 11-5 4-5-4z" fill="#FFF" strokeWidth={2} />
          <path d="M-12-72l1-22h22l1 22z" fill="#3A1F2C" />
          <path d="M-19-71q19 6 38 0" strokeWidth={5} />
          <path d="M-11.5-78h23" stroke="var(--flame)" strokeWidth={4} />
          <path d="M-9-57q4.5-4 9-1 4.5-3 9 1-4 3-9 1-5 2-9-1z" fill="#3E2212" strokeWidth={1.6} />
        </Person>
        <At x={182} y={62} s={1.05}>
          <Ink width={2.8}>
            <path d="M-16-22h32c0 20-5 28-16 28s-16-8-16-28zM0 6v10M-10 18h20" fill="var(--cab)" />
            <path d="M-16-17c-12 0-9 15 3 15M16-17c12 0 9 15-3 15" />
          </Ink>
          <Words x={0} y={-9} size={15} lines={['1st']} />
        </At>
        <Board x={236} y={206} s={1.35} w={54} h={30} post={18} size={11} lines={['OTHER MAN', 'HERE']} />
      </>
    ),
  },
  date: {
    back: ['#C22F4E', '#5E1428'],
    draw: () => (
      <>
        <Person x={106} y={204} s={2} top="#D9A95B" legs="#D9A95B" skin="#C68A5E" arms="wave" look="happy" flip>
          <path d="M-14-26c-5 10-5 14-5 18h38c0-4 0-8-5-18z" fill="#D9A95B" />
          <path d="M0-46v36M-11-49l11 12 11-12 3 9-14 11-14-11z" fill="#EBC584" strokeWidth={2.2} />
          <path d="M-14-60c-6-24 34-24 28 0-1-6-4-9-8-10-8 3-16 2-20 10z" fill="#5A2410" />
        </Person>
        <Person x={204} y={204} s={2} top="#FFF" legs={INK} skin="#F1BF98" arms="wave" look="happy" flip>
          <path d="M-8-47h16v26H-8z" fill="#3A1F2C" strokeWidth={2.2} />
          <path d="M-6-49l6 4 6-4v8l-6-4-6 4z" fill="var(--flame)" strokeWidth={2} />
          <path d="M-13-64c-2-16 28-18 26 0-8-8-16-4-26 0z" fill={INK} />
          <path d="M-7-57q3.5-3 7 0 3.5-3 7 0" strokeWidth={2.4} />
        </Person>
        <Limb d="M142 160q14 8 28 0" color="#F1BF98" width={7} edge={2.8} />
        <Heart x={150} y={34} s={1.3} />
        <Heart x={120} y={24} s={0.75} />
        <Heart x={184} y={50} s={0.65} />
      </>
    ),
  },
  exorcism: {
    back: ['#FF9A62', '#8C4A3A'],
    draw: () => (
      <>
        <Ink width={1.8}>
          <path d="M-20 30h400M-20 60h400M-20 90h400M-20 120h400M30 0v30M10 30v30M30 60v30M10 90v30M270 30v30M300 60v30M270 90v30M310 0v30M330 120v34" opacity={0.35} />
        </Ink>
        <Ink width={3.2}>
          <path d="M76 204V16h152v188z" fill="#FFF3D9" />
          <path d="M92 204V32h120v172z" fill="#3B0F24" />
          <path d="M60 204h184v14H60z" fill="var(--steel)" />
        </Ink>
        <Words x={50} y={74} size={40} fill="#FFF3D9" lines={['9']} />
        <Person x={150} y={206} s={2.05} top="#6A2FD8" legs="var(--flame)" skin="var(--flame)" arms="hold" look="happy">
          <path d="M-14-24c-3 8-4 12-4 15h36c0-3-1-7-4-15z" fill="#6A2FD8" />
          <path d="M-8-49l8 14 8-14" fill="var(--flame)" strokeWidth={2.2} />
          <path d="M-15-25h30" stroke="var(--cab)" strokeWidth={4} />
          <path d="M-11-70c-7-3-8-10-6-16 3 6 7 7 11 8zM11-70c7-3 8-10 6-16-3 6-7 7-11 8z" fill="#FFF3D9" />
          <path d="M-15-1c0-9 14-9 14 0zM1-1c0-9 14-9 14 0z" fill="var(--pink)" />
          <path d="M-7-36H8v13H-7zM8-33q7 0 6 4t-6 3" fill="#FFF" strokeWidth={2.4} />
        </Person>
        <Words x={151} y={146} size={11} lines={['HOME']} />
      </>
    ),
  },
  parents: {
    back: ['#CDEB9E', '#C08A4E'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <rect x={18} y={34} width={86} height={56} rx={2} fill="#8FD8FF" />
          <path d="M26 52q10-10 22-4t10 14-18 8-14-18zM66 44q16-6 28 4t-2 22-16-6-10-20z" fill="#4CC94A" strokeWidth={2} />
        </Ink>
        <Person x={128} y={204} s={2.05} top="#B8763A" legs="#5E4A2A" skin="#F1BF98" arms="wave" look="happy" flip>
          <path d="M-13-62c-6-18 32-20 26 0-3-7-6-8-13-8s-10 1-13 8z" fill="#9A8F8A" />
          <path d="M-9-57c0 14 18 14 18 0-3 4-15 4-18 0z" fill="#9A8F8A" strokeWidth={2} />
          <path d="M-5-49l5 8 5-8" fill="#FFF" strokeWidth={2} />
          <circle cx={-4.5} cy={-62} r={4.2} strokeWidth={1.8} />
          <circle cx={4.5} cy={-62} r={4.2} strokeWidth={1.8} />
        </Person>
        <Person x={214} y={206} s={1.5} top="#2E8BFF" legs="#7A7F92" skin="#C68A5E" arms="hold" look="happy">
          <path d="M-14-60c-4-20 32-20 28 0-8-8-20-8-28 0z" fill={INK} />
          <path d="M-3-48h6l-1 14-2 3-2-3z" fill="var(--cab)" strokeWidth={2} />
          <circle cx={0} cy={-24} r={11} fill="#8FD8FF" />
          <path d="M-7-30q6-3 8 3t-5 7zM4-22q5-3 6 1" fill="#4CC94A" strokeWidth={1.8} />
        </Person>
      </>
    ),
  },
  arrivals: {
    back: 'field',
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M-20 138h400v110H-20z" fill="#FFF3D9" />
          <path d="M-20 152h400v100H-20z" fill="var(--sky)" />
          <path d="M66 138V74" strokeWidth={8} />
          <path d="M66 138V74" stroke="#FFF" strokeWidth={4} />
          <path d="M10 78q8-46 56-46t56 46q-14-10-28 0-14-10-28 0-14-10-28 0-14-10-28 0z" fill="var(--flame)" />
          <path d="M38 78q2-32 28-46 26 14 28 46-14-10-28 0-14-10-28 0z" fill="#FFF" />
        </Ink>
        <path d="M10 176h30M250 168h34M24 206h34M268 200h40M218 218h26" stroke="#FFF" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
        <Person x={160} y={222} s={2} top="#F1BF98" skin="#F1BF98" arms="up" look="happy">
          <path d="M-13-64c-3-17 29-17 26 0-6-6-20-6-26 0z" fill="#C2571A" />
          <path d="M-11-66h9v5q-4.5 4-9 0zM2-66h9v5q-4.5 4-9 0zM-2-65h4" fill={INK} strokeWidth={2} />
        </Person>
        <path d="M118 180h84v60h-84z" fill="var(--sky)" />
        <Ink width={3.4}>
          <path d="M96 176c0-22 128-22 128 0s-128 30-128 0z" fill="var(--pink)" />
          <path d="M112 164l10 22M150 160v27M190 161l-6 26M214 168l-14 16" stroke="#FFF" strokeWidth={8} />
          <path d="M96 176c0-22 128-22 128 0s-128 30-128 0z" />
        </Ink>
        <Ink width={2.6}>
          <path d="M194 72h20l-4 22h-12zM206 72l8-14" fill="var(--orange)" />
        </Ink>
      </>
    ),
  },
  party: {
    back: ['#8FE3D6', '#C9743A'],
    draw: () => (
      <>
        <Ink width={2.2}>
          <path d="M-10 24q80 34 160 6t220 0" />
          {[14, 44, 74, 104, 134, 164, 194, 224].map((x, i) => (
            <path key={x} d={`M${x} ${32 + Math.sin(((x + 10) / 160) * Math.PI) * 13}h16l-8 15z`} fill={['var(--pink)', 'var(--cab)', 'var(--violet)', 'var(--flame)'][i % 4]} />
          ))}
        </Ink>
        <At x={150} y={94} s={1.9}>
          <Ink width={2}>
            <path d="M-13 14V4a13 13 0 0 1 26 0v10z" fill="#A86B42" />
            <path d="M-9-9L2-34 11-8q-10 5-20-1z" fill="var(--cab)" />
            <path d="M-5-17l13 4M-2-24l8 3" stroke="var(--pink)" strokeWidth={3} />
            <circle cx={2} cy={-34} r={3.4} fill="var(--pink)" />
            <Eye x={-5} y={-2} r={3.8} look={1.3} />
            <Eye x={5} y={-2} r={3.8} look={1.3} />
          </Ink>
        </At>
        <Ink width={3.4}>
          <path d="M52 204v-74c0-16 10-20 24-20h148c14 0 24 4 24 20v74z" fill="var(--pink-deep)" />
          <path d="M150 112v46" strokeWidth={2.6} />
          <path d="M60 156h180v34H60zM150 156v34" fill="var(--pink)" />
          <path d="M34 206v-52c0-20 32-20 32 0v52zM234 206v-52c0-20 32-20 32 0v52z" fill="var(--pink-deep)" />
          <path d="M128 109c0-12 9-12 9 0M163 109c0-12 9-12 9 0" stroke={INK} strokeWidth={11} />
          <path d="M128 109c0-12 9-12 9 0M163 109c0-12 9-12 9 0" stroke="#A86B42" strokeWidth={5.5} />
        </Ink>
      </>
    ),
  },
  heist: {
    back: ['#FFD98A', '#5C4A5E'],
    draw: () => (
      <>
        <Ink width={3}>
          <rect x={26} y={26} width={108} height={66} rx={12} fill="#8FD8FF" />
          <rect x={160} y={26} width={140} height={66} rx={12} fill="#8FD8FF" />
          <path d="M26 74l34-20 28 16 46-24M160 70l40-18 34 22 40-20" stroke="#FFF" strokeWidth={4} />
          <path d="M-20 12h400" stroke="var(--flame)" strokeWidth={8} />
        </Ink>
        <Ink width={3.4}>
          <path d="M66 204V104c0-14 8-18 18-18h132c10 0 18 4 18 18v100z" fill="#2B5FD0" />
          <path d="M80 100h140v52H80z" fill="#3F7BF2" strokeWidth={2.6} />
          <path d="M56 158h188c8 0 8 26 0 26H56c-8 0-8-26 0-26z" fill="#3F7BF2" />
          <path d="M72 184v24M228 184v24" strokeWidth={8} />
        </Ink>
        {[[112, 158], [150, 158], [188, 158], [131, 139], [169, 139], [150, 120]].map(([x = 0, y = 0]) => (
          <At key={`${x}${y}`} x={x} y={y} s={1}>
            <Ink width={2.6}>
              <path d="M-19 0l5-18h28l5 18z" fill="var(--cab)" />
              <path d="M-9-12h18" stroke="#FFF6B8" strokeWidth={3} />
            </Ink>
          </At>
        ))}
        <Ink width={7}>
          <path d="M84 98l128 70" />
          <path d="M84 98l128 70" stroke="#5E5160" strokeWidth={4.5} />
        </Ink>
        <At x={196} y={118} turn={12}>
          <Ink width={2.4}>
            <path d="M-20-12h40v24h-40z" fill="#FFF" />
          </Ink>
          <Words x={0} y={0} size={12} lines={['SINGLE']} />
        </At>
      </>
    ),
  },
  final: {
    back: 'field',
    draw: () => (
      <>
        <Ink width={1.6}>
          <path d="M34 52l20 128M66 52l12 128M98 52l6 128M130 52v128M162 52v128M194 52l-6 128M226 52l-12 128M258 52l-20 128M24 76h244M28 100h236M32 124h228M36 148h220" stroke="#FFF" opacity={0.85} />
        </Ink>
        <Ink>
          <path d="M20 200V44h252v156" stroke={INK} strokeWidth={13} strokeLinejoin="miter" />
          <path d="M20 200V44h252v156" stroke="#FFF" strokeWidth={7} strokeLinejoin="miter" />
        </Ink>
        <At x={146} y={206} s={1.9}>
          <Ink width={2.1}>
            <Limb d="M-23-48q-15 0-17-14" color="var(--go-deep)" width={5} edge={2.1} />
            <Limb d="M23-48q15 0 17-14" color="var(--go-deep)" width={5} edge={2.1} />
            <path d="M-46-62c-5-8-1-13 3-10 0-7 5-7 6-1 3-5 7-2 5 4 4 0 4 6-1 9-4 3-9 3-13-2zM46-62c5-8 1-13-3-10 0-7-5-7-6-1-3-5-7-2-5 4-4 0-4 6 1 9 4 3 9 3 13-2z" fill="var(--cab)" />
            <circle cx={-16} cy={-4} r={6.5} fill="#5E3140" />
            <circle cx={16} cy={-4} r={6.5} fill="#5E3140" />
            <path d="M-23-60h46l-4 56h-38z" fill="var(--go)" />
            <path d="M-27-70c0-6 54-6 54 0l1 11h-56z" fill="var(--go-deep)" />
            <path d="M-8-70h16" stroke="#7BE39B" strokeWidth={3} />
          </Ink>
          <Words x={0} y={-33} size={29} fill="#FFF" lines={['1']} />
        </At>
      </>
    ),
  },
  theatre: {
    back: ['#3B0F24', '#A85A28'],
    draw: () => (
      <>
        <path d="M150-40L64 196q86 24 172 0z" fill="#FFF199" opacity={0.42} />
        <ellipse cx={150} cy={194} rx={86} ry={16} fill="#FFF199" opacity={0.55} />
        <Ink width={3}>
          <path d="M-20-20h84c6 80-14 150-40 220h-44zM380-20H252c-6 80 10 150 36 220h92z" fill="var(--flame)" />
          <path d="M8-20c4 90-2 150-14 216M36-20c4 80-6 150-22 210M286-20c-2 80 8 150 20 210M318-20c-2 90 4 150 14 216" stroke="var(--flame-deep)" strokeWidth={5} />
          <path d="M-20-20h400v34q-26 16-52 0-26 16-52 0-26 16-52 0-26 16-52 0-26 16-52 0-26 16-52 0-26 16-52 0-20 12-36 0z" fill="var(--flame)" />
        </Ink>
        <At x={150} y={200} s={1.9}>
          <Ink width={2.1}>
            <Limb d="M0-6v-72" color="#8A4B22" width={4} edge={2.1} />
            <path d="M-18 0L0-9 18 0" strokeWidth={7} />
            <path d="M-18 0L0-9 18 0" stroke="#8A4B22" strokeWidth={3} />
            <path d="M-13-76Q0-90 13-76" strokeWidth={6.5} />
            <path d="M-13-76Q0-90 13-76" stroke="#8A4B22" strokeWidth={2.6} />
            <path d="M-20-66q20-14 40 0l10 30-8 5-5-10 4 28c-12 6-30 6-42 0l4-28-5 10-8-5z" fill="#2E8BFF" />
            <path d="M-9-71l9 13 9-13 5 7-14 17-14-17z" fill="#7CB8FF" />
            <path d="M0-47v36" />
            <circle cx={5} cy={-38} r={1.9} fill="var(--cab)" strokeWidth={1.2} />
            <circle cx={5} cy={-27} r={1.9} fill="var(--cab)" strokeWidth={1.2} />
            <circle cx={5} cy={-16} r={1.9} fill="var(--cab)" strokeWidth={1.2} />
          </Ink>
        </At>
        {[[92, 200, -60], [208, 204, 56], [224, 196, 80]].map(([x = 0, y = 0, turn = 0]) => (
          <At key={x} x={x} y={y} s={1} turn={turn}>
            <Ink width={2.4}>
              <path d="M0 0v-26" stroke={INK} strokeWidth={6} />
              <path d="M0 0v-26" stroke="var(--go)" strokeWidth={2.6} />
              <circle cx={0} cy={-30} r={7} fill="var(--pink-deep)" />
              <path d="M-3-31q3-4 6 0-2 4-5 2" strokeWidth={1.6} />
            </Ink>
          </At>
        ))}
      </>
    ),
  },
};

/** Everything behind you in the photo. 360 wide and 236 high, like the windscreen. */
export function Missed({ id, light }: { id: string; light: Light }) {
  const art = PRESS[id];
  if (!art) return null;
  const { back, draw } = art;
  if (typeof back !== 'string') {
    return (
      <>
        <Room wall={back[0]} floor={back[1]} />
        {draw({ light })}
      </>
    );
  }
  const Backdrop = backdropOf(appointment(id).city ?? 'normal', back);
  return (
    <>
      <Backdrop light={light} />
      {draw({ light })}
    </>
  );
}
