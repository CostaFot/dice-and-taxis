import type { DriverId } from '../../game/types.ts';
import { Cheeks, type Drawing, Eyes, Gaze, INK, Ink, Mouth, Puff } from '../kit.tsx';

/** The six who only drive in Eldritch City. How a portrait works is in `../portraits.tsx`. */

/** What she's like with the tide out, on the turn, and in. The glasses and the badge stay on. */
const TIDES = [
  { skin: '#F1C7A6', shade: '#DFA683', hair: '#A9B4BC', strand: '#7E8B95', lens: '#FFFFFF', cheek: '#FF8E7F' },
  { skin: '#BFE0CC', shade: '#93C4B1', hair: '#7FA9A4', strand: '#3F7F72', lens: '#F2FFF4', cheek: '#FF9DA0' },
  { skin: '#5FC3BB', shade: '#379A98', hair: '#2F7A62', strand: '#7FCB8C', lens: '#E6FFD6', cheek: '#FF9FC0' },
] as const;

const Evelyn: Drawing = ({ mood, forms }) => {
  const tide = forms.includes('highWater') ? 2 : forms.includes('halfTide') ? 1 : 0;
  const { skin, shade, hair, strand, lens, cheek } = TIDES[tide];
  return (
    <Ink>
      {/* Her office has a porthole. The water in it is however far in the tide is. */}
      <g stroke="none">
        <circle cx={60} cy={60} r={54} fill="#BFE8EE" />
        <path d={`M${[10, 6, 14][tide]} ${[58, 42, 26][tide]}q12-9 25 0t25 0t25 0t25 0A54 54 0 0 1 10 80z`} fill="#0D4F6B" />
      </g>
      <circle cx={60} cy={60} r={55} stroke={INK} strokeWidth={13} />
      <circle cx={60} cy={60} r={55} stroke="#D9A33A" strokeWidth={7} />
      <g fill="#FFF3BF" strokeWidth={2}>
        {[[21, 21], [99, 21], [5, 60], [115, 60]].map(([x, y]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={3.6} />
        ))}
      </g>
      {/* The fins go through the bob, because there was already a gap there for a pencil. */}
      {tide > 0 && (
        <path
          d={tide === 2 ? 'M36 62C22 40 10 38 2 42c5 5 6 9 5 14 5 0 8 3 9 7 4 0 7 2 9 6zM84 62c14-22 26-24 34-20-5 5-6 9-5 14-5 0-8 3-9 7-4 0-7 2-9 6z' : 'M36 62c-8-13-16-14-22-12 4 4 4 7 3 10 5 1 8 4 10 8zM84 62c8-13 16-14 22-12-4 4-4 7-3 10-5 1-8 4-10 8z'}
          fill={tide === 2 ? '#FF9C7A' : '#A8D6C2'}
        />
      )}
      {/* A bob. It's a regulation bob, and it's the same one afterwards. */}
      <path d="M25 90C16 52 26 18 60 18s44 34 35 72c-8 5-18 4-22-2H47c-4 6-14 7-22 2z" fill={hair} />
      {tide === 2 && <path d="M31 88q4 9-2 15M42 88q2 8-3 13M89 88q-4 9 2 15M78 88q-2 8 3 13" stroke={hair} strokeWidth={6} />}
      {/* The ends of it have a life of their own. */}
      {['M30 82C20 96 2 92 8 78q6-8 11-1', 'M90 82c10 14 28 10 22-4q-6-8-11-1', 'M38 86q-4 14-18 14', 'M82 86q4 14 18 14'].map((arm) => (
        <g key={arm}>
          <path d={arm} stroke={INK} strokeWidth={13} />
          <path d={arm} stroke={hair} strokeWidth={7} />
        </g>
      ))}
      <path d="M8 122c1-20 16-28 52-28s51 8 52 28z" fill="#C8553D" />
      <path d="M44 94l16 26 16-26z" fill="#FFF3DC" />
      <path d="M50 84h20v11c0 9-20 9-20 0z" fill={shade} />
      <path d="M43 95l17 27M77 95l-17 27" stroke="#8E3527" strokeWidth={2.6} />
      <ellipse cx={60} cy={63} rx={24} ry={27} fill={skin} />
      <path d="M34 66c-3-28 8-39 26-39s29 11 26 39c-6-5-9-13-10-20-9 5-25 6-32 0-1 7-4 15-10 20z" fill={hair} />
      <path d="M46 31q-9 6-10 18M74 31q9 6 10 18M60 28v10" stroke={strand} strokeWidth={tide === 2 ? 4 : 2.6} />
      <Cheeks y={74} gap={15} color={cheek} />
      {/* Her glasses. They're on a chain, for when there's a current. */}
      <g strokeWidth={3}>
        <path d="M37 64q-7 14-1 32M83 64q7 14 1 32" stroke="#D9A33A" strokeWidth={2.4} />
        <path d="M37 58q11-4 20 1 0 14-10 14-9 0-10-15zM83 58q-11-4-20 1 0 14 10 14 9 0 10-15z" fill={lens} />
        <path d="M57 61q3-2 6 0" />
      </g>
      {mood === 'good' ? (
        <path d="M42 66q5-7 10 0M68 66q5-7 10 0" strokeWidth={3} />
      ) : (
        <g className="blink" fill={INK} stroke="none">
          <circle cx={47.5} cy={65} r={mood === 'bad' ? 2.4 : tide === 2 ? 4 : 3.3} />
          <circle cx={72.5} cy={65} r={mood === 'bad' ? 2.4 : tide === 2 ? 4 : 3.3} />
        </g>
      )}
      <path d={mood === 'bad' ? 'M41 52l11-4M79 52l-11-4' : 'M41 51q6-4 11-1M79 51q-6-4-11-1'} strokeWidth={2.8} />
      {tide < 2 && <path d="M58 74q2 2 4 0" strokeWidth={2.4} />}
      <Mouth mood={mood} y={81} w={mood === 'good' ? 13 : 11} />
      {/* The badge. There's a photograph of each of them on it. */}
      <path d="M43 95q-2 8 1 12" stroke="#2F5080" strokeWidth={3.4} />
      <g transform="rotate(-4 38 112)">
        <path d="M26 104h28v18H26z" fill="#FFF" strokeWidth={2.6} />
        <path d="M26 104h28v4H26z" fill="#2F5080" strokeWidth={1.8} />
        <circle cx={34} cy={114} r={3.4} fill={TIDES[0].skin} strokeWidth={1.8} />
        <circle cx={45} cy={114} r={3.4} fill={TIDES[2].skin} strokeWidth={1.8} />
      </g>
      <path d="M84 104v9M80 104v7" stroke="#2F5080" strokeWidth={3} />
    </Ink>
  );
};

