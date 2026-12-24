import type { Encounter } from '../../game/types.ts';

/**
 * What happens to you in Eldritch City and nowhere else: one for each of its conditions, one for each
 * of its two drivers, and some that can happen on any day. The ones for any city are in `../encounters.ts`.
 */
export const ELDRITCH_ENCOUNTERS: readonly Encounter[] = [
  {
    id: 'here-on-business',
    title: 'Here on business',
    tags: ['conversation', 'route'],
    saysAs: ['conversation'],
    scene: 'fogGuest',
    press: { section: 'Weather', shows: 'The fog' },
    needs: ['visitingFog'],
    setup: 'The fog’s got into the car. It’s sitting next to you with a briefcase on its knee. It’s looking at its watch.',
    choices: [
      { label: 'Ask where it’s going' },
      { label: 'Open a window', certain: { text: 'The fog goes out through the window. It’s so polite about it that it takes four minutes. It’s left you its card, and the card’s damp.', news: 'Fog leaves through window, politely', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'The fog’s going everywhere, it says. It would like to stop in every street, and it needs a receipt for each one.', news: 'Fog wants receipt for everywhere', minutes: 10 },
      rough: { text: 'The fog’s in the wrong city. It’s very embarrassed about it, and that makes it thicker. Nobody can see a thing.', news: 'Fog in wrong city, getting thicker', minutes: 6 },
      fine: { text: 'The fog gets out at the bank, and goes in. Nobody in there seems to have noticed it. You think that might be its job.', news: 'Fog gets out at bank', minutes: 1 },
      brilliant: { text: 'The fog’s going the same way as you. It lifts off one street at a time, and holds it up until you’re through.', news: 'Fog lifts for taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'selfDriving',
        good: false,
        outcome: { text: 'CABBY asks the fog to prove that it isn’t a robot. It’s got to click on every picture with a bus in it. The fog’s doing its best.', news: 'Fog asked to find the buses', minutes: 7 },
      },
      {
        trait: 'runwayMentality',
        good: true,
        outcome: { text: 'Captain Altitude asks the fog to put its briefcase under the seat in front. They’ve flown together before. It clears the road for him.', news: 'Fog clears road for captain', minutes: -5 },
      },
    ],
  },
  {
    id: 'the-spare-one',
    title: 'The spare one',
    tags: ['route', 'animal'],
    saysAs: ['route'],
    scene: 'twoMoons',
    press: { section: 'Science', shows: 'The second moon' },
    needs: ['secondMoon'],
    setup: 'The second moon’s come down for a closer look. It’s in the road, and it’s about as big as a bus.',
    choices: [
      { label: 'Go round the back of it' },
      { label: 'Tell it that it’s lovely', certain: { text: 'All day, the moon’s wanted somebody to call it lovely. It’s so happy that it glows. Nobody can see to drive for four minutes.', news: 'Moon told it’s lovely, glows', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'There’s a door in the back of the moon, and you’ve driven in through it. It’s very hard to reverse out of a moon.', news: 'Taxi has to reverse out of moon', minutes: 10 },
      rough: { text: 'You go round the back of the moon, and then the front, and then the back. You can’t stop. The taxi’s in orbit.', news: 'Taxi goes into orbit', minutes: 7 },
      fine: { text: 'There’s a man behind the moon, with a ladder and a tin of paint. He asks you not to tell anybody.', news: 'Man with ladder seen behind moon' },
      brilliant: { text: 'The moon’s going down, and it pulls things along with it. You’re there before {driver} has let the handbrake off.', news: 'Moon pulls taxi across city', minutes: -6 },
    },
    specials: [
      {
        trait: 'tidal',
        good: true,
        outcome: { text: 'Two moons make twice as many tides, and Evelyn’s had to change for every one. She tells the new moon that the old one was plenty. It goes in.', news: 'Second moon told that one’s plenty', minutes: -5 },
      },
      {
        trait: 'conspiracy',
        good: false,
        outcome: { text: 'Norman always said that there were two moons. He rang everybody about it, and nobody rang him back. He’s ringing them all again now.', news: 'Man rings everybody about moon', minutes: 7 },
      },
    ],
  },
  {
    id: 'from-underneath',
    title: 'From underneath',
    tags: ['mechanical', 'traffic'],
    saysAs: ['mechanical'],
    scene: 'rainUp',
    press: { section: 'Weather', shows: 'The rain, leaving' },
    needs: ['risingRain'],
    setup: 'The rain’s falling upwards. It’s coming in through the floor of the taxi, and going out through the roof. You’re in its way.',
    choices: [
      { label: 'Sit on your umbrella' },
      { label: 'Wait for it to stop', certain: { text: 'The rain stops, and hangs in the air. It hasn’t decided which way to go next. You drive off while it’s still thinking.', news: 'Rain stops halfway up', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'Your umbrella opens. The rain pushes it up, and the taxi goes with it. You’re over the chimneys. It’s never worked so well before.', news: 'Umbrella works, taxi over chimneys', minutes: 10 },
      rough: { text: 'The rain’s filled your pockets from the bottom. There’s a fish in one of them. The fish is as surprised as you are.', news: 'Fish found in passenger’s pocket', minutes: 6 },
      fine: { text: 'Your shoes are soaked. Your hair’s standing straight up, and it’s never looked better.', news: 'Passenger’s hair perfect, feet wet' },
      brilliant: { text: 'The rain lifts the taxi just off the road. It slides the whole way there, and {driver} steers with the door.', news: 'Taxi slides across city on rain', minutes: -6 },
    },
    specials: [
      {
        trait: 'literal',
        good: true,
        outcome: { text: 'You ask Mr Gloopkins to put his foot down. He puts all of himself down. He’s the floor now, and the rain can’t get in. He loves it.', news: 'Taxi driver now floor of taxi', minutes: -4 },
      },
      {
        trait: 'efficiency',
        good: false,
        outcome: { text: 'Ms Tanaka stops, and tells the rain off. It’s gone up without a permission slip. It has to come down, and start again.', news: 'Rain told to come down, start again', minutes: 6 },
      },
    ],
  },
  {
    id: 'what-was-it-for',
    title: 'Three hundred years',
    tags: ['conversation', 'crowd'],
    saysAs: ['conversation'],
    scene: 'starRobes',
    press: { section: 'Clubs', shows: 'The secretary' },
    needs: ['starsRight'],
    setup: 'The stars are right at last. Some people in robes have waited three hundred years for this. They’ve forgotten what it was for.',
    choices: [
      { label: 'Have a guess' },
      { label: 'Help them look it up', certain: { text: 'You find the answer in one of their old books. They were waiting for dinner. Somebody had booked a table.', news: 'Stars right for dinner booking', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You guess right. They’re so grateful that they start the ceremony at once. Most of the ceremony is you.', news: 'Passenger guesses ancient secret', minutes: 10 },
      rough: { text: 'They try your guess. There’s a flash, and the shop behind you isn’t there any more. So it wasn’t that. They ask you to guess again.', news: 'Shop gone after wrong guess', minutes: 7 },
      fine: { text: 'You ask if they were only waiting for a nice day out. They look at each other. Every one of them’s brought sandwiches.', news: 'Ancient order goes on picnic', minutes: 1 },
      brilliant: { text: 'You say that they were waiting to help you get through. They look it up, and you’re right. They pick up the taxi, and carry it.', news: 'Ancient order carries taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'temptingOffer',
        good: true,
        outcome: { text: 'Hexa looks out of the window, and they all kneel down. They’d been waiting for a cat. She asks for the road, and something in a small dish.', news: 'Ancient order fetches small dish', minutes: -5 },
      },
      {
        trait: 'temporalShift',
        good: false,
        outcome: { text: 'Professor Chronos goes back three hundred years to ask somebody. She meets herself there. The other professor knows, but she isn’t allowed to say.', news: 'Professor not allowed to tell self', minutes: 6 },
      },
      {
        trait: 'showstopper',
        good: true,
        outcome: { text: 'Carrie Mehome steps out, and says that they were waiting for her. Nobody’s got a better idea. They throw petals the whole way there.', news: 'Ancient prophecy was about singer', minutes: -5 },
      },
    ],
  },
  {
    id: 'a-lovely-day',
    title: 'A lovely day',
    tags: ['crowd', 'traffic'],
    saysAs: ['crowd'],
    scene: 'greenBeach',
    press: { section: 'Weather', shows: 'The beach, on the ring road' },
    needs: ['greenSun'],
    setup: 'The sun’s out, and it’s green. Everybody’s lying on a towel in the middle of the road. They ask if you’re stopping.',
    choices: [
      { label: 'Drive between the towels' },
      { label: 'Stop for a minute', certain: { text: 'It’s a very nice minute, and it lasts for four. You’ve caught a bit of the sun. The sun says that it’d like it back.', news: 'Passenger catches sun, returns it', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'Everybody turns over at once. They’ve done their backs, and now they’re doing their fronts. That’s going to take another hour.', news: 'Everybody turns over', minutes: 9 },
      rough: { text: 'Somebody’s put a towel on the taxi. That means that it’s theirs until they get back. They’ve gone for a swim.', news: 'Taxi reserved with towel', minutes: 6 },
      fine: { text: 'They all lift their feet up, so that you can get past. You say thank you to every one of them.', news: 'Passenger thanks whole beach', minutes: 1 },
      brilliant: { text: 'The green sun makes things grow. The taxi’s forty feet long now, so the front of it’s nearly there already.', news: 'Green sun makes taxi forty feet long', minutes: -6 },
    },
    specials: [
      {
        trait: 'lunch',
        good: false,
        outcome: { text: 'Barry unwraps a sandwich. That’s how a picnic starts, he says. Now there’s a blanket down, and you’re sitting on it.', news: 'Sandwich turns into picnic', minutes: 7 },
      },
      {
        trait: 'electricBoost',
        good: true,
        outcome: { text: 'Voltage holds a wire up to the sun, and the battery’s full in a second. The taxi’s humming. It can’t wait to use it all.', news: 'Taxi plugged into sun', minutes: -6 },
      },
    ],
  },
  {
    id: 'the-tide-is-early',
    title: 'It hasn’t got an appointment',
    tags: ['errand', 'conversation'],
    saysAs: ['errand'],
    scene: 'tideGuest',
    press: { section: 'Weather', shows: 'The tide, and a bell' },
    needs: ['highTide'],
    setup: 'The tide’s come in, and it’s come into the taxi. It’s up to your knees, and it’s going through your bag.',
    choices: [
      { label: 'Open the door' },
      { label: 'Let it have a look', certain: { text: 'The tide puts everything back in your bag. It puts in a few things of its own as well. You’ve got a lovely bell now.', news: 'Tide gives passenger bell', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve let the rest of the sea in. There’s a man in a boat between you and {driver}. He says that you can’t park here.', news: 'Man in boat moves taxi on', minutes: 10 },
      rough: { text: 'The tide goes out, and takes the car keys with it. It’s due back at ten past six.', news: 'Tide goes out with taxi keys', minutes: 7 },
      fine: { text: 'The tide goes out through the door. It stops to wipe its feet first.', news: 'Tide wipes its feet', minutes: 1 },
      brilliant: { text: 'The tide was going out anyway. It takes the taxi along with it, and drops you at your corner.', news: 'Tide drops passenger at corner', minutes: -6 },
    },
    specials: [
      {
        trait: 'tidal',
        good: true,
        outcome: { text: 'Evelyn looks at the clock, and then at the tide. They’ve both got the same boss. It goes back out, and comes in again when it’s time.', news: 'Tide sent back out to come in again', minutes: -5 },
      },
      {
        trait: 'strict',
        good: false,
        outcome: { text: 'The Examiner’s giving the tide its test. It came in without looking, so it’s failed. It has to do the whole coast again.', news: 'Tide fails test, starts coast again', minutes: 7 },
      },
    ],
  },
  {
    id: 'the-other-half',
    title: 'The other half',
    tags: ['route', 'traffic'],
    saysAs: ['route'],
    scene: 'streetFold',
    press: { section: 'Travel', shows: 'The other half, waving' },
    needs: ['refolded'],
    setup: 'Somebody’s folded the street in half. The other half’s above you, upside down, with people on it. One of them’s dropped a hat on you.',
    choices: [
      { label: 'Drive up the fold' },
      { label: 'Throw the hat back', certain: { text: 'You’ve got to throw the hat so high that it starts to fall up by itself. It takes you four goes. They all clap.', news: 'Passenger throws hat down upwards', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'Now you’re on the ceiling of the street that you were in. You’ve got to come down by the stairs. There’s a taxi on the stairs already.', news: 'Taxi has to come down by stairs', minutes: 10 },
      rough: { text: 'There’s a man in the crease. He’s been stuck there since the last time that the street was folded. He wants to know who won the match.', news: 'Man found in crease', minutes: 7 },
      fine: { text: 'There’s a bump at the fold. Number 12 is next door to number 90 now. They’re waving to each other.', news: 'Number 12 now next to number 90', minutes: 1 },
      brilliant: { text: 'The city’s been folded with your street on top of this one. The taxi goes straight through them both, like a pin.', news: 'Taxi goes through city like pin', minutes: -7 },
    },
    specials: [
      {
        trait: 'gpsHater',
        good: true,
        outcome: { text: 'Norman turned his map upside down in the spring, and everybody laughed. He’s been waiting for the city to catch up. Now it has.', news: 'City catches up with man’s map', minutes: -6 },
      },
      {
        trait: 'precisionDriving',
        good: true,
        outcome: { text: 'Kenji looks at the fold for a long time. “That,” he says, “is a corner.” It’s the best one that he’s ever driven round.', news: 'Retired champion has best corner yet', minutes: -5 },
      },
      {
        trait: 'halfAsleep',
        good: true,
        outcome: { text: 'Mr Snooze has had a dream about this street. In the dream, you turn left at the hat. He turns left at the hat, and it works.', news: 'Man turns left at hat', minutes: -4 },
      },
    ],
  },
  {
    id: 'no-longer-wanted',
    title: 'It’s come back',
    tags: ['opportunity', 'conflict'],
    saysAs: ['opportunity'],
    scene: 'armchair',
    press: { section: 'Shopping', shows: 'The armchair' },
    needs: ['returnsDay'],
    setup: 'An armchair’s walking back to the shop by itself. It wants its money back, and it’s decided that you’re the one who’s got it.',
    choices: [
      { label: 'Ask what was wrong' },
      { label: 'Give it a refund', cost: 10, costLabel: 'A refund', certain: { text: 'The armchair counts the money. Then it sits down again, a bit further over. It’s much happier, and you can get past.', news: 'Armchair gets refund, moves over', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'The armchair’s made a list of what was wrong. It starts with the man who sat in it, and then it goes through his whole family.', news: 'Armchair complains about family', minutes: 10 },
      rough: { text: 'You sit down in the armchair, to see. It won’t let you get up again. That’s exactly what’s wrong with it, it says.', news: 'Armchair won’t let passenger up', minutes: 7 },
      fine: { text: 'The armchair didn’t match the curtains. You say that it sounds like the curtains’ fault. It needed to hear that.', news: 'Armchair blames curtains', minutes: 1 },
      brilliant: { text: 'The armchair never wanted the money. It wanted somebody to ask. It walks in front of you, and moves all of the sofas out of your way.', news: 'Armchair moves sofas for taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'almostFree',
        good: true,
        outcome: { text: 'Uncle Cardboard buys the armchair for nothing, and sells it at the lights. You get some of the money, for being the customer.', news: 'Armchair bought and sold at lights', minutes: -1, money: 30, label: 'An armchair' },
      },
      {
        trait: 'objectCollector',
        good: false,
        outcome: { text: 'Zip’s got the armchair in the car. He’s got the one that was behind it as well. There’s nowhere left for you to sit.', news: 'Taxi full of armchairs', minutes: 7 },
      },
    ],
  },
  {
    id: 'this-is-the-middle',
    title: 'This is the middle',
    tags: ['animal', 'traffic'],
    saysAs: ['animal'],
    scene: 'longThing',
    press: { section: 'Wildlife', shows: 'The middle of it' },
    needs: ['longThing'],
    setup: 'Something very long is crossing the road, and you’ve met the middle of it. It’s as high as a house. It’s humming, and it isn’t in a hurry.',
    choices: [
      { label: 'Drive under it' },
      { label: 'Wait for a thin bit', certain: { text: 'You wait for a while, and a thin bit comes along. It’s only as wide as a house and a half. You get past while you can.', news: 'Taxi waits for thin bit', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'Whatever it is, it’s just sat down on you. It can’t have noticed. It’s warm, and it’s got quite a nice voice.', news: 'Something sits down on taxi', minutes: 10 },
      rough: { text: 'The long thing lifts itself up for you. Then it puts itself down again. Then it lifts itself up. You think that this might be how it walks.', news: 'Taxi stuck under walking', minutes: 7 },
      fine: { text: 'You duck, and the long thing breathes in. The taxi just fits. Everybody’s been very careful.', news: 'Something breathes in for taxi', minutes: 1 },
      brilliant: { text: 'The long thing’s going the same way as you, and the front of it got there an hour ago. The rest of it takes you along.', news: 'Something long gives taxi lift', minutes: -7 },
    },
    specials: [
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny knocks on the side of the long thing. A long way off, somebody says sorry. It moves over.', news: 'Somebody says sorry, a long way off', minutes: -4 },
      },
      {
        trait: 'literal',
        good: true,
        outcome: { text: 'Mr Gloopkins hugs the long thing, as far round as he can reach. It’s never been hugged before. It carries him home, and you as well.', news: 'Something long has first hug', minutes: -5 },
      },
      {
        trait: 'impatient',
        good: false,
        outcome: { text: 'Zip’s run off to see where the long thing ends. He comes back, and then he goes to look again. He says that it was shorter the first time.', news: 'Man runs to find end of something', minutes: 6 },
      },
    ],
  },
  {
    id: 'not-a-boat',
    title: 'Not a boat',
    tags: ['crowd', 'opportunity'],
    saysAs: ['crowd'],
    scene: 'wardrobeRace',
    press: { section: 'Sport', shows: 'The wardrobe' },
    needs: ['regatta'],
    setup: 'A wardrobe’s stopped at the side of the river. It’s winning the race. It needs somebody to sit at the front and shout.',
    choices: [
      { label: 'Get in' },
      { label: 'Shout from here', certain: { text: 'You shout “left” at the wardrobe for four minutes. It’s a wardrobe. It does what it can.', news: 'Passenger shouts at wardrobe', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You win. Now the judges have to be sure that the wardrobe isn’t a boat. They’re taking it apart, one plank at a time.', news: 'Judges take winning wardrobe apart', minutes: 10 },
      rough: { text: 'There’s already a man in the wardrobe. He only went in to look for a shirt. He’d no idea that he was winning a race.', news: 'Man in lead was looking for shirt', minutes: 6 },
      fine: { text: 'The wardrobe comes fourth, behind two baths and a piano. Everybody claps the piano.', news: 'Piano comes third, crowd delighted', minutes: 1 },
      brilliant: { text: 'The wardrobe goes up the river, over the finish line and round the corner. It doesn’t stop until it gets to your street.', news: 'Wardrobe wins, doesn’t stop', minutes: -6 },
    },
    specials: [
      {
        trait: 'battleCry',
        good: true,
        outcome: { text: 'Xandria sits at the front and shouts. The wardrobe’s never been so frightened, or so quick. Both of the baths let it past.', news: 'Woman shouts wardrobe to victory', minutes: -6 },
      },
      {
        trait: 'liveStream',
        good: false,
        outcome: { text: 'The Influencer’s asked the wardrobe to come in again, because the light was wrong. They’ve had to start the whole race again for him.', news: 'Race started again for the light', minutes: 7 },
      },
    ],
  },
  {
    id: 'before-you-were-born',
    title: 'It’s overdue',
    tags: ['conversation', 'police'],
    saysAs: ['conversation'],
    scene: 'librarians',
    press: { section: 'Books', shows: 'The librarians' },
    needs: ['bookCollection'],
    setup: 'Two librarians have stopped the taxi. They’re whispering. You’ve got one of their books, they say. It was due back before you were born.',
    choices: [
      { label: 'Say you’ve nearly finished it' },
      { label: 'Pay the fine', cost: 15, costLabel: 'Library fine', certain: { text: 'The librarians stamp your hand, like a library book, and wave you on. You’re due back in three weeks.', news: 'Passenger due back in three weeks', minutes: 1 } },
    ],
    outcomes: {
      disaster: { text: 'The librarians would love to know what you thought of the ending. They’ve brought a chair each.', news: 'Librarians ask about ending', minutes: 10 },
      rough: { text: 'The librarians look for the book in the taxi. They’re so quiet that you don’t like to breathe. They’ve only got as far as the ashtray.', news: 'Taxi searched, very quietly', minutes: 7 },
      fine: { text: 'The book’s under the seat. It’s been renewing itself, every three weeks, for years. There’s nothing to pay.', news: 'Book has been renewing itself', minutes: 1 },
      brilliant: { text: 'Nobody’s ever got past page two of that book. The librarians look at each other. They’d like you taken a long way away, at once.', news: 'Passenger rushed away from library', minutes: -6 },
    },
    specials: [
      {
        trait: 'charisma',
        good: true,
        outcome: { text: 'Pablo asks if the library’s got any of his books. It’s got all of them. They ask if he’d like them back. Then they leave quite quickly.', news: 'Poet offered all his books back', minutes: -4 },
      },
      {
        trait: 'wisdom',
        good: false,
        outcome: { text: 'It’s Singh who’s got one of their books. It’s an atlas. He’ll give it back, he says, when they’ve corrected Belgium.', news: 'Teacher won’t give back atlas', minutes: 6 },
      },
    ],
  },
  {
    id: 'already-got-one',
    title: 'Somebody’s front door',
    tags: ['route', 'conversation'],
    saysAs: ['route'],
    scene: 'streetDoor',
    press: { section: 'Property', shows: 'The door' },
    needs: ['wrongDoors'],
    setup: 'There’s a front door standing in the road, with a mat. Somebody behind it says that it’s open.',
    choices: [
      { label: 'Go in' },
      { label: 'Wipe your feet and wait', certain: { text: 'A woman opens the door, and looks at the taxi. She says no, thank you. They’ve already got one.', news: 'Woman already has taxi, thank you', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'There’s a dinner behind the door. They’ve kept you a place, with your name on it. They’re only on the soup.', news: 'Passenger expected at dinner', minutes: 10 },
      rough: { text: 'The door was only for a cupboard. You’re in the cupboard now, with a hoover and another taxi.', news: 'Two taxis found in cupboard', minutes: 6 },
      fine: { text: 'You drive down somebody’s hall, and past them while they’re having their tea. They don’t look up. It’s been like this all day.', news: 'Taxi drives past somebody’s tea', minutes: 1 },
      brilliant: { text: 'You drive out of a wardrobe, two streets from where you’re going. A man in bed asks if it’s still raining.', news: 'Taxi comes out of man’s wardrobe', minutes: -7 },
    },
    specials: [
      {
        trait: 'nightsOnly',
        good: false,
        outcome: { text: 'Mr Vesper won’t go into a house until somebody’s invited him. It’s only manners, he says. You all wait for somebody to ask him.', news: 'Driver waits to be invited in', minutes: 7 },
      },
      {
        trait: 'knowsEveryone',
        good: false,
        outcome: { text: 'It’s Stavros’s cousin’s front door, and she’s very pleased to see him. Nobody’s going anywhere until you’ve both eaten something.', news: 'Taxi stops at cousin’s', minutes: 8 },
      },
      {
        trait: 'silentArrival',
        good: true,
        outcome: { text: 'Flashstep’s already been through the house, and out of the other side. Nobody saw him. They’ve lost a biscuit, and they’ll never know.', news: 'Biscuit gone, nobody seen', minutes: -5 },
      },
    ],
  },
  {
    id: 'one-with-passenger',
    title: 'Is that one with you?',
    tags: ['police', 'animal'],
    saysAs: ['police'],
    scene: 'roofCount',
    press: { section: 'Council', shows: 'What was on the roof' },
    needs: ['roofCount'],
    setup: 'A man on a ladder’s counting the things on the roofs. There’s one on top of the taxi. “Is that one with you?” he says.',
    choices: [
      { label: 'Say that it is' },
      { label: 'Let him count it', certain: { text: 'The man counts everything on the roofs, and then one of them moves. He has to go back to the beginning. They always do this to him.', news: 'Man loses count of roofs', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'The man asks for the thing’s name, and its birthday, and what it’s doing on your roof. He’s got a page for each answer.', news: 'Passenger asked for its birthday', minutes: 10 },
      rough: { text: 'The thing on the roof heard you. It’s climbed down, and got in. It’s very quiet, and it’s using up all of the light.', news: 'Something quiet gets into taxi', minutes: 7 },
      fine: { text: 'He writes down “one, with passenger”. The thing on the roof waves at you. You’ve never seen it before in your life.', news: 'One on roof, with passenger', minutes: 1 },
      brilliant: { text: 'Nobody’s ever said that the thing on the roof was with them before. It picks the taxi up, very gently, and takes you there itself.', news: 'Taxi carried off, very gently', minutes: -7 },
    },
    specials: [
      {
        trait: 'criesEasily',
        good: true,
        outcome: { text: 'Tiny tells the thing on the roof that it can stay. She drives with one hand, and holds its hand with the other. They’ve both been crying.', news: 'Woman says it can stay', minutes: -3 },
      },
      {
        trait: 'cuteDistraction',
        good: true,
        outcome: { text: 'The thing on the roof works for Hexa. It’s having a break. Hexa looks at it, and then at the clock. It climbs down and pushes.', news: 'Something on roof was on its break', minutes: -5 },
      },
      {
        trait: 'paranoia',
        good: false,
        outcome: { text: 'Auntie Cassandra’s got her own list of what’s on the roofs. It doesn’t match the man’s. She’s borrowed his ladder, to check.', news: 'Woman checks council’s list', minutes: 7 },
      },
    ],
  },

  /* Any day. */
  {
    id: 'just-behind-you',
    title: 'Just behind you',
    tags: ['animal', 'conversation'],
    saysAs: ['animal'],
    scene: 'greenDuck',
    press: { section: 'Wildlife', shows: 'The duck' },
    cities: ['eldritch'],
    setup: 'There’s a bright green duck on the front of the taxi. It’s staring at something just behind you. It’s been doing it for a while.',
    choices: [
      { label: 'Look round' },
      { label: 'Don’t look round', certain: { text: 'You don’t look round. The duck nods, very slowly, at whatever’s behind you. Then it hops off.', news: 'Duck nods at something', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'There’s nothing behind you. When you turn back, the duck’s gone. So has the bonnet of the taxi.', news: 'Bonnet gone, and duck', minutes: 9 },
      rough: { text: 'There’s another duck behind you. The two of them were staring at each other, and now you’re in the middle. It feels private.', news: 'Passenger comes between ducks', minutes: 7 },
      fine: { text: 'There’s a clock behind you. The duck’s late as well.', news: 'Duck also late' },
      brilliant: { text: 'There’s a road behind you that you’d never noticed. The ducks use it all the time.', news: 'Ducks have own road', minutes: -5 },
    },
    specials: [
      {
        trait: 'snackPower',
        good: true,
        outcome: { text: 'Dollop and the duck stare at each other for a long time. One of them says “bread”. You’re not sure which. All of the ducks show you the way.', news: 'Somebody says “bread”', minutes: -4 },
      },
      {
        trait: 'escapeArtist',
        good: true,
        outcome: { text: 'Momentum Bird says that the duck’s a cousin. They shout at each other through the window. When they stop, there’s nobody left on the road.', news: 'Bird shouts at cousin', minutes: -4 },
      },
    ],
  },
  {
    id: 'nothing-to-see',
    title: 'Nothing to see',
    tags: ['conversation', 'route'],
    saysAs: ['conversation'],
    scene: 'nothingToSee',
    press: { section: 'Property', shows: 'Nothing' },
    cities: ['eldritch'],
    setup: 'Every curtain in the street’s moving. A man with a pot of paint says that there’s nothing to see. He’s painting over some of it.',
    choices: [
      { label: 'Ask what it is' },
      { label: 'Agree with him', certain: { text: 'You agree that there’s nothing to see. He needs to hear it in a few different ways. It takes four minutes.', news: 'Passenger agrees nothing’s happening', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'He shows you what’s under the paint. Now you’ve got to sign something, and so has everybody in the street. They’ve only got one pen.', news: 'Whole street signs something', minutes: 10 },
      rough: { text: 'He’s painting over a door. He’s done it every morning for thirty years. The door asks if you’re coming in.', news: 'Door asks if passenger’s coming in', minutes: 7 },
      fine: { text: 'He’s painting over a window, with a picture of a nicer window. The one underneath waves at you.', news: 'Man paints nicer window', minutes: 1 },
      brilliant: { text: 'He’s painting over a short cut. The whole street’s embarrassed about it. You can use it, if you promise not to tell number 14.', news: 'Street embarrassed about short cut', minutes: -5 },
    },
    specials: [
      {
        trait: 'normal',
        good: true,
        outcome: { text: 'Steve says that he can’t see anything either. He says it so well that they give him a key to the street.', news: 'Ordinary man given key to street', minutes: -5 },
      },
      {
        trait: 'celebrityHunter',
        good: false,
        outcome: { text: 'Gloria’s taking photographs of Nothing. Nothing looks straight at her. She asks it if she can have one with its hat off.', news: 'Nothing photographed, without hat', minutes: 7 },
      },
    ],
  },
  {
    id: 'a-leak',
    title: 'A leak',
    tags: ['errand', 'mechanical'],
    saysAs: ['errand'],
    scene: 'lowTidePlumber',
    press: { section: 'Jobs', shows: 'The plumber' },
    cities: ['eldritch'],
    setup: 'A plumber from Low Tide’s waving at you to stop. Somebody rang her about a leak. She can’t find anywhere in the city that isn’t one.',
    choices: [
      { label: 'Give her a lift' },
      { label: 'Point at the sea', certain: { text: 'The plumber looks at the sea for a long time. “I’ll need the van,” she says.', news: 'Plumber to need van', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'The plumber’s found a leak in the taxi, and she’s very thorough. The taxi’s in a bucket now.', news: 'Taxi in bucket, says plumber', minutes: 10 },
      rough: { text: 'The plumber’s brought her own water with her, to be polite. It’s up to your chin.', news: 'Plumber brings own water', minutes: 6 },
      fine: { text: 'The plumber tells you all about taps. It’s the most interesting thing that’s happened to you today, and quite a lot has.', news: 'Plumber interesting about taps' },
      brilliant: { text: 'The plumber puts a spanner down a hole in the road, and turns it. All of the traffic drains away.', news: 'Plumber lets traffic out', minutes: -5 },
    },
    specials: [
      {
        trait: 'tidal',
        good: true,
        outcome: { text: 'The plumber was at school with Evelyn. She was at a different school with the other Evelyn. They’re so pleased that she sends you along the big pipe.', news: 'Taxi sent along big pipe', minutes: -5 },
      },
      {
        trait: 'questionableVehicle',
        good: false,
        outcome: { text: 'The plumber asks Uncle Cardboard what’s holding his taxi together, and he tells her. She has to sit down on the kerb for a bit.', news: 'Plumber told what holds taxi up', minutes: 6 },
      },
    ],
  },
  {
    id: 'you-havent-seen',
    title: 'You haven’t seen anything',
    tags: ['police', 'conversation'],
    saysAs: ['police'],
    scene: 'noSuchForm',
    press: { section: 'Council', shows: 'The form' },
    cities: ['eldritch'],
    setup: 'A woman from Unusual Affairs has stopped the taxi. She wants you to sign a form, to say that you haven’t seen anything. You haven’t.',
    choices: [
      { label: 'Sign it' },
      { label: 'Ask what you haven’t seen', certain: { text: 'The woman tells you what you haven’t seen. There’s a lot of it. Then she gives you the form.', news: 'Passenger told what wasn’t seen', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve signed in the wrong box. It says that you’ve seen everything. The woman’s very sorry about it. She’s gone to get the other van.', news: 'Passenger signs in wrong box', minutes: 10 },
      rough: { text: 'The form asks you to draw what you haven’t seen. You leave it blank. “Yes,” says the woman, and goes a bit pale. “That’s it exactly.”', news: 'Blank drawing “it exactly”', minutes: 7 },
      fine: { text: 'The woman gives you a copy of the form to keep. There’s nothing on it. She tells you not to lose it.', news: 'Passenger given blank copy to keep', minutes: 1 },
      brilliant: { text: 'The form works both ways, so nobody’s seen you, either. You go straight through everything.', news: 'Nobody’s seen taxi, officially', minutes: -6 },
    },
    specials: [
      {
        trait: 'knowsTheTruth',
        good: false,
        outcome: { text: 'Auntie Cassandra’s seen everything, and she’s got photographs. The woman asks if she’d like a job.', news: 'Woman who saw it offered job', minutes: 6 },
      },
      {
        trait: 'fearless',
        good: true,
        outcome: { text: 'Xandria says that she did see something once. She fought it, and it cried. The woman shuts the folder. She’d wondered why it never came back.', news: 'Warrior fought it, says it cried', minutes: -4 },
      },
    ],
  },
  {
    id: 'something-you-wont-miss',
    title: 'Something you won’t miss',
    tags: ['opportunity', 'crime'],
    saysAs: ['opportunity'],
    scene: 'swapTray',
    press: { section: 'Shopping', shows: 'The tray' },
    cities: ['eldritch'],
    setup: 'A woman with a tray taps on the window. You can have anything on it, she says. You only have to give her something that you won’t miss.',
    choices: [
      { label: 'Swap' },
      { label: 'Say that you’d miss it all', certain: { text: 'The woman thinks it’s lovely that you’d miss everything. She gives you a sigh off the tray, for nothing. It’s a good one.', news: 'Passenger given sigh, for nothing', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve given the woman “left”, by mistake. Now the taxi can only turn right. You miss “left” at every corner.', news: 'Passenger swaps “left” by mistake', minutes: 10 },
      rough: { text: 'The woman gives you a clock that goes backwards. The taxi likes the idea, and does the same.', news: 'Taxi copies backwards clock', minutes: 7 },
      fine: { text: 'You give the woman the tune that’s been stuck in your head all day, and she gives you a key. You don’t miss the tune at all.', news: 'Tune swapped for key' },
      brilliant: { text: 'The woman gives you somebody’s quiet Sunday, in a jar. You open the jar, and there’s nobody on the road.', news: 'Quiet Sunday let out of jar', minutes: -5 },
    },
    specials: [
      {
        trait: 'negotiator',
        good: true,
        outcome: { text: 'Priya swaps a tape measure for a hat, and the hat for a bell. Then she swaps the bell for the tape measure, and twenty florins.', news: 'Woman gets tape measure back', minutes: 1, money: 20, label: 'A bell, briefly' },
      },
      {
        trait: 'tinyPrint',
        good: true,
        outcome: { text: 'Hexa asks who does the woman’s contracts. Nobody does. Hexa’s ears go right up. The woman gives you the whole road, so that you’ll leave.', news: 'Street trader has no contract', minutes: -5 },
      },
    ],
  },
  {
    id: 'following-the-light',
    title: 'A ship',
    tags: ['traffic', 'conflict'],
    saysAs: ['traffic'],
    scene: 'inlandShip',
    press: { section: 'Shipping', shows: 'The ship' },
    cities: ['eldritch'],
    setup: 'There’s a ship in the road, two miles from the sea. The captain was following the lighthouse, he says. He’d like a word with it.',
    choices: [
      { label: 'Push' },
      { label: 'Go round', certain: { text: 'It’s a very long ship. The sailors pass the taxi along the side of it, by hand. Every one of them says good evening.', news: 'Taxi passed along ship', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'The ship’s moving, and the taxi’s tied to it. Nobody knows who did the knot. Everybody says how good it is.', news: 'Taxi tied to ship, knot admired', minutes: 10 },
      rough: { text: 'The captain asks you aboard. A man has to blow a whistle while you get on. Then he has to blow it again while you get off.', news: 'Passenger piped on, piped off', minutes: 7 },
      fine: { text: 'The ship’s got wheels. It’s always had wheels. The captain had never looked.', news: 'Ship had wheels all along', minutes: 1 },
      brilliant: { text: 'The ship starts to move, and everything in front gets out of its way. You’re right behind it, doing forty.', news: 'Ship clears road for taxi', minutes: -5 },
    },
    specials: [
      {
        trait: 'noFear',
        good: true,
        outcome: { text: 'Mr Mortimer asks the captain if he’s ever been measured. The captain looks at the tape, and remembers that he’s wanted at sea.', news: 'Captain remembers he’s wanted at sea', minutes: -5 },
      },
      {
        trait: 'commandPresence',
        good: true,
        outcome: { text: 'Lady Overdrive asks who’s in command. The captain says that he was hoping it was her. She gets the ship round the corner in one go.', news: 'Taxi driver takes command of ship', minutes: -6 },
      },
    ],
  },
  {
    id: 'a-loose-thread',
    title: 'A loose thread',
    tags: ['errand', 'traffic'],
    saysAs: ['errand'],
    scene: 'curtainPerson',
    press: { section: 'Arts', shows: 'Somebody small' },
    cities: ['eldritch'],
    setup: 'Somebody very small is holding up the traffic. They’re made out of curtains, and one arm’s coming undone. The thread goes round the corner.',
    choices: [
      { label: 'Follow the thread' },
      { label: 'Tie a knot in it', certain: { text: 'You tie a small knot in the thread. They look at it, and then at you, and then they salute.', news: 'Small knot appreciated', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'The thread goes round every corner in the city. You followed all of it, and now you’re wearing most of it.', news: 'Passenger wearing most of thread', minutes: 10 },
      rough: { text: 'Somebody’s knitting the thread into a scarf, and it’s for you. You’ve got to wait while they do the other end.', news: 'Passenger waits for other end of scarf', minutes: 7 },
      fine: { text: 'The thread goes all the way round, and back to the same arm. They’re so pleased to see you again.', news: 'Thread leads back to same arm', minutes: 1 },
      brilliant: { text: 'You give the thread a small pull. The whole road opens down the middle, like curtains.', news: 'Road opens like curtains', minutes: -5 },
    },
    specials: [
      {
        trait: 'softSpot',
        good: true,
        outcome: { text: 'Big Teddy’s got a needle in his hat. He sews up the arm, and a button that was worrying them. They stop the whole street for him.', news: 'Street stopped for man with needle', minutes: -4 },
      },
      {
        trait: 'resourceful',
        good: true,
        outcome: { text: 'Priya’s got the right thread. She’s got it in four greens. They pick the second one, and then they hold every traffic light for you.', news: 'Woman has right green thread', minutes: -5 },
      },
    ],
  },
  {
    id: 'nearly-there',
    title: 'Nearly there',
    tags: ['route', 'conversation'],
    saysAs: ['route'],
    scene: 'endlessStairs',
    press: { section: 'Travel', shows: 'The man, again' },
    cities: ['eldritch'],
    setup: 'There are some stairs across the road, and they never end. A man’s been going up them since Monday. Here he comes again.',
    choices: [
      { label: 'Drive up them' },
      { label: 'Ask if he’s all right', certain: { text: '“Nearly there,” he says. He says it again the next time that he goes past.', news: 'Man on stairs “nearly there”', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’re nearly there. You’re nearly there. You’re nearly there.', news: 'Taxi nearly there, nearly there', minutes: 10 },
      rough: { text: 'You get to the top of the stairs, and it’s the bottom. There’s a small shop.', news: 'Top of stairs is bottom, has shop', minutes: 7 },
      fine: { text: 'There are six steps up, and six steps down. You’re back where you were, but you’ve had a look round.', news: 'Taxi goes up stairs, has look round', minutes: 1 },
      brilliant: { text: 'You go up the stairs. It’s downhill all the way.', news: 'Stairs downhill all the way up', minutes: -5 },
    },
    specials: [
      {
        trait: 'noBrakes',
        good: true,
        outcome: { text: 'Momentum Bird goes up so fast that the stairs can’t keep up. You come out at the top, and so does the man. He’s crying.', news: 'Man on stairs out at last', minutes: -6 },
      },
      {
        trait: 'greekTime',
        good: false,
        outcome: { text: 'Stavros goes up the stairs with the man, to keep him company. You see the two of them go past. You see them go past again.', news: 'Two men now on stairs', minutes: 7 },
      },
    ],
  },

  /* Its own two drivers. */
  {
    id: 'change-of-details',
    title: 'A change of details',
    tags: ['conversation', 'errand'],
    saysAs: [],
    scene: 'changeForm',
    press: { section: 'Council', shows: 'Both of them' },
    onlyTrait: 'tidal',
    setup: 'Evelyn’s stopped the taxi. She turns into something else when the tide comes in, and there’s a form for that. She needs a witness.',
    choices: [
      { label: 'Be the witness' },
      { label: 'Look at the wall', certain: { text: 'You look at the wall. It’s a very good wall. You hear a pen, and then a splash, and then a pen.', news: 'Passenger looks at wall for driver', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'The form asks you who you saw, and you put “Evelyn”. The office wants to know which one. They’re sending somebody to ask you.', news: 'Witness asked which one it was', minutes: 9 },
      rough: { text: 'The form needs two witnesses. Evelyn says that it’s all right. She’ll be the other one herself, in a minute.', news: 'Driver to be own witness', minutes: 6 },
      fine: { text: 'You sign the form. It’s gone a bit damp at the edges. That’s how the office knows that it’s real.', news: 'Form damp, so it’s real', minutes: 1 },
      brilliant: { text: 'Evelyn’s got two licences now, so she counts as two people. That means that you can use the fast lane.', news: 'Driver counts as two in fast lane', minutes: -6 },
    },
  },
  {
    id: 'no-stopping',
    title: 'No stopping',
    tags: ['traffic', 'route'],
    saysAs: [],
    scene: 'noStopping',
    press: { section: 'Travel', shows: 'Mr Gloopkins, going past' },
    onlyTrait: 'literal',
    setup: 'There’s a sign that says “NO STOPPING”, so Mr Gloopkins hasn’t. He’s been driving you round this fountain for quite a while.',
    choices: [
      { label: 'Tell him that he can stop' },
      { label: 'Take the sign down', certain: { text: 'You take the sign down, and put it in the boot. Mr Gloopkins is so relieved. He waves goodbye to the fountain.', news: 'Sign down, driver relieved', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'He stops. He stops everything else as well. The fountain’s stopped, and he’s holding it, to be sure.', news: 'Driver told to stop, stops fountain', minutes: 10 },
      rough: { text: 'He says that it was the sign who told him. He’d have to hear it from the sign.', news: 'Driver waits to hear it from sign', minutes: 6 },
      fine: { text: 'He stops. He says sorry to the sign, and he tells it that it did very well.', news: 'Driver tells sign it did very well', minutes: 1 },
      brilliant: { text: 'The sign doesn’t say anything about going over the fountain, he says. He goes over the fountain.', news: 'Taxi goes over top of fountain', minutes: -6 },
    },
  },
];
