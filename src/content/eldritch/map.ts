import type { Plan } from '../../game/city.ts';

/**
 * The city that shouldn't be here. The way in goes round and round until it gets to the market, the
 * old streets go over and under each other and never meet, and the cathedral's on an island that
 * used to be a hill. The pier's been measured twice, and it's longer.
 */
export const ELDRITCH: Plan = {
  id: 'eldritch',
  home: [352, 600],
  river: [
    [-1600, 180], [-200, 392], [0, 412], [130, 416], [250, 436], [340, 490], [396, 566], [430, 650], [486, 740], [560, 840],
  ],
  riverWidth: 46,
  // Up under the bridge to where the river stops being one, round the bay, out along the causeway, round the island, and back.
  sea: [
    [380, 2800], [372, 1500], [384, 1240], [404, 1130], [432, 1030], [452, 930], [486, 876], [521, 838], [461, 757], [433, 712], [470, 706], [510, 722], [559, 787], [604, 795], [650, 790],
    [654, 900], [604, 916], [562, 956], [548, 1010], [566, 1066], [618, 1106], [690, 1120], [762, 1106], [812, 1060], [824, 1000], [806, 944], [760, 910], [704, 896], [660, 900],
    [656, 790], [760, 784], [860, 796], [930, 836], [968, 902], [980, 980], [1000, 1060], [1050, 1124], [1130, 1162], [1230, 1180], [1500, 1190], [2800, 1150], [2800, 2800],
  ],
  parks: [
    { name: 'Glasswater Park', x: 890, y: 610, rx: 66, ry: 74 },
  ],
  centres: [
    { id: 'folded', x: 205, y: 180, label: [205, 344] },
    { id: 'unusualAffairs', x: 630, y: 150, label: [590, 236] },
    { id: 'university', x: 1020, y: 210, label: [1016, 340] },
    { id: 'ordinary', x: 130, y: 590, label: [160, 694] },
    { id: 'oldMarket', x: 640, y: 508, label: [640, 668] },
    { id: 'drownedHarbour', x: 1110, y: 800, label: [1112, 905] },
    { id: 'lowTide', x: 210, y: 990, label: [226, 1056] },
    { id: 'sunkenCathedral', x: 690, y: 1010, label: [690, 1092] },
  ],
  islands: [],
  streets: [
    // One street, and it's in no hurry.
    {
      name: 'the Long Way In',
      kind: 'main',
      via: [
        [640, -900], [640, -200], [636, 0], [630, 110], [640, 200], [640, 275], [482, 350], [426, 508], [495, 653], [640, 703], [771, 639], [816, 508], [758, 390], [640, 351], [536, 404], [502, 508], [549, 599], [640, 627], [717, 585], [740, 508], [704, 444], [640, 427], [589, 457], [578, 508],
      ],
    },
    { name: 'High Water Road', kind: 'main', via: [[-900, 700], [-200, 716], [0, 722], [140, 730], [270, 736], [390, 720], [470, 706], [560, 742], [650, 756], [760, 748], [870, 762], [960, 806], [1024, 880], [1060, 970], [1120, 1040], [1220, 1080], [1500, 1096], [2100, 1080]] },
    { name: 'Enquiry Road', kind: 'main', via: [[640, 190], [540, 206], [450, 236], [380, 300], [340, 370], [250, 384], [150, 366], [60, 340], [0, 334], [-200, 320], [-900, 300]] },
    { name: 'Chancellor Road', kind: 'main', via: [[640, 190], [740, 196], [840, 236], [920, 290], [1020, 300], [1120, 270], [1220, 260], [1500, 250], [2100, 240]] },
    { name: 'Lamplighter Road', kind: 'main', via: [[1020, 300], [1050, 390], [1040, 490], [1010, 590], [1030, 690], [1060, 780], [1024, 880]] },
    { name: 'Neap Road', kind: 'main', via: [[270, 736], [282, 820], [262, 910], [272, 1000], [310, 1090], [316, 1220], [310, 1500], [310, 2100]] },
    { name: 'Sensible Road', kind: 'main', via: [[60, 340], [40, 430], [66, 520], [50, 620], [80, 726]] },

    // The Folded Quarter. Each of these goes over the next one, all the way round.
    { name: 'Inside Street', kind: 'side', sharp: true, via: [[-900, -110], [-200, 28], [50, 80], [113, 93]] },
    { name: 'Inside Street', kind: 'side', sharp: true, ramp: [0, 1], via: [[113, 93], [154, 102]] },
    { name: 'Inside Street', kind: 'side', sharp: true, ramp: [1, 0], via: [[154, 102], [195, 110]] },
    { name: 'Inside Street', kind: 'side', sharp: true, via: [[195, 110], [387, 151], [460, 166]] },
    { name: 'Upstairs Street', kind: 'side', sharp: true, via: [[500, -900], [352, -200], [305, 25], [292, 88]] },
    { name: 'Upstairs Street', kind: 'side', sharp: true, ramp: [0, 1], via: [[292, 88], [283, 129]] },
    { name: 'Upstairs Street', kind: 'side', sharp: true, ramp: [1, 0], via: [[283, 129], [275, 170]] },
    { name: 'Upstairs Street', kind: 'side', sharp: true, via: [[275, 170], [232, 378]] },
    { name: 'Outside Street', kind: 'side', sharp: true, via: [[404, 288], [360, 280], [297, 267]] },
    { name: 'Outside Street', kind: 'side', sharp: true, ramp: [0, 1], via: [[297, 267], [256, 258]] },
    { name: 'Outside Street', kind: 'side', sharp: true, ramp: [1, 0], via: [[256, 258], [215, 250]] },
    { name: 'Outside Street', kind: 'side', sharp: true, via: [[215, 250], [23, 209], [-200, 162], [-900, 14]] },
    { name: 'Downstairs Street', kind: 'side', sharp: true, via: [[98, 362], [105, 335], [118, 272]] },
    { name: 'Downstairs Street', kind: 'side', sharp: true, ramp: [0, 1], via: [[118, 272], [127, 231]] },
    { name: 'Downstairs Street', kind: 'side', sharp: true, ramp: [1, 0], via: [[127, 231], [135, 190]] },
    { name: 'Downstairs Street', kind: 'side', sharp: true, via: [[135, 190], [176, -2], [218, -200], [366, -900]] },
    { name: 'Same Lane', kind: 'lane', sharp: true, via: [[223, 116], [195, 245]] },
    { name: 'Same Lane', kind: 'lane', sharp: true, via: [[148, 128], [48, 144], [62, 82]] },
    { name: 'Same Lane', kind: 'lane', sharp: true, via: [[347, 142], [330, 220], [262, 232]] },
    { name: 'Again Lane', kind: 'lane', sharp: true, via: [[166, 45], [297, 62], [380, 48], [387, 151]] },
    { name: 'Again Lane', kind: 'lane', sharp: true, via: [[48, 144], [36, 212], [20, 336]] },

    // Unusual Affairs. There are three Triplicate Streets, and you need all of them.
    { name: 'Triplicate Street', kind: 'side', sharp: true, via: [[470, 40], [636, 40], [800, 40]] },
    { name: 'Triplicate Street', kind: 'side', sharp: true, via: [[470, 90], [636, 90], [800, 90]] },
    { name: 'Triplicate Street', kind: 'side', sharp: true, via: [[470, 140], [636, 140], [800, 140]] },
    { name: 'Counterfoil Street', kind: 'side', sharp: true, via: [[470, -900], [470, -200], [470, 40], [470, 226]] },
    { name: 'Pending Street', kind: 'side', sharp: true, via: [[800, 40], [800, 140], [796, 218]] },
    { name: 'Annex Lane', kind: 'lane', sharp: true, via: [[556, 40], [556, 204]] },
    { name: 'See Annex Lane', kind: 'lane', sharp: true, via: [[720, 40], [720, 194]] },
    { name: 'Rubber Stamp Street', kind: 'side', via: [[800, 40], [850, 30], [900, 0], [920, -200], [920, -900]] },
    { name: 'Carbon Street', kind: 'side', via: [[720, 194], [736, 270], [800, 330], [850, 400]] },
    { name: 'Blotter Lane', kind: 'lane', via: [[387, 151], [430, 190], [470, 226]] },

    // The university. It keeps itself to itself, in circles.
    { name: 'Silent Street', kind: 'side', loop: true, via: [[960, 92], [1080, 92], [1106, 150], [1080, 214], [960, 214], [934, 150]] },
    { name: 'Overdue Street', kind: 'side', via: [[800, 90], [860, 96], [934, 150]] },
    { name: 'Ibid Street', kind: 'side', via: [[850, 30], [940, 30], [1040, 20], [1150, 50], [1190, 130], [1180, 200], [1120, 270]] },
    { name: 'Ibid Street', kind: 'side', via: [[1106, 150], [1190, 130], [1260, 110], [1500, 60], [2100, -60]] },
    { name: 'Thesis Street', kind: 'side', via: [[1040, 20], [1030, -60], [1030, -200], [1030, -900]] },
    { name: 'Gown Lane', kind: 'lane', via: [[1040, 20], [1020, 92]] },
    { name: 'Tutor Lane', kind: 'lane', via: [[1020, 214], [1020, 300]] },
    { name: 'Resit Street', kind: 'side', via: [[934, 160], [880, 200], [840, 236], [838, 310], [850, 400]] },
    { name: 'Marginal Lane', kind: 'lane', via: [[920, 290], [910, 350], [936, 420]] },
    { name: 'Emeritus Street', kind: 'side', via: [[1120, 270], [1150, 350], [1140, 440], [1160, 530], [1140, 620], [1030, 690]] },
    { name: 'Loan Lane', kind: 'lane', via: [[1048, 410], [1100, 400], [1143, 410]] },
    { name: 'Last Page Lane', kind: 'lane', via: [[1160, 530], [1230, 540], [1500, 550], [2100, 540]] },

    // The Old Market, which is wherever the way in stops.
    { name: 'Curio Street', kind: 'side', via: [[578, 508], [502, 508], [426, 508], [332, 505]] },
    { name: 'Curio Street', kind: 'side', via: [[740, 508], [816, 508], [900, 500], [1040, 490]] },
    { name: 'Swap Street', kind: 'side', via: [[700, 440], [758, 390], [850, 400], [936, 420], [1048, 410]] },
    { name: 'Second Hand Street', kind: 'side', via: [[590, 456], [536, 404], [482, 350], [430, 330], [340, 370]] },
    { name: 'Previous Owner Street', kind: 'side', via: [[717, 585], [771, 639], [800, 700], [810, 754]] },
    { name: 'Bring Street', kind: 'side', via: [[640, 627], [640, 703], [650, 756]] },
    { name: 'Buy Street', kind: 'side', via: [[549, 599], [495, 653], [470, 706]] },
    { name: 'Candle End Lane', kind: 'lane', via: [[640, 275], [640, 351], [640, 427]] },
    { name: 'Glass Case Lane', kind: 'lane', via: [[820, 480], [850, 400]] },
    { name: 'Water Street', kind: 'side', via: [[340, 370], [374, 440], [440, 520], [444, 590], [495, 653]] },
    { name: 'Glasswater Street', kind: 'side', loop: true, via: [[890, 512], [956, 548], [972, 620], [940, 694], [884, 706], [824, 680], [806, 600], [830, 530]] },
    { name: 'Bread Lane', kind: 'lane', via: [[972, 620], [1010, 600]] },
    { name: 'Heel Lane', kind: 'lane', via: [[884, 706], [870, 762]] },

    // Ordinary Heights. There’s nothing to see, and there’s a road named after it.
    { name: 'Beige Street', kind: 'side', via: [[-900, 500], [-200, 512], [0, 516], [66, 520], [160, 500], [250, 520], [330, 506]] },
    { name: 'Nothing to See Street', kind: 'side', via: [[50, 620], [140, 650], [230, 640], [310, 654], [430, 650], [482, 640]] },
    { name: 'Curtain Close', kind: 'lane', via: [[160, 500], [176, 570], [160, 648]] },
    { name: 'Quite Lane', kind: 'lane', via: [[250, 520], [262, 580], [240, 640]] },
    { name: 'As You Were Lane', kind: 'lane', via: [[40, 440], [120, 452], [160, 500]] },
    { name: 'Home Street', kind: 'side', via: [[330, 506], [352, 600], [356, 652], [346, 728]] },
    { name: 'Sunday Lane', kind: 'lane', via: [[140, 650], [150, 730]] },
    { name: 'Hedge Lane', kind: 'lane', via: [[230, 640], [226, 734]] },
    { name: 'Hedge Lane', kind: 'lane', via: [[-900, 612], [-200, 614], [0, 616], [50, 620]] },

    // Low Tide. The front doors are upstairs, for when it isn’t.
    { name: 'Splash Street', kind: 'side', via: [[390, 720], [396, 790], [370, 880], [350, 980], [340, 1070], [312, 1096]] },
    { name: 'Rinse Street', kind: 'side', via: [[282, 820], [340, 824], [388, 826]] },
    { name: 'Damp Hall Street', kind: 'side', via: [[-900, 900], [-200, 906], [0, 900], [90, 890], [180, 912], [262, 910], [362, 916]] },
    { name: 'Slack Water Street', kind: 'side', via: [[150, 730], [130, 810], [90, 890], [80, 990], [110, 1090], [100, 1220], [96, 1500], [96, 2100]] },
    { name: 'Wet Step Lane', kind: 'lane', via: [[130, 810], [210, 818], [282, 820]] },
    { name: 'Ebb Street', kind: 'side', via: [[80, 990], [170, 1010], [272, 1000], [346, 1000]] },
    { name: 'Snorkel Street', kind: 'side', via: [[-900, 1100], [-200, 1106], [0, 1100], [110, 1090], [210, 1106], [310, 1090]] },
    { name: 'Towel Lane', kind: 'lane', via: [[180, 912], [170, 1010], [210, 1106], [206, 1220], [204, 1500], [204, 2100]] },
    { name: 'Shell Lane', kind: 'lane', via: [[0, 900], [6, 1000], [0, 1100]] },
    { name: 'Shell Lane', kind: 'lane', via: [[6, 1000], [80, 990]] },
    { name: 'Low Step Lane', kind: 'lane', via: [[80, 726], [70, 810], [90, 890]] },
    { name: 'the Ferry', kind: 'ferry', sharp: true, via: [[350, 980], [570, 1030]] },

    // The Sunken Cathedral, while it’s up.
    { name: 'the Usual Causeway', kind: 'side', via: [[652, 756], [655, 830], [657, 924]] },
    { name: 'the Dry Causeway', kind: 'lane', via: [[806, 1010], [890, 1006], [980, 1000], [1064, 978]] },
    { name: 'Cloister Street', kind: 'side', loop: true, via: [[657, 924], [740, 930], [792, 966], [798, 1020], [760, 1074], [690, 1092], [616, 1076], [576, 1020], [592, 952]] },
    { name: 'Vestry Lane', kind: 'lane', via: [[740, 930], [752, 1000], [760, 1074]] },
    { name: 'Candle Money Lane', kind: 'lane', via: [[576, 1020], [660, 1036], [752, 1020]] },

    // The Drowned Harbour, and as much of the pier as there’s room for.
    { name: 'Fathom Street', kind: 'side', via: [[1060, 780], [1130, 760], [1220, 770], [1500, 780], [2100, 770]] },
    { name: 'Crate Street', kind: 'side', via: [[1130, 760], [1140, 850], [1130, 940], [1120, 1040]] },
    { name: 'Lost Cargo Street', kind: 'side', via: [[1024, 880], [1080, 870], [1140, 850], [1200, 870], [1220, 960], [1200, 1070]] },
    { name: 'Rope Lane', kind: 'lane', via: [[1060, 970], [1130, 940], [1216, 940]] },
    { name: 'Winch Lane', kind: 'lane', via: [[1200, 870], [1196, 772]] },
    { name: 'Salt Street', kind: 'side', via: [[1140, 620], [1176, 690], [1180, 768]] },
    { name: 'Foghorn Lane', kind: 'lane', via: [[960, 806], [1000, 776], [1054, 762]] },
    { name: 'Whelk Lane', kind: 'lane', via: [[1080, 870], [1086, 800], [1090, 772]] },
    { name: 'the Pier', kind: 'lane', sharp: true, via: [[1120, 1040], [1116, 1140], [1110, 1219], [1090, 1500], [1048, 2100]] },
  ],
  enchanted: ['Same Lane', 'Again Lane'],
  portals: [
    [[223, 116], [495, 653]],
    [[232, 378], [810, 754]],
    [[387, 151], [282, 820]],
    [[340, 370], [1048, 410]],
    [[470, 226], [1030, 690]],
  ],
  signs: [
    { says: 'the Long Way In', at: [640, 310] },
    { says: 'Usual Causeway', at: [655, 846] },
    { says: 'Ferry', at: [458, 1012] },
  ],
  landmarks: [
    { id: 'foldedHouse', name: 'The Folded House', short: 'Folded House', at: [172, 206], line: 'The front door’s round the back. So’s the back.' },
    { id: 'department', name: 'The Department of Unusual Affairs', short: 'Unusual Affairs', at: [676, 134], line: 'It’s dealing with everything you can see, and one thing you can’t.' },
    { id: 'library', name: 'The Overdue Library', short: 'Overdue Library', at: [1020, 196], line: 'Some of the books are chained up. The others look a bit hurt about it.' },
    { id: 'quietTower', name: 'The Quiet Tower', short: 'Quiet Tower', at: [1100, 380], line: 'It hasn’t got any doors. The light goes off at ten.' },
    { id: 'lighthouse', name: 'The Inland Lighthouse', short: 'Inland Lighthouse', at: [110, 610], line: 'It’s two miles from the sea. It says to give it time.' },
    { id: 'exchange', name: 'The Curiosity Exchange', short: 'Curiosity Exchange', at: [652, 558], line: 'You can swap anything here. Count what you’ve got left.' },
    { id: 'duckPond', name: 'Glasswater Pond', short: 'Glasswater Pond', at: [890, 640], line: 'The ducks were here before the pond was.' },
    { id: 'baths', name: 'The Low Tide Baths', short: 'Low Tide Baths', at: [130, 984], line: 'Three pools: fresh, salt, and one that’s taken.' },
    { id: 'cathedral', name: 'The Sunken Cathedral', short: 'Sunken Cathedral', at: [700, 1010], line: 'It comes up twice a day. The opening hours are disputed.' },
    { id: 'pier', name: 'The Pier That Carries On', short: 'Pier That Carries On', at: [1170, 1028], line: 'Everybody who’s been to the end says that it isn’t the end.' },
  ],
};
