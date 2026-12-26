import { Cheeks, type Drawing, Eyes, INK, Ink, Mouth, Puff } from '../kit.tsx';

/** Champions, warriors, and anybody who thinks a road is something to beat. */

const Zip: Drawing = ({ mood }) => (
  <Ink>
    {/* A streaked tenrec, crest and all. The shoes are a choice. */}
    <path d="M4 124l6-15-8-7 13-5-3-13 14 2 2-13 14 7 6 44z" fill="#2B2533" />
    <path d="M14 124c-2-22 14-36 38-36s40 12 42 36z" fill="#2B2533" />
    <path d="M30 124c-1-12 3-22 12-28M52 124c-1-12 0-22 4-30" stroke="#FFF3B8" strokeWidth={6} />
    <path d="M44 46L20 60l8-15-22 3 17-13L4 25l22 1L18 8l20 10L42-4l13 17L70-2l2 20z" fill="#FFE04D" />
    <path d="M38 30L24 20M36 40l-18-3M50 24L45 9M63 24l4-13" stroke="#E08A00" strokeWidth={3} />
    <path d="M34 40c-8-8-20-2-17 8 2 7 11 9 17 4z" fill="#F7A6A0" />
    <path d="M54 22c-20 0-31 14-31 32 0 20 13 34 32 34 12 0 18-5 26-10 8-4 19-3 25-8 4-4 3-10-3-11-9-2-13-6-17-15-5-13-14-22-32-22z" fill="#2B2533" />
    <path d="M57 23c4 12 9 20 17 28 7 6 16 8 26 9" stroke="#FFE04D" strokeWidth={7} strokeLinecap="butt" />
    <path d="M25 57c5 11 14 19 28 22" stroke="#FFE04D" strokeWidth={6} />
    <ellipse cx={105} cy={64} rx={7} ry={6} fill="#FF7F92" />
    <circle cx={50} cy={50} r={mood === 'bad' ? 12 : 11} fill="#FFF" />
    <circle cx={77} cy={49} r={mood === 'bad' ? 10 : 9} fill="#FFF" />
    {mood === 'good' ? (
      <path d="M43 52q7-9 14 0M71 51q6-8 12 0" />
    ) : (
      <>
        <circle cx={mood === 'bad' ? 50 : 54} cy={50} r={mood === 'bad' ? 2.4 : 4.6} fill={INK} stroke="none" />
        <circle cx={mood === 'bad' ? 77 : 80.5} cy={49} r={mood === 'bad' ? 2.2 : 4.2} fill={INK} stroke="none" />
      </>
    )}
    <path d="M88 70l13 5M86 74l10 7M91 68l14 1" stroke="#FFF3B8" strokeWidth={1.8} />
    {mood === 'good' ? (
      <path d="M62 76c8 3 18 1 27-5 0 9-7 15-15 15-7 0-11-4-12-10z" fill="#FF7F92" stroke="#FFF3B8" strokeWidth={2.8} />
    ) : (
      <path d={mood === 'bad' ? 'M66 81q6-7 11-2t10-4' : 'M65 78q12 4 23-5'} stroke="#FFF3B8" strokeWidth={3} />
    )}
    <g transform="translate(0 2)">
      <path d="M58 98l16-3 8 9 19 4c9 2 13 7 12 14H56c-2-8-2-16 2-24z" fill="#5CF2B8" />
      <path d="M54 117h60c0 5-1 8-3 10H56c-2-3-3-6-2-10z" fill="#FFF" />
      <path d="M76 103l-7 5M82 107l-7 5M90 109l-6 5" stroke="#FFF" strokeWidth={3.5} />
      <path d="M61 104l6 11" stroke="#FF5A7A" strokeWidth={4} />
    </g>
  </Ink>
);

