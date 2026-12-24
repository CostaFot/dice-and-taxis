import type { Plan } from '../../game/city.ts';

/**
 * The Metroplex. Blocks as big as towns, roads over them called Skyways, and roads under them that
 * aren't on the leaflet. Every way up or down is a ramp with a name.
 */
/** What there is to gain from going over everybody's heads, and under their feet. */
const [OVER, UNDER] = [0.45, 0.5];

export const FUTURE: Plan = {
  id: 'future',
  home: [220, 610],
  // One long concrete canal, from the last of the water to a fountain that's still on.
  river: [
    [1040, 326], [695, 326], [695, 512],
  ],
  riverWidth: 40,
  canal: true,
  sea: [
    [1052, 190], [1110, 172], [1158, 196], [1172, 250], [1156, 306], [1108, 334], [1050, 326], [1022, 290], [1024, 228],
  ],
  parks: [],
  centres: [
    { id: 'dueProcess', x: 130, y: 250, label: [126, 276] },
    { id: 'synergyHeights', x: 620, y: 130, label: [690, 92] },
    { id: 'dryDock', x: 1080, y: 240, label: [1090, 150] },
    { id: 'upsell', x: 620, y: 480, label: [498, 486] },
    { id: 'standardLiving', x: 130, y: 760, label: [126, 768] },
    { id: 'underneath', x: 650, y: 780, label: [690, 868] },
    { id: 'output', x: 640, y: 1090, label: [620, 1090] },
    { id: 'outOfScope', x: 1250, y: 760, label: [1080, 742] },
  ],
  islands: [
    { name: 'the Spindle', x: 315, y: 515, r: 34, kind: 'main', level: 1 },
    { name: 'the Other Spindle', x: 885, y: 515, r: 34, kind: 'main', level: 1 },
  ],
  streets: [
    // On the ground, where it's all straight lines and no shops.
    { name: 'Synergy Avenue', kind: 'main', sharp: true, via: [[600, -900], [600, -200], [600, 40], [600, 610], [600, 990], [600, 1180]] },
    { name: 'Compliance Boulevard', kind: 'main', sharp: true, via: [[-900, 420], [-200, 420], [30, 420], [980, 420]] },
    { name: 'Mandatory Way', kind: 'main', sharp: true, via: [[220, -900], [220, -200], [220, 40], [220, 1180], [220, 1500], [220, 2100]] },
    { name: 'Freight Corridor 7', kind: 'main', sharp: true, via: [[-900, 990], [-200, 990], [30, 990], [980, 990]] },
    { name: 'Form 30 Street', kind: 'side', sharp: true, via: [[30, -900], [30, -200], [30, 40], [30, 1180], [30, 1500], [30, 2100]] },
    { name: 'Appeal Street', kind: 'side', sharp: true, via: [[410, -900], [410, -200], [410, 40], [410, 1180], [410, 1500], [410, 2100]] },
    { name: 'Quarterly Road', kind: 'side', sharp: true, via: [[790, -900], [790, -200], [790, 40], [790, 1180], [790, 1500], [790, 2100]] },
    { name: 'Perimeter Street', kind: 'side', sharp: true, via: [[980, -900], [980, -200], [980, 40], [980, 990], [980, 1180], [980, 1500], [980, 2100]] },
    { name: 'Upper Management', kind: 'side', sharp: true, via: [[-900, 40], [-200, 40], [30, 40], [980, 40]] },
    { name: 'Merger Street', kind: 'side', sharp: true, via: [[-900, 230], [-200, 230], [30, 230], [980, 230]] },
    { name: 'Discount Street', kind: 'side', sharp: true, via: [[-900, 610], [-200, 610], [30, 610], [980, 610]] },
    { name: 'Residual Road', kind: 'side', sharp: true, via: [[-900, 800], [-200, 800], [30, 800], [980, 800]] },
    { name: 'Overflow Road', kind: 'side', sharp: true, via: [[-900, 1180], [-200, 1180], [30, 1180], [980, 1180]] },

    // Service roads round the bottoms of things.
    { name: 'Bay 12', kind: 'lane', sharp: true, via: [[125, 40], [125, 230]] },
    { name: 'Gasket Lane', kind: 'lane', sharp: true, via: [[315, 800], [315, 990]] },
    { name: 'Solder Row', kind: 'lane', sharp: true, via: [[220, 895], [410, 895]] },
    { name: 'Noodle Lane', kind: 'lane', sharp: true, via: [[505, 610], [505, 800]] },
    { name: 'Refund Alley', kind: 'lane', sharp: true, via: [[410, 740], [505, 740], [600, 740]] },
    { name: 'Dock 9', kind: 'lane', sharp: true, via: [[790, 1085], [980, 1085]] },
    { name: 'Dock 4', kind: 'lane', sharp: true, via: [[695, 990], [695, 1180]] },
    { name: 'Bay 3', kind: 'lane', sharp: true, via: [[125, 610], [125, 800]] },

    // Over it.
    { name: 'Skyway 4', kind: 'main', level: 1, brisk: OVER, via: [[-900, 520], [-200, 515], [30, 515], [150, 512], [315, 515], [400, 560], [505, 660], [620, 640], [700, 545], [800, 512], [885, 515], [1010, 545], [1130, 590], [1300, 620], [2100, 640]] },
    { name: 'Skyway 9', kind: 'main', level: 1, brisk: OVER, via: [[505, -900], [505, -200], [505, 0], [500, 120], [420, 220], [330, 320], [312, 420], [315, 515], [318, 640], [316, 760], [340, 880], [430, 960], [500, 1050], [508, 1180], [508, 1500], [508, 2100]] },
    { name: 'Skyway 12', kind: 'main', level: 1, brisk: OVER, via: [[885, -900], [885, -200], [885, 0], [885, 150], [885, 330], [885, 515]] },

    // Under it.
    { name: 'the Lower Loop', kind: 'side', level: -1, brisk: UNDER, loop: true, via: [[470, 652], [600, 646], [790, 646], [915, 652], [944, 690], [946, 800], [942, 915], [910, 950], [790, 954], [600, 954], [476, 950], [448, 915], [446, 800], [446, 690]] },
    { name: 'Service Level B', kind: 'side', level: -1, brisk: UNDER, via: [[446, 700], [330, 704], [180, 700], [84, 700]] },

    // Up and down.
    { name: 'Ramp 4 West', kind: 'side', ramp: [0, 1], via: [[125, 420], [132, 466], [172, 512]] },
    { name: 'Ramp 4 Centre', kind: 'side', ramp: [0, 1], via: [[600, 520], [640, 548], [688, 556]] },
    { name: 'Ramp 4 East', kind: 'side', ramp: [0, 1], via: [[980, 460], [966, 496], [932, 520]] },
    { name: 'Ramp 9 North', kind: 'side', ramp: [0, 1], via: [[410, 130], [446, 118], [496, 134]] },
    { name: 'Ramp 9 South', kind: 'side', ramp: [0, 1], via: [[220, 700], [262, 706], [317, 690]] },
    { name: 'Ramp 9 Far South', kind: 'side', ramp: [0, 1], via: [[600, 990], [548, 1010], [499, 1048]] },
    { name: 'Ramp 12 North', kind: 'side', ramp: [0, 1], via: [[790, 130], [834, 120], [885, 136]] },
    { name: 'the West Spiral', kind: 'side', ramp: [0, -1], via: [[410, 780], [436, 768], [446, 800]] },
    { name: 'the East Spiral', kind: 'side', ramp: [0, -1], via: [[980, 870], [958, 858], [946, 826]] },
    { name: 'the South Spiral', kind: 'side', ramp: [0, -1], via: [[660, 990], [672, 972], [700, 954]] },
    { name: 'the North Spiral', kind: 'side', ramp: [0, -1], via: [[790, 710], [812, 684], [802, 646]] },
    { name: 'the B Stairs', kind: 'side', ramp: [0, -1], via: [[220, 800], [246, 766], [262, 702]] },
    { name: 'the B Lift', kind: 'side', ramp: [0, -1], via: [[30, 700], [84, 700]] },

    // Past the last of the planning permission.
    { name: 'the Old Perimeter', kind: 'side', via: [[980, 120], [1060, 86], [1160, 104], [1210, 200], [1206, 320], [1176, 440], [1150, 560], [1170, 690], [1196, 820], [1160, 960], [1080, 1060], [980, 1085]] },
    { name: 'Dam Road', kind: 'lane', via: [[980, 420], [1060, 400], [1184, 410]] },
    { name: 'Dune Road', kind: 'lane', via: [[980, 640], [1050, 664], [1166, 672]] },
    { name: 'Scrap Road', kind: 'lane', via: [[980, 870], [1060, 900], [1180, 900]] },
    { name: 'the Way Out', kind: 'side', via: [[1206, 250], [1300, 240], [1600, 250], [2100, 250]] },
    { name: 'the Other Way Out', kind: 'side', via: [[1190, 860], [1300, 880], [1600, 900], [2100, 900]] },
  ],
  signs: [
    { says: 'Skyway 4', at: [756, 526] },
    { says: 'Skyway 9', at: [322, 330] },
    { says: 'Skyway 12', at: [885, 370] },
    { says: 'Lower Loop', at: [820, 646] },
    { says: 'Service Level B', at: [250, 702] },
  ],
  landmarks: [
    { id: 'stack', name: 'The Municipal Stack', short: 'Municipal Stack', at: [315, 212], line: 'Every city department in one tower. The tax office is on floor 8,412. The lift goes to 8,411.' },
    { id: 'block9000', name: 'Block 9000', short: 'Block 9000', at: [125, 974], line: 'It has schools, shops, a hospital and its own weather.' },
    { id: 'tribunal', name: 'The Grand Traffic Tribunal', short: 'Traffic Tribunal', at: [125, 402], line: 'Machines settle your parking ticket. Appeals take 14 to 18 working years.' },
    { id: 'omnicorp', name: 'OmniCorp Spire', short: 'OmniCorp Spire', at: [700, 212], line: 'It owns the water, the lights and several politicians.' },
    { id: 'emporium', name: 'The Upgrade Emporium', short: 'Upgrade Emporium', at: [505, 592], line: 'New arms, new knees and questionable new personalities.' },
    { id: 'eye', name: 'The All-Seeing Eye', short: 'All-Seeing Eye', at: [505, 402], line: 'It recognises everyone in the city except the man who runs it.' },
    { id: 'plant', name: 'The Human Replacement Plant', short: 'Replacement Plant', at: [694, 932], line: 'It makes machines to replace people. It’s hiring people to watch them.' },
    { id: 'reservoir', name: 'The Last Reservoir', short: 'Last Reservoir', at: [1098, 330], line: 'All the water there is. Please don’t ask how much.' },
    { id: 'graveyard', name: 'The Machine Graveyard', short: 'Machine Graveyard', at: [1080, 838], line: 'Old robots, old cars, old kettles. Some still ask for directions.' },
    { id: 'platform', name: 'Platform Null', short: 'Platform Null', at: [694, 784], line: 'Trains still arrive now and then. There aren’t any tracks.' },
  ],
};
