import { Cheeks, type Drawing, Eyes, Gaze, INK, Ink, Mouth, Puff } from '../kit.tsx';

/** People from round here. The mirror only shows the middle of these, from about y = 22 to 86. */

const Cardboard: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 122c1-21 20-29 50-29s49 8 50 29z" fill="#5E7F8C" />
    {/* It's held together with the same tape as the car. */}
    <path d="M20 103l15 19M31 97l17 25" stroke="#E9EEF0" strokeWidth={6} />
    <path d="M82 100h17v13H82z" fill="#E7B66B" strokeWidth={2.8} />
    <path d="M40 90c5 12 35 12 40 0l6 8c-10 15-42 15-52 0z" fill="#D94F3D" />
    <path d="M34 62c-8-3-9 12 1 13M86 62c8-3 9 12-1 13" fill="#EDB48C" />
    <path d="M60 34c-19 0-26 13-26 29s9 32 26 32 26-16 26-32-7-29-26-29z" fill="#EDB48C" />
    <path d="M35 70c2 18 11 26 25 26s23-8 25-26c-4 5-7 6-11 5-9-3-19-3-28 0-4 1-7 0-11-5z" fill="#A9826A" />
    <g fill="#8C6750" stroke="none">
      <circle cx={43} cy={83} r={1.6} />
      <circle cx={50} cy={90} r={1.6} />
      <circle cx={71} cy={90} r={1.6} />
      <circle cx={78} cy={82} r={1.6} />
    </g>
    {mood === 'good' ? (
      <>
        <path d="M46 78h28c-1 8-6 11-14 11s-13-3-14-11z" fill="#FFF" />
        <path d="M53 78.5v9M67 78.5v9" strokeWidth={2} />
        <path d="M54.5 79.5h11v8h-11z" fill="var(--maroon)" stroke="none" />
      </>
    ) : (
      <Mouth mood={mood} y={81} w={16} />
    )}
    <Eyes mood={mood} y={60} gap={12} />
    <path d="M56 69q4 4 8 0" strokeWidth={3} />
    <path d={mood === 'bad' ? 'M40 48l13-3M80 48l-13-3' : 'M40 50q7-5 13-1M80 50q-7-5-13-1'} stroke="#6F4B36" strokeWidth={4.5} />
    {/* A box, with a peak on it. */}
    <path d="M30 18l58-6 5 27-61 5z" fill="#E9C48C" />
    <path d="M30 18l58-6-8-6-44 5z" fill="#F4DAB0" />
    <path d="M22 45c14-7 62-11 78-4l-3 7c-20-5-54-2-71 4z" fill="#CF9F5C" />
    <path d="M35.5 41l-3-23M88 36l-3.5-24" stroke="#FFF6DF" strokeWidth={5} />
    <path d="M41 22.5l9-1M45.5 22l1.5 14M51 35.5l4-14.5 5.5 13.5M52.5 31l6.5-.8M63.5 20l7 13M70.5 19l-6 14.7M75.5 18.5l1.7 14" strokeWidth={2.8} />
  </Ink>
);

const Vito: Drawing = ({ mood }) => (
  <Ink>
    <path d="M8 122c2-24 20-32 52-32s50 8 52 32z" fill="#3E4A86" />
    <path d="M24 100l3 22M38 94l3 28M96 100l-3 22M82 94l-3 28" stroke="#7F8CC9" strokeWidth={1.8} />
    <path d="M44 91l16 27 16-27-6-5H50z" fill="#FFF" />
    <path d="M60 99l-6 6 6 17 6-17z" fill="#8F1D3F" strokeWidth={2.8} />
    <path d="M80 104l5-7 4 5 5-5 1 9z" fill="#FFC9A8" strokeWidth={2.4} />
    <path d="M37 58c-6-2-7 11 1 12M83 58c6-2 7 11-1 12" fill="#DDA57F" />
    <path d="M60 28c-16 0-23 13-23 32 0 20 9 36 23 36s23-16 23-36c0-19-7-32-23-32z" fill="#DDA57F" />
    <path d="M37 48c-1 7-1 12 0 17l4-3V47zM83 48c1 7 1 12 0 17l-4-3V47z" fill="#A9A6B5" />
    {/* He's never needed to open them all the way. */}
    {mood === 'good' ? (
      <Eyes mood="good" y={60} gap={10} />
    ) : (
      <Gaze y={60} gap={11} r={6} look={[0, 1.5]} lid={mood === 'bad' ? 0.32 : 0.5} skin="#C98F6B" />
    )}
    <path d={mood === 'bad' ? 'M41 51l14 4M79 51l-14 4' : 'M41 50q7-4 14 0M79 50q-7-4-14 0'} stroke="#2B2A36" strokeWidth={5} />
    <path d="M60 60c-2 7-4 10-3 12 2 2 5 2 7 0" strokeWidth={3} />
    <path d="M49 78c4-4 8-3 11-1 3-2 7-3 11 1-4 1-8 0-11 0s-7 1-11 0z" fill="#2B2A36" strokeWidth={2} />
    <path d={mood === 'good' ? 'M51 83q10 8 19-2' : mood === 'bad' ? 'M52 86q8-5 16 0' : 'M52 84q8 2 15-1'} />
    {/* The hat. */}
    <path d="M33 38c0-15 4-28 14-28 6 0 9 4 13 4s7-4 13-4c10 0 14 13 14 28z" fill="#D9DCEA" />
    <path d="M33 31c18 5 36 5 54 0l1 9c-18 5-38 5-56 0z" fill="#8F1D3F" />
    <path d="M14 40c10-6 24-3 46-3s36-3 46 3c-6 11-20 10-46 10s-40 1-46-10z" fill="#D9DCEA" />
  </Ink>
);

const Stavros: Drawing = ({ mood }) => (
  <Ink>
    <path d="M6 122c0-23 20-31 54-31s54 8 54 31z" fill="#FFF" />
    <path d="M40 90l20 34 20-34-8-6H48z" fill="#D99A6C" />
    <Puff fill="#33211C" width={2.6} dots={[[52, 105, 5], [60, 102, 5.5], [68, 105, 5], [56, 112, 5], [65, 112, 5], [60, 119, 5]]} />
    <path d="M42 89q18 31 36 0" stroke="#FFC72E" strokeWidth={4} />
    <circle cx={60} cy={108} r={6.5} fill="#FFC72E" strokeWidth={2.8} />
    <path d="M60 104.5l1.2 2.5 2.5.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.5-.3z" fill="#FFF3BF" stroke="none" />
    <path d="M28 96l12-6 14 24-11-4zM92 96l-12-6-14 24 11-4z" fill="#E9F2FF" />
    <path d="M34 60c-8-3-8 12 1 13M86 60c8-3 8 12-1 13" fill="#D99A6C" />
    <path d="M60 26c-19 0-27 14-27 34s10 34 27 34 27-14 27-34-8-34-27-34z" fill="#D99A6C" />
    <Puff
      fill="#33211C"
      dots={[[33, 46, 9], [33, 32, 10], [43, 20, 11], [57, 15, 11], [72, 17, 11], [84, 27, 11], [88, 42, 9], [50, 27, 9], [66, 26, 9], [78, 34, 8], [41, 34, 8]]}
    />
    {/* The sunglasses are up there for the look. */}
    <path d="M34 38h23c1 11-4 15-10 15S33 49 34 38zM63 38h23c1 11-6 15-13 15S62 49 63 38z" fill="#5B3FA8" stroke="#FFC72E" strokeWidth={3} />
    <path d="M57 41q3-3 6 0" stroke="#FFC72E" strokeWidth={3} />
    <path d="M40 42l5 0M69 42l5 0" stroke="#C3B1FF" strokeWidth={3} />
    {mood === 'good' ? <Eyes mood="good" y={62} gap={15} /> : <Gaze y={62} gap={15} r={6} pupil={mood === 'bad' ? 2 : 3} look={[0, mood === 'bad' ? 0 : 1]} />}
    {mood === 'good' && <path d="M48 84c1 12 23 12 24 0z" fill="var(--maroon)" />}
    <path
      d={
        mood === 'bad'
          ? 'M60 77c-9-6-20-1-24 8-3 8-9 9-13 6 1 9 12 12 20 7 8-4 14-10 17-15 3 5 9 11 17 15 8 5 19 2 20-7-4 3-10 2-13-6-4-9-15-14-24-8z'
          : 'M60 76c-9-7-22-5-28 2-5 6-11 4-12-3-5 9 1 18 12 18 12 0 23-5 28-11 5 6 16 11 28 11 11 0 17-9 12-18-1 7-7 9-12 3-6-7-19-9-28-2z'
      }
      fill="#33211C"
    />
    <path d="M53 72c-1-5 3-12 7-12s8 7 7 12c-4 4-10 4-14 0z" fill="#E8AE84" />
    <Cheeks y={72} gap={22} />
  </Ink>
);

