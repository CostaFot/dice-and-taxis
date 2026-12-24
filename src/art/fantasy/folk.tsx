import type { ComponentProps, ReactNode } from 'react';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Limb, Person } from '../props.tsx';

/** Who lives in Fantasy City. They all stand on y = 0 and are placed with x, y and s, like everybody in `../props.tsx`. */

interface Place {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  turn?: number;
}

const FROG = '#5DB83F';
const FROG_BELLY = '#DDF2A0';

/** Sitting, and looking as if he's about to say something. */
export const Frog = ({ crown, ...place }: Place & { crown?: boolean }) => (
  <At {...place}>
    <Ink width={2.6}>
      <path d="M-15-4c-16 6-18-14-6-20M15-4c16 6 18-14 6-20" fill={FROG} />
      <path d="M-18-27c0-16 36-16 36 0 5 9 2 26-6 26h-24c-8 0-11-17-6-26z" fill={FROG} />
      <path d="M-10-17c1 18 19 18 20 0z" fill={FROG_BELLY} strokeWidth={1.8} />
      <circle cx={-10} cy={-41} r={7.5} fill={FROG} />
      <circle cx={10} cy={-41} r={7.5} fill={FROG} />
      <path d="M-17-37q17 10 34 0" stroke={FROG} strokeWidth={6} />
      <circle cx={-10} cy={-42} r={5} fill="#FFF" strokeWidth={1.6} />
      <circle cx={10} cy={-42} r={5} fill="#FFF" strokeWidth={1.6} />
      <path d="M-10.5-41.5h1.4M9-41.5h1.4" strokeWidth={4.6} />
      <path d="M-15-29q15 9 30 0" />
      <path d="M-20 0h9M11 0h9" stroke={INK} strokeWidth={5} />
      {crown && <path d="M-9-50l-2-12 6 5 5-8 5 8 6-5-2 12z" fill="var(--cab)" />}
    </Ink>
  </At>
);

/** The underneath of one, for windscreens. */
export const FrogBelow = (place: Place) => (
  <At {...place}>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[INK, FROG].map((stroke, i) => (
        <g key={stroke} stroke={stroke}>
          <path d="M-18 24q-26-2-22-18-4 14-16 26M18 24q26-2 22-18 4 14 16 26M-18-8q-18 0-26-22M18-8q18 0 26-22" strokeWidth={i ? 7 : 12} />
          <path d="M-56 32l-9-2M-56 32l-4 8M-56 32l5 9M56 32l9-2M56 32l4 8M56 32l-5 9M-44-30l-9-3M-44-30l-3-9M-44-30l6-8M44-30l9-3M44-30l3-9M44-30l-6-8" strokeWidth={i ? 3.6 : 8} />
        </g>
      ))}
      {[[-65, 30], [-60, 40], [-51, 41], [65, 30], [60, 40], [51, 41], [-53, -33], [-47, -39], [-38, -38], [53, -33], [47, -39], [38, -38]].map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={4} fill={FROG_BELLY} stroke={INK} strokeWidth={1.8} />
      ))}
    </g>
    <Ink width={2.6}>
      <path d="M0 36c-22 0-29-18-25-38 3-14 47-14 50 0 4 20-3 38-25 38z" fill={FROG_BELLY} />
      <path d="M-31-22c0-24 62-24 62 0 0 19-62 19-62 0z" fill={FROG} />
      <circle cx={-16} cy={-40} r={11} fill={FROG} />
      <circle cx={16} cy={-40} r={11} fill={FROG} />
      <path d="M-23-33q23 8 46 0" stroke={FROG} strokeWidth={7} />
      <g className="blink">
        <circle cx={-16} cy={-42} r={8} fill="#FFF" strokeWidth={2} />
        <circle cx={16} cy={-42} r={8} fill="#FFF" strokeWidth={2} />
        <path d="M-16-41h3M13-41h3" strokeWidth={7} />
      </g>
      <path d="M-27-20q27 15 54 0" />
      <path d="M-8 8q8 5 16 0M-6 18q6 4 12 0" strokeWidth={1.6} opacity={0.5} />
    </Ink>
  </At>
);

