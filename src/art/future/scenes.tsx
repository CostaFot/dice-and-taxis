import type { ReactNode } from 'react';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Board, Car, Cone, Limb, Person, Suitcase, Words } from '../props.tsx';
import type { SceneArt } from '../scenes.tsx';
import { YourFace } from '../You.tsx';
import { METRO } from './backdrops.tsx';

/** What Future City gets up to, from the back seat. How a scene works is in `../scenes.tsx`. */

/** Somebody looking the other way. */
const Back = ({ x, y, s, top, hair, arms }: { x: number; y: number; s: number; top: string; hair: string; arms?: 'down' | 'hips' }) => (
  <Person x={x} y={y} s={s} top={top} arms={arms}>
    <circle cx={0} cy={-61} r={13.4} fill={hair} />
  </Person>
);

const Suit = ({ tie = 'var(--flame)' }: { tie?: string }) => (
  <>
    <path d="M-6-48L0-38l6-10z" fill="#FFF" strokeWidth={1.8} />
    <path d="M-1.6-44h3.2l1 11-2.6 4-2.6-4z" fill={tie} strokeWidth={1.4} />
  </>
);

function Drone({ x, y, s = 1, color, sleeve, sign }: { x: number; y: number; s?: number; color: string; sleeve: string; sign?: string }) {
  return (
    <At x={x} y={y} s={s}>
      {sign && <Board x={19} y={-10} w={42} h={18} post={34} fill="#FFF" lines={[sign]} size={11} />}
      <Ink width={2.4}>
        <path d="M-9-10v8M9-10v8M-14 0h9M5 0h9" />
        <path d="M-17-38l7 9M17-38l-7 9" strokeWidth={3.4} />
        <ellipse cx={-18} cy={-40} rx={12} ry={3} fill="var(--steel)" strokeWidth={2} />
        <ellipse cx={18} cy={-40} rx={12} ry={3} fill="var(--steel)" strokeWidth={2} />
        <path d="M-16-24c0-8 6-10 16-10s16 2 16 10v6c0 7-6 9-16 9s-16-2-16-9z" fill={color} />
        <circle cx={0} cy={-24} r={6.4} fill="#FFF" strokeWidth={2} />
        <circle cx={0} cy={-23} r={2.7} fill={INK} stroke="none" />
        <path d="M-8-29.5l8 2.6 8-2.6" strokeWidth={2.6} />
      </Ink>
      {/* Borrowed. */}
      <Limb d="M-15-15q3 9 17 6" color={sleeve} width={5} edge={2} />
      <Limb d="M15-15q-3 9-17 6" color={sleeve} width={5} edge={2} />
      <Ink width={1.8}>
        <circle cx={5} cy={-8.5} r={2.8} fill="#F1BF98" />
        <circle cx={-5} cy={-8.5} r={2.8} fill="#F1BF98" />
      </Ink>
    </At>
  );
}

const Tape = ({ d, words }: { d: string; words?: ReactNode }) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={13} />
    <path d={d} fill="none" stroke="var(--cab)" strokeWidth={9} />
    <path d={d} fill="none" stroke={INK} strokeWidth={9} strokeDasharray="7 11" />
    {words}
  </>
);