/** He's a different shape when he's pleased. He's a different shape when he isn't, and he's trying to hide behind it. */
const SHAPES = {
  calm: 'M6 122C2 92 14 84 20 68 26 40 38 30 60 30s34 10 40 38c6 16 18 24 14 54z',
  good: 'M12 122c-4-14-2-22 2-30C4 86-4 70 4 56c8-10 18 0 20 10 4-24 16-38 36-38s32 14 36 38c2-10 12-20 20-10 8 14 0 30-10 36 4 8 6 16 2 30z',
  bad: 'M0 122c-4-20 8-26 20-34 8-6 6-20 14-32 8-10 16-14 26-14 14 0 22 8 28 20 4 10 4 18 12 24 14 6 22 16 20 36z',
} as const;

const GREEN = '#3E9A6B';
const LIGHT = '#74C596';
const DARK = '#237052';

const Shoggoth: Drawing = ({ mood }) => {
  const y = mood === 'good' ? 58 : mood === 'bad' ? 68 : 62;
  return (
    <Ink>
      <path d={SHAPES[mood]} fill={GREEN} />
      {/* He's the same all the way through. He's checked. */}
      <path
        d={mood === 'bad' ? 'M30 122c-2-14 10-22 30-22s34 8 32 22z' : 'M26 122c-2-18 10-28 34-28s36 10 34 28z'}
        fill={LIGHT}
        stroke="none"
      />
      <path
        d={mood === 'good' ? 'M33 60q3-14 12-20M10 64q1-6 5-6M110 64q-1-6-5-6' : mood === 'bad' ? 'M38 66q3-10 9-13M14 106q4-7 11-9' : 'M30 68q4-18 14-26M16 106q2-9 8-14'}
        stroke={LIGHT}
        strokeWidth={4.5}
      />
      <path d={mood === 'bad' ? 'M104 108q-3-7-9-10M100 118h-8' : 'M103 108q-2-9-8-14M106 118h-7'} stroke={DARK} strokeWidth={3} />
      {mood === 'good' ? (
        <path d="M37 60q8-12 16 0M67 60q8-12 16 0" strokeWidth={4} />
      ) : (
        <>
          <g className="blink">
            <circle cx={45} cy={y} r={11} fill="#FFF" strokeWidth={3} />
            <circle cx={75} cy={y} r={11} fill="#FFF" strokeWidth={3} />
            <g fill={INK} stroke="none">
              <circle cx={mood === 'bad' ? 42 : 47} cy={y + (mood === 'bad' ? 4 : 1)} r={5} />
              <circle cx={mood === 'bad' ? 72 : 77} cy={y + (mood === 'bad' ? 4 : 1)} r={5} />
            </g>
            <g fill="#FFF" stroke="none">
              <circle cx={mood === 'bad' ? 43.6 : 48.6} cy={y + (mood === 'bad' ? 2.4 : -0.6)} r={1.7} />
              <circle cx={mood === 'bad' ? 73.6 : 78.6} cy={y + (mood === 'bad' ? 2.4 : -0.6)} r={1.7} />
            </g>
          </g>
          {mood === 'bad' && <path d="M35 57l13-6M85 57l-13-6" strokeWidth={3.4} />}
        </>
      )}
      <Cheeks y={y + 15} gap={27} color="#FF8FA8" />
      <Mouth mood={mood} y={mood === 'good' ? 74 : mood === 'bad' ? 86 : 81} w={mood === 'good' ? 26 : 18} />
      {/* A bow tie. He was told to smarten up, and he asked where. */}
      <g transform={mood === 'bad' ? 'translate(1 4) rotate(-9 60 104)' : mood === 'good' ? 'translate(0 2)' : undefined}>
        <path d="M60 104L42 95q-5 9 0 18zM60 104l18-9q5 9 0 18z" fill="var(--flame)" />
        <path d="M55 100h10v8H55z" fill="var(--flame)" strokeWidth={3} />
        <path d="M46 101l6 2M74 101l-6 2" stroke="#8E1414" strokeWidth={2.2} />
      </g>
      {/* The hat's the right size for whoever they were expecting. */}
      <g transform={mood === 'bad' ? 'translate(4 14) rotate(9 60 30)' : mood === 'good' ? 'translate(0 -3) rotate(-7 60 30)' : undefined}>
        <path d="M37 28c-5-8 2-17 23-17s28 9 23 17z" fill="#22355C" />
        <path d="M39 26h42v8H39z" fill="var(--cab)" strokeWidth={3} />
        <path d="M45 30h4M53 30h4M61 30h4M69 30h4" strokeWidth={4} strokeLinecap="butt" />
        <path d="M37 34q23-5 46 0-5 8-23 8t-23-8z" fill="#14213C" strokeWidth={3} />
        <circle cx={60} cy={19} r={4} fill="#D9A33A" strokeWidth={2.2} />
      </g>
    </Ink>
  );
};