type PersonProps = ComponentProps<typeof Person>;

/** Anybody in a robe. It goes down to the ground, so nobody has to do anything about their feet. */
export const Robed = ({ robe, children, ...person }: PersonProps & { robe: string }) => (
  <Person {...person} top={robe} legs={robe}>
    <path d="M-15-20L-20-1q20 6 40 0L15-20q-15 6-30 0z" fill={robe} />
    {children}
  </Person>
);

export const Hat = ({ fill, star = 'var(--cab)' }: { fill: string; star?: string }) => (
  <>
    <path d="M-10-72Q-4-104 16-108 6-96 11-72z" fill={fill} />
    <path d="M-23-70q23 10 46 0-6-6-13-5-10 3-20 0-7-1-13 5z" fill={fill} />
    <path d="M1-92l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill={star} strokeWidth={1.4} />
  </>
);

/** A wizard, up to something. */
export const Wizard = ({ robe, beard = '#F4EFFA', hat = robe, children, ...person }: PersonProps & { robe: string; beard?: string; hat?: string }) => (
  <Robed robe={robe} {...person}>
    <path d="M-13-59c-1 17 4 27 13 36 9-9 14-19 13-36-5 6-9 5-13 4-4 1-8 2-13-4z" fill={beard} />
    <path d="M-3.5-51h7" strokeWidth={2.4} />
    <Hat fill={hat} />
    {children}
  </Robed>
);

const BONE = '#F6F0DF';

/** Somebody who's been dead a while, and has got used to it. */
export const Dead = ({ top = '#4B3A66', children, ...person }: PersonProps) => (
  <Person {...person} top={top} legs={BONE} skin={BONE}>
    <path d="M-14-62c0-20 28-20 28 0 0 6-3 8-4 11v7h-20v-7c-1-3-4-5-4-11z" fill={BONE} />
    <circle cx={-5.5} cy={-62} r={4.2} fill={INK} stroke="none" />
    <circle cx={5.5} cy={-62} r={4.2} fill={INK} stroke="none" />
    <path d="M0-56l-1.5 3h3z" fill={INK} strokeWidth={1.2} />
    <path d="M-6-48.5v4M-2-48.5v4M2-48.5v4M6-48.5v4" strokeWidth={1.6} />
    {children}
  </Person>
);

export const SCALE = '#E4553B';
const BELLY = '#FFD98A';
const WING = '#9C2F52';

/** Only young. From the front, and mostly eyes. The neck's at y = 0. */
export const DragonHead = ({ shut, ...place }: Place & { shut?: boolean }) => (
  <At {...place}>
    <Ink width={2.6}>
      <path d="M-14-46c-8-6-10-12-9-20 8 2 14 8 16 16zM14-46c8-6 10-12 9-20-8 2-14 8-16 16z" fill={BELLY} />
      <path d="M-24-38c-8-8-16-9-22-7 2 9 9 16 20 18zM24-38c8-8 16-9 22-7-2 9-9 16-20 18z" fill={WING} />
      <path d="M-5-50l5-11 5 11z" fill={WING} />
      <path d="M-26-33c0-23 52-23 52 0 0 8-6 11-6 18 0 18-40 18-40 0 0-7-6-10-6-18z" fill={SCALE} />
      <path d="M-17-13c0 13 34 13 34 0-10-6-24-6-34 0z" fill={BELLY} strokeWidth={1.8} />
      {shut ? (
        <path d="M-18-34q6 6 12 0M6-34q6 6 12 0" />
      ) : (
        <g className="blink">
          <circle cx={-12} cy={-35} r={8} fill="#FFF" strokeWidth={2} />
          <circle cx={12} cy={-35} r={8} fill="#FFF" strokeWidth={2} />
          <path d="M-11-38v6M11-38v6" strokeWidth={5} />
        </g>
      )}
      <path d="M-5-17v.1M5-17v.1" strokeWidth={4} />
      <path d="M-12-8q12 7 24 0" />
      <path d="M-8-6.5l2 4 2.5-3M8-6.5l-2 4-2.5-3" fill="#FFF" strokeWidth={1.6} />
    </Ink>
  </At>
);

