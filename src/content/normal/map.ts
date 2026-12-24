import type { Plan } from '../../game/city.ts';

/** Meterborough. A ring road, a river, and somewhere in the middle of it a street with a tunnel nobody trusts. */
export const NORMAL: Plan = {
  id: 'normal',
  home: [420, 420],
  stadium: [584, 1072],
  river: [
    [-1600, 300], [-60, 500], [170, 520], [340, 590], [560, 630], [760, 580], [940, 590], [1060, 640], [1240, 680],
  ],
  riverWidth: 74,
  sea: [
    [2800, 340], [1420, 420], [1240, 470], [1150, 560], [1112, 660], [1130, 780], [1172, 880], [1140, 1010], [1060, 1110], [1010, 1230], [990, 1500], [990, 2800], [2800, 2800],
  ],
  parks: [
    { name: 'Bollard Green', x: 852, y: 316, rx: 112, ry: 72 },
    { name: 'Gridlock Gardens', x: 266, y: 842, rx: 82, ry: 76 },
  ],
  centres: [
    { id: 'contraflow', x: 150, y: 250, label: [152, 206] },
    { id: 'culDeSac', x: 560, y: 110, label: [566, 146] },
    { id: 'upperIdling', x: 1010, y: 130, label: [968, 130] },
    { id: 'oldToll', x: 560, y: 440, label: [436, 436] },
    { id: 'muchHonking', x: 640, y: 790, label: [820, 742] },
    { id: 'laybyOnSea', x: 1010, y: 740, label: [1010, 728] },
    { id: 'hardShoulder', x: 170, y: 880, label: [256, 1000] },
    { id: 'extraTime', x: 600, y: 1130, label: [764, 1106] },
  ],
  islands: [
    { name: 'The Roundabout', x: 740, y: 812, r: 30, kind: 'main' },
    { name: 'Hesitation Circus', x: 334, y: 365, r: 24, kind: 'main' },
    { name: 'Second Exit', x: 985, y: 770, r: 24, kind: 'main' },
  ],
  streets: [
    // The big ones.
    {
      name: 'the Ring Road',
      kind: 'main',
      loop: true,
      via: [
        [600, 236], [740, 212], [880, 204], [990, 262], [1024, 380], [1010, 500], [1000, 630], [985, 770], [930, 890], [820, 968], [690, 994], [560, 978], [440, 930], [374, 830], [354, 710], [342, 590], [330, 470], [334, 365], [400, 280], [495, 243],
      ],
    },
    { name: 'Great North Road', kind: 'main', via: [[556, -900], [556, -200], [560, 0], [566, 110], [600, 236]] },
    { name: 'Toll Street', kind: 'main', via: [[600, 236], [592, 330], [586, 420], [574, 520], [566, 630], [588, 720], [618, 800]] },
    { name: 'Stadium Way', kind: 'main', via: [[618, 800], [640, 900], [656, 990], [650, 1130], [640, 1220], [636, 1500], [636, 2100]] },
    { name: 'the Contraflow', kind: 'main', via: [[-900, 326], [-200, 340], [0, 346], [150, 352], [334, 365], [470, 388], [588, 402], [720, 432], [870, 442], [1020, 425], [1120, 400], [1220, 386], [1500, 384], [2100, 384]] },
    { name: 'Honking Parade', kind: 'main', via: [[-900, 712], [-200, 700], [0, 696], [150, 692], [354, 702], [490, 744], [618, 800], [740, 812], [860, 796], [985, 770], [1078, 772]] },
    { name: 'Western Way', kind: 'main', via: [[140, -900], [140, -200], [146, 0], [158, 120], [150, 250], [150, 352], [140, 470], [138, 560], [150, 692], [158, 800], [160, 940], [170, 1080], [176, 1220], [180, 1500], [180, 2100]] },
    { name: 'Amber Avenue', kind: 'main', via: [[572, 652], [650, 728], [740, 812], [835, 892], [925, 978], [1008, 1078]] },
    { name: 'Airport Road', kind: 'main', via: [[990, 262], [1040, 180], [1050, 90], [1044, 0], [1040, -200], [1040, -900]] },
    { name: 'Shortcut Street', kind: 'side', via: [[740, 812], [688, 866], [640, 912], [560, 978], [496, 1050], [430, 1128]] },
    { name: 'the Front', kind: 'side', via: [[1120, 400], [1096, 480], [1066, 560], [1050, 660], [1078, 772], [1110, 880], [1082, 1000], [1008, 1078], [956, 1150], [934, 1220], [930, 1500], [930, 2100]] },
    { name: 'the Damp Tunnel', kind: 'side', tunnel: true, via: [[836, 440], [844, 520], [838, 600], [842, 700], [850, 798]] },

    // Old Toll, which was here first.
    { name: 'Clock Street', kind: 'side', via: [[330, 474], [400, 488], [470, 486], [530, 490], [578, 486]] },
    { name: 'Wrong Street', kind: 'lane', via: [[402, 280], [430, 332], [420, 382], [404, 488], [414, 540], [342, 552]] },
    { name: 'Hesitation Lane', kind: 'lane', via: [[495, 243], [512, 312], [500, 392], [480, 486], [492, 544], [570, 558]] },
    { name: 'Elbow Lane', kind: 'lane', via: [[430, 332], [470, 322], [512, 326], [592, 338]] },
    { name: 'Toll Bridge', kind: 'lane', via: [[694, 424], [706, 500], [698, 598], [692, 690], [676, 752]] },
    { name: 'Candle Street', kind: 'lane', via: [[594, 316], [660, 300], [716, 340], [724, 432]] },
    { name: 'Button Lane', kind: 'lane', via: [[576, 500], [640, 496], [706, 500], [770, 506], [796, 438]] },
    { name: 'Kerb Street', kind: 'side', via: [[886, 442], [894, 508], [950, 520], [1010, 506]] },

    // Much Honking.
    { name: 'Mirror Street', kind: 'side', via: [[352, 664], [440, 684], [520, 694], [580, 698]] },
    { name: 'Mirror Street', kind: 'side', via: [[692, 690], [770, 676], [850, 686], [930, 692], [994, 684]] },
    { name: 'Signal Street', kind: 'side', via: [[378, 842], [440, 850], [520, 860], [628, 852]] },
    { name: 'Signal Street', kind: 'side', via: [[806, 868], [880, 868], [946, 862]] },
    { name: 'Manoeuvre Street', kind: 'side', via: [[440, 930], [505, 922], [640, 928], [740, 922], [868, 922]] },
    { name: 'Horn Row', kind: 'side', via: [[444, 684], [438, 760], [434, 850], [440, 930]] },
    { name: 'Squeeze Street', kind: 'side', via: [[520, 694], [514, 756], [510, 860], [505, 948]] },
    { name: 'Market Street', kind: 'lane', via: [[692, 690], [752, 720], [768, 752], [752, 784]] },
    { name: 'Brake Street', kind: 'side', via: [[770, 676], [776, 740], [766, 794]] },
    { name: 'Bonnet Street', kind: 'side', via: [[886, 690], [882, 792]] },
    { name: 'Clutch Street', kind: 'side', via: [[930, 692], [922, 780], [912, 868], [900, 922]] },
    { name: 'Exit Street', kind: 'side', via: [[740, 840], [742, 922], [738, 990]] },

    // Cul-de-Sac Heights. Most of it goes nowhere.
    { name: 'Speed Bump Lane', kind: 'side', via: [[156, 86], [250, 104], [350, 84], [450, 104], [566, 104], [680, 86], [790, 108], [894, 84], [980, 92], [1050, 84]] },
    { name: 'Cardigan Road', kind: 'side', via: [[452, 104], [444, 176], [430, 262]] },
    { name: 'Slipper Street', kind: 'side', via: [[752, 100], [762, 160], [764, 210]] },
    { name: 'School Lane', kind: 'side', via: [[350, 84], [352, 28], [440, 14], [560, 26], [660, 16], [720, 40], [728, 92]] },
    { name: 'Slumber Close', kind: 'lane', via: [[500, 104], [506, 178]] },
    { name: 'Hedge Close', kind: 'lane', via: [[640, 92], [656, 164]] },
    { name: 'Bins Close', kind: 'lane', via: [[350, 84], [346, 170]] },
    { name: 'Net Curtain Close', kind: 'lane', via: [[830, 106], [828, 160]] },
    { name: 'Far End', kind: 'lane', via: [[640, 18], [636, -200], [630, -900]] },

    // Upper Idling.
    { name: 'Departures', kind: 'side', via: [[1034, 192], [1110, 146], [1200, 166], [1214, 260], [1184, 336], [1098, 350], [1018, 334]] },
    { name: 'Crescent Rise', kind: 'side', via: [[880, 204], [884, 140], [894, 84], [900, 0], [902, -200], [902, -900]] },
    { name: 'Long Stay', kind: 'side', via: [[1050, 84], [1140, 74], [1220, 78], [1500, 80], [2100, 80]] },
    { name: 'Short Stay', kind: 'lane', via: [[980, 92], [972, 160], [960, 226]] },

    // The Contraflow.
    { name: 'Ledger Street', kind: 'side', via: [[-900, 150], [-200, 150], [0, 152], [156, 156], [252, 146], [300, 210], [372, 304]] },
    { name: 'Invoice Street', kind: 'side', via: [[0, 252], [150, 252], [244, 258], [322, 250]] },
    { name: 'Overdraft Street', kind: 'side', via: [[48, -900], [52, -200], [56, 0], [60, 152], [54, 252], [50, 348], [54, 440]] },
    { name: 'Dividend Street', kind: 'side', via: [[250, 104], [252, 146], [244, 258], [240, 358], [246, 452], [330, 440]] },
    { name: 'Small Print', kind: 'side', via: [[-900, 446], [-200, 440], [0, 436], [54, 440], [142, 446], [246, 452]] },
    { name: 'Bins Lane', kind: 'side', via: [[250, 104], [246, 0], [244, -200], [240, -900]] },
    { name: 'Letter Street', kind: 'side', via: [[-900, 50], [-200, 50], [0, 46], [150, 40], [246, 34], [352, 40]] },

    // Hard Shoulder.
    { name: 'the Towpath', kind: 'lane', via: [[0, 590], [138, 598], [240, 614], [348, 650]] },
    { name: 'Trolley Way', kind: 'side', via: [[160, 946], [260, 952], [356, 952], [440, 930]] },
    { name: 'Car Park Road', kind: 'side', via: [[-900, 812], [-200, 806], [0, 800], [156, 794]] },
    { name: 'Loading Bay', kind: 'side', via: [[-900, 1030], [-200, 1024], [0, 1020], [166, 1030], [286, 1040], [400, 1046], [492, 1052]] },
    { name: 'Pallet Street', kind: 'side', via: [[-900, 1130], [-200, 1130], [0, 1126], [172, 1120], [300, 1128], [430, 1128], [540, 1160], [650, 1150]] },
    { name: 'Forklift Row', kind: 'side', via: [[262, 952], [286, 1040], [300, 1128], [304, 1220], [306, 1500], [306, 2100]] },
    { name: 'Skip Street', kind: 'lane', via: [[56, 1022], [62, 1126], [66, 1220], [66, 1500], [66, 2100]] },
    { name: 'Weighbridge', kind: 'lane', via: [[58, 696], [58, 798]] },

    // Extra Time.
    { name: 'Terrace Road', kind: 'side', via: [[430, 1128], [440, 1040], [470, 942]] },
    { name: 'Turnstile Street', kind: 'side', via: [[654, 1056], [740, 1060], [840, 1064], [930, 984]] },
    { name: 'Half Time Street', kind: 'side', via: [[650, 1150], [750, 1146], [850, 1138], [960, 1144]] },
    { name: 'Whistle Street', kind: 'side', via: [[738, 990], [744, 1060], [750, 1146], [752, 1220], [752, 1500], [752, 2100]] },
    { name: 'Replay Street', kind: 'side', via: [[836, 960], [840, 1064], [850, 1138], [854, 1220], [854, 1500], [854, 2100]] },

    // Layby-on-Sea.
    { name: 'Deckchair Lane', kind: 'lane', via: [[996, 694], [1056, 690]] },
    { name: 'Windbreak Lane', kind: 'lane', via: [[944, 866], [1030, 856], [1104, 848]] },
    { name: 'Flask Lane', kind: 'lane', via: [[868, 922], [960, 936], [1100, 944]] },
  ],
  signs: [
    { says: 'Ring Road', at: [350, 760] },
    { says: 'Damp Tunnel', at: [840, 600] },
  ],
  landmarks: [
    { id: 'clocktower', name: 'The Slightly Wrong Clocktower', short: 'Wrong Clocktower', at: [538, 474], line: 'Always seven minutes ahead. The city has stopped trying to fix it.' },
    { id: 'pigeons', name: 'Pigeon Square', short: 'Pigeon Square', at: [652, 782], line: 'A monument to a pigeon. The others behave like they own the place.' },
    { id: 'cinema', name: 'The Last Picture Palace', short: 'Picture Palace', at: [574, 914], line: 'It shows the same film every week, with a different title.' },
    { id: 'mall', name: 'MegaMall 3000', short: 'MegaMall 3000', at: [78, 940], line: 'Fourteen ways in, no obvious way out, and a food court that’s declared independence.' },
    { id: 'chapel', name: 'The Chapel of the Blessed Detour', short: 'Blessed Detour', at: [1024, 926], line: 'A small chapel, and a landmark for lost drivers.' },
    { id: 'docks', name: 'The Rust Docks', short: 'Rust Docks', at: [1126, 1012], line: 'Cranes, containers and suspiciously vague paperwork.' },
    { id: 'airport', name: 'The Smallest Airport', short: 'Smallest Airport', at: [1112, 284], line: 'One runway, one terminal and international ambitions.' },
    { id: 'laundrette', name: 'Spin Cycle Plaza', short: 'Spin Cycle Plaza', at: [398, 204], line: 'Machine 13 sometimes gives you somebody else’s clothes.' },
    { id: 'postOffice', name: 'The Grand Post Office', short: 'Grand Post Office', at: [196, 338], line: 'There’s a parcel in there that’s been on its way for forty years.' },
    { id: 'buildingSite', name: 'The Eternal Construction Site', short: 'Eternal Building Site', at: [644, 482], line: 'It’s been half-built for so long that people steer by it.' },
  ],
};