const TWEED = '#A8854A';
const CORAL = '#FF9C7A';
const SEA = '#5FBFB2';

/** He's looking at you over his glasses. They're only glass. He's noticed that people listen to glasses. */
const Gillworthy: Drawing = ({ mood }) => {
  const slip = mood === 'bad' ? 5 : 0;
  return (
    <Ink>
      {/* Fins, where you'd have ears. They go up when it's good news and he'd rather that they didn't. */}
      <g transform={mood === 'good' ? 'translate(0 -5)' : mood === 'bad' ? 'translate(0 7)' : undefined}>
        <path d="M38 66C26 46 14 43 5 47c5 5 6 9 5 14 5 0 8 3 9 7 5 0 8 3 10 7zM82 66c12-20 24-23 33-19-5 5-6 9-5 14-5 0-8 3-9 7-5 0-8 3-10 7z" fill={CORAL} />
        <path d="M14 52q9 3 15 12M106 52q-9 3-15 12" stroke="#D9694C" strokeWidth={2.4} />
      </g>
      <path d="M6 124c2-22 18-30 54-30s52 8 54 30z" fill={TWEED} />
      <path d="M20 102v22M34 97v27M86 97v27M100 102v22M8 112h34M78 112h34" stroke="#7F6232" strokeWidth={2.2} />
      <path d="M42 95l18 27 18-27z" fill="#FFF3DC" />
      <path d="M41 94L31 104l19 20M79 94l10 10-19 20" fill={TWEED} />
      <path d="M56 104h8l4 20H52z" fill="#7A2F3C" />
      <path d="M54 113h12" stroke="#EBCB6E" strokeWidth={3} />
      <path d="M36 58c0-22 10-32 24-32s24 10 24 32c0 18-10 38-24 38S36 76 36 58z" fill={SEA} />
      {/* It's a crest. He's given it a side parting. */}
      <path d="M36 46C28 22 44 8 78 10c-4 4-3 7 1 10 7 5 10 14 6 26-6-9-14-13-22-13-10 0-20 4-27 13z" fill={CORAL} />
      <path d="M44 32q8-13 22-15M55 31q8-7 18-7" stroke="#D9694C" strokeWidth={2.4} />
      {/* A beard, and it's tidier than the seabed. */}
      <path d="M41 77q9 5 19 3 10 2 19-3c0 17-7 27-19 30-12-3-19-13-19-30z" fill="#E4EFE0" />
      <path d="M52 94l3 6M68 94l-3 6" stroke="#A9C2B4" strokeWidth={2.4} />
      <Cheeks y={72} gap={18} color="#FF9DA0" />
      {mood === 'good' ? <Eyes mood="good" y={57} gap={12} /> : <Gaze y={57} gap={12} r={6.6} pupil={3} look={mood === 'bad' ? [0, -1] : [0, 2]} lid={mood === 'bad' ? 0 : 0.42} skin={SEA} />}
      <path d={mood === 'bad' ? 'M39 51l14-6M81 51l-14-6' : 'M39 47q7-4 14 0M66 43q8-6 15 1'} strokeWidth={3.4} />
      <g transform={`translate(0 ${slip}) rotate(${mood === 'bad' ? 6 : 0} 60 70)`} strokeWidth={2.8}>
        <path d="M38 67h18q0 10-9 10t-9-10zM64 67h18q0 10-9 10t-9-10z" fill="#FFF" fillOpacity={0.7} />
        <path d="M56 68q4-3 8 0" />
      </g>
      <Mouth mood={mood} y={mood === 'good' ? 86 : 87} w={mood === 'good' ? 13 : 11} />
      {/* A pencil. There are two more behind the other fin. */}
      <path d="M88 66l16-19" strokeWidth={8} />
      <path d="M88 66l16-19" stroke="#FFC94D" strokeWidth={3.6} />
    </Ink>
  );
};