/** All of it, sitting down. */
export const Dragon = ({ shut, children, ...place }: Place & { shut?: boolean; children?: ReactNode }) => (
  <At {...place}>
    <Ink width={2.6}>
      <path d="M-14-34c-16-22-34-24-46-16 8 2 8 8 6 14 8-4 12 0 12 8 8-2 12 2 14 8zM14-34c16-22 34-24 46-16-8 2-8 8-6 14-8-4-12 0-12 8-8-2-12 2-14 8z" fill={WING} />
      <path d="M14-6c20 6 34 0 34-12l-6 2 8-12 6 13-5-1c0 20-24 26-41 16z" fill={SCALE} />
      <path d="M0-46c18 0 24 20 22 34C20 2-20 2-22-12-24-26-18-46 0-46z" fill={SCALE} />
      <path d="M0-38c10 0 14 14 12 26-2 8-22 8-24 0-2-12 2-26 12-26z" fill={BELLY} strokeWidth={1.8} />
      <path d="M-10-26q10 4 20 0M-12-17q12 5 24 0" strokeWidth={1.6} opacity={0.6} />
      <path d="M-24 0c0-9 18-9 18 0zM6 0c0-9 18-9 18 0z" fill={SCALE} />
      <Limb d="M-17-30q-6 8 2 12M17-30q6 8-2 12" color={SCALE} width={5} edge={2.2} />
    </Ink>
    <DragonHead x={0} y={-36} s={0.95} shut={shut} />
    {children}
  </At>
);

const MOSS = '#93A98A';

/** Sitting down, which is as high as most people standing up. */
export const Troll = ({ children, ...place }: Place & { children?: ReactNode }) => (
  <At {...place}>
    <Ink width={2.6}>
      <path d="M-34-2c-10-34 0-62 34-62s44 28 34 62z" fill={MOSS} />
      <path d="M-29-2c-8-22-6-34 0-44 14 8 44 8 58 0 6 10 8 22 0 44z" fill="#7A5B8C" />
      <path d="M-13-43v13h26v-13" strokeWidth={2} />
      <path d="M-46 2c-6-20 24-26 32-14l2 14zM46 2c6-20-24-26-32-14l-2 14z" fill={MOSS} />
      <path d="M-44 2h16M28 2h16" strokeWidth={5} />
      <path d="M-29-84c-12-4-18 2-17 10 6 6 12 6 18 2zM29-84c12-4 18 2 17 10-6 6-12 6-18 2z" fill={MOSS} />
      <path d="M-29-76c-4-34 62-34 58 0 2 28-60 28-58 0z" fill={MOSS} />
    </Ink>
    <Puff width={2.4} fill="#4E8A4B" dots={[[-18, -99, 7], [-7, -104, 8], [6, -104, 8], [18, -99, 7]]} />
    <Ink width={2.6}>
      <circle cx={-12} cy={-83} r={4.4} fill="#FFF" strokeWidth={2} />
      <circle cx={12} cy={-83} r={4.4} fill="#FFF" strokeWidth={2} />
      <path d="M-11-82v.1M12-82v.1" strokeWidth={3.6} />
      <path d="M-20-91q8-4 15 1M20-91q-8-4-15 1" strokeWidth={3} />
      <path d="M-5-83c-4 10-8 12-7 17 2 7 22 7 24 0 1-5-3-7-7-17z" fill="#B7C7A6" />
      <path d="M-18-57q18 7 36 0" />
      <path d="M-13-56l1-8 5 9zM13-56l-1-8-5 9z" fill="#FFF6DC" strokeWidth={2} />
      {children}
    </Ink>
  </At>
);