const MissBehave: Drawing = ({ mood }) => (
  <Ink>
    {/* It's all hers. She's got the receipt. */}
    <path d="M60-8C38-10 20 4 20 22c-13 6-17 22-9 33-7 13 0 29 14 31l70 0c14-2 21-18 14-31 8-11 4-27-9-33C100 4 82-10 60-8z" fill="#FFE56B" />
    <path d="M37 6c-8 7-9 17-5 26M84 6c8 7 9 17 5 26M22 34c-5 6-6 13-3 20M98 34c5 6 6 13 3 20M60 0v14M48 3c-2 6-2 11 0 15M72 3c2 6 2 11 0 15" stroke="#E9A300" strokeWidth={3} />
    <path d="M12 124c0-19 14-27 32-29l16 8 16-8c18 2 32 10 32 29z" fill="#19C9B7" />
    <g fill="#D8FFF8" stroke="none">
      {[[26, 112], [36, 103], [44, 114], [60, 112], [76, 114], [84, 103], [95, 112], [52, 119], [68, 119]].map(([x = 0, y = 0]) => (
        <path key={x} d={`M${x} ${y - 4}l1.2 2.8 2.8 1.2-2.8 1.2L${x} ${y + 4}l-1.2-2.8L${x - 4} ${y}l2.8-1.2z`} />
      ))}
    </g>
    <path d="M49 84h22v12l-11 9-11-9z" fill="#B87650" />
    <path d="M60 24c-18 0-26 14-26 33 0 20 12 37 26 37s26-17 26-37c0-19-8-33-26-33z" fill="#C98560" />
    <path d="M35 46c5-14 14-20 25-20s20 6 25 20c-8-3-14-8-17-12-4 4-22 12-33 12z" fill="#FFE56B" />
    <g fill="#8C6BFF" stroke="none">
      <path d="M38 58c2-11 17-12 19 0zM63 58c2-12 17-11 19 0z" />
    </g>
    <path d={mood === 'bad' ? 'M38 45l16-5M82 45l-16-5' : 'M37 47c4-9 13-9 19-3M83 47c-4-9-13-9-19-3'} strokeWidth={3} />
    {mood === 'bad' ? (
      <Gaze y={60} gap={12} r={6.5} pupil={2.4} />
    ) : (
      <>
        {mood === 'good' ? <path d="M40 60q8-8 16 0M64 60q8-8 16 0" /> : <Gaze y={60} gap={12} r={7} pupil={3.4} look={[0, 1.5]} lid={0.5} skin="#8C6BFF" />}
      </>
    )}
    {/* One of these has its own dressing room. */}
    <path d="M40 57l-8-5M41 54l-6-7M45 52l-3-8M80 57l8-5M79 54l6-7M75 52l3-8" strokeWidth={3.2} />
    <circle cx={74} cy={73} r={1.8} fill={INK} stroke="none" />
    {mood === 'good' ? (
      <path d="M48 75q12 5 24 0c0 9-5 14-12 14s-12-5-12-14z" fill="#FFF" stroke="#C4105C" strokeWidth={4} />
    ) : mood === 'bad' ? (
      <ellipse cx={60} cy={80} rx={6} ry={5} fill="var(--maroon)" stroke="#C4105C" strokeWidth={4.5} />
    ) : (
      <path d="M49 79c4-5 8-5 11-2 3-3 7-3 11 2-4 7-18 7-22 0z" fill="#FF2E83" strokeWidth={2.5} />
    )}
    <path d="M36 13l6 9 8-11 10 11 10-11 8 11 6-9-2 17c-14-4-30-4-44 0z" fill="#FFF" strokeWidth={3} />
    <circle cx={60} cy={24} r={3.5} fill="#FF3FA4" strokeWidth={2.2} />
    <path d="M32 78l-3 10M88 78l3 10" stroke="#FFF" strokeWidth={4} />
  </Ink>
);

const Alex: Drawing = ({ mood }) => (
  <Ink>
    {/* The jacket was somebody else's. Somebody larger. */}
    <path d="M2 124c0-20 12-29 30-32l28 16 28-16c18 3 30 12 30 32z" fill="#FF8B2B" />
    <path d="M30 92l-4-9 16 1 18 24-14 4zM90 92l4-9-16 1-18 24 14 4z" fill="#FFD34D" />
    <path d="M60 108v16M22 110h14v14H22z" strokeWidth={3} />
    <path d="M50 84h20v12l-10 11-10-11z" fill="#E8B08A" />
    <path d="M35 62c-7-3-8 11 1 12M85 62c7-3 8 11-1 12" fill="#F1BE98" />
    <path d="M60 30c-18 0-25 13-25 31s11 32 25 32 25-14 25-32-7-31-25-31z" fill="#F1BE98" />
    <path d="M36 58c-3-12 0-22 6-27l6 9-5 17z" fill="#8A6A78" />
    <path d="M40 34C38 14 58 4 76 8c17 3 27 17 27 34 0 10-3 18-9 23 0-9-3-16-9-21-7 3-16 3-22 0-8-1-17-4-23-10z" fill="#FF5FB4" />
    <path d="M56 9c-10 8-8 22 7 35 6 3 15 3 22 0-15-6-25-19-29-35z" fill="#7C5CFF" />
    <path d="M85 44c8-2 13 5 9 21 6-5 9-13 9-23-3-7-9-7-18 2z" fill="#36D6E7" />
    {mood === 'bad' ? (
      <Eyes mood="bad" y={62} gap={11} size={0.95} />
    ) : mood === 'good' ? (
      <Eyes mood="good" y={62} gap={11} />
    ) : (
      <Gaze y={62} gap={11} r={6.2} pupil={3} look={[1.2, 1.5]} lid={0.42} skin="#E3AC84" />
    )}
    <path d="M41 51l12-1" stroke="#7C5CFF" strokeWidth={4} />
    <circle cx={42} cy={48} r={2.4} fill="#F3F5F8" strokeWidth={2} />
    <path d="M57 71q3 3 6 0" strokeWidth={2.8} />
    <path d="M57.5 73.5a2.7 2.7 0 1 0 5 0" stroke="#F3F5F8" strokeWidth={5} />
    <path d="M57.5 73.5a2.7 2.7 0 1 0 5 0" strokeWidth={2} />
    <Mouth mood={mood} y={mood === 'good' ? 83 : 84} w={13} />
    <circle cx={33} cy={77} r={2.6} fill="#F3F5F8" strokeWidth={2} />
    <circle cx={34} cy={83} r={3.6} strokeWidth={5} />
    <circle cx={34} cy={83} r={3.6} stroke="#F3F5F8" strokeWidth={2.2} />
  </Ink>
);

