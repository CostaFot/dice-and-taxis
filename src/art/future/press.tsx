import { INK, Ink, Puff } from '../kit.tsx';
import { Heart, type PressArt, Twinkle } from '../photo.tsx';
import { At, Board, Cone, Limb, Person, Suitcase, Words } from '../props.tsx';

/** One robot arm with a grabber on the end, drawn like somebody's sleeve. */
const Claw = ({ d, x, y, turn = 0 }: { d: string; x: number; y: number; turn?: number }) => (
  <>
    <Limb d={d} color="var(--steel)" width={5} edge={2.2} />
    <At x={x} y={y} turn={turn}>
      <path d="M-5 1c-5-8 0-12 2-11l1 5h4l1-5c2-1 7 3 2 11z" fill="var(--steel)" strokeWidth={2} />
    </At>
  </>
);

const Alarm = ({ x, y, s = 1, lit }: { x: number; y: number; s?: number; lit?: boolean }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.6}>
      <path d="M0 0v52" strokeWidth={6} />
      <path d="M0 0v52" stroke="var(--tarmac)" strokeWidth={2.6} />
      <circle r={21} fill="#FFF" />
      <circle cy={3} r={10.5} fill="#E9E2DC" strokeWidth={2.2} />
      <path d="M-6-1h12M-8 3H8M-6 7H6" strokeWidth={2} />
      <circle cy={-13} r={3.4} fill={lit ? 'var(--flame)' : 'var(--go)'} strokeWidth={1.8} />
      <path d="M0 23l-11-6v12zM0 23l11-6v12z" fill={INK} />
      <circle cy={23} r={2.6} fill="var(--flame)" strokeWidth={1.6} />
    </Ink>
  </At>
);