/** `y` is the middle of the stick, so that one can hang about in the air. */
export const Broom = ({ stick = '#A8632B', bristle = '#E8B95A', tie = 'var(--flame)', ...place }: Place & { stick?: string; bristle?: string; tie?: string }) => (
  <At {...place}>
    <Limb d="M0-46Q3-14 0 18" color={stick} width={4} edge={2} />
    <Ink width={2.3}>
      <path d="M-5 16h10c2 10 6 18 8 30-8-3-10 3-13 0-4 3-6-3-13 0 2-12 6-20 8-30z" fill={bristle} />
      <path d="M-3 24l-3 18M3 24l3 18M0 24v20" strokeWidth={1.5} />
      <path d="M-6 20h12" strokeWidth={6.5} />
      <path d="M-6 20h12" stroke={tie} strokeWidth={3} />
    </Ink>
  </At>
);

/** Looking at something that isn't you. He faces left. */
export const Goat = (place: Place) => (
  <At {...place}>
    <Ink width={2.6}>
      <path d="M-14-14V-2M-7-14V-2M14-14V-2M21-14V-2" strokeWidth={8} />
      <path d="M-14-14V-2M-7-14V-2M14-14V-2M21-14V-2" stroke="#FFF" strokeWidth={3.6} />
      <path d="M-18-34c4-6 34-4 42-2 6 2 6 22-2 24-12 3-32 3-38 0-6-4-6-16-2-22z" fill="#FFF" />
      <path d="M24-35l8-8 1 10z" fill="#FFF" />
      <path d="M-18-52c4-10 12-12 16-8-4 0-8 4-8 9z" fill="#C9B38A" />
      <path d="M-11-50l-7 24-7-7-15 2c-5 0-6-6-2-8l13-7 5-7c3-4 10-3 13 3z" fill="#FFF" />
      <path d="M-15-50l13-1c0 7-7 9-13 6z" fill="#F3C9B8" />
      <path d="M-33-30q0 8 4 11 3-5 2-11z" fill="#E9E2DC" strokeWidth={2} />
      <path d="M-28-44h5" strokeWidth={3} />
      <path d="M-40-34q4 1 7 0" strokeWidth={1.8} />
    </Ink>
  </At>
);

/** Sitting nicely. He faces right. */
export const Wolf = (place: Place) => (
  <At {...place}>
    <Ink width={2.6}>
      <path d="M-20-4c-16 0-20-12-14-20 3 8 9 9 17 7z" fill="#7C7F96" />
      <path d="M-20 0c-6-14 2-34 16-42l22 6c2 14 0 26-2 36z" fill="#7C7F96" />
      <path d="M2-30c10 2 14 8 13 30H4c2-10 1-20-2-30z" fill="#D9D6E4" strokeWidth={1.8} />
      <path d="M-20 0h16M2 0h18" strokeWidth={5} />
      <path d="M-6-66l-1-16 12 9zM9-70l5-14 8 14z" fill="#7C7F96" />
      <path d="M-10-54c-2-14 10-20 22-18 8 1 12 6 14 11l18 6c4 2 3 8-1 9l-20 5c-14 4-31 0-33-13z" fill="#7C7F96" />
      <path d="M12-49c8 0 18-4 32-5 2 4 0 7-3 8l-20 5c-6 1-10-3-9-8z" fill="#D9D6E4" strokeWidth={1.8} />
      <path d="M41-57q5 0 5 4" strokeWidth={4.5} />
      <path d="M17-46q12 1 24-3" strokeWidth={2} />
      <path d="M22-45l2 4 2-4M29-46l2 4 2-5" fill="#FFF" strokeWidth={1.4} />
      <circle cx={16} cy={-61} r={4.8} fill="#FFF" strokeWidth={2} />
      <circle cx={18} cy={-61} r={2.2} fill={INK} stroke="none" />
    </Ink>
  </At>
);

