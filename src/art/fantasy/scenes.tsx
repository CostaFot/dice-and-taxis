import type { ReactNode } from 'react';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Board, Car, Limb, Person, Suitcase, Words } from '../props.tsx';
import type { SceneArt } from '../scenes.tsx';
import { YourFace } from '../You.tsx';
import { REALM } from './backdrops.tsx';
import { Armour, Bottle, Broom, Cabbage, Dead, DragonHead, Frog, FrogBelow, Goat, Hat, Horse, Robed, Troll, Wizard, Wolf } from './folk.tsx';

/** What Fantasy City gets up to, from the back seat. How a scene works is in `../scenes.tsx`. */

/** Something said out loud, by somebody at `to`. */
const Said = ({ x, y, w, h = 30, to, size = 19, words }: { x: number; y: number; w: number; h?: number; to: number; size?: number; words: string }) => (
  <>
    <Ink width={2.6}>
      <path d={`M${x} ${y}h${w}q8 0 8 8v${h - 16}q0 8-8 8H${to + 8}l-6 11-5-11H${x}q-8 0-8-8V${y + 8}q0-8 8-8z`} fill="#FFF" />
    </Ink>
    <Words x={x + w / 2} y={y + h / 2} size={size} lines={[words]} />
  </>
);

/** A flag with a picture on it, for people who'd like to know which lot these are. */
const Banner = ({ x, y, s = 1, flip, fill, trim, children }: { x: number; y: number; s?: number; flip?: boolean; fill: string; trim: string; children: ReactNode }) => (
  <At x={x} y={y} s={s} flip={flip}>
    <Limb d="M0 0v-104" color="#A8632B" width={4} edge={2.2} />
    <Ink width={2.6}>
      <path d="M-4-100h42v52l-10-8-11 10-11-10-10 8z" fill={fill} />
      <path d="M2-94h30" stroke={trim} strokeWidth={3.4} />
      {children}
      <circle cx={0} cy={-107} r={4.5} fill={trim} />
    </Ink>
  </At>
);

const Daisy = ({ x, y, s = 1, h, lean = 0 }: { x: number; y: number; s?: number; h: number; lean?: number }) => (
  <At x={x} y={y} s={s}>
    <Limb d={`M0 0q${-lean * 0.6} ${-h * 0.6} ${lean} ${-h}`} color="var(--go)" width={4} edge={2} />
    <Ink width={2.2}>
      <path d={`M${lean * 0.1} ${-h * 0.36}q12-14 20-6-6 12-20 6z`} fill="var(--go)" />
      <g transform={`translate(${lean} ${-h})`}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
          <ellipse key={turn} cx={0} cy={-12} rx={5} ry={8.5} fill="#FFF" transform={`rotate(${turn})`} />
        ))}
        <circle r={7} fill="var(--cab)" />
      </g>
    </Ink>
  </At>
);

/** A clipboard, for people who are only doing their job. */
const Clipboard = ({ x = 0, y = -26, children }: { x?: number; y?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-14} y={-13} width={28} height={33} rx={2} fill="#A8632B" strokeWidth={2} />
    <rect x={-11} y={-8} width={22} height={25} fill="#FFF" strokeWidth={1.4} />
    <path d="M-5-15h10v5H-5z" fill="var(--steel)" strokeWidth={1.6} />
    {children}
  </g>
);