const Xandria: Drawing = ({ mood }) => (
  <Ink>
    <path d="M98 122L108 20" strokeWidth={10} />
    <path d="M98 122L108 20" stroke="#8A5530" strokeWidth={4.5} />
    <path d="M104 14c10-6 20-4 26 4-2 14-10 24-24 28-6-8-8-22-2-32z" fill="#E8EEF2" />
    <path d="M112 38c8-4 13-10 16-19" stroke="#A9B6C0" strokeWidth={3} />
    {/* Tied up out of the way of the axe. */}
    <path d="M50 22C36 12 34-4 52-6c14-8 36-4 44 8 12 14 8 40 2 56-3-6-4-10-4-15-3 6-6 9-10 12 1-8 0-14-3-18-7-10-19-12-31-15z" fill="#C6361F" />
    <path d="M62 2c12 4 22 14 26 30M76-2c10 7 17 19 19 34M54 8c8 2 14 6 18 12" stroke="#F2784B" strokeWidth={3} />
    <path d="M12 124c1-20 17-30 48-30s46 10 48 30z" fill="#7A3B1E" />
    <path d="M36 94l24 14 24-14 4 30H32z" fill="#F2C879" />
    <path d="M60 108v16M44 104c2 8 2 13 0 20M76 104c-2 8-2 13 0 20" stroke="#B87A22" strokeWidth={2.8} />
    <path d="M50 82h20v14l-10 10-10-10z" fill="#7A472C" />
    {/* It's off a lorry. She won it. */}
    <circle cx={22} cy={104} r={19} fill="#DCE3E8" />
    <circle cx={22} cy={104} r={11} fill="#F2C879" strokeWidth={2.8} />
    {[0, 60, 120, 180, 240, 300].map((turn) => (
      <circle key={turn} cx={22} cy={89.5} r={2} fill={INK} stroke="none" transform={`rotate(${turn} 22 104)`} />
    ))}
    <path d="M60 24c-18 0-25 13-25 32s11 35 25 35 25-16 25-35-7-32-25-32z" fill="#8F5636" />
    <path d="M36 52c-2-18 6-31 24-31s26 13 24 31c-3-7-6-12-10-15-9 2-19 2-28 0-4 3-7 8-10 15z" fill="#C6361F" />
    <path d="M34 42l14 4 12-9 12 9 14-4-2 11-15 3-9-5-9 5-15-3z" fill="#F2C879" />
    <circle cx={60} cy={45} r={3.5} fill="#2DE2C9" strokeWidth={2.2} />
    <path d="M36 62c8-4 16-3 24 0 8-3 16-4 24 0l-1 8c-8-3-16-2-23 0-7-2-15-3-23 0z" fill="#2DE2C9" strokeWidth={2.2} />
    {mood === 'good' ? (
      <path d="M43 66q6-7 12 0M65 66q6-7 12 0" />
    ) : (
      <>
        <circle cx={49} cy={65} r={5} fill="#FFF" strokeWidth={2.6} />
        <circle cx={71} cy={65} r={5} fill="#FFF" strokeWidth={2.6} />
        <circle cx={49} cy={65} r={mood === 'bad' ? 2 : 2.8} fill={INK} stroke="none" />
        <circle cx={71} cy={65} r={mood === 'bad' ? 2 : 2.8} fill={INK} stroke="none" />
        <path d={mood === 'bad' ? 'M40 54l15 7M80 54l-15 7' : 'M41 57l14 2M79 57l-14 2'} strokeWidth={4} />
      </>
    )}
    <path d="M57 74q3 3 6 0" strokeWidth={2.8} />
    {mood === 'bad' ? (
      <path d="M48 79h24c1 8-4 10-12 10s-13-2-12-10z" fill="#FFF" />
    ) : mood === 'good' ? (
      <Mouth mood="good" y={80} w={18} />
    ) : (
      <path d="M51 82q10 4 18-2" strokeWidth={3.8} />
    )}
    <path d="M36 78c-4 8-4 16-1 24M84 78c4 8 4 16 1 24" strokeWidth={9} />
    <path d="M36 78c-4 8-4 16-1 24M84 78c4 8 4 16 1 24" stroke="#C6361F" strokeWidth={4.5} />
    <path d="M32 95h7M81 95h7" stroke="#F2C879" strokeWidth={4} />
  </Ink>
);