export const Cabbage = (place: Place) => (
  <At {...place}>
    <Ink width={2.4}>
      <path d="M-17-10c-6-14 6-22 17-20 11-2 23 6 17 20C13 2-13 2-17-10z" fill="#8FD05A" />
      <path d="M-17-10c2-10 8-16 17-17 9 1 15 7 17 17-6 8-28 8-34 0z" fill="#B9E57E" />
      <path d="M0-3v-22M0-9l-9-7M0-9l9-7M0-16l-6-5M0-16l6-5" stroke="#FFF" strokeWidth={2} />
    </Ink>
  </At>
);

/** It isn't the horse. */
export const Horse = ({ coat = '#A8673A', mane = '#4A2417', ...place }: Place & { coat?: string; mane?: string }) => (
  <At {...place}>
    <Ink width={2.6}>
      <path d="M-20 0c-6-34 0-52 14-60h24c10 14 12 36 8 60z" fill={coat} />
      <path d="M-14-86l-3-17 11 9zM14-86l3-17-11 9z" fill={coat} />
      <path d="M-17-80c0-14 34-14 34 0 0 12-3 22-5 32 5 12 0 20-12 20s-17-8-12-20c-2-10-5-20-5-32z" fill={coat} />
      <path d="M-13-46c-4 12 1 19 13 19s17-7 13-19c-8-4-18-4-26 0z" fill="#EFC9A0" strokeWidth={2} />
      <path d="M-3-62c0-14-1-24 3-30 4 6 3 16 3 30z" fill="#FFF" strokeWidth={1.8} />
      <path d="M-8-92c-2-12 8-18 16-12 4 8 0 14-6 22-2-4-6-6-10-10z" fill={mane} />
      <circle cx={-11} cy={-71} r={5} fill="#FFF" strokeWidth={2} />
      <circle cx={11} cy={-71} r={5} fill="#FFF" strokeWidth={2} />
      <path d="M-13-71v.1M9-71v.1" strokeWidth={4.6} />
      <path d="M-6-39v.1M6-39v.1" strokeWidth={4} />
      <path d="M-6-32h12" strokeWidth={2.2} />
    </Ink>
  </At>
);

/** Do not shake. Do not ask what it does, either. */
export const Bottle = ({ fill, ...place }: Place & { fill: string }) => (
  <At {...place}>
    <Ink width={2.2}>
      <path d="M-4-26h8v9c9 4 8 17 0 17h-8c-8 0-9-13 0-17z" fill="#EAF6FF" />
      <path d="M-9-10c4-3 14 3 18-1 0 7-2 11-5 11h-8c-3 0-5-4-5-10z" fill={fill} strokeWidth={1.6} />
      <path d="M-5-31H5v6H-5z" fill="#A8632B" />
    </Ink>
  </At>
);

/** Plate, or a fair amount of it. The rest's from people he's beaten. */
export const Armour = () => (
  <>
    <path d="M-14-24c-2-16 2-24 14-24s16 8 14 24c-4 4-24 4-28 0z" fill="#BFC6D2" />
    <path d="M0-47v24M-13-33q13 5 26 0" strokeWidth={1.8} />
    <path d="M-17-42c0-8 10-8 12-2zM17-42c0-8-10-8-12-2z" fill="#D8A24A" />
    <path d="M-11-49q11 7 22 0l2 6q-13 8-26 0z" fill="var(--flame)" strokeWidth={2.2} />
    <path d="M7-46l9 18 7-4-9-17z" fill="var(--flame)" strokeWidth={2.2} />
    <path d="M-15-60c-2-24 32-24 30 0l-3 9h-3v-13h-18v13h-3z" fill="#BFC6D2" />
    <path d="M-15-66h30l-2-6h-26z" fill="#9AA3B4" strokeWidth={2} />
    <path d="M0-77c-2-12 8-20 20-16-2 8-10 10-12 18z" fill="var(--violet)" />
    <path d="M-7-52q3.5-4 7 0 3.5-4 7 0-7 4-14 0z" fill="#C9A06A" strokeWidth={1.6} />
  </>
);
