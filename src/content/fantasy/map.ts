import type { Plan } from '../../game/city.ts';

/**
 * The City of Unreason. Nobody planned it, and there's a committee looking into that. The castle
 * hill is in the middle, the river goes round it, and the forest has asked for the rest back.
 */
export const FANTASY: Plan = {
  id: 'fantasy',
  home: [420, 600],
  river: [
    [2800, -900], [1500, -160], [1290, -20], [1130, 100], [1034, 226], [964, 356], [880, 480], [762, 588], [622, 668], [472, 730], [342, 808], [252, 920], [170, 1052], [60, 1190], [-120, 1330], [-1600, 2300],
  ],
  riverWidth: 66,
  sea: [],
  parks: [
    { name: 'the Forest', x: 1500, y: 560, rx: 330, ry: 460 },
  ],
  centres: [
    { id: 'quibbleHill', x: 540, y: 420, label: [540, 334] },
    { id: 'misspell', x: 250, y: 170, label: [306, 186] },
    { id: 'underbridge', x: 820, y: 180, label: [806, 116] },
    { id: 'littleDues', x: 220, y: 540, label: [212, 634] },
    { id: 'gravely', x: 110, y: 850, label: [104, 938] },
    { id: 'edgewise', x: 1070, y: 520, label: [1060, 640] },
    { id: 'theShuffle', x: 850, y: 840, label: [858, 846] },
    { id: 'lastOrders', x: 500, y: 1050, label: [580, 1046] },
  ],
  islands: [],
  streets: [
    // The big ones, which are the ones two carts can use at once.
    { name: 'the King’s Crawl', kind: 'main', loop: true, via: [[540, 268], [640, 300], [692, 392], [664, 492], [560, 546], [446, 516], [388, 424], [428, 316]] },
    { name: 'Procession Street', kind: 'main', via: [[500, 546], [452, 640], [472, 730], [512, 812], [490, 910], [520, 1000], [506, 1100], [512, 1220], [516, 1500], [516, 2100]] },
    { name: 'Tollhouse Street', kind: 'main', via: [[680, 470], [716, 530], [762, 588], [808, 650], [846, 740], [910, 830], [968, 930], [1040, 1016], [1110, 1110], [1220, 1190], [1500, 1340], [2100, 1660]] },
    { name: 'Faculty Road', kind: 'main', via: [[428, 316], [366, 254], [276, 226], [180, 216], [90, 170], [0, 140], [-200, 110], [-900, 60]] },
    { name: 'Upstream Road', kind: 'main', via: [[640, 300], [704, 236], [790, 220], [880, 176], [964, 186], [1034, 226], [1104, 272], [1160, 250], [1220, 200], [1500, 90], [2100, -140]] },
    { name: 'Forest Road', kind: 'main', via: [[1104, 272], [1086, 380], [1100, 480], [1062, 590], [1070, 700], [1000, 780], [910, 830]] },
    { name: 'Guild Street', kind: 'main', via: [[388, 424], [310, 452], [226, 446], [130, 480], [0, 486], [-200, 500], [-900, 520]] },
    { name: 'Late Street', kind: 'main', via: [[226, 446], [212, 560], [160, 660], [174, 770], [196, 870], [256, 922], [330, 964], [420, 960], [500, 948]] },

    // Misspell. Every street has been renamed at least once, by vote.
    { name: 'Spelcheck Street', kind: 'side', via: [[-900, 20], [-200, 30], [0, 44], [90, 60], [190, 46], [290, 76], [380, 60], [470, 90], [560, 70]] },
    { name: 'Cauldron Row', kind: 'side', via: [[90, 60], [80, 116], [90, 170], [110, 262], [90, 350], [130, 480]] },
    { name: 'Footnote Street', kind: 'side', via: [[190, 46], [190, 130], [180, 216], [206, 300], [190, 380], [226, 446]] },
    { name: 'Formerly Street', kind: 'side', via: [[290, 76], [330, 150], [366, 254]] },
    { name: 'Umlaut Lane', kind: 'lane', via: [[110, 262], [206, 300], [300, 306], [396, 366]] },
    { name: 'Same Again Lane', kind: 'lane', loop: true, via: [[300, 306], [342, 330], [340, 376], [300, 396], [262, 372], [264, 330]] },
    { name: 'Appendix Street', kind: 'side', via: [[470, 90], [456, 170], [476, 230], [470, 286]] },
    { name: 'Parchment Lane', kind: 'lane', via: [[330, 150], [396, 164], [456, 170], [552, 170]] },
    { name: 'Inkwell Lane', kind: 'lane', via: [[276, 226], [262, 160], [290, 76]] },

    // Up the hill.
    { name: 'Petition Lane', kind: 'lane', via: [[392, 446], [470, 446], [548, 470], [620, 450], [688, 430]] },
    { name: 'Audience Lane', kind: 'lane', via: [[470, 286], [466, 360], [470, 446], [496, 536]] },
    { name: 'Chain of Office Lane', kind: 'lane', via: [[604, 280], [612, 360], [620, 450], [606, 528]] },

    // Underbridge, which is mostly beside it.
    { name: 'Hoard Street', kind: 'side', via: [[540, 268], [552, 170], [560, 70], [552, 0], [548, -200], [548, -900]] },
    { name: 'Eel Street', kind: 'side', via: [[560, 70], [650, 86], [740, 60], [840, 84], [940, 60], [1040, 70], [1064, 0], [1070, -200], [1070, -900]] },
    { name: 'Rope Walk', kind: 'side', via: [[552, 170], [640, 156], [740, 140], [880, 176]] },
    { name: 'Damp Street', kind: 'side', via: [[740, 60], [740, 140], [704, 236]] },
    { name: 'Plank Lane', kind: 'lane', via: [[840, 84], [866, 130], [880, 176], [866, 270], [890, 350], [846, 420]] },
    { name: 'Wet Boot Lane', kind: 'lane', via: [[940, 60], [950, 120], [964, 186]] },
    { name: 'Oar Street', kind: 'side', via: [[692, 380], [760, 360], [800, 300], [790, 220]] },
    { name: 'Tar Lane', kind: 'lane', via: [[640, 156], [650, 86]] },
    { name: 'Kipper Lane', kind: 'lane', via: [[800, 300], [866, 290]] },
    { name: 'Net Street', kind: 'side', via: [[692, 400], [770, 430], [846, 420]] },
    { name: 'the Towing Path', kind: 'lane', via: [[716, 530], [790, 478], [846, 420]] },
    { name: 'the Floating Bridge', kind: 'lane', via: [[846, 420], [892, 470], [946, 520], [1000, 540], [1062, 590]] },
    { name: 'the Ferry', kind: 'ferry', sharp: true, via: [[580, 612], [656, 730]] },
    { name: 'Landing Lane', kind: 'lane', via: [[560, 546], [580, 612]] },
    { name: 'Heron Street', kind: 'side', via: [[748, 0], [744, -200], [740, -900]] },
    { name: 'Heron Street', kind: 'side', via: [[748, 0], [740, 60]] },

    // Little Dues. Forty guilds, one kettle.
    { name: 'Receipt Row', kind: 'side', via: [[-900, 640], [-200, 620], [0, 600], [90, 580], [212, 560], [310, 580], [400, 560], [480, 566]] },
    { name: 'Thimble Street', kind: 'side', via: [[310, 452], [322, 520], [310, 580], [330, 670], [452, 640]] },
    { name: 'Two Hat Lane', kind: 'lane', via: [[90, 580], [84, 520], [100, 482]] },
    { name: 'Chisel Street', kind: 'side', via: [[160, 660], [240, 676], [330, 670]] },
    { name: 'Apprentice Lane', kind: 'lane', via: [[400, 560], [392, 610], [390, 656]] },
    { name: 'Kettle Lane', kind: 'lane', via: [[160, 660], [120, 640], [80, 636]] },
    { name: 'Dues Street', kind: 'side', via: [[90, 580], [70, 680], [80, 760], [174, 770]] },

    // Gravely. Quiet, apart from the complaints.
    { name: 'Epitaph Row', kind: 'side', via: [[-900, 780], [-200, 770], [0, 764], [80, 760]] },
    { name: 'Rest Street', kind: 'side', via: [[196, 870], [140, 930], [60, 950], [0, 960], [-200, 980], [-900, 1020]] },
    { name: 'Shovel Lane', kind: 'lane', via: [[28, 764], [16, 860], [26, 956]] },
    { name: 'Bier Street', kind: 'side', via: [[174, 770], [250, 776], [330, 730], [452, 640]] },

    // Edgewise. The trees were here first and mention it.
    { name: 'Acorn Street', kind: 'side', via: [[1100, 480], [1010, 470], [1000, 380], [1040, 300], [1104, 272]] },
    { name: 'Bark Street', kind: 'side', via: [[1086, 380], [1160, 372], [1206, 440], [1196, 540], [1062, 590]] },
    { name: 'Owl Lane', kind: 'lane', via: [[1196, 540], [1200, 640], [1150, 720], [1070, 700]] },
    { name: 'Moss Street', kind: 'side', via: [[808, 650], [890, 612], [960, 650], [1070, 700]] },
    { name: 'the Way In', kind: 'lane', via: [[1206, 440], [1260, 430], [1500, 410], [2100, 400]] },
    { name: 'Badger Lane', kind: 'lane', via: [[1010, 470], [1000, 540]] },
    { name: 'Hollow Lane', kind: 'lane', via: [[1062, 590], [1010, 620], [960, 650]] },
    { name: 'Twig Lane', kind: 'lane', via: [[1000, 540], [960, 650]] },
    { name: 'Root Street', kind: 'side', via: [[1000, 780], [1080, 830], [1160, 820], [1220, 830], [1500, 850], [2100, 880]] },

    // The Shuffle. Correct at the time of printing.
    { name: 'Turnip Street', kind: 'side', via: [[656, 730], [740, 700], [808, 650]] },
    { name: 'Bargain Street', kind: 'side', via: [[656, 730], [690, 800], [680, 880], [720, 950], [800, 960], [968, 930]] },
    { name: 'Cheese Street', kind: 'side', via: [[690, 800], [770, 790], [846, 740]] },
    { name: 'Barrow Lane', kind: 'lane', via: [[770, 790], [776, 870], [800, 960], [790, 1050]] },
    { name: 'No Refunds Lane', kind: 'lane', via: [[776, 870], [850, 880], [936, 870]] },
    { name: 'Awning Street', kind: 'side', via: [[846, 740], [920, 730], [960, 650]] },
    { name: 'Turnip Row', kind: 'lane', via: [[740, 700], [770, 790]] },
    { name: 'Pie Lane', kind: 'lane', via: [[968, 930], [1020, 910], [1074, 906]] },
    { name: 'Haggle Lane', kind: 'lane', via: [[720, 950], [724, 1010]] },
    { name: 'Goose Street', kind: 'side', via: [[1080, 830], [1070, 920], [1040, 1016]] },

    // Last Orders. It hasn’t had them yet.
    { name: 'Barrel Street', kind: 'side', via: [[512, 812], [600, 820], [690, 800]] },
    { name: 'Spilt Street', kind: 'side', via: [[490, 910], [580, 900], [680, 880]] },
    { name: 'Stagger Street', kind: 'side', via: [[520, 1000], [600, 990], [650, 1030], [720, 1010], [790, 1050], [900, 1040], [1040, 1016]] },
    { name: 'Cellar Lane', kind: 'lane', via: [[580, 900], [600, 990], [590, 1090]] },
    { name: 'Wall Street', kind: 'side', via: [[506, 1120], [590, 1090], [700, 1120], [800, 1130], [920, 1150], [1110, 1110]] },
    { name: 'Coaster Lane', kind: 'lane', via: [[900, 1040], [906, 960], [936, 870]] },
    { name: 'Froth Lane', kind: 'lane', via: [[920, 1150], [900, 1040]] },
    { name: 'Tap Lane', kind: 'lane', via: [[650, 1030], [700, 1120]] },
    { name: 'Pillow Street', kind: 'side', via: [[330, 964], [340, 1050], [400, 1110], [506, 1120]] },
    { name: 'Headache Lane', kind: 'lane', via: [[400, 962], [394, 1040], [400, 1110], [392, 1220], [390, 1500], [390, 2100]] },
    { name: 'the Low Road', kind: 'side', via: [[340, 1050], [260, 1100], [230, 1220], [220, 1500], [220, 2100]] },
    { name: 'Late Gate', kind: 'side', via: [[790, 1050], [800, 1130], [806, 1220], [806, 1500], [806, 2100]] },
  ],
  enchanted: ['the Floating Bridge', 'Same Again Lane', 'Formerly Street'],
  portals: [
    [[428, 316], [452, 640]],
    [[512, 812], [720, 950]],
    [[690, 381], [846, 740]],
    [[300, 306], [330, 669]],
    [[501, 948], [700, 1120]],
  ],
  signs: [
    { says: 'Floating Bridge', at: [930, 508] },
    { says: 'Ferry', at: [612, 662] },
    { says: 'Forest Road', at: [1090, 400] },
  ],
  landmarks: [
    { id: 'college', name: 'The College of Unreliable Thaumaturgy', short: 'College of Thaumaturgy', at: [135, 160], line: 'Every department here is the only one that matters.' },
    { id: 'mayor', name: 'The Lord Mayor’s Office', short: 'Lord Mayor’s Office', at: [542, 434], line: 'Built to be so imposing that nobody asks what it does.' },
    { id: 'guilds', name: 'The Guild of Guilds', short: 'Guild of Guilds', at: [272, 552], line: 'Where the guilds argue about who’s allowed to argue.' },
    { id: 'tankard', name: 'The Bent Tankard', short: 'Bent Tankard', at: [450, 1096], line: 'The sign is bent and the floor slopes. The landlord says it’s deliberate.' },
    { id: 'bridge', name: 'The Great River Bridge', short: 'Great River Bridge', at: [762, 588], line: 'Shops, houses and a toll collector who charges by mood.' },
    { id: 'shrine', name: 'The Shrine of Minor Concerns', short: 'Minor Concerns', at: [254, 762], line: 'For lost buttons, damp socks and mild indigestion.' },
    { id: 'taxOffice', name: 'The Dragon’s Tax Office', short: 'Dragon’s Tax Office', at: [642, 236], line: 'It taxes hoards, fire damage and unusual dependants.' },
    { id: 'market', name: 'The Moving Market', short: 'Moving Market', at: [732, 872], line: 'The stalls rearrange themselves every morning. It’s meant to help.' },
    { id: 'cemetery', name: 'The Old King’s Cemetery', short: 'Old King’s Cemetery', at: [98, 866], line: 'The dead are well behaved, except during local elections.' },
    { id: 'forestGate', name: 'The Edge of the Forest', short: 'Edge of the Forest', at: [1152, 520], line: 'The last gate before the woods. The paths move, and the trees have views.' },
  ],
};