const Teddy: Drawing = ({ mood }) => (
  <Ink>
    {/* There's a lot of him, and all of it's on your side. */}
    <path d="M-8 124c-2-30 18-38 46-41h44c28 3 48 11 46 41z" fill="#F6E4C2" />
    <path d="M6 108l8 6 8-6 8 6 8-6M82 108l8 6 8-6 8 6 8-6" stroke="#E2574C" strokeWidth={4} />
    <path d="M29 58c-8-3-10 13 1 14M91 58c8-3 10 13-1 14" fill="#F2B48C" />
    <path d="M60 24c-24 0-33 14-33 34 0 24 14 38 33 38s33-14 33-38c0-20-9-34-33-34z" fill="#F2B48C" />
    <path d="M27 56c-3-24 12-37 33-37s36 13 33 37c-3-9-6-14-11-18-14 4-30 4-44 0-5 4-8 9-11 18z" fill="#C9581F" />
    <path d="M27 62c0 9-2 14 0 22 3 15 17 23 33 23s30-8 33-23c2-8 0-13 0-22-6 9-14 11-20 9-9-3-17-3-26 0-6 2-14 0-20-9z" fill="#E0702B" />
    <path d="M38 90l5 8M52 95l2 8M68 95l-2 8M82 90l-5 8" stroke="#B4490F" strokeWidth={3} />
    <Eyes mood={mood} y={58} gap={14} size={0.9} />
    <path d={mood === 'bad' ? 'M39 50l11-6M81 50l-11-6' : 'M38 48q7-5 13-1M82 48q-7-5-13-1'} stroke="#C9581F" strokeWidth={5} />
    <Cheeks y={67} gap={22} color="#FF5B5B" />
    <ellipse cx={60} cy={66} rx={7.5} ry={6} fill="#E9977A" />
    {mood === 'good' ? <Mouth mood="good" y={81} w={18} /> : <path d={mood === 'bad' ? 'M52 85q8-7 16 0' : 'M50 81q10 7 20 0'} />}
    {/* One of the lodgers. */}
    <g transform="translate(94 104)">
      <path d="M-17 6l3-7-1-8 7-2 2-7 7 2 5-6 6 4 7-2 2 8 6 4-2 7 2 9h-42z" fill="#7A4A33" strokeWidth={2.8} />
      <path d="M-15 8c-7 1-9-6-4-9 5-5 13-3 14 3 1 5-4 7-10 6z" fill="#FFE3C2" strokeWidth={2.5} />
      <circle cx={-20} cy={1} r={2} fill={INK} stroke="none" />
      <circle cx={-12} cy={-1} r={1.7} fill={INK} stroke="none" />
    </g>
  </Ink>
);

const Roxie: Drawing = ({ mood }) => (
  <Ink>
    <path d="M8 124c0-22 16-31 36-33l16 14 16-14c20 2 36 11 36 33z" fill="#6A5D85" />
    <path d="M44 91l-12 6 6 14 22 13 22-13 6-14-12-6-16 20z" fill="#8D7FAC" />
    <g fill="#FFF" strokeWidth={2}>
      {[[18, 108], [27, 101], [102, 108], [93, 101], [41, 106], [79, 106]].map(([x = 0, y = 0]) => (
        <circle key={x} cx={x} cy={y} r={3} />
      ))}
    </g>
    <path d="M48 82h24v14l-12 12-12-12z" fill="#EBAE8D" />
    <path d="M51 92l4 6-5 2M69 90c-5 1-5 5-1 6s2 5-3 4" stroke="#3C5AA8" strokeWidth={2.5} />
    <path d="M35 58c-7-3-8 12 1 13M85 58c7-3 8 12-1 13" fill="#F4C2A2" />
    <path d="M60 26c-19 0-26 14-26 33s11 34 26 34 26-15 26-34-7-33-26-33z" fill="#F4C2A2" />
    <path d="M36 50c0-11 4-18 11-22l4 6c-6 3-10 8-15 16zM84 50c0-11-4-18-11-22l-4 6c6 3 10 8 15 16z" fill="#8A5C58" strokeWidth={2.5} />
    <path d="M45 42l-9-18 9 5-5-19 11 10-1-20 10 12L70 0l-1 20L80 10l-5 19 9-5-9 18c-9-6-21-6-30 0z" fill="#FF2E3E" />
    <path d="M52 34l-3-14M60 32V14M68 34l3-14" stroke="#FF9A5C" strokeWidth={3} />
    {/* She's had that eyeliner on since 1996. */}
    <path d="M36 65c3-13 19-13 21-3-4 9-14 9-21 3zM84 65c-3-13-19-13-21-3 4 9 14 9 21 3z" fill="#3A2A40" stroke="none" />
    {mood === 'good' ? (
      <path d="M43 63q5-6 10 0M67 63q5-6 10 0" stroke="#FFF" strokeWidth={3.5} />
    ) : (
      <>
        <circle cx={48} cy={61} r={4.8} fill="#FFF" stroke="none" />
        <circle cx={72} cy={61} r={4.8} fill="#FFF" stroke="none" />
        <circle cx={48} cy={61.5} r={2.5} fill={INK} stroke="none" />
        <circle cx={72} cy={61.5} r={2.5} fill={INK} stroke="none" />
      </>
    )}
    <path d={mood === 'bad' ? 'M38 50l16 6M82 50l-16 6' : 'M39 53l14-3M81 53l-14-3'} strokeWidth={4} />
    <circle cx={65} cy={71} r={1.8} fill="#FFF" strokeWidth={1.8} />
    <path d="M56 71q4 3 7 0" strokeWidth={2.8} />
    {mood === 'bad' ? (
      <path d="M48 78h24v8H48z" fill="#FFF" stroke="#8E1230" strokeWidth={3.5} />
    ) : mood === 'good' ? (
      <path d="M49 78h22c-1 8-5 10-11 10s-10-2-11-10z" fill="#FFF" stroke="#8E1230" strokeWidth={3.5} />
    ) : (
      <path d="M50 81q11 5 20-3" stroke="#8E1230" strokeWidth={5} />
    )}
    <circle cx={31} cy={76} r={4.5} stroke="#FFF" strokeWidth={3} />
    <circle cx={89} cy={76} r={4.5} stroke="#FFF" strokeWidth={3} />
    {/* The youngest made it. It's penne. */}
    <g strokeWidth={2.2}>
      {[[39, 96, 55, '#FFD34D'], [46, 105, 38, '#FF8ABF'], [55, 111, 14, '#7FE0C0'], [66, 111, -14, '#FFD34D'], [75, 105, -38, '#8CC6FF'], [82, 96, -55, '#FF8ABF']].map(([x, y, turn, fill]) => (
        <rect key={x} x={-5} y={-2.8} width={10} height={5.6} rx={1.5} fill={fill as string} transform={`translate(${x} ${y}) rotate(${turn})`} />
      ))}
    </g>
  </Ink>
);