const TIRED = '#C68A5E';

/** She's been up since the last one. The collar's for the wind, if it's the wind. */
const Morrow: Drawing = ({ mood }) => (
  <Ink>
    {/* A bun. There's a pen in it, and a form. */}
    <Puff dots={[[50, 17, 11], [66, 13, 12], [76, 22, 9]]} fill="#33283C" />
    <path d="M36 20l50-13" strokeWidth={7} />
    <path d="M36 20l50-13" stroke="#D9413B" strokeWidth={3} />
    <path d="M30 84C22 48 32 22 60 22s38 26 30 62z" fill="#33283C" />
    <path d="M4 124c2-22 18-30 56-30s54 8 56 30z" fill="#6F6250" />
    <path d="M50 82h20v14c0 8-20 8-20 0z" fill="#A66F48" />
    <path d="M43 96l17 28 17-28-8-4H51z" fill="#FFF" />
    <path d="M56 104h8l3 20H53z" fill="#2F3B57" />
    <path d="M44 88L25 82q-6 14 1 26l24 16zM76 88l19-6q6 14-1 26l-24 16z" fill="#6F6250" />
    <path d="M31 98l8 4M89 98l-8 4" stroke="#A39274" strokeWidth={2.6} />
    <path d="M36 58c0-22 10-29 24-29s24 7 24 29c0 18-10 33-24 33S36 76 36 58z" fill={TIRED} />
    <path d="M35 60c-2-26 10-36 25-36s27 10 25 36c-5-6-8-12-9-19-9 5-21 6-31 1-1 7-5 13-10 18z" fill="#33283C" />
    <path d="M34 62q-6 10-1 20M86 60q5 8 2 16" stroke="#33283C" strokeWidth={3} />
    {mood === 'good' ? (
      <path d="M42 63q6 5 12 0M66 63q6 5 12 0" strokeWidth={3.4} />
    ) : (
      <Gaze y={62} gap={12} r={6.8} pupil={3} look={mood === 'bad' ? [0, 2.4] : [0, 1.6]} lid={mood === 'bad' ? 0.6 : 0.48} skin={TIRED} />
    )}
    {/* Those aren't new. */}
    <path d="M42 73q6 4 12 0M66 73q6 4 12 0" stroke="#8D5A3C" strokeWidth={2.6} />
    <path d={mood === 'good' ? 'M42 52q6-4 12-2M78 52q-6-4-12-2' : mood === 'bad' ? 'M41 54l12-5M79 54l-12-5' : 'M41 52l12-2M79 52l-12-2'} strokeWidth={3} />
    <path d="M59 72q2 3 4 0" strokeWidth={2.4} />
    {mood === 'good' ? <path d="M54 80q6 5 12 0" /> : mood === 'bad' ? <path d="M53 84q7-5 14 0" /> : <path d="M54 82h11" />}
    {/* Her badge. It opens the car park. */}
    <g transform="rotate(5 94 112)">
      <path d="M84 104h20v16H84z" fill="#2F3B57" strokeWidth={2.6} />
      <path d="M94 107l2 3.4 4 .5-3 2.6 1 4-4-2-4 2 1-4-3-2.6 4-.5z" fill="#EBCB6E" stroke="none" />
    </g>
  </Ink>
);