export const FUTURE_SCENES = {
  skyAd: {
    outside: () => (
      <>
        <g className="hover">
          <path d="M12 2h182l-12 100H24z" fill="#0A2E44" opacity={0.42} />
          <path d="M12 2h182l-12 100H24z" fill="none" stroke="#35E6FF" strokeWidth={2.6} />
          <Words x={102} y={17} size={19} fill="#FFF" lines={['HAVE A LIE DOWN']} />
          <Ink width={2.4}>
            <path d="M40 74l26-32h96l-26 32z" fill="#FFF" />
            <path d="M40 74h96v16H40z" fill="#CFE8FF" />
            <path d="M136 74l26-32v15l-26 33z" fill="#9CC4EC" />
            <path d="M59 74l26-32M80 74l26-32M101 74l26-32M120 74l26-32M49 63h96M57 53h96" strokeWidth={1.3} opacity={0.5} />
            <path d="M44 80q4 4 0 7M58 80q4 4 0 7M72 80q4 4 0 7M86 80q4 4 0 7M100 80q4 4 0 7M114 80q4 4 0 7" strokeWidth={1.4} opacity={0.6} />
            <path d="M62 52q18-12 36-3-8 12-30 10z" fill="#FF6BA8" />
          </Ink>
          <Ink width={1.5}>
            <rect x={181} y={6} width={8} height={8} fill="#FFF" />
            <path d="M183.4 8.4l3.2 3.2M186.6 8.4l-3.2 3.2" strokeWidth={1.2} />
          </Ink>
        </g>
        <Back x={30} y={188} s={1.05} top="var(--orange)" hair="#7A3B12" arms="hips" />
        <Back x={74} y={194} s={1.25} top="var(--teal)" hair="#2A1712" />
        <Back x={172} y={190} s={1.1} top="var(--violet)" hair="#D9A441" />
      </>
    ),
  },
  survey: {
    outside: () => (
      <>
        <g fill="var(--lime)" stroke={INK} strokeWidth={1.6} className="hover">
          {[[24, 60], [44, 118], [150, 40], [176, 104], [190, 62], [20, 150], [160, 150]].map(([x = 0, y = 0]) => (
            <path key={x} d={`M${x} ${y}c5 7 6 13 0 14s-5-7 0-14z`} />
          ))}
        </g>
        <Person x={96} y={196} s={1.85} top="#2F4BA8" legs="#3B3350" arms="hold" look="happy" skin="#C98D62">
          <Limb d="M15-26V-104" color="var(--steel)" width={2.6} edge={1.6} />
          <path d="M15-112L-32-84M15-112L-14-80M15-112L15-78M15-112L42-80M15-112L58-86" strokeWidth={2} />
          <path d="M15-112Q-24-112-32-84q7-7 13-1 3-9 5-13l3 12q3-9 9-6 3 9 5 9 3-8 9-7l-3-11q6 4 8 12 7-8 12 2l3-15q6 3 6 13 5 1 20 23-4-24-43-26z" fill="var(--violet)" transform="translate(0 -2)" />
          <path d="M-13-67c1-14 25-14 26 0z" fill="#2F4BA8" />
          <path d="M-17-67h22" strokeWidth={4} />
          <g transform="translate(-9 -22) rotate(-8)">
            <rect x={-15} y={-16} width={28} height={28} rx={2} fill="#B4783A" strokeWidth={2} />
            <rect x={-12} y={-12} width={22} height={21} fill="#FFF" strokeWidth={1.4} />
            {[-8, -1, 6].map((x) => (
              <g key={x} strokeWidth={1.1}>
                <circle cx={x} cy={-4} r={3} fill="var(--cab)" />
                <path d={`M${x - 1.6}-3.6q1.6 1.8 3.2 0M${x - 1}-5v.01M${x + 1}-5v.01`} />
              </g>
            ))}
            <path d="M-9 3.5h16" strokeWidth={1.2} />
          </g>
        </Person>
        <g className="smoke" fill="none" stroke="var(--lime)" strokeWidth={3} strokeLinecap="round">
          <path d="M40 184q-6-7 0-14t0-14M156 186q-6-7 0-14t0-14" />
        </g>
      </>
    ),
  },
  purple: {
    outside: () => (
      <>
        <Car x={30} y={184} s={0.95} color="var(--teal)" front />
        <Car x={184} y={188} s={1.05} color="var(--orange)" front />
        <circle className="glow" cx={104} cy={82} r={40} fill="#B14BFF" opacity={0.45} />
        <Limb d="M104 196V120" color="var(--tarmac)" width={6} edge={2.4} />
        <Ink width={2.8}>
          <rect x={82} y={2} width={44} height={126} rx={9} fill="#2A1A2E" />
          <circle cx={104} cy={17} r={9} fill="#5E3140" />
          <circle cx={104} cy={39} r={9} fill="#5E492D" />
          <circle cx={104} cy={61} r={9} fill="#23533E" />
          <circle cx={104} cy={84} r={11} fill="#C46BFF" />
          <circle cx={104} cy={108} r={9} fill="#3E4A6B" />
          <path d="M96 105h16M96 111h16M101 100v16M107 100v16" stroke="#7C8BB8" strokeWidth={1.6} />
          <path d="M99 80q4-5 9-3" stroke="#FFF" strokeWidth={2.6} />
        </Ink>
        <Person x={146} y={186} s={1.1} top="var(--pink)" arms="hips" look="worried" skin="#8F5A3A">
          <path d="M-14-60c-3-22 31-22 28 0-6-9-22-9-28 0z" fill={INK} />
        </Person>
      </>
    ),
  },
  dune: {
    back: 'street',
    outside: ({ light }) => {
      const [sand, shade, bright] = METRO[light].sand;
      return (
        <>
          <Ink width={2.8}>
            <path d="M-16 204c30-8 42-30 52-62 10-34 34-56 58-52 34 6 34 44 56 70 16 20 40 30 66 44z" fill={sand} />
          </Ink>
          <path d="M94 91c34 6 34 44 56 70 16 20 40 30 66 44h-70c-20-26-10-48-26-72-8-14-16-28-26-42z" fill={shade} />
          <path d="M28 176q14-12 34-6M48 150q12-9 28-3M60 122q10-6 20-1M44 192q20-10 44-3" fill="none" stroke={bright} strokeWidth={3.4} strokeLinecap="round" />
          {/* It's thought of everything. */}
          <Ink width={2.4}>
            <g className="flash-a">
              <circle cx={52} cy={148} r={17} fill="var(--orange)" opacity={0.4} stroke="none" />
              <circle cx={140} cy={154} r={17} fill="var(--orange)" opacity={0.4} stroke="none" />
            </g>
            <rect x={41} y={141} width={22} height={13} rx={4} fill="#8A3B1E" />
            <rect x={129} y={147} width={22} height={13} rx={4} fill="#8A3B1E" />
            <g className="flash-a">
              <rect x={41} y={141} width={22} height={13} rx={4} fill="#FFA51F" />
              <rect x={129} y={147} width={22} height={13} rx={4} fill="#FFA51F" />
            </g>
            <rect x={72} y={152} width={46} height={17} rx={2.5} fill="var(--cab)" />
          </Ink>
          <Words x={95} y={160.5} size={14} lines={['DUN 3']} />
        </>
      );
    },
  },
  freeTrial: {
    outside: () => (
      <>
        <g className="rain" stroke="#CDEFFF" strokeWidth={2.4} strokeLinecap="round">
          {[6, 18, 30, 206, 222, 240, 262, 290, 318].map((x, i) => (
            <path key={x} d={`M${x + 20} ${(i * 47) % 90}l-5 17M${x + 24} ${((i * 47) % 90) - 90}l-5 17M${x + 16} ${((i * 47) % 90) - 190}l-5 17`} />
          ))}
        </g>
        <Puff width={2.8} fill="#DCE9F2" dots={[[56, 26, 17], [82, 14, 21], [112, 12, 22], [140, 24, 18], [98, 30, 19]]} />
        <Ink width={2.6}>
          <path d="M88 16h20" strokeWidth={5} />
          <path d="M62 38v22M134 38v22" strokeWidth={2.2} />
          <rect x={26} y={58} width={146} height={84} rx={7} fill="#FFF" />
          <path d="M26 74V65q0-7 7-7h132q7 0 7 7v9z" fill="#35E6FF" />
          <rect x={36} y={112} width={86} height={21} rx={6} fill="var(--pink-deep)" />
        </Ink>
        <Words x={99} y={92} size={15} lines={['YOUR FREE TRIAL', 'OF RAIN IS OVER']} />
        <Words x={79} y={122.5} size={14} fill="#FFF" lines={['SUBSCRIBE']} />
        <Words x={147} y={127} size={7.5} fill="#9A8A90" lines={['cancel']} />
        <Person x={16} y={192} s={1.05} top="var(--orange)" arms="hips" look="flat">
          <path d="M-14-66c2-14 26-14 28 0l-3 10-5-9-6 6-6-6-5 9z" fill="#4A2A1A" />
        </Person>
        <Person x={196} y={192} s={1.1} top="var(--go)" arms="hips" look="angry" skin="#C98D62" flip>
          <path d="M-14-66c2-14 26-14 28 0l-3 10-5-9-6 6-6-6-5 9z" fill="#241712" />
        </Person>
      </>
    ),
  },
  machine: {
    outside: () => (
      <>
        {[[30, 172, 0.62], [168, 174, 0.66]].map(([x = 0, y = 0, s = 1]) => (
          <At key={x} x={x} y={y} s={s}>
            <Ink width={3.4}>
              <path d="M-8-12V0M8-12V0" strokeWidth={5} />
              <rect x={-20} y={-88} width={40} height={78} rx={7} fill="#7C8C99" />
              <rect x={-13} y={-78} width={26} height={20} rx={3} fill="#17303A" />
              <path d="M-7-70v.01M7-70v.01M-5-63q5-3 10 0" stroke="#7FF2C8" strokeWidth={3} />
              <circle cx={0} cy={-98} r={11} fill="var(--blue)" />
            </Ink>
          </At>
        ))}
        <At x={98} y={197} s={1.5}>
          <Limb d="M-9-14V-2M9-14V-2" color="#5E6F7C" width={5} edge={2} />
          <Ink width={2.4}>
            <path d="M-17 0c0-5 13-5 13 0zM4 0c0-5 13-5 13 0z" fill={INK} />
          </Ink>
          <Limb d="M-22-50q-17 7-5 20" color="#5E6F7C" width={5} edge={2} />
          <Limb d="M22-50q17 7 5 20" color="#5E6F7C" width={5} edge={2} />
          <Ink width={2.6}>
            <rect x={-23} y={-86} width={46} height={74} rx={7} fill="#93A5B2" />
            <path d="M-23-79q0-7 7-7h32q7 0 7 7v5h-46z" fill="var(--flame)" />
            <rect x={-16} y={-68} width={32} height={23} rx={3} fill="#17303A" />
            <path d="M-8-61q-2 4 0 5M8-61q2 4 0 5" stroke="#7FF2C8" strokeWidth={2.6} />
            <path d="M-5-49q5-4 10 0" stroke="#7FF2C8" strokeWidth={2.2} />
            <path d="M-13-38h12M-13-32h8" strokeWidth={2} />
            <rect x={5} y={-40} width={11} height={9} rx={1.5} fill="var(--cab)" strokeWidth={1.8} />
            <path d="M-9-24H9" strokeWidth={3} />
            <path d="M-6-23.4h12v11q-3-3-6 0t-6 0z" fill="#FFF" strokeWidth={1.8} />
            <path d="M0-86v-6" strokeWidth={3.4} />
            <circle cx={0} cy={-104} r={13} fill="var(--blue)" />
          </Ink>
          <Words x={0} y={-104} size={19} fill="#FFF" lines={['P']} />
        </At>
      </>
    ),
  },
  acquired: {
    outside: () => (
      <>
        <g className="hover">
          <Ink width={2.4}>
            <path d="M156 74v70M138 72l-8 66M174 72l10 64" strokeWidth={1.8} />
            <circle cx={156} cy={42} r={34} fill="#35E6FF" />
            <path d="M156 42V8a34 34 0 0 1 32 44z" fill="var(--pink)" />
            <path d="M156 42l32 10a34 34 0 0 1-30 24z" fill="var(--cab)" />
            <path d="M134 26q6-8 13-10" stroke="#FFF" strokeWidth={4} />
          </Ink>
        </g>
        {[[128, '#4A3B6B'], [156, '#2F4BA8'], [184, '#5E3553']].map(([x, top]) => (
          <Person key={x} x={x as number} y={174} s={0.86} top={top as string} arms="up" look="happy" skin="#E8B08A">
            <Suit tie="var(--cab)" />
          </Person>
        ))}
        <Ink width={2.4}>
          <path d="M104 146h98v17h-98z" fill="#FFF" />
        </Ink>
        <Words x={153} y={154.5} size={12.5} lines={['NOW ONE COMPANY']} />
        <Person x={58} y={206} s={2.25} top="#23306B" legs="#23306B" arms="shake" look="happy" skin="#A86B42">
          <Suit tie="var(--pink)" />
          <path d="M-14-58c-4-24 32-26 28 0-2-8-6-11-13-11-8 0-12 4-15 11zM-14-60c-3 8-3 12 0 16l4-5z" fill="#1E1210" />
          <path d="M-13-45L9-22l5-1-22-26z" fill="var(--cab)" strokeWidth={1.8} />
          <g transform="translate(-17 -16) rotate(-10)">
            <rect x={-11} y={-14} width={20} height={24} rx={1.5} fill="#FFF" strokeWidth={1.8} />
            <path d="M-7-9H5M-7-4H5M-7 1h7" strokeWidth={1.2} />
            <circle cx={3} cy={6} r={3.4} fill="var(--flame)" strokeWidth={1.2} />
          </g>
        </Person>
      </>
    ),
    // They don't hang about.
    inside: () => (
      <g transform="rotate(-9 234 164)">
        <Ink width={2.4}>
          <circle cx={234} cy={164} r={20} fill="var(--flame)" />
          <circle cx={234} cy={164} r={16} stroke="#FFF" strokeWidth={1.6} />
        </Ink>
        <Words x={234} y={164} size={14} fill="#FFF" lines={['SOLD']} />
      </g>
    ),
  },
  gate: {
    outside: () => (
      <>
        <path className="hover" d="M30 104h142v16H30z" fill="#35E6FF" opacity={0.42} />
        <Ink width={2.8}>
          <path d="M2 196V46q0-20 20-20h158q20 0 20 20v150h-28V62H30v134z" fill="#E4E6E2" />
          <path d="M2 150h28M2 164h28M172 150h28M172 164h28" stroke="var(--cab-deep)" strokeWidth={7} />
          <path d="M2 143h28v28H2zM172 143h28v28h-28z" strokeWidth={2.2} />
          <circle cx={16} cy={104} r={8} fill={INK} />
          <circle cx={186} cy={104} r={8} fill={INK} />
          <rect x={34} y={6} width={134} height={50} rx={6} fill="#10202E" />
        </Ink>
        <circle className="glow" cx={16} cy={104} r={4} fill="var(--flame)" />
        <circle className="glow" cx={186} cy={104} r={4} fill="var(--flame)" />
        <g stroke="#35E6FF" strokeWidth={2.2} fill="none" strokeLinecap="round">
          {[58, 101, 144].map((x, i) => (
            <g key={x} strokeDasharray={i === 2 ? '3 4' : undefined}>
              <circle cx={x} cy={21} r={8} fill={i === 2 ? 'none' : '#35E6FF'} fillOpacity={0.35} />
              <path d={`M${x - 14} 41c0-12 28-12 28 0z`} fill={i === 2 ? 'none' : '#35E6FF'} fillOpacity={0.35} />
            </g>
          ))}
        </g>
        {[58, 101, 144].map((x, i) => (
          <Words key={x} x={x + i * 0.001} y={49} size={9.5} fill="#D4FF3D" lines={['HELLO']} />
        ))}
      </>
    ),
  },
  lift: {
    outside: () => (
      <>
        <Ink width={2.8}>
          <path d="M-6 200l22-12h172l26 12z" fill="#3E3540" />
          <path d="M8 196l-14-8M30 200l-9-13M196 194l18-9M172 200l7-13" strokeWidth={2.2} />
          <path d="M14 194V34h176v160z" fill="var(--steel)" />
          <path d="M34 192V58h136v134z" fill="#FFE3A0" />
          <path d="M34 192V58h11v134zM159 192V58h11v134z" fill="#8F9DA8" />
          <rect x={70} y={38} width={64} height={16} rx={3} fill="#17060C" />
          <path d="M102 34V-20M94 34V-20" strokeWidth={2} />
        </Ink>
        <Words x={96} y={46.5} size={14} fill="var(--orange)" lines={['STREET']} />
        <path d="M122 42.5h8l-4 7z" fill="var(--orange)" />
        {[
          [62, 168, 0.98, '#5E6F7C', '#F1BF98', '#7A3B12'],
          [89, 168, 0.98, 'var(--violet)', '#8F5A3A', '#1E1210'],
          [116, 168, 0.98, '#3E8F4E', '#E8B08A', '#D9A441'],
          [143, 168, 0.98, 'var(--maroon)', '#C98D62', '#3A2A20'],
          [56, 190, 1.12, '#2F4BA8', '#C98D62', '#241712'],
          [87, 190, 1.12, 'var(--orange)', '#F1BF98', '#B4581A'],
          [118, 190, 1.12, '#3B3350', '#7B4A2A', '#1E1210'],
          [149, 190, 1.12, 'var(--teal)', '#F1BF98', '#8A8088'],
        ].map(([x, y, s, top, skin, hair]) => (
          <Person key={`${x}`} x={x as number} y={y as number} s={s as number} top={top as string} skin={skin as string} look="flat">
            <path d="M-13-64c0-15 26-15 26 0-7-6-19-6-26 0z" fill={hair as string} />
          </Person>
        ))}
      </>
    ),
  },
  fountain: {
    outside: () => (
      <>
        <Ink width={2.6}>
          <g className="hover">
            <path d="M60 96q-4-34-30-26M60 96q4-34 30-26M60 96V44M60 128q-10-42-46-20M60 128q10-42 46-20" stroke={INK} strokeWidth={8} />
            <path d="M60 96q-4-34-30-26M60 96q4-34 30-26M60 96V44M60 128q-10-42-46-20M60 128q10-42 46-20" stroke="#7FE3FF" strokeWidth={4.4} />
          </g>
          <path d="M55 176V92h10v84z" fill="#E4E0D4" />
          <path d="M30 122h60q-4 14-30 14t-30-14z" fill="#E4E0D4" />
          <path d="M42 90h36q-3 9-18 9t-18-9z" fill="#E4E0D4" />
          <path d="M2 168h116l-9 28H11z" fill="#E4E0D4" />
          <path d="M2 168h116" stroke="#7FE3FF" strokeWidth={6} />
          <path d="M-1 172h122" />
        </Ink>
        {[[130, 172, 0.86, 'var(--violet)', '#F1BF98', '#7A3B12'], [152, 172, 0.86, 'var(--go)', '#8F5A3A', '#1E1210'], [174, 172, 0.86, 'var(--orange)', '#E8B08A', '#D9A441'], [196, 172, 0.86, 'var(--pink)', '#C98D62', '#3A2A20']].map(([x, y, s, top, skin, hair]) => (
          <Person key={x} x={x as number} y={y as number} s={s as number} top={top as string} skin={skin as string} look="worried" arms="hold">
            <path d="M-13-64c0-15 26-15 26 0-7-6-19-6-26 0z" fill={hair as string} />
            <path d="M-5-36h10l-1.6 11h-6.8z" fill="#FFF" strokeWidth={1.8} />
          </Person>
        ))}
        <Board x={64} y={186} w={82} h={24} post={16} fill="var(--flame)" ink="#FFF" lines={['NO FOUNTAIN']} size={14} />
      </>
    ),
  },
  drones: {
    outside: () => (
      <>
        <Drone x={30} y={148} s={0.78} color="#9FE5C8" sleeve="var(--flame)" />
        <Drone x={74} y={146} s={0.78} color="#FFC9A0" sleeve="#2F4BA8" sign="CRISPS" />
        <Drone x={128} y={146} s={0.78} color="#B9C3FF" sleeve="var(--go)" />
        <Drone x={176} y={148} s={0.78} color="#FFE08A" sleeve="var(--violet)" />
        <Drone x={44} y={192} s={1.25} color="#FFE08A" sleeve="#FFF" />
        <Drone x={112} y={196} s={1.45} color="#7FE3F2" sleeve="var(--pink)" sign="SNACKS" />
        <Drone x={186} y={192} s={1.2} color="#FF9FB8" sleeve="var(--orange)" />
      </>
    ),
  },
  lobby: {
    outside: ({ light }) => {
      const { walls, slit, neon } = METRO[light];
      return (
        <>
          <Ink width={2.8}>
            <path d="M-14 204l20-14h186l24 14z" fill="#3E3540" />
            <path d="M4 192V-20h190v212z" fill={walls[0]} />
            <path d="M194 192V-20h20l0 206z" fill={walls[1]} />
          </Ink>
          <Ink width={2}>
            {[0, 1, 2, 3].flatMap((c) =>
              [0, 1, 2].map((r) => (
                <g key={`${c} ${r}`}>
                  <rect x={14 + c * 46} y={4 + r * 34} width={32} height={17} fill={slit} />
                  <path d={`M${10 + c * 46} ${23 + r * 34}h40v7h-40z`} fill={walls[2]} />
                </g>
              )),
            )}
          </Ink>
          <Person x={78} y={76} s={0.62} top="var(--pink)" arms="wave" look="worried" skin="#E8B08A">
            <path d="M-14-60c-3-22 31-22 28 0-6-9-22-9-28 0z" fill="#8A4A14" />
          </Person>
          <Ink width={2.4}>
            <path d="M56 56h40v8H56z" fill={walls[2]} />
            <path d="M46 192v-62h108v62z" fill="#FFE3A0" />
            <path d="M100 130v62M73 130v62M127 130v62" strokeWidth={2.2} />
            <path d="M40 130h120l8-12H32z" fill={neon[1]} />
            <circle cx={95} cy={162} r={2} fill={INK} />
            <circle cx={105} cy={162} r={2} fill={INK} />
            <rect x={14} y={140} width={24} height={30} fill="#8F9DA8" />
            <path d="M14 150h24M14 160h24M26 140v30" strokeWidth={1.8} />
          </Ink>
          <Words x={100} y={109} size={19} fill={light === 'night' ? '#FFF' : INK} lines={['No. 40']} />
          <path d="M176 200q22-6 30-22M192 204q22-6 34-26" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />
        </>
      );
    },
  },
  smallCloud: {
    outside: () => null,
    inside: () => (
      <>
        <Limb d="M146 240l-10-46" color="var(--steel)" width={5} edge={2.4} />
        <Ink width={2.8}>
          <circle cx={135} cy={191} r={9} fill="var(--flame)" />
        </Ink>
        <g stroke="#4DB8FF" strokeWidth={3} strokeLinecap="round">
          {[[104, 152], [118, 160], [134, 150], [150, 162], [166, 152], [110, 178], [128, 176], [158, 184], [144, 204], [116, 206]].map(([x = 0, y = 0]) => (
            <path key={x} d={`M${x} ${y}l-3 12`} />
          ))}
        </g>
        <g className="hover">
          <Puff width={3} fill="#C9D8E6" dots={[[94, 122, 17], [116, 106, 23], [146, 102, 25], [174, 116, 19], [134, 126, 22], [156, 128, 18]]} />
          <Ink width={2.6}>
            <path d="M120 112q4-4 8 0M144 112q4-4 8 0M130 122q6-5 12 0" />
            <path className="flash-a" d="M172 130l-9 15h8l-6 15 17-20h-9l7-10z" fill="var(--cab)" />
          </Ink>
        </g>
        <At x={42} y={236} s={1} turn={-16}>
          <Ink width={3}>
            <rect x={-22} y={-78} width={44} height={92} rx={9} fill="#3B3350" />
            <circle cx={0} cy={-50} r={14} fill="var(--flame)" />
            <path d="M-7-55q5-6 11-3" stroke="#FFF" strokeWidth={3} />
            <circle cx={-10} cy={-24} r={4} fill="var(--cab)" strokeWidth={2} />
            <circle cx={10} cy={-24} r={4} fill="var(--sky)" strokeWidth={2} />
          </Ink>
        </At>
      </>
    ),
  },
  bollard: {
    outside: () => (
      <>
        <path d="M66-10h52l54 200q-80 22-160 0z" fill="#FFF199" opacity={0.42} />
        <Tape d="M-14 128q56 26 112 4t120 6" />
        <At x={92} y={194} s={1.6}>
          <Ink width={2.4}>
            <ellipse cx={0} cy={0} rx={24} ry={6} fill="#6B5A61" />
            <path d="M-14-2v-52c0-14 28-14 28 0v52q-14 5-28 0z" fill="var(--cab-deep)" />
            <path d="M-14-42q14 5 28 0v9q-14 5-28 0zM-14-24q14 5 28 0v9q-14 5-28 0z" fill="#FFF" />
            <g transform="rotate(7 2 -36)">
              <rect x={-10} y={-50} width={22} height={27} rx={1.5} fill="#FFF" strokeWidth={2} />
              <path d="M-10-50h22v6h-22z" fill="var(--flame)" strokeWidth={1.8} />
              <path d="M-6-39H8M-6-34H8M-6-29H2" strokeWidth={1.4} />
              <path d="M-4-53H6v5H-4z" fill="#E9DFC8" strokeWidth={1.4} />
            </g>
          </Ink>
        </At>
        {/* Unit 404's, and it's not finished writing. */}
        <g transform="translate(6 -30)">
          <Limb d="M252 226q-46-26-72-56" color="#EEF1F5" width={18} edge={3} />
          <Limb d="M222 206l-14-11" color="#2453C6" width={18} edge={0} />
          <Ink width={2.4}>
            <path d="M184 174q-14-2-16-14l12-8q12 5 14 15z" fill="#C3CCD6" />
            <g transform="rotate(-14 154 152)">
              <rect x={136} y={132} width={32} height={40} rx={2} fill="#FFF" />
              <path d="M136 132h32v9h-32z" fill="#2453C6" />
              <path d="M142 149h20M142 156h20M142 163h10" strokeWidth={1.6} />
            </g>
          </Ink>
        </g>
      </>
    ),
  },
  reboot: {
    outside: () => (
      <g stroke="#FFF" strokeWidth={4} strokeLinecap="round" opacity={0.8} className="wave">
        <path d="M10 150l36-16M-4 118l34-8M22 178l34-22M190 142l-20-12M196 112l-22-4M6 86l28-2" />
      </g>
    ),
    inside: () => (
      <>
        <circle cx={104} cy={98} r={52} fill="#0B2A6B" opacity={0.62} />
        <g fill="none" strokeLinecap="round">
          <circle cx={104} cy={90} r={27} stroke="#4C7BE8" strokeWidth={9} />
          <path className="spin" style={{ transformOrigin: '104px 90px' }} d="M104 63a27 27 0 0 1 27 27" stroke="#FFF" strokeWidth={9} />
          <circle cx={104} cy={98} r={52} stroke={INK} strokeWidth={3} />
        </g>
        <Words x={104} y={134} size={13} fill="#FFF" lines={['ONE MOMENT']} />
      </>
    ),
  },
  thursday: {
    outside: () => (
      <>
        <g className="hover">
          <Ink width={2.6}>
            <rect x={20} y={26} width={76} height={92} rx={5} fill="#FFF" />
            <path d="M20 48V31q0-5 5-5h66q5 0 5 5v17z" fill="var(--flame)" />
            <path d="M38 20v12M78 20v12" strokeWidth={4} />
            <circle cx={58} cy={72} r={11} fill="#7C6B75" />
            <path d="M34 108c0-24 48-24 48 0z" fill="#7C6B75" />
          </Ink>
          <Words x={58} y={38} size={14} fill="#FFF" lines={['NEXT WEEK']} />
          <Words x={58} y={73} size={16} fill="#FFF" lines={['?']} />
        </g>
        <Person x={142} y={198} s={1.85} top="#1F3FA8" legs="#1B2348" arms="wave" look="calm" skin="#C98D62">
          <path d="M-14-58c-3-20 31-20 28 0-3-7-25-7-28 0zM-14-59q-5 9 0 14l4-6zM14-59q5 9 0 14l-4-6z" fill="#3A1F14" />
          <path d="M-16-67c-1-15 33-15 32 0-10-5-22-5-32 0z" fill="#1B2348" />
          <path d="M-14-67q14-6 28 0" stroke="#35E6FF" strokeWidth={3} />
          <path d="M-4-76l4-3 4 3-1 5h-6z" fill="var(--cab)" strokeWidth={1.6} />
          <path d="M-8-47l8 7 8-7" strokeWidth={2} />
          <path d="M3-36l3.5-2 3.5 2v5l-3.5 2-3.5-2z" fill="#35E6FF" strokeWidth={1.5} />
          <path d="M-14-26h28" stroke="var(--cab)" strokeWidth={4} />
        </Person>
      </>
    ),
  },
  blink: {
    outside: () => (
      <>
        <Limb d="M24 196V96M176 190V96" color="var(--tarmac)" width={6} edge={2.4} />
        <Ink width={2.8}>
          <rect x={4} y={4} width={190} height={114} rx={9} fill="#151B2E" />
          <path d="M18 62q82-74 162 0-80 70-162 0z" fill="#FFF" />
          <g className="look">
            <circle cx={99} cy={61} r={29} fill="#00C9DD" />
            <circle cx={99} cy={61} r={14} fill={INK} />
            <circle cx={109} cy={50} r={6.5} fill="#FFF" stroke="none" />
            <path d="M99 34v8M99 80v8M72 61h8M118 61h8" stroke="#0A6D7A" strokeWidth={2.2} />
          </g>
          <path d="M18 62q82-74 162 0" strokeWidth={6} />
        </Ink>
        <Words x={99} y={108} size={15} fill="#D4FF3D" lines={['BLINK TO JOIN']} />
        <g fill="#D4FF3D" className="wave">
          <path d="M84 156l16-18 16 18h-9v14H93v-14z" />
        </g>
      </>
    ),
  },
  billboard: {
    outside: ({ you }) => (
      <>
        <Limb d="M34 190v-60M160 186v-60" color="var(--tarmac)" width={7} edge={2.4} />
        <Ink width={3}>
          <rect x={4} y={2} width={186} height={132} rx={4} fill="#BDF3EC" />
        </Ink>
        <clipPath id="billboard">
          <rect x={5.5} y={3.5} width={183} height={129} rx={3} />
        </clipPath>
        <g clipPath="url(#billboard)">
          <circle cx={62} cy={74} r={56} fill="#FFF" opacity={0.55} />
          <svg x={-2} y={8} width={128} height={128}>
            {you && <YourFace you={you} face="grin" />}
          </svg>
          <At x={150} y={112} s={1.1} turn={7}>
            <Ink width={2.4}>
              <path d="M-14-56h28l3 40h-34z" fill="var(--pink)" />
              <path d="M-9-16H9V-6H-9z" fill="#FFF" />
              <path d="M-17-58h34v5h-34z" fill="var(--pink-deep)" />
              <path d="M-6-25c-3-8-1-17 3-17 5 0 4 6 5 9 2 4 4 9 0 11s-7 1-8-3z" fill="#FFF" strokeWidth={1.8} />
              <path d="M-3-44v.01M1-45v.01M5-43v.01" strokeWidth={3} stroke="#FFF" />
            </Ink>
          </At>
          <path d="M4 114h186v22H4z" fill="var(--pink-deep)" />
        </g>
        <Words x={97} y={124} size={17} fill="#FFF" lines={['MY FEET FEEL GREAT']} />
        <Back x={84} y={204} s={0.85} top="var(--orange)" hair="#3A2A20" />
        <Back x={110} y={202} s={0.82} top="var(--violet)" hair="#D9A441" />
      </>
    ),
  },
  washer: {
    outside: () => (
      <>
        <g className="hover" fill="#FFF" stroke={INK} strokeWidth={1.8} opacity={0.9}>
          <circle cx={42} cy={64} r={7} />
          <circle cx={62} cy={44} r={4.5} />
          <circle cx={30} cy={42} r={4} />
          <circle cx={78} cy={66} r={3.4} />
        </g>
        <Suitcase x={26} y={196} s={1.05} color="var(--teal)" />
        <Limb d="M112 150q30 4 30-24" color="var(--steel)" width={9} edge={2.4} />
        <path d="M124 146l3 6M133 141l6 4M137 133l8 1" stroke={INK} strokeWidth={2} strokeLinecap="round" />
        <Limb d="M144 134V104" color="#C08A4E" width={4} edge={2} />
        <Ink width={2.6}>
          <path d="M104 66l80-7 4 42-80 6z" fill="#D9A566" />
          <path d="M112 74l8-1M176 92l7-1" strokeWidth={1.6} />
        </Ink>
        <g transform="rotate(-5 146 83)">
          <Words x={146} y={83} size={21} lines={['SEASIDE']} />
        </g>
        <At x={82} y={198} s={1.5}>
          <Ink width={2.4}>
            <path d="M-20-2v3M20-2v3" strokeWidth={5} />
            <rect x={-26} y={-62} width={52} height={60} rx={5} fill="#FFF" />
            <path d="M-26-50h52" strokeWidth={2} />
            <circle cx={-18} cy={-56} r={2.6} fill="var(--flame)" strokeWidth={1.6} />
            <rect x={-8} y={-59} width={26} height={6} rx={2} fill="#BDEBFF" strokeWidth={1.6} />
            <circle cx={0} cy={-26} r={18} fill="var(--steel)" />
            <circle cx={0} cy={-26} r={13} fill="#8FE0FF" />
            <path className="slosh" d="M-12.6-23q6-5 12.6 0t12.6 0c0 14-25 14-25.2 0z" fill="#2E8BFF" strokeWidth={1.8} />
            <path d="M-5-31v.01M5-31v.01" strokeWidth={4} />
            <path d="M-32-61q32-10 64 0-8 7-32 7t-32-7z" fill="#F0C96A" />
            <path d="M-16-65c0-16 32-16 32 0z" fill="#F0C96A" />
            <path d="M-16-66q16 5 32 0" stroke="var(--pink-deep)" strokeWidth={3.4} />
          </Ink>
        </At>
      </>
    ),
  },
  levelCrossing: {
    outside: () => (
      <>
        <g fill="none" stroke="#5E8A4C" strokeWidth={4} strokeLinecap="round">
          <path d="M70 172q-4-9-9-11M70 172q0-11 3-14M70 172q5-8 10-9M150 168q-4-9-9-11M150 168q0-11 3-14M150 168q5-8 10-9M116 176q-3-7-7-8M116 176q3-8 7-9" />
        </g>
        <Limb d="M26 198V34" color="#EFE9DC" width={6} edge={2.4} />
        <Ink width={2.6}>
          <g transform="rotate(28 26 34)">
            <rect x={-12} y={28} width={76} height={12} rx={2} fill="#FFF" />
          </g>
          <g transform="rotate(-28 26 34)">
            <rect x={-12} y={28} width={76} height={12} rx={2} fill="#FFF" />
          </g>
          <path d="M4 74h44v22H4z" fill="#2A1A20" />
          <circle cx={15} cy={85} r={7.4} fill="#5E1A1A" strokeWidth={2} />
          <circle cx={37} cy={85} r={7.4} fill="#5E1A1A" strokeWidth={2} />
        </Ink>
        <circle className="flash-a" cx={15} cy={85} r={6.4} fill="#FF4A3D" />
        <circle className="flash-b" cx={37} cy={85} r={6.4} fill="#FF4A3D" />
        <Ink width={2.8}>
          <path d="M20 134h186v13H20z" fill="#FFF" />
          <path d="M44 134h22v13H44zM90 134h22v13H90zM136 134h22v13h-22zM182 134h22v13h-22z" fill="var(--flame)" />
          <path d="M8 126h26v30H8z" fill="var(--tarmac)" />
        </Ink>
        <Limb d="M160 134V74" color="var(--tarmac)" width={4} edge={2.2} />
        <Ink width={2.6}>
          <circle cx={160} cy={60} r={17} fill="#FFF" />
          <path d="M160 60l-9 6M160 60l9 7" strokeWidth={3} />
          <path d="M160 46v3M160 71v3M146 60h3M171 60h3" strokeWidth={2} />
        </Ink>
      </>
    ),
  },
  permit: {
    outside: () => (
      <g transform="translate(0 -14)">
        <Ink width={1.8}>
          <rect x={132} y={92} width={28} height={15} rx={1.5} fill="#FFF" />
        </Ink>
        <Words x={146} y={99.6} size={7.4} lines={['PERMITS']} />
        <Limb d="M154 214v-68" color="var(--tarmac)" width={5} edge={2.2} />
        <Ink width={2.8}>
          <path d="M80 138h122v13H80z" fill="#FFF" />
          <path d="M94 138h20v13H94zM134 138h20v13h-20zM174 138h20v13h-20z" fill="var(--flame)" />
          <path d="M8 216V74h84v142z" fill="#2F4BA8" />
          <path d="M20 146V88h60v58z" fill="#FFE3A0" />
          <path d="M-2 74h104l-12-18H10z" fill="var(--cab)" />
        </Ink>
        <Person x={50} y={186} s={1.5} top="#3B4A5E" look="calm" arms="hold" skin="#E8B08A">
          <path d="M-15-67c-1-13 31-13 30 0z" fill="#23306B" />
          <path d="M-19-67h30" strokeWidth={4} />
          <path d="M-7-55q7-5 14 0-2 4-7 2-5 2-7-2z" fill="#8A8088" strokeWidth={1.8} />
        </Person>
        <Ink width={2.6}>
          <path d="M8 216v-70h84v70z" fill="#2F4BA8" />
          <path d="M2 146h96v7H2z" fill="#FFF" />
          <rect x={16} y={158} width={68} height={27} rx={3} fill="#FFF" />
        </Ink>
        <Words x={50} y={171.5} size={12.5} lines={['PERMIT', 'HOLDERS ONLY']} />
      </g>
    ),
  },
  personality: {
    outside: () => (
      <>
        <At x={40} y={184} s={1}>
          <Ink width={2.8}>
            <path d="M-24 0l6-76h36l6 76" fill="#B4783A" />
            <path d="M-22-6l5-66h34l5 66z" fill="#FFF" />
          </Ink>
          <Words x={0} y={-52} size={17} fill="var(--pink-deep)" lines={['NEW', 'YOU']} />
          <Words x={0} y={-21} size={12} lines={['FREE!']} />
        </At>
        <Person x={128} y={198} s={1.85} top="#FFF" legs="var(--teal)" arms="hold" look="happy" skin="#F1BF98">
          <path d="M-14-58c-6-27 34-27 28 0-1-9-6-13-14-13s-12 5-14 13z" fill="var(--pink)" />
          <path d="M-14-58q-7 10-1 17l5-7zM14-58q7 10 1 17l-5-7z" fill="var(--pink)" />
          <path d="M13-62q5 4 1 9l-7 2" strokeWidth={2} />
          <circle cx={13} cy={-62} r={3} fill="var(--teal)" strokeWidth={1.8} />
          <path d="M-14-46h6l2 24h-9zM14-46h-6l-2 24h9z" fill="#7FE8DA" strokeWidth={1.8} />
          <path d="M-30-27h60v6h-60z" fill="#B4783A" />
          {(
            [
              [-23, 'var(--cab)'],
              [-10, '#35E6FF'],
              [3, '#D4FF3D'],
              [16, '#C46BFF'],
            ] as const
          ).map(([x, color]) => (
            <g key={x}>
              <path d={`M${x} -27v-11h8v11z`} fill={color} strokeWidth={1.7} />
              <path d={`M${x - 0.8} -41h9.6v3.6h-9.6z`} fill="#6E5862" strokeWidth={1.4} />
            </g>
          ))}
        </Person>
        <g className="twinkle" stroke="#FFF" strokeWidth={3} strokeLinecap="round">
          <path d="M78 116v12M72 122h12" />
        </g>
      </>
    ),
  },
  loading: {
    outside: () => (
      <>
        <path d="M-20-10h400v176H-20z" fill="#E9EEF2" />
        <g fill="#CBD5DD">
          {Array.from({ length: 96 }, (_, i) => {
            const [c, r] = [i % 16, Math.floor(i / 16)];
            return (c + r) % 2 === 0 ? <rect key={i} x={-20 + c * 25} y={-10 + r * 25} width={25} height={25} /> : null;
          })}
        </g>
        {/* All that's come through so far. */}
        <g fill="none" stroke="#00A9BD" strokeWidth={2}>
          <path d="M150 100L-34 196M150 100l200 96M150 100L54 196M150 100l110 96M-20 166h400M20 148h270M66 130h176M100 116h108" />
          <path d="M96 116V20H30v110M30 20L-20-4M204 116V44h56v82" strokeDasharray="7 6" />
        </g>
        <Limb d="M52 196v-30M148 196v-30" color="var(--tarmac)" width={5} edge={2.2} />
        <Ink width={2.8}>
          <rect x={14} y={88} width={172} height={80} rx={6} fill="#FFF" />
          <rect x={30} y={138} width={140} height={17} rx={8} fill="#D5DEE6" />
        </Ink>
        <g className="loading">
          <rect x={32} y={140} width={136} height={13} rx={6.5} fill="var(--pink-deep)" />
        </g>
        <Words x={100} y={113} size={18} lines={['THE REST OF', 'THE ROAD IS LOADING']} />
      </>
    ),
  },
  wall: {
    outside: ({ light }) => {
      const { walls, road, kerb, sky } = METRO[light];
      return (
        <>
          <Ink width={2.8}>
            <path d="M-20 188V44h400v144z" fill={walls[0]} />
            <path d="M-20 62h400M-20 44v18" strokeWidth={2.2} />
            <path d="M34 62v126M178 62v126M250 62v126" strokeWidth={2} opacity={0.55} />
          </Ink>
          {/* It isn't the first time. */}
          <Ink width={2.8}>
            <path d="M58 188v-38c0-6 5-10 11-11l10-26c2-6 52-6 54 0l10 26c6 1 11 5 11 11v38h-14v-8H72v8z" fill={sky} />
            <path d="M60 188l24-34h44l24 34z" fill={road} stroke="none" />
            <path d="M58 170l14-4M154 170l-12-4" stroke={kerb} strokeWidth={5} />
            <path d="M104 156v5M104 168v8" stroke="var(--cab)" strokeWidth={3.4} />
            <path d="M79 113l-9-10 6-9M133 113l8-11-5-8M58 150l-12-5-5 7M154 150l11-6M106 108l-2-11 6-8" strokeWidth={2} />
            <path d="M58 188v-38c0-6 5-10 11-11l10-26c2-6 52-6 54 0l10 26c6 1 11 5 11 11v38h-14v-8H72v8z" />
            <path d="M30 194l3-9h13l4 9zM160 196l5-8 12 2 2 6zM12 196l6-6 7 6z" fill={walls[2]} strokeWidth={2.2} />
          </Ink>
          <Ink width={2.4}>
            <rect x={26} y={66} width={92} height={20} rx={2} fill="var(--cab)" transform="rotate(-3 72 76)" />
          </Ink>
          <g transform="rotate(-3 72 76)">
            <Words x={72} y={76} size={14} lines={['NOT A SHORTCUT']} />
          </g>
          <Cone x={194} y={184} s={0.9} />
        </>
      );
    },
  },
} satisfies Record<string, SceneArt>;