const Maximus: Drawing = ({ mood }) => (
  <Ink>
    {/* It's a broom. The other one's at the cleaner's. */}
    <path d="M20 34C16 8 34-8 60-8s44 16 40 42l-10-2c1-14-10-24-30-24S29 18 30 32z" fill="#1FB6C9" />
    <path d="M22 20l9 4M29 7l8 8M41-2l5 10M55-6l1 11M69-5l-2 11M83 1l-6 9M93 11l-8 7M98 23l-9 3" stroke="#0B7F92" strokeWidth={3} />
    <path d="M4 124c0-20 18-30 56-30s56 10 56 30z" fill="#D9A93F" />
    <path d="M12 110c10-6 18-8 26-9M8 119c12-6 24-8 34-8M108 110c-10-6-18-8-26-9M112 119c-12-6-24-8-34-8" stroke="#9C6F14" strokeWidth={3} />
    <path d="M38 94c6 9 38 9 44 0l4 14c-10 12-42 12-52 0z" fill="#FFF" />
    <path d="M46 104l14 8 14-8" stroke="#D9D2C6" strokeWidth={3} />
    <path d="M38 48h44v26c0 10-8 20-14 20H52c-6 0-14-10-14-20z" fill="#D79A72" />
    <path d="M27 56C23 28 36 12 60 12s37 16 33 44l-7 3c-1-6-3-10-6-12-13-3-27-3-40 0-3 2-5 6-6 12z" fill="#F0C75E" />
    <path d="M54 13c-1 9-1 20 1 32h10c2-12 2-23 1-32z" fill="#FFE59A" />
    <path d="M29 42c20-7 42-7 62 0" stroke="#9C6F14" strokeWidth={3} />
    {/* Cheek guards, standard issue. */}
    <path d="M33 54c4 6 8 10 8 18 0 8 4 14 8 20-10-1-18-12-19-24-1-6 0-11 3-14zM87 54c-4 6-8 10-8 18 0 8-4 14-8 20 10-1 18-12 19-24 1-6 0-11-3-14z" fill="#F0C75E" />
    {mood === 'good' ? (
      <path d="M45 62q5-6 10 0M65 62q5-6 10 0" />
    ) : (
      <Eyes mood={mood} y={61} gap={10} size={0.85} />
    )}
    <path d={mood === 'bad' ? 'M43 51l13 5M77 51l-13 5' : 'M43 53l13 1M77 53l-13 1'} stroke="#5B3522" strokeWidth={5} />
    <path d="M60 58v12q-3 3-5 1M60 70q3 2 5 1" strokeWidth={2.8} />
    <path d="M69 68l6 8M74 67l-4 9" stroke="#A8623F" strokeWidth={2.4} />
    {mood === 'good' ? <path d="M51 79h18c-1 6-4 8-9 8s-8-2-9-8z" fill="#FFF" /> : <path d={mood === 'bad' ? 'M51 84q9-6 18 0' : 'M52 81h16'} strokeWidth={3.8} />}
    <path d="M57 90h6" strokeWidth={2.8} />
  </Ink>
);

const Chronos: Drawing = ({ mood }) => (
  <Ink>
    {/* She's packed for several centuries. */}
    <path d="M10 124c0-22 18-31 50-31s50 9 50 31z" fill="#F6EFD9" />
    <path d="M30 124l4-34 26 24 26-24 4 34z" fill="#2E9E8F" />
    <path d="M34 90L26 70l24 18 10 12 10-12 24-18-8 20-26 24z" fill="#F6EFD9" />
    <path d="M26 58c-4 12-3 22 2 32h64c5-10 6-20 2-32z" fill="#2A2140" />
    <path d="M60 28c-17 0-24 13-24 32s10 33 24 33 24-14 24-33-7-32-24-32z" fill="#F1C3A0" />
    <path d="M26 82C16 44 30 10 60 10s44 34 34 72c-5 1-10 0-13-2 3-12 3-22-1-32-9 0-17-3-23-9-4 6-10 10-17 12-3 10-3 19-1 29-3 2-8 3-13 2z" fill="#2A2140" />
    <path d="M58 11c-9 7-13 16-13 34 5-2 9-5 12-10 1-10 4-17 10-22-3-2-6-2-9-2z" fill="#E9EEF5" />
    <path d="M34 48c-3 9-3 18-2 26M88 48c3 9 3 18 1 26" stroke="#5D5090" strokeWidth={3} />
    {mood === 'good' ? <path d="M42 63q6-7 12 0" /> : <circle cx={48} cy={62} r={6} fill="#FFF" strokeWidth={2.8} />}
    {mood !== 'good' && <circle cx={mood === 'bad' ? 48 : 49.5} cy={62} r={mood === 'bad' ? 2.2 : 3} fill={INK} stroke="none" />}
    <path d={mood === 'bad' ? 'M40 53l13-4' : 'M41 51q6-4 12-1'} strokeWidth={3.5} />
    {/* It's always right somewhere. */}
    <path d="M83 58l11-7" strokeWidth={7} />
    <path d="M83 58l11-7" stroke="#D99A2B" strokeWidth={3} />
    <circle cx={73} cy={62} r={14} fill="#D99A2B" />
    <circle cx={73} cy={62} r={9.5} fill="#FFF9E6" strokeWidth={2.5} />
    <path d="M73 54.5v2M73 67.5v2M65.5 62h2M78.5 62h2" strokeWidth={2} />
    <path d={mood === 'bad' ? 'M73 62l-5-4M73 62l3 5' : mood === 'good' ? 'M73 62l-4-3M73 62l5-4' : 'M73 62v-6M73 62l4 2'} strokeWidth={2.6} />
    <path d="M57 73q3 3 6 0" strokeWidth={2.8} />
    <Mouth mood={mood} x={58} y={82} w={14} />
    {/* One for each time zone, and one that goes backwards. */}
    <g strokeWidth={2.6}>
      <path d="M80 124l8-22 14 5-6 17z" fill="#F1C3A0" />
      <circle cx={95} cy={104} r={7} fill="#FF6F59" />
      <circle cx={95} cy={104} r={3.8} fill="#FFF" strokeWidth={1.8} />
      <circle cx={90} cy={117} r={7} fill="#4DC6F0" />
      <circle cx={90} cy={117} r={3.8} fill="#FFF" strokeWidth={1.8} />
    </g>
  </Ink>
);

