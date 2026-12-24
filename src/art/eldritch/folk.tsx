import type { ComponentProps, ReactNode } from 'react';
import { INK, Ink } from '../kit.tsx';
import { At, Limb, Person } from '../props.tsx';

/** Who you'll meet in Eldritch City. They've all got somewhere to be. */

type PersonProps = ComponentProps<typeof Person>;

/** Somebody from Low Tide. Fins where you'd have ears, and a crest that goes up when it's good news. */
export const LowTider = ({ skin = '#5FBFB2', fin = '#FF9C7A', crest = true, behind, children, ...person }: PersonProps & { fin?: string; crest?: boolean }) => (
  <Person
    {...person}
    skin={skin}
    behind={
      <>
        {behind}
        <path d="M-10-66c-8-8-15-9-20-7 4 4 4 7 3 10 4 1 8 4 10 8zM10-66c8-8 15-9 20-7-4 4-4 7-3 10-4 1-8 4-10 8z" fill={fin} strokeWidth={2.2} />
        {crest && <path d="M-9-70c-1-10 4-17 12-19 0 4 1 6 4 8 3 2 4 6 3 11z" fill={fin} strokeWidth={2.2} />}
      </>
    }
  >
    {children}
  </Person>
);

/** A robe with a hood on it. There's somebody in there. They're quite nice. */
export const Hooded = ({ robe, trim = 'var(--cab)', children, ...person }: PersonProps & { robe: string; trim?: string }) => (
  <Person
    {...person}
    top={robe}
    legs={robe}
    behind={<path d="M-17-46c-6-22 2-36 17-39 15 3 23 17 17 39z" fill={robe} />}
  >
    <path d="M-15-20L-20-1q20 6 40 0L15-20q-15 6-30 0z" fill={robe} />
    <path d="M-15-52c-4-16 3-26 15-26s19 10 15 26" stroke={INK} strokeWidth={6.5} />
    <path d="M-15-52c-4-16 3-26 15-26s19 10 15 26" stroke={trim} strokeWidth={2.6} />
    {children}
  </Person>
);

/** From the library. The lamp's so that they can see you, and not the other way round. */
export const Librarian = ({ robe = '#2F5E4D', children, ...person }: PersonProps & { robe?: string }) => (
  <Person {...person} top={robe} legs={robe}>
    <path d="M-15-22L-19-1q19 6 38 0L15-22q-15 6-30 0z" fill={robe} />
    <path d="M-8-47l8 8 8-8" fill="#FFF3DC" strokeWidth={2} />
    <path d="M-14-60c-4-20 32-20 28 0-3-6-8-9-14-9s-11 3-14 9z" fill="#C9D3CF" />
    <circle cx={0} cy={-81} r={6} fill="#C9D3CF" />
    <path d="M-10-88l20 9" strokeWidth={2.6} />
    <circle cx={-5} cy={-61} r={4.6} fill="#FFF" fillOpacity={0.75} strokeWidth={1.8} />
    <circle cx={5} cy={-61} r={4.6} fill="#FFF" fillOpacity={0.75} strokeWidth={1.8} />
    {children}
  </Person>
);

/** Works the harbour. Four sleeves, and he's got something to do with all of them. */
export const Docker = ({ children, ...person }: PersonProps) => (
  <Person top="#C8553D" legs="#22355C" skin="#8FB2AF" {...person}>
    <Limb d="M-13-32q-14 4-16-10" color={person.top ?? '#C8553D'} />
    <Limb d="M13-32q14 4 16-10" color={person.top ?? '#C8553D'} />
    <circle cx={-30} cy={-44} r={4.2} fill={person.skin ?? '#8FB2AF'} strokeWidth={2.4} />
    <circle cx={30} cy={-44} r={4.2} fill={person.skin ?? '#8FB2AF'} strokeWidth={2.4} />
    <path d="M-14-66c0-18 28-18 28 0z" fill="#22355C" />
    <path d="M-15-66q15 5 30 0" stroke="var(--cab)" strokeWidth={3.4} />
    {children}
  </Person>
);

/** Unusual Affairs. She hasn't seen you either. */
export const Officer = ({ children, ...person }: PersonProps) => (
  <Person top="#22355C" legs="#14213C" {...person}>
    <path d="M-7-48l7 16 7-16-7 4z" fill="#FFF" strokeWidth={2} />
    <path d="M0-44l-3 5 3 11 3-11z" fill="#1D7472" strokeWidth={1.8} />
    <path d="M-13-64h26l-2 6q-5 4-9-1l-2-2-2 2q-4 5-9 1z" fill={INK} strokeWidth={1.8} />
    {children}
  </Person>
);

/** A form. They're all forms. */
export const Paper = ({ x, y, s = 1, turn = 0, w = 30, h = 40, children }: { x: number; y: number; s?: number; turn?: number; w?: number; h?: number; children?: ReactNode }) => (
  <At x={x} y={y} s={s} turn={turn}>
    <Ink width={2.4}>
      <path d={`M${-w / 2} ${-h / 2}h${w}v${h}h${-w}z`} fill="#FFF" />
      {children}
    </Ink>
  </At>
);

/** Green, and brighter than the light it's standing in. Two eyes, and they're not for you. */
export const GreenDuck = ({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) => (
  <At x={x} y={y} s={s} flip={flip}>
    <circle className="glow" cx={0} cy={-34} r={48} fill="#B4FF3F" opacity={0.3} />
    <Ink width={2.8}>
      <path d="M-9-4v5l-6 2M9-4v5l6 2" stroke="var(--orange)" strokeWidth={4} />
      <path d="M-30-24c0-12 10-16 16-18h28c6 2 16 6 16 18 0 14-14 21-30 21s-30-7-30-21z" fill="#8BE82F" />
      <path d="M-29-28c-7-4-11-11-9-17 7 1 12 4 16 9M29-28c7-4 11-11 9-17-7 1-12 4-16 9" fill="#6CC41E" />
      <path d="M-20-58c0-28 40-28 40 0 0 12-6 20-20 20s-20-8-20-20z" fill="#A9F548" />
      <path d="M-13-50c0-5 26-5 26 0 0 8-26 8-26 0z" fill="var(--orange)" />
      <path d="M-12-49q12 4 24 0" strokeWidth={1.8} />
      <circle cx={-9} cy={-63} r={6.5} fill="#FFF" strokeWidth={2.2} />
      <circle cx={9} cy={-63} r={6.5} fill="#FFF" strokeWidth={2.2} />
      {/* Not at you. */}
      <circle cx={-5.8} cy={-65.5} r={2.8} fill={INK} stroke="none" />
      <circle cx={12.2} cy={-65.5} r={2.8} fill={INK} stroke="none" />
    </Ink>
  </At>
);