const Tanaka: Drawing = ({ mood }) => (
  <Ink>
    <path d="M12 122c2-22 18-30 48-30s46 8 48 30z" fill="#2B3350" />
    <path d="M46 91l14 20 14-20-5-6H51z" fill="#FFF" />
    <path d="M34 95l12-5 14 32M86 95l-12-5-14 32" fill="#3A446A" />
    <path d="M60 111l-3 4 3 9 3-9z" fill="#8FE3D3" strokeWidth={2.5} />
    <circle cx={60} cy={13} r={12} fill="#1F2130" />
    <path d="M52 21h16" stroke="#8FE3D3" strokeWidth={4} />
    <path d="M36 60c-6-2-7 11 1 12M84 60c6-2 7 11-1 12" fill="#F3CDAE" />
    <path d="M60 26c-17 0-24 13-24 33s10 34 24 34 24-14 24-34-7-33-24-33z" fill="#F3CDAE" />
    <path d="M34 64c-4-28 7-42 26-42s30 14 26 42l-5-8c0-6-1-10-3-14-15 3-28 2-37-1-2 5-2 9-2 15z" fill="#1F2130" />
    <path d="M47 27c4-2 8-3 12-3" stroke="#5C6382" strokeWidth={3} />
    {/* Level to within half a degree. */}
    <path d="M37.5 52.5h20v16h-20zM62.5 52.5h20v16h-20z" fill="#FFF" fillOpacity={0.45} stroke="none" />
    <Gaze y={61} gap={12} r={5.2} pupil={mood === 'bad' ? 2 : 2.7} look={[0, mood === 'bad' ? 0 : 1.2]} lid={mood === 'bad' ? 0 : 0.45} skin="#E5B793" />
    <path d="M37.5 52.5h20v16h-20zM62.5 52.5h20v16h-20zM57.5 58h5" strokeWidth={2.6} stroke="#D3354A" />
    <path d={mood === 'good' ? 'M41 48h13M66 47q7-6 14-1' : mood === 'bad' ? 'M41 47l14 3M79 47l-14 3' : 'M41 48h13M66 48h13'} strokeWidth={3.2} />
    <path d="M58 71h4" strokeWidth={2.8} />
    <path d={mood === 'good' ? 'M53 81q8 3 14-1' : mood === 'bad' ? 'M53 83q7-4 14 0' : 'M53 81h14'} stroke="#A83246" strokeWidth={4} />
    <circle cx={35} cy={76} r={2.8} fill="#FFF" strokeWidth={2.2} />
    <circle cx={85} cy={76} r={2.8} fill="#FFF" strokeWidth={2.2} />
    {/* You've got nine seconds. */}
    <g transform="translate(92 95) rotate(8) scale(0.9) translate(-85 -103)">
      <path d="M85 69v10" strokeWidth={10} />
      <path d="M77 68h16" strokeWidth={7} />
      <path d="M104 82l8-7" strokeWidth={7} />
      <circle cx={85} cy={103} r={27} fill="#FFC72E" />
      <circle cx={85} cy={103} r={20} fill="#FFF" strokeWidth={2.8} />
      <path d="M85 103V86A17 17 0 0 1 101 109z" fill="#D3354A" stroke="none" />
      <path d="M85 85v4M103 103h-4M85 121v-4M67 103h4" strokeWidth={2.6} />
      <path d="M85 103V88M85 103l13 5" strokeWidth={3.4} />
      <circle cx={85} cy={103} r={2.8} fill={INK} stroke="none" />
    </g>
    <path d="M68 124c-4-12 2-20 11-18l6 8-3 10z" fill="#F3CDAE" />
  </Ink>
);

const Priya: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 122c1-22 19-31 50-31s49 9 50 31z" fill="#4F7A4C" />
    <path d="M22 106h17v16H22zM81 106h17v16H81z" fill="#3E6440" strokeWidth={3} />
    <path d="M86 98l3 12" stroke="#FFE34D" strokeWidth={6} />
    <path d="M37 89c8 9 38 9 46 0l5 8c-9 15-47 15-56 0z" fill="#E83E8C" />
    <g fill="#FFE34D" stroke="none">
      <circle cx={42} cy={98} r={2.4} />
      <circle cx={52} cy={102} r={2.4} />
      <circle cx={63} cy={103} r={2.4} />
      <circle cx={74} cy={100} r={2.4} />
    </g>
    <Puff fill="#3B2220" dots={[[46, 18, 12], [62, 11, 12], [76, 17, 12], [61, 22, 13]]} />
    <path d="M39 25L22 7M80 25L99 6" stroke="#FFD34D" strokeWidth={5.5} />
    <path d="M25 10l-3-3M96 9l3-3" stroke="#FF8ABF" strokeWidth={5.5} />
    <path d="M35 61c-7-3-8 11 1 12M85 61c7-3 8 11-1 12" fill="#A96A43" />
    <path d="M60 28c-18 0-25 13-25 32s11 33 25 33 25-14 25-33-7-32-25-32z" fill="#A96A43" />
    <path d="M34 62c-3-24 8-37 26-37s29 13 26 37c-3-7-5-12-8-15-12-1-21-4-27-9-3 8-9 14-17 24z" fill="#3B2220" />
    <Eyes mood={mood} y={62} gap={11} />
    {mood === 'calm' && <path d="M43 59l-4-3M77 59l4-3" strokeWidth={2.8} />}
    <path d={mood === 'bad' ? 'M41 50l12-3M79 50l-12-3' : mood === 'good' ? 'M41 50q6-5 12-1M67 46q7-3 12 3' : 'M41 51q6-4 12-1M67 48q7-3 12 2'} stroke="#2A1613" strokeWidth={3.8} />
    <path d="M57 71q4 3 7 0" strokeWidth={2.8} />
    <circle cx={55.5} cy={71} r={1.5} fill="#FFD34D" stroke="none" />
    {mood === 'good' ? <Mouth mood="good" y={79} w={16} /> : <path d={mood === 'bad' ? 'M52 83q8-3 15 0' : 'M52 80q9 6 17-2'} />}
    <path d="M32 74l-5 10h10zM88 74l-5 10h10z" fill="#19C9B7" strokeWidth={2.8} />
    <circle cx={32} cy={89} r={3.5} fill="#FFE34D" strokeWidth={2.2} />
    <circle cx={88} cy={89} r={3.5} fill="#FFE34D" strokeWidth={2.2} />
    {/* Still cueing people. */}
    <path d="M34 62C30 18 90 18 86 62" strokeWidth={8} />
    <path d="M34 62C30 18 90 18 86 62" stroke="#C9D2DA" strokeWidth={3.6} />
    <path d="M34 64C31 78 37 85 48 85" strokeWidth={6} />
    <path d="M34 64C31 78 37 85 48 85" stroke="#C9D2DA" strokeWidth={2.5} />
    <rect x={28} y={56} width={11} height={16} rx={5} fill="#5C6B78" />
    <ellipse cx={49} cy={85} rx={4.5} ry={3.5} fill={INK} stroke="none" />
  </Ink>
);

const Kenji: Drawing = ({ mood }) => (
  <Ink>
    <path d="M12 122c2-22 18-30 48-30s46 8 48 30z" fill="#E5352B" />
    <path d="M31 96l6 26M89 96l-6 26" stroke="#FFF" strokeWidth={7} />
    <path d="M44 92c6 9 26 9 32 0l2 8c-9 9-27 9-36 0z" fill="#FFF" />
    <path d="M60 102v20" strokeWidth={3} />
    <path d="M35 60c-8-4-10 13 1 15M85 60c8-4 10 13-1 15" fill="#E7B48E" />
    <path d="M60 28c-18 0-25 13-25 31s11 35 25 35 25-17 25-35-7-31-25-31z" fill="#E7B48E" />
    <path d="M33 58c-7-1-11-7-8-13-6-6-2-15 6-15 1-10 13-15 20-9 5-6 17-6 21 0 8-6 19 0 19 10 8 0 11 9 5 15 2 6-2 11-9 12-1-6-3-11-6-14-14 2-28 2-42 0-3 3-5 8-6 14z" fill="#F7FAFD" />
    {/* The same one he wore in 1968. It's been washed. */}
    <path d="M31 41c18 6 40 6 58 0l1 9c-19 6-41 6-60 0z" fill="#E5352B" />
    <path d="M52 44.5l0 8M60 45v8.5M68 44.5v8" stroke="#FFF" strokeWidth={3.5} />
    <path d="M30 45l-13 6 5 4-6 6 15-7z" fill="#E5352B" strokeWidth={3} />
    {mood === 'bad' ? (
      <Eyes mood="bad" y={65} gap={11.5} size={0.85} />
    ) : (
      <path d={mood === 'good' ? 'M42 67q6-7 12 0M66 67q6-7 12 0' : 'M42 65q6 3 12 0M66 65q6 3 12 0'} strokeWidth={4} />
    )}
    <path d={mood === 'bad' ? 'M36 55l17 1M84 55l-17 1' : 'M35 60c3-7 12-8 19-4M85 60c-3-7-12-8-19-4'} strokeWidth={9} />
    <path d={mood === 'bad' ? 'M36 55l17 1M84 55l-17 1' : 'M35 60c3-7 12-8 19-4M85 60c-3-7-12-8-19-4'} stroke="#F7FAFD" strokeWidth={5} />
    <path d="M40 73l5 2M80 73l-5 2" stroke="#C08A66" strokeWidth={2.5} />
    <path d="M57 74q3 3 6 0" strokeWidth={2.8} />
    <path d={mood === 'good' ? 'M50 82q11 9 21-3' : mood === 'bad' ? 'M54 85h12' : 'M52 83q9 3 16-1'} />
    <path d="M56 91c1 6 7 6 8 0 1 5 0 10-4 14-4-4-5-9-4-14z" fill="#F7FAFD" strokeWidth={2.5} />
  </Ink>
);