/** Fifty years into the lap of honour: the gold helmet, the garland, the cup and a moustache with its own points. */
const Rex: Drawing = ({ mood }) => (
  <Ink>
    {/* The rocket's still going. */}
    <path d="M60 14C62-2 84-6 120 2c-14 2-17 7-10 10-9 1-13 3-9 9-12-3-23-1-30 8z" fill="#FF6F59" />
    <path d="M70 13c8-9 20-10 33-8-10 3-13 7-10 10-8 0-13 2-17 6z" fill="#FFE04D" stroke="none" />
    {/* And the scarf. */}
    <path d="M34 94C16 92 16 78-4 82c6 6 6 10 0 16 14-3 18 10 36 6z" fill="#FFF" />
    <path d="M8 85q10 2 14 10" stroke="#FF6F59" strokeWidth={4} />
    <path d="M10 124c0-22 18-31 50-31s50 9 50 31z" fill="#FF6F59" />
    <path d="M30 98q-8 8-9 26M90 98q8 8 9 26" stroke="#FFF" strokeWidth={5} />
    <path d="M38 90c6 14 38 14 44 0l5 9c-9 14-45 14-54 0z" fill="#FFF" />
    <path d="M60 28c-18 0-26 13-26 31 0 22 11 36 26 36s26-14 26-36c0-18-8-31-26-31z" fill="#F6C39B" />
    {/* Sideburns, 1974, never revised. */}
    <path d="M35 52l9 2q-1 14 6 26-12-3-15-18zM85 52l-9 2q1 14-6 26 12-3 15-18z" fill="#D98E2B" strokeWidth={2.6} />
    {mood === 'bad' ? (
      <Eyes mood="bad" y={59} gap={11} size={0.9} />
    ) : (
      <>
        <path d="M43 60q6-7 12 0" />
        {mood === 'good' ? <path d="M65 60q6-7 12 0" /> : <path d="M65 59h12M66 59l-2 4M76 59l2 4" />}
      </>
    )}
    <path d={mood === 'bad' ? 'M40 50l14-4M80 50l-14-4' : 'M40 50q7-7 15-3M80 50q-8-6-15-1'} stroke="#D98E2B" strokeWidth={5} />
    {/* All of the teeth he's still got, and one that's gold. */}
    {mood === 'bad' ? (
      <path d="M50 85h20v7H50z" fill="#FFF" />
    ) : (
      <>
        <path d="M45 80q15 5 30 0c0 11-6 16-15 16s-15-5-15-16z" fill="#FFF" />
        <path d="M63 84h6v6h-6z" fill="#FFC72E" strokeWidth={1.8} />
      </>
    )}
    <path d="M58 64q-4 7 3 8" strokeWidth={2.8} />
    <g transform="translate(0 14) scale(1 0.8)">
      <path
        d={
          mood === 'bad'
            ? 'M60 73c-8-4-18-1-22 8-3 7-10 9-16 5 2 11 16 13 24 5 5-4 10-6 14-6s9 2 14 6c8 8 22 6 24-5-6 4-13 2-16-5-4-9-14-12-22-8z'
            : 'M60 73c-9-6-20-2-25 5-4 5-12 4-14-6-8 10-2 21 11 20 12 0 20-6 28-11 8 5 16 11 28 11 13 1 19-10 11-20-2 10-10 11-14 6-5-7-16-11-25-5z'
        }
        fill="#F2A93B"
      />
      <path d="M45 80q6-4 12-3M63 77q6-1 12 3" stroke="#FFDC8A" strokeWidth={2.4} />
    </g>
    <Cheeks y={71} gap={21} />
    {/* The champion's helmet. He had it dipped. */}
    <path d="M27 57C20 24 36 9 60 9s40 15 33 48l-9 3c0-10-2-16-7-20-11-4-23-4-34 0-5 4-7 10-7 20z" fill="#FFC72E" />
    <path d="M52 9h16l-1 28H53z" fill="#FFF" />
    <path d="M57 9h6v28h-6z" fill="#E5281E" stroke="none" />
    <path d="M33 30q3-12 14-16" stroke="#FFF3BF" strokeWidth={4} />
    {/* Goggles up, so you can see it's him. */}
    <g fill="#5B3FA8" stroke="#240A12" strokeWidth={3}>
      <rect x={33} y={28} width={23} height={14} rx={7} />
      <rect x={64} y={28} width={23} height={14} rx={7} />
    </g>
    <path d="M56 33h8M39 33l7-1M70 33l7-1" stroke="#C3B1FF" strokeWidth={3} />
    {/* The garland. It was fresh at the time. */}
    <g fill="#2E8B3E" strokeWidth={2.4}>
      {[[20, 103, -60], [27, 112, -40], [37, 118, -20], [49, 121, -5], [71, 121, 5], [83, 118, 20]].map(([x = 0, y = 0, turn = 0]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <path d="M-9 0q7-9 16-3-6 9-16 3z" />
          <path d="M-4 3q9-3 13 6-10 4-13-6z" />
        </g>
      ))}
    </g>
    <path d="M55 116l-7 10 7-2 3 5 4-12zM65 116l7 10-7-2-3 5-4-12z" fill="#E5281E" strokeWidth={2.4} />
    <circle cx={60} cy={115} r={9} fill="#E5281E" />
    <path d="M58 112l3-2v10" stroke="#FFF" strokeWidth={2.8} />
    {/* The cup, held where the public can see it. */}
    <g transform="translate(100 82) rotate(10)">
      <path d="M-10-6q-10 0-8 9t12 8M10-6q10 0 8 9T6 11" stroke="#240A12" strokeWidth={6} />
      <path d="M-10-6q-10 0-8 9t12 8M10-6q10 0 8 9T6 11" stroke="#FFC72E" strokeWidth={2.4} />
      <path d="M-12-12h24q0 24-12 27-12-3-12-27z" fill="#FFC72E" />
      <path d="M-3 15h6v8h-6zM-9 23H9v7H-9z" fill="#FFC72E" />
      <path d="M-7-7q0 11 4 16" stroke="#FFF3BF" strokeWidth={3} />
      <path d="M-13 22q-5 4-2 10l12 1 3-9z" fill="#F6C39B" />
    </g>
    {mood !== 'bad' && <path d="M93 52l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#FFF" strokeWidth={2} />}
  </Ink>
);

