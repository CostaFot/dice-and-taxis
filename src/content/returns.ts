import type { Encounter } from '../game/types.ts';

/**
 * Old encounters that come back for somebody who's been at it a while, to be harder and to pay better. Each one
 * only turns up once the player has had the one it `recalls`. None of the specials carry over: the old tricks
 * don't work twice. How often is `COMEBACK` in `tuning.ts`.
 */
export const RETURN_ENCOUNTERS: readonly Encounter[] = [
  {
    id: 'geese-return',
    recalls: 'geese',
    title: 'The geese, again',
    tags: ['animal', 'traffic'],
    scene: 'geese',
    press: { section: 'Wildlife', shows: 'Most of the geese' },
    cities: ['normal', 'future', 'fantasy'],
    setup: 'The geese are back. There are more of them now, and the one at the front has a map with your cab circled on it.',
    outcomes: {
      disaster: { text: 'They hold a meeting. You’re the only thing they’ve got to talk about, and it runs long.', news: 'Geese hold long meeting about taxi', minutes: 12 },
      rough: { text: 'They surround the cab and walk with you, very slowly, the wrong way.', news: 'Geese escort taxi the wrong way', minutes: 8 },
      fine: { text: 'The one with the map turns it the right way up and lets you go.', news: 'Goose had map upside down', minutes: 1 },
      brilliant: {
        text: 'They’ve heard about you. They stop the traffic both ways, and one drops a coin in your lap.',
        news: 'Geese stop traffic for passenger',
        minutes: -7,
        money: 20,
        label: 'From the geese',
      },
    },
  },
  {
    id: 'toll-return',
    recalls: 'toll',
    title: 'The troll, again',
    tags: ['opportunity', 'traffic'],
    scene: 'toll',
    press: { section: 'Travel', shows: 'The troll, qualified' },
    cities: ['normal', 'fantasy'],
    setup: 'The troll on the bridge has been to night school. He’s got a harder riddle, a bigger card reader and a certificate.',
    choices: [
      { label: 'Answer his riddle' },
      {
        label: 'Pay the ƒ20',
        certain: { text: 'You get a receipt, and he shows you the certificate. Twice.', news: 'Troll shows certificate twice', money: -20, label: 'Troll, qualified' },
      },
    ],
    outcomes: {
      disaster: { text: 'The answer was “two towels”. He’s been working on it all year. You pay the new price.', news: 'It was two towels, says troll', minutes: 5, money: -35, label: 'Troll, qualified' },
      rough: { text: 'It’s a riddle in three parts, with a short break after the second one.', news: 'Troll riddle has interval', minutes: 9 },
      fine: { text: 'You get it. He writes your answer down for next year’s class.', news: 'Answer added to troll course' },
      brilliant: { text: 'You answer before he’s finished asking. He has to give you the night school’s prize money.', news: 'Passenger wins troll prize', minutes: -5, money: 15, label: 'Troll prize' },
    },
  },
  {
    id: 'road-rage-return',
    recalls: 'road-rage',
    title: 'The list, again',
    tags: ['conflict', 'traffic'],
    scene: 'van',
    press: { section: 'Letters', shows: 'A longer complaint' },
    cities: ['normal', 'future'],
    setup: 'The man with the laminated list is back to shout at {driver}. It’s a ring binder now, and he’s brought his mother.',
    choices: [
      { label: 'Leave it to {driver}' },
      {
        label: 'Say sorry again',
        certain: { text: 'You apologise for all thirty points. His mother checks that you mean each one.', news: 'Passenger sorry for thirty things', minutes: 5 },
      },
    ],
    outcomes: {
      disaster: { text: 'His mother has a list too. Hers is longer, and she reads it slowly.', news: 'Angry man’s mother also has a list', minutes: 14 },
      rough: { text: 'He goes through the binder one section at a time. There are coloured tabs.', news: 'Road rage now has coloured tabs', minutes: 10 },
      fine: { text: 'He can’t find the right page, and his mother says it’s time for tea.', news: 'Road rage stopped for tea' },
      brilliant: { text: 'His mother takes your side. She fines him ƒ20 and gives it to you.', news: 'Mother fines angry man', minutes: -6, money: 20, label: 'From his mother' },
    },
  },
  {
    id: 'hearse-return',
    recalls: 'hearse',
    title: 'The procession, again',
    tags: ['traffic', 'crowd'],
    scene: 'hearse',
    press: { section: 'Deaths', shows: 'The family' },
    cities: ['normal', 'fantasy'],
    setup: 'It’s another funeral for the same family. Somebody recognises you, and waves you up to the front of it.',
    choices: [
      { label: 'Overtake' },
      {
        label: 'Join them',
        certain: { text: 'They’ve got you down for two readings and a song.', news: 'Late passenger sings at funeral', minutes: 6 },
      },
    ],
    outcomes: {
      disaster: { text: 'You’re carrying one end. It’s a long way, and it’s all uphill.', news: 'Passenger carries one end', minutes: 14 },
      rough: { text: 'The family stop in the road to ask where you’ve been all this time.', news: 'Family ask where passenger’s been', minutes: 9 },
      fine: { text: 'You nod to the ones you know, and they let you through.', news: 'Taxi nodded through funeral', minutes: 1 },
      brilliant: { text: 'They clear the road for you, and somebody hands you an envelope. You’re in the will.', news: 'Taxi passenger named in will', minutes: -6, money: 40, label: 'The will' },
    },
  },
  {
    id: 'celebrity-return',
    recalls: 'celebrity',
    title: 'Is that him again?',
    tags: ['opportunity', 'crowd'],
    saysAs: ['opportunity'],
    scene: 'celebrity',
    press: { section: 'Showbiz', shows: 'Chip Vanderloin, crying' },
    cities: ['normal', 'future'],
    setup: 'Chip Vanderloin is waving at your cab again. He’s making “Dogs Can’t Testify 2”, and he wants you to play yourself.',
    choices: [
      { label: 'Do the scene' },
      { label: 'Drive on', certain: { text: 'He takes it badly. He does the whole final speech at your window.', news: 'Film star gives speech at window', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You say your one line fifty times. He keeps crying in the wrong place.', news: 'Passenger says one line fifty times', minutes: 13 },
      rough: { text: 'He wants to practise first. You play the judge, and then the dog.', news: 'Passenger made to play dog', minutes: 8 },
      fine: { text: 'It’s one line and one take. He pays you out of his own wallet.', news: 'Passenger gets paid film role', money: 30, label: 'Film fee' },
      brilliant: { text: 'You’re better than he is. He pays your fare and asks you not to be in the third one.', news: 'Film star asks passenger to stop', refund: 1 },
    },
  },
  {
    id: 'roadworks-return',
    recalls: 'roadworks',
    title: 'Roadworks, phase two',
    tags: ['traffic', 'route'],
    scene: 'roadworks',
    press: { section: 'Travel', shows: 'Twice the roadworks' },
    cities: ['normal', 'future'],
    setup: 'The sign says that phase two has started. It’s the same man, with a second cone and a grudge.',
    choices: [
      { label: 'Go between the cones' },
      { label: 'Wait your turn', certain: { text: 'He makes you wait for both cones. He checks on each of them first.', news: 'Passenger looks at two cones', minutes: 5 } },
    ],
    outcomes: {
      disaster: { text: 'It’s a deeper kind of wet cement. A small plaque goes up with your name on it.', news: 'Plaque marks passenger in cement', minutes: 14 },
      rough: { text: 'He throws the first cone. He saves the second one for later.', news: 'Man keeps spare cone for later', minutes: 9 },
      fine: { text: 'You squeeze through. He writes down your number, very slowly.', news: 'Man writes down taxi’s number' },
      brilliant: { text: 'He’s so impressed that he opens the best road, which he’s been saving for himself.', news: 'Man opens best road for passenger', minutes: -8 },
    },
  },
];