const Singh: Drawing = ({ mood }) => (
  <Ink>
    <path d="M10 122c2-22 18-30 50-30s48 8 50 30z" fill="#9A6B43" />
    <path d="M24 99l8 23M96 99l-8 23M36 94l5 28M84 94l-5 28" stroke="#C28E5E" strokeWidth={2.2} />
    <path d="M44 92l16 22 16-22-5-6H49z" fill="#E8F1FF" />
    <path d="M60 104l-5 5 5 14 5-14z" fill="#1E4FA3" strokeWidth={2.8} />
    <path d="M24 109h12" stroke="#FFF" strokeWidth={5} />
    <path d="M36 62c-6-2-7 10 1 11M84 62c6-2 7 10-1 11" fill="#B97B4F" />
    <path d="M60 34c-17 0-24 12-24 27s9 31 24 31 24-16 24-31-7-27-24-27z" fill="#B97B4F" />
    <path d="M36 62c-1 10 0 17 2 23 4 12 12 20 22 20s18-8 22-20c2-6 3-13 2-23-3 8-8 11-14 9-7-2-13-2-20 0-6 2-11-1-14-9z" fill="#E4E2DE" />
    <path d="M47 92c3 4 7 6 13 6s10-2 13-6" stroke="#B9B4AD" strokeWidth={2.8} />
    {mood === 'good' && <path d="M50 81h20c-1 7-4 9-10 9s-9-2-10-9z" fill="var(--maroon)" strokeWidth={3} />}
    <path d="M60 74c-6-3-14-1-17 5 6 3 13 2 17-1 4 3 11 4 17 1-3-6-11-8-17-5z" fill="#F6F5F2" strokeWidth={2.8} />
    {mood !== 'good' && <path d={mood === 'bad' ? 'M54 87q6-4 12 0' : 'M53 85q7 5 14 0'} />}
    <Eyes mood={mood} y={60} gap={10.5} size={0.9} />
    <circle cx={49} cy={60} r={8.5} strokeWidth={2.8} stroke="#F2C24B" />
    <circle cx={71} cy={60} r={8.5} strokeWidth={2.8} stroke="#F2C24B" />
    <path d="M57.5 59q2.5-2 5 0" stroke="#F2C24B" strokeWidth={2.8} />
    <path d={mood === 'bad' ? 'M41 48l12-2M79 48l-12-2' : 'M40 49q7-4 13-1M80 49q-7-4-13-1'} stroke="#D3D0CB" strokeWidth={4.5} />
    <path d="M58 66q2 4 5 1" strokeWidth={2.6} />
    {/* Seven metres, and he's never had to look. */}
    <path d="M30 52C22 26 38 6 60 6s38 20 30 46c-4-6-9-9-14-10L60 34 44 42c-5 1-10 4-14 10z" fill="#FF9A1F" />
    <path d="M60 34C48 28 36 28 27 38M60 34c12-6 24-6 33 4M60 34C52 22 42 18 32 23M60 34c8-12 18-16 28-11M60 34V9M60 34c-4-11-9-18-15-23M60 34c4-11 9-18 15-23" stroke="#C96400" strokeWidth={2.8} />
    <path d="M60 34L44 42c-5 1-10 4-14 10M60 34l16 8c5 1 10 4 14 10" />
  </Ink>
);

const Jiyoon: Drawing = ({ mood }) => (
  <Ink>
    <path d="M30 40c-14 14-17 42-12 68h84c5-26 2-54-12-68z" fill="#1D1A33" />
    <path d="M19 88c-1 8-1 14 0 20h17l2-24zM101 88c1 8 1 14 0 20H84l-2-24z" fill="#FF2EC4" />
    <path d="M12 124c0-20 16-28 48-28s48 8 48 28z" fill="#D7FF2E" />
    <path d="M42 95l18 17 18-17 5 6-23 21-23-21z" fill="#7A3CFF" />
    <path d="M20 112h18M82 112h18" stroke="#7A3CFF" strokeWidth={5} />
    <path d="M50 86h20v12l-10 10-10-10z" fill="#E7B392" />
    <path d="M60 32c-18 0-25 13-25 30s11 31 25 31 25-14 25-31-7-30-25-30z" fill="#F7CDAE" />
    <path d="M32 64c-4-28 8-42 28-42s32 14 28 42c-3-5-5-9-6-14l-6-6-3 7-6-8-4 8-7-9-4 9-8-7-4 8c-3 4-5 8-8 12z" fill="#1D1A33" />
    {mood === 'good' ? (
      <>
        <path d="M44 65q5-7 11 0" />
        <path d="M66 60l9 4-9 4" />
      </>
    ) : mood === 'bad' ? (
      <path d="M44 59l10 5-10 5M76 59l-10 5 10 5" />
    ) : (
      <>
        <Gaze y={64} gap={11} r={6.5} pupil={3.8} look={[1, 0]} />
        <circle cx={48.5} cy={62.3} r={1.4} fill="#FFF" stroke="none" />
        <circle cx={70.5} cy={62.3} r={1.4} fill="#FFF" stroke="none" />
      </>
    )}
    <Cheeks y={73} gap={18} color="#FF2EC4" />
    {mood === 'good' ? <Mouth mood="good" y={79} w={14} /> : mood === 'bad' ? <path d="M53 83l4-3 4 3 4-3 3 3" /> : <path d="M54 80q8 5 13-3" />}
    {/* These have got their own electricity bill. */}
    <path d="M27 62C20 8 100 8 93 62" strokeWidth={10} />
    <path d="M27 62C20 8 100 8 93 62" stroke="#FF2EC4" strokeWidth={4.5} />
    <path d="M35 27L27 6l20 10zM85 27l8-21-20 10z" fill="#FF2EC4" />
    <rect x={17} y={52} width={17} height={28} rx={8} fill="#FF2EC4" />
    <rect x={86} y={52} width={17} height={28} rx={8} fill="#FF2EC4" />
    <path d="M25 60v12M95 60v12" stroke="#00D9F2" strokeWidth={4.5} />
    <path d="M28 80c2 8 9 11 18 10" strokeWidth={5.5} />
    <ellipse cx={48} cy={89.5} rx={4.5} ry={3.5} fill="#00D9F2" strokeWidth={2.5} />
  </Ink>
);