/** She's already left, mostly. What's behind her is still arriving. */
const Blur: Drawing = ({ mood }) => {
  const shape = 'M60 24c-19 0-27 14-27 33 0 21 12 37 27 37s27-16 27-37c0-19-8-33-27-33z';
  return (
    <Ink>
      <g stroke="none">
        <path d={shape} fill="#FFE0C2" opacity={0.35} transform="translate(-30 0)" />
        <path d={shape} fill="#2DE2E6" opacity={0.55} transform="translate(-19 0)" />
        <path d="M-10 124c0-20 14-30 40-30v30z" fill="#2DE2E6" opacity={0.5} />
      </g>
      <path d="M14 122c2-20 16-29 46-29s46 9 48 29z" fill="#12A5AD" />
      <path d="M-4 104h26M-8 112h22M2 119h16" stroke="#FFF" strokeWidth={3.5} />
      <path d="M44 92l16 16 16-16 8 5-24 23-24-23z" fill="#FFD6A5" />
      <g fill="#FFF" strokeWidth={2.5}>
        <circle cx={48} cy={114} r={4.5} />
        <circle cx={61} cy={114} r={4.5} />
        <circle cx={74} cy={114} r={4.5} />
      </g>
      <path d={shape} fill="#F3BE97" transform="translate(2 0)" />
      <path d="M89 58C93 28 80 10 58 10c-14 0-24 4-34 1 4 5 7 7 12 8-12 3-24 1-38-5 6 9 16 14 27 14-10 4-20 5-31 2 9 8 20 10 31 8-5 5-12 8-20 9 12 5 24 4 34-2l2-2c7-1 14-4 19-9 11 5 22 9 29 24z" fill="#FF8A3D" />
      <path d="M30 20c12 1 24-1 34-3M24 34c10 0 20-3 28-8M78 22c4 4 6 9 7 15" stroke="#FFD08A" strokeWidth={3} />
      {/* The mask came with the job. */}
      <path d="M34 54c10-5 19-3 28 2 9-5 18-7 27-3 1 10-3 18-12 18-7 0-11-4-15-8-4 4-9 8-16 8-9 0-13-8-12-17z" fill="#12A5AD" />
      {mood === 'good' ? (
        <path d="M43 62q6-7 12 0M69 62q6-7 12 0" stroke="#FFF" strokeWidth={4} />
      ) : (
        <>
          <ellipse cx={49} cy={61} rx={6.5} ry={mood === 'bad' ? 6.5 : 5} fill="#FFF" strokeWidth={2.6} />
          <ellipse cx={75} cy={61} rx={6.5} ry={mood === 'bad' ? 6.5 : 5} fill="#FFF" strokeWidth={2.6} />
          <circle cx={mood === 'bad' ? 49 : 51.5} cy={61} r={mood === 'bad' ? 2 : 2.8} fill={INK} stroke="none" />
          <circle cx={mood === 'bad' ? 75 : 77.5} cy={61} r={mood === 'bad' ? 2 : 2.8} fill={INK} stroke="none" />
        </>
      )}
      <path d="M60 74q3 2 5 0" strokeWidth={2.8} />
      <Mouth mood={mood} x={62} y={82} w={14} />
    </Ink>
  );
};