export const FANTASY_SCENES = {
  frogs: {
    outside: () => (
      <>
        <g className="rain">
          {[[24, 34, 150], [66, 12, -40], [176, 26, 100], [190, 118, -160]].map(([x = 0, y = 0, turn = 0]) => (
            <Frog key={x} x={x} y={y} s={0.55} turn={turn} />
          ))}
        </g>
        <Person x={30} y={190} s={1} top="var(--orange)" arms="hold" look="flat" skin="#8F5A3A">
          <Limb d="M4-28V-92" color="#7A4A32" width={3} edge={1.8} />
          <path d="M-32-88Q-26-116 4-118 34-116 40-88q-9-6-18 0-9-6-18 0-9-6-18 0-9-6-18 0z" fill="var(--violet)" />
        </Person>
        <Frog x={34} y={74} s={0.6} />
        <Frog x={178} y={190} s={0.85} flip />
        <g className="hover">
          <FrogBelow x={112} y={104} s={1.25} />
        </g>
        <path d="M58 66q-6 3-4 9M166 66q6 3 4 9M52 150q-7 2-8 8M172 150q7 2 8 8" fill="none" stroke="#FFF" strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
      </>
    ),
  },
  pumpkin: {
    outside: () => (
      <>
        {[[66, 184, 1.45], [146, 188, 1.6]].map(([x = 0, y = 0, s = 1], i) => (
          <g key={x} className="bob">
            <At x={x} y={y} s={s} flip={i > 0}>
              <Ink width={2.4}>
                <path d="M-19 0c-8-30 2-44 19-44s27 14 19 44c-8 5-30 5-38 0z" fill="#B9A9A4" />
                <circle cx={-15} cy={-60} r={11} fill="#B9A9A4" />
                <circle cx={15} cy={-60} r={11} fill="#B9A9A4" />
                <circle cx={-15} cy={-60} r={5.5} fill="#F2B9C0" strokeWidth={1.8} />
                <circle cx={15} cy={-60} r={5.5} fill="#F2B9C0" strokeWidth={1.8} />
                <path d="M-17-46c0-18 34-18 34 0 0 10-10 17-17 17s-17-7-17-17z" fill="#B9A9A4" />
                <path d="M-7-47v.1M7-47v.1" strokeWidth={5.5} />
                <path d="M-3-37h6l-3 4z" fill="var(--pink)" />
                <path d="M-6-35l-14-3M-6-33l-14 2M6-35l14-3M6-33l14 2" strokeWidth={1.4} />
                <path d="M-18-24q18 9 36 0" stroke="var(--flame)" strokeWidth={5} />
              </Ink>
              <path d="M-12 0v30M12 0v30" stroke="#7A3B12" strokeWidth={2.6} />
            </At>
          </g>
        ))}
      </>
    ),
    inside: () => (
      <>
        <path d="M-10-10h380v196q-6-2-14-3Q352 90 338 10 180-2 22 10 8 90 4 188l-14 3z" fill="#F08A1E" stroke={INK} strokeWidth={3.2} />
        <Ink width={2.4}>
          <path d="M60 4V-10M112 1V-10M164 0V-10M216 1V-10M268 3V-10M2 60l-12-3M-2 116l-8-2M342 60l28-4M349 116l20-3M4 166l-14 2M356 166l14 2" stroke="#C25F0C" strokeWidth={4} />
        </Ink>
        <g fill="none" stroke="#FFC46B" strokeWidth={3} strokeLinecap="round">
          <path d="M34 8q4 18-2 30M52 6q-4 12 2 20M84 4q5 22-3 38M104 3q-3 9 1 16M138 2q4 14-2 24M160 2q-2 10 2 15" />
          <path d="M10 110q14 6 18 18M7 142q12 2 16 11" />
        </g>
        <Ink width={1.8}>
          {[[32, 42, 10], [55, 30, -14], [81, 47, 8], [105, 23, -10], [136, 31, 12], [162, 21, 0], [30, 132, 40], [25, 157, 30]].map(([x = 0, y = 0, turn = 0]) => (
            <At key={x} x={x} y={y} turn={turn}>
              <path d="M0-6c5 5 5 12 0 12s-5-7 0-12z" fill="#FFF2CF" />
            </At>
          ))}
        </Ink>
        <Limb d="M-6 236q26-6 30-24t-8-22q-10 0-6 10t18 0" color="var(--go)" width={3.6} edge={2} />
        <Ink width={2.4}>
          <path d="M96 190c-2-16 8-26 26-24 2 16-8 26-26 24z" fill="var(--go)" />
          <path d="M96 190q12-6 18-16" strokeWidth={1.8} />
        </Ink>
      </>
    ),
  },
  breeze: {
    outside: ({ light }) => (
      <>
        <g fill="none" stroke="#FFF" strokeWidth={4} strokeLinecap="round" className="hover">
          <path d="M84 60h70q18 0 18-13t-13-11M80 78h110M86 96h64q16 0 15 12t-13 9M70 116h34" />
        </g>
        <At x={176} y={72} turn={24}>
          <Ink width={2.4}>
            <Hat fill="var(--violet)" />
          </Ink>
        </At>
        <At x={170} y={24} turn={-16}>
          <Ink width={2}>
            <path d="M-11-8h22v17h-22z" fill="#FFF" />
            <path d="M-6-3H6M-6 1H6M-6 5h7" strokeWidth={1.5} />
          </Ink>
        </At>
        {/* Holding on. */}
        <Limb d="M92 192V84" color="#6B4A3A" width={5} edge={2.4} />
        <Ink width={2.4}>
          <path d="M84 84h16l-3-22H87z" fill={light === 'day' ? '#F4E8F0' : 'var(--cab)'} />
          <path d="M83 62l9-10 9 10z" fill="#6B4A3A" />
        </Ink>
        <At x={180} y={124} turn={-82}>
          <Person s={1.12} top="var(--teal)" legs="#6B2F63" arms="up" look="worried" skin="#C68A5E" />
        </At>
        <Puff width={3} fill="#EDF4FF" dots={[[-6, 118, 30], [-4, 74, 34], [24, 52, 28], [46, 78, 30], [36, 108, 28], [10, 134, 22]]} />
        <Ink width={3}>
          <path d="M22 66q8-6 16-1M50 60q7-5 13-1" />
          <path d="M20 53q9-7 18-4M50 48q7-5 13-1" strokeWidth={4} />
          <path d="M44 68c-6 10-6 14 2 14" strokeWidth={2.4} />
          <ellipse cx={64} cy={92} rx={6} ry={7} fill="var(--maroon)" />
          <path d="M54 84q4 8-1 17" strokeWidth={2.2} />
        </Ink>
        <circle cx={34} cy={90} r={9} fill="#FF9DB5" opacity={0.7} />
      </>
    ),
  },
  wishForm: {
    outside: () => (
      <>
        <g fill="none" strokeWidth={9} opacity={0.95}>
          {['var(--flame)', 'var(--orange)', 'var(--cab)', 'var(--go)', 'var(--blue)', 'var(--violet)'].map((stroke, i) => (
            <path key={stroke} d={`M${-46 + i * 9} 172A${146 - i * 9} ${146 - i * 9} 0 0 1 ${246 - i * 9} 172`} stroke={stroke} />
          ))}
        </g>
        <Person x={98} y={200} s={2} top="#F6EFE0" legs="#3E3658" arms="hold" look="flat" skin="#D79B6E">
          <path d="M-14-24c-1-14 1-20 6-23l8 14 8-14c5 3 7 9 6 23-6 4-22 4-28 0z" fill="var(--violet)" />
          <path d="M-4-46l4 3 4-3v6l-4-2-4 2z" fill="var(--flame)" strokeWidth={1.8} />
          <path d="M-14-60c-3-9 1-12 3-13M14-60c3-9-1-12-3-13" stroke="#E9E2DC" strokeWidth={5} />
          <path d="M-15-68q15-9 30 0l2 4q-17-6-34 0z" fill="var(--go)" />
          <circle cx={-5} cy={-59} r={4} fill="#FFF" fillOpacity={0.7} strokeWidth={1.6} />
          <circle cx={5} cy={-59} r={4} fill="#FFF" fillOpacity={0.7} strokeWidth={1.6} />
          <path d="M-1-59h2" strokeWidth={1.6} />
          <path d="M13-63q12-12 13-24-10 6-15 20z" fill="#FFF" strokeWidth={1.8} />
          <Clipboard>
            <path d="M-8-3h15M-8 2h12M-8 7h15M-8 12h10" strokeWidth={1.4} />
            <path d="M-9-3h17M-9 2h14M-9 7h17" stroke="var(--flame)" strokeWidth={1.8} />
          </Clipboard>
        </Person>
        <g className="twinkle">
          <path d="M34 54l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM166 108l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        </g>
      </>
    ),
  },
  glitter: {
    outside: () => (
      <g className="rain">
        {[[30, 30], [62, 80], [96, 24], [128, 66], [160, 30], [180, 108], [44, 128], [112, 122], [150, 148], [80, 158]].map(([x = 0, y = 0], i) => (
          <path key={x} d={`M${x} ${y}l5-6 6 5-5 6z`} fill={['var(--pink)', 'var(--cab)', 'var(--teal)', '#FFF', 'var(--violet)'][i % 5]} stroke={INK} strokeWidth={1.4} />
        ))}
      </g>
    ),
    inside: ({ light }) => (
      <>
        {/* That's where it came in. */}
        <path d="M70-10h58l22 180H56z" fill={REALM[light].sun} opacity={0.42} />
        <path d="M66-10l5 15 10-8 6 15 10-12 8 13 8-14 9 9 9-18z" fill={REALM[light].sky} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <Ink width={3}>
          <path d="M10 246c-4-60 2-84 20-86h140c18 2 24 26 20 86z" fill="#8C4256" />
          <path d="M30 172h140" stroke="#B0607A" strokeWidth={4} />
        </Ink>
        <Puff width={3} fill="#F58AD0" dots={[[68, 188, 27], [100, 166, 34], [136, 184, 29], [104, 202, 32], [78, 206, 20], [134, 206, 20]]} />
        <Ink width={1.5}>
          {[[62, 178, 0], [84, 158, 1], [104, 144, 2], [126, 162, 3], [148, 180, 4], [72, 200, 5], [96, 184, 6], [118, 186, 7], [138, 202, 8], [98, 210, 9], [84, 174, 10], [112, 166, 11], [152, 196, 12], [122, 210, 13], [58, 194, 14]].map(([x = 0, y = 0, i = 0]) => (
            <path key={i} d={`M${x} ${y}l6-5 5 6-6 5z`} fill={['var(--cab)', '#FFF', 'var(--teal)', 'var(--violet)', 'var(--orange)'][i % 5]} />
          ))}
        </Ink>
        <g className="twinkle">
          <path d="M74 134l4 11 11 4-11 4-4 11-4-11-11-4 11-4zM150 146l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM112 192l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        </g>
      </>
    ),
  },
  hex: {
    outside: () => (
      <>
        <g className="flash-a">
          <circle cx={104} cy={112} r={34} fill="#C07BFF" opacity={0.45} />
        </g>
        <Wizard x={52} y={194} s={1.34} robe="#6A3FA8" arms="wave" look="flat" />
        <Wizard x={156} y={194} s={1.34} flip robe="#D9622B" beard="#8A5A3A" arms="wave" look="flat" skin="#8F5A3A" />
        <Ink width={2.4}>
          <path className="flash-a" d="M86 104l12-9-2 10 12-7-3 12 12-6-13 17 2-10-11 6 3-10z" fill="var(--cab)" />
        </Ink>
        <Said x={38} y={8} w={48} to={62} words="HEX" />
        <Said x={116} y={8} w={48} to={146} words="HEX" />
      </>
    ),
  },
  youngDragon: {
    outside: () => (
      <>
        <Ink width={2.8}>
          <path d="M30-14c-14 22-24 40-20 72 8-10 16-12 22-8 2-12 10-16 18-14 0-12 6-20 14-24V-14zM178-14c14 22 20 40 16 72-8-10-14-12-20-8-2-12-10-16-18-14 0-12-6-20-14-24V-14z" fill="#9C2F52" />
          <path d="M66-14v20q38 14 76 0v-20z" fill="#E4553B" />
        </Ink>
        <g className="hover">
          <DragonHead x={104} y={2} s={1.95} turn={180} />
        </g>
        <Ink width={2.4}>
          <path d="M54-4c0 14 16 14 16 0M62-4c0 14 14 14 14 0M132-4c0 14 14 14 14 0M140-4c0 14 14 14 14 0" fill="#FFD98A" />
        </Ink>
        <g className="smoke">
          <Puff width={2} fill="#EDE6EE" dots={[[168, 60, 6], [177, 52, 8], [185, 60, 6]]} />
        </g>
      </>
    ),
  },
  twoProcessions: {
    outside: () => (
      <>
        <Banner x={14} y={188} s={1.15} fill="#6A3FA8" trim="var(--cab)">
          <path d="M10-82h7v12l8 3v5H10z" fill="var(--cab)" strokeWidth={1.8} />
        </Banner>
        <Banner x={196} y={188} s={1.15} flip fill="#2F8A55" trim="var(--cab)">
          <path d="M8-64l12-3 6-9v24l-6-9-12-3z" fill="var(--cab)" strokeWidth={1.8} transform="translate(0 -4)" />
        </Banner>
        {/* After you. No, after you. */}
        <At x={42} y={192} turn={7}>
          <Robed s={1.22} flip robe="#6A3FA8" arms="out" look="happy">
            <path d="M-15-69c-3-19 33-19 30 0z" fill="#6A3FA8" />
            <path d="M-19-70h38" stroke="var(--cab)" strokeWidth={5} />
            <path d="M8-82q10-14 18-6-4 10-14 10z" fill="#FFF" />
          </Robed>
        </At>
        <At x={170} y={192} turn={-7}>
          <Robed s={1.22} robe="#2F8A55" arms="out" look="happy" skin="#D79B6E">
            <path d="M-15-69c-3-19 33-19 30 0z" fill="#2F8A55" />
            <path d="M-19-70h38" stroke="var(--cab)" strokeWidth={5} />
            <path d="M8-82q10-14 18-6-4 10-14 10z" fill="var(--flame)" />
          </Robed>
        </At>
      </>
    ),
  },
  portal: {
    back: 'old',
    outside: ({ you }) => (
      <>
        <circle className="glow" cx={104} cy={104} r={88} fill="#A259E6" opacity={0.35} />
        <Ink width={3}>
          <ellipse cx={104} cy={104} rx={76} ry={86} fill="#5B2A92" />
        </Ink>
        <ellipse cx={104} cy={104} rx={69} ry={79} fill="none" stroke="#2FE6DC" strokeWidth={6} className="glow" />
        <g className="spin" style={{ transformOrigin: '104px 104px' }}>
          <path d="M104 50q48 4 48 46-6-30-46-30-40 2-44 42-2-52 42-58zM104 160q-42-2-48-40 14 26 46 24 38-2 44-40 4 50-42 56z" fill="#C07BFF" opacity={0.75} />
        </g>
        <circle cx={104} cy={104} r={24} fill="#EDE0FF" opacity={0.6} />
        <Car
          x={100}
          y={190}
          s={1.75}
          color="var(--cab)"
          front
          roof={
            <>
              <path d="M-12-47v-9h24v9z" fill="#FFF" />
              <path d="M-7-51.5h14" strokeWidth={3} />
            </>
          }
        />
        {/* You look tired. */}
        <svg x={122} y={72} width={62} height={62}>
          {you && <YourFace you={you} wear={3} />}
        </svg>
        <Ink width={2.4}>
          <path d="M129 133q22 7 44 0" strokeWidth={8} />
          <path d="M129 133q22 7 44 0" stroke="var(--cab)" strokeWidth={4} />
        </Ink>
      </>
    ),
  },
  trollBridge: {
    back: 'bridge',
    outside: () => (
      <>
        <Troll x={88} y={192} s={1.42} />
        <Limb d="M138 184l10-120" color="#A8632B" width={5} edge={2.4} />
        <At x={150} y={42} turn={5}>
          <Ink width={2.8}>
            <path d="M-40-24h80v48h-80z" fill="#FFF6DC" />
          </Ink>
          <Words x={0} y={0} size={20} fill="var(--flame-deep)" lines={['ON', 'STRIKE']} />
        </At>
        <Ink width={2.6}>
          <path d="M130 140c4-8 18-6 18 4s-14 12-18 4z" fill="#93A98A" />
          <path d="M136 141l10 1M135 147l11 1" strokeWidth={1.8} />
          {/* A flask, and it's going to be a long one. */}
          <path d="M22 192v-24h17v24z" fill="var(--flame)" />
          <path d="M23 168v-7h15v7zM22 178h17" fill="#FFF" />
        </Ink>
      </>
    ),
  },
  broomKnot: {
    outside: () => (
      <g className="hover">
        <Person x={48} y={150} s={1} top="var(--teal)" legs="#6B2F63" arms="up" look="angry">
          <Hat fill="#3E2A5C" />
        </Person>
        <Person x={160} y={148} s={1} flip top="var(--orange)" legs="#3E3658" arms="hips" look="angry" skin="#8F5A3A">
          <Hat fill="#3E2A5C" />
        </Person>
        <Broom x={104} y={78} s={1.35} turn={82} />
        <Broom x={100} y={86} s={1.35} turn={-58} tie="var(--teal)" />
        <Broom x={112} y={84} s={1.3} turn={40} tie="var(--violet)" />
        <Broom x={104} y={80} s={1.35} turn={-100} tie="var(--go)" />
        <Broom x={98} y={78} s={1.3} turn={150} tie="var(--cab)" />
        <Broom x={108} y={82} s={1.3} turn={-146} tie="var(--pink)" />
        <Person x={106} y={122} s={0.95} top="var(--violet)" legs="#4B1D3A" look="flat" skin="#D79B6E" arms="hold">
          <Hat fill="#3E2A5C" />
        </Person>
        <Broom x={104} y={104} s={1.3} turn={-78} tie="var(--orange)" />
        <Broom x={106} y={96} s={1.25} turn={14} />
        <Ink width={2.4}>
          <path d="M62 34l-8-9M104 22V10M146 32l9-9" stroke="var(--flame)" strokeWidth={4} />
        </Ink>
      </g>
    ),
  },
  deadMeeting: {
    back: 'old',
    outside: () => (
      <g transform="translate(0 -20)">
        <Dead x={28} y={166} s={1.18} top="#3E3658" look="flat" arms="hold">
          <path d="M-14-68c0-22 28-22 28 0z" fill="#3E3658" />
          <path d="M-20-67h40" strokeWidth={4} />
        </Dead>
        <Dead x={66} y={160} s={1.12} top="#7D3F7A" arms="up">
          <path d="M-16-60c-6-24 38-24 32 0-6-10-26-10-32 0z" fill="#D8CFE2" />
        </Dead>
        <Dead x={182} y={164} s={1.18} top="#3F7A58" arms="hips">
          <path d="M-5-46l5 3 5-3v7l-5-3-5 3z" fill="var(--flame)" strokeWidth={1.8} />
        </Dead>
        {/* Yours. */}
        <Ink width={2.6}>
          <path d="M106 168V96q18-10 36 0v72z" fill="#A8632B" />
          <path d="M111 134v-32q13-6 26 0v32z" fill="var(--flame)" />
          <path d="M106 92v-6M142 92v-6" strokeWidth={5} />
          <path d="M4 146h196l10 46H-6z" fill="#F4E8F0" />
          <path d="M-6 192l5-10 16 10 14-10 16 10 14-10 16 10 14-10 16 10 14-10 16 10 14-10 16 10 14-10 16 10 14-10 5 10" fill="#F4E8F0" strokeWidth={2} />
          <path d="M22 154h22l2 12H20zM62 153h20l1 11H61zM168 154h20l3 12h-22z" fill="#FFF" strokeWidth={1.8} />
          <path d="M26 158h12M25 162h14M66 157h11M172 158h12" strokeWidth={1.4} />
          <path d="M100 151h48v20h-48z" fill="#FFF" strokeWidth={2.2} />
        </Ink>
        <Words x={124} y={161} size={16} lines={['YOU']} />
        <Ink width={2.2}>
          <path d="M50 148l12-11" strokeWidth={5} />
          <path d="M50 148l12-11" stroke="#A8632B" strokeWidth={2} />
          <path d="M57 129l12 11-6 6-12-11z" fill="#A8632B" />
        </Ink>
      </g>
    ),
  },
  broomCheck: {
    outside: () => (
      <>
        <Ink width={2.6}>
          <path d="M136 190v-54M192 190v-54" strokeWidth={6} />
          <path d="M130 138h68v10h-68z" fill="#A8632B" />
        </Ink>
        <Broom x={144} y={150} s={0.95} turn={174} tie="var(--teal)" />
        <Broom x={165} y={148} s={0.95} turn={180} tie="var(--violet)" />
        <Broom x={186} y={150} s={0.95} turn={186} tie="var(--go)" />
        <Board x={152} y={82} w={64} h={23} post={0} fill="#FFF6DC" size={15} lines={['BROOMS']} />
        <Person x={84} y={198} s={1.95} top="#2B3E86" legs="#241A4A" arms="hold" look="flat" skin="#E8B08A">
          <path d="M-13-40h26M0-48v24" stroke="var(--cab)" strokeWidth={2.4} />
          <path d="M-15-66c1-16 29-16 30 0-8 4-22 4-30 0z" fill="#2B3E86" />
          <path d="M-15-67q15 6 30 0" stroke="var(--cab)" strokeWidth={3.4} />
          <path d="M0-82v5M-3.5-71l1.5-6h4l1.5 6z" stroke="var(--cab)" fill="var(--cab)" strokeWidth={1.8} />
          <path d="M-13.5-65c-4 7-4 14-2 19q4 1 6-2c-2-5-2-10-1-16zM13.5-65c4 7 4 14 2 19q-4 1-6-2c2-5 2-10 1-16z" fill="#7A3B22" strokeWidth={1.8} />
          <Clipboard>
            <path d="M-8-4h4v4h-4zM-8 3h4v4h-4zM-8 10h4v4h-4z" strokeWidth={1.4} />
            <path d="M-1-2h9M-1 5h9M-1 12h9" strokeWidth={1.4} />
            <path d="M-9-3l3 3 6-8" stroke="var(--go)" strokeWidth={2.2} />
          </Clipboard>
          <Limb d="M14-30L31-14" color="var(--cab)" width={3} edge={1.6} />
        </Person>
      </>
    ),
  },
  daisies: {
    inside: () => (
      <>
        <Daisy x={34} y={240} h={104} s={1.15} lean={-10} />
        <Daisy x={98} y={240} h={122} s={1.2} lean={8} />
        <Daisy x={160} y={240} h={86} s={1.1} lean={12} />
        <Daisy x={62} y={240} h={72} s={1.2} lean={6} />
        <Daisy x={132} y={240} h={64} s={1.25} lean={-8} />
        <Daisy x={188} y={240} h={46} s={1.05} lean={-4} />
        <Daisy x={12} y={240} h={48} s={1.05} lean={4} />
        <Puff width={2.4} fill="#4E8A4B" dots={[[20, 236, 13], [46, 238, 15], [78, 236, 14], [110, 238, 16], [144, 236, 14], [174, 238, 13]]} />
        <g className="hover">
          <At x={150} y={106} s={1.1}>
            <Ink width={2}>
              <ellipse cx={-2} cy={-9} rx={5} ry={8} fill="#EAF6FF" transform="rotate(-24)" />
              <ellipse cx={5} cy={-8} rx={5} ry={8} fill="#EAF6FF" transform="rotate(20)" />
              <ellipse cx={0} cy={2} rx={12} ry={8} fill="var(--cab)" />
              <path d="M-4-5v14M2-6v15" strokeWidth={3} />
              <path d="M-9 1v.1" strokeWidth={3} />
            </Ink>
          </At>
          <path d="M166 108q14 8 22-4" fill="none" stroke={INK} strokeWidth={2} strokeDasharray="1 5" strokeLinecap="round" />
        </g>
      </>
    ),
  },
  giveWay: {
    outside: () => (
      <>
        <Limb d="M158 194V96" color="var(--steel)" width={5} edge={2.4} />
        <Ink width={3}>
          <path d="M116 26h84l-42 74z" fill="#FFF" />
          <path d="M122 29.5h72l-36 63z" stroke="var(--flame)" strokeWidth={9} />
          <path d="M116 26h84l-42 74z" />
        </Ink>
        <Words x={158} y={49} size={14} lines={['GIVE', 'WAY']} />
        <Person x={62} y={198} s={1.75} top="#9AA3B4" legs="#8C94A6" arms="wave" look="flat" skin="#D79B6E">
          <Armour />
        </Person>
        <At x={104} y={76} turn={14}>
          <Ink width={2.6}>
            <path d="M-3 0V-50l3-9 3 9V0z" fill="#EAF2FF" />
            <path d="M-11 0h22" strokeWidth={7} />
            <path d="M-11 0h22" stroke="var(--cab)" strokeWidth={3} />
            <path d="M0 3v11" strokeWidth={6} />
          </Ink>
        </At>
      </>
    ),
  },
  shyStreet: {
    back: 'old',
    outside: ({ light }) => {
      const tones = REALM[light];
      return (
        <>
          <Ink width={3}>
            <path d="M28 194V66h146v128z" fill={tones.walls[0]} />
            <path d="M12 74Q72 52 100-22q28 74 90 96z" fill={tones.roofs[0]} />
            <path d="M28 128h146" stroke={tones.beam} strokeWidth={6} />
            {/* It's looking somewhere else. */}
            <path d="M50 116V92q14-13 28 0v24zM124 116V92q14-13 28 0v24z" fill="#FFF" />
            <path d="M50 94q14-13 28 0v6H50zM124 94q14-13 28 0v6h-28z" fill={tones.roofs[1]} strokeWidth={2.4} />
            <path d="M55 109v.1M129 109v.1" strokeWidth={11} />
            <path d="M90 194v-26q11-13 22 0v26z" fill={tones.roofs[2]} />
          </Ink>
          <g fill="#FF6F8E" opacity={0.65}>
            <ellipse cx={46} cy={142} rx={13} ry={8} />
            <ellipse cx={156} cy={142} rx={13} ry={8} />
          </g>
          <Ink width={2.4}>
            <path d="M64 134h76v24H64z" fill="#FFF" />
          </Ink>
          <Words x={102} y={146} size={16} lines={['STREET?']} />
        </>
      );
    },
  },
  swordStone: {
    outside: () => (
      <>
        <Person x={26} y={190} s={1.05} top="var(--teal)" arms="hips" look="flat" skin="#8F5A3A">
          <path d="M-14-60c-3-22 31-22 28 0-6-9-22-9-28 0z" fill={INK} />
        </Person>
        <Ink width={3}>
          <path d="M50 192c-4-26 8-46 26-50 14-8 40-6 50 6 14 6 20 26 16 44z" fill="#B6AAC6" />
          <path d="M62 176q8-14 18-16M118 160q12 4 14 18M88 184h18" strokeWidth={2} opacity={0.6} />
          <path d="M88 150V76h16v74z" fill="#EAF2FF" />
          <path d="M96 82v62" strokeWidth={1.8} />
          <path d="M70 76h52" strokeWidth={13} />
          <path d="M70 76h52" stroke="var(--cab)" strokeWidth={7} />
          <path d="M96 70V46" strokeWidth={12} />
          <path d="M96 70V46" stroke="var(--flame)" strokeWidth={6.5} />
          <circle cx={96} cy={38} r={8.5} fill="var(--cab)" />
        </Ink>
        <g className="twinkle">
          <path d="M128 48l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        </g>
        <Person x={172} y={198} s={1.4} top="var(--violet)" legs="#4B1D3A" arms="hold" look="happy" skin="#E8B08A">
          <path d="M-15-60c-4-24 34-24 30 0-2-8-8-11-15-11s-13 3-15 11z" fill="#B7562B" />
          <circle cx={0} cy={-80} r={7} fill="#B7562B" />
          <path d="M-18-32h36l-4 13h-28z" fill="#A8632B" />
          {[-12, -3, 6].map((x, i) => (
            <path key={x} d={`M${x} -32v-9c0-3 3-3 3 0v-3c0-3 3-3 3 0v12z`} fill={['var(--flame)', '#FFF', 'var(--teal)'][i]} strokeWidth={1.6} />
          ))}
        </Person>
      </>
    ),
  },
  potions: {
    outside: () => (
      <>
        <Person x={100} y={196} s={1.8} top="#2F8A55" legs="#4B1D3A" arms="wave" look="happy" skin="#E8B08A">
          <path d="M-6-48L0-36l6-12z" fill="#FFF" strokeWidth={1.8} />
          <path d="M-12-38l4 4M8-33l5-4M-11-28l5 3" stroke="var(--cab)" strokeWidth={4} />
          {/* It's new. */}
          <path d="M0-55c-4-6-14-5-20-1-6 3-12 0-13-6-1 11 9 16 18 13 6-1 11-2 15-5 4 3 9 4 15 5 9 3 19-2 18-13-1 6-7 9-13 6-6-4-16-5-20 1z" fill="#5E2A14" strokeWidth={2.2} />
          <path d="M-12-72h24v-20h-24z" fill="#4B1D3A" />
          <path d="M-19-71h38" strokeWidth={5} />
          <path d="M-12-77h24" stroke="var(--flame)" strokeWidth={4} />
        </Person>
        <Ink width={2.8}>
          <path d="M20 164h142l-6 32H26z" fill="#A8632B" />
          <path d="M20 164h142" strokeWidth={8} />
          <path d="M20 164h142" stroke="#C98A4B" strokeWidth={3.6} />
        </Ink>
        <Words x={91} y={181} size={18} fill="#FFF6DC" lines={['FREE']} />
        <Bottle x={42} y={162} s={1.25} fill="var(--teal)" />
        <Bottle x={74} y={162} s={1.25} fill="var(--pink)" />
        <Bottle x={138} y={162} s={1.25} fill="var(--lime)" />
        <g className="smoke">
          <Puff width={1.8} fill="#EDE0FF" dots={[[42, 114, 5], [48, 106, 6]]} />
        </g>
      </>
    ),
  },
  chosen: {
    back: 'field',
    outside: () => (
      <>
        <circle className="glow" cx={139} cy={48} r={27} fill="var(--cab)" opacity={0.5} />
        <Robed x={88} y={200} s={2} robe="#4A5A3A" arms="wave" look="calm" skin="#D79B6E">
          <path d="M-22-44c-4-30 8-40 22-40s26 10 22 40c-4 6-12 7-14 4 8-8 8-30-8-30s-16 22-8 30c-2 3-10 2-14-4z" fill="#4A5A3A" />
          <path d="M-8-52c1 14 15 14 16 0-4 3-12 3-16 0z" fill="#D8CFE2" />
          <path d="M-2-54h4" strokeWidth={2} />
          <g transform="translate(-19 -26) rotate(-8)">
            <path d="M-14-12h26v24h-26z" fill="#FFF0CF" />
            <path d="M-9-6q6 8 12 2t5 8" stroke="var(--flame)" strokeWidth={2} strokeDasharray="3 3" />
            <path d="M5 3l5 5M10 3l-5 5" stroke="var(--flame)" strokeWidth={2} />
          </g>
        </Robed>
        {/* It's very small. */}
        <At x={138} y={58} turn={0} s={0.85}>
          <Ink width={2.4}>
            <path d="M-2.5 0v-19l2.5-5 2.5 5V0z" fill="#EAF2FF" />
            <path d="M-8 0H8" strokeWidth={5.5} />
            <path d="M-8 0H8" stroke="var(--cab)" strokeWidth={2.2} />
            <path d="M0 2v7" strokeWidth={5} />
          </Ink>
        </At>
        <g className="twinkle">
          <path d="M152 26l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFF" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        </g>
      </>
    ),
  },
  lantern: {
    outside: () => (
      <>
        <g className="flash-a">
          <rect x={-10} y={0} width={380} height={200} fill="var(--blue)" opacity={0.16} />
        </g>
        <Horse x={164} y={200} s={1.22} coat="#EDE6E2" mane="#5A5F86" />
        <At x={164} y={86}>
          <Ink width={2.4}>
            <path d="M-9-24c0-12 18-12 18 0" fill="none" strokeWidth={3} />
            <path d="M-9-21H9V0H-9z" fill="#BFE4FF" />
            <path className="flash-a" d="M-9-21H9V0H-9z" fill="var(--blue)" />
            <path d="M-12-25h24v5h-24zM-12-1h24v5h-24z" fill="#8A93A8" />
            <path d="M0-20V-1" strokeWidth={1.8} />
          </Ink>
        </At>
        <Person x={80} y={198} s={1.85} top="#23276B" legs="#241A4A" skin="#E8B08A" arms="hold" look="happy">
          <path d="M-13-64c-3-14 8-18 13-18s16 4 13 18z" fill="#713C19" />
          <path d="M-14-70c-1-26 29-26 28 0-8 3-20 3-28 0z" fill="#23276B" />
          <path d="M-16-70q16 4 32 0" strokeWidth={4.4} />
          <path d="M0-87l2 4 4.4.6-3.2 3 .8 4.4-4-2-4 2 .8-4.4-3.2-3 4.4-.6z" fill="var(--steel)" strokeWidth={1.6} />
          <path d="M0-47v13" strokeWidth={1.8} />
          <path d="M-14-29h28" stroke="var(--cab)" strokeWidth={3.4} />
          <path d="M0-43v.1M0-36v.1" stroke="var(--cab)" strokeWidth={3.4} />
        </Person>
        <Said x={112} y={12} w={62} h={26} to={112} size={14} words="NEE-NAW" />
      </>
    ),
  },
  king: {
    outside: () => (
      <At x={164} y={180}>
        <Limb d="M0 0v-108" color="#A8632B" width={5} edge={2.4} />
        <Ink width={2.6}>
          <path d="M-26-106h46l11 11-11 11h-46z" fill="#FFF6DC" />
          <path d="M26-78h-54l-11 11 11 11h54z" fill="#FFF6DC" />
        </Ink>
        <Words x={0} y={-95} size={13} lines={['CASTLE']} />
        <Words x={-4} y={-67} size={11.5} lines={['NOT CASTLE']} />
      </At>
    ),
    inside: () => (
      <>
        <Person x={68} y={346} s={2.95} top="#A82445" skin="#E8B08A" look="flat">
          <path d="M-16-47c5 7 27 7 32 0l3 8c-7 10-31 10-38 0z" fill="#FFF" />
          <path d="M-11-39l1 4M0-36v4M11-39l-1 4" strokeWidth={2} />
          <path d="M-14-68l-4-18 9.5 7L0-91l8.5 12 9.5-7-4 18q-14 5-28 0z" fill="var(--cab)" />
          <path d="M-14.5-71.5q14.5 5 29 0" strokeWidth={2} />
          <circle cx={0} cy={-76} r={2.6} fill="var(--flame)" strokeWidth={1.6} />
          <circle cx={-9} cy={-76.5} r={1.8} fill="var(--teal)" strokeWidth={1.4} />
          <circle cx={9} cy={-76.5} r={1.8} fill="var(--teal)" strokeWidth={1.4} />
          {/* It's coming off at one end. */}
          <path transform="rotate(17 -8 -56)" d="M-10-55q4-6 10-2 6-4 10 2-5 3-10 1-5 2-10-1z" fill={INK} strokeWidth={1.4} />
        </Person>
        <Suitcase x={150} y={244} s={1.7} color="var(--violet)" />
      </>
    ),
  },
  guildMen: {
    outside: () => {
      const card = (fill: string) => (
        <g transform="translate(-35 -46) rotate(-8)">
          <rect x={-9} y={-13} width={18} height={23} rx={2} fill="#FFF" strokeWidth={2} />
          <circle cx={0} cy={-5} r={4} fill={fill} strokeWidth={1.5} />
          <path d="M-5 3H5M-5 6.5H3" strokeWidth={1.4} />
        </g>
      );
      const hat = (fill: string) => (
        <>
          <path d="M-16-70c0-18 32-18 32 0z" fill={fill} />
          <path d="M-20-70h40" strokeWidth={6} />
          <path d="M-20-70h40" stroke="var(--cab)" strokeWidth={2.4} />
        </>
      );
      return (
        <>
          <Person x={54} y={196} s={1.55} flip top="#8E2A4A" legs="#3E3658" arms="out" look="angry" skin="#E8B08A">
            <path d="M-12-46L13-26" stroke="var(--cab)" strokeWidth={6} />
            {hat('#8E2A4A')}
            {card('var(--cab)')}
          </Person>
          <Person x={156} y={196} s={1.55} top="#2F5A8C" legs="#3E3658" arms="out" look="angry" skin="#8F5A3A">
            <path d="M-12-46L13-26" stroke="var(--cab)" strokeWidth={6} />
            {hat('#2F5A8C')}
            {card('var(--teal)')}
          </Person>
          <Board x={62} y={46} w={56} h={22} post={0} fill="#8E2A4A" ink="#FFF" size={15} lines={['TAXIS']} />
          <Board x={148} y={46} w={56} h={22} post={0} fill="#2F5A8C" ink="#FFF" size={15} lines={['CARDS']} />
        </>
      );
    },
  },
  gargoyle: {
    back: 'old',
    outside: () => (
      <>
        <Suitcase x={186} y={186} s={1.45} color="var(--teal)" />
        <At x={90} y={194} s={1.7}>
          <Ink width={2.6}>
            <path d="M-16-42C-30-64-44-66-54-60c6 4 8 10 6 16 6-2 10 2 10 8 6-2 10 0 14 6zM16-42c14-22 28-24 38-18-6 4-8 10-6 16-6-2-10 2-10 8-6-2-10 0-14 6z" fill="#9A90B0" />
            <path d="M16-6c14 4 24-2 22-12l-6 3 6-13 9 12-6 1c1 14-12 20-25 15z" fill="#B6AAC6" />
            <path d="M-20-4c-6-26 2-44 20-44s26 18 20 44c-6 6-34 6-40 0z" fill="#B6AAC6" />
            <path d="M-26 0c0-10 20-12 22 0zM4 0C6-12 26-10 26 0z" fill="#B6AAC6" />
            <path d="M-17-34q-8 14 4 30M17-34q8 14-4 30" strokeWidth={8} />
            <path d="M-17-34q-8 14 4 30M17-34q8 14-4 30" stroke="#B6AAC6" strokeWidth={4} />
            <path d="M-20-66l-9-10 14 1zM20-66l9-10-14 1z" fill="#B6AAC6" />
            <path d="M-21-60c0-22 42-22 42 0 0 20-42 20-42 0z" fill="#B6AAC6" />
            {/* Day off. */}
            <path d="M-17-66h14v7c0 5-14 5-14 0zM3-66h14v7c0 5-14 5-14 0z" fill={INK} />
            <path d="M-3-64h6" />
            <path d="M-12-50q12 8 24 0" />
            <path d="M-8-47l2 5 3-4M8-47l-2 5-3-4" fill="#FFF" strokeWidth={1.6} />
            <path d="M-4-45c0 9 8 9 8 0z" fill="var(--pink)" strokeWidth={1.8} />
            <path d="M-15-75c2-14 28-14 30 0z" fill="#F2CF7A" />
            <path d="M-30-73q30 10 60 0-8-5-15-4-15 4-30 0-7-1-15 4z" fill="#F2CF7A" />
            <path d="M-15-79q15 5 30 0" stroke="var(--flame)" strokeWidth={3.4} />
          </Ink>
        </At>
      </>
    ),
  },
  cabbage: {
    back: 'harbour',
    outside: () => (
      <>
        <path d="M-4 186h200l12 26H-14z" fill="#FFF" opacity={0.25} />
        <Wolf x={26} y={190} s={1.05} />
        <Goat x={110} y={192} s={1.15} />
        <Person x={166} y={194} s={1.4} top="var(--orange)" legs="#6B4A3A" arms="hold" look="worried" skin="#E8B08A">
          <path d="M-14-62c-2-18 30-18 28 0-8-5-20-5-28 0z" fill="#E2B95A" />
          <path d="M-20-64q20 8 40 0" stroke="#E2B95A" strokeWidth={5} />
          <g transform="translate(0 -18)">
            <Cabbage x={0} y={0} s={0.95} />
          </g>
          <circle cx={-14} cy={-24} r={4} fill="#E8B08A" strokeWidth={2.2} />
          <circle cx={14} cy={-24} r={4} fill="#E8B08A" strokeWidth={2.2} />
        </Person>
      </>
    ),
  },
  brokenCart: {
    back: 'field',
    outside: () => (
      <g transform="translate(0 -12)">
        <g transform="rotate(8 150 180)">
          <Ink width={2.8}>
            <path d="M104 164V112h92v52z" fill="#B9793E" />
            <path d="M104 128h92M104 146h92" strokeWidth={2} />
            <path d="M98 112h104" strokeWidth={9} />
            <path d="M98 112h104" stroke="#8A4B22" strokeWidth={4} />
            <circle cx={118} cy={170} r={21} fill="none" strokeWidth={9} />
            <circle cx={118} cy={170} r={21} fill="none" stroke="#8A4B22" strokeWidth={4} />
            <path d="M118 150v40M98 170h40M104 156l28 28M132 156l-28 28" strokeWidth={2.6} />
            <circle cx={118} cy={170} r={5} fill="#8A4B22" />
          </Ink>
          <Puff width={2.6} fill="#E2B95A" dots={[[114, 100, 12], [132, 94, 15], [154, 94, 16], [176, 97, 14], [190, 102, 10]]} />
        </g>
        <Ink width={2.8}>
          <circle cx={192} cy={196} r={16} fill="none" strokeWidth={8} />
          <circle cx={192} cy={196} r={16} fill="none" stroke="#8A4B22" strokeWidth={3.6} />
        </Ink>
        <Horse x={54} y={200} s={1.55} />
        <Said x={92} y={26} w={76} to={98} h={30} size={16} words="NOT ME" />
      </g>
    ),
  },
} satisfies Record<string, SceneArt>;