const Influencer: Drawing = ({ mood }) => (
  <Ink>
    {/* He takes it everywhere. It's got a seat belt. */}
    <circle cx={60} cy={52} r={47} strokeWidth={17} />
    <circle cx={60} cy={52} r={47} stroke="#FFFDF2" strokeWidth={11} />
    <circle cx={60} cy={52} r={47} stroke="#FFE9A8" strokeWidth={2.5} />
    <path d="M12 124c2-22 18-30 48-30s46 8 48 30z" fill="#FFF" />
    <path d="M44 93c5 10 27 10 32 0l4 7c-9 12-31 12-40 0z" fill="#9B7BFF" />
    <path d="M36 60c-7-3-8 11 1 12M84 60c7-3 8 11-1 12" fill="#F2BC92" />
    <path d="M60 30c-17 0-24 13-24 31s10 33 24 33 24-15 24-33-7-31-24-31z" fill="#F2BC92" />
    <path d="M35 57c-6-12-3-28 9-33-1-5 4-10 10-9 14-7 35 0 34 18 3 8 1 17-4 23-1-6-4-11-8-14-11 3-24 1-31-4-2 7-6 13-10 19z" fill="#8A5A2B" />
    <path d="M47 27c6-6 19-8 29-2M50 21c5-4 14-5 21-1" stroke="#E0A85A" strokeWidth={3.5} />
    {mood === 'good' ? (
      <Eyes mood="good" y={62} gap={11} />
    ) : (
      <>
        <Gaze y={62} gap={11} r={6.5} pupil={4.3} />
        <circle cx={49} cy={62} r={2.2} stroke="#FFF" strokeWidth={1.6} />
        <circle cx={71} cy={62} r={2.2} stroke="#FFF" strokeWidth={1.6} />
      </>
    )}
    <path d={mood === 'bad' ? 'M41 52l12-5M79 52l-12-5' : 'M41 51q6-5 13-2M79 51q-6-5-13-2'} stroke="#6B4320" strokeWidth={4} />
    <path d="M58 71q3 2 5 0" strokeWidth={2.8} />
    {mood === 'bad' ? (
      <path d="M50 84q5-6 10 0t10 0" />
    ) : (
      <>
        <path d={mood === 'good' ? 'M46 76h28c-1 10-6 14-14 14s-13-4-14-14z' : 'M47 77q13 4 26 0c-1 8-6 11-13 11s-12-3-13-11z'} fill="#FFF" />
        <path d="M54 78v9M60 78.5v10M66 78v9" stroke="#CFE6F2" strokeWidth={1.6} />
        <path d="M71 74l1.5 3.5L76 79l-3.5 1.5L71 84l-1.5-3.5L66 79l3.5-1.5z" fill="#FFF" strokeWidth={1.6} />
      </>
    )}
    <path d="M97 124l-6-22" strokeWidth={9} />
    <path d="M97 124l-6-22" stroke="#C7C2D6" strokeWidth={4} />
    <g transform="rotate(-14 88 96)">
      <rect x={78} y={82} width={20} height={31} rx={4} fill="#2B2140" />
      <rect x={81} y={86} width={14} height={21} rx={1.5} fill="#5CF2E3" stroke="none" />
      <path d="M85 94l2.5-3 2.5 3-2.5 4z" fill="#FF4D7D" stroke="none" />
    </g>
  </Ink>
);

const Cassandra: Drawing = ({ mood }) => (
  <Ink>
    <path d="M8 122c1-22 19-30 52-30s51 8 52 30z" fill="#8F5BA8" />
    <path d="M22 100c3 5 6 5 9 0s6-5 9 0 6 5 9 0M71 100c3 5 6 5 9 0s6-5 9 0 6 5 9 0" stroke="#D9B3EA" strokeWidth={3} />
    <Puff fill="#D8D2CB" dots={[[33, 60, 9], [31, 72, 9], [35, 83, 8], [87, 60, 9], [89, 72, 9], [85, 83, 8]]} />
    <path d="M60 32c-17 0-25 12-25 30s10 32 25 32 25-14 25-32-8-30-25-30z" fill="#EFC09B" />
    {/* The wool's for warmth. The foil's for the other thing. */}
    <circle cx={62} cy={4} r={8} fill="#FF7B54" />
    <path d="M29 46C26 20 40 8 61 8s34 13 31 38z" fill="#3FA7A0" />
    <path d="M30 34l7-7 7 7 7-7 7 7 7-7 7 7 7-7 7 7 4-4" stroke="#FFE08A" strokeWidth={4.5} />
    <path d="M34 22c17-4 36-4 52 0" stroke="#FF7B54" strokeWidth={4.5} />
    <path d="M24 53l6-12 7 5 6-7 6 6 7-7 6 7 7-6 6 6 7-6 5 7 7-4 3 12-9-3-8 5-8-5-8 5-8-5-8 5-8-5-8 5z" fill="#EDF1F4" strokeWidth={3} />
    <path d="M40 47l3 6M57 46l1 6M75 46l-2 7M89 47l-3 5" stroke="#A7B2BC" strokeWidth={2.2} />
    <circle cx={48} cy={66} r={11} fill="#FFF" strokeWidth={3.5} stroke="#6B4B2A" />
    <circle cx={73} cy={66} r={11} fill="#FFF" strokeWidth={3.5} stroke="#6B4B2A" />
    {mood === 'good' ? (
      <path d="M42 68q6-7 12 0M67 68q6-7 12 0" />
    ) : (
      <>
        <circle cx={mood === 'bad' ? 48 : 53} cy={66} r={mood === 'bad' ? 2.2 : 4} fill={INK} stroke="none" />
        <circle cx={mood === 'bad' ? 73 : 78} cy={66} r={mood === 'bad' ? 2.2 : 4} fill={INK} stroke="none" />
      </>
    )}
    <path d="M59 78q3 2 5 0" strokeWidth={2.6} />
    <path d={mood === 'good' ? 'M52 84q10 6 17-2' : mood === 'bad' ? 'M54 87q3-3 6 0t6 0' : 'M54 86q7-3 13 0'} />
    <g transform="rotate(-7 80 110)">
      <path d="M58 100h16l4-5h30v32H58z" fill="#FFC96B" />
      <path d="M64 103l8-9 6 6 9-8 5 8 11-7-1 10z" fill="#FFF" strokeWidth={2.5} />
      <path d="M58 104h50v22H58z" fill="#FFD98A" />
      <circle cx={72} cy={113} r={3} fill="#E5352B" strokeWidth={2} />
      <circle cx={98} cy={111} r={3} fill="#E5352B" strokeWidth={2} />
      <path d="M72 113q12 9 26-2" stroke="#E5352B" strokeWidth={2.2} />
    </g>
  </Ink>
);