const GILT = '#EBCB6E';
const PLUM = '#4A2A5E';

/** It's a business hat. It comes to a point, and so does she. */
const Vellum: Drawing = ({ mood }) => (
  <Ink>
    <path d="M28 92C16 58 26 28 60 28s44 30 32 64q-8 8-20 6H48q-12 2-20-6z" fill={PLUM} />
    <path d="M10 124c2-20 16-28 50-28s48 8 50 28z" fill="#8E2F55" />
    <path d="M50 84h20v18H50z" fill="#5F3A29" stroke="none" />
    <path d="M40 98L28 74q16 4 22 22l10 22zM80 98l12-24q-16 4-22 22l-10 22z" fill="#8E2F55" />
    <path d="M32 78q10 5 14 18M88 78q-10 5-14 18" stroke={GILT} strokeWidth={2.8} />
    <path d="M60 118v6" stroke={GILT} strokeWidth={4} />
    <path d="M37 60c0-20 9-29 23-29s23 9 23 29c0 17-9 33-23 33S37 77 37 60z" fill="#8A573D" />
    <path d="M36 66c-4-26 8-38 24-38 18 0 28 12 24 38-3-12-11-22-26-25-6 11-14 17-22 25z" fill={PLUM} />
    {/* That's where the spell for the hair went in. */}
    <path d="M59 34c12 2 20 9 25 20" stroke="#D9D3E6" strokeWidth={5} />
    <g transform="rotate(-13 48 28)">
      <path d="M30 28L46-6q4-3 7 1l13 33z" fill="#8E2F55" />
      <path d="M31 24q17 6 34 0l2 6q-19 6-38 0z" fill={GILT} strokeWidth={2.8} />
      <path d="M18 30q30 9 60 0-4 8-30 8t-30-8z" fill="#8E2F55" />
    </g>
    {mood === 'good' ? <Eyes mood="good" y={62} gap={11.5} /> : <Gaze y={62} gap={11.5} r={6.2} pupil={3} look={mood === 'bad' ? [2, 0.6] : [0, 1.2]} lid={mood === 'bad' ? 0.5 : 0.36} skin="#8A573D" />}
    <path d="M42 60l-5-4M78 60l5-4" strokeWidth={3} />
    <path d={mood === 'bad' ? 'M41 53l12 3M66 48q7-5 14 1' : 'M40 51q7-5 13-1M80 51q-7-5-13-1'} strokeWidth={2.8} />
    <path d="M59 71q2 3 4 0" strokeWidth={2.4} />
    {mood === 'good' ? <path d="M52 79q8 9 17-1-8 2-17 1z" fill="#B3243C" /> : mood === 'bad' ? <path d="M53 83q8-5 14 1" strokeWidth={4} stroke="#8E1B33" /> : <path d="M53 80q9 4 15-2" strokeWidth={4} stroke="#B3243C" />}
    <path d="M37 72v5M83 72v5" strokeWidth={2.4} />
    <path d="M37 77l4 6-4 6-4-6zM83 77l4 6-4 6-4-6z" fill={GILT} strokeWidth={2.4} />
  </Ink>
);

