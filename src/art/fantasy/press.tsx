import { INK, Ink, Puff } from '../kit.tsx';
import { Eye, type PressArt, Twinkle } from '../photo.tsx';
import { At, Limb, Person, Suitcase, Words } from '../props.tsx';
import { REALM } from './backdrops.tsx';
import { Armour, Broom, Dead, Frog, Robed } from './folk.tsx';

const Candle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <circle cx={0} cy={-34} r={16} fill="#FFE27A" opacity={0.35} className="glow" />
    <Ink width={2.2}>
      <path d="M-5 0v-22q5-4 10 0V0z" fill="#FFF6DC" />
      <path d="M-5-14q-4 0-3 6M0-23v-4" strokeWidth={1.8} />
      <path className="flame" d="M0-42c6 7 5 14 0 14s-6-7 0-14z" fill="var(--orange)" />
    </Ink>
  </At>
);

const Crown = ({ x, y, s = 1, turn = 0 }: { x: number; y: number; s?: number; turn?: number }) => (
  <At x={x} y={y} s={s} turn={turn}>
    <path d="M-14 0l-4-18 10 7 8-13 8 13 10-7-4 18z" fill="var(--cab)" />
    <path d="M-14 0h28" strokeWidth={4} />
    <circle cx={0} cy={-6} r={2.6} fill="var(--flame)" strokeWidth={1.4} />
  </At>
);

/** A stone wall, for the rooms that have got one. */
const Stonework = ({ fill }: { fill: string }) => (
  <Ink width={2}>
    <g opacity={0.5}>
      {[-6, 26, 58, 90, 122].flatMap((y, row) =>
        [-40, 12, 64, 116, 168, 220, 272, 324].map((x) => <path key={`${x} ${y}`} d={`M${x + (row % 2) * 26} ${y}h48v28h-48z`} fill={fill} />),
      )}
    </g>
  </Ink>
);