const Mortimer: Drawing = ({ mood }) => (
  <Ink>
    <path d="M16 122c2-20 16-28 44-28s42 8 44 28z" fill="#5A5468" />
    <path d="M47 93l13 21 13-21-4-6H51z" fill="#FFF" />
    <path d="M52 99l8 5 8-5v11l-8-5-8 5z" fill="#26222E" strokeWidth={2.5} />
    <path d="M36 97l12-6 12 31M84 97l-12-6-12 31" fill="#6C657C" />
    <path d="M85 116l-3-10M82 106c-7-1-8-8-6-11 4 0 7 2 8 6 1-5 4-8 8-8 1 6-3 12-10 13z" fill="#FFF" strokeWidth={2.5} />
    <path d="M40 56c-6-2-7 12 0 13M80 56c6-2 7 12 0 13" fill="#E6DCD2" />
    {/* There's more face than there needs to be. */}
    <path d="M60 24c-14 0-20 12-20 30 0 22 7 42 20 42s20-20 20-42c0-18-6-30-20-30z" fill="#EFE7DE" />
    <path d="M43 70c4 3 5 8 5 13M77 70c-4 3-5 8-5 13" stroke="#BFB1A8" strokeWidth={3} />
    <path d="M40 44c-2 7-2 13 0 19l4-4V44zM80 44c2 7 2 13 0 19l-4-4V44z" fill="#2B2733" />
    {mood === 'bad' ? (
      <Eyes mood="bad" y={57} gap={9.5} size={0.85} />
    ) : (
      <path d={mood === 'good' ? 'M45 59q5-6 10 0M65 59q5-6 10 0' : 'M45 57q5 4 10 0M65 57q5 4 10 0'} strokeWidth={3.8} />
    )}
    <path d={mood === 'bad' ? 'M44 48l11-4M76 48l-11-4' : 'M43 47l12-3M77 47l-12-3'} stroke="#2B2733" strokeWidth={3.8} />
    <path d="M60 57c-1 6-3 11-2 13 2 1 4 1 5 0" strokeWidth={2.8} />
    <path d={mood === 'good' ? 'M52 80q8 5 16 0' : mood === 'bad' ? 'M53 83q7-5 14 0' : 'M53 81h14'} />
    {/* The ribbon arrives slightly after he does. */}
    <path d="M41 38L38-6h44l-3 44z" fill="#726A86" />
    <path d="M40 27h40l-1 11H41z" fill="#C9B8EE" />
    <path d="M80 28c8 1 13 8 11 17 5 4 5 13 0 20-3-4-9-5-11-9 3-9 3-19 0-28z" fill="#C9B8EE" />
    <path d="M26 39c8-5 20-3 34-3s26-2 34 3c-4 8-16 7-34 7s-30 1-34-7z" fill="#726A86" />
  </Ink>
);

const Altitude: Drawing = ({ mood }) => (
  <Ink>
    <path d="M8 122c2-22 18-30 52-30s50 8 52 30z" fill="#23356E" />
    <path d="M14 107l22-9M17 114l22-9M106 107l-22-9M103 114l-22-9" stroke="#FFC72E" strokeWidth={4.5} />
    <path d="M42 90c6 12 30 12 36 0l3 10c-3 9-10 14-21 14s-18-5-21-14z" fill="#FF6B4A" />
    <path d="M56 110l-7 14h17l-2-13z" fill="#FF6B4A" />
    <path d="M35 60c-7-3-8 12 1 13M85 60c7-3 8 12-1 13" fill="#E2A07C" />
    <path d="M35 44v30c0 9 9 21 17 21h16c8 0 17-12 17-21V44z" fill="#EFB08B" />
    <path d="M34 48c-2 8-1 16 1 22l6-5V46zM86 48c2 8 1 16-1 22l-6-5V46z" fill="#DADFE8" />
    <path d="M57 94q3 3 6 0" strokeWidth={2.8} />
    {/* Looking at something thirty miles off. */}
    {mood === 'bad' ? (
      <Eyes mood="bad" y={60} gap={11} size={0.9} />
    ) : (
      <>
        <path d={mood === 'good' ? 'M43 62q6-7 12 0M65 62q6-7 12 0' : 'M43 61c3-5 9-5 12 0-3 4-9 4-12 0zM65 61c3-5 9-5 12 0-3 4-9 4-12 0z'} fill={mood === 'good' ? 'none' : '#FFF'} strokeWidth={3} />
        {mood === 'calm' && (
          <g fill="#2B7BD9" stroke="none">
            <circle cx={49.5} cy={61} r={2.8} />
            <circle cx={71.5} cy={61} r={2.8} />
          </g>
        )}
        <path d="M37 60l-4-3M37 64l-5 0M83 60l4-3M83 64l5 0" stroke="#C27E58" strokeWidth={2.2} />
      </>
    )}
    <path d={mood === 'bad' ? 'M40 50l14-3M80 50l-14-3' : 'M40 52l14-1M80 52l-14-1'} stroke="#DADFE8" strokeWidth={5} />
    {mood === 'good' && <path d="M50 83h20c-1 6-4 8-10 8s-9-2-10-8z" fill="#FFF" strokeWidth={3} />}
    {mood === 'bad' && <path d="M53 88q7-4 14 0" />}
    <path d="M60 77c-8-6-19-3-24 5 9 5 19 4 24 0 5 4 15 5 24 0-5-8-16-11-24-5z" fill="#F4F6FA" />
    <path d="M55 74c-1-4 2-11 5-11s6 7 5 11c-3 3-7 3-10 0z" fill="#DE946E" strokeWidth={3} />
    <path d="M22 34C22 14 42 8 60 8s38 6 38 26l-9 8H31z" fill="#FFF" />
    <path d="M30 34c18-6 42-6 60 0v10c-18-4-42-4-60 0z" fill="#23356E" />
    <path d="M28 45c18-6 46-6 64 0 2 7-3 9-8 8-15-4-33-4-48 0-5 1-10-1-8-8z" fill="#17214A" />
    <path d="M34 48c16-4 36-4 52 0" stroke="#FFC72E" strokeWidth={2.5} />
    <circle cx={60} cy={26} r={6} fill="#FFC72E" strokeWidth={2.8} />
    <path d="M54 24c-6-5-14-6-20-4 3 6 11 9 20 8zM66 24c6-5 14-6 20-4-3 6-11 9-20 8z" fill="#FFC72E" strokeWidth={2.8} />
  </Ink>
);

const Snooze: Drawing = ({ mood }) => (
  <Ink>
    {/* A pillow, then him, then as much duvet as he could get. */}
    <path d="M6 34c-3-10 6-17 15-13 12-5 66-5 78 0 9-4 18 3 15 13 5 15 5 40 0 54 3 10-6 16-15 12H21c-9 4-18-2-15-12-5-14-5-39 0-54z" fill="#FFF" />
    <path d="M17 32c5 3 7 7 8 11M103 32c-5 3-7 7-8 11" stroke="#C9CDEB" strokeWidth={3} />
    <path d="M36 62c-7-3-8 11 1 12M84 62c7-3 8 11-1 12" fill="#F3C6A3" />
    <path d="M60 32c-17 0-25 12-25 30s10 31 25 31 25-13 25-31-8-30-25-30z" fill="#F3C6A3" />
    <path d="M33 50C32 24 48 12 66 12c22 0 38 12 42 32 1 6-2 10-6 12-3-11-9-17-17-18 1 4 2 8 2 12-17-6-37-6-54 0z" fill="#5C6BE8" />
    <path d="M47 21c3 7 3 16 1 25M66 12c4 9 5 22 4 33M88 20c-1 7-2 13-3 18M103 32c-4 2-8 5-11 8" stroke="#FFE27A" strokeWidth={5} />
    <path d="M31 47c17-7 41-7 58 0l1 9c-18-6-42-6-60 0z" fill="#FFF" />
    <circle cx={103} cy={62} r={8} fill="#FFF" />
    {mood === 'bad' ? (
      <>
        <path d="M43 66q5 4 11 0" />
        <circle cx={71} cy={65} r={5} fill="#FFF" strokeWidth={2.8} />
        <circle cx={71} cy={66.5} r={2} fill={INK} stroke="none" />
        <path d="M65 64c1-6 11-6 12 0z" fill="#E3AD88" strokeWidth={2.6} />
      </>
    ) : (
      <path d="M43 65q5.5 5 11 0M66 65q5.5 5 11 0" />
    )}
    <Cheeks y={74} gap={17} />
    <path d="M57 72q3 3 6 0" strokeWidth={2.8} />
    {mood === 'good' ? <path d="M53 80q7 6 14 0" /> : mood === 'bad' ? <path d="M54 83q6-4 12 0" /> : <ellipse cx={59} cy={82} rx={4} ry={3.5} fill="var(--maroon)" strokeWidth={2.8} />}
    {mood !== 'bad' && (
      <>
        <circle cx={75} cy={79} r={mood === 'good' ? 6 : 9} fill="#D9F3FF" opacity={0.9} strokeWidth={2.6} />
        <path d="M72 75q2-2 4-1" stroke="#FFF" strokeWidth={2.2} />
      </>
    )}
    <path d="M-6 124V101c10-9 22-3 33-8s20 5 33 0 22 5 33 0 23 0 33 8v23z" fill="#FF9EB8" />
    <path d="M-6 109c10-9 22-3 33-8s20 5 33 0 22 5 33 0 23 0 33 8" stroke="#FFF" strokeWidth={6} />
    <g fill="#FFF" stroke="none">
      <circle cx={24} cy={115} r={3} />
      <circle cx={60} cy={115} r={3} />
      <circle cx={96} cy={115} r={3} />
    </g>
  </Ink>
);

