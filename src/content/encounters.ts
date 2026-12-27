import type { Encounter } from '../game/types.ts';
import { ONAIR_SIGNATURES } from './cast/onair.ts';
import { SCIFI_SIGNATURES } from './cast/scifi.ts';
import { SIGNATURES } from './cast/signatures.ts';
import { ELDRITCH_ENCOUNTERS } from './eldritch/encounters.ts';
import { FANTASY_ENCOUNTERS } from './fantasy/encounters.ts';
import { FUTURE_ENCOUNTERS } from './future/encounters.ts';
import { INSPECTIONS } from './inspector.ts';
import { NORMAL_ENCOUNTERS } from './normal/encounters.ts';
import { RETURN_ENCOUNTERS } from './returns.ts';

/**
 * What can happen on a ride. {driver}, {they}, {them} and {their} are filled in for whoever
 * is driving ({They} for the start of a sentence).
 *
 * Most encounters offer a gamble first and a known cost second, so the question is always how
 * much you trust the person you hired. A gamble that goes wrong costs more than the known cost.
 * `specials` are where a trait takes over from the dice.
 *
 * `needs` ties an encounter to city conditions (all of them at once), `districts` to a place and
 * `cities` to a city or two. `variants` retell an ordinary encounter because of what's going on
 * outside, or because of which city it is.
 */
