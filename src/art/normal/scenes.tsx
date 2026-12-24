import { TONES } from '../backdrops.tsx';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Board, Car, Limb, Person, Words } from '../props.tsx';
import type { SceneArt } from '../scenes.tsx';

/** What Normal City's own conditions look like from the back seat. How a scene works is in `../scenes.tsx`. */

const Leaf = ({ x, y, turn, color, s = 1 }: { x: number; y: number; turn: number; color: string; s?: number }) => (
  <At x={x} y={y} s={s} turn={turn}>
    <Ink width={1.8}>
      <path d="M0 0c4-9 14-9 19-2-4 8-13 9-19 2z" fill={color} />
      <path d="M-5 2l16-4" />
    </Ink>
  </At>
);

function Pigeon({ x, y, s = 1, flip, talking }: { x: number; y: number; s?: number; flip?: boolean; talking?: boolean }) {
  return (
    <At x={x} y={y} s={s} flip={flip}>
      <Ink width={2.6}>
        <path d="M-5-8v7l-6 1M5-8v7l-6 1" stroke="#FF8DA0" strokeWidth={3.2} />
        <path d="M30-22L16-33l-4 20z" fill="#6F7FA3" />
        <path d="M-15-34c-5 16 4 27 17 27 12 0 19-10 18-20-3-12-14-12-20-12z" fill="#97A5C4" />
        <path d="M-15-34c-1-6-2-10-1-14 2-12 18-12 18 0 0 6 0 9 3 13-6 8-15 8-20 1z" fill="#3FA58C" />
        <path d="M-15-37q9 6 18 0" stroke="#A05BC9" strokeWidth={4} />
        {talking ? <path d="M6-30c10-6 20-16 25-30 5 14-1 32-15 40z" fill="#C9D2E6" /> : <path d="M2-26c8-3 14 0 18 8-8 6-16 4-19-2z" fill="#C9D2E6" />}
        <path d={talking ? 'M-15-54l-11-1 9 6-9 5 11 1z' : 'M-15-52l-10 4 10 3z'} fill="#FFE9C9" />
        <circle cx={-8} cy={-51} r={3.4} fill="#FF9A0A" strokeWidth={1.8} />
        <circle cx={-8.6} cy={-51} r={1.4} fill={INK} stroke="none" />
      </Ink>
    </At>
  );
}

/** Held up from a petrol engine on his back. */
const Blower = () => (
  <>
    <Limb d="M6-30h20" color="var(--orange)" width={8} edge={2.2} />
    <path d="M26-37l11 3v8l-11 3z" fill="var(--tarmac)" />
  </>
);

