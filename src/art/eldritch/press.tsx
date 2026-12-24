import { INK, Ink, Puff } from '../kit.tsx';
import { Eye, type PressArt, Twinkle } from '../photo.tsx';
import { At, Limb, Person, Words } from '../props.tsx';
import { GreenDuck, Hooded, LowTider, Paper } from './folk.tsx';

const Candle = ({ x, y, s = 1, flame = '#A9F548' }: { x: number; y: number; s?: number; flame?: string }) => (
  <At x={x} y={y} s={s}>
    <circle cx={0} cy={-34} r={16} fill={flame} opacity={0.35} className="glow" />
    <Ink width={2.2}>
      <path d="M-5 0v-22q5-4 10 0V0z" fill="#FFF6DC" />
      <path d="M0-23v-4" strokeWidth={1.8} />
      <path className="flame" d="M0-42c6 7 5 14 0 14s-6-7 0-14z" fill={flame} />
    </Ink>
  </At>
);

/** Damp wallpaper. It's nearly straight. */
const Stripes = ({ fill }: { fill: string }) => (
  <g fill={fill} opacity={0.5}>
    {[-8, 32, 72, 112, 152, 192, 232, 272, 312, 352].map((x) => (
      <path key={x} d={`M${x}-20h16v174h-16z`} />
    ))}
  </g>
);

/** Two notes, going up. */
const Tune = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.4}>
      <path d="M-6 6V-14l16-4V2" />
      <ellipse cx={-10} cy={7} rx={4.6} ry={3.4} fill={INK} />
      <ellipse cx={6} cy={3} rx={4.6} ry={3.4} fill={INK} />
    </Ink>
  </At>
);

/** Something with fins, in the choir. */
const Bass = ({ x, y, s = 1, color, fin }: { x: number; y: number; s?: number; color: string; fin: string }) => (
  <At x={x} y={y} s={s}>
    <Ink width={2.8}>
      <path d="M-24-40c-14-4-20 4-22 14 8-2 14 2 20 8zM24-40c14-4 20 4 22 14-8-2-14 2-20 8z" fill={fin} />
      <path d="M-14-84c2-14 26-14 28 0z" fill={fin} />
      <path d="M-28 0c-6-40-2-88 28-88s34 48 28 88z" fill={color} />
      <path d="M-18 0c-3-20-2-32 18-32s21 12 18 32z" fill="#FFF3DC" strokeWidth={2} />
      <Eye x={-11} y={-68} r={6} />
      <Eye x={11} y={-68} r={6} />
      <ellipse cx={0} cy={-46} rx={9} ry={10} fill="var(--maroon)" />
      <path d="M-24-12h48v22h-48z" fill="#FFF" />
      <path d="M0-12v22M-18-5h11M-18 1h11M7-5h11M7 1h11" strokeWidth={1.8} />
    </Ink>
  </At>
);

