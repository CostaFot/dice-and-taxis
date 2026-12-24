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
      { label: 'Open a window', certain: { text: 'It goes out through the window, politely, for four minutes. It’s left you a card. The card’s damp.', news: 'Fog leaves through window, politely', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'It’s going everywhere. It would like a receipt for each of them.', news: 'Fog wants receipt for everywhere', minutes: 10 },
      rough: { text: 'It’s in the wrong city. It’s very embarrassed. It’s getting thicker.', news: 'Fog in wrong city, getting thicker', minutes: 6 },
      fine: { text: 'It gets out at the bank. Nobody at the bank can see it. You think that might be its job.', news: 'Fog gets out at bank', minutes: 1 },
      brilliant: { text: 'It’s going your way. It lifts, one street at a time, and holds each of them up for you.', news: 'Fog lifts for taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'selfDriving',
        good: false,
        outcome: { text: 'CABBY can’t see. It’s asked the fog to click on all of the pictures with a bus in them. The fog’s doing its best.', news: 'Fog asked to find the buses', minutes: 7 },
      },
      {
        trait: 'runwayMentality',
        good: true,
        outcome: { text: 'Captain Altitude asks it to put its briefcase under the seat in front. It’s flown with him before. It clears the runway itself.', news: 'Fog clears road for captain', minutes: -5 },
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
    setup: 'The second moon’s come down for a closer look. It’s in the road. It’s about as big as a bus.',
    choices: [
      { label: 'Go round the back of it' },
      { label: 'Tell it that it’s lovely', certain: { text: 'It’s been wanting somebody to say so all day. It glows. It’s four minutes before anybody can see to drive.', news: 'Moon told it’s lovely, glows', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'Nobody had ever seen the back. There’s a door in it. It’s very hard to reverse out of a moon.', news: 'Taxi has to reverse out of moon', minutes: 10 },
      rough: { text: 'You go round the back, and then the front, and then the back. You’re in orbit.', news: 'Taxi goes into orbit', minutes: 7 },
      fine: { text: 'There’s a man behind it with a ladder and a tin of paint. He asks you not to say anything.', news: 'Man with ladder seen behind moon' },
      brilliant: { text: 'It’s going down, and it’s got a pull on it. You’re there before you’ve let the handbrake off.', news: 'Moon pulls taxi across city', minutes: -6 },
    },
    specials: [
      {
        trait: 'tidal',
        good: true,
        outcome: { text: 'Evelyn’s been in and out with the tide twice since lunch. She tells it that one moon’s plenty. It goes in to write its side of it.', news: 'Second moon told that one’s plenty', minutes: -5 },
      },
      {
        trait: 'conspiracy',
        good: false,
        outcome: { text: 'Norman’s always said that there were two. Nobody’s ever rung him back. He’s going to ring all of them now.', news: 'Man rings everybody about moon', minutes: 7 },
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
    setup: 'The rain’s coming in through the floor and going out through the roof. You’re what’s in the way.',
    choices: [
      { label: 'Sit on your umbrella' },
      { label: 'Wait for it to stop', certain: { text: 'It stops. It all hangs there for a bit, thinking about it. You go while it’s still deciding.', news: 'Rain stops halfway up', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'The umbrella’s opened. It’s the first one that’s ever really worked. You’re level with the chimneys.', news: 'Umbrella works, taxi over chimneys', minutes: 10 },
      rough: { text: 'It’s filled your pockets from the bottom. There’s a fish in one of them. It’s as surprised as you are.', news: 'Fish found in passenger’s pocket', minutes: 6 },
      fine: { text: 'Your shoes are soaked and your hair’s never looked better.', news: 'Passenger’s hair perfect, feet wet' },
      brilliant: { text: 'It lifts the car up, just a bit. You slide the whole way, and {driver} steers with the door.', news: 'Taxi slides across city on rain', minutes: -6 },
    },
    specials: [
      {
        trait: 'literal',
        good: true,
        outcome: { text: 'You said that somebody should put a foot down. Mr Gloopkins is the floor now. He says it’s lovely down there.', news: 'Taxi driver now floor of taxi', minutes: -4 },
      },
      {
        trait: 'efficiency',
        good: false,
        outcome: { text: 'Ms Tanaka’s stopped to send it back. It’s gone up without a permission slip, and it’s got to come down and start again.', news: 'Rain told to come down, start again', minutes: 6 },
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
    setup: 'The stars are right. Some people in robes have waited three hundred years for tonight. They’ve forgotten what it was for.',
    choices: [
      { label: 'Have a guess' },
      { label: 'Help them look it up', certain: { text: 'It’s in the minutes. It’s dinner. They’d booked a table.', news: 'Stars right for dinner booking', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve guessed right. They’re so grateful. There’s a ceremony first, and it’s mostly you.', news: 'Passenger guesses ancient secret', minutes: 10 },
      rough: { text: 'They try it. It wasn’t that. There used to be a shop there. They ask you for another one.', news: 'Shop gone after wrong guess', minutes: 7 },
      fine: { text: 'You say “a nice day out?” They look at each other. Somebody’s brought sandwiches.', news: 'Ancient order goes on picnic', minutes: 1 },
      brilliant: { text: 'You say it was for you to get through. They look it up, and it’s there. They carry the taxi.', news: 'Ancient order carries taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'temptingOffer',
        good: true,
        outcome: { text: 'Hexa looks out of the window. They all kneel down. It asks them for the road, and something in a small dish.', news: 'Ancient order fetches small dish', minutes: -5 },
      },
      {
        trait: 'temporalShift',
        good: false,
        outcome: { text: 'Professor Chronos was at the first one. She knows what it was for. She’s been asked not to say, by her.', news: 'Professor not allowed to tell self', minutes: 6 },
      },
      {
        trait: 'showstopper',
        good: true,
        outcome: { text: 'Carrie Mehome steps out and says that it was for her. Nobody’s got a better idea. They throw petals the whole way there.', news: 'Ancient prophecy was about singer', minutes: -5 },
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
    setup: 'It’s a lovely day, and it’s green. Everybody’s lying in the road with a towel. They ask if you’re stopping.',
    choices: [
      { label: 'Drive between the towels' },
      { label: 'Stop for a minute', certain: { text: 'It was a very nice minute. It’s taken four. You’ve caught a bit of the sun, and it’d like it back.', news: 'Passenger catches sun, returns it', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'They’ve all turned over. They’ll be another hour on this side.', news: 'Everybody turns over', minutes: 9 },
      rough: { text: 'Somebody’s put a towel on the bonnet. That’s it taken now.', news: 'Taxi reserved with towel', minutes: 6 },
      fine: { text: 'They lift their feet up. You say thank you to every one of them.', news: 'Passenger thanks whole beach', minutes: 1 },
      brilliant: { text: 'It’s made everything grow. The car’s forty feet longer. The front of it’s nearly there.', news: 'Green sun makes taxi forty feet long', minutes: -6 },
    },
    specials: [
      {
        trait: 'lunch',
        good: false,
        outcome: { text: 'Barry’s unwrapped a sandwich. That’s how a picnic starts, he says. There’s a blanket down now, and you’re on it.', news: 'Sandwich turns into picnic', minutes: 7 },
      },
      {
        trait: 'electricBoost',
        good: true,
        outcome: { text: 'Voltage has held a wire up to the sun. The taxi’s humming. It’s never been this full, and it can’t wait to use it.', news: 'Taxi plugged into sun', minutes: -6 },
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
    setup: 'The tide’s come in. It’s come in to the car. It’s up to your knees, and it’s going through your bag.',
    choices: [
      { label: 'Open the door' },
      { label: 'Let it have a look', certain: { text: 'It’s put everything back. It’s put some other things in as well. You’ve got a lovely bell now.', news: 'Tide gives passenger bell', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'That’s let the rest of it in. There’s a man in a boat, between you and the driver. He says that you can’t park here.', news: 'Man in boat moves taxi on', minutes: 10 },
      rough: { text: 'It’s gone out. It’s got the keys. It’s due back at ten past six.', news: 'Tide goes out with taxi keys', minutes: 7 },
      fine: { text: 'It goes out the way that it came in. It wipes its feet.', news: 'Tide wipes its feet', minutes: 1 },
      brilliant: { text: 'It was going out anyway. It takes the car with it, as far as your corner.', news: 'Tide drops passenger at corner', minutes: -6 },
    },
    specials: [
      {
        trait: 'tidal',
        good: true,
        outcome: { text: 'Evelyn looks at the clock, and then at the tide. They’ve got the same supervisor. It goes back out, and comes in when it’s meant to.', news: 'Tide sent back out to come in again', minutes: -5 },
      },
      {
        trait: 'strict',
        good: false,
        outcome: { text: 'The Examiner’s marking it. It came in without looking. It’s got to do the whole coast again.', news: 'Tide fails test, starts coast again', minutes: 7 },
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
    setup: 'The street’s been folded in half. The other half’s above you, with people on it. One of them’s dropped a hat up to you.',
    choices: [
      { label: 'Drive up the fold' },
      { label: 'Throw the hat back', certain: { text: 'It’s hard to throw a hat down upwards. It takes four goes. They all clap.', news: 'Passenger throws hat down upwards', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’re on the ceiling of the street that you were on. You’ve got to come back by the stairs. There’s a taxi on the stairs.', news: 'Taxi has to come down by stairs', minutes: 10 },
      rough: { text: 'There’s a man in the crease. He’s been there since the last time that it was folded. He’d like to know who won.', news: 'Man found in crease', minutes: 7 },
      fine: { text: 'There’s a bump. You were at number 12, and now you’re at number 90. They wave to each other.', news: 'Number 12 now next to number 90', minutes: 1 },
      brilliant: { text: 'It’s been folded with your street on top of this one. You go through like a pin.', news: 'Taxi goes through city like pin', minutes: -7 },
    },
    specials: [
      {
        trait: 'gpsHater',
        good: true,
        outcome: { text: 'Norman’s never been lost here. He turned the map upside down in the spring, and he’s been waiting for the city to catch up.', news: 'City catches up with man’s map', minutes: -6 },
      },
      {
        trait: 'precisionDriving',
        good: true,
        outcome: { text: 'Kenji looks at the fold for a long time. “That,” he says, “is a corner.” It’s the best one that he’s ever had.', news: 'Retired champion has best corner yet', minutes: -5 },
      },
      {
        trait: 'halfAsleep',
        good: true,
        outcome: { text: 'Mr Snooze has dreamed this one. It’s left at the hat. He turns left at the hat.', news: 'Man turns left at hat', minutes: -4 },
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
    setup: 'There’s an armchair in the road, with a receipt. It wants its money back. It’s decided that it was you.',
    choices: [
      { label: 'Ask what was wrong' },
      { label: 'Give it a refund', cost: 10, costLabel: 'A refund', certain: { text: 'It counts it. It sits down again, but over to one side. It’s much happier.', news: 'Armchair gets refund, moves over', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'It’s made a list. It starts with the man who sat in it, and it’s got his whole family.', news: 'Armchair complains about family', minutes: 10 },
      rough: { text: 'You sit in it, to see. It won’t let you up. It says that this is exactly what it means.', news: 'Armchair won’t let passenger up', minutes: 7 },
      fine: { text: 'It didn’t go with the curtains. You say that it sounds like the curtains’ fault. It needed to hear that.', news: 'Armchair blames curtains', minutes: 1 },
      brilliant: { text: 'It never wanted the money. It wanted somebody to ask. It goes on ahead, and moves the sofas out of your way.', news: 'Armchair moves sofas for taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'almostFree',
        good: true,
        outcome: { text: 'Uncle Cardboard buys it for nothing, and sells it before it’s sat down. You get some of it, for being the customer.', news: 'Armchair bought and sold at lights', minutes: -1, money: 30, label: 'An armchair' },
      },
      {
        trait: 'objectCollector',
        good: false,
        outcome: { text: 'Zip’s got the armchair. He’s got the one behind it as well. There isn’t anywhere left in the car for you.', news: 'Taxi full of armchairs', minutes: 7 },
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
    setup: 'Something’s crossing the road. This is the middle. It’s as high as a house, and it isn’t in a hurry. It’s humming.',
    choices: [
      { label: 'Drive under it' },
      { label: 'Wait for a thin bit', certain: { text: 'A thin bit comes. It’s only a house and a half wide. You go then.', news: 'Taxi waits for thin bit', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'It’s sat down. It can’t have noticed. It’s warm, and it’s got quite a nice voice.', news: 'Something sits down on taxi', minutes: 10 },
      rough: { text: 'It lifts up for you. It puts itself down. It lifts up. You think that this might be how it walks.', news: 'Taxi stuck under walking', minutes: 7 },
      fine: { text: 'You duck. It breathes in. Everybody’s very careful.', news: 'Something breathes in for taxi', minutes: 1 },
      brilliant: { text: 'It’s going your way. The front of it’s been there for an hour. The rest of it takes you along.', news: 'Something long gives taxi lift', minutes: -7 },
    },
    specials: [
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny gives it a knock. A long way off, somebody says sorry.', news: 'Somebody says sorry, a long way off', minutes: -4 },
      },
      {
        trait: 'literal',
        good: true,
        outcome: { text: 'Mr Gloopkins gives it a hug. He can’t reach all the way round. It’s never had one before. It carries him home.', news: 'Something long has first hug', minutes: -5 },
      },
      {
        trait: 'impatient',
        good: false,
        outcome: { text: 'Zip’s gone to see where it ends. He’s back. He’s gone to look again. He says that it was shorter the first time.', news: 'Man runs to find end of something', minutes: 6 },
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
    setup: 'A wardrobe’s come in to the side. It’s in the lead. It’s looking for somebody to sit at the front and shout.',
    choices: [
      { label: 'Get in' },
      { label: 'Shout from here', certain: { text: 'You shout “left” for four minutes. It’s a wardrobe. It does what it can.', news: 'Passenger shouts at wardrobe', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve won. The judges have got to check that it was never a boat. They’re doing it one plank at a time.', news: 'Judges take winning wardrobe apart', minutes: 10 },
      rough: { text: 'There’s somebody in there already. He was only looking for a shirt.', news: 'Man in lead was looking for shirt', minutes: 6 },
      fine: { text: 'You come fourth, behind two baths and a piano. Everybody claps the piano.', news: 'Piano comes third, crowd delighted', minutes: 1 },
      brilliant: { text: 'It goes up the river, over the line and round the corner. It doesn’t stop until your street.', news: 'Wardrobe wins, doesn’t stop', minutes: -6 },
    },
    specials: [
      {
        trait: 'battleCry',
        good: true,
        outcome: { text: 'Xandria sits at the front and shouts. The wardrobe’s never been so frightened, or so quick. Both the baths let it past.', news: 'Woman shouts wardrobe to victory', minutes: -6 },
      },
      {
        trait: 'liveStream',
        good: false,
        outcome: { text: 'The Influencer’s asked it to come in again, from further back. It’s the light. They’ve started the whole race again.', news: 'Race started again for the light', minutes: 7 },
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
    setup: 'Two librarians have stopped the car. They’re whispering. You’ve got a book out, they say. It was due back before you were born.',
    choices: [
      { label: 'Say you’ve nearly finished it' },
      { label: 'Pay the fine', cost: 15, costLabel: 'Library fine', certain: { text: 'They stamp your hand, and wave you on. You’re due back in three weeks.', news: 'Passenger due back in three weeks', minutes: 1 } },
    ],
    outcomes: {
      disaster: { text: 'They’d love to know what you thought of the ending. They’ve brought a chair each.', news: 'Librarians ask about ending', minutes: 10 },
      rough: { text: 'They look for it. They do it so quietly that you don’t like to breathe. They’re up to the ashtray.', news: 'Taxi searched, very quietly', minutes: 7 },
      fine: { text: 'It’s under the seat. It’s been renewing itself.', news: 'Book has been renewing itself', minutes: 1 },
      brilliant: { text: 'Nobody’s ever got past page two. They look at each other. They’d like you taken as far away as possible, at once.', news: 'Passenger rushed away from library', minutes: -6 },
    },
    specials: [
      {
        trait: 'charisma',
        good: true,
        outcome: { text: 'Pablo asks if they’ve got any of his. They’ve got all of them. They ask him if he’d like them back. They go quite quickly after that.', news: 'Poet offered all his books back', minutes: -4 },
      },
      {
        trait: 'wisdom',
        good: false,
        outcome: { text: 'It’s Singh who’s got one out. It’s an atlas. He says that he’ll give it back when they’ve corrected Belgium.', news: 'Teacher won’t give back atlas', minutes: 6 },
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
    setup: 'There’s a front door in the road, with a mat. Somebody behind it says that it’s open.',
    choices: [
      { label: 'Go in' },
      { label: 'Wipe your feet and wait', certain: { text: 'A woman looks out. She looks at the taxi. She says that they’ve already got one.', news: 'Woman already has taxi, thank you', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It’s a dinner. They’ve kept you a place, with your name on it. They’re still on the soup.', news: 'Passenger expected at dinner', minutes: 10 },
      rough: { text: 'It’s a cupboard. You’re in it, with a hoover and another taxi.', news: 'Two taxis found in cupboard', minutes: 6 },
      fine: { text: 'You go down the hall, and past somebody’s tea. They don’t look up. It’s been like this all day.', news: 'Taxi drives past somebody’s tea', minutes: 1 },
      brilliant: { text: 'You come out of a wardrobe, two streets from where you’re going. A man in bed asks if it’s still raining.', news: 'Taxi comes out of man’s wardrobe', minutes: -7 },
    },
    specials: [
      {
        trait: 'nightsOnly',
        good: false,
        outcome: { text: 'Mr Vesper can’t go in. It’s only manners, he says. He’s waiting for somebody to ask him properly.', news: 'Driver waits to be invited in', minutes: 7 },
      },
      {
        trait: 'knowsEveryone',
        good: false,
        outcome: { text: 'It’s Stavros’s cousin’s. She’s so pleased. You’re not going anywhere until you’ve both eaten something.', news: 'Taxi stops at cousin’s', minutes: 8 },
      },
      {
        trait: 'silentArrival',
        good: true,
        outcome: { text: 'Flashstep’s already been in, through the house and out of the other side. They’ve lost a biscuit. They’ll never know.', news: 'Biscuit gone, nobody seen', minutes: -5 },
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
    setup: 'A man on a ladder’s counting what’s on the roofs. He’s got to yours. “Is that one with you?” he says.',
    choices: [
      { label: 'Say that it is' },
      { label: 'Let him count it', certain: { text: 'He gets to the end, and it moves. He goes back to the beginning. It’s done this to him before.', news: 'Man loses count of roofs', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'Then you’ll know its name, he says, and its birthday, and what it’s doing up there. He’s got a page for each.', news: 'Passenger asked for its birthday', minutes: 10 },
      rough: { text: 'It’s heard you. It’s come down and got in. It’s very quiet, and it’s using up all of the light.', news: 'Something quiet gets into taxi', minutes: 7 },
      fine: { text: 'He puts “one, with passenger”. It waves. You’ve never seen it before in your life.', news: 'One on roof, with passenger', minutes: 1 },
      brilliant: { text: 'It’s never been with anybody before. It picks the car up by the roof rack, very gently, and takes you there itself.', news: 'Taxi carried off, very gently', minutes: -7 },
    },
    specials: [
      {
        trait: 'criesEasily',
        good: true,
        outcome: { text: 'Tiny’s told it that it can stay as long as it likes. They’ve both gone. She’s driving with one hand and holding its with the other.', news: 'Woman says it can stay', minutes: -3 },
      },
      {
        trait: 'cuteDistraction',
        good: true,
        outcome: { text: 'It’s Hexa’s, it turns out. It’s on a break. Hexa looks at it, and then at the clock. You’re there in no time.', news: 'Something on roof was on its break', minutes: -5 },
      },
      {
        trait: 'paranoia',
        good: false,
        outcome: { text: 'Auntie Cassandra’s asked to see his list. She’s got her own list. They don’t match. She’s borrowed the ladder.', news: 'Woman checks council’s list', minutes: 7 },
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
    setup: 'There’s a bright green duck on the bonnet. It’s looking at something just behind you. It’s been looking at it for a while.',
    choices: [
      { label: 'Look round' },
      { label: 'Don’t look round', certain: { text: 'You don’t. The duck nods, very slowly, at whatever it is. It hops off.', news: 'Duck nods at something', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'There’s nothing there. When you turn back there’s no duck. There’s no bonnet, either.', news: 'Bonnet gone, and duck', minutes: 9 },
      rough: { text: 'It’s another duck. It was looking at the first one. You’ve come into the middle of something.', news: 'Passenger comes between ducks', minutes: 6 },
      fine: { text: 'It was the clock. It’s late as well.', news: 'Duck also late' },
      brilliant: { text: 'It’s a road. You hadn’t noticed it. The ducks use it all the time.', news: 'Ducks have own road', minutes: -6 },
    },
    specials: [
      {
        trait: 'snackPower',
        good: true,
        outcome: { text: 'Dollop and the duck look at each other for a long time. One of them says “bread”. Nobody’s sure which. The whole flock shows you the way.', news: 'Somebody says “bread”', minutes: -4 },
      },
      {
        trait: 'escapeArtist',
        good: true,
        outcome: { text: 'Momentum Bird says that it’s a cousin. They shout at each other in the window for a bit. The road’s empty by the time that they’ve finished.', news: 'Bird shouts at cousin', minutes: -4 },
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
    setup: 'Every curtain in the street’s moving. A man with a pot of paint says that nothing’s happening. He’s painting over some of it.',
    choices: [
      { label: 'Ask what it is' },
      { label: 'Agree with him', certain: { text: 'You agree with him for four minutes. He needs to hear it a few different ways.', news: 'Passenger agrees nothing’s happening', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'He shows you. You’ve got to sign something now, and so has everybody in the street, and they’d like it to be a nice evening.', news: 'Whole street signs something', minutes: 10 },
      rough: { text: 'It’s a door. He’s painted over it every morning for thirty years. It’s asked if you’re coming in.', news: 'Door asks if passenger’s coming in', minutes: 7 },
      fine: { text: 'It’s a window, he says. He’s painted a nicer one on top of it. The one underneath waves.', news: 'Man paints nicer window', minutes: 1 },
      brilliant: { text: 'It’s a short cut. They’ve all been so embarrassed about it. You can use it if you don’t tell number 14.', news: 'Street embarrassed about short cut', minutes: -6 },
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
        outcome: { text: 'Gloria’s got her camera out. Nothing’s looking straight at her. She’s asked it to do one with its hat off.', news: 'Nothing photographed, without hat', minutes: 7 },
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
    setup: 'A plumber from Low Tide’s waving you down. She’s been called out to a leak. She can’t find anywhere that isn’t one.',
    choices: [
      { label: 'Give her a lift' },
      { label: 'Point at the sea', certain: { text: 'She looks at it for a long time. “I’ll need the van,” she says.', news: 'Plumber to need van', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'She’s found one in your taxi. She’s very thorough. The taxi’s in a bucket.', news: 'Taxi in bucket, says plumber', minutes: 10 },
      rough: { text: 'She’s brought her own water, to be polite. It’s up to your chin.', news: 'Plumber brings own water', minutes: 6 },
      fine: { text: 'She tells you about taps. It’s the most interesting thing that’s happened all day, and look at your day.', news: 'Plumber interesting about taps' },
      brilliant: { text: 'She puts a spanner down a hole in the road, and turns it. All of the traffic drains away.', news: 'Plumber lets traffic out', minutes: -6 },
    },
    specials: [
      {
        trait: 'tidal',
        good: true,
        outcome: { text: 'She was at school with Evelyn, and she was at a different school with Evelyn. They’ve got a lot to catch up on. She sends you along the big pipe.', news: 'Taxi sent along big pipe', minutes: -5 },
      },
      {
        trait: 'questionableVehicle',
        good: false,
        outcome: { text: 'She’s asked Uncle Cardboard what’s holding it together. He’s told her. She’s sat down on the kerb.', news: 'Plumber told what holds taxi up', minutes: 6 },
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
    setup: 'A woman from Unusual Affairs has stopped the car. She’s got a form that says you haven’t seen anything. You haven’t seen anything.',
    choices: [
      { label: 'Sign it' },
      { label: 'Ask what you haven’t seen', certain: { text: 'She tells you. There’s a lot of it. Then she gives you the form.', news: 'Passenger told what wasn’t seen', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve signed in the box that says you have. She’s very sorry. She’s gone to get the other van.', news: 'Passenger signs in wrong box', minutes: 10 },
      rough: { text: 'It asks you to draw it. You leave that part blank. “Yes,” she says. “That’s it exactly.”', news: 'Blank drawing “it exactly”', minutes: 7 },
      fine: { text: 'She gives you a copy to keep. It’s blank. She tells you not to lose it.', news: 'Passenger given blank copy to keep', minutes: 1 },
      brilliant: { text: 'It works both ways. Nobody’s seen you, either. You go straight through everything.', news: 'Nobody’s seen taxi, officially', minutes: -6 },
    },
    specials: [
      {
        trait: 'knowsTheTruth',
        good: false,
        outcome: { text: 'Auntie Cassandra’s seen it. She’s seen all of them. She’s got photographs. The woman’s asked if she’d like a job.', news: 'Woman who saw it offered job', minutes: 6 },
      },
      {
        trait: 'fearless',
        good: true,
        outcome: { text: 'Xandria says that she fought it, years ago, and that it cried. The woman shuts the folder. She’d been wondering what happened to it.', news: 'Warrior fought it, says it cried', minutes: -4 },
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
    setup: 'A woman with a tray’s tapping on the window. You can have anything on it, she says, for something that you won’t miss.',
    choices: [
      { label: 'Swap' },
      { label: 'Say that you’d miss it all', certain: { text: 'She says that’s a nice way to be. She gives you a sigh, for nothing. It’s a good one.', news: 'Passenger given sigh, for nothing', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'It was “left”. She’s got it in her tray. You can only turn right now, and you miss it at every corner.', news: 'Passenger swaps “left” by mistake', minutes: 10 },
      rough: { text: 'You’ve got a clock that goes backwards. The taxi likes the look of it.', news: 'Taxi copies backwards clock', minutes: 6 },
      fine: { text: 'You’ve got a key. You’ve lost that tune that was stuck in your head.', news: 'Tune swapped for key' },
      brilliant: { text: 'It’s somebody’s quiet Sunday, in a jar. You open it. There’s nobody on the road.', news: 'Quiet Sunday let out of jar', minutes: -6 },
    },
    specials: [
      {
        trait: 'negotiator',
        good: true,
        outcome: { text: 'Priya swaps her a tape measure for a hat, the hat for a bell, and the bell for a tape measure and twenty florins.', news: 'Woman gets tape measure back', minutes: 1, money: 20, label: 'A bell, briefly' },
      },
      {
        trait: 'tinyPrint',
        good: true,
        outcome: { text: 'Hexa asks who does her contracts. Nobody does. Hexa’s ears go right up. She gives you the road, so that you’ll leave.', news: 'Street trader has no contract', minutes: -5 },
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
    setup: 'There’s a ship in the road. The captain says that he followed the lighthouse. He’s two miles from the sea, and he’d like a word with it.',
    choices: [
      { label: 'Push' },
      { label: 'Go round', certain: { text: 'It’s a long ship. They pass you along the side of it, and everybody says good evening.', news: 'Taxi passed along ship', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'It’s moving, and you’re tied to it. Nobody knows who did the knot. Everybody says how good it is.', news: 'Taxi tied to ship, knot admired', minutes: 10 },
      rough: { text: 'He asks you aboard. You’ve got to be piped on. Then you’ve got to be piped off again.', news: 'Passenger piped on, piped off', minutes: 7 },
      fine: { text: 'It’s got wheels on. It’s always had wheels on. He’d never looked.', news: 'Ship had wheels all along', minutes: 1 },
      brilliant: { text: 'It goes, and so does everything in front of it. You’re right behind, doing forty.', news: 'Ship clears road for taxi', minutes: -7 },
    },
    specials: [
      {
        trait: 'noFear',
        good: true,
        outcome: { text: 'Mr Mortimer asks if he’s measured it. The captain takes one look at the tape, and remembers that he’s wanted at sea.', news: 'Captain remembers he’s wanted at sea', minutes: -5 },
      },
      {
        trait: 'commandPresence',
        good: true,
        outcome: { text: 'Lady Overdrive asks who’s in command. The captain says that he’d hoped she was. She’s got it round the corner in one go.', news: 'Taxi driver takes command of ship', minutes: -6 },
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
    setup: 'Somebody very small, made out of curtains, is holding up the traffic. There’s a thread coming off one arm. It goes round the corner.',
    choices: [
      { label: 'Follow the thread' },
      { label: 'Tie a knot in it', certain: { text: 'You tie a small knot. They look at it, and then at you. They salute.', news: 'Small knot appreciated', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It goes round every corner in the city. You’re wearing most of it.', news: 'Passenger wearing most of thread', minutes: 10 },
      rough: { text: 'It’s a scarf now. It’s for you. You’ve got to wait while they do the other end.', news: 'Passenger waits for other end of scarf', minutes: 7 },
      fine: { text: 'It goes all the way round and back to the same arm. They’re so pleased to see you again.', news: 'Thread leads back to same arm', minutes: 1 },
      brilliant: { text: 'You give it a small pull. The whole road opens, down the middle, like curtains.', news: 'Road opens like curtains', minutes: -6 },
    },
    specials: [
      {
        trait: 'softSpot',
        good: true,
        outcome: { text: 'Big Teddy’s got a needle in his hat. He does the arm, and a button that was worrying them. They stop the whole street for him.', news: 'Street stopped for man with needle', minutes: -4 },
      },
      {
        trait: 'resourceful',
        good: true,
        outcome: { text: 'Priya’s got the right thread. She’s got it in four greens. They pick the second one, and hold every light in the road for you.', news: 'Woman has right green thread', minutes: -5 },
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
    setup: 'There’s a flight of stairs across the road. A man’s been going up it since Monday. Here he comes again.',
    choices: [
      { label: 'Drive up them' },
      { label: 'Ask if he’s all right', certain: { text: '“Nearly there,” he says. He says it again on his way past.', news: 'Man on stairs “nearly there”', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'You’re nearly there. You’re nearly there. You’re nearly there.', news: 'Taxi nearly there, nearly there', minutes: 10 },
      rough: { text: 'You get to the top. It’s the bottom. There’s a small shop.', news: 'Top of stairs is bottom, has shop', minutes: 6 },
      fine: { text: 'It’s six steps up and six steps down. You’re where you were, but you’ve had a look round.', news: 'Taxi goes up stairs, has look round', minutes: 1 },
      brilliant: { text: 'It’s downhill all the way up.', news: 'Stairs downhill all the way up', minutes: -6 },
    },
    specials: [
      {
        trait: 'noBrakes',
        good: true,
        outcome: { text: 'Momentum Bird’s gone up so fast that the stairs couldn’t come round in time. You’re out of the top. So’s the man. He’s crying.', news: 'Man on stairs out at last', minutes: -6 },
      },
      {
        trait: 'greekTime',
        good: false,
        outcome: { text: 'Stavros walks up a bit with him, to keep him company. You see the two of them go past. You see them go past again.', news: 'Two men now on stairs', minutes: 7 },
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
    setup: 'Evelyn’s pulled over. She’s due to change in a minute. There’s a form for it, and she’s put you down as the witness.',
    choices: [
      { label: 'Be the witness' },
      { label: 'Look at the wall', certain: { text: 'It’s a very good wall. You hear a pen, and then a splash, and then a pen.', news: 'Passenger looks at wall for driver', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It asks you who you saw. You put “Evelyn”. They’d like to know which. They’re sending somebody.', news: 'Witness asked which one it was', minutes: 9 },
      rough: { text: 'It needs two witnesses. She says that she’ll be the other one in a minute.', news: 'Driver to be own witness', minutes: 6 },
      fine: { text: 'You sign it. It’s gone a bit damp at the edges. That’s how they know that it’s real.', news: 'Form damp, so it’s real', minutes: 1 },
      brilliant: { text: 'She’s got two licences now, and it’s two people to a fast lane. You’re all in the fast lane.', news: 'Driver counts as two in fast lane', minutes: -6 },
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
    setup: 'The sign says “NO STOPPING”. Mr Gloopkins hasn’t. You’ve been round this fountain for quite a while, and he’s being very good about it.',
    choices: [
      { label: 'Tell him that he can stop' },
      { label: 'Take the sign down', certain: { text: 'You put it in the boot. He looks so relieved. He waves to the fountain.', news: 'Sign down, driver relieved', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'He’s stopped. He’s stopped everything. The fountain’s stopped, and he’s holding it.', news: 'Driver told to stop, stops fountain', minutes: 10 },
      rough: { text: 'He says that he’d have to hear it from the sign.', news: 'Driver waits to hear it from sign', minutes: 6 },
      fine: { text: 'He stops. He tells the sign that he’s sorry, and that it did very well.', news: 'Driver tells sign it did very well', minutes: 1 },
      brilliant: { text: 'He says that it doesn’t say anything about going over the top. He goes over the top.', news: 'Taxi goes over top of fountain', minutes: -6 },
    },
  },
];