const Examiner: Drawing = ({ mood }) => (
  <Ink>
    <path d="M12 122c2-22 18-30 48-30s46 8 48 30z" fill="#7B2D43" />
    <path d="M46 91l14 16 14-16-5-6H51z" fill="#FFF" />
    <ellipse cx={60} cy={11} rx={14} ry={10} fill="#C9CBD2" />
    <path d="M49 13c6 3 16 3 22 0" stroke="#8E929E" strokeWidth={2.8} />
    <path d="M44 2l33 17" stroke="#D8282F" strokeWidth={4.5} />
    <path d="M37 60c-6-2-7 11 1 12M83 60c6-2 7 11-1 12" fill="#F5CFB4" />
    <path d="M60 24c-16 0-23 14-23 33 0 21 9 37 23 37s23-16 23-37c0-19-7-33-23-33z" fill="#F5CFB4" />
    <path d="M36 57c-4-24 6-38 24-38s28 14 24 38c-2-9-6-15-12-18-8 1-16 1-24 0-6 3-10 9-12 18z" fill="#C9CBD2" />
    <path d="M46 24c-3 4-4 8-5 13M60 20v18M74 24c3 4 4 8 5 13" stroke="#8E929E" strokeWidth={2.5} />
    {/* Looking over them, at you. */}
    {mood === 'good' ? (
      <path d="M44 58q5-4 10 0M66 58q5-4 10 0" />
    ) : (
      <Gaze y={57} gap={11} r={mood === 'bad' ? 5.5 : 5} pupil={mood === 'bad' ? 2 : 2.6} />
    )}
    <path d={mood === 'bad' ? 'M41 46l14 5M79 46l-14 5' : mood === 'good' ? 'M42 49h12M66 47q6-4 12 0' : 'M42 49l12 1M78 49l-12 1'} strokeWidth={3.5} />
    <path d="M40 65h17c0 8-4 10-8 10s-9-2-9-10zM63 65h17c0 8-5 10-9 10s-8-2-8-10zM57 66q3-2 6 0" fill="#DFF3FF" fillOpacity={0.6} strokeWidth={3} />
    <path d="M40 66c-7 5-9 14-5 24M80 66c7 5 9 14 5 24" stroke="#E0A000" strokeWidth={2.2} />
    <path d="M59 77q2 1 4 0" strokeWidth={2.6} />
    <path d={mood === 'good' ? 'M54 84q6 2 11-1' : mood === 'bad' ? 'M53 86q7-5 14 0' : 'M54 84h12'} strokeWidth={3.2} />
    <g transform="rotate(-4 60 108)">
      <rect x={30} y={94} width={60} height={40} rx={3} fill="#B9793F" />
      <path d="M35 99h50v30H35z" fill="#FFF" strokeWidth={2.5} />
      <rect x={49} y={89} width={22} height={9} rx={3} fill="#C5CDD6" strokeWidth={3} />
      <path d="M41 107l3 3 5-6M41 118l6 5M47 118l-6 5" stroke="#D8282F" strokeWidth={2.8} />
      <path d="M55 108h24M55 119h19" stroke="#9AA3B0" strokeWidth={3} />
    </g>
    <path d="M92 124l-9-21" strokeWidth={8} />
    <path d="M92 124l-9-21" stroke="#D8282F" strokeWidth={3.5} />
  </Ink>
);

const Pablo: Drawing = ({ mood }) => (
  <Ink>
    <path d="M33 34c-14 12-17 42-9 62h72c8-20 5-50-9-62z" fill="#4A2A24" />
    <path d="M8 124c0-20 16-29 52-29s52 9 52 29z" fill="#FFF7E6" />
    <path d="M44 92c-6 5-5 12 1 13-3 6 2 11 8 9 1 6 12 6 14 0 6 2 11-3 8-9 6-1 7-8 1-13-9 8-23 8-32 0z" fill="#FFF" />
    <path d="M52 101v8M60 103v9M68 101v8" stroke="#D9C9A8" strokeWidth={2.5} />
    <path d="M60 26c-17 0-24 13-24 33s10 35 24 35 24-15 24-35-7-33-24-33z" fill="#E3AF86" />
    <path d="M60 20c-18-5-34 6-32 27 1 8 4 15 8 20 0-10 4-20 13-26 8-1 14-5 17-10 4 11 13 14 17 26 0 4 1 7 1 10 5-6 8-14 8-22 0-20-15-30-32-25z" fill="#5C362D" />
    <path d="M55 23c-10 3-16 10-18 19M68 24c8 3 13 10 15 18" stroke="#8C5A48" strokeWidth={2.8} />
    {mood === 'good' ? (
      <path d="M43 62q6 5 12 0M65 62q6 5 12 0" />
    ) : (
      <>
        <Gaze y={61} gap={11} r={6.5} pupil={4} look={[mood === 'bad' ? 0 : 1, mood === 'bad' ? 0.5 : -0.5]} lid={mood === 'bad' ? 0 : 0.3} skin="#CF9A70" />
        <circle cx={51.5} cy={60} r={1.4} fill="#FFF" stroke="none" />
        <circle cx={73.5} cy={60} r={1.4} fill="#FFF" stroke="none" />
      </>
    )}
    {mood === 'bad' && <path d="M43 69c-4 6-4 9 0 9s4-3 0-9z" fill="#6FD4FF" strokeWidth={2.2} />}
    <path d={mood === 'calm' ? 'M41 50q6-4 13 0M66 50q7-4 13 0' : 'M41 51l13-6M79 51l-13-6'} stroke="#4A2A24" strokeWidth={3.8} />
    <path d="M60 60c-1 5-3 9-2 11 1 2 4 2 5 0" strokeWidth={2.8} />
    <path d="M50 79c3-3 7-3 10-1 3-2 7-2 10 1" stroke="#4A2A24" strokeWidth={3.5} />
    {mood === 'good' ? <path d="M53 82q7 6 14 0z" fill="var(--maroon)" strokeWidth={3} /> : <path d={mood === 'bad' ? 'M55 86q5-4 10 0' : 'M54 84q6 3 12 0'} strokeWidth={3} />}
    <path d="M57 90h6l-3 8z" fill="#4A2A24" strokeWidth={2} />
    <path d="M41 73q3-2 6 0" stroke="#3E57C9" strokeWidth={4} />
    {/* It isn't for writing with. It's for being seen to have. */}
    <path d="M84 62C82 36 92 16 112 4c4 20-6 42-24 54z" fill="#FFF" />
    <path d="M82 68c4-22 12-42 26-58M91 47l-4-7M96 37l-5-6M93 48l9-3M98 38l9-4" strokeWidth={2.4} />
  </Ink>
);

export const TOWN_ART = {
  cardboard: Cardboard,
  vito: Vito,
  stavros: Stavros,
  missBehave: MissBehave,
  alex: Alex,
  teddy: Teddy,
  roxie: Roxie,
  tanaka: Tanaka,
  priya: Priya,
  kenji: Kenji,
  singh: Singh,
  jiyoon: Jiyoon,
  influencer: Influencer,
  cassandra: Cassandra,
  mortimer: Mortimer,
  altitude: Altitude,
  snooze: Snooze,
  examiner: Examiner,
  pablo: Pablo,
} as const;