/** What they used instead of you in Eldritch City, for the front page. */
export const ELDRITCH_PRESS: Record<string, PressArt> = {
  swimming: {
    back: ['#BFE6DC', '#2F8E9C'],
    draw: () => (
      <>
        <Ink width={2}>
          <path d="M-10 30h380M-10 62h380M-10 94h380M-10 126h380M30-10v164M80-10v164M130-10v164M180-10v164M230-10v164M280-10v164" opacity={0.28} />
        </Ink>
        <Ink width={3}>
          <path d="M-20 146h400v20H-20z" fill="#F5ECD2" />
          <path d="M-20 166h400v90H-20z" fill="#1F7F92" />
          <path d="M-20 182q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#9FE6E2" />
          <path d="M-20 208q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#5FBFC6" />
          {/* The ladder's been put in for people who want to go and look. */}
          <path d="M42 232V132q0-14 13-14M84 232V132q0-14 13-14" strokeWidth={9} />
          <path d="M42 232V132q0-14 13-14M84 232V132q0-14 13-14" stroke="#D8E4E6" strokeWidth={4} />
          <path d="M42 176h42M42 200h42" strokeWidth={8} />
          <path d="M42 176h42M42 200h42" stroke="#D8E4E6" strokeWidth={3.6} />
        </Ink>
        <Ink width={3}>
          <path d="M112 34h112v78H112z" fill="#22355C" />
          <path d="M119 41h98v64h-98z" stroke="#FFF" strokeWidth={2} />
        </Ink>
        <Words x={168} y={58} size={16} fill="#FFF" lines={['SHALLOW', 'END']} />
        <Words x={168} y={94} size={13} fill="var(--cab)" lines={['400 METRES']} />
        <At x={184} y={190} turn={-8}>
          <Ink width={3}>
            <ellipse cx={0} cy={0} rx={34} ry={13} fill="var(--flame)" />
            <path d="M-24-9l8 18M24-9l-8 18" stroke="#FFF" strokeWidth={7} />
            <ellipse cx={0} cy={0} rx={34} ry={13} />
            <ellipse cx={0} cy={-2} rx={17} ry={5} fill="#1F7F92" />
          </Ink>
        </At>
      </>
    ),
  },
  reportIt: {
    back: ['#BCD0C9', '#6B5A4A'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <path d="M30 26h54v104H30z" fill="#7C98A0" />
          <path d="M36 34h42v26H36zM36 66h42v26H36zM36 98h42v26H36z" fill="#A9C0C4" strokeWidth={2} />
          <path d="M50 46h14M50 78h14M50 110h14" strokeWidth={3} />
        </Ink>
        {/* It was under the hedge. It's got a pension now. */}
        <Puff width={3.4} fill="#4F8A4C" dots={[[116, 128, 24], [184, 128, 24], [128, 92, 27], [172, 92, 27], [150, 72, 26], [150, 118, 34]]} />
        <path d="M118 80q8-16 24-20M168 64q14 6 18 18" fill="none" stroke="#82BE5E" strokeWidth={6} strokeLinecap="round" />
        <Ink width={2.8}>
          <path d="M126 54c-8-12-4-22 4-26 2 8 6 12 4 24zM166 52c2-14 10-18 18-16-2 8-4 14-12 20z" fill="#82BE5E" />
          <Eye x={138} y={94} r={9} look={2} />
          <Eye x={164} y={94} r={9} look={2} />
          <path d="M140 114q11 9 22 0" />
          <path d="M142 132h16l-4 7 6 26-10 10-10-10 6-26z" fill="var(--flame)" />
        </Ink>
        <Limb d="M108 140q-22 6-24 30" color="#4F8A4C" width={10} edge={2.8} />
        <Limb d="M192 140q22 6 24 30" color="#4F8A4C" width={10} edge={2.8} />
        <Ink width={3.2}>
          <path d="M46 174h208l8 14H38z" fill="#C98A4B" />
          <path d="M50 188h200v52H50z" fill="#9A5F34" />
          <path d="M62 174l4-17h52l4 17z" fill="#22355C" />
          <path d="M214 174v-17h20v17z" fill="#FFF" strokeWidth={2.6} />
          <path d="M234 161q8 0 7 5t-7 4" strokeWidth={2.4} />
        </Ink>
        <Words x={92} y={166} size={9.5} fill="var(--cab)" lines={['THE THING']} />
      </>
    ),
  },
  shyClock: {
    back: ['#5B4A78', '#7A4A32'],
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M-10 44h380v10H-10z" fill="#A8632B" />
          <path d="M34 44V20q9-8 18 0v24zM66 44V26h22v18zM214 44l4-26h16l4 26z" fill="#1D7472" strokeWidth={2.6} />
        </Ink>
        <ellipse cx={150} cy={210} rx={66} ry={10} fill={INK} opacity={0.22} />
        <Ink width={3.4}>
          <path d="M112 206l-8 10h-12M188 206l8 10h12" strokeWidth={8} />
          <path d="M96 208V112c0-36 24-58 54-58s54 22 54 58v96z" fill="#C98A4B" />
          <path d="M134 56q16-24 32 0z" fill="var(--cab)" />
          <circle cx={150} cy={118} r={42} fill="#FFF6DC" />
          <path d="M150 82v7M150 147v7M114 118h7M179 118h7" strokeWidth={4} />
          {/* Its hands are over its face. That's what they're for. */}
          <path d="M127 118q6 7 13 0M160 118q6 7 13 0" />
          <path d="M140 139q10-6 20 0" />
          <ellipse cx={122} cy={131} rx={8} ry={5} fill="#FF8D9B" stroke="none" />
          <ellipse cx={178} cy={131} rx={8} ry={5} fill="#FF8D9B" stroke="none" />
        </Ink>
        <Limb d="M97 172q-20-6-12-28 10-16 40-28" color="#22355C" width={7} edge={2.8} />
        <Limb d="M203 172q20-6 12-28-10-16-40-28" color="#22355C" width={7} edge={2.8} />
        <Ink width={2.6}>
          <path d="M120 108l16-3 7 5-4 9-15 4z" fill="#FFF" />
          <path d="M180 108l-16-3-7 5 4 9 15 4z" fill="#FFF" />
          <path d="M136 174h28v34h-28z" fill="#7A4A32" />
          <path d="M150 178v12" />
          <circle cx={150} cy={194} r={6} fill="var(--cab)" />
        </Ink>
        <At x={222} y={186} turn={9}>
          <Ink width={2.4}>
            <path d="M-26-14h52v28h-52z" fill="#FFF" />
          </Ink>
          <Words x={0} y={0} size={10} lines={['PLEASE', 'DON’T LOOK']} />
        </At>
      </>
    ),
  },
  lampWatch: {
    back: 'field',
    draw: () => (
      <>
        <Ink width={3.2}>
          <path d="M150 40v104" strokeWidth={9} />
          <path d="M150 40v104" stroke="#A8632B" strokeWidth={4} />
          <path d="M156 48q46 24 48 74h-48zM144 60q-42 18-46 62h46z" fill="#F5ECD2" />
          <path d="M150 42l24-9-24-9z" fill="var(--flame)" />
          <path d="M62 138h176c-4 34-26 56-46 60h-84c-20-4-42-26-46-60z" fill="#9A5F34" />
          <path d="M62 138h176l-3 13H65z" fill="#1D7472" />
          <circle cx={116} cy={170} r={8} fill="#9ACFC8" />
          <circle cx={182} cy={170} r={8} fill="#9ACFC8" />
        </Ink>
        {/* The washing was already out. */}
        <Ink width={2.6}>
          <path d="M-6 118q30 12 58 4" />
          <path d="M6 121h20l4 28H2z" fill="var(--pink)" />
          <path d="M34 124h12v22h-4v-12h-4v12h-4z" fill="#FFF" />
          <path d="M-10 208q14-14 30-2 16-14 34-2 18-14 38 0 18-14 40-2 18-12 38 0 18-14 40 0 20-12 38 2 18-12 40 0 20-12 40 0 20-12 50 2v40H-10z" fill="#5D9170" />
        </Ink>
        <At x={70} y={214} s={1.3}>
          <Ink width={2.4}>
            <path d="M-12 0c-2-18 2-24 12-24S14-18 12 0z" fill="#2E8BFF" />
            <circle cx={0} cy={-28} r={9} fill="#F1BF98" />
            <path d="M-9-26c0 12 4 17 9 20 5-3 9-8 9-20-6 4-12 4-18 0z" fill="#FFF" />
            <path d="M-11-32q11-6 22 0L2-58z" fill="var(--flame)" />
            <path d="M-4-30v.1M4-30v.1" strokeWidth={3.4} />
          </Ink>
        </At>
        <At x={214} y={212}>
          <Ink width={2.4}>
            <path d="M0 0v-24" stroke="var(--go)" strokeWidth={4} />
            {[0, 72, 144, 216, 288].map((turn) => (
              <circle key={turn} cx={0} cy={-8} r={6} fill="var(--cab)" transform={`translate(0 -30) rotate(${turn})`} />
            ))}
            <circle cx={0} cy={-30} r={5} fill="var(--orange)" />
          </Ink>
        </At>
      </>
    ),
  },
  choirPractice: {
    back: ['#3C6E86', '#1F5C74'],
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M22 150V62q32-44 64 0v88zM118 150V48q32-48 64 0v102zM214 150V62q32-44 64 0v88z" fill="#9FE6E2" />
          <path d="M54 34v116M22 92h64M150 18v132M118 84h64M246 34v116M214 92h64" strokeWidth={2.6} />
          <path d="M54 40l14 22-14 18-14-18z" fill="var(--violet)" strokeWidth={2.4} />
          <path d="M150 26l16 24-16 20-16-20z" fill="var(--cab)" strokeWidth={2.4} />
        </Ink>
        <Bass x={64} y={206} s={0.98} color="#5D9170" fin="#BE8C3C" />
        <Bass x={236} y={206} s={0.98} color="#7F78C8" fin="#FF9C7A" />
        <Bass x={150} y={214} s={1.22} color="#3E8FA8" fin="var(--cab)" />
        <Tune x={106} y={92} />
        <Tune x={196} y={84} s={0.85} />
        <Ink width={3}>
          <path d="M-20 214q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v50H-20z" fill="#1F7F92" />
          <path d="M-10 228q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#5FBFC6" strokeWidth={2.4} />
        </Ink>
      </>
    ),
  },
  bookReturn: {
    back: ['#D8E8E0', '#8FB2AF'],
    draw: () => (
      <>
        <Ink width={2}>
          <path d="M-10 34h380M-10 74h380M-10 114h380M40-10v164M96-10v164M152-10v164M208-10v164M264-10v164" opacity={0.25} />
        </Ink>
        {/* It'd only just got the last chapter dry. */}
        <At x={150} y={132} s={1.12}>
          <Ink width={3.2}>
            <path d="M-46-78h84q10 0 10 10v108h-84q-10 0-10-10z" fill="#7D2F4A" />
            <path d="M-36 40q-10 0-10-9t10-9h84v18z" fill="#FFF6DC" />
            <path d="M-32 31h78" strokeWidth={1.8} />
            <path d="M-34-66h70v78h-70z" stroke="var(--cab)" strokeWidth={2.4} />
            <Eye x={-12} y={-34} r={9} look={-2} />
            <Eye x={16} y={-34} r={9} look={-2} />
            <path d="M-23-47l16 4M27-47l-16 4" strokeWidth={3.6} />
            <path d="M-8-13q10-8 20 0" />
            <path d="M-50-72c-6-22 20-36 48-36s56 14 50 36q-49 13-98 0z" fill="var(--pink)" />
            <path d="M-52-74q9 7 17 1 8 8 17 2 9 8 17 1 8 7 17 0 9 6 17-1 8 4 17-4" strokeWidth={2.4} />
            <circle cx={-22} cy={-90} r={4.5} fill="#FFF" strokeWidth={1.8} />
            <circle cx={20} cy={-92} r={4.5} fill="#FFF" strokeWidth={1.8} />
          </Ink>
        </At>
        <Ink width={3.2}>
          <path d="M44 164h212q10 0 8 10-6 44-34 54H70c-28-10-34-54-34-54-2-10 8-10 8-10z" fill="#FFF" />
          <path d="M80 228l-8 14M220 228l8 14" strokeWidth={8} />
          <path d="M80 228l-8 14M220 228l8 14" stroke="var(--cab)" strokeWidth={3.6} />
        </Ink>
        <Puff width={2.6} fill="#EAF8FF" dots={[[66, 160, 14], [92, 156, 17], [120, 162, 14], [178, 162, 14], [206, 156, 17], [234, 161, 13]]} />
        <Ink width={2.2}>
          <circle cx={74} cy={112} r={9} fill="#FFF" fillOpacity={0.6} />
          <circle cx={222} cy={122} r={7} fill="#FFF" fillOpacity={0.6} />
        </Ink>
      </>
    ),
  },
  towerJob: {
    back: 'field',
    draw: () => (
      <>
        <ellipse cx={138} cy={210} rx={92} ry={9} fill={INK} opacity={0.2} />
        <Ink width={3.2}>
          <path d="M70 208V74M206 208V74" strokeWidth={9} />
          <path d="M70 208V74M206 208V74" stroke="#7C98A0" strokeWidth={4} />
          <path d="M78 88h120v84H78z" fill="#CFEFE9" fillOpacity={0.6} />
          <path d="M96 160l42-64M118 164l42-64" stroke="#FFF" strokeWidth={5} opacity={0.8} />
          <path d="M54 76q84-32 168 0v12H54z" fill="#1D7472" />
          <path d="M92 178h92v9H92z" fill="#C98A4B" />
          <path d="M102 187v20M174 187v20" strokeWidth={6} />
          <path d="M36 208V52" strokeWidth={8} />
          <path d="M36 208V52" stroke="#7C98A0" strokeWidth={3.4} />
          <circle cx={36} cy={46} r={21} fill="var(--cab)" />
        </Ink>
        <Words x={36} y={46} size={14} lines={['STOP']} />
        {/* He's left his sandwiches. He gets lunch now. */}
        <Ink width={2.6}>
          <path d="M116 178v-16h30v16z" fill="#E9B86B" />
          <path d="M116 162l6-7h30l-6 7M146 178l6-7v-16" fill="#C98A4B" />
          <path d="M156 178c-2-12 2-18 10-18s12 6 10 18z" fill="#22355C" />
          <path d="M151 178h30" strokeWidth={5} />
        </Ink>
        <Paper x={138} y={122} w={62} h={40} turn={-3}>
          <path d="M-24 13H24" strokeWidth={2} />
        </Paper>
        <Words x={138} y={118} size={13} fill="var(--flame)" lines={['GONE TO', 'WORK']} />
      </>
    ),
  },
  foldedViewing: {
    back: ['#E2D3B0', '#A8744A'],
    draw: () => (
      <>
        <Stripes fill="#D0BC8C" />
        <Ink width={3.2}>
          {/* The stairs go up to the floor. */}
          <path d="M-10 236V196h34v-22h34v-22h34v-22h34v106z" fill="#C98A4B" />
          <path d="M116-10v34h-28v24H60v24H32v24H-10V-10z" fill="#9A5F34" />
          <path d="M152 200V72h84v128z" fill="#22355C" />
          <path d="M152 200V72h84v128z" stroke="#F5ECD2" strokeWidth={7} />
          <path d="M146 206V66h96v140" strokeWidth={2.6} />
          <path d="M166 200v-92h56v92z" fill="#1D7472" />
          <path d="M178 200v-66h32v66z" fill="#FFE98A" />
        </Ink>
        <Person x={194} y={198} s={0.72} top="#E4453A" legs="#22355C" arms="up" look="happy">
          <path d="M-14-62c-1-18 29-18 28 0-7-7-21-7-28 0z" fill="#7A3B12" />
        </Person>
        <At x={90} y={106} turn={-7}>
          <Ink width={3}>
            <path d="M-36-24h72v48h-72z" fill="#FFF" />
            <path d="M-36-24h72v15h-72z" fill="var(--flame)" />
          </Ink>
          <Words x={0} y={-16} size={10} fill="#FFF" lines={['FOR SALE']} />
          <Words x={0} y={8} size={12} lines={['3 FLOORS', '4 UP, 2 IN']} />
        </At>
      </>
    ),
  },
  duckLunch: {
    back: 'field',
    draw: () => (
      <>
        {/* They'll wait. */}
        <GreenDuck x={56} y={172} s={0.95} />
        <Ink width={3.2}>
          <path d="M30 168h228l14 70H16z" fill="#FFF" />
          <path d="M30 168h228l3 14H27z" fill="#E4453A" />
          <path d="M66 182l-8 56M112 182l-4 56M176 182l4 56M222 182l8 56" stroke="#E4453A" strokeWidth={9} />
          <ellipse cx={146} cy={164} rx={74} ry={13} fill="#D8E4E6" />
          <ellipse cx={146} cy={161} rx={56} ry={8} fill="#FFF" strokeWidth={2.2} />
        </Ink>
        <Ink width={3.2}>
          <path d="M96 160c-6-10-4-20 4-24-4-22 14-34 46-34s50 12 46 34c8 4 10 14 4 24z" fill="#E9A64F" />
          <path d="M122 120q8 6 6 16M146 114q8 7 6 18M170 118q7 7 5 16" stroke="#FFE3AE" strokeWidth={5} />
        </Ink>
        <Ink width={2.6}>
          <path d="M202 116h52v36h-52z" fill="#FFF6DC" />
          <path d="M208 152l-4 12M248 152l4 12" />
        </Ink>
        <Words x={228} y={134} size={12.5} lines={['YOU,', '1 O’CLOCK']} />
        <Twinkle x={150} y={88} s={0.8} />
      </>
    ),
  },
  pierPrize: {
    back: 'harbour',
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M-20 150h400v100H-20z" fill="#2B7F96" />
          <path d="M-20 172q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#7FD0D2" />
          <path d="M62 206v34M238 206v34M96 180v26M204 180v24M118 166v14M182 166v14" strokeWidth={8} />
          <path d="M40 216L142 130h16l102 86z" fill="#C98A4B" />
          <path d="M56 203h188M78 184h144M98 167h104M114 153h72M126 143h48" strokeWidth={2} />
          <path d="M52 206v-44M248 206v-44M88 176v-28M212 176v-28M114 154v-18M186 154v-18M52 166L142 122M248 166L158 122" strokeWidth={3} />
        </Ink>
        <Ink width={2.6}>
          <path d="M146 130v-9h8v9z" fill="#F5ECD2" />
          <path d="M143 121l7-6 7 6z" fill="var(--flame)" />
        </Ink>
        <Ink width={3}>
          <path d="M66 112V58M108 112V58" strokeWidth={6} />
          <path d="M26 34h124v52H26z" fill="#F5ECD2" />
        </Ink>
        <Words x={88} y={48} size={13} lines={['END OF PIER']} />
        <Words x={74} y={70} size={14} lines={['2 MILES']} />
        <Ink width={2.6}>
          <path d="M46 74l56-8" stroke="var(--flame)" strokeWidth={3} />
        </Ink>
        <Words x={128} y={70} size={20} fill="var(--flame)" lines={['3']} />
      </>
    ),
  },
  oneShare: {
    back: ['#2C5160', '#4B3A54'],
    draw: () => (
      <>
        <Ink width={2.6}>
          <path d="M28 18h76v44H28z" fill="#F5ECD2" stroke={INK} />
          <path d="M36 52l14-8 12 4 14-16 18-6" stroke="var(--flame)" strokeWidth={4} />
        </Ink>
        {/* It took forty people to tuck him in. */}
        <Ink width={3.4}>
          <path d="M-20 200V132c30-26 60-26 86-22 24-34 74-44 116-22 42-14 90 2 120 34 30-6 60 4 78 18v60z" fill="#7F5AA8" />
          <path d="M66 110q18 6 26 26M182 88q22 8 30 32M302 122q-16 4-24 20" strokeWidth={2.4} />
        </Ink>
        <Ink width={2.4}>
          <path d="M20 150h30v30H20zM78 156h30v30H78zM136 128h30v30h-30zM194 150h30v30h-30z" fill="#FFE98A" />
          <path d="M108 122h26v28h-26zM50 180h28v20H50zM166 158h28v28h-28z" fill="#6FC7B4" />
          <path d="M26 156l18 18M44 156l-18 18M142 134l18 18M160 134l-18 18M200 156l18 18M218 156l-18 18" strokeDasharray="4 4" strokeWidth={1.8} />
        </Ink>
        <Words x={150} y={54} size={20} fill="#FFF" lines={['Z']} />
        <Words x={176} y={36} size={27} fill="#FFF" lines={['Z']} />
        <Ink width={3.2}>
          <path d="M-20 196h400v14H-20z" fill="#C98A4B" />
          <path d="M-20 210h400v40H-20z" fill="#9A5F34" />
          <path d="M92 196l6-19h64l6 19z" fill="#22355C" />
          <path d="M186 196v-18h14v18zM214 196v-18h14v18z" fill="#CFEFE9" strokeWidth={2.4} />
        </Ink>
        <Words x={130} y={187} size={11} fill="var(--cab)" lines={['CHAIRMAN']} />
      </>
    ),
  },
  secretSociety: {
    back: ['#33314F', '#54402E'],
    draw: () => (
      <>
        <circle cx={150} cy={110} r={104} fill="#A9F548" opacity={0.13} />
        <Hooded x={52} y={214} s={1.45} robe="#5B3A78" look="calm" />
        <Hooded x={246} y={214} s={1.45} robe="#1D7472" look="calm" />
        <Ink width={3.2}>
          <ellipse cx={150} cy={204} rx={70} ry={16} fill="#9A5F34" />
          <path d="M114 200l5-14q-7-34 0-72l-6-12h74l-6 12q7 38 0 72l5 14q-36 9-72 0z" fill="var(--flame)" />
          <path d="M113 102h74l-6 12h-62z" fill="#FFF" />
          <path d="M120 128q30 10 60 0v34q-30 10-60 0z" fill="var(--cab)" strokeWidth={2.6} />
        </Ink>
        <Words x={150} y={148} size={15} lines={['CRISPS']} />
        {/* Nobody's to know who brought them. */}
        <Ink width={2.8}>
          <path d="M106 116c-6-34 14-60 44-66 30 6 50 32 44 66-8-24-22-36-44-36s-36 12-44 36z" fill="#22355C" />
          <path d="M116 102c2-14 16-22 34-22s32 8 34 22z" fill={INK} />
          <path d="M138 94v.1M162 94v.1" stroke="#FFF" strokeWidth={6} />
          <path d="M94 208q6-10 18-7-2 11-18 7zM196 212q4-11 17-8-2 11-17 8z" fill="#FFD98A" strokeWidth={2.2} />
        </Ink>
        <Candle x={92} y={186} s={1.15} />
        <Candle x={208} y={186} s={1.15} />
      </>
    ),
  },
  lowTideWedding: {
    back: 'harbour',
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M44 214V84q106-88 212 0v130" strokeWidth={13} />
          <path d="M44 214V84q106-88 212 0v130" stroke="#5D9170" strokeWidth={7} />
          <path d="M52 78c-14 0-16 14-6 18 10 2 16-8 6-18zM100 48c-12-4-20 8-10 16 10 4 18-6 10-16zM196 46c12-4 20 8 10 16-10 4-18-6-10-16z" fill="#FF9C7A" />
        </Ink>
        <LowTider x={106} y={212} s={1.85} top="#22355C" legs="#14213C" look="happy" crest>
          <path d="M-6-48l6 12 6-12" fill="#FFF" strokeWidth={2} />
          <path d="M0-45l-8-5v9zM0-45l8-5v9z" fill="var(--cab)" strokeWidth={1.8} />
        </LowTider>
        <LowTider
          x={186}
          y={212}
          s={1.85}
          skin="#8FA8E0"
          fin="#FFD166"
          top="#FFF"
          legs="#FFF"
          arms="hold"
          look="happy"
          crest={false}
          behind={<path d="M-13-70c-12 14-18 44-18 66q12 8 24 2V-60zM13-70c12 14 18 44 18 66q-12 8-24 2V-60z" fill="#FFF" fillOpacity={0.85} strokeWidth={2.2} />}
        >
          <path d="M-15-24L-23-1q23 8 46 0L15-24q-15 5-30 0z" fill="#FFF" />
          <path d="M-13-68q13-13 26 0" stroke={INK} strokeWidth={7} />
          <path d="M-13-68q13-13 26 0" stroke="#7FD0D2" strokeWidth={3.4} />
          <circle cx={-6} cy={-34} r={5} fill="var(--pink)" strokeWidth={2} />
          <circle cx={6} cy={-34} r={5} fill="var(--orange)" strokeWidth={2} />
          <circle cx={0} cy={-39} r={5} fill="#FFF199" strokeWidth={2} />
        </LowTider>
        <Ink width={2.2}>
          <path d="M66 110q6-5 10 1-4 6-10-1zM142 82q7-3 9 3-6 5-9-3zM224 116q6-5 10 1-4 6-10-1z" fill="#BCD0C9" />
        </Ink>
      </>
    ),
  },
  lastTour: {
    back: 'harbour',
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M-20 134h400v120H-20z" fill="#2B7F96" />
          <path d="M-20 152q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0M-20 222q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#7FD0D2" />
          <ellipse cx={176} cy={176} rx={66} ry={15} stroke="#BFF0EA" strokeWidth={4} />
          <ellipse cx={176} cy={176} rx={38} ry={8} stroke="#BFF0EA" strokeWidth={4} />
          {/* That's the top of it. */}
          <path d="M176 178v-34" strokeWidth={6} />
          <path d="M160 152h32" strokeWidth={4} />
          <path d="M164 144c4-12 14-10 16-3 6-2 10-8 9-13 8 6 5 21-9 22-8 0-14-2-16-6z" fill="var(--cab)" />
        </Ink>
        <Ink width={2.4}>
          <circle cx={206} cy={156} r={6} fill="#FFF" fillOpacity={0.6} />
          <circle cx={146} cy={160} r={4.5} fill="#FFF" fillOpacity={0.6} />
        </Ink>
        <Ink width={3.2}>
          <path d="M34 236V112M112 236V112" strokeWidth={9} />
          <path d="M34 236V112M112 236V112" stroke="#A8632B" strokeWidth={4} />
          <path d="M14 62h118v60H14z" fill="#F5ECD2" />
        </Ink>
        <Words x={73} y={82} size={21} lines={['BACK']} />
        <Words x={73} y={105} size={21} lines={['SOON']} />
      </>
    ),
  },
  bookedDream: {
    back: ['#2A2766', '#7F78C8'],
    draw: () => (
      <>
        <Ink width={3}>
          <circle cx={156} cy={66} r={36} fill="#FFF6D4" />
          <path d="M144 62q5 5 10 0M162 62q5 5 10 0M150 78q7 5 14 0" strokeWidth={2.6} />
        </Ink>
        <Twinkle x={88} y={44} s={0.7} />
        <Twinkle x={212} y={96} s={0.6} />
        <Puff width={2.8} fill="#B9B4F0" dots={[[36, 156, 26], [78, 146, 24], [122, 152, 28], [172, 146, 25], [218, 154, 28], [266, 150, 26], [314, 154, 28], [362, 148, 26]]} />
        <Ink width={3.2}>
          <path d="M-10-10h70c10 60-2 120-30 168 6 30 2 54-4 86H-10z" fill="#E4453A" />
          <path d="M16-10c6 60 0 110-14 150M40-10c6 50-2 100-16 140" strokeWidth={2.4} />
          <path d="M4 152q16 8 30 2" stroke="var(--cab)" strokeWidth={6} />
          <path d="M60 236v-54M100 236v-54M140 236v-54M180 236v-54M220 236v-54M260 236v-54" strokeWidth={13} />
          <path d="M60 236v-54M100 236v-54M140 236v-54M180 236v-54M220 236v-54M260 236v-54" stroke="#F5ECD2" strokeWidth={8} />
          <path d="M34 168h346v16H34z" fill="#F5ECD2" />
        </Ink>
        {/* They've plumped it. */}
        <Ink width={2.8}>
          <path d="M84 166c4-8 2-16-2-24 18 5 46 5 62 0-4 8-6 16-2 24-18-4-40-4-58 0z" fill="#FFF" />
          <path d="M96 156q18-5 34 0" strokeWidth={2} />
        </Ink>
        <Paper x={208} y={156} w={44} h={26} turn={3} />
        <Words x={208} y={156} size={9.5} lines={['RESERVED']} />
      </>
    ),
  },
  upstairsDinner: {
    back: ['#D9C7E6', '#7A5A8C'],
    draw: () => (
      <>
        <Stripes fill="#C4ADD6" />
        <Ink width={3.2}>
          <path d="M-20-20h400v34H-20z" fill="#A8744A" />
          <path d="M-20 14h400" strokeWidth={5} />
          <path d="M62 14v52M238 14v52" strokeWidth={11} />
          <path d="M62 14v52M238 14v52" stroke="#A8632B" strokeWidth={5} />
          <path d="M36 62h228l-8 38q-14 10-26 0-14 10-28 0-14 10-28 0-12 10-26 0-14 10-28 0-14 10-28 0-12 10-26 0-10 8-22 0z" fill="#FFF" />
          <ellipse cx={92} cy={108} rx={24} ry={7} fill="#CFEFE9" />
          <ellipse cx={208} cy={108} rx={24} ry={7} fill="#CFEFE9" />
          <path d="M130 104v18M170 104v18M150 104v24" strokeWidth={8} />
          <path d="M130 104v18M170 104v18M150 104v24" stroke="var(--cab)" strokeWidth={3.4} />
          <path d="M130 134c-5-5-5-9 0-12 5 3 5 7 0 12zM150 140c-5-5-5-9 0-12 5 3 5 7 0 12zM170 134c-5-5-5-9 0-12 5 3 5 7 0 12z" fill="#A9F548" strokeWidth={2.2} />
        </Ink>
        {/* It's on its way up. It's soup. */}
        <Ink width={3}>
          <path d="M118 186h64c0 18-14 30-32 30s-32-12-32-30z" fill="#CFEFE9" />
          <path d="M118 186h64" strokeWidth={5} />
          <path d="M150 156c9 11 9 18 0 20-9-2-9-9 0-20zM130 148c7 9 7 15 0 16-7-1-7-7 0-16zM171 144c7 9 7 15 0 16-7-1-7-7 0-16z" fill="var(--orange)" />
        </Ink>
        <Ink width={2.6}>
          <path d="M52 154v52h30M52 182h30v24" strokeWidth={8} />
          <path d="M52 154v52h30M52 182h30v24" stroke="#A8632B" strokeWidth={3.6} />
          <path d="M248 154v52h-30M248 182h-30v24" strokeWidth={8} />
          <path d="M248 154v52h-30M248 182h-30v24" stroke="#A8632B" strokeWidth={3.6} />
        </Ink>
      </>
    ),
  },
  shipIn: {
    back: 'harbour',
    draw: () => (
      <>
        <Ink width={3.2}>
          <path d="M104 118V30M186 118V20" strokeWidth={9} />
          <path d="M104 118V30M186 118V20" stroke="#A8632B" strokeWidth={4} />
          <path d="M78 42h54q8 26-2 54H80q8-28-2-54zM156 32h62q9 32-2 66h-58q8-34-2-66z" fill="#BCD0C9" />
          <path d="M84 64l12 4-8 10zM196 54l14 2-6 12z" fill="#7CACAE" strokeWidth={2.2} />
          <path d="M186 22l26-8-26-8z" fill="#5D9170" />
          <path d="M30 112h38l8 14h150l12-26h34c0 50-16 82-46 92H78c-28-12-44-40-48-80z" fill="#5F6F6A" />
          <path d="M34 134q110 22 234-6" stroke="var(--cab)" strokeWidth={4} />
          <circle cx={104} cy={164} r={9} fill="#FFE98A" />
          <circle cx={198} cy={162} r={9} fill="#FFE98A" />
        </Ink>
        {/* It hasn't had time to change. */}
        <Ink width={2.6}>
          <path d="M44 128q-6 14 2 24-10 10-2 22M78 134q8 14 0 26 8 12 0 24M148 136q-8 14 0 24-8 12 2 24M236 128q8 14 0 26 8 10-2 24" stroke="#5D9170" strokeWidth={5} />
          <path d="M112 126l5-10 5 10 10 1-8 7 3 10-10-6-10 6 3-10-8-7z" fill="var(--orange)" />
        </Ink>
        <Ink width={3}>
          <path d="M-20 192q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v60H-20z" fill="#2B7F96" />
          <path d="M-10 212q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#7FD0D2" />
        </Ink>
      </>
    ),
  },
  ordinaryParty: {
    back: 'street',
    draw: () => (
      <>
        <circle cx={150} cy={104} r={92} fill="#FFE98A" opacity={0.28} className="glow" />
        <Ink width={3.4}>
          <path d="M44 240V150h212v90z" fill="#F5ECD2" />
          <path d="M22 156L150 38l128 118z" fill="#2F5080" />
          <path d="M150 38L36 143M150 38l114 105" stroke="#5F86B8" strokeWidth={4} />
          <path d="M112 146V98q38-36 76 0v48z" fill="#FFE98A" />
          <path d="M150 80v66M112 114h76" strokeWidth={3} />
        </Ink>
        {/* It's only the loft. It's having a nice time. */}
        <Ink width={3}>
          <path d="M126 128q8 9 16 0M158 128q8 9 16 0" strokeWidth={4} />
          <path d="M150 40l-17-2L152-4l17 42z" fill="var(--pink)" />
          <path d="M141 20q10 6 20 1M145 8q7 4 12 1" stroke="#FFF" strokeWidth={3.4} />
          <circle cx={152} cy={-2} r={5} fill="var(--cab)" />
          <path d="M66 176h36v40H66zM198 176h36v40h-36z" fill="#22355C" />
          <path d="M132 240v-58q18-14 36 0v58z" fill="#1D7472" />
          <circle cx={160} cy={212} r={3} fill="var(--cab)" strokeWidth={1.8} />
        </Ink>
        <Tune x={84} y={78} />
        <Tune x={216} y={88} s={0.85} />
        <Ink width={2.4}>
          <path d="M36 170q56 18 114 2t114-2" />
          {[52, 90, 128, 172, 210, 246].map((x, i) => (
            <path key={x} d={`M${x - 7} 174h14l-7 13z`} fill={['var(--flame)', '#FFF', 'var(--violet)', 'var(--teal)'][i % 4]} />
          ))}
        </Ink>
      </>
    ),
  },
};