/** What they used instead of you in Fantasy City, for the front page. */
export const FANTASY_PRESS: Record<string, PressArt> = {
  spelling: {
    back: ['#D9CFEC', '#A8744A'],
    draw: () => (
      <>
        <Ink width={3.4}>
          <path d="M34 22h176v88H34z" fill="#2F6B58" />
          <path d="M34 22h176v88H34z" stroke="#A8632B" strokeWidth={7} />
          <path d="M34 22h176v88H34z" transform="translate(-4 -4) scale(1.045 1.09)" strokeWidth={2.4} />
        </Ink>
        <Words x={86} y={48} size={30} fill="#F6F0DF" lines={['NEWT']} />
        <path d="M58 82l9 9 18-23" fill="none" stroke="#F6F0DF" strokeWidth={5} strokeLinecap="round" />
        {/* He got it right. That's what he's cross about. */}
        <Ink width={3}>
          <path d="M150 172c-16 0-24-12-22-30 0-14-12-16-12-36 0-18 14-28 32-28s32 10 32 28c0 20-10 22-10 36 0 6 6 10 18 8 20-4 32 0 38 12-16-4-22 10-50 10z" fill="#E98A3C" />
          <path d="M136 168c-4-8-4-18-1-28 8 8 18 8 26 0 2 10 2 20-1 28z" fill="#FFD9A0" strokeWidth={2} />
          <path d="M180 130v.1M186 150v.1M176 144v.1" stroke="#A8501C" strokeWidth={7} />
          <Eye x={136} y={98} r={8} look={1} />
          <Eye x={160} y={98} r={8} look={-1} />
          <path d="M126 88l12 4M170 88l-12 4" />
          <path d="M132 116q16-7 32 0" />
          <path d="M120 80l28-13 30 13-29 12z" fill="#3E2A5C" />
          <path d="M176 80v18" strokeWidth={2.4} />
          <path d="M173 98h6l1 9h-8z" fill="var(--cab)" strokeWidth={2} />
        </Ink>
        <Limb d="M130 148l-14 18M168 148l12 18" color="#E98A3C" width={7} edge={2.6} />
        <Ink width={3.2}>
          <path d="M66 172h168l10 14H56z" fill="#C98A4B" />
          <path d="M56 186h188v10H56zM72 196h14v40H72zM214 196h14v40h-14z" fill="#A8632B" />
          <path d="M92 176h42l-3-9H96zM196 172l22-9" fill="#FFF" strokeWidth={2.4} />
        </Ink>
      </>
    ),
  },
  broomLicence: {
    back: 'street',
    draw: () => (
      <>
        <ellipse cx={150} cy={210} rx={64} ry={9} fill={INK} opacity={0.18} />
        <Broom x={150} y={118} s={2} turn={-5} />
        <Ink width={2.8}>
          {/* Very pleased with itself. */}
          <path d="M141 180q9 8 18-1" strokeWidth={3} />
          <path d="M138 168v.1M160 166v.1" strokeWidth={6.5} />
        </Ink>
        <Limb d="M142 122q-22 4-36-14" color="#A8632B" width={6} edge={2.6} />
        <Limb d="M150 122q20 14 34 2" color="#A8632B" width={6} edge={2.6} />
        <At x={84} y={92} turn={-10}>
          <Ink width={3}>
            <rect x={-38} y={-25} width={76} height={50} rx={5} fill="#FFF6DC" />
            <rect x={-32} y={-19} width={24} height={30} rx={2} fill="#9DB6F5" strokeWidth={2} />
            <path d="M-20-16v14" strokeWidth={3} />
            <path d="M-24-3h8l3 11h-14z" fill="#E8B95A" strokeWidth={1.8} />
            <path d="M-2-14h32M-2-6h26M-2 2h32" strokeWidth={2.4} />
          </Ink>
          <Words x={12} y={15} size={11} fill="var(--go)" lines={['PASSED']} />
        </At>
        <At x={196} y={118}>
          <Ink width={2.6}>
            <path d="M-6 8l-6 24 9-5 6 8 2-24zM6 8l8 23-9-3-5 8-3-24z" fill="var(--flame)" />
            {[0, 60, 120, 180, 240, 300].map((turn) => (
              <circle key={turn} cx={0} cy={-11} r={7} fill="var(--flame)" transform={`rotate(${turn})`} />
            ))}
            <circle r={10} fill="var(--cab)" />
          </Ink>
          <Words x={0} y={0} size={12} lines={['1']} />
        </At>
      </>
    ),
  },
  dragonTax: {
    back: 'old',
    draw: () => (
      <>
        <Person x={128} y={210} s={2.05} top="#9AA3B4" legs="#8C94A6" arms="hips" look="flat" skin="#D79B6E">
          <Armour />
        </Person>
        <Ink width={3}>
          <path d="M126 210V84h9v126z" fill="#EAF2FF" transform="translate(66 6)" />
          <path d="M174 90h47" strokeWidth={12} />
          <path d="M174 90h47" stroke="var(--cab)" strokeWidth={6} />
          <path d="M197 84V66" strokeWidth={11} />
          <path d="M197 84V66" stroke="var(--flame)" strokeWidth={5.5} />
        </Ink>
        <At x={70} y={146} turn={-9}>
          <Ink width={3}>
            <path d="M-34-44h68v88h-68z" fill="#FFF6DC" />
            <path d="M-22-6h44M-22 6h44M-22 18h28" strokeWidth={2.4} />
            <path d="M-16-26c-8-6-14-4-16 0 6 0 6 4 5 7 6-2 8 2 9 5h36c1-3 3-7 9-5-1-3-1-7 5-7-2-4-8-6-16 0-4-8-28-8-32 0z" fill="#E4553B" strokeWidth={2.4} transform="translate(0 -6) scale(0.78)" />
            <path d="M12 28h12v10H12z" fill="#FFF" strokeWidth={2} />
            <path d="M11 32l5 5 11-15" stroke="var(--flame)" strokeWidth={4} />
          </Ink>
        </At>
      </>
    ),
  },
  carpet: {
    back: 'street',
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M24 196V92M232 196V92" strokeWidth={9} />
          <path d="M24 196V92M232 196V92" stroke="#A8632B" strokeWidth={4} />
          <path d="M14 98l22-34h184l22 34z" fill="var(--flame)" />
          <path d="M64 64l-14 34h36l8-34zM124 64l-2 34h38l-4-34zM188 64l10 34h36l-18-34z" fill="#FFF" strokeWidth={2.4} />
          <path d="M14 98q14 14 28 0 14 14 28 0 14 14 29 0 14 14 29 0 14 14 28 0 14 14 29 0 14 14 28 0 14 14 29 0" fill="var(--flame)" />
        </Ink>
        {/* It was here. */}
        <path d="M58 200l22-26h122l22 26z" fill="#FFF6DC" opacity={0.75} />
        <path d="M58 200l22-26h122l22 26z" fill="none" stroke={INK} strokeWidth={2.6} strokeDasharray="7 7" strokeLinecap="round" />
        <Ink width={2.4}>
          <path d="M60 206l-8 9M68 206l-5 10M76 206l-3 10M210 206l4 10M218 206l6 9" stroke="var(--violet)" strokeWidth={4} />
        </Ink>
        <Person x={196} y={186} s={1.4} top="var(--teal)" legs="#4B1D3A" arms="hips" look="worried" skin="#8F5A3A">
          <path d="M-14-66c2-15 26-15 28 0z" fill="var(--violet)" />
        </Person>
        <Ink width={2.4}>
          <path d="M92 172c-4-30 26-44 46-60" strokeDasharray="2 9" strokeWidth={3.4} />
          <path d="M44 168c0-10 4-16 12-16v34c-8 0-12-8-12-18z" fill="#3F7A58" />
          <path d="M56 152h34v34H56z" fill="#5FA77C" />
          <ellipse cx={90} cy={169} rx={8} ry={17} fill="#D8F0C8" />
          <path d="M90 160q5 9 0 18-4-6-1-11" strokeWidth={1.8} />
        </Ink>
        <At x={92} y={138}>
          <Ink width={2.2}>
            <path d="M-26-9h52v18h-52z" fill="#FFF" />
          </Ink>
          <Words x={0} y={0} size={13} lines={['½ PRICE']} />
        </At>
      </>
    ),
  },
  guild: {
    back: ['#5A3F78', '#3A2650'],
    draw: () => (
      <>
        <Stonework fill="#6B4E8C" />
        <circle cx={150} cy={92} r={92} fill="#FFD98A" opacity={0.2} />
        <Robed x={150} y={210} s={2.05} robe="#7D2F4A" arms="hold" look="flat">
          <path d="M-23-42c-4-32 8-42 23-42s27 10 23 42c-4 7-13 8-15 4 9-8 9-32-8-32s-17 24-8 32c-2 4-11 3-15-4z" fill="#7D2F4A" />
          <path d="M-13-71q13-12 26 0v22q-13 8-26 0z" fill="#3A1626" stroke="none" />
          <path d="M-5-61v.1M5-61v.1" stroke="#FFF" strokeWidth={5} />
          <path d="M-12-34l12 7 12-7" stroke="var(--cab)" strokeWidth={3} />
          <circle cx={0} cy={-20} r={5} fill="var(--cab)" strokeWidth={2} />
        </Robed>
        <Candle x={150} y={150} s={1.5} />
        <Candle x={52} y={204} s={1.7} />
        <Candle x={82} y={210} s={1.15} />
        <Candle x={226} y={206} s={1.6} />
      </>
    ),
  },
  lostButton: {
    back: ['#EBD6F0', '#B08FB8'],
    draw: () => (
      <>
        <g fill="#FFF6DC" opacity={0.7}>
          {[-60, -36, -12, 12, 36, 60].map((turn) => (
            <path key={turn} d="M-9 0L-24-190h48L9 0z" transform={`translate(150 140) rotate(${turn})`} />
          ))}
        </g>
        <Ink width={3.2}>
          <path d="M92 236v-48h116v48z" fill="#CFC5DF" />
          <path d="M82 178h136v14H82z" fill="#E6DFF2" />
          <path d="M98 178c-8-10-6-20 2-20h100c8 0 10 10 2 20q-52 8-104 0z" fill="#A63648" />
          <path d="M98 160l-9-7M202 160l9-7" stroke="var(--cab)" strokeWidth={6} />
          {/* It's dry. */}
          <path d="M136 70h32v48c14 2 28 10 28 22 0 10-8 14-18 14-22 0-42-8-42-28z" fill="#5FA6C9" />
          <path d="M133 66h38v14h-38z" fill="#FFF" />
          <path d="M136 92h32M136 104h32" stroke="#FFF" strokeWidth={5} />
          <path d="M178 153c4-10 10-14 18-13-1 9-8 13-18 13z" fill="#FFF" />
          <path d="M142 128c-2 10 4 18 14 22" strokeWidth={2.4} />
        </Ink>
        <Twinkle x={108} y={84} s={0.9} />
        <Twinkle x={196} y={98} s={0.7} />
        <Candle x={62} y={208} s={1.6} />
        <Candle x={238} y={208} s={1.6} />
      </>
    ),
  },
  jury: {
    back: ['#B98A5A', '#7A4A32'],
    draw: () => (
      <>
        <Ink width={2.4}>
          <path d="M-10 20h380M-10 132h380M30 30h54v90H30zM106 30h88v90h-88zM216 30h54v90h-54z" fill="#A8744A" />
        </Ink>
        <Person x={62} y={204} s={1.65} top="#2B3E86" legs="#241A4A" look="flat" skin="#E8B08A">
          <path d="M-15-66c1-18 29-18 30 0z" fill="#8A93A6" />
          <path d="M-18-66h36" strokeWidth={4} />
        </Person>
        <Person x={238} y={204} s={1.65} top="#2B3E86" legs="#241A4A" look="flat" skin="#8F5A3A">
          <path d="M-15-66c1-18 29-18 30 0z" fill="#8A93A6" />
          <path d="M-18-66h36" strokeWidth={4} />
        </Person>
        {/* It isn't saying anything. */}
        <Ink width={3.4}>
          <path d="M112 200V64q38-30 76 0v136z" fill="#3F7A58" />
          <path d="M124 124V76q12-9 22-10v58zM154 124V66q12 1 22 10v48zM124 190v-52h22v52zM154 190v-52h22v52z" fill="#5FA77C" strokeWidth={2.4} />
          <circle cx={178} cy={132} r={4.5} fill="var(--cab)" strokeWidth={2} />
          <path d="M142 104c0-8 16-8 16 0v6c0 7-16 7-16 0z" fill="var(--cab)" strokeWidth={2.4} />
          <path d="M136 98v.1M164 98v.1" strokeWidth={5.5} />
        </Ink>
        <Ink width={3.2}>
          <path d="M88 176h124v60H88z" fill="#8A4B22" />
          <path d="M80 166h140v13H80z" fill="#A8632B" />
          <path d="M110 188v40M130 188v40M150 188v40M170 188v40M190 188v40" strokeWidth={3} opacity={0.6} />
        </Ink>
      </>
    ),
  },
  treeComplaint: {
    back: 'field',
    draw: ({ light }) => {
      const [deep, bright] = REALM[light].tree;
      return (
        <>
          <Limb d="M132 176l-22 32-14 2M158 176l18 30 16-1" color="#7A4A32" width={13} edge={3} />
          <Ink width={3.2}>
            <path d="M118 180c8-28 6-52 2-78h54c-4 28-4 52 4 78-20 8-42 8-60 0z" fill="#8A5636" />
            <path d="M128 176q4-18 2-34M168 176q-4-14-2-28" strokeWidth={2} opacity={0.6} />
          </Ink>
          <Limb d="M170 146q26 4 32 22" color="#7A4A32" width={9} edge={2.8} />
          <Limb d="M122 146q-28-2-38 18" color="#7A4A32" width={9} edge={2.8} />
          <Suitcase x={76} y={202} s={1.35} color="var(--teal)" />
          <Puff width={3.2} fill={deep} dots={[[92, 84, 30], [198, 86, 29], [116, 48, 32], [172, 46, 32], [146, 70, 34], [144, 32, 26]]} />
          <path d="M78 74q8-16 24-18M104 32q12-14 30-14" fill="none" stroke={bright} strokeWidth={7} strokeLinecap="round" />
          <Ink width={3}>
            <Eye x={134} y={116} r={9} look={3} />
            <Eye x={160} y={116} r={9} look={3} />
            <path d="M122 104l17 5M172 104l-17 5" strokeWidth={4.5} />
            <path d="M136 142q12-8 24 0" />
          </Ink>
        </>
      );
    },
  },
  trollParty: {
    back: ['#9FB59A', '#6B7A5E'],
    draw: () => (
      <>
        <Ink width={2.2}>
          <path d="M-10 18q90 34 180 8t210 0" />
          {[14, 46, 78, 110, 142, 174, 206].map((x, i) => (
            <path key={x} d={`M${x} ${29 + (i % 2) * 2}h17l-8 16z`} fill={['var(--teal)', 'var(--flame)', '#FFF', 'var(--violet)'][i % 4]} />
          ))}
        </Ink>
        {/* It was a set of six. */}
        <ellipse cx={150} cy={206} rx={86} ry={10} fill={INK} opacity={0.2} />
        <Ink width={3.2}>
          <path d="M112 200V98q0-6 6-6 4 0 5 7 4-9 11-6-2 9 6 11-6 7 0 13-7 5-3 13h-3v70z" fill="#C98A4B" />
          <path d="M112 148h64q-4 5 1 10-5 4 0 10H112z" fill="var(--flame)" />
          <path d="M112 118h20M112 134h22" strokeWidth={2.4} />
          <path d="M166 168h13v14q-4 2-5 7-4-3-8 1z" fill="#C98A4B" />
        </Ink>
        <Ink width={2.6}>
          <path d="M194 206l10-6 6 5-9 5zM86 208l11-4 3 6-10 4zM206 184l7-6 5 6-7 4zM70 196l7-5 5 5-6 4z" fill="#C98A4B" />
        </Ink>
        <At x={212} y={208} turn={16}>
          <Ink width={2.6}>
            <path d="M-13 0L0-36 13 0q-13 5-26 0z" fill="var(--pink)" />
            <path d="M-9-10q9 4 18 0M-6-20q6 3 12 0" stroke="#FFF" strokeWidth={3.4} />
            <circle cx={0} cy={-38} r={5} fill="var(--cab)" />
          </Ink>
        </At>
        <Candle x={52} y={210} s={1.7} />
      </>
    ),
  },
  prophecy: {
    back: 'street',
    draw: () => (
      <>
        <Ink width={3.2}>
          <path d="M32 204v-36q34-14 68 0v36q-34 12-68 0z" fill="#CFC5DF" />
          <path d="M32 168q34 14 68 0M36 186h18v12M72 190v-14h20" strokeWidth={2.4} />
          <path d="M40 166V116M92 166V116" strokeWidth={8} />
          <path d="M40 166V116M92 166V116" stroke="#A8632B" strokeWidth={3.4} />
          <path d="M28 120l38-28 38 28z" fill="#7D3F7A" />
        </Ink>
        {/* He only came out for milk. */}
        <Person x={156} y={208} s={2} top="#C9A15A" legs="#3E3658" arms="hold" look="worried" skin="#E8B08A">
          <path d="M-15-24L-18-8q18 5 36 0L15-24z" fill="#C9A15A" />
          <path d="M0-48V-8M-9-46l9 10 9-10" strokeWidth={2} />
          <path d="M-14-62c-2-16 30-16 28 0-6-6-22-6-28 0z" fill="#7A3B12" />
          <Crown x={0} y={-71} s={0.95} turn={-7} />
          <path d="M-6-34h12v22H-6z" fill="#FFF" strokeWidth={2} />
          <path d="M-6-34l3-6h6l3 6z" fill="#FFF" strokeWidth={2} />
          <path d="M-6-26H6v7H-6z" fill="#2E8BFF" strokeWidth={1.6} />
        </Person>
        <Twinkle x={112} y={70} s={0.8} />
      </>
    ),
  },
  flatViewing: {
    back: ['#CBB4D8', '#8A5A6E'],
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M24 26h72v82H24z" fill="#9DB6F5" />
          <path d="M60 26v82M24 66h72" />
          <path d="M14 18h92" stroke="#A8632B" strokeWidth={6} />
          <path d="M12 20c10 28 8 62-2 96h20c6-34 4-66 0-96zM108 20c-10 28-8 62 2 96H90c-6-34-4-66 0-96z" fill="#A63648" />
        </Ink>
        <Dead x={120} y={206} s={1.8} top="#3E3658">
          <path d="M-6-46l6 4 6-4v8l-6-3-6 3z" fill="var(--flame)" strokeWidth={1.8} />
          <path d="M-14-68c0-22 28-22 28 0z" fill="#3E3658" />
          <path d="M-21-67h42" strokeWidth={4.4} />
        </Dead>
        <Dead x={186} y={206} s={1.7} top="#C94F7C">
          <path d="M-15-24L-19-8q19 5 38 0L15-24z" fill="#C94F7C" />
          <path d="M-13-46q13 9 26 0" stroke="#FFF" strokeWidth={4} />
          <Puff width={2.4} fill="#D9A441" dots={[[-13, -72, 7], [0, -78, 8], [13, -72, 7]]} />
        </Dead>
        <Ink width={2.6}>
          <path d="M44 206v-26h26v26z" fill="#B9793E" />
          <path d="M57 180c-14-8-20-22-16-32 8 4 12 12 14 20 0-14 2-26 10-32 6 10 4 24-4 34 6-6 12-8 18-6-2 10-12 16-22 16z" fill="#8C8A5A" />
        </Ink>
        <At x={64} y={136} turn={-6}>
          <Ink width={3}>
            <path d="M-30-14h60v28h-60z" fill="var(--flame)" />
          </Ink>
          <Words x={0} y={0} size={22} fill="#FFF" lines={['LET']} />
        </At>
      </>
    ),
  },
  seance: {
    back: ['#2F2350', '#1E1638'],
    draw: () => (
      <>
        <Stonework fill="#3E2F66" />
        <circle cx={150} cy={130} r={104} fill="#FFD98A" opacity={0.16} />
        <Dead x={150} y={182} s={1.55} top="#7D3F7A" look="flat">
          <path d="M-16-58c-7-28 39-28 32 0-6-12-26-12-32 0z" fill="#2FA6A0" />
          <circle cx={0} cy={-74} r={3.4} fill="var(--flame)" strokeWidth={1.8} />
        </Dead>
        <Dead x={76} y={198} s={1.6} top="#3F7A58">
          <path d="M-14-68c0-22 28-22 28 0z" fill="#3E3658" />
          <path d="M-20-67h40" strokeWidth={4} />
        </Dead>
        <Dead x={224} y={198} s={1.6} top="#A63648">
          <Puff width={2.4} fill="#E9E2DC" dots={[[-12, -72, 7], [0, -78, 8], [12, -72, 7]]} />
        </Dead>
        <Ink width={3.2}>
          <ellipse cx={150} cy={192} rx={96} ry={22} fill="#6A3FA8" />
          <path d="M54 192c0 14 8 34 2 50h188c-6-16 2-36 2-50 0 12-42 22-96 22s-96-10-96-22z" fill="#5B2A92" />
        </Ink>
        <Limb d="M96 160q14 18 30 24M204 160q-14 18-30 24" color="#F6F0DF" width={5} edge={2.4} />
        <Ink width={2.4}>
          <path d="M124 188q8-8 14 0M162 188q8-8 14 0" stroke="#F6F0DF" strokeWidth={6} />
        </Ink>
        <Candle x={150} y={198} s={1.35} />
        <At x={94} y={196} turn={-8}>
          <Ink width={2}>
            <path d="M-19-9h38V9h-38z" fill="#FFF6DC" />
          </Ink>
          <Words x={0} y={0} size={12} lines={['HELLO?']} />
        </At>
      </>
    ),
  },
  guildDinner: {
    back: ['#C98A5A', '#8A4B32'],
    draw: () => {
      const seats = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2 + 0.39);
      const at = (angle: number, out: number) => [150 + Math.cos(angle) * out * 1.35, 142 + Math.sin(angle) * out * 0.72] as const;
      return (
        <>
          <ellipse cx={150} cy={152} rx={136} ry={74} fill={INK} opacity={0.16} />
          <Ink width={2.6}>
            {seats.map((angle, i) => {
              const [x, y] = at(angle, 92);
              const fill = ['#6A3FA8', '#2F8A55', '#A63648', '#2F5A8C', '#DC7030', '#16A0A9', '#C94F7C', '#7A5B2A'][i] ?? '';
              return (
                <g key={angle}>
                  <path d={`M${x - 12} ${y + 14}v-34q12-10 24 0v34z`} fill="#8A4B22" />
                  <path d={`M${x - 8} ${y + 4}v-20q8-6 16 0v20z`} fill={fill} strokeWidth={2} />
                </g>
              );
            })}
            {/* Eight sides, and every one of them's the top. */}
            <path d={`M${seats.map((angle) => at(angle - 0.39, 50).join(' ')).map((middle, i) => `${at((seats[i] as number) - 0.16, 76).join(' ')}L${at((seats[i] as number) + 0.16, 76).join(' ')}L${seats.length > i + 1 ? at((seats[i] as number) + 0.39, 50).join(' ') : middle && at((seats[i] as number) + 0.39, 50).join(' ')}`).join('L')}z`} fill="#FFF6EE" strokeWidth={3.2} />
            {seats.map((angle) => {
              const [x, y] = at(angle, 58);
              return <ellipse key={angle} cx={x} cy={y} rx={9} ry={5} fill="#FFF" strokeWidth={1.8} />;
            })}
          </Ink>
          <Candle x={132} y={146} s={0.95} />
          <Candle x={168} y={146} s={0.95} />
          <Ink width={2.4}>
            <ellipse cx={150} cy={150} rx={19} ry={7} fill="var(--steel)" />
            <path d="M138 148c0-14 24-14 24 0-4 4-20 4-24 0z" fill="#B7662A" />
            <path d="M161 142l8-5M168 135v.1" strokeWidth={5} />
          </Ink>
        </>
      );
    },
  },
  dragonSitting: {
    back: 'street',
    draw: () => (
      <>
        <g className="smoke">
          <Puff width={2.6} fill="#7A6B88" dots={[[96, 58, 13], [108, 42, 16], [94, 28, 15], [180, 70, 11], [190, 54, 14], [180, 38, 13]]} />
        </g>
        <Ink width={3.2}>
          <path d="M34 206v-24l14-6 6-14 12 10 14-2 8-14 14 12 16-4 8 12 18-8 10 10 18-6 12 14 14-4 12 12v16z" fill="#4B3A56" />
          <path d="M52 178V96h20v82zM198 184V126h20v60z" fill="#E6DFF2" />
          <path d="M46 98l3-9 8 5 6-10 8 8 7-3 1 9z" fill="#E6DFF2" />
          <path d="M192 128l5-11 7 6 8-9 5 9 7-2v7z" fill="#E6DFF2" />
          <path d="M58 104v70M66 104v70M205 134v48M212 134v48" strokeWidth={1.8} opacity={0.6} />
        </Ink>
        {/* The front row. */}
        <Ink width={3}>
          <path d="M124 198v-34q0-10 12-10h20q12 0 12 10v34z" fill="#A63648" />
          <path d="M116 182h12v18h-12zM164 182h12v18h-12z" fill="#7D2F4A" />
          <path d="M130 186h32" strokeWidth={2.4} />
        </Ink>
        <At x={98} y={186} turn={-14}>
          <Ink width={2.4}>
            <path d="M-15-19h30v36h-30z" fill="#FFF6DC" />
            <path d="M-10-10h20M-10-5h20M-10 4h20M-10 9h20" strokeWidth={1.4} />
            <path d="M-5-3v-9l8-2v9M-5 10V2l8-2v9" strokeWidth={2} />
            <path d="M15-5q-8 3-3 8-8 2-3 9l6 5z" fill={INK} stroke="none" />
          </Ink>
        </At>
        <Ink width={2.4}>
          <path className="flame" d="M184 176c8 9 8 18 0 18s-9-8 0-18zM44 176c6 7 6 14 0 14s-7-6 0-14z" fill="var(--orange)" />
        </Ink>
      </>
    ),
  },
  quizNight: {
    back: ['#A8744A', '#6B3F2A'],
    draw: () => (
      <>
        <Ink width={2.4}>
          <path d="M-10 30h380M-10 132h380" />
          <path d="M22 40h52v74H22zM92 40h52v74H92zM162 40h52v74h-52z" fill="#8A5636" />
        </Ink>
        {/* It didn't get a single one wrong. It didn't get a single one. */}
        <Ink width={3.4}>
          <path d="M150 98c-22-30-44-34-56-28 10 4 12 12 26 24-20-4-28 0-32 8 16-4 30 4 50 6zM150 98c22-30 44-34 56-28-10 4-12 12-26 24 20-4 28 0 32 8-16-4-30 4-50 6z" fill="var(--go)" />
          <path d="M150 96v-34q-10-14-2-26 14 10 8 28v32z" fill="#5FC77A" />
          <path d="M96 132c0-28 26-38 54-38s54 10 54 38-30 48-54 60c-24-12-54-32-54-60z" fill="#FFF3E4" />
          <path d="M96 128c2-26 28-34 54-34s52 8 54 34c-14-10-20 2-34-6-10-6-14 8-26 2s-16-4-24 2-14-4-24 2z" fill="#B558A0" />
          <Eye x={136} y={138} r={7.5} look={2} />
          <Eye x={164} y={138} r={7.5} look={2} />
          <path d="M142 158h16" />
        </Ink>
        <Ink width={3}>
          <path d="M34 188h232v14H34z" fill="#C98A4B" />
          <path d="M34 202h232v40H34z" fill="#A8632B" />
          <path d="M222 188v-30h26v30z" fill="#F2C14E" />
          <path d="M248 164q12 0 12 9t-12 9" />
          <path d="M219 160q3-9 10-6 4-7 11-1 8-2 10 7z" fill="#FFF" />
        </Ink>
        <At x={74} y={184} turn={-7}>
          <Ink width={2.4}>
            <path d="M-24-19h48v32h-48z" fill="#FFF" />
            <path d="M-18-11h24M-18-3h20M-18 5h24" strokeWidth={1.8} />
          </Ink>
          <Words x={15} y={0} size={17} fill="var(--flame)" lines={['0']} />
        </At>
      </>
    ),
  },
  alarmCall: {
    back: ['#C9B4DC', '#7A5B6E'],
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M28 24h62v80H28z" fill="#3A2A6B" />
          <circle cx={66} cy={48} r={9} fill="#FFF1B0" />
          <path d="M59 24v80M28 64h62" />
          <path d="M42 206V96M250 206v-44" strokeWidth={12} />
          <path d="M42 206V96M250 206v-44" stroke="#A8632B" strokeWidth={6} />
          <path d="M42 118q38-20 74 6v50H42z" fill="#A8632B" />
        </Ink>
        <Ink width={3.2}>
          <path d="M44 200v-34h208v34z" fill="#FFF6EE" />
          <path d="M52 166c-4-20 10-30 38-28 22 2 28 14 26 28z" fill="#FFF" />
        </Ink>
        <At x={88} y={148} turn={-78}>
          <Ink width={2.8}>
            <path d="M-19 12c-6-34 4-46 19-46s25 12 19 46z" fill="#D9A441" />
            <circle cx={0} cy={-8} r={19} fill="#F1BF98" />
            <path d="M-19-12c2-20 36-20 38 0-10-8-28-8-38 0z" fill="#D9A441" />
            <path d="M-11-6q4 4 8 0M3-6q4 4 8 0M-3 4q3 2 6 0" strokeWidth={2.4} />
          </Ink>
        </At>
        <Ink width={3.2}>
          <path d="M112 172q8-26 44-26 52-2 96 20v34q-70 14-140 0z" fill="#7D3F7A" />
          <path d="M112 172q14 10 28 2l4-24" fill="#FFF6EE" />
          <path d="M170 152l4 48M206 156l4 44" stroke="var(--cab)" strokeWidth={5} opacity={0.7} />
        </Ink>
        {/* A hundred years of it. */}
        <Limb d="M256 214q-14-26-34-20t-26-24-26-6M36 214q-6-30 10-44t-2-40" color="var(--go)" width={4} edge={2.2} />
        <Ink width={2.2}>
          <path d="M222 194q-2-12 10-14 2 12-10 14zM196 172q-12-4-8-16 10 4 8 16zM46 168q14 0 14-12-12-2-14 12zM44 132q-12-2-12-14 12 2 12 14z" fill="var(--go)" />
          <circle cx={172} cy={164} r={7} fill="var(--pink)" />
          <circle cx={50} cy={190} r={6} fill="var(--pink)" />
        </Ink>
        <g fill="none" stroke="#FFF" strokeWidth={1.8} opacity={0.8}>
          <path d="M96 24l-6 34M96 24l-26 26M90 40q-8 2-12 2M91 52q-12 2-18 0M96 24h-34" />
        </g>
        <g fill={INK}>
          <Words x={128} y={106} size={18} lines={['Z']} />
          <Words x={146} y={84} size={24} lines={['Z']} />
        </g>
      </>
    ),
  },
  coronation: {
    back: ['#8E2A4A', '#5E1B36'],
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M84 206V44q66-46 132 0v162z" fill="#D8A24A" />
          <path d="M98 200V54q52-34 104 0v146z" fill="#A63648" />
          <circle cx={84} cy={40} r={9} fill="var(--cab)" />
          <circle cx={216} cy={40} r={9} fill="var(--cab)" />
        </Ink>
        <Person x={150} y={212} s={2.15} top="#A02A3E" legs="#3E3658" arms="hold" look="flat" skin="#E8B08A">
          <path d="M-20-6c-4-24 0-40 20-40s24 16 20 40q-20 7-40 0z" fill="#A02A3E" />
          <path d="M-13-46c-8 8-8 22-7 40h9c-2-16 0-28 4-36zM13-46c8 8 8 22 7 40h-9c2-16 0-28-4-36z" fill="#FFF" strokeWidth={2} />
          <path d="M-16-30v.1M-15-18v.1M16-30v.1M15-18v.1" strokeWidth={3.6} />
          <path d="M-12-57c-1 14 4 20 12 20s13-6 12-20c-4 5-8 3-12 3s-8 2-12-3z" fill="#B7662A" />
          <path d="M-3-50h6" strokeWidth={2.2} />
          {/* It was apple. */}
          <g transform="translate(0 -5) rotate(-5)">
            <path d="M-16-76h32l-4 8q-12 4-24 0z" fill="#9AB8D8" />
            <path d="M-19-76h38" strokeWidth={6.5} />
            <path d="M-19-76h38" stroke="#C3D8EE" strokeWidth={2.6} />
            <path d="M-11-79q4-4 8 0M5-79q3-3 7 0" stroke="#E0A85A" strokeWidth={3.2} />
            <path d="M12-68q3 5 0 10" stroke="#E0A85A" strokeWidth={3.2} />
          </g>
          <Limb d="M16-29L24-58" color="var(--cab)" width={3.4} edge={2} />
          <circle cx={25} cy={-62} r={5} fill="var(--cab)" />
          <circle cx={15} cy={-28} r={4.4} fill="#E8B08A" strokeWidth={2.2} />
        </Person>
      </>
    ),
  },
  frogPrince: {
    back: ['#6A5A9C', '#40346E'],
    draw: () => (
      <>
        <Ink width={3}>
          <path d="M66 26h168" strokeWidth={13} />
          <path d="M66 26h168" stroke="#A8632B" strokeWidth={7} />
          <path d="M150 34v16" strokeWidth={5} />
          {/* Your coat. */}
          <path d="M150 50c-14 0-30 6-44 14-20 40-30 90-32 146h152c-2-56-12-106-32-146-14-8-30-14-44-14z" fill="#2E8BFF" />
          <path d="M150 58v152M150 50l-22 16 22 34 22-34z" fill="#1F63C4" />
          <circle cx={160} cy={122} r={4} fill="var(--cab)" strokeWidth={2} />
          <circle cx={160} cy={152} r={4} fill="var(--cab)" strokeWidth={2} />
        </Ink>
        <Frog x={112} y={186} s={1.35} crown />
        <Ink width={3.2}>
          <path d="M82 152h60v44q-30 12-60 0z" fill="#4DA0FF" />
          <path d="M80 148h64v13H80z" fill="#1F63C4" />
          <path d="M176 152h38v13h-40z" fill="#1F63C4" />
        </Ink>
        <Ink width={2.4}>
          <path d="M96 150q4 8 8 0M118 150q4 8 8 0" stroke="#5DB83F" strokeWidth={7} />
        </Ink>
      </>
    ),
  },
};