const Momentum: Drawing = ({ mood }) => (
  <Ink>
    {/* Mostly bird. The rest's leg. */}
    <path d="M2 44l26-9 6 26-24 12z" fill="#A8402F" />
    <path d="M8 49l22-9M10 58l22-8M12 66l20-8" stroke="#E2725B" strokeWidth={3.5} />
    <path d="M36 88c-9 12-13 22-15 36M62 94c-3 10-3 20 1 30" strokeWidth={11} />
    <path d="M36 88c-9 12-13 22-15 36M62 94c-3 10-3 20 1 30" stroke="#7A4DE0" strokeWidth={5} />
    <path d="M25 108l7 3M59 110h8" strokeWidth={3} />
    <path d="M58 24c-24 0-36 16-36 36s14 37 38 37 37-15 37-36-14-37-39-37z" fill="#E2725B" />
    <path d="M36 74c8 16 40 17 50 1-2 13-12 21-26 21S38 88 36 74z" fill="#FFD9BD" stroke="none" />
    <path d="M58 72c-4 14-16 22-34 22 4-3 6-6 7-9-6 0-11-1-15-4 6-1 10-3 13-6 8-8 20-10 29-3z" fill="#B9503C" />
    <path d="M49 77c-4 5-8 8-14 10M42 73c-4 3-8 5-13 6" stroke="#8E3527" strokeWidth={2.8} />
    <path d="M60 26C48 12 32 6 14 10c8 3 13 6 17 10-10-1-18 0-26 5 12 1 22 4 30 11z" fill="#A8402F" />
    <path d="M58 24c-22 0-32 12-35 28 22-8 48-8 72 0-3-17-15-28-37-28z" fill="#FFF" />
    <path d="M52 24c-2 8-3 15-2 22h15c1-7 0-14-2-22z" fill="#B48CFF" />
    <path d="M25 50c20-7 48-7 68 0" strokeWidth={4} />
    <circle cx={57} cy={60} r={9.5} fill="#FFF" />
    <circle cx={79} cy={60} r={8.5} fill="#FFF" />
    {mood === 'good' ? (
      <path d="M51 62q6-7 12 0M74 62q5-6 10 0" />
    ) : (
      <>
        <circle cx={mood === 'bad' ? 57 : 61} cy={60} r={mood === 'bad' ? 2.2 : 4} fill={INK} stroke="none" />
        <circle cx={mood === 'bad' ? 79 : 82} cy={60} r={mood === 'bad' ? 2 : 3.6} fill={INK} stroke="none" />
        {mood === 'calm' && <path d="M46 56l20 4M89 55l-16 4" strokeWidth={4} />}
      </>
    )}
    <path d={mood === 'calm' ? 'M70 68c12-4 26-1 36 6-12 4-26 6-36 3-3-3-3-6 0-9z' : 'M70 67c12-6 26-4 37 2-8 3-18 5-26 5 8 1 14 4 18 10-12 1-22-2-29-7-3-3-3-7 0-10z'} fill="#FFC23D" />
    {mood === 'calm' && <path d="M71 73c12 2 23 2 34 1" strokeWidth={2.6} />}
    <rect x={28} y={55} width={17} height={8} rx={3.5} fill="#FFE0BD" strokeWidth={2.6} transform="rotate(24 36 59)" />
    <path d="M35 57.5l3.5 1.5M34 60.5l3.5 1.5" strokeWidth={1.8} />
  </Ink>
);