/** What they used instead of you in Future City, for the front page. */
export const FUTURE_PRESS: Record<string, PressArt> = {
  taxOffice: {
    back: ['#C7D2D6', '#7F909B'],
    draw: () => (
      <>
        <Ink width={2}>
          {[-20, 30, 80, 130, 180, 230, 280, 330].flatMap((x) =>
            [-8, 32, 72, 112].map((y) => (
              <g key={`${x} ${y}`} opacity={0.6}>
                <rect x={x} y={y} width={46} height={36} fill="#A9B8C0" />
                <path d={`M${x + 15} ${y + 14}h16`} strokeWidth={3} />
              </g>
            )),
          )}
        </Ink>
        <Ink width={3.4}>
          <path d="M66 204V72q0-8 8-8h50l12 14h92q8 0 8 8v118z" fill="#E0A94E" />
          <path d="M82 204v-108h138v108z" fill="#FFF" />
          <path d="M66 204v-92h170v92q0 6-8 6H74q-8 0-8-6z" fill="#F4C871" />
        </Ink>
        <Words x={98} y={86} size={14} lines={['YOU']} />
        <At x={150} y={150} turn={-9}>
          <path d="M-62-19H62v38H-62z" fill="none" stroke="var(--flame-deep)" strokeWidth={5} />
          <Words x={0} y={0} size={30} fill="var(--flame-deep)" lines={['CLOSED']} />
        </At>
        <Ink width={3}>
          <path d="M54 192h194" strokeWidth={10} />
          <path d="M54 192h194" stroke="var(--steel)" strokeWidth={5} />
          <path d="M141 188v-9c0-11 18-11 18 0v9" strokeWidth={5} />
          <rect x={135} y={186} width={30} height={25} rx={4} fill="var(--cab)" />
          <path d="M150 196v6" strokeWidth={4} />
        </Ink>
      </>
    ),
  },
  drivingTest: {
    back: 'street',
    draw: () => (
      <>
        <path d="M22 204h34l-10 20H8zM76 204h34l-5 20H67zM130 204h34v20h-36zM184 204h34l6 20h-38zM238 204h34l12 20h-38z" fill="#FFF" opacity={0.9} />
        <At x={150} y={198} s={1.5}>
          <Ink width={2.4}>
            <path d="M-40-4v12h16V-4zM24-4v12h16V-4z" fill={INK} />
            <path d="M-36-34l8-24q2-6 8-6h40q6 0 8 6l8 24z" fill="#8FD8FF" />
            <path d="M-46-8v-16q0-12 12-12h68q12 0 12 12v16q0 6-6 6h-80q-6 0-6-6z" fill="var(--teal)" />
            <path d="M-14-13h28" strokeWidth={5} />
            <circle cx={-32} cy={-20} r={9} fill="#FFF6C9" />
            <circle cx={32} cy={-20} r={9} fill="#FFF6C9" />
            <path d="M-42-22q8-9 20-8v-4q-14-1-21 6zM42-22q-8-9-20-8v-4q14-1 21 6z" fill="var(--teal)" />
            <path d="M-34-7c-5 7-3 11 1 11s6-4 1-11z" fill="#8FD8FF" strokeWidth={1.8} />
            <path d="M0-64v-5" strokeWidth={4} />
            <rect x={-13} y={-91} width={26} height={23} rx={2} fill="#FFF" />
          </Ink>
          <Words x={0} y={-79} size={20} fill="var(--flame)" lines={['L']} />
        </At>
        <Cone x={40} y={206} s={1.1} />
        <Cone x={258} y={206} s={1.1} />
      </>
    ),
  },
  memory: {
    back: ['#FFDDA0', '#B9763E'],
    draw: () => (
      <>
        <Ink width={2.2}>
          <path d="M-10 26q80 30 160 4t220 0" />
          {[10, 40, 70, 100, 130, 160].map((x, i) => (
            <path key={x} d={`M${x} ${32 + Math.sin(((x + 10) / 160) * Math.PI) * 11}h16l-8 15z`} fill={['var(--teal)', 'var(--flame)', '#FFF', 'var(--violet)'][i % 4]} />
          ))}
          <path d="M52 156q-6-32 4-56" strokeWidth={2} />
          <path d="M58 100c-20-8-20-42 0-42s20 34 0 42z" fill="var(--pink)" />
        </Ink>
        <Person x={164} y={176} s={1.75} top="var(--orange)" legs="#38506B" skin="#C68A5E" arms="up" look="happy">
          <path d="M-14-40h28M-14-31h28" stroke="#F4FFC2" strokeWidth={3.2} />
          <path d="M-9-57c0 13 18 13 18 0-3 4-15 4-18 0z" fill="#3E2212" strokeWidth={2} />
          <path d="M-5-57h10q-1 4-5 4t-5-4z" fill="var(--maroon)" strokeWidth={1.8} />
          <path d="M-8-72L0-93l8 21q-8 4-16 0z" fill="var(--cab)" />
          <circle cx={0} cy={-93} r={3} fill="var(--pink)" strokeWidth={2} />
        </Person>
        <At x={156} y={206} s={1.5}>
          <Ink width={2.4}>
            <Limb d="M-20-20v14M-8-18v14M20-18v14M32-20v14" color="#A9672F" width={7} />
            <path d="M-24 0c0-7 9-7 9 0zM-12 0c0-7 9-7 9 0zM16 0c0-7 9-7 9 0zM28 0c0-7 9-7 9 0z" fill={INK} />
            <path d="M38-34c12 2 12 18 6 26-4-6-8-12-9-20z" fill="var(--pink)" />
            <path d="M-26-26c0-12 8-14 32-14s34 4 34 14-10 14-34 14-32-2-32-14z" fill="#C6813F" />
            <path d="M-30-60l-4-10 8 3 6-5 2 10c6 4 8 16 6 28l-14 6c-4-8-6-10-10-13-7 1-14 0-15-6-1-7 10-12 21-13z" fill="#C6813F" />
            <path d="M-20-66c10 2 14 14 11 30-6-4-9-18-12-24-3-1-7 1-9 4 0-6 4-10 10-10z" fill="var(--pink)" />
            <circle cx={-29} cy={-52} r={2.2} fill={INK} stroke="none" />
            <path d="M-47-45h3M-44-40q4 2 8-1" strokeWidth={2} />
            <path d="M4-40l3 17M24-39l-3 16" stroke="var(--violet)" strokeWidth={3} />
          </Ink>
          {/* His boots reach the floor. */}
          <Ink width={2.6}>
            <Limb d="M13-34q3 16-1 30" color="#38506B" width={8} />
            <path d="M3 1c0-8 14-8 15 0z" fill={INK} />
          </Ink>
        </At>
      </>
    ),
  },
  returns: {
    back: ['#DCCBF0', '#8D74B5'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <path d="M20 26h104v44H82l-10 14-4-14H20z" fill="#FFF" />
        </Ink>
        <Words x={72} y={48} size={17} lines={['YOU’RE EARLY']} />
        <Ink width={3.4}>
          <path d="M52 176h196l10 40H42z" fill="#5B3F8C" />
          <path d="M42 170h216v14H42z" fill="#C9B2EE" />
        </Ink>
        <At x={158} y={172} s={2.15}>
          <Ink width={1.8}>
            <path d="M-15 0h32l-4-7h-24z" fill="var(--tarmac)" />
            <path d="M1-7v-10" strokeWidth={6} />
            <path d="M1-7v-10" stroke="var(--steel)" strokeWidth={3} />
            <path d="M-4-14c-8 0-9-9-9-18-6-16-2-30 13-31s22 12 18 26c-3 10-9 9-11 16-1 5-5 7-11 7z" fill="#F1BF98" />
            <path d="M0-63c15-1 22 12 18 26-3 10-9 9-11 16-1 5-5 7-11 7l1-16 5-14z" fill="#C5D2DB" />
            <path d="M-6-30c-7-12-3-25 7-25s13 9 9 17c-3 5-7 5-8 10" strokeWidth={2.4} />
            <path d="M-2-36c-4-6-1-12 4-11" strokeWidth={2} />
            <circle cx={13} cy={-47} r={2} fill="#00C9DD" strokeWidth={1.3} />
            <circle cx={10.5} cy={-31} r={1.6} fill="var(--pink)" strokeWidth={1.2} />
          </Ink>
        </At>
        <At x={222} y={170}>
          <Ink width={2.4}>
            <path d="M-17-2c0-22 34-22 34 0z" fill="var(--cab)" />
            <path d="M0-19v-5" strokeWidth={5} />
            <path d="M-20-1h40" strokeWidth={5} />
          </Ink>
        </At>
      </>
    ),
  },
  shares: {
    back: ['#CDE7EF', '#4F7284'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <rect x={18} y={20} width={90} height={62} rx={2} fill="#FFF" />
          <path d="M28 70l16-12 14 6 16-22 14 4 12-16" stroke="var(--go-deep)" strokeWidth={5} />
        </Ink>
        <Ink width={3.4}>
          <path d="M-20 168h400l20 60H-40z" fill="#8A4B22" />
          <path d="M-20 160h400v14H-20z" fill="#C9743A" />
        </Ink>
        <At x={146} y={166} s={1}>
          <Ink width={3.6}>
            <path d="M44-72c36-6 38 48 2 46" strokeWidth={17} />
            <path d="M44-72c36-6 38 48 2 46" stroke="#F8ECD2" strokeWidth={9.5} />
            <path d="M-50-94H50l-7 88q-1 8-9 8h-68q-8 0-9-8z" fill="#F8ECD2" />
            <ellipse cy={-94} rx={50} ry={11} fill="#6B3A1C" />
            <path d="M-38-72h76l-4 56h-68z" stroke="var(--go-deep)" strokeWidth={3} />
          </Ink>
          <Words x={0} y={-45} size={20} fill="var(--go-deep)" lines={['1 SHARE']} />
          <Ink width={0}>
            <path className="smoke" d="M-18-112q-9-12 0-22t0-22M8-114q-9-12 0-22t0-22" stroke="#FFF" strokeWidth={6} opacity={0.85} />
          </Ink>
        </At>
      </>
    ),
  },
  password: {
    back: ['#C9EFE4', '#74B5A6'],
    draw: () => (
      <>
        <Ink width={2.8}>
          <path d="M54 204V54M54 60h24" strokeWidth={7} />
          <path d="M54 204V54M54 60h24" stroke="var(--steel)" strokeWidth={3} />
          <path d="M66 64h22v30q-11 8-22 0z" fill="#8FD8FF" />
          <path d="M77 98c0 34 12 40 30 42" strokeWidth={2.2} />
          <path d="M38 206h32" strokeWidth={6} />
        </Ink>
        <Ink width={3.4}>
          <path d="M92 204V92q58-26 116 0v112z" fill="#B9743C" />
          <path d="M102 144q-6-32 10-34 38-7 76 0 16 2 10 34z" fill="#FFF" />
          <rect x={101} y={108} width={98} height={36} rx={7} fill="#FFF" />
        </Ink>
        <Words x={148} y={127} size={21} lines={['Biscuit7']} />
        <Ink width={3.4}>
          <path d="M88 150q62-16 124 0l8 62H80z" fill="#2E8BFF" />
          <path d="M87 150q62-16 125 0l2 14q-64-14-129 0z" fill="#FFF" />
          <path d="M84 190q66-12 132 0" stroke="#7CB8FF" strokeWidth={5} />
          <path d="M80 206v10M220 206v10" strokeWidth={8} />
        </Ink>
        <At x={246} y={178}>
          <Ink width={2.6}>
            <path d="M-20 0h40v36h-40z" fill="#B9743C" />
            <Puff width={2.4} fill="var(--violet)" dots={[[-8, -7, 6], [2, -7, 6], [11, -8, 6], [-3, -16, 6], [7, -17, 6], [2, -25, 5]]} />
            <path d="M2-30l4-7" strokeWidth={3} />
          </Ink>
        </At>
      </>
    ),
  },
  supervisor: {
    back: ['#DDE3BB', '#717A4C'],
    draw: () => (
      <>
        <Ink width={3}>
          <rect x={14} y={32} width={74} height={72} rx={9} fill="#9CD0DA" />
          <rect x={212} y={32} width={110} height={72} rx={9} fill="#9CD0DA" />
          <path d="M22 92l18-26 12 12 12-20 16 34M220 90l20-20 14 10 22-26 30 38" stroke="#6C8796" strokeWidth={4} />
          <path d="M-20 14h400" strokeWidth={9} />
          <path d="M-20 14h400" stroke="var(--steel)" strokeWidth={4} />
          <path d="M50 14v14M196 14v30M262 14v14" strokeWidth={4} />
          <path d="M42 28h16l-3 14h-10zM188 44h16l-3 15h-10zM254 28h16l-3 14h-10z" fill="var(--cab)" />
        </Ink>
        <At x={142} y={206} s={1.75}>
          <Ink width={2.2}>
            <path d="M-13-12v9M13-12v9" strokeWidth={9} />
            <path d="M-13-12v9M13-12v9" stroke="var(--tarmac)" strokeWidth={4.6} />
            <path d="M-23 0c0-7 18-7 19 0zM4 0c1-7 19-7 19 0z" fill={INK} />
            <Claw d="M-21-46q-13 12-13 24" x={-34} y={-20} turn={180} />
            <rect x={-24} y={-56} width={48} height={44} rx={6} fill="var(--orange)" />
            <path d="M-24-20h48" strokeWidth={2} />
            <path d="M-13-83h26q5 0 5 5v17q0 5-5 5h-26q-5 0-5-5v-17q0-5 5-5z" fill="#FFB31A" />
            <rect x={-13} y={-76} width={26} height={9} rx={4} fill={INK} />
            <circle cx={-6} cy={-71.5} r={2} fill="#00F0FF" stroke="none" />
            <circle cx={6} cy={-71.5} r={2} fill="#00F0FF" stroke="none" />
            <path d="M-9-56L0-37 9-56" stroke="var(--flame)" strokeWidth={2.6} />
            <rect x={-8} y={-38} width={16} height={17} rx={2} fill="#FFF" strokeWidth={1.8} />
            <circle cx={0} cy={-31.5} r={3.4} fill="#F1BF98" strokeWidth={1.3} />
            <path d="M-5-24q5-5 10 0" strokeWidth={1.6} />
            <Claw d="M21-46q22-6 13-34" x={33} y={-82} turn={-6} />
          </Ink>
        </At>
        <Suitcase x={82} y={206} s={0.9} color="#6B4A1F" />
      </>
    ),
  },
  appeal: {
    back: ['#B7C6DA', '#44566F'],
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M110 16h72v14h-72z" fill="#F4C871" strokeWidth={2.6} />
        </Ink>
        <Words x={146} y={23.5} size={10} lines={['EXHIBIT B']} />
        <Ink width={3.4}>
          <path d="M20 204h250v26H20z" fill="#7A3F1C" />
          <path d="M12 194h266v14H12z" fill="#A85A28" />
        </Ink>
        <Ink>
          <circle cx={88} cy={152} r={40} strokeWidth={8.5} />
          <circle cx={206} cy={152} r={40} strokeWidth={8.5} />
          <circle cx={88} cy={152} r={34} fill="#FFF" fillOpacity={0.35} strokeWidth={1.6} />
          <circle cx={206} cy={152} r={34} fill="#FFF" fillOpacity={0.35} strokeWidth={1.6} />
          <path d="M88 118v68M54 152h68M64 128l48 48M112 128l-48 48M206 118v68M172 152h68M182 128l48 48M230 128l-48 48" strokeWidth={1.4} />
          <g fill="none">
            <path d="M88 152l32-56h66l20 56M120 96l26 58 40-58M88 152h58M188 74l18 78" strokeWidth={10} strokeLinejoin="round" />
            <path d="M88 152l32-56h66l20 56M120 96l26 58 40-58M88 152h58M188 74l18 78" stroke="var(--go)" strokeWidth={4.8} strokeLinejoin="round" />
            <path d="M188 78q-4-14 16-12 10 1 8 10M117 96l-5-14" strokeWidth={6} />
          </g>
          <path d="M96 82q16-9 34 0-16 7-34 0z" fill={INK} strokeWidth={3} />
          <circle cx={146} cy={154} r={8.5} fill="var(--steel)" strokeWidth={3} />
          <path d="M146 154l13 12M153 168h13M146 154l-13-12M126 140h13" strokeWidth={4} />
          <path d="M208 84h34l-5 27h-24z" fill="#D9A95B" strokeWidth={3} />
          <path d="M211 93h28M212 102h25" strokeWidth={1.8} />
        </Ink>
        <At x={150} y={116} turn={7}>
          <Ink width={2.4}>
            <path d="M0-22v9" />
            <path d="M-33-13h66v26h-66z" fill="#FFF3D9" />
          </Ink>
          <Words x={0} y={0.5} size={15} lines={['14 YEARS']} />
        </At>
      </>
    ),
  },
  toaster: {
    back: ['#FFE9B0', '#E0935C'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <rect x={20} y={20} width={58} height={66} fill="#9CD0DA" />
          <path d="M49 20v66M20 53h58" strokeWidth={3} />
          <path d="M14 14q18 24 4 58M84 14q-18 24-4 58" stroke="var(--pink)" strokeWidth={9} />
        </Ink>
        <Ink width={3.4}>
          <path d="M-20 172h400v70H-20z" fill="#7FBDB0" />
          <path d="M-20 162h400v14H-20z" fill="#FFF" />
          <path d="M184 164V104c-12-30 14-44 44-42 40-3 66 16 50 44v58z" fill="#C6813F" />
          <path d="M196 158v-52c-9-22 8-32 30-31s38 12 29 32v51z" fill="#F6D7A0" />
        </Ink>
        <At x={118} y={164} s={1.25}>
          <Ink width={2.8}>
            <path d="M-26-60c-8-10 2-19 13-19s20 9 12 19v18h-25zM5-68c-8-10 2-19 13-19s20 9 12 19v26H5z" fill="#D28633" />
            <path d="M-21-58c-5-8 0-14 8-14s13 6 8 14v18h-16zM10-66c-5-8 0-14 8-14s13 6 8 14v24H10z" fill="#F6CF92" strokeWidth={1.6} />
            <path d="M-34-4v-34q0-12 12-12h48q12 0 12 12v34z" fill="#C5D2DB" />
            <path d="M-22-40h22" stroke="#FFF" strokeWidth={4} />
            <path d="M38-34h8v8h-8" strokeWidth={5} />
            <path d="M-38-3h80" strokeWidth={8} />
            <circle cx={-20} cy={-15} r={4.4} fill="var(--flame)" strokeWidth={2} />
          </Ink>
        </At>
        <Heart x={164} y={48} s={1.1} />
        <Heart x={142} y={26} s={0.65} />
      </>
    ),
  },
  platformNull: {
    back: 'field',
    draw: () => (
      <>
        <Board x={58} y={206} s={1.35} w={62} h={30} post={34} size={12} lines={['PLATFORM', 'THIS WAY']} />
        <Person x={150} y={206} s={2.1} top="#7A5A34" legs="#4F5D49" skin="#C68A5E" arms="hold" look="happy">
          <path d="M-14-24c-3 6-4 9-4 12h36c0-3-1-6-4-12z" fill="#7A5A34" />
          <path d="M-6-49l6 9 6-9" fill="#FFF" strokeWidth={2} />
          <path d="M0-39v27" strokeWidth={2} />
          <path d="M-8-56q4-4 8-1 4-3 8 1-4 3-8 1-4 2-8-1z" fill="#E9E2DC" strokeWidth={1.8} />
          <path d="M-14-66c-1-15 29-15 28 0z" fill="#4F5D49" />
          <path d="M-20-66h40" strokeWidth={5} />
          <circle cx={-3} cy={-29} r={5.4} fill="#FFF" strokeWidth={2} />
          <path d="M-3-32v3l2 1.4" strokeWidth={1.5} />
        </Person>
        <Suitcase x={216} y={206} s={1.35} color="#A85A28" />
        <path d="M212 222h20M172 226h22M128 224h18" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.25} />
      </>
    ),
  },
  reservoirTour: {
    back: ['#A8DAE2', '#E2B273'],
    draw: () => (
      <>
        <Ink width={3.4}>
          <path d="M-30 140q170-34 380 0l20 100H-50z" fill="#93A2AD" />
          <path d="M14 152q134-22 276 0-8 66-138 66T14 152z" fill="#D9A766" />
        </Ink>
        <Ink width={2.2}>
          <path d="M40 160l20 14-6 18M96 152l-10 22 22 10M250 158l-18 16 8 18M206 150l8 20-20 14" opacity={0.55} />
        </Ink>
        <Ink width={3.4}>
          <path d="M92 196c0-13 32-17 62-17s62 5 62 17-32 16-62 16-62-4-62-16z" fill="#12959A" />
          <path d="M112 194q12-7 26-7" stroke="#8FE3E6" strokeWidth={4} />
        </Ink>
        <At x={162} y={196} s={1.25}>
          <Ink width={2.4}>
            <path d="M-16-2c-6-12 2-17 8-13 6 3 11 2 15-5l6 8c2 8-5 12-14 12s-14 0-15-2z" fill="var(--cab)" />
            <circle cx={-7} cy={-20} r={8.5} fill="var(--cab)" />
            <path d="M-14-20l-9 2 9 4z" fill="var(--orange)" strokeWidth={2} />
            <circle cx={-9} cy={-22} r={1.6} fill={INK} stroke="none" />
          </Ink>
        </At>
        <Ink width={3}>
          <path d="M236 200V48h20v152z" fill="#FFF" />
          <path d="M236 64h10M236 80h14M236 96h10M236 112h14M236 128h10M236 144h14M236 160h10M236 176h14" strokeWidth={2.6} />
        </Ink>
        <Board x={62} y={196} s={1.45} w={52} h={30} post={34} size={13} fill="#2E8BFF" ink="#FFF" lines={['DEEP', 'END']} />
      </>
    ),
  },
  tower: {
    back: ['#A8DAE2', '#93A2AD'],
    draw: () => (
      <>
        <Ink width={3.6}>
          <path d="M98 206V40h96v166z" fill="#D6D3C7" />
          <path d="M194 40l14 12v154h-14z" fill="#93A2AD" />
        </Ink>
        <Ink width={2}>
          {[0, 1, 2, 3, 4].flatMap((row) =>
            [0, 1, 2].map((col) => (
              <rect key={`${row} ${col}`} x={109 + col * 28} y={76 + row * 21} width={18} height={12} fill={(row * 3 + col) % 4 === 1 ? '#FFE27A' : '#46535F'} />
            )),
          )}
          <path d="M136 206v-22h20v22z" fill="#7A3F1C" />
        </Ink>
        <path d="M88 44q58-22 116 0l22 164q-20 8-34-2 6-80-12-126H112q-16 44-10 126-16 10-34 2z" fill="#FFF" opacity={0.78} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
        <Ink width={2.6}>
          <path d="M92 46q54-20 108 0" strokeWidth={9} />
          <path d="M92 46q54-20 108 0" stroke="#FFF" strokeWidth={4.6} />
          {[104, 125, 146, 167, 188].map((x, i) => (
            <circle key={x} cx={x} cy={[39, 34, 32, 34, 39][i]} r={8} fill={i % 2 ? '#FFF' : 'var(--pink)'} />
          ))}
        </Ink>
        <Person x={244} y={208} s={1.05} top={INK} legs={INK} skin="#C68A5E" arms="wave" look="happy" flip>
          <path d="M-7-49l7 12 7-12" fill="#FFF" strokeWidth={2} />
          <path d="M-14-62c-3-18 31-18 28 0-6-7-22-7-28 0z" fill="#3A1F2C" />
          <circle cx={9} cy={-38} r={3.4} fill="var(--pink)" strokeWidth={2} />
        </Person>
        <Suitcase x={276} y={208} s={0.75} color="var(--violet)" />
        <Heart x={234} y={116} s={0.8} />
      </>
    ),
  },
  choir: {
    back: ['#FFD6C4', '#A8472F'],
    draw: () => (
      <>
        <Ink width={2.8}>
          <path d="M18 18h84v36H18z" fill="#FFF" />
          <path d="M28 44c0-6 9-6 9 0s-9 6-9 0zM37 44V26l17-4v18M45 40c0-6 9-6 9 0s-9 6-9 0z" fill={INK} strokeWidth={2.4} />
          <path d="M66 30h26M66 40h20" strokeWidth={2.4} />
        </Ink>
        <Alarm x={76} y={100} s={1.02} />
        <Alarm x={134} y={96} s={1.02} lit />
        <Alarm x={192} y={100} s={1.02} />
        <Ink width={3.2}>
          <path d="M34 146h202v16H34z" fill="#C9743A" />
        </Ink>
        <Alarm x={48} y={148} s={1.2} lit />
        <Alarm x={222} y={148} s={1.2} />
        <Ink width={3.2}>
          <path d="M14 200h244v30H14z" fill="#A85A28" />
        </Ink>
        {/* A gap where the tenor goes. */}
        <Ink width={2.8}>
          <path d="M136 200v-28M122 200h28" strokeWidth={5} />
          <path d="M106 140h60l6 34h-72z" fill="#FFF3D9" />
        </Ink>
        <Words x={136} y={158} size={17} lines={['TENOR']} />
        <Ink width={0}>
          <path d="M112 74q-7 8 0 16M104 68q-11 14 0 28M156 74q7 8 0 16M164 68q11 14 0 28" stroke="var(--flame)" strokeWidth={4} />
        </Ink>
      </>
    ),
  },
  voting: {
    back: ['#D6CCF2', '#6F5FA8'],
    draw: () => (
      <>
        <Ink width={3.4}>
          <path d="M62 196q84 22 168 0v14q-84 24-168 0z" fill="var(--tarmac)" />
          <path d="M74 74h144v124q-72 18-144 0z" fill="#BFE6F2" />
          <path d="M146 78v128" strokeWidth={6} />
          <path d="M146 78l-46 14v104l46 10zM146 78l42 14v108l-42 6z" fill="#8FD8FF" fillOpacity={0.75} />
          <path d="M108 150h28M156 150h24" strokeWidth={8} />
          <path d="M108 150h28M156 150h24" stroke="var(--cab)" strokeWidth={3.6} />
          <path d="M74 74v124M218 74v124" strokeWidth={8} />
          <path d="M62 50q84-20 168 0v26q-84 18-168 0z" fill="#5B3F8C" />
        </Ink>
        <At x={146} y={42} turn={-7}>
          <Ink width={3}>
            <path d="M-22-6v-34h44v34z" fill="#3A1F2C" />
            <path d="M-22-14h44" stroke="var(--flame)" strokeWidth={7} />
            <path d="M-36-4h72" strokeWidth={7} />
          </Ink>
        </At>
        <Ink width={2.4}>
          <path d="M82 68q12 58 64 60 52-2 64-60" strokeWidth={9.5} />
          <path d="M82 68q12 58 64 60 52-2 64-60" stroke="var(--cab)" strokeWidth={5} strokeDasharray="7 3.4" />
          <circle cx={146} cy={134} r={15} fill="var(--cab)" />
          <path d="M146 124l3 7 7 .6-5.4 4.6 1.8 7-6.4-4-6.4 4 1.8-7-5.4-4.6 7-.6z" fill="#FFF" strokeWidth={1.8} />
        </Ink>
        {[[34, 60, 'var(--pink)', 20], [44, 118, 'var(--cab)', -30], [250, 118, 'var(--teal)', 40], [262, 172, 'var(--pink)', -12], [30, 172, 'var(--teal)', 60], [54, 28, 'var(--flame)', 10]].map(([x, y, color, turn]) => (
          <At key={`${x} ${y}`} x={Number(x)} y={Number(y)} turn={Number(turn)}>
            <Ink width={2}>
              <path d="M-7-4H7v8H-7z" fill={String(color)} />
            </Ink>
          </At>
        ))}
      </>
    ),
  },
  noodles: {
    back: ['#8E2A45', '#3E1020'],
    draw: () => (
      <>
        <Ink width={2.6}>
          {[36, 104].map((x) => (
            <g key={x}>
              <path d={`M${x} -20v40`} strokeWidth={3} />
              <path d={`M${x - 17} 24q17-12 34 0v18q-17 12-34 0z`} fill="var(--flame)" />
              <path d={`M${x} 48v10`} stroke="var(--cab)" strokeWidth={3.4} />
            </g>
          ))}
        </Ink>
        <Ink width={3.4}>
          <path d="M48 170h204l16 64H32z" fill="#FFF" />
          <ellipse cx={150} cy={172} rx={104} ry={14} fill="#FFF" />
        </Ink>
        {[[96, 172], [206, 172]].map(([x = 0, y = 0]) => (
          <At key={x} x={x} y={y}>
            <Ink width={2.8}>
              <path d="M-25-13h50c0 15-9 22-25 22s-25-7-25-22z" fill="#2E8BFF" />
              <path d="M-25-13q25-13 50 0-25 10-50 0z" fill="#F6CF92" />
              <path d="M-15-14q7-5 13 0t13-1M-8-10q8-4 15 0" strokeWidth={1.8} />
              <path d="M8-15l18-24M13-14l19-21" strokeWidth={3.4} />
            </Ink>
          </At>
        ))}
        <Ink width={2.6}>
          <path d="M146 170v-28h10v28z" fill="#FFF3D9" />
          <path className="flame" d="M151 139c-8-6 0-10 0-19 7 8 8 14 0 19z" fill="var(--cab)" />
        </Ink>
        <At x={150} y={84} s={1.45}>
          <Ink width={2.4}>
            <path d="M-20-8l-22-8M20-8l22-8" strokeWidth={6} />
            <path d="M-20-8l-22-8M20-8l22-8" stroke="var(--steel)" strokeWidth={2.4} />
            <path d="M-60-21h36M24-21h36" stroke="#FFF" strokeWidth={5} opacity={0.75} />
            <path d="M-42-21v6M42-21v6" strokeWidth={5} />
            <path d="M-22-16q22-9 44 0l4 13q-4 13-13 14h-26q-9-1-13-14z" fill="#59646F" />
            <circle cy={-3} r={8} fill="#FFF" />
            <circle cy={-0.6} r={4} fill={INK} stroke="none" />
            <path d="M-10-7q10-6 20 0" strokeWidth={4} />
            <path d="M0 14l-10-5v11zM0 14l10-5v11z" fill="var(--flame)" strokeWidth={2} />
            <circle cy={14} r={2.4} fill="var(--flame)" strokeWidth={1.6} />
          </Ink>
        </At>
      </>
    ),
  },
  replacement: {
    back: ['#B9C3C8', '#59646F'],
    draw: () => (
      <>
        <Ink width={1.8}>
          <path d="M-20 30h400M-20 62h400M-20 94h400M-20 126h400M30 0v30M14 30v32M34 62v32M14 94v32M34 126v28M250 0v30M272 30v32M250 62v32M272 94v32M250 126v28" opacity={0.3} />
        </Ink>
        <Ink width={3.4}>
          <path d="M80 206V12h144v194z" fill="#FFF3D9" />
          <path d="M94 206V26h116v180z" fill="var(--teal)" />
          <path d="M108 40h38v46h-38zM158 40h38v46h-38zM108 146h38v46h-38zM158 146h38v46h-38z" strokeWidth={2.4} opacity={0.55} />
          <path d="M62 206h180v14H62z" fill="#93A2AD" />
        </Ink>
        <Words x={152} y={64} size={24} fill="#FFF" lines={['610']} />
        <Ink width={2.4}>
          {[46, 74, 102, 130, 158].map((y, i) => (
            <g key={y}>
              <circle cx={199} cy={y} r={7.6} fill={i % 2 ? 'var(--steel)' : 'var(--cab)'} />
              <path d={`M199 ${y - 2.6}v5.4`} strokeWidth={3} />
            </g>
          ))}
          <path d="M187 176l22-5" strokeWidth={8} />
          <path d="M187 176l22-5" stroke="var(--cab)" strokeWidth={3.6} />
        </Ink>
        <Ink width={3}>
          <rect x={108} y={104} width={74} height={22} rx={4} fill="var(--cab)" />
          <rect x={115} y={110} width={60} height={11} rx={2} fill={INK} />
        </Ink>
        <At x={142} y={116} s={1.55}>
          <g>
            <Limb d="M0 0q-20 6-26-16l0-10" color="#C5D2DB" width={8} edge={2.4} />
            <Ink width={2.3}>
              <path d="M-33-27q7-3 14 0" strokeWidth={4.4} stroke="#00C9DD" />
              <path d="M-34-32c-3-5-9-8-7-11 3-2 6 2 8 4l-3-13c0-4 4-4 5-1l2 10v-13c0-4 5-4 5 0l1 13 3-10c1-4 5-3 5 1l-3 17c-1 5-3 8-7 8-5 0-8-2-9-5z" fill="#C5D2DB" />
            </Ink>
          </g>
        </At>
        <Ink width={2.6}>
          <path d="M94 226h116l8 12H86z" fill="#8A4B22" />
        </Ink>
      </>
    ),
  },
  nightShift: {
    back: ['#2A3C4B', '#141E27'],
    draw: () => (
      <>
        <Ink width={3}>
          {[0, 1, 2].flatMap((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect key={`${row} ${col}`} x={16 + col * 68} y={8 + row * 48} width={62} height={42} rx={4} fill={['#00C9DD', '#FF7AB8', '#BDEB4A', '#FFD24A'][(row * 3 + col) % 4]} />
            )),
          )}
        </Ink>
        <Heart x={47} y={30} s={0.9} />
        <At x={115} y={46} s={0.5}>
          <Person x={-15} top="#6A2FD8" arms="up" look="happy" />
          <Person x={17} top="var(--cab)" arms="up" look="happy" skin="#7B4A2A" />
        </At>
        <Ink width={2.4}>
          <circle cx={183} cy={30} r={10} fill="#FFF6B8" />
          <path d="M183 13v-1M183 47v1M166 30h-1M200 30h1M171 18l-1-1M195 18l1-1M171 42l-1 1M195 42l1 1" strokeWidth={3.4} />
        </Ink>
        <Ink width={2.4}>
          <path d="M30 92q4-20 22-14 8-8 10 2 6 4 0 12z" fill="var(--orange)" />
          <path d="M54 80l1-6 4 4M62 79l4-4v7" fill="var(--orange)" />
          <path d="M56 84h2M62 85h2" strokeWidth={2.4} />
          <path d="M233 76c12-6 22 0 22 8s-12 8-22 2l-9 5v-20z" fill="var(--flame)" />
          <circle cx={246} cy={78} r={1.6} fill={INK} />
          <path d="M34 142l8-24 8 24zM42 118v-6M55 142l7-18 7 18z" fill="var(--go)" />
          <path d="M226 122h40M226 131h30" strokeWidth={4} />
        </Ink>
        <Twinkle x={251} y={30} s={0.8} />
        <Ink width={3.4}>
          <path d="M-20 178h400v70H-20z" fill="#3B4F5F" />
        </Ink>
        <At x={150} y={216} s={1.9}>
          <Ink width={2.2}>
            <path d="M0-26v18" strokeWidth={8} />
            <path d="M-22 0L0-9 22 0" strokeWidth={7} />
            <rect x={-25} y={-72} width={50} height={46} rx={11} fill="#59646F" />
            <path d="M-30-24h60" strokeWidth={13} />
            <path d="M-30-24h60" stroke="#7E8CA3" strokeWidth={8} />
            {/* His jacket's still on it. */}
            <path d="M-28-66q28-14 56 0l5 34q-8 5-14 0l-3 10h-32l-3-10q-7 5-14 0z" fill="#2B5FD0" />
            <path d="M-9-71l9 9 9-9" fill="#1E4596" strokeWidth={2} />
            <path d="M0-62v40" strokeWidth={2} />
          </Ink>
          <Words x={14} y={-47} size={6.4} fill="#FFF" lines={['EYE']} />
        </At>
        <At x={238} y={188} s={1.1}>
          <Ink width={2.6}>
            <path d="M12-18c13-1 12 14 0 13" strokeWidth={3.4} />
            <path d="M-13-24h26l-2 22h-22z" fill="#FFF" />
          </Ink>
        </At>
      </>
    ),
  },
};