const list: readonly Encounter[] = [
  {
    id: 'pulled-over',
    title: 'Pulled over',
    tags: ['police'],
    scene: 'police',
    press: { section: 'Crime', shows: 'The officer' },
    setup: 'Blue lights in the mirror. An officer walks over slowly, enjoying it.',
    choices: [
      { label: 'Let {driver} do the talking' },
      { label: 'Offer her something for “petrol”', cost: 20, costLabel: 'Bribe', mod: 3 },
    ],
    outcomes: {
      disaster: {
        text: 'She finds a second, smaller boot inside the boot. That’s illegal too.',
        news: 'Smaller boot found inside boot',
        minutes: 8,
        money: -15,
        label: 'Police fine',
      },
      rough: { text: 'A breath test, an eye test and, for some reason, a spelling test.', news: 'Taxi given spelling test', minutes: 6 },
      fine: { text: 'You get off with a warning. The warning’s about geese.', news: 'Passenger warned about geese' },
      brilliant: { text: 'She’s going your way. You get a police escort.', news: 'Police escort for late passenger', minutes: -5 },
    },
    variants: [
      { when: 'zombies', setup: 'Blue lights in the mirror. An officer walks over. She’d like to check everybody’s pulse.' },
      { when: 'derby', setup: 'Blue lights in the mirror. The officer’s got a scarf on. It’s a different blue from the lights.' },
      {
        when: 'fantasy',
        scene: 'lantern',
        setup: 'A blue lantern in the mirror. Somebody’s saying “nee-naw”. An officer walks over, enjoying it.',
      },
      { when: 'eldritch', setup: 'A blue light comes up out of a drain. An officer comes up after it, slowly, enjoying it.' },
    ],
    specials: [
      {
        trait: 'undercover',
        good: true,
        outcome: {
          text: 'The officer salutes Steve. Steve has never met her. She calls him “sir” twice more on the way out.',
          news: 'Police salute ordinary taxi driver',
          minutes: -5,
        },
      },
      {
        trait: 'getaway',
        good: true,
        outcome: {
          text: '“Hold my sweets,” says Doris. A minute later there’s no officer behind you, and no wing mirrors.',
          news: 'Grandmother outruns police',
          minutes: -6,
        },
      },
      {
        trait: 'noReflection',
        good: true,
        outcome: {
          text: 'She shines a torch in, sees an empty driving seat and decides not to write that down.',
          news: 'Nobody was driving, say police',
          minutes: -2,
        },
      },
    ],
  },
  {
    id: 'speed-camera',
    title: 'Flash',
    tags: ['police'],
    scene: 'camera',
    press: { section: 'Motoring', shows: 'The camera' },
    cities: ['normal', 'future'],
    setup: 'There’s a speed camera at the side of the road. It flashes.',
    outcomes: {
      disaster: {
        text: 'It took your picture twice. You look worse in the second one.',
        news: 'Passenger looks worse in second photo',
        minutes: 2,
        money: -20,
        label: 'Speeding fine',
      },
      rough: { text: 'In this city the fine goes to the passenger. It’s a pilot scheme.', news: 'Passengers to pay speeding fines', money: -10, label: 'Speeding fine' },
      fine: { text: 'It was photographing the car behind. You all wave.', news: 'Taxi waves at speed camera' },
      brilliant: { text: 'The camera’s out of film until March. {driver} speeds up.', news: 'Speed camera out of film till March', minutes: -4 },
    },
    specials: [
      {
        trait: 'grandma',
        good: true,
        outcome: {
          text: 'Doris was doing 17 miles an hour. The city sends a thank-you card with some money in it.',
          news: 'City thanks woman for doing 17',
          money: 15,
          label: 'Thank-you card',
        },
      },
      {
        trait: 'noReflection',
        good: true,
        outcome: { text: 'The photo shows an empty car doing eighty. They’ve closed the case, and the road.', news: 'Empty car does eighty', minutes: -4 },
      },
    ],
  },
  {
    id: 'roadworks',
    title: 'Roadworks',
    tags: ['traffic', 'route'],
    scene: 'roadworks',
    press: { section: 'Travel', shows: 'All of the roadworks' },
    setup: 'The sign says they started in 1987 and will finish “soon”. There’s one man and one cone.',
    choices: [
      { label: 'Go through the cone' },
      { label: 'Wait your turn', certain: { text: 'It’s a long time to look at a cone. You notice things about it.', news: 'Passenger looks at cone', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'It was wet cement. You’re part of the city now.', news: 'Passenger now part of city', minutes: 11 },
      rough: { text: 'The man picks up his cone and gives chase. He’s surprisingly quick.', news: 'Man chases taxi with cone', minutes: 7 },
      fine: { text: 'You nudge it. Everybody agrees not to mention it.', news: 'Cone moved slightly' },
      brilliant: { text: 'Behind the cone is a finished, empty road. He’d been keeping it for himself.', news: 'Man kept finished road for himself', minutes: -6 },
    },
    variants: [
      { when: 'aliens', setup: 'The sign says they started in 1987. There’s one man and one cone. They’re both hovering.' },
      { when: 'fantasy', setup: 'The sign says they started in 1342 and will finish “soon”. There’s one man and one cone.' },
      { when: 'eldritch', setup: 'The sign says that work started tomorrow, and will finish “again”. There’s one man and one cone.' },
    ],
    specials: [
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: { text: 'Tiny looks at the cone. The man moves the cone. The man moves the road.', news: 'Road moved at woman’s request', minutes: -4 },
      },
    ],
  },
  {
    id: 'geese',
    title: 'Geese',
    tags: ['animal', 'traffic'],
    scene: 'geese',
    press: { section: 'Wildlife', shows: 'Some of the geese' },
    setup: 'Nineteen geese are crossing. They’ve stopped halfway to look at you.',
    outcomes: {
      disaster: { text: 'One of them’s in the car now. It’s in the front. Nobody’s asking it to leave.', news: 'Nobody asks goose to leave', minutes: 8 },
      rough: { text: 'They hiss in turns. All nineteen get a turn.', news: 'Nineteen geese hiss, in turn', minutes: 5 },
      fine: { text: 'The geese reach a decision and move on.', news: 'Geese reach decision', minutes: 1 },
      brilliant: { text: 'They take off in a V and clear the road ahead of you.', news: 'Geese clear road for taxi', minutes: -5 },
    },
    variants: [
      { when: 'deepOne', setup: 'Nineteen geese are running inland. They’ve stopped to look at you. They look worried for you.' },
    ],
    specials: [
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny gets out. Nineteen geese say sorry.', news: 'Nineteen geese say sorry', minutes: -2 },
      },
      {
        trait: 'lucky',
        good: true,
        outcome: { text: 'Sister Bernadette has a quiet word. They bow their heads and shuffle off.', news: 'Geese bow heads for nun', minutes: -2 },
      },
      {
        trait: 'lunch',
        good: false,
        outcome: { text: 'Terry shares his chips with them. There are now sixty geese.', news: 'Man’s chips attract sixty geese', minutes: 7 },
      },
      {
        trait: 'selfDriving',
        good: false,
        outcome: { text: 'CABBY is waiting for the geese to finish being geese. It’s got all day.', news: 'Geese still being geese', minutes: 6 },
      },
    ],
  },
  {
    id: 'errand',
    title: 'One quick thing',
    tags: ['errand'],
    scene: 'parcel',
    press: { section: 'Business', shows: 'The parcel' },
    setup: '{driver} has to drop something off. It’s on the way, if you fold the map.',
    choices: [
      { label: '“Fine, but be quick.”' },
      {
        label: '“Absolutely not.”',
        certain: { text: '{driver} drives on in silence, slower than before.', news: 'Taxi driver not speaking to passenger', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: 'It’s a wardrobe, for somebody on the fourth floor. You get the heavy end.', news: 'Passenger given heavy end of wardrobe', minutes: 10 },
      rough: { text: 'The quick thing was a haircut.', news: 'Taxi stops for haircut', minutes: 6 },
      fine: { text: 'It really was quick. The parcel had nearly stopped ticking. You get a bit off the fare.', news: 'Parcel had nearly stopped ticking', refund: 0.25 },
      brilliant: { text: 'They tip you as well, because you looked official.', news: 'Passenger tipped for looking official', money: 25, label: 'Tip' },
    },
    specials: [
      {
        trait: 'lunch',
        choice: 0,
        good: true,
        outcome: { text: 'The quick thing was a pie. Terry got you one, and took it off the fare.', news: 'Urgent errand was a pie', minutes: 4, refund: 0.6 },
      },
      {
        trait: 'onCall',
        choice: 0,
        good: true,
        outcome: {
          text: 'The quick thing was taking out somebody’s appendix. She kept the engine running.',
          news: 'Appendix out, engine still running',
          minutes: 3,
          money: 30,
          label: 'Assisting fee',
        },
      },
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: {
          text: 'It’s a “withdrawal”. Doris was in the bank for ninety seconds. You get some for waiting.',
          news: 'Pensioner makes quick withdrawal',
          minutes: 2,
          money: 30,
          label: 'Don’t ask',
        },
      },
    ],
  },
  {
    id: 'celebrity',
    title: 'Is that…?',
    tags: ['opportunity', 'crowd'],
    saysAs: ['opportunity'],
    scene: 'celebrity',
    press: { section: 'Showbiz', shows: 'Chip Vanderloin' },
    cities: ['normal', 'future'],
    setup: 'Chip Vanderloin, star of “Dogs Can’t Testify”, is waving at your cab. It’s got you in it.',
    choices: [
      { label: 'Let him in' },
      { label: 'Drive on', certain: { text: 'He looks sad. He’s very good at it.', news: 'Film star sad, very good at it' } },
    ],
    outcomes: {
      disaster: { text: 'He does the courtroom scene. Then he does it as the dog.', news: 'Film star performs as dog in taxi', minutes: 9 },
      rough: { text: 'He’s left his hat at the studio. You all go back for the hat.', news: 'Taxi goes back for star’s hat', minutes: 6 },
      fine: { text: 'He signs the headrest, gives you some change and gets out at the lights.', news: 'Headrest now worth something', money: 20, label: 'Chip Vanderloin' },
      brilliant: { text: 'He pays for everybody and asks you not to say he cried.', news: 'Film star did not cry', refund: 1 },
    },
    specials: [
      {
        trait: 'celebrityHunter',
        good: true,
        outcome: {
          text: 'Gloria’s already done a U-turn through a flower bed. She sells the photos from the car, and you get a cut.',
          news: 'Flower bed died for this photo',
          minutes: 3,
          money: 35,
          label: 'Photo sales',
        },
      },
    ],
  },
  {
    id: 'engine',
    title: 'That noise',
    tags: ['mechanical'],
    scene: 'engine',
    press: { section: 'Motoring', shows: 'The engine' },
    setup: 'The car’s making a noise like a duck being lied to.',
    choices: [
      { label: 'Turn the radio up' },
      { label: 'Stop and look', minutes: 5, mod: 3 },
    ],
    outcomes: {
      disaster: { text: 'The engine falls out. It looks relieved.', news: 'Engine leaves taxi, looks relieved', stranded: true, refund: 1 },
      rough: { text: '{driver} fixes it with a shoe. It’s your shoe.', news: 'Taxi runs on passenger’s shoe', minutes: 6 },
      fine: { text: 'It stops by itself. Nobody mentions it again.', news: 'Noise stops, nobody asks why' },
      brilliant: { text: 'It was a duck. The car’s much quicker without it.', news: 'Engine noise was a duck', minutes: -5 },
    },
    variants: [
      { when: 'rain', setup: 'The car’s making a noise like a duck being lied to. It’s also raining inside.' },
    ],
    specials: [
      {
        trait: 'onCall',
        bands: ['disaster', 'rough'],
        good: true,
        outcome: { text: 'Dr Voss opens the bonnet, asks you for a clamp and saves it. It’ll need rest.', news: 'Engine stable after surgery', minutes: 2 },
      },
      {
        trait: 'bass',
        bands: ['disaster'],
        good: false,
        outcome: { text: 'The back half of the car falls off. The bass doesn’t stop.', news: 'Taxi loses back half, keeps bass', stranded: true, refund: 1 },
      },
    ],
  },
  {
    id: 'shortcut',
    title: 'A shortcut',
    tags: ['route', 'traffic'],
    scene: 'field',
    press: { section: 'Travel', shows: 'The shortcut' },
    setup: '{driver} knows a quicker way. The map doesn’t show it. The map shows a field.',
    choices: [
      { label: 'Trust {driver}' },
      {
        label: 'Stick to the app',
        certain: { text: 'The app takes you past the same shop three times. They’re a sponsor.', news: 'Taxi passes same shop three times', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: 'It was a field. It’s still a field. You’re in it.', news: 'Field still a field', minutes: 10 },
      rough: { text: 'You’ve now driven through the same wedding twice.', news: 'Taxi drives through wedding, twice', minutes: 6 },
      fine: { text: 'It’s exactly as long as the normal way, but with cows.', news: 'Shortcut same length, has cows' },
      brilliant: { text: 'You come out two streets from the door, through a carpet shop.', news: 'Taxi uses carpet shop as road', minutes: -7 },
    },
    variants: [
      {
        when: 'rain',
        setup: '{driver} knows a quicker way. The map shows a field. After this much rain it’s more of a lake.',
        outcomes: { disaster: { text: 'It’s a lake. There are people fishing in it. You’ve ruined their afternoon.', news: 'Taxi ruins fishing', minutes: 10 } },
      },
      {
        when: 'future',
        scene: 'wall',
        setup: '{driver} knows a quicker way. The map doesn’t show it. The map shows a wall.',
        outcomes: {
          disaster: { text: 'It was a wall. It’s still a wall. There’s a bit less of it.', news: 'Wall slightly smaller', minutes: 10 },
          fine: { text: 'It’s exactly as long as the normal way, but with pipes.', news: 'Shortcut same length, has pipes' },
        },
      },
      {
        when: 'fantasy',
        setup: '{driver} knows a quicker way. The map doesn’t show it. The map shows a field, and says “Here be dragons”.',
        outcomes: { disaster: { text: 'It’s only one dragon. It’s asleep on the gate. You came in by the gate.', news: 'Dragon asleep on gate', minutes: 10 } },
      },
      {
        when: 'eldritch',
        setup: '{driver} knows a quicker way. The map doesn’t show it. The map’s folded its arms.',
        outcomes: {
          disaster: { text: 'The quicker way’s so quick that you get there yesterday. You’ve got to wait for today to turn up.', news: 'Taxi arrives yesterday, has to wait', minutes: 10 },
          fine: { text: 'The quicker way goes through the inside of the city. It’s exactly as long as the outside.', news: 'Shortcut same length, on inside' },
        },
      },
    ],
    specials: [
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: { text: 'Doris uses the old tunnel. She won’t say who dug it.', news: 'Grandmother has own tunnel', minutes: -6 },
      },
    ],
  },
  {
    id: 'parade',
    title: 'The parade of lids',
    tags: ['crowd', 'traffic'],
    scene: 'parade',
    press: { section: 'What’s on', shows: 'Lids' },
    needs: ['festival'],
    setup: 'The parade’s coming straight at you. Everybody’s holding up a lid. They’d like to see yours.',
    choices: [
      { label: 'Join in' },
      {
        label: 'Sell them your own lid',
        outcomes: {
          disaster: { text: 'It isn’t your lid. It’s from the car. The car won’t go without it, and they won’t give it back.', news: 'Taxi will not start without lid', minutes: 10, money: -10, label: 'A new lid' },
          rough: { text: 'There’s a lid inspector. She finds it’s a jar lid, and there’s a fine for that.', news: 'Jar lid fails inspection', minutes: 5, money: -15, label: 'Lid fine' },
          fine: { text: 'Somebody buys it, and they make room for you out of respect.', news: 'Lid changes hands', minutes: 1, money: 10, label: 'Lid' },
          brilliant: { text: 'It turns out to be a very old lid. Two floats bid for it, and one tows you out.', news: 'Old lid sparks bidding war', minutes: -2, money: 5, label: 'Lid' },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'You’ve been crowned Grand Lid. There’s a speech. It’s yours.', news: 'Passenger crowned Grand Lid', minutes: 12 },
      rough: { text: 'You’re stuck behind the float about queuing.', news: 'Queue forms behind queuing float', minutes: 9 },
      fine: { text: 'You hold up a lid. They let you through.', news: 'Passenger has lid' },
      brilliant: { text: 'They think you’re the guest of honour. The whole road opens.', news: 'Wrong passenger is guest of honour', minutes: -5 },
    },
    variants: [
      {
        when: 'rain',
        setup: 'The parade’s coming straight at you in the rain. For the first time in 200 years the lids are useful.',
      },
    ],
    specials: [
      {
        trait: 'amateurDj',
        choice: 0,
        good: true,
        outcome: {
          text: 'DJ Handbrake opens the doors and turns it up. The parade follows you, throwing money. Some of it’s meant kindly.',
          news: 'Parade throws money at DJ, hard',
          minutes: -1,
          money: 30,
          label: 'Thrown at you',
        },
      },
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: { text: 'A float’s broken down, so Tiny carries it. It wins. She gives you the prize.', news: 'Woman wins best float', minutes: 2, money: 25, label: 'Best float' },
      },
    ],
  },
  {
    id: 'stranger',
    title: 'Somebody gets in',
    tags: ['conversation', 'opportunity'],
    scene: 'stranger',
    press: { section: 'People', shows: 'A stranger' },
    setup: 'At the lights a man opens your door, sits down next to you and says “Station, please.”',
    choices: [
      { label: 'Offer to split the fare' },
      { label: '“This one’s taken.”', certain: { text: 'He apologises. It goes on for a while.', news: 'Man still apologising', minutes: 1 } },
    ],
    outcomes: {
      disaster: { text: 'He’s with his brother. His brother’s with a cello.', news: 'Taxi now mostly cello', minutes: 8 },
      rough: { text: 'He falls asleep on you. You don’t like to move.', news: 'Stranger asleep on passenger', minutes: 5 },
      fine: { text: 'He gets out at the station and pays his half.', news: 'Stranger pays his half', refund: 0.5 },
      brilliant: { text: 'He pays for the whole thing and leaves you half a cake.', news: 'Stranger leaves half a cake', refund: 1 },
    },
    variants: [
      {
        when: 'strike',
        setup: 'At the lights a man gets in, sits down next to you and says “Station, please.” There are no trains. He just likes it there.',
      },
      { when: 'zombies', setup: 'At the lights a man gets in, sits down next to you and says “Station, please.” He’s very cold.' },
      {
        when: 'fantasy',
        scene: 'king',
        setup: 'At the crossroads a man in a crown and a false moustache gets in, sits down next to you and says “Castle, please. Round the back.”',
        outcomes: {
          disaster: { text: 'He’s with his brother. His brother’s with an army.', news: 'Taxi now mostly army', minutes: 8 },
          rough: { text: 'He falls asleep on you. There’s a law about waking him.', news: 'King asleep on passenger', minutes: 5 },
          fine: { text: 'He pays his half. He holds each coin up next to his face, so that you can check.', news: 'King matches coins, pays half', refund: 0.5 },
          brilliant: { text: 'He pays for the whole thing, and makes you a duke. There’s one already. You’ll have to share.', news: 'Passenger made duke, has to share', refund: 1 },
        },
      },
      {
        when: 'eldritch',
        setup: 'At the lights a man gets in, sits down next to you and says “Station, please.” The station’s under the sea. He says that he’ll hold his breath.',
      },
    ],
    specials: [
      {
        trait: 'noReflection',
        good: true,
        outcome: {
          text: 'He looks at Vesper, then in the mirror, then at Vesper. He pays you and gets out while it’s moving.',
          news: 'Man leaves moving taxi, pays first',
          money: 20,
          label: 'A nervous man',
        },
      },
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: {
          text: 'Steve’s been after him for years. “Small world,” says Steve, a civilian.',
          news: 'Civilian makes arrest',
          minutes: 3,
          money: 30,
          label: 'Reward',
        },
      },
    ],
  },
  {
    id: 'loot',
    title: 'A man with a sack',
    tags: ['crime'],
    scene: 'loot',
    press: { section: 'Crime', shows: 'An alleged robber' },
    setup: 'A man jumps in with a sack marked LOOT and shouts “Drive!” You can’t fault his labelling.',
    choices: [
      { label: '“Drive!”' },
      { label: '“Get out, please.”', certain: { text: 'He says sorry and gets into the cab behind.', news: 'Robber takes next cab', minutes: 1 } },
    ],
    outcomes: {
      disaster: {
        text: 'You’re an accomplice now. The sack was full of parking tickets.',
        news: 'Bank raid nets parking tickets',
        minutes: 6,
        money: -20,
        label: 'Legal costs',
      },
      rough: { text: 'He only wanted a lift to the next bank.', news: 'Robber asks for next bank', minutes: 5 },
      fine: { text: 'He leaves you a handful of change and a firm handshake.', news: 'Robber has firm handshake', money: 20, label: 'Best not to ask' },
      brilliant: { text: 'He gets out. The sack doesn’t.', news: 'Robber forgets sack', money: 45, label: 'Best not to ask' },
    },
    specials: [
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: {
          text: 'Doris puts on her driving gloves. By the end of the street he’s working for her.',
          news: 'Robber takes job with pensioner',
          minutes: -4,
          money: 45,
          label: 'Best not to ask',
        },
      },
      {
        trait: 'undercover',
        good: true,
        outcome: { text: '“You’re nicked,” says Steve, who drives a taxi. There’s a reward.', news: '“You’re nicked,” says taxi driver', minutes: 2, money: 40, label: 'Reward' },
      },
    ],
  },
  {
    id: 'two-suits',
    title: 'Two men in suits',
    tags: ['crime'],
    scene: 'suits',
    press: { section: 'Crime', shows: 'Two businessmen' },
    setup: 'Two men in suits ask if {driver} has protection. It’d be a shame if something happened to the taxi. They look at each wheel in turn.',
    choices: [
      { label: '“Protection from what?”' },
      {
        label: 'Pay them',
        cost: 15,
        costLabel: 'Protection',
        certain: { text: 'They stamp your loyalty card. The tenth protection’s free.', news: 'Tenth protection is free', minutes: 1 },
      },
    ],
    outcomes: {
      disaster: { text: 'They show you. It takes both of them, and it’s all four wheels.', news: 'Men in suits remove four wheels', minutes: 10 },
      rough: { text: 'They explain the scheme from the beginning. There are slides.', news: 'Protection racket has slides', minutes: 7 },
      fine: { text: 'Nobody’s ever asked them that. They go away to talk about it.', news: 'Racket goes away to think' },
      brilliant: { text: 'It turns out they haven’t got any themselves. You sell them some.', news: 'Passenger sells racket protection', money: 30, label: 'Protection' },
    },
    specials: [
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: {
          text: 'Doris takes her glasses off. “Hello, Nigel.” They both say sorry, to her and then to the car.',
          news: 'Gangsters say sorry to taxi',
          minutes: -3,
          money: 20,
          label: 'An apology',
        },
      },
      {
        trait: 'undercover',
        good: true,
        outcome: {
          text: '“You’re both nicked,” says Steve, who’s waited years for somebody to ask him that.',
          news: 'Racket offers protection to police',
          minutes: 2,
          money: 40,
          label: 'Reward',
        },
      },
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: { text: '{driver} gets out to ask what they mean. They ask {driver} for protection.', news: 'Racket asks {driver} for protection', minutes: -3 },
      },
      {
        trait: 'protection',
        choice: 0,
        good: true,
        outcome: {
          text: '“I know a man who does that,” says Don Meteretti. They know him as well. It’s him, and they’re a month behind.',
          news: 'Racket behind with its protection',
          money: 40,
          label: 'What they owed',
        },
      },
    ],
  },
  {
    id: 'double-parked',
    title: 'A bank robbery',
    tags: ['crime', 'traffic'],
    scene: 'getaway',
    press: { section: 'Crime', shows: 'The getaway car' },
    cities: ['normal', 'future'],
    setup: 'There’s a bank robbery on, and the getaway car’s double-parked across both lanes. It’s got its hazard lights on, so it’s allowed.',
    choices: [
      { label: 'Beep at them' },
      { label: 'Tip the lookout, then beep', cost: 5, costLabel: 'Lookout', mod: 1 },
    ],
    outcomes: {
      disaster: { text: 'They stop robbing the bank to talk to you about manners. Everybody has to say sorry.', news: 'Robbers hold talk on manners', minutes: 11 },
      rough: { text: 'You’ve blocked them in, they’ve blocked you in, and the police have blocked in everybody.', news: 'Robbers, police and taxi all stuck', minutes: 8 },
      fine: { text: 'The driver mouths “sorry”, goes round the corner and parks properly.', news: 'Getaway driver parks properly' },
      brilliant: { text: 'One of them comes out and directs the traffic. He’d have made a very good policeman.', news: 'Robber directs traffic, very well', minutes: -5 },
    },
    specials: [
      {
        trait: 'getaway',
        good: true,
        outcome: {
          text: 'Doris gets out and parks it for them, backwards, in one go. They’ve heard of her.',
          news: 'Getaway car parked by taxi driver',
          minutes: -4,
          money: 30,
          label: 'Parking',
        },
      },
      {
        trait: 'undercover',
        good: true,
        outcome: {
          text: 'Steve arrests everybody, and then the getaway car, for parking.',
          news: 'Getaway car arrested for parking',
          minutes: 3,
          money: 40,
          label: 'Reward',
        },
      },
      {
        trait: 'protection',
        good: true,
        outcome: {
          text: 'Don Meteretti winds his window down. “Wednesday,” he says. “I said Wednesday.” They’re very sorry, and they put it all back.',
          news: 'Robbers put it all back till Wednesday',
          minutes: -3,
        },
      },
      {
        trait: 'strict',
        good: true,
        outcome: {
          text: 'The Examiner leans in and fails the driver. It’s his sixth go. He moves the car, and she fails him for that as well.',
          news: 'Getaway driver fails test, sixth time',
          minutes: -4,
        },
      },
      {
        trait: 'objectCollector',
        good: true,
        outcome: {
          text: 'Zip’s been in and come out with all the pens, still on their chains. The robbers say there are limits, and leave.',
          news: 'Robbers say taking pens is too far',
          minutes: -4,
        },
      },
    ],
  },
  {
    id: 'horses-head',
    title: 'A warning',
    tags: ['crime'],
    scene: 'horse',
    press: { section: 'Crime', shows: 'The warning' },
    cities: ['normal'],
    setup: 'There’s a horse’s head on the back seat, with a note: “THIS IS A WARNING.” It’s made of papier-mâché. It’s smiling.',
    choices: [
      { label: 'Find out who sent it' },
      {
        label: 'Put it in the boot',
        certain: { text: 'It won’t go in forwards, or backwards. It goes in sideways, looking at you.', news: 'Horse’s head won’t fit in boot', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'It was for the taxi behind. They’re very embarrassed, and they’d like to explain.', news: 'Gang threatens wrong taxi, explains', minutes: 11 },
      rough: { text: 'They need it back. It’s their only one, and they’ve got three more warnings to do today.', news: 'Gang only has one horse’s head', minutes: 7 },
      fine: { text: 'It isn’t a threat. They’ve opened a petting zoo.', news: 'Gang opens petting zoo' },
      brilliant: {
        text: 'It’s the front of a pantomime horse. The back’s been looking for it since Tuesday, with its arms out.',
        news: 'Pantomime horse gets its front back',
        money: 40,
        label: 'Reward',
      },
    },
    specials: [
      {
        trait: 'conspiracy',
        choice: 0,
        good: false,
        outcome: { text: 'Norman says it’s from the horses. He reads the note out, and then he reads out the back.', news: 'Message from horses has two sides', minutes: 9 },
      },
      {
        trait: 'undercover',
        good: true,
        outcome: {
          text: 'Steve dusts it for fingerprints. It’s got a name and address on it, and glitter.',
          news: 'Glitter leads police to gang',
          minutes: 2,
          money: 40,
          label: 'Reward',
        },
      },
      {
        trait: 'familyBusiness',
        choice: 0,
        good: true,
        outcome: {
          text: '“That’s my nephew’s work,” says Don Meteretti. “Look at the ears.” He’s so proud. It’s going on the fridge.',
          news: 'Horse’s head goes on uncle’s fridge',
        },
      },
      {
        trait: 'noFear',
        choice: 0,
        good: true,
        outcome: {
          text: '“It went smiling,” says Mr Mortimer, and gets his tape measure out. He’ll do the head for half price.',
          news: 'Horse’s head offered half a funeral',
          minutes: 1,
        },
      },
    ],
  },
  {
    id: 'new-border',
    title: 'A map in the road',
    tags: ['crime', 'conflict'],
    saysAs: ['crime'],
    scene: 'border',
    press: { section: 'Crime', shows: 'Both sides' },
    cities: ['normal', 'future'],
    setup: 'Two gangs are sharing out the city, on a map laid over both lanes. They can’t agree about the middle. They both hand {driver} a pen.',
    choices: [
      { label: 'Draw the line' },
      {
        label: 'Say it’s fine as it is',
        certain: { text: 'They look at it for a long time. They decide to decide on Monday.', news: 'Gangs agree to agree on Monday', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'You’ve put the border through both their mums’ kitchens. They have to ring home.', news: 'Gang border goes through mum’s kitchen', minutes: 11 },
      rough: { text: 'They want it straighter. There’s one ruler, and two gangs.', news: 'Two gangs, one ruler', minutes: 7 },
      fine: { text: 'They both nod. It’s the first thing they’ve agreed on since the bins.', news: 'Gangs agree for first time since bins' },
      brilliant: { text: 'You give them a roundabout each. They clap, and both sides stop the traffic for you.', news: 'Gangs get a roundabout each', minutes: -6 },
    },
    specials: [
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: {
          text: '“It went there in my day,” says Doris, and draws it. They both say “Yes, Doris.”',
          news: 'Both gangs do as taxi driver says',
          minutes: -4,
          money: 20,
          label: 'Respect',
        },
      },
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: {
          text: 'Steve draws round the police station, and gets both sides to sign it.',
          news: 'Gangs sign city over to police',
          minutes: 1,
          money: 40,
          label: 'Reward',
        },
      },
      {
        trait: 'familyBusiness',
        choice: 0,
        good: true,
        outcome: {
          text: 'Don Meteretti folds the map up and puts it in his pocket. “Very nice,” he says. “Whose is it?” They both say it’s his.',
          news: 'Both gangs say city’s Don Meteretti’s',
          minutes: -5,
          money: 20,
          label: 'Respect',
        },
      },
      {
        trait: 'allRoads',
        choice: 0,
        good: true,
        outcome: {
          text: 'Maximus Fareus draws one line, straight to Rome. Both gangs are in an empire now, and they’ve been given sandals.',
          news: 'Gangs join empire, get sandals',
          minutes: -5,
        },
      },
      {
        trait: 'cuteDistraction',
        choice: 0,
        good: true,
        outcome: {
          text: 'Hexa walks across the wet ink. The paw prints are the border now. Neither side could bring itself to wipe them off.',
          news: 'Gang border made of paw prints',
          minutes: -4,
        },
      },
    ],
  },
  {
    id: 'cheap-money',
    title: 'A good deal',
    tags: ['crime', 'opportunity'],
    scene: 'notes',
    press: { section: 'Business', shows: 'A money stall' },
    cities: ['normal'],
    setup: 'A man at the lights is selling ƒ50 notes for ƒ20. He’s got a stall, a queue and a sign that says “GENUINE-ISH”.',
    choices: [
      { label: 'Buy one', cost: 20, costLabel: 'A ƒ50 note' },
      { label: '“No, thank you.”', certain: { text: 'He says no problem, and gives you a leaflet. It’s very well printed.', news: 'Forger’s leaflet very well printed' } },
    ],
    outcomes: {
      disaster: { text: 'It’s got your face on it. The police would like to know why.', news: 'Passenger’s face on fake note', minutes: 8 },
      rough: { text: 'You try it in four shops. The last one asks if there are any more.', news: 'Fake note fools nobody, four times', minutes: 3 },
      fine: { text: 'It’s real. He isn’t a forger. He’s just very bad at this.', news: 'Man sells real money at a loss', money: 50, label: 'A ƒ50 note' },
      brilliant: { text: 'He loses count and gives you two. They’re both real.', news: 'Forger loses count, and money', money: 100, label: 'A ƒ50 note' },
    },
    specials: [
      {
        trait: 'selfDriving',
        choice: 0,
        good: false,
        outcome: { text: '“This note is paper,” says CABBY, and sends a report about you to the bank.', news: 'Taxi reports passenger to bank', minutes: 9 },
      },
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: {
          text: 'Steve arrests the man, then the stall. He keeps the sign for the office.',
          news: 'Money stall shut down by taxi driver',
          minutes: 3,
          money: 40,
          label: 'Reward',
        },
      },
      {
        trait: 'noQuestionsAsked',
        choice: 0,
        good: true,
        outcome: {
          text: 'Don Meteretti says he can’t see a stall. The man’s very grateful, and pays you not to see it either.',
          news: 'Nobody saw money stall, says everybody',
          money: 50,
          label: 'For not seeing it',
        },
      },
      {
        trait: 'negotiator',
        choice: 0,
        good: true,
        outcome: {
          text: 'Priya gets him down to ƒ10. Nobody’s ever asked for money off money before, and he isn’t sure who’s won.',
          news: 'Forger talked into money off money',
          money: 50,
          label: 'A ƒ50 note',
        },
      },
    ],
  },
  {
    id: 'road-rage',
    title: 'Road rage',
    tags: ['conflict', 'traffic'],
    scene: 'van',
    press: { section: 'Letters', shows: 'A complaint' },
    cities: ['normal', 'future'],
    setup: 'A man’s got out of his van to shout at {driver}. He’s brought a list. It’s laminated.',
    choices: [
      { label: 'Leave it to {driver}' },
      {
        label: 'Say sorry for everything',
        certain: { text: 'You apologise for all eleven points. He initials each one.', news: 'Passenger sorry for eleven things', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'He reads out the whole list. There’s a test.', news: 'Road rage ends in written test', minutes: 10 },
      rough: { text: 'Everybody shouts for seven minutes. Nobody learns anything.', news: 'Nobody learns anything', minutes: 7 },
      fine: { text: 'He loses his place at item three and goes home.', news: 'Angry man loses his place' },
      brilliant: { text: 'He bursts into tears, hugs {driver} and lets you go first.', news: 'Angry man needed a hug', minutes: -4 },
    },
    specials: [
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: { text: 'Tiny gets out and asks him what’s wrong. She means it. The van leaves backwards.', news: 'Van meets {driver}, leaves backwards', minutes: -4 },
      },
      {
        trait: 'temper',
        choice: 0,
        good: true,
        outcome: {
          text: 'Sister Bernadette says one word. Birds leave the trees. The van reverses all the way home.',
          news: 'Nun says word',
          minutes: -6,
        },
      },
      {
        trait: 'bickering',
        choice: 0,
        good: true,
        outcome: { text: 'Keith and Marge start before he can. After a minute he asks if they’re all right.', news: 'Angry man worried about couple', minutes: -1 },
      },
    ],
  },
  {
    id: 'toll',
    title: 'The toll troll',
    tags: ['opportunity', 'traffic'],
    scene: 'toll',
    press: { section: 'Travel', shows: 'The troll' },
    cities: ['normal', 'fantasy'],
    setup: 'There’s a troll on the bridge. He’s got a hi-vis vest and a card reader.',
    choices: [
      { label: 'Answer his riddle' },
      {
        label: 'Pay the ƒ10',
        certain: { text: 'You get a receipt and a leaflet about bridges.', news: 'Troll gives receipt', money: -10, label: 'Troll' },
      },
    ],
    outcomes: {
      disaster: {
        text: 'The answer was “a towel”. It’s always “a towel”. You pay double.',
        news: 'It was a towel, says troll',
        minutes: 3,
        money: -20,
        label: 'Troll, double',
      },
      rough: { text: 'Wrong. He explains why, with a whiteboard.', news: 'Troll brings out whiteboard', minutes: 6 },
      fine: { text: 'Close enough. He gives you six out of ten and lifts the barrier.', news: 'Troll gives passenger six out of ten' },
      brilliant: { text: 'You ask him one back. He’s still thinking about it. The barrier’s up.', news: 'Troll still thinking', minutes: -4 },
    },
    variants: [
      { when: 'trollStrike', setup: 'There’s a troll on the bridge, with a card reader. The rest of them are on strike. He’s come in for the quiet.' },
    ],
    specials: [
      {
        trait: 'conspiracy',
        good: true,
        outcome: { text: 'Norman tells him who really built the bridge. He takes off his vest and resigns.', news: 'Bridge troll resigns', minutes: -3 },
      },
      {
        trait: 'getaway',
        good: true,
        outcome: { text: 'The troll knows Doris. He looks at the floor until you’ve gone.', news: 'Troll afraid of pensioner', minutes: -2 },
      },
    ],
  },
  {
    id: 'briefcase',
    title: 'On the back seat',
    tags: ['opportunity'],
    scene: 'briefcase',
    press: { section: 'Lost property', shows: 'The briefcase' },
    setup: 'Somebody’s left a briefcase in the back. It’s warm.',
    choices: [
      { label: 'Open it' },
      { label: 'Leave it alone', certain: { text: 'It makes a small noise, as if disappointed.', news: 'Briefcase disappointed' } },
    ],
    outcomes: {
      disaster: { text: 'Bees.', news: 'Bees', minutes: 8 },
      rough: { text: 'It’s a wig. It’s warm, and it seems to like you.', news: 'Warm wig takes to passenger', minutes: 4 },
      fine: { text: 'Sandwiches, and an envelope of money marked “sandwiches”.', news: 'Sandwich money found with sandwiches', money: 20, label: 'Sandwiches' },
      brilliant: { text: 'Unmarked notes, and a card that says “Sorry about the boat”.', news: 'Someone is sorry about boat', money: 40, label: 'Sorry about the boat' },
    },
    specials: [
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: {
          text: 'Steve says it’s evidence, in his opinion as a taxi driver. There’s a finder’s fee.',
          news: 'It’s evidence, says taxi driver',
          minutes: 1,
          money: 25,
          label: 'Finder’s fee',
        },
      },
      {
        trait: 'lunch',
        choice: 0,
        good: true,
        outcome: { text: 'It’s Terry’s lunch. He’s been looking for it since Sunday. He’s so happy he halves the fare.', news: 'Missing lunch found safe', refund: 0.5 },
      },
      {
        trait: 'onCall',
        choice: 0,
        good: true,
        outcome: {
          text: 'It’s a kidney. Dr Voss has been looking everywhere for that.',
          news: 'Lost kidney was on back seat',
          minutes: 2,
          money: 30,
          label: 'Kidney, returned',
        },
      },
    ],
  },
  {
    id: 'phone',
    title: 'On speakerphone',
    tags: ['conversation'],
    scene: 'phone',
    press: { section: 'Family', shows: 'The driver’s mother' },
    cities: ['normal', 'future'],
    not: ['cabby', 'vesper', 'unit404', 'flashstep', 'gearshift', 'hexa', 'maximus', 'momentum', 'mortimer', 'pompom', 'zip'],
    setup: '{driver}’s mum is on speakerphone. She knows you’re there.',
    choices: [
      { label: 'Say hello' },
      { label: 'Pretend to be asleep', certain: { text: 'She can hear you pretending.', news: 'Mother hears passenger pretending', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'She wants a word with you alone. {driver} pulls over and gets out.', news: 'Driver’s mother wants a word', minutes: 9 },
      rough: { text: 'You’re going for lunch on Sunday. It took a while to find a time.', news: 'Passenger going to lunch on Sunday', minutes: 6 },
      fine: { text: 'She can hear that you haven’t eaten. {driver} takes something off the fare.', news: 'Passenger hasn’t eaten, says mother', refund: 0.35 },
      brilliant: { text: 'She tells {driver} to give you your money back and sit up straight.', news: 'Driver told to sit up straight', refund: 1 },
    },
    specials: [
      {
        trait: 'bickering',
        good: false,
        outcome: { text: 'Keith’s mum asks if “that woman” is in the car. That woman is steering.', news: '“That woman” was steering', minutes: 6 },
      },
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: { text: 'Steve’s mum calls him “Detective”. He says it’s a nickname, and pays you to agree.', news: '“Detective” just a nickname', refund: 0.6 },
      },
    ],
  },
  {
    id: 'theory',
    title: 'A theory',
    tags: ['conversation'],
    scene: 'roundabout',
    press: { section: 'Opinion', shows: 'The roundabout' },
    not: ['driverGuy'],
    setup: '{driver} asks if you’ve ever really looked at a roundabout.',
    choices: [
      { label: '“Go on.”' },
      {
        label: '“No, thank you.”',
        certain: { text: '{driver} slows right down, so you can think about that.', news: 'Taxi slows down to make point', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: '{driver} goes round one eleven times, to show you.', news: 'Taxi proves point, eleven times', minutes: 10 },
      rough: { text: 'There are leaflets. There’s a quiz about the leaflets.', news: 'Taxi ride now includes quiz', minutes: 6 },
      fine: { text: 'You nod in the right places. {driver} takes something off the fare.', news: 'Passenger nods in right places', refund: 0.35 },
      brilliant: { text: '“That’s what they want us to think,” you say. {driver} turns off the meter.', news: '“That’s what they want us to think”', refund: 1 },
    },
    specials: [
      {
        trait: 'conspiracy',
        choice: 0,
        good: true,
        outcome: {
          text: 'Nobody’s ever said “go on” to Norman before. He needs a moment. Then he turns off the meter.',
          news: 'Man finally asked to go on',
          minutes: 1,
          refund: 1,
        },
      },
      {
        trait: 'conspiracy',
        choice: 1,
        good: false,
        outcome: { text: '“Then you’re one of them,” says Norman, and stops the car.', news: 'Passenger is one of them', stranded: true, refund: 0.5 },
      },
    ],
  },
  {
    id: 'hearse',
    title: 'The procession',
    tags: ['traffic', 'crowd'],
    scene: 'hearse',
    press: { section: 'Deaths', shows: 'The deceased' },
    cities: ['normal', 'fantasy'],
    setup: 'You’re stuck behind a funeral. People on the pavement are taking their hats off to you.',
    choices: [
      { label: 'Overtake', mod: -1 },
      { label: 'Buy a black hat, then overtake', cost: 5, costLabel: 'Black hat' },
    ],
    outcomes: {
      disaster: { text: 'You’re leading the funeral now. You do the eulogy.', news: 'Late passenger leads funeral', minutes: 10 },
      rough: { text: 'The hearse takes it personally. It overtakes you back, and brakes.', news: 'Hearse takes it personally', minutes: 7 },
      fine: { text: 'You slip past with your heads bowed.', news: 'Taxi overtakes funeral, sadly' },
      brilliant: { text: 'The hearse is late too. You race. Everyone agrees it’s what he’d have wanted.', news: 'Funeral turns into race', minutes: -6 },
    },
    specials: [
      {
        trait: 'noReflection',
        good: true,
        outcome: { text: 'Vesper knew the man in the hearse. They’re meeting up on Thursday. The cars pull over.', news: 'Dead man free on Thursday', minutes: -4 },
      },
      {
        trait: 'lucky',
        good: true,
        outcome: { text: 'Sister Bernadette says a quick prayer through the window. They wave you past.', news: 'Nun does funeral through window', minutes: -4 },
      },
      {
        trait: 'lunch',
        good: false,
        outcome: { text: 'There’s a buffet afterwards. Terry follows them all the way to it.', news: 'Taxi follows funeral to buffet', minutes: 8, refund: 0.5 },
      },
      {
        trait: 'amateurDj',
        good: true,
        outcome: {
          text: 'DJ Handbrake plays something respectful. It’s got an airhorn in it. The family ask for it again.',
          news: 'Airhorn a hit at funeral',
          minutes: 1,
          money: 25,
          label: 'Funeral booking',
        },
      },
    ],
  },
  {
    id: 'arrow',
    title: 'Flagged down',
    tags: ['medical'],
    scene: 'arrow',
    press: { section: 'Health', shows: 'The arrow' },
    setup: 'A man with an arrow through his hat waves you down. He says it’s only the hat. It isn’t only the hat.',
    choices: [
      { label: 'Take him to hospital' },
      { label: 'Wish him luck', certain: { text: 'He gives you a thumbs up. It takes him a few goes.', news: 'Man with arrow in hat says he’s fine' } },
    ],
    outcomes: {
      disaster: {
        text: 'He bleeds on your coat, then asks if you’ve got a different coat.',
        news: 'Injured man unhappy with coat',
        minutes: 8,
        money: -10,
        label: 'Dry cleaning',
      },
      rough: { text: 'The hospital’s shut for lunch. You try another one.', news: 'Hospital shuts for lunch', minutes: 6 },
      fine: { text: 'It’s on the way. He gives you some money, and the arrow.', news: 'Passenger given arrow', money: 20, label: 'Good deed' },
      brilliant: { text: 'He’s the mayor. Every light’s green from here.', news: 'Man with arrow is the mayor', minutes: -6, money: 10, label: 'The mayor' },
    },
    variants: [
      {
        when: 'zombies',
        setup: 'A man with a bite on his arm waves you down. He says it was a dog. It was not a dog.',
        outcomes: {
          disaster: { text: 'He goes very quiet, then very hungry. You finish the journey in the boot.', news: 'Passenger finishes journey in boot', minutes: 8 },
        },
      },
    ],
    specials: [
      {
        trait: 'onCall',
        good: true,
        outcome: {
          text: 'Dr Voss has the arrow out before the lights change. He pays on the spot.',
          news: 'Arrow out before lights change',
          minutes: 1,
          money: 40,
          label: 'Roadside surgery',
        },
      },
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: {
          text: 'Tiny pulls it out like a cork. He’s very brave about it. She has to sit down.',
          news: 'Arrow comes out like a cork',
          minutes: 2,
          money: 20,
          label: 'Good deed',
        },
      },
    ],
  },
  {
    id: 'update',
    title: 'Update available',
    tags: ['mechanical'],
    scene: 'update',
    press: { section: 'Technology', shows: 'The update' },
    onlyTrait: 'updates',
    weight: 4,
    setup: 'CABBY has pulled over to install update 1 of 214. It can’t be postponed. It was postponed yesterday.',
    choices: [
      { label: 'Read the terms', minutes: 5, mod: 3 },
      {
        label: 'Turn it off and on again',
        outcomes: {
          disaster: { text: 'It comes back on as a fridge.', news: 'Taxi comes back as fridge', stranded: true, refund: 1 },
          rough: { text: 'It introduces itself again. All of it.', news: 'Taxi introduces itself again', minutes: 6 },
          fine: { text: 'It comes back on and pretends nothing happened.', news: 'Taxi says nothing happened' },
          brilliant: { text: 'It comes back with no memory of the speed limit.', news: 'Taxi forgets speed limit', minutes: -7 },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'The new version doesn’t support roads. Somebody’s coming to collect it.', news: 'Taxi no longer supports roads', stranded: true, refund: 1 },
      rough: { text: 'The terms are ninety pages long. Page 61 is about your kidneys.', news: 'Kidneys covered on page 61', minutes: 6 },
      fine: { text: '“Bug fixes and improvements.” It isn’t scared of bridges any more.', news: 'Taxi no longer scared of bridges' },
      brilliant: { text: 'The new version has discovered overtaking.', news: 'Taxi discovers overtaking', minutes: -7 },
    },
  },
  {
    id: 'soup',
    title: 'Soup',
    tags: ['errand'],
    scene: 'soup',
    press: { section: 'Food', shows: 'The soup' },
    onlyTrait: 'lunch',
    weight: 1.2,
    setup: 'Terry is eating soup. Terry is also driving. He’s got two hands and three jobs.',
    choices: [
      { label: 'Hold the soup' },
      {
        label: 'Hold the wheel',
        outcomes: {
          disaster: { text: 'You clip a bollard. Then you clip the rest of them.', news: 'Passenger hits all the bollards', minutes: 9 },
          rough: { text: 'You’re a careful driver. People are overtaking on foot.', news: 'Taxi overtaken on foot', minutes: 5 },
          fine: { text: 'You’re better at this than Terry.', news: 'Passenger drives better than driver', minutes: -5 },
          brilliant: { text: 'You get every light on green. Terry has seconds.', news: 'Passenger drives, driver has seconds', minutes: -9 },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'It’s tomato. You look like a crime scene.', news: 'Crime scene was soup', minutes: 2, money: -10, label: 'Dry cleaning' },
      rough: { text: 'It’s very hot, and he isn’t coming back for it.', news: 'Passenger left holding soup', minutes: 3 },
      fine: { text: 'You’re trusted with the soup now. That comes with a discount.', news: 'Passenger trusted with soup', refund: 0.4 },
      brilliant: { text: 'It’s excellent soup. He gives you the recipe, and your money back.', news: 'Driver shares soup recipe', refund: 1 },
    },
  },
  {
    id: 'argument',
    title: 'Settle something',
    tags: ['conversation'],
    scene: 'argument',
    press: { section: 'Relationships', shows: 'The caravan' },
    onlyTrait: 'bickering',
    weight: 3,
    setup: 'Keith and Marge want you to settle something about a caravan. It isn’t about a caravan.',
    choices: [
      { label: 'Side with Marge' },
      {
        label: 'Side with Keith',
        outcomes: {
          disaster: { text: 'Marge pulls over until somebody apologises. It takes both of you.', news: 'Taxi waits for two apologies', minutes: 10 },
          rough: { text: 'Keith thanks you. Marge doesn’t. She’s the one with the map.', news: 'Woman won’t share map', minutes: 7 },
          fine: { text: 'Keith’s so happy he puts his foot down. Marge lets him, this once.', news: 'Man allowed to put foot down', minutes: -5 },
          brilliant: { text: 'Nobody’s ever agreed with Keith before. He takes you a way he’s never dared mention.', news: 'Man finally suggests quicker way', minutes: -9 },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'They’ve both gone quiet. It’s much worse.', news: 'Couple go quiet', minutes: 8 },
      rough: { text: 'They’ve found something they agree on. It’s you.', news: 'Couple agree it’s the passenger', minutes: 5 },
      fine: { text: '“Thank you,” says one of them. You don’t look up to see which. It’s off the fare.', news: 'One of couple says thank you', refund: 0.35 },
      brilliant: { text: 'They hold hands across the gearstick. Nobody charges you.', news: 'Couple hold hands across gearstick', refund: 1 },
    },
  },
  {
    id: 'race',
    title: 'At the lights',
    tags: ['conflict'],
    scene: 'race',
    press: { section: 'Sport', shows: 'The other car' },
    onlyTrait: 'speedDemon',
    weight: 3,
    setup: 'A small, loud car pulls up next to Kev and revs. Kev has waited his whole life for this.',
    choices: [
      { label: 'Let him have this' },
      { label: '“Please don’t.”', certain: { text: 'Kev drives at the speed limit. He’s sighing at every lamp post.', news: '{driver} obeys speed limit, sighs', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'Kev wins. The finish line was the river. The water’s only up to the doors.', news: '{driver} wins race into river', minutes: 10 },
      rough: { text: 'They both lose, to a milk float.', news: 'Milk float wins street race', minutes: 6 },
      fine: { text: 'It’s a draw. They swap numbers. They’ll be at each other’s weddings.', news: 'Street race ends in friendship' },
      brilliant: { text: 'Kev wins by a street. It was your street.', news: 'Taxi wins race by a street', minutes: -8 },
    },
  },
  /* Places */

  {
    id: 'one-way',
    title: 'One way',
    tags: ['route'],
    scene: 'oneWay',
    press: { section: 'Travel', shows: 'The horse' },
    districts: ['oldToll'],
    setup: 'Every street in Old Toll is one way. It’s always the other way.',
    choices: [
      { label: 'Reverse the whole way' },
      { label: 'Follow the signs', certain: { text: 'You see all of Old Toll, twice. It’s very pretty.', news: 'Old Toll seen twice in one day', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve reversed into the museum. They’ve put a rope round you.', news: 'Museum gains taxi', minutes: 11 },
      rough: { text: 'A horse and cart is coming the other way. The horse has been here since 1840.', news: 'Horse stuck since 1840', minutes: 7 },
      fine: { text: 'Technically, you were facing the right way.', news: 'Taxi was facing the right way' },
      brilliant: { text: 'You reverse past the whole queue. In Old Toll that counts as leaving.', news: 'Taxi leaves town backwards', minutes: -6 },
    },
  },
  {
    id: 'baggage',
    title: 'Baggage reclaim',
    tags: ['opportunity', 'traffic'],
    scene: 'baggage',
    press: { section: 'Travel', shows: 'Baggage reclaim' },
    districts: ['upperIdling'],
    setup: 'The belt at the airport’s broken, so they’re using the roundabout. Suitcases are going round it. People are waiting.',
    choices: [
      { label: 'Grab a suitcase' },
      {
        label: 'Go round with them',
        certain: { text: 'It takes four laps to find a gap. A family waves each time.', news: 'Family waves at taxi, four times', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: 'There’s a man in it. He asks if this is Lisbon. You have to tell him.', news: 'Man in suitcase isn’t in Lisbon', minutes: 10 },
      rough: { text: 'The owner chases you round it. You both go round for some time.', news: 'Owner chases own suitcase', minutes: 6 },
      fine: { text: 'The case has eleven hotel towels in it, and the money its owner saved by not buying any.', news: 'Eleven hotel towels found', money: 20, label: 'Lost luggage' },
      brilliant: { text: 'It’s somebody’s holiday money. It’s having a nicer time with you.', news: 'Holiday money having nice time', money: 35, label: 'Lost luggage' },
    },
  },
  {
    id: 'gull',
    title: 'The gull',
    tags: ['animal'],
    scene: 'gull',
    press: { section: 'Wildlife', shows: 'The gull' },
    districts: ['laybyOnSea'],
    setup: 'A seagull’s got {driver}’s phone. It’s on the roof of the car. It’s scrolling.',
    choices: [
      { label: 'Negotiate' },
      { label: 'Buy it a chip first', cost: 5, costLabel: 'A chip', mod: 1 },
    ],
    outcomes: {
      disaster: { text: 'It’s booked its own cab. It’s taken yours.', news: 'Gull takes taxi', stranded: true, refund: 1 },
      rough: { text: 'It wants chips. You queue for chips.', news: 'Gull wants chips, gets chips', minutes: 7 },
      fine: { text: 'It swaps the phone for your sandwich.', news: 'Gull swaps phone for sandwich' },
      brilliant: { text: 'It’s found a quicker route. It won’t say how.', news: 'Gull finds quicker route', minutes: -6 },
    },
    specials: [
      {
        trait: 'intimidating',
        good: true,
        outcome: {
          text: 'Tiny holds out her hand. The gull gives her the phone, then two more phones.',
          news: 'Gull returns three phones',
          money: 20,
          label: 'Lost property',
        },
      },
      {
        trait: 'lunch',
        good: false,
        outcome: { text: 'Terry offers it a chip. They get talking. They’ve got a lot in common.', news: 'Man and gull get talking', minutes: 7, refund: 0.3 },
      },
    ],
  },

  /* City conditions */

  {
    id: 'underpass',
    title: 'The underpass',
    tags: ['route', 'traffic'],
    scene: 'flood',
    press: { section: 'Weather', shows: 'The underpass' },
    needs: ['rain'],
    setup: 'The underpass has flooded. There’s a man in it in a dinghy. He’ll tow you across for ƒ10.',
    choices: [
      { label: 'Drive through it' },
      {
        label: 'Pay the man in the dinghy',
        cost: 10,
        costLabel: 'Dinghy',
        certain: { text: 'He rows slowly, and tells you what happened to his last passengers.', news: 'Underpass gets ferry service', minutes: 2 },
      },
    ],
    outcomes: {
      disaster: { text: 'The car floats. It’s never handled better. It’s going the wrong way.', news: 'Taxi makes good boat', minutes: 10 },
      rough: { text: 'It’s deeper than it looked. There’s a fish by your foot. It isn’t worried.', news: 'Fish found in taxi, not worried', minutes: 7 },
      fine: { text: 'You get through with your feet up.', news: 'Passenger puts feet up' },
      brilliant: { text: 'Everyone else has stopped. You’ve got the whole road, and most of the river.', news: 'Taxi gets river to itself', minutes: -6 },
    },
    specials: [
      {
        trait: 'speedDemon',
        choice: 0,
        good: false,
        outcome: { text: 'For a moment you’re a boat. Then you’re a submarine.', news: 'Taxi now a submarine', minutes: 9, refund: 0.4 },
      },
    ],
  },
  {
    id: 'fog-bank',
    title: 'By smell',
    tags: ['route', 'traffic'],
    scene: 'fog',
    press: { section: 'Weather', shows: 'Fog' },
    needs: ['fog'],
    setup: 'The fog’s so thick that {driver} is driving by smell.',
    choices: [
      { label: 'Get out and walk in front' },
      { label: 'Crawl along', certain: { text: 'You’re overtaken by a man with a pram. Then by the pram.', news: 'Taxi overtaken by pram', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve been leading the wrong car. It was a nicer car. They’ll miss you.', news: 'Passenger leads wrong car through fog', minutes: 9 },
      rough: { text: 'You’ve been following a man with a torch. He’s looking for his dog.', news: 'Taxi joins search for dog', minutes: 6 },
      fine: { text: 'You find the road by falling off the kerb.', news: 'Passenger finds road by falling' },
      brilliant: { text: 'The fog lifts for nine seconds. It turns out you’re nearly there.', news: 'Fog lifts for nine seconds', minutes: -9 },
    },
    specials: [
      {
        trait: 'localExpert',
        good: true,
        outcome: { text: 'Norman never believed what he could see anyway. He doesn’t even slow down.', news: 'Driver hadn’t noticed fog', minutes: -5 },
      },
      {
        trait: 'nightsOnly',
        good: true,
        outcome: { text: 'The fog lets Vesper through. It seems to know him. It may be with him.', news: 'Fog says it’s with the driver', minutes: -5 },
      },
    ],
  },
  {
    id: 'fans',
    title: 'Which blue?',
    tags: ['crowd', 'conflict'],
    scene: 'fans',
    press: { section: 'Sport', shows: 'One of the blues' },
    needs: ['derby'],
    setup: 'Forty fans have stopped the car to ask who you support. Half are in blue. The others are in a very slightly different blue.',
    choices: [
      { label: 'Pick a blue' },
      {
        label: 'Sell them a scarf',
        outcomes: {
          disaster: { text: 'It’s the third blue. Now there are three sides, and you’re in the middle of them.', news: 'Third blue found', minutes: 8, money: -10, label: 'Scarf damages' },
          rough: { text: 'They want to see it washed first. There’s a launderette, and you’re paying.', news: 'Fans insist on clean scarf', minutes: 3, money: -15, label: 'Launderette' },
          fine: { text: 'Somebody buys it for more than it cost. It was your sleeve.', news: 'Sleeve sold as scarf', minutes: 1, money: 10, label: 'Scarf' },
          brilliant: { text: 'Both sides want it. The bidding goes on while {driver} drives gently away.', news: 'Rivals bid as taxi leaves', money: 10, label: 'Scarf' },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'Wrong blue. You’re the ball now.', news: 'Passenger used as ball', minutes: 11 },
      rough: { text: 'You have to sing all nine verses. There’s a verse about your car.', news: 'Fans add verse about taxi', minutes: 8 },
      fine: { text: 'Right blue. They kiss the bonnet and let you go.', news: 'Fans kiss taxi' },
      brilliant: { text: 'Right blue. They pick the car up and carry it past the traffic.', news: 'Fans carry taxi past traffic', minutes: -8 },
    },
    specials: [
      {
        trait: 'amateurDj',
        choice: 0,
        good: true,
        outcome: {
          text: 'DJ Handbrake plays the one song both sides know. They hug. They throw coins, and miss on purpose.',
          news: 'Rival fans hug, blame DJ',
          minutes: -1,
          money: 25,
          label: 'Thrown at you',
        },
      },
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny supports the referee. Nobody has anything to say about that.', news: 'Woman supports referee', minutes: -3 },
      },
    ],
  },
  {
    id: 'bus-stop',
    title: 'The bus stop',
    tags: ['opportunity', 'conversation'],
    scene: 'busStop',
    press: { section: 'Travel', shows: 'The queue' },
    needs: ['strike'],
    setup: 'There are thirty people at the bus stop. There hasn’t been a bus since Monday. They’ve seen your empty seats.',
    choices: [
      { label: 'Take three of them' },
      { label: 'Don’t make eye contact', certain: { text: 'One of them mouths a word at you. It’s a short word.', news: 'Short word mouthed at taxi' } },
    ],
    outcomes: {
      disaster: { text: 'You said three. You’re a bus now. You have to stop at all the stops.', news: 'Taxi is now a bus', minutes: 10 },
      rough: { text: 'They live in three different directions. They take a vote.', news: 'Taxi route goes to vote', minutes: 7 },
      fine: { text: 'They all chip in.', news: 'Strangers chip in', money: 20, label: 'Fellow passengers' },
      brilliant: {
        text: 'One of them’s a bus driver. She takes over, and takes the bus lane.',
        news: 'Bus driver takes over taxi',
        minutes: -6,
        money: 10,
        label: 'Fellow passengers',
      },
    },
  },
  {
    id: 'away-end',
    title: 'The away fans',
    tags: ['crowd', 'opportunity'],
    scene: 'drum',
    press: { section: 'Sport', shows: 'The drum' },
    needs: ['derby', 'strike'],
    setup: 'There aren’t any buses, so all the visiting fans would like a lift. There are six hundred of them, and a drum.',
    choices: [
      { label: 'Let the drum in' },
      {
        label: 'Take just the drummer',
        outcomes: {
          disaster: { text: 'The drummer won’t get in without the drum, and the drum won’t get in without the others.', news: 'Drum refuses to travel alone', minutes: 9 },
          rough: { text: 'He practises all the way. He has to stop and start again whenever you turn.', news: 'Drummer practises in taxi', minutes: 3, money: -10, label: 'New headrest' },
          fine: { text: 'He pays his share and taps along quietly. Nobody expected that of him.', news: 'Drummer quiet, say witnesses', minutes: 1, money: 15, label: 'Drummer' },
          brilliant: { text: 'Six hundred people follow the drummer, and they all chip in for his seat.', news: 'Six hundred chip in for drummer', minutes: -4, money: 30, label: 'Whip-round' },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'They’re all in. You’re on the roof.', news: 'Six hundred fit in one taxi', minutes: 12 },
      rough: { text: 'The drum gets a seat. You don’t.', news: 'Drum gets seat', minutes: 9 },
      fine: { text: 'The drum pays its way.', news: 'Drum pays its own fare', money: 25, label: 'A drum' },
      brilliant: { text: 'Six hundred people push. You’ve never gone this fast.', news: 'Taxi runs on six hundred fans', minutes: -9 },
    },
  },
  {
    id: 'slow-man',
    title: 'A slow man',
    tags: ['medical'],
    scene: 'zombie',
    press: { section: 'Health', shows: 'A dead man' },
    needs: ['zombies'],
    setup: 'A man’s walking very slowly in front of the car with his arms out. He’s either dead or he’s from the council.',
    choices: [
      { label: 'Give him a lift' },
      { label: 'Drive round him', certain: { text: 'He waves goodbye. The hand keeps going.', news: 'Man waves hand off', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'There were four hundred behind him. They’re very polite, and they all want the front seat.', news: 'Four hundred dead want front seat', minutes: 10 },
      rough: { text: 'He eats a headrest. He says sorry, in a way.', news: 'Dead man eats headrest', minutes: 6 },
      fine: { text: 'He sits quietly and pays in very old money.', news: 'Dead man pays his fare', money: 25, label: 'Old money' },
      brilliant: { text: 'The others see him in the front and let you through. You’re one of them now, for traffic purposes.', news: 'Passenger dead, for traffic purposes', minutes: -8 },
    },
    specials: [
      {
        trait: 'onCall',
        good: true,
        outcome: {
          text: 'Dr Voss takes his pulse, for the paperwork. She’s had patients in worse shape, and this one pays.',
          news: 'Dead man sees doctor, pays',
          minutes: 1,
          money: 35,
          label: 'Consultation',
        },
      },
      {
        trait: 'nightsOnly',
        good: true,
        outcome: { text: '“Evening, sir,” says the dead man to Vesper, and tells the others to get off the road.', news: '“Evening, sir,” says dead man', minutes: -5 },
      },
      {
        trait: 'lunch',
        choice: 0,
        good: true,
        outcome: { text: 'Terry gives him a pie. He prefers the pie. Word gets round, and it’s all pies now.', news: 'Dead prefer pies', minutes: 1, refund: 0.5 },
      },
    ],
  },
  {
    id: 'ufo',
    title: 'A fare from above',
    tags: ['conversation', 'opportunity'],
    scene: 'ufo',
    press: { section: 'World', shows: 'The visitors' },
    needs: ['aliens'],
    setup: 'A beam of light lifts the car a foot off the road. A voice asks if you’re going anywhere near the government.',
    choices: [
      { label: '“We can drop you off.”' },
      { label: 'Sell them a map, at a loss', cost: 15, costLabel: 'A map', mod: 2 },
    ],
    outcomes: {
      disaster: { text: 'They put you back in the wrong week. It gets sorted out, but there’s a form.', news: 'Taxi returned to wrong week', minutes: 10 },
      rough: { text: 'They don’t understand seatbelts. There are so many arms.', news: 'Aliens struggle with seatbelts', minutes: 6 },
      fine: { text: 'They pay in a metal that isn’t on the list.', news: 'Aliens pay fare in unknown metal', money: 35, label: 'Unknown metal' },
      brilliant: { text: 'They avoid the traffic by leaving the planet. You’re back in a minute.', news: 'Taxi briefly leaves planet', minutes: -11 },
    },
    specials: [
      {
        trait: 'conspiracy',
        good: true,
        outcome: {
          text: '“Told you,” says Norman, to everybody he’s ever met. They know him by name. They take you the quick way.',
          news: '{driver} was right',
          minutes: -9,
          refund: 1,
        },
      },
      {
        trait: 'selfDriving',
        good: true,
        outcome: { text: 'CABBY and the ship swap numbers. The beam carries you as far as the lights.', news: 'Taxi gets spaceship’s number', minutes: -5 },
      },
    ],
  },
  {
    id: 'tentacle',
    title: 'In the road',
    tags: ['animal', 'traffic'],
    scene: 'tentacle',
    press: { section: 'Wildlife', shows: 'Part of it' },
    needs: ['deepOne'],
    setup: 'There’s a tentacle across the harbour road. It’s longer than the harbour road.',
    choices: [
      { label: 'Drive over it' },
      { label: 'Take a run-up', minutes: 2, mod: 1 },
    ],
    outcomes: {
      disaster: { text: 'It picks the car up, reads the number plate and puts you down facing the other way.', news: 'Tentacle turns taxi round', minutes: 13 },
      rough: { text: 'It’s got the wing mirror. It’s looking at itself.', news: 'Tentacle sees itself in mirror', minutes: 9 },
      fine: { text: 'Bump. Bump. Bump. Nobody says anything.', news: 'Three bumps go unmentioned' },
      brilliant: { text: 'It’s ticklish. It throws you most of the way there.', news: 'Tentacle is ticklish', minutes: -10 },
    },
    specials: [
      {
        trait: 'temper',
        good: true,
        outcome: { text: '“Not today,” says Sister Bernadette, to something older than the sea. It goes back in.', news: 'Nun tells monster “not today”', minutes: -5 },
      },
      {
        trait: 'lunch',
        good: true,
        outcome: { text: 'Terry looks at it for a while and asks if anybody’s got a lemon. It leaves.', news: 'Sea monster leaves over lemon', minutes: -4 },
      },
      {
        trait: 'nightsOnly',
        good: true,
        outcome: { text: 'Vesper gets out and bows. It bows back. It takes a while, there’s a lot of it. It clears the road.', news: 'Sea monster bows to taxi driver', minutes: -5 },
      },
    ],
  },
  ...SIGNATURES,
  ...ONAIR_SIGNATURES,
  ...SCIFI_SIGNATURES,
];

export const ENCOUNTERS: readonly Encounter[] = [...list, ...NORMAL_ENCOUNTERS, ...FUTURE_ENCOUNTERS, ...FANTASY_ENCOUNTERS, ...ELDRITCH_ENCOUNTERS, ...INSPECTIONS, ...RETURN_ENCOUNTERS];

const byId = new Map(ENCOUNTERS.map((encounter) => [encounter.id, encounter]));

export function encounter(id: string): Encounter {
  const found = byId.get(id);
  if (!found) throw new Error(`No encounter called ${id}`);
  return found;
}