/** Her hair knows how much she's got left. */
const Voltage: Drawing = ({ mood, forms }) => {
  const hot = forms.includes('overloaded');
  const on = hot || forms.includes('charged');
  return (
    <Ink>
      {on && (
        <path
          d="M8 60l10-6-4-10 12 2 0-14 10 8M112 60l-10-6 4-10-12 2 0-14-10 8"
          stroke={hot ? '#FFFFFF' : '#FFF04A'}
          strokeWidth={4}
        />
      )}
      <path d="M8 124c0-22 18-31 52-31s52 9 52 31z" fill="#12A594" />
      <path d="M24 100l6 24M96 100l-6 24" stroke="#FFF04A" strokeWidth={6} />
      <path d="M34 92c8 9 44 9 52 0l4 10c-12 12-48 12-60 0z" fill="#3B2F66" />
      <path d="M38 98l6 6M50 102l5 6M65 103l5 5M78 99l5 5" stroke="#FFF04A" strokeWidth={3.5} />
      {hot ? (
        <path d="M34 60L8 52l18-6L4 31l24 1L13 9l23 11L35 0l16 13L60-4l9 17L85 0l-1 20 23-11-15 23 24-1-22 15 18 6-26 8c-8-20-44-20-52 0z" fill="#FFFBD0" />
      ) : on ? (
        <path d="M33 60L16 50l14-5L14 29l20 2L27 9l19 11L51 0l9 15L69 0l5 20L93 9l-7 22 20-2-16 16 14 5-17 10c-8-20-46-20-54 0z" fill="#FFF04A" />
      ) : (
        <path d="M31 66c-6-14-4-34 8-42-2-6 2-10 8-9 6-8 20-8 26 0 6-2 11 2 9 9 11 8 13 28 7 42-4-4-6-9-7-14-12-6-32-6-44 0-1 5-3 10-7 14z" fill="#FFF04A" />
      )}
      {on ? (
        <path d="M60 32V6M46 34L36 14M74 34l10-20M36 42L20 32M84 42l16-10" stroke={hot ? '#FFE04D' : '#E0B100'} strokeWidth={3} />
      ) : (
        <path d="M50 22c-3 5-5 11-5 18M61 20v18M72 22c3 5 5 11 4 18" stroke="#E0B100" strokeWidth={3} />
      )}
      <path d="M36 64c-7-3-8 11 1 12M84 64c7-3 8 11-1 12" fill="#C98A64" />
      <path d="M60 38c-17 0-24 10-24 26s10 31 24 31 24-15 24-31-7-26-24-26z" fill="#D89B73" />
      <path d="M34 48c17-5 35-5 52 0" strokeWidth={9} />
      <path d="M34 48c17-5 35-5 52 0" stroke="#3B2F66" strokeWidth={5} />
      <circle cx={48} cy={47} r={8.5} fill={hot ? '#FFFFFF' : on ? '#FFF9A8' : '#8FE3FF'} />
      <circle cx={72} cy={47} r={8.5} fill={hot ? '#FFFFFF' : on ? '#FFF9A8' : '#8FE3FF'} />
      <path d="M44 45l4-3M68 45l4-3" stroke="#FFF" strokeWidth={2.6} />
      {hot && mood !== 'good' ? (
        <g fill="#FFFFFF" strokeWidth={2.8}>
          <circle cx={49} cy={66} r={7} />
          <circle cx={71} cy={66} r={7} />
          <path d="M51 61l-4 6h5l-3 5M73 61l-4 6h5l-3 5" stroke="#5B4BFF" strokeWidth={2.6} fill="none" />
        </g>
      ) : (
        <Eyes mood={mood} y={66} gap={11} size={0.95} />
      )}
      <path d="M57 75q3 3 6 0" strokeWidth={2.8} />
      {mood === 'bad' ? <Mouth mood="bad" y={85} /> : on ? <Mouth mood="good" y={82} w={hot ? 20 : 16} /> : <Mouth mood={mood} y={mood === 'good' ? 82 : 84} w={14} />}
      {hot && (
        <g fill="#4A3440" stroke="none" opacity={0.55}>
          <ellipse cx={40} cy={78} rx={5} ry={3} />
          <ellipse cx={80} cy={74} rx={4} ry={5} />
        </g>
      )}
      <path d="M98 124c-3-10-1-19 6-24l12 5v19z" fill="#FF5E7A" />
      <path d="M100 108h16" stroke="#FFF" strokeWidth={4} />
    </Ink>
  );
};

