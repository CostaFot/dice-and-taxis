import { Die } from './Dice.tsx';
import { INK, Ink } from './kit.tsx';
import { Goose, Words } from './props.tsx';

/**
 * A taxi from behind, in two halves, so that whatever's in the boot can come out between them.
 * The lid is shut unless something above it has the class `boot-up`.
 */

const VIEW = '0 0 320 224';

/** Where the opening is in the drawing, as shares of its width and height. */
export const MOUTH = { x: 70 / 320, y: 136 / 224, width: 180 / 320, height: 10 / 224 };

export function CabBack({ color }: { color: string }) {
  return (
    <svg className="cab" viewBox={VIEW} aria-hidden="true">
      <ellipse cx={160} cy={211} rx={150} ry={11} fill={INK} opacity={0.34} />
      <Ink width={4}>
        <rect x={44} y={166} width={42} height={46} rx={9} fill="var(--leather)" />
        <rect x={234} y={166} width={42} height={46} rx={9} fill="var(--leather)" />
        <path d="M80 104L98 42q4-14 18-14h88q14 0 18 14l18 62z" fill={color} />
        <path d="M100 96l13-44q2-8 10-8h74q8 0 10 8l13 44z" fill="#CFF3FF" />
        <path d="M120 98V80q0-9 9-9h10q9 0 9 9v18zM172 98V80q0-9 9-9h10q9 0 9 9v18z" fill="#6B2F3F" strokeWidth={3.4} />
        <path d="M160 45v5" strokeWidth={3} />
      </Ink>
      <g transform="translate(160 48)" className="dice">
        <g className="dice-string">
          <path d="M0 0L-9 10" stroke={INK} strokeWidth={2} />
          <g transform="translate(-10 17) scale(.5) rotate(-8)">
            <Die value={3} color="var(--pink)" />
          </g>
        </g>
        <g className="dice-string" style={{ animationDelay: '-.8s' }}>
          <path d="M0 0L10 13" stroke={INK} strokeWidth={2} />
          <g transform="translate(11 20) scale(.5) rotate(9)">
            <Die value={5} color="var(--pink)" />
          </g>
        </g>
      </g>
      <path d="M126 46l-14 48h12l14-48z" fill="#FFF" opacity={0.4} />
      <Ink width={4}>
        <path d="M122 28V14q0-7 7-7h62q7 0 7 7v14z" fill="#FFE45C" />
      </Ink>
      <Words x={160} y={18} size={17} lines={['TAXI']} />
      {/* Inside. */}
      <Ink width={4}>
        <path d="M64 100h192l10 48H54z" fill="#17060C" />
      </Ink>
      <path className="boot-glow" d="M70 104h180l9 44H61z" fill="#FFF3B0" />
      <g className="boot-lid">
        <Ink width={4}>
          <path d="M74 98h172q10 0 12 9l7 41H55l7-41q2-9 12-9z" fill={color} />
        </Ink>
        <g className="boot-outside">
          <Ink width={3}>
            <path d="M76 112h168" opacity={0.35} />
            <path d="M136 128q0-6 6-6h36q6 0 6 6v5h-48z" fill="#EFE3E0" />
          </Ink>
        </g>
        <g className="boot-inside">
          <path d="M76 101h168q8 0 10 8l6 36H60l6-36q2-8 10-8z" fill={INK} opacity={0.42} />
          <Ink width={3.4}>
            <path d="M88 111h60l-7 24H82zM172 111h60l6 24h-59z" opacity={0.6} />
          </Ink>
        </g>
      </g>
    </svg>
  );
}

/** Whoever left it there at least left it under a lamp. */
export const Lamp = () => (
  <svg className="boot-lamp" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M182 0h26l130 812a143 24 0 0 1-286 0z" />
  </svg>
);

/** Light getting out round the edge of the lid. */
export const BootLeak = () => (
  <svg className="cab" viewBox={VIEW} aria-hidden="true">
    <path className="boot-seam" d="M66 135h188" stroke="#FFF3B0" strokeWidth={5} strokeLinecap="round" />
    <path className="boot-leak" d="M80 142L22 74l26-14 44 82zM114 142L88 38l26-5 14 109zM152 142l-6-124h28l-6 124zM192 142l14-109 26 5-26 104zM228 142l44-82 26 14-58 68z" fill="#FFF3B0" />
  </svg>
);

/** Lives in there. Nobody has mentioned it. */
export const BootGoose = () => (
  <svg className="cab" viewBox={VIEW} aria-hidden="true">
    {/* The inner one cuts it off at the bumper. */}
    <svg width={320} height={160} viewBox="0 0 320 160" overflow="hidden">
      <g className="boot-goose">
        <g className="look">
          <Goose x={170} y={212} s={1.8} />
        </g>
      </g>
    </svg>
  </svg>
);

export function CabFront({ color, plate }: { color: string; plate: string }) {
  return (
    <svg className="cab" viewBox={VIEW} aria-hidden="true">
      <Ink width={4}>
        <path d="M62 204v8M74 204v8" strokeWidth={0} />
        <path d="M54 140h212q14 0 16 12l4 34q1 10-9 10H43q-10 0-9-10l4-34q2-12 16-12z" fill={color} />
        <path d="M42 152h36q6 0 6 6v12q0 6-6 6H44q-6 0-5-6l1-12q0-6 2-6zM278 152h-36q-6 0-6 6v12q0 6 6 6h34q6 0 5-6l-1-12q0-6-2-6z" fill="var(--flame)" />
        <path d="M68 153v22M252 153v22" strokeWidth={3} />
        <path d="M46 159q6-2 14-2M260 157q8 0 14 2" stroke="#FFF" strokeWidth={3} />
        <rect x={108} y={150} width={104} height={29} rx={6} fill="var(--cab)" strokeWidth={3.4} />
        <path d="M34 188h252q8 0 8 7v5q0 7-8 7H34q-8 0-8-7v-5q0-7 8-7z" fill="#EFE3E0" />
        <path d="M38 194h60" stroke="#FFF" strokeWidth={3} />
      </Ink>
      <Words x={160} y={165.5} size={19} lines={[plate]} />
    </svg>
  );
}