const GINGER = '#E58A3C';

/** His mum knitted the jumper. She's very proud of him, and she's asked what the rope's for. */
const Tuesday: Drawing = ({ mood }) => (
  <Ink>
    <path d="M2 124c0-22 18-30 58-30s58 8 58 30z" fill="#4E62C9" />
    <path d="M44 93q16 12 32 0v8q-16 12-32 0z" fill="#3A4AA3" />
    <circle cx={60} cy={122} r={14} fill="#FFF1B0" />
    <path d="M55 119v1M65 119v1" strokeWidth={4} />
    <Puff dots={[[28, 50, 11], [24, 64, 10], [92, 50, 11], [96, 64, 10], [38, 36, 12], [82, 36, 12]]} fill={GINGER} />
    <path d="M34 58c0-24 10-34 26-34s26 10 26 34c0 20-10 36-26 36S34 78 34 58z" fill="#F6C9A4" />
    <Puff dots={[[50, 24, 9], [62, 20, 10], [73, 26, 8]]} fill={GINGER} />
    <path d="M36 72q7 6 24 2 17 4 24-2c2 18-8 32-24 32S34 90 36 72z" fill={GINGER} />
    <Cheeks y={69} gap={19} color="#FF6F7F" />
    <g strokeWidth={3}>
      <circle cx={48} cy={58} r={9.5} fill="#FFF" fillOpacity={0.75} />
      <circle cx={72} cy={58} r={9.5} fill="#FFF" fillOpacity={0.75} />
      <path d="M57.5 57q2.5-2 5 0" />
    </g>
    {mood === 'good' ? (
      <path d="M43 60q5-7 10 0M67 60q5-7 10 0" />
    ) : (
      <g className="blink" fill={INK} stroke="none">
        <circle cx={49} cy={58} r={mood === 'bad' ? 3 : 4} />
        <circle cx={71} cy={58} r={mood === 'bad' ? 3 : 4} />
      </g>
    )}
    <path d={mood === 'bad' ? 'M40 48l11-5M80 48l-11-5' : 'M40 44q7-5 13-1M80 44q-7-5-13-1'} strokeWidth={3} />
    {mood === 'bad' ? <path d="M51 82q4-4 9 0t9-1" /> : <path d={mood === 'good' ? 'M47 76h26q-1 17-13 17T47 76z' : 'M49 78h22q-1 11-11 11t-11-11z'} fill="var(--maroon)" />}
    {mood !== 'bad' && <path d="M56 78h8v4h-8z" fill="#FFF" strokeWidth={2} />}
    {/* All one rope. That's the end of it that they've found. */}
    <path d="M14 94q14 4 24 30" strokeWidth={13} />
    <path d="M14 94q14 4 24 30" stroke="#E2B877" strokeWidth={7.5} />
    <path d="M17 99l7-4M23 106l8-4M29 114l8-3" stroke="#A87A3D" strokeWidth={2.4} />
    <path d="M84 95q4 12-2 18" stroke="#FFF" strokeWidth={3} />
    <path d="M74 110h13v4a6.5 6.5 0 1 1-12 3z" fill="var(--cab)" strokeWidth={2.8} />
  </Ink>
);

export const ELDRITCH_ART = {
  evelyn: Evelyn,
  shoggoth: Shoggoth,
  gillworthy: Gillworthy,
  morrow: Morrow,
  vellum: Vellum,
  tuesday: Tuesday,
} satisfies Partial<Record<DriverId, Drawing>>;
