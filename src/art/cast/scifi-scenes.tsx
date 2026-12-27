import type { SceneId } from '../../game/types.ts';
import { INK, Ink, Puff } from '../kit.tsx';
import { At, Board, Limb, Person, Words } from '../props.tsx';
import type { SceneArt } from '../scenes.tsx';
import { YourFace } from '../You.tsx';

/** What only happens to Mariner, Driver Guy, Flockhart and Una. */

/** Somebody who's come out to look for you, with a torch. */
const Searcher = ({ x, y, s, top, skin, flip, hair }: { x: number; y: number; s: number; top: string; skin: string; flip?: boolean; hair: string }) => (
  <Person x={x} y={y} s={s} top={top} skin={skin} look="worried" arms="wave" flip={flip}>
    <path d="M-13-65c0-14 26-14 26 0-8-4-18-4-26 0z" fill={hair} />
    <path className="glow" d="M26-73l34-20 6 26z" fill="#FFE98A" stroke="none" opacity={0.75} />
    <path d="M19-72l10-3 2 8-10 3z" fill="var(--flame)" strokeWidth={2.2} />
  </Person>
);

export const SCIFI_SCENES = {
  // One of them's waiting for the other one. It's bronze.
  statue: {
    outside: () => (
      <>
        <At x={100} y={186}>
          <Ink width={3}>
            <path d="M-84-14h36v16h-36zM18-14h36v16H18z" fill={INK} />
            <path d="M-98-32H72v18H-98z" fill="var(--tarmac)" />
            <path d="M72-62h22l10 22v26H72z" fill="var(--flame)" />
            <path d="M78-56h13l7 16H78z" fill="#BDEBFF" strokeWidth={2.4} />
            <circle cx={-66} cy={-2} r={12} fill="#3A1F2C" />
            <circle cx={-30} cy={-2} r={12} fill="#3A1F2C" />
            <circle cx={74} cy={-2} r={12} fill="#3A1F2C" />
            <path d="M-66-2v.01M-30-2v.01M74-2v.01" stroke="#C9D3DA" strokeWidth={7} />
          </Ink>
          {/* He's got a sword in that hand. Nobody's mentioned it. */}
          <Ink width={3}>
            <path d="M-62-52h84v20h-84z" fill="#E9DFCF" />
            <path d="M-54-60h68v9h-68z" fill="#E9DFCF" />
            <path d="M-34-60l2-34h26l4 34h-14l-3-20-4 20z" fill="#5E9C84" />
            <path d="M-37-92c-3-26 2-38 18-38s20 12 17 38z" fill="#6FB39A" />
            <path d="M-34-122q14 8 29 0M-19-116v22" stroke="#3E7462" strokeWidth={2.4} />
            <circle cx={-19} cy={-142} r={13} fill="#6FB39A" />
            <path d="M-34-144c1-22 29-22 30 0z" fill="#5E9C84" />
            <path d="M-38-144h38" stroke={INK} strokeWidth={5} />
            <path d="M-24-139v.01M-14-139v.01M-22-132h7" strokeWidth={2.6} />
          </Ink>
          <Limb d="M-34-122q-14 10-10 24" color="#6FB39A" width={7} />
          <Limb d="M-5-122l19-6" color="#6FB39A" width={7} />
          <Ink width={2.6}>
            <path d="M12-133l4-40 5-7 3 8-5 40z" fill="#8ED0B6" />
            <path d="M6-131l19 3" strokeWidth={5} />
            <path d="M-32-105l6-4M-46-150l-7-3M36-160l7-4" stroke="#B8E6D3" />
          </Ink>
          {/* This is as close as the pigeon's ever been to a war. */}
          <At x={-20} y={-159} s={0.8}>
            <Ink width={2.6}>
              <path d="M-14 0c0-9 7-11 13-10 2-7 11-7 12 0l5 3-5 1c0 8-7 11-14 10z" fill="#B9BECB" />
              <circle cx={5} cy={-11} r={1.4} fill={INK} stroke="none" />
            </Ink>
          </At>
        </At>
      </>
    ),
  },
  // It doesn't say what it does. It doesn't say not to.
  bigSwitch: {
    outside: () => (
      <>
        <Ink width={3}>
          <path d="M-10 60h226v124H-10z" fill="#C9A183" />
        </Ink>
        <path d="M-10 84h226M-10 108h226M-10 132h226M-10 156h226M24 60v24M80 60v24M136 60v24M192 60v24M52 84v24M108 84v24M164 84v24M24 108v24M192 108v24M10 132v24M192 132v24M52 156v24M108 156v24M164 156v24" fill="none" stroke="#A87E62" strokeWidth={2.4} />
        <circle className="glow" cx={104} cy={102} r={72} fill="#FF6F5E" opacity={0.28} />
        <Ink width={3.4}>
          <path d="M104 162q-2 18 12 20t40-1h60" stroke={INK} strokeWidth={8} />
          <path d="M104 162q-2 18 12 20t40-1h60" stroke="var(--steel)" strokeWidth={3.4} />
          <rect x={50} y={40} width={108} height={124} rx={10} fill="var(--steel)" />
          <rect x={62} y={52} width={84} height={100} rx={6} fill="#3A1F2C" />
          <path d="M74 146V66h60v80z" fill="var(--flame-deep)" />
          <path d="M74 66h60l-4 42H78z" fill="var(--flame)" />
          <path d="M80 72h48" stroke="#FFF" strokeWidth={4} opacity={0.6} />
          <path d="M104 80v16" stroke="#FFF" strokeWidth={6} />
          <circle cx={104} cy={128} r={8} stroke="#FFF" strokeWidth={5} />
          <circle cx={57} cy={47} r={2.4} fill="#FFF" strokeWidth={1.8} />
          <circle cx={151} cy={47} r={2.4} fill="#FFF" strokeWidth={1.8} />
          <circle cx={57} cy={157} r={2.4} fill="#FFF" strokeWidth={1.8} />
          <circle cx={151} cy={157} r={2.4} fill="#FFF" strokeWidth={1.8} />
        </Ink>
      </>
    ),
  },
  // They've got a good picture of you. It's been on the back seat the whole time.
  searchParty: {
    outside: ({ you }) => (
      <>
        <Searcher x={30} y={160} s={0.95} top="#34566D" skin="#F1BF98" hair="#713C19" />
        <Searcher x={176} y={160} s={0.95} top="var(--orange)" skin="#8F5A3A" hair="#30241E" flip />
        <Limb d="M103 192V92" color="#B98552" width={7} />
        <At x={103} y={68} turn={-3}>
          <Ink width={3.2}>
            <rect x={-46} y={-62} width={92} height={112} rx={4} fill="#FFF6DC" />
            <rect x={-32} y={-38} width={64} height={62} rx={3} fill="#A9DDF0" />
          </Ink>
          <clipPath id="missing">
            <rect x={-30.500} y={-36.500} width={61} height={59} rx={2} />
          </clipPath>
          <g clipPath="url(#missing)">
            <svg x={-32} y={-38} width={64} height={64}>
              {you && <YourFace you={you} face="grin" />}
            </svg>
          </g>
          <Words x={0} y={-50} size={13} fill="var(--flame-deep)" lines={['MISSING']} />
          <Words x={0} y={37} size={12} lines={['1 OF 1']} />
        </At>
        <Searcher x={52} y={192} s={1.25} top="var(--teal)" skin="#C98F65" hair="#F4F1FB" flip />
        <Searcher x={152} y={194} s={1.25} top="#C29BFF" skin="#F7CBAA" hair="#C9602C" />
      </>
    ),
  },
  // The timetable's got one word on it.
  closedStop: {
    outside: () => (
      <>
        <At x={96} y={180} s={1.15}>
          <Ink width={2.8}>
            <path d="M-72 0v-92H58V0" fill="#BDEBFF" fillOpacity={0.5} />
            <path d="M-80-92H66v-11H-80z" fill="#6C687C" />
            <path d="M-60-80l12 18M-52-84l16 24" stroke="#FFF" strokeWidth={3} opacity={0.8} />
          </Ink>
        </At>
        <Person x={66} y={192} s={1.3} top="#8E5C86" legs="#4A2B3A" skin="#EFC5A4" arms="hold" look="calm">
          <Puff width={2.2} fill="#F4F1FB" dots={[[-11, -67, 5], [-5, -73, 6], [5, -73, 6], [11, -67, 5]]} />
          <path d="M-9-33h18v15H-9z" fill="var(--cab)" strokeWidth={2.4} />
          <path d="M-4-33q4-7 8 0" strokeWidth={2.4} />
        </Person>
        <Ink width={2.8}>
          <path d="M22 158h116v8H22z" fill="#B98552" />
          <path d="M32 166v26M128 166v26" strokeWidth={6} />
        </Ink>
        {/* It's for whoever's next. */}
        <Ink width={2.4}>
          <path d="M100 158v-11h13v11z" fill="#FFF" />
          <path d="M113 150q6 1 0 6" />
        </Ink>
        <g className="smoke">
          <path d="M104 142q-4-5 0-9t0-9M110 142q-4-5 0-9" fill="none" stroke="#FFF" strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
        </g>
        <Board x={180} y={188} w={50} h={36} post={64} fill="#FFF" lines={['NO', 'BUS']} size={13} />
      </>
    ),
  },
} satisfies Partial<Record<SceneId, SceneArt>>;