export const NORMAL_SCENES = {
  cafe: {
    outside: () => (
      <g transform="translate(24 0)">
        <Ink width={2.8}>
          <path d="M-16 58q64-46 128 0-32-10-64-6-32-4-64 6z" fill="var(--flame)" />
          <path d="M16 38q-8 6-10 15M80 38q8 6 10 15M48 30v22" stroke="#FFF" strokeWidth={9} />
          <path d="M-16 58q64-46 128 0-32-10-64-6-32-4-64 6z" />
        </Ink>
        <Limb d="M48 54v96" color="#FFF" width={4} edge={2.2} />
        <Person x={8} y={178} s={1.15} top="#2E8BFF" look="happy" skin="#8F5A3A">
          <path d="M-13-66c2-14 24-14 26 0-8-3-18-3-26 0z" fill="#30241E" />
        </Person>
        <Person x={90} y={178} s={1.15} top="var(--pink)" arms="wave" look="happy" flip>
          <path d="M-14-58c-5-26 33-26 28 0-3-8-7-12-14-12s-11 4-14 12z" fill="#B4581A" />
        </Person>
        <Ink width={2.8}>
          <path d="M12 152h72l8 42H4z" fill="#FFF" />
          <path d="M22 152l-5 42M40 152l-3 42M58 152l3 42M76 152l6 42" stroke="var(--flame)" strokeWidth={7} />
          <ellipse cx={48} cy={152} rx={40} ry={9} fill="#FFF" />
          <path d="M46 150v-16h5v16z" fill="#FFF6DC" />
          <path className="flame" d="M48.5 132c-5-6 0-8 0-13 5 6 6 9 0 13z" fill="var(--cab)" strokeWidth={2} />
          <path d="M24 148v-6c-6-2-6-10-5-13h10c1 3 1 11-5 13zM70 148v-6c-6-2-6-10-5-13h10c1 3 1 11-5 13z" fill="#E8396B" strokeWidth={2} />
        </Ink>
        <Person x={140} y={196} s={1.6} top="#FFF" legs="#2A121F" arms="hold" look="calm" skin="#E8B08A">
          <path d="M-13-46h7l6 14 6-14h7v24h-26z" fill="#2A121F" />
          <path d="M-7-47l7 4 7-4v6l-7-3-7 3z" fill="var(--flame)" strokeWidth={1.8} />
          <path d="M-13-65c0-16 26-16 26 0-8-6-18-6-26 0z" fill="#2A121F" />
          <path d="M-7-57q3-4 7 0 4-4 7 0" strokeWidth={3} />
          <rect x={-11} y={-38} width={21} height={25} rx={2} fill="#FFF6DC" transform="rotate(-8)" />
          <path d="M-6-31h13M-5-26h9M-4-21h11" strokeWidth={1.6} transform="rotate(-8)" />
        </Person>
      </g>
    ),
  },
  blowers: {
    outside: () => (
      <>
        <Ink width={2.4}>
          <path d="M74 186q-6-14 10-18 4-14 20-10 10-12 20 2 16-2 14 14 12 4 6 12z" fill="#E07A1F" />
        </Ink>
        <Person x={32} y={194} s={1.6} top="#3E8F4E" legs="#5C4152" arms="hold" look="flat">
          <Blower />
          <path d="M-13-66c0-16 26-16 26 0z" fill="#F0AE00" />
          <path d="M-14-62a14 14 0 0 1 28 0" stroke="var(--flame)" strokeWidth={3} />
          <circle cx={-13} cy={-60} r={4.4} fill="var(--flame)" />
        </Person>
        <Person x={168} y={194} s={1.6} top="#3E8F4E" legs="#5C4152" arms="hold" look="flat" skin="#8F5A3A" flip>
          <Blower />
          <path d="M-13-66c0-16 26-16 26 0z" fill="#F0AE00" />
          <path d="M-14-62a14 14 0 0 1 28 0" stroke="var(--flame)" strokeWidth={3} />
          <circle cx={-13} cy={-60} r={4.4} fill="var(--flame)" />
        </Person>
        <g className="sway">
          {([[92, 130, 20, '#FFB21A'], [112, 116, -40, '#E5281E'], [76, 104, 60, '#E07A1F'], [130, 92, 10, '#FFD60A'], [98, 82, -20, '#E07A1F'], [118, 142, 80, '#FFD60A'], [84, 60, 30, '#E5281E'], [112, 48, -60, '#FFB21A'], [64, 78, 0, '#FFD60A'], [136, 62, 40, '#E07A1F']] as const).map(([x, y, turn, color]) => (
            <Leaf key={`${x} ${y}`} x={x} y={y} turn={turn} color={color} s={1.1} />
          ))}
        </g>
        <Ink width={3}>
          <path className="wave" d="M96 150q12-6 18 0M92 160q14 5 24 0" stroke="#FFF" />
        </Ink>
      </>
    ),
  },
  snowman: {
    outside: () => (
      <>
        <Ink width={2.6}>
          <path d="M-20 172q40-12 90-6t100-2 90 6 60-4 90 4v60H-20z" fill="#F2F8FF" />
        </Ink>
        <At x={104} y={190} s={1.5}>
          <Limb d="M-24-54l-26-12M-44-63l-6-10M-46-64l-9 3M24-54l22 6" color="#7A4A22" width={3.4} edge={1.8} />
          <Ink width={2.6}>
            <circle cx={0} cy={-20} r={28} fill="#FFF" />
            <circle cx={0} cy={-56} r={21} fill="#FFF" />
            <circle cx={0} cy={-86} r={16} fill="#FFF" />
            <path d="M-20-65l9-9 11 14 11-14 9 9c3 12 3 24 1 34-14 6-28 6-42 0-2-10-2-22 1-34z" fill="#D4FF3A" />
            <path d="M0-60v32" />
            <path d="M-21-46h42M-22-38h43" stroke="#FFF" strokeWidth={4} />
            <path d="M-15-92c1-18 29-18 30 0z" fill="var(--cab)" />
            <path d="M-19-92h38" strokeWidth={4} />
            <path d="M-3-84l-19 5 19 3z" fill="var(--orange)" strokeWidth={2.2} />
            <circle cx={-6} cy={-89} r={2} fill={INK} stroke="none" />
            <circle cx={6} cy={-89} r={2} fill={INK} stroke="none" />
            <g fill={INK} stroke="none">
              <circle cx={2} cy={-74} r={1.4} />
              <circle cx={6} cy={-75} r={1.4} />
              <circle cx={10} cy={-78} r={1.4} />
            </g>
            <g transform="translate(43 -50) rotate(12)">
              <rect x={-11} y={-15} width={24} height={32} rx={2} fill="#B4783A" />
              <rect x={-8} y={-10} width={18} height={24} fill="#FFF" strokeWidth={1.8} />
              <path d="M-5-4H7M-5 2H7M-5 8h7" strokeWidth={1.4} />
              <path d="M-4-17h10v5H-4z" fill="var(--steel)" strokeWidth={1.8} />
            </g>
          </Ink>
        </At>
        <g fill="#FFF" className="hover">
          {[[20, 40], [58, 24], [84, 58], [142, 34], [170, 70], [30, 96], [152, 108], [12, 140], [190, 132], [66, 120]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={4} />
          ))}
        </g>
      </>
    ),
  },
  keynote: {
    outside: () => (
      <>
        {([[16, 132, 0.5], [40, 128, 0.5], [64, 132, 0.5], [128, 130, 0.5], [152, 126, 0.5], [176, 132, 0.5], [6, 148, 0.7], [38, 146, 0.7], [140, 146, 0.7], [172, 148, 0.7], [202, 146, 0.7]] as const).map(([x, y, s]) => (
          <Pigeon key={`${x} ${y}`} x={x} y={y} s={s} flip={x < 100} />
        ))}
        <Ink width={3}>
          <path d="M-20 200q120-44 270 0" fill="var(--steel)" />
          <path d="M-20 200q120-44 270 0v30H-20z" fill="#B7A9AF" />
        </Ink>
        <Pigeon x={112} y={184} s={1.75} talking />
        <At x={64} y={186} s={1.3}>
          <Limb d="M0 0v-40q0-8 8-11" color="var(--tarmac)" width={3} edge={2} />
          <Ink width={2.2}>
            <rect x={6} y={-59} width={9} height={14} rx={4.5} fill="#5E3140" transform="rotate(52 10 -52)" />
            <path d="M-19-22h34l-5 22h-24z" fill="#C98B3C" />
          </Ink>
          <Words x={-2} y={-11} size={9} lines={['COO']} />
        </At>
      </>
    ),
  },
  lollipop: {
    outside: () => (
      <>
        <Car x={8} y={158} s={1.35} color="#2A2F4A" front />
        <Car x={196} y={162} s={1.4} color="#5E3140" front />
        <Person x={36} y={190} s={0.9} top="var(--flame)" legs="#2E3A6B" look="happy" arms="wave">
          <path d="M-13-64c-2-18 28-18 26 0-6-6-20-6-26 0z" fill="#713C19" />
        </Person>
        <Person x={68} y={196} s={1.05} top="var(--flame)" legs="#2E3A6B" arms="hold" look="happy" skin="#8F5A3A">
          <path d="M-13-64c-2-18 28-18 26 0-6-6-20-6-26 0z" fill="#2A1A14" />
          <path d="M0-50l3 24" stroke="#FFF1C9" strokeWidth={5} />
          <path d="M0-50l3 24" strokeWidth={1.4} strokeDasharray="1 4" />
        </Person>
        <Person x={118} y={196} s={1.7} top="#E6FF4D" legs="#2A121F" arms="shake" look="flat" skin="#F2B08F">
          <path d="M-14-22c-4 8-5 12-5 16h38c0-4-1-8-5-16z" fill="#E6FF4D" />
          <path d="M-14-37h28M-17-14h34" stroke="#FFF" strokeWidth={4} />
          <Puff width={2.2} fill="#D9D2DE" dots={[[-13, -60, 5], [-12, -67, 5], [13, -60, 5], [12, -67, 5]]} />
          <path d="M-14-68c0-13 28-13 28 0z" fill="#23276B" />
          <path d="M-17-68h34" strokeWidth={3.4} />
        </Person>
        <Limb d="M158 196V78" color="#FFF" width={5} edge={2.4} />
        <Ink width={3.4}>
          <circle cx={158} cy={54} r={28} fill="#FFD60A" />
          <circle cx={158} cy={54} r={22} fill="#FFF" stroke="var(--flame)" strokeWidth={6} />
          <path d="M141 54h34" strokeWidth={7} />
        </Ink>
      </>
    ),
  },
  basement: {
    outside: ({ light }) => {
      const { road, kerb } = TONES[light];
      const back = 'M10 146l14-14 16 3 14-13 24 3 20-8 24 5 24-5 18 9 22 2 10 12 12 6';
      const front = '-12 14-18 4-14 10-28 1-20 7-28-5-26 3-22-9-20-4-18-12z';
      return (
        <>
          <clipPath id="pothole">
            <path d="M-30-30h300v176h-62l-12 14-18 4-14 10-28 1-20 7-28-5-26 3-22-9-20-4L10 146h-40z" />
          </clipPath>
          <Ink width={3.2}>
            <path d={`${back}${front}`} fill="#1B0B14" />
            <path d="M10 146l14-14 16 3 14-13 24 3 20-8 24 5 24-5 18 9 22 2 10 12 12 6-14-2-12-8-22-1-16-7-22 5-24-5-20 8-22-3-14 12-18-2z" fill={kerb} strokeWidth={2.2} />
          </Ink>
          <g clipPath="url(#pothole)">
            <Ink width={2.6}>
              <path d="M136 152h52" strokeWidth={9} />
              <path d="M136 152h52" stroke="#C98B3C" strokeWidth={5} />
              <path d="M142 148v-15h7v15zM151 148v-19h6v19zM159 148v-12h7v12z" fill="var(--flame)" />
              <path d="M175 148c-7-6-4-13 1-13s8 7 1 13z" fill="var(--teal)" />
              <path d="M42 190v-50" strokeWidth={7} />
              <path d="M42 190v-50" stroke="#C98B3C" strokeWidth={3} />
              <path className="glow" d="M24 142l8-24h20l8 24z" fill="#FFE27A" />
            </Ink>
            <Person x={96} y={212} s={1.75} top="#2F4F9E" arms="wave" look="happy" skin="#EFB48D">
              <path d="M-13-64c-1-17 24-20 27-4-6 2-12 0-16-3-2 4-6 6-11 7z" fill="#713C19" />
              <path d="M-7-47l7 11 7-11" fill="#FFF" strokeWidth={2} />
              <path d="M-2-46h4l2 13-4 5-4-5z" fill="var(--flame)" strokeWidth={1.6} />
            </Person>
          </g>
          <Ink width={3.2}>
            <path d="M10 146l18 12 20 4 22 9 26-3 28 5 20-7 28-1 14-10 18-4 12-14" />
            <path d="M34 172l-16 10M146 176l12 12M196 166l18 8" stroke={road} strokeWidth={6} />
            <path d="M34 172l-16 10M146 176l12 12M196 166l18 8" strokeWidth={2.4} />
          </Ink>
        </>
      );
    },
  },
  diversion: {
    outside: () => (
      <>
        <At x={86} y={192} s={1.2}>
          <Limb d="M-26 0l6-128M30 0L24-128" color="var(--steel)" width={4.5} />
          {([[-118, 'DIVERSION', false, -3], [-94, 'DIVERSION', true, 4], [-70, 'DIVERSION', false, 2], [-46, 'YOU AGAIN', true, -5]] as const).map(([y, says, flip, turn]) => (
            <g key={y} transform={`rotate(${turn} 0 ${y})`}>
              <Ink width={2.6}>
                <path d={flip ? `M46 ${y - 10}h-84l-14 10 14 10h84z` : `M-46 ${y - 10}h84l14 10-14 10h-84z`} fill="var(--cab)" />
              </Ink>
              <Words x={flip ? 1 : -1} y={y} size={13} lines={[says]} />
            </g>
          ))}
        </At>
        <Ink width={2.6}>
          <path d="M150 190l4-46h38l4 46" fill="#FFF" />
          <path d="M148 160h50v14h-50z" fill="#FFF" />
          <path d="M156 160l-8 14M170 160l-8 14M184 160l-8 14M198 160l-8 14" stroke="var(--flame)" strokeWidth={6} />
          <path className="flash-a" d="M160 144c0-14 24-14 24 0z" fill="var(--orange)" />
        </Ink>
      </>
    ),
  },
  marrow: {
    outside: () => (
      <>
        <At x={158} y={172} s={1.1}>
          <Ink width={2.6}>
            <path d="M-34 0v-58M34 0v-58" strokeWidth={4} />
            <path d="M-44-74h88l8 20H-52z" fill="#FFF" />
            <path d="M-26-74l-4 20M-4-74v20M18-74l4 20M40-74l8 20" stroke="var(--go)" strokeWidth={9} />
            <path d="M-44-74h88l8 20H-52z" />
            <path d="M-40-24h80V0h-80z" fill="#C98B3C" />
          </Ink>
          <Puff width={2.2} fill="var(--orange)" dots={[[-30, -27, 7], [-17, -28, 7], [-24, -37, 6]]} />
          <Puff width={2.2} fill="#7FCB4B" dots={[[0, -28, 8], [12, -28, 8], [6, -38, 7]]} />
          <Puff width={2.2} fill="var(--flame)" dots={[[26, -27, 6], [35, -28, 6], [31, -36, 5]]} />
        </At>
      </>
    ),
    inside: () => (
      <>
        <Person x={52} y={352} s={3.05} top="#6D8A3A" skin="#F2B08F" look="worried">
          <path d="M-14-68c0-17 25-18 30-4l5 5h-35z" fill="#8A7A5E" />
          <path d="M-14-64h34" strokeWidth={3.4} />
          <path d="M-12-57c-1 9 3 13 12 13s13-4 12-13c-3 5-7 6-12 6s-9-1-12-6z" fill="#D9D2DE" strokeWidth={2} />
        </Person>
        <g className="bob">
          <Ink width={3.4}>
            <path d="M58 214c10-26 40-44 74-52 30-7 58-4 62 12s-20 38-52 50c-34 13-76 18-84-10z" fill="#4E9B34" />
            <path d="M66 214c26-6 80-26 118-46M74 224c34-4 80-22 112-46M66 202c24-6 64-24 102-36" stroke="#C9E86A" strokeWidth={5} />
            <path d="M58 214c10-26 40-44 74-52 30-7 58-4 62 12s-20 38-52 50c-34 13-76 18-84-10z" />
            <path d="M192 168l12-7" strokeWidth={8} />
          </Ink>
        </g>
        <circle cx={78} cy={226} r={13} fill="#F2B08F" stroke={INK} strokeWidth={3.4} />
        <circle cx={126} cy={222} r={13} fill="#F2B08F" stroke={INK} strokeWidth={3.4} />
      </>
    ),
  },
  motorcade: {
    outside: () => (
      <>
        {([[6, 166, 1.05, '#2E8BFF', '#F1BF98'], [34, 176, 1.25, 'var(--pink)', '#8F5A3A'], [198, 172, 1.2, 'var(--orange)', '#F2B08F'], [172, 164, 1, 'var(--teal)', '#C98F65']] as const).map(([x, y, s, top, skin]) => (
          <Person key={x} x={x} y={y} s={s} top={top} skin={skin} arms="wave" look="happy">
            <g className="wave">
              <path d="M25-70v-24" strokeWidth={2.6} />
              <path d="M25-94h20v13H25z" fill="#FFF" strokeWidth={2} />
              <path d="M25-87.500h20" stroke="var(--flame)" strokeWidth={4} />
            </g>
          </Person>
        ))}
        <At x={106} y={190} s={1.75}>
          <Ink width={2.6}>
            <path d="M-30-7h13v8h-13zM17-7h13v8H17z" fill={INK} />
            <path d="M-26-30l6-19c1-4 39-4 40 0l6 19z" fill="#2B1B33" />
            <path d="M-19-31l4-14h30l4 14z" fill="#6F6485" />
            <path d="M-34-24c0-6 4-8 8-8h52c4 0 8 2 8 8v18h-68z" fill="#2B1B33" />
            <circle cx={-26} cy={-18} r={4.6} fill="var(--flame)" />
            <circle cx={26} cy={-18} r={4.6} fill="var(--flame)" />
            <path d="M-13-18h26v9h-26z" fill="#FFF" strokeWidth={2} />
            <path d="M-28-32v-26M28-32v-26" strokeWidth={2.4} />
            <path d="M-28-58h-15v10h15M28-58h15v10H28" fill="var(--cab)" strokeWidth={2} />
          </Ink>
          <Words x={0} y={-13.500} size={8} lines={['MAYOR 1']} />
        </At>
      </>
    ),
  },
  duck: {
    back: 'underpass',
    outside: ({ light }) => (
      <>
        <Ink width={2.6}>
          <path d="M-20 140q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v90H-20z" fill={TONES[light].water} />
          <path d="M20 158q10-5 20 0M172 154q10-5 20 0M212 166q10-5 20 0M286 156q10-5 20 0" stroke="#FFF" strokeWidth={2.6} />
        </Ink>
        <g className="bob">
          <At x={102} y={188} s={2.3}>
            <Ink width={2.4}>
              <path d="M36-20l14-14-3 20z" fill="#5A3A22" />
              <path d="M-18-28c-8 16 0 30 20 30 22 0 40-6 42-26-10 6-22 4-32-2-6-4-10-6-14-6z" fill="#C9B79C" />
              <path d="M-18-28c-7 14-2 26 9 29 5-10 5-22 0-33z" fill="#8A4A22" />
              <path d="M-19-31c-6-10-6-26 6-28 14-2 18 12 12 22l-1 6q-9 5-17 0z" fill="#1F7F4E" />
              <path d="M-18-32q9 5 17 0" stroke="#FFF" strokeWidth={4} />
              <path d="M-21-50c-9-1-18 2-19 6 5 4 15 4 21 0z" fill="#FFC21A" />
              <circle cx={-10} cy={-49} r={3} fill="#FFF" strokeWidth={1.6} />
              <circle cx={-11} cy={-49} r={1.5} fill={INK} stroke="none" />
              <path d="M10-18c8-6 20-4 26 2-8 8-20 8-26-2z" fill="#A8906E" />
            </Ink>
          </At>
        </g>
        <Ink width={3}>
          <path d="M40 190q30 8 62 4t62 0" stroke="#FFF" />
        </Ink>
        <Board x={64} y={44} w={50} h={18} post={-9} fill="#FFF" lines={['2.4 m']} size={11} />
      </>
    ),
  },
  runners: {
    outside: () => (
      <>
        <Ink width={2.6}>
          <path d="M-20 34h260" stroke="#FFF" strokeWidth={20} />
          <path d="M-20 24h260M-20 44h260" />
        </Ink>
        <Words x={104} y={34} size={15} fill="var(--flame)" lines={['FINISH, EVENTUALLY']} />
        <Person x={34} y={180} s={1.35} top="#FFD60A" legs="#FFD60A" arms="shake" look="worried" skin="#FFE45C">
          <path d="M-15-44c-6-30 0-44 10-52l6 3c16 12 18 30 14 50z" fill="#FFD60A" />
          <path d="M-5-96l-3-7 7 1 2 9z" fill="#5A3A22" />
          <circle cx={0} cy={-62} r={11} fill="#F1BF98" />
          <path d="M-5-63v.1M5-63v.1" strokeWidth={4} />
          <path d="M-3-55q3-3 6 0" strokeWidth={2.2} />
          <rect x={-9} y={-40} width={18} height={13} fill="#FFF" strokeWidth={2} />
        </Person>
        <Words x={34} y={134.500} size={12} lines={['72']} />
        <At x={120} y={196} s={1.75}>
          <Limb d="M-7-14l-6 12M8-14l8 12" color="#E8B08A" width={6} edge={2.2} />
          <Ink width={2.6}>
            <path d="M-17 0q8-8 11 0zM12 0q10-8 12 0z" fill={INK} />
            <path d="M26-46c16-2 16 24 0 24" strokeWidth={9} />
            <path d="M26-46c16-2 16 24 0 24" stroke="#5CC8F2" strokeWidth={4} />
            <path d="M-24-34c-10-2-14-10-18-18l8-3c4 6 6 10 12 9z" fill="#5CC8F2" />
            <path d="M-26-32c0-16 10-24 26-24s26 8 26 24c0 14-10 22-26 22s-26-8-26-22z" fill="#5CC8F2" />
            <path d="M-17-55c2-10 32-10 34 0z" fill="#9BE0FA" />
            <circle cx={0} cy={-66} r={4} fill="#FFF" />
            <circle cx={0} cy={-35} r={11} fill="#E8B08A" />
            <circle cx={-4} cy={-37} r={1.7} fill={INK} stroke="none" />
            <circle cx={4} cy={-37} r={1.7} fill={INK} stroke="none" />
            <ellipse cx={0} cy={-30} rx={3} ry={2.6} fill="var(--maroon)" strokeWidth={1.8} />
            <path d="M-11-22h22v10h-22z" fill="#FFF" strokeWidth={2} />
          </Ink>
          <Words x={0} y={-17} size={9} lines={['208']} />
          <Ink width={2.4}>
            <path className="wave" d="M-30-62q4 4 0 8q-4-4 0-8zM32-66q4 4 0 8q-4-4 0-8z" fill="#BDEBFF" />
          </Ink>
        </At>
        <Person x={190} y={176} s={1.15} top="#FFF" legs="#2A121F" arms="shake" look="happy" flip>
          <path d="M-15-44c-3-22-2-36 15-36s18 14 15 36c-4-12-6-24-15-24s-11 12-15 24z" fill="#2A121F" />
          <path d="M-12-70q12-8 24 0" stroke="#FFF" strokeWidth={5} />
        </Person>
      </>
    ),
  },
  stopwatch: {
    inside: () => (
      <At x={104} y={232} s={1.35}>
        <Ink width={3.2}>
          <path d="M-8-116c-30-10-44 30-26 60M8-116c30-10 44 30 26 60" stroke="var(--flame)" strokeWidth={6} />
        </Ink>
        <Limb d="M4 22v-34" color="#F2B632" width={30} edge={2.8} />
        <Ink width={3}>
          <path d="M-26-22c0-14 52-14 58 0 0 14-10 20-28 20s-30-6-30-20z" fill="#F2C3A2" />
          <rect x={-7} y={-122} width={14} height={13} rx={3} fill="var(--steel)" />
          <path d="M27-104l9-8" strokeWidth={10} />
          <path d="M27-104l9-8" stroke="var(--steel)" strokeWidth={5} />
          <circle cx={0} cy={-68} r={43} fill="var(--steel)" />
          <circle cx={0} cy={-68} r={34} fill="#FFF" />
          <path d="M0-98v7M0-45v7M-30-68h7M23-68h7M-21-89l4 4M21-89l-4 4M-21-47l4-4M21-47l-4-4" strokeWidth={2.6} />
          <path d="M0-68l0-27A27 27 0 0 1 24-80z" fill="var(--flame)" stroke="none" opacity={0.55} />
          <g className="ticks">
            <path d="M0-60v-34" stroke="var(--flame)" strokeWidth={4} />
          </g>
          <circle cx={0} cy={-68} r={4} fill={INK} stroke="none" />
          <path d="M-28-14c-12-8-18-22-14-34 2-7 11-5 11 2 1 8 5 14 12 18z" fill="#F2C3A2" />
          <path d="M32-14c10-2 14-12 12-20-2-7-10-6-13-2M44-34c5-6 4-17-2-19-6-1-8 4-7 9M42-53c4-6 2-14-4-15-5 0-6 4-5 8" fill="#F2C3A2" />
          <path d="M-14-122c-9-3-16 3-13 10l14 6c9-2 10-13-1-16z" fill="#F2C3A2" />
        </Ink>
        <Words x={0} y={-52} size={11} lines={['+11']} />
      </At>
    ),
  },
  phones: {
    inside: () => (
      <>
        <Ink width={3}>
          <path d="M20 236c20-20-10-34 12-44s50 14 34 34M200 236c-20-14 6-30-14-40s-44 10-30 34" strokeWidth={7} />
          <path d="M20 236c20-20-10-34 12-44s50 14 34 34" stroke="#FFF" strokeWidth={3} />
          <path d="M200 236c-20-14 6-30-14-40s-44 10-30 34" stroke="var(--orange)" strokeWidth={3} />
        </Ink>
        <At x={56} y={206} s={0.86} turn={-9}>
          <Limb d="M0 20v-40" color="var(--tarmac)" width={9} />
          <g className="ring">
            <Ink width={3.4}>
              <rect x={-36} y={-142} width={72} height={122} rx={12} fill="#2A121F" />
              <rect x={-29} y={-134} width={58} height={106} rx={6} fill="#FFD36B" />
              <circle cx={-13} cy={-44} r={9} fill="var(--go)" strokeWidth={2.4} />
              <circle cx={14} cy={-44} r={9} fill="var(--flame)" strokeWidth={2.4} />
            </Ink>
            <Words x={0} y={-92} size={18} lines={['DAVE', '(OTHER', 'DAVE)']} />
          </g>
          <Ink width={4.4}>
            <path className="wave" d="M-50-106q-12 24 0 48M50-106q12 24 0 48" />
          </Ink>
        </At>
        <At x={150} y={226} s={1.16} turn={7}>
          <g className="ring">
            <Limb d="M4 30v-40" color="#8D4BE0" width={26} edge={2.8} />
            <Ink width={3}>
              <rect x={-36} y={-142} width={72} height={122} rx={12} fill="#2A121F" />
              <rect x={-29} y={-134} width={58} height={106} rx={6} fill="#7EE7F0" />
              <circle cx={-13} cy={-48} r={9} fill="var(--go)" strokeWidth={2.4} />
              <circle cx={14} cy={-48} r={9} fill="var(--flame)" strokeWidth={2.4} />
              <path d="M-30-12c-12-6-16-20-6-26 10 0 12 4 16 12h40c10 0 14 6 10 14-6 14-46 14-60 0z" fill="#D9A47C" />
              <path d="M36-62c8-2 10 4 6 9l-9 5M37-48c8-2 10 4 6 9l-10 5" fill="#D9A47C" />
            </Ink>
            <Words x={0} y={-94} size={16} lines={['COUSIN', 'OF DAVE']} />
          </g>
          <Ink width={4}>
            <path className="wave" d="M-50-106q-12 24 0 48M50-116q12 24 0 48" />
          </Ink>
        </At>
      </>
    ),
  },
} satisfies Record<string, SceneArt>;