const Flashstep: Drawing = ({ mood }) => (
  <Ink>
    {/* What he left where he was. */}
    <Puff fill="#F1F5F8" width={3} dots={[[12, 92, 12], [26, 104, 13], [8, 112, 12], [108, 92, 12], [94, 104, 13], [112, 112, 12]]} />
    <path d="M18 124c1-22 16-32 42-32s41 10 42 32z" fill="#2C3A4C" />
    <path d="M28 104l3 20M92 104l-3 20" stroke="#A9F0D1" strokeWidth={5} />
    <path d="M36 58c-12-6-15 16 0 18M84 58c12-6 15 16 0 18" fill="#E5B594" />
    <path d="M31 65l3 5M89 65l-3 5" strokeWidth={2.5} />
    <path d="M60 18c-20 0-26 16-26 38 0 22 10 38 26 38s26-16 26-38c0-22-6-38-26-38z" fill="#E5B594" />
    <path d="M52 30q8-3 16 0M50 36q10-3 20 0" stroke="#C08D6B" strokeWidth={2.4} />
    <Puff fill="#F1F5F8" width={3} dots={[[33, 48, 6], [32, 57, 6], [87, 48, 6], [88, 57, 6]]} />
    {/* It's a tracksuit. It zips up a long way. */}
    <path d="M30 74c12 7 48 7 60 0l4 24c-10 12-58 12-68 0z" fill="#3E5068" />
    <path d="M60 79v45" stroke="#A9F0D1" strokeWidth={4} strokeDasharray="1 5" />
    <path d="M56 80h8v8h-8z" fill="#E9EEF2" strokeWidth={2.5} />
    <path d="M31 80c12 7 46 7 58 0" stroke="#A9F0D1" strokeWidth={3} />
    {mood === 'bad' ? (
      <>
        <circle cx={49} cy={61} r={6} fill="#FFF" strokeWidth={2.8} />
        <circle cx={49} cy={61} r={2} fill={INK} stroke="none" />
        <path d="M65 58l9 4-9 4" />
      </>
    ) : (
      <path d={mood === 'good' ? 'M43 63q6-7 12 0M65 63q6-7 12 0' : 'M43 61h12M65 61h12'} strokeWidth={4.2} />
    )}
    <path d={mood === 'bad' ? 'M53 50C44 46 34 46 22 40M67 50c9-4 19-4 31-10' : 'M54 53C44 44 34 48 24 62M66 53c10-9 20-5 30 9'} strokeWidth={8} />
    <path d={mood === 'bad' ? 'M53 50C44 46 34 46 22 40M67 50c9-4 19-4 31-10' : 'M54 53C44 44 34 48 24 62M66 53c10-9 20-5 30 9'} stroke="#F1F5F8" strokeWidth={4} />
    <path d="M60 60c-1 5-3 8-2 10q3 2 5 0" strokeWidth={2.8} />
    {mood === 'good' && <Cheeks y={70} gap={19} />}
  </Ink>
);

export const LEGENDS_ART = {
  zip: Zip,
  xandria: Xandria,
  maximus: Maximus,
  chronos: Chronos,
  rex: Rex,
  blur: Blur,
  momentum: Momentum,
  voltage: Voltage,
  flashstep: Flashstep,
} as const;
