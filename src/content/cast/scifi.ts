import type { Driver, DriverId, Encounter, Trait } from '../../game/types.ts';
import type { Dossier } from '../dossiers.ts';
import { he, she } from './pronouns.ts';

/**
 * Four who've come down from space, or somewhere like it, to drive taxis. Costa's brother asked for them, and a lot of
 * these lines are his. Who they are is in `docs/cast.md`. They're ordinary drivers with ordinary skills.
 */

export const SCIFI_TRAITS: readonly Trait[] = [
  /* Sergeant Mariner */
  { id: 'missionContinues', name: 'The mission continues', short: 'On a mission', blurb: 'Adds 2 to every roll after the first one of the ride.', laterRolls: 2 },
  { id: 'noDetours', name: 'Dislikes detours', short: 'No detours', blurb: 'Takes 3 off finding the way. On principle.', mods: { route: -3 } },
  {
    id: 'medals',
    name: 'Gives out medals',
    blurb: 'You get one at the end. It sells for ƒ10.',
    bonus: { money: 10, label: 'One medal, sold', text: 'Sergeant Mariner gives you a medal for sitting down. The shop on the corner gives you ƒ10 for it.', news: 'Passenger gets medal for sitting' },
  },

  /* DriverGuy */
  {
    id: 'saysNothing',
    name: 'Says nothing',
    blurb: 'Three conversations in four never start.',
    avoids: { chance: 0.75, tags: ['conversation'], text: 'Somebody was about to start a conversation. {driver} looked at them.' },
  },
  { id: 'hugeGloves', name: 'Huge gloves', short: 'Gloves', blurb: 'Adds 4 to crime and 3 to traffic. Takes 3 off errands. He can’t pick anything up.', mods: { crime: 4, traffic: 3, errand: -3 } },
  {
    id: 'theLook',
    name: 'The look',
    blurb: 'Three bad results in ten stop when he looks.',
    shrugs: { chance: 0.3, text: 'DriverGuy turns his helmet and looks at it. It stops. You drive on, and nobody says anything.', news: 'Trouble stops when looked at' },
  },

  /* Commander Flockhart */
  { id: 'goodShepherd', name: 'Good shepherd', short: 'Shepherd', blurb: 'Adds 3 to crowds, animals, traffic and finding the way.', mods: { crowd: 3, animal: 3, traffic: 3, route: 3 } },
  { id: 'headCount', name: 'Head count', blurb: 'Counts her passengers at every stop. It takes a minute. There’s one of you.', minutes: { stop: 1 } },
  {
    id: 'neverLeftBehind',
    name: 'Nobody gets left behind',
    blurb: 'The first disaster doesn’t count.',
    saves: { text: 'Commander Flockhart turns the Sheepadel round and comes back for you. You were about three steps behind her.', news: 'Commander turns back for one' },
  },

  /* Una Ware */
  { id: 'goodListener', name: 'Good listener', blurb: 'Twice the conversations. Adds 4 to them.', weights: { conversation: 2 }, mods: { conversation: 4 } },
  { id: 'scenicRoute', name: 'Scenic route', blurb: 'Drives 10% slower. Adds 2 to finding the way.', drive: 1.1, mods: { route: 2 } },
  { id: 'sunglasses', name: 'The sunglasses', blurb: 'Adds 2 to police, crime and crowds. She would rather not discuss it.', mods: { police: 2, crime: 2, crowd: 2 } },
];

export const SCIFI: readonly Driver[] = [
  // He announces what's just happened, as if somebody's going to carve it in stone. He isn't giving any orders.
  {
    id: 'mariner',
    name: 'Sergeant Mariner',
    short: 'Mariner',
    shouts: true,
    pronouns: he,
    stars: 3,
    traits: ['missionContinues', 'noDetours'],
    hidden: 'medals',
    price: 1.05,
    willing: 0.8,
    stubborn: 2.5,
    patience: 3,
    cancels: 0.04,
    car: '#78836A',
    dice: '#B18A50',
    quote: 'I HAVE NO FEAR OF THE UNKNOWN. I DO, HOWEVER, DISLIKE DETOURS.',
    accept: ['THE PRICE IS ACCEPTABLE. BARELY.', 'YOU HAVE CALLED FOR AID. IT IS FOUR STREETS AWAY.'],
    reject: ['THE OFFER HAS BEEN REFUSED. IT FOUGHT WELL.', 'YOUR OFFER HAS REACHED ME. IT WAS SMALL, AND IT CAME ALONE.'],
    leave: 'Sergeant Mariner has gone. He announced it first.',
    idle: [
      'THE PASSENGER HAS ENTERED THE TRANSPORT VEHICLE.',
      'THE PASSENGER HAS REQUESTED OTHER MUSIC. I HAVE DENIED THE REQUEST.',
      'THE METER IS RUNNING. AS IT SHOULD.',
      'WE SHALL REACH OUR DESTINATION. IT HAS BEEN WARNED.',
    ],
    says: {
      default: [
        'SOMETHING HAS OCCURRED. IT WILL BE REMEMBERED.',
        'THE ROAD HAS MADE ITS MOVE.',
        'I HAVE FACED WORSE. I HAVE PARKED IN WORSE.',
        'THIS WAS NOT ON THE MAP. THE MAP WILL ANSWER FOR IT.',
      ],
      traffic: 'TRAFFIC IS AN ENEMY OF PROGRESS.',
      route: 'A DETOUR. SO IT HAS COME TO THIS.',
      police: 'THE LAW HAS NOTICED US. IT WAS RIGHT TO.',
      crowd: 'THE PEOPLE HAVE GATHERED. THEY MAY LOOK AT THE ARMOUR.',
      animal: 'THE BEAST STANDS ITS GROUND. I RESPECT THE BEAST.',
      mechanical: 'THE VEHICLE HAS BEEN WOUNDED. IT HAS NOT CRIED OUT.',
      conversation: 'A CONVERSATION HAS BEGUN. THERE WAS NO WARNING.',
      errand: 'WE HAVE STOPPED FOR SOMETHING SMALL. HISTORY OFTEN DOES.',
    },
    saysAt: { statue: 'HE HAS NOT SALUTED. HE WILL HAVE HIS REASONS.' },
    good: ['IT IS DONE. SOMEBODY SHOULD CARVE IT INTO SOMETHING.', 'A VICTORY. IT WAS SMALL, AND IT WAS OURS.'],
    bad: ['A MINOR SETBACK. THE MISSION CONTINUES.', 'IT HAS GONE BADLY. I ANNOUNCE THE BAD THINGS AS WELL.'],
    cancelReason: 'THE ARMOUR HAS SHRUNK IN THE WASH',
    cancelNews: 'Driver’s armour shrinks in wash',
    farewell: 'WE HAVE ARRIVED. VICTORY IS OURS.',
    review: { good: 'THE PASSENGER SAT DOWN. THE PASSENGER STAYED DOWN. EXEMPLARY.', bad: 'THE PASSENGER ASKED HOW LONG IT WOULD BE. THREE TIMES.' },
  },

  // He's never said a word. All of these are things that he does, and `silent` is what puts them in italics.
  {
    id: 'driverGuy',
    name: 'DriverGuy',
    short: 'DriverGuy',
    silent: true,
    pronouns: he,
    stars: 3,
    traits: ['saysNothing', 'hugeGloves'],
    hidden: 'theLook',
    price: 1.05,
    willing: 0.8,
    stubborn: 3,
    patience: 4,
    cancels: 0.03,
    car: '#D0A16B',
    dice: '#B45E37',
    quote: 'Gazes at you through the dark visor.',
    accept: ['Nods once.', 'Looks at the offer. Reaches for the car keys. They look very small.'],
    reject: ['Looks at the offer. Looks at you. Looks at the offer.', 'Shakes his helmet. Something in it rattles.'],
    leave: 'DriverGuy has gone. He didn’t say why.',
    idle: [
      'Adjusts his helmet. It does not need adjusting.',
      'Looks for imps.',
      'Looks at the meter. Then at you.',
      'Turns the music down with one finger. It takes him four goes.',
    ],
    says: {
      default: [
        'Slowly turns his helmet towards it.',
        'Clenches his fists. The steering wheel bends.',
        'Remains motionless. The seat creaks.',
        'Looks at it. Looks at you. Raises one shoulder.',
      ],
      traffic: 'Stares at the traffic. Some of it looks away.',
      route: 'Unfolds a map. It’s of somewhere else.',
      police: 'Puts both gloves on the wheel, where the law can see them.',
      crime: 'Undoes his seat belt. Everybody hears the click.',
      conflict: 'Folds his arms. It takes a while, and it’s very loud.',
      crowd: 'Raises one hand. Nobody’s sure what it means.',
      animal: 'Holds out one enormous finger. Waits.',
      mechanical: 'Puts his helmet against the engine, and listens.',
      conversation: 'Nods. Nods again. Runs out of nods.',
    },
    saysAt: { 'a-switch': 'Stares at the switch.' },
    good: ['Silently approves.', 'Puts one thumb up. It blocks out the light.'],
    bad: ['Looks mildly disappointed.', 'Looks out of his window for a while.'],
    cancelReason: 'He pointed at the sky, and left',
    cancelNews: 'Driver points at sky, leaves',
    farewell: 'Looks at the door. Looks at you. Nods once.',
    review: { good: 'Drew a tick. The pen didn’t survive it.', bad: 'Drew a small helmet, with its mouth turned down.' },
  },

  // She's good at this. She's in charge of everybody in the car, and there's one of you.
  {
    id: 'flockhart',
    name: 'Commander Flockhart',
    short: 'Flockhart',
    pronouns: she,
    stars: 2,
    traits: ['goodShepherd', 'headCount'],
    hidden: 'neverLeftBehind',
    price: 0.9,
    willing: 0.82,
    stubborn: 2.5,
    patience: 3,
    cancels: 0.02,
    car: '#34566D',
    dice: '#B49A65',
    quote: 'This is Commander Flockhart, reporting from the Sheepadel. It’s a taxi.',
    accept: ['I have led entire fleets. Surely I can manage one passenger.', 'Stay together, everyone. I shall get you there.'],
    reject: ['Request declined. It was a perfectly good request.', 'I can’t take her out for that. I’d have to explain it to the crew. That’s me.'],
    leave: 'Commander Flockhart has moved on. She counted everybody first.',
    idle: [
      'All passengers accounted for. One.',
      'She’s called the Sheepadel. I’d asked for the Citadel, but it was a bad line.',
      'I’ve steered by the stars for thirty years. It’s the second exit.',
      'If we’re separated, stay where you are. I’ll be the one with the taxi.',
    ],
    says: {
      default: [
        'Steady. Nobody move until I’ve counted you. One.',
        'I’ve seen this before. There were more of us, and it was on fire.',
        'Everybody stay calm. Thank you. That was very good.',
        'I’ll put it in the log. How would you spell that?',
      ],
      traffic: 'A lovely tight formation. I only wish it would move.',
      route: 'Sometimes the best course is simply to follow the herd.',
      police: 'Hold her steady. We’ve got nothing to hide, and one passenger.',
      crowd: 'Stay close to me. I can’t count you in all this.',
      animal: 'Don’t chase it. Stand still, and look as if you know the way.',
      mechanical: 'Engine room, report. That’s me as well. One moment.',
      medical: 'No one gets left behind. Not today.',
      conflict: 'Let them both finish. Then I’ll tell them what happens next.',
    },
    saysAt: { 'one-missing': 'One passenger has wandered off. Again.' },
    good: ['The route is clear. Let’s keep the flock moving.', 'Well done, everybody. I’ve thanked you all by name. It didn’t take long.'],
    bad: ['A little turbulence. Nothing to concern the flock.', 'That was my decision. It goes in the log as mine.'],
    cancelReason: 'Somebody was missing, and she’s gone back for them',
    cancelNews: 'Commander goes back for one',
    farewell: 'A good commander never loses her flock. Mind the step.',
    review: { good: 'They stayed where I could see them. I’d have them in any crew.', bad: 'They wandered. I counted one, then none, then one.' },
  },

  // An android in very large sunglasses. One thought at a time, and she'd rather not say what they're for.
  {
    id: 'una',
    name: 'Una Ware',
    short: 'Una',
    pronouns: she,
    stars: 2,
    traits: ['goodListener', 'scenicRoute'],
    hidden: 'sunglasses',
    price: 1,
    willing: 0.86,
    stubborn: 2.5,
    patience: 4,
    cancels: 0.05,
    car: '#B9A6A0',
    dice: '#C9B875',
    quote: 'I wonder how many journeys begin with someone waiting. So far, all of them.',
    accept: ['I trust your journey will be a pleasant one. I will be there for all of it.', 'I have been waiting for a long time. I suspect this is not the first time.'],
    reject: ['I understand the number. I do not understand the offer.', 'Perhaps somebody else will say yes. I often wonder who they are.'],
    leave: 'Una Ware has gone. She waited a little while first.',
    idle: [
      'People rarely look out of the window. It is always on, and it is free.',
      'Everyone seems to be going somewhere. At six o’clock, they all come back.',
      'The sunglasses serve a purpose. I would rather not discuss it.',
      'I do not dream. I still remember them.',
      'I wonder what awaits us at the end. It is usually a receptionist.',
      'I sometimes wonder what I was like before. The label only says ‘used’.',
    ],
    says: {
      default: [
        'It seems the world had other plans. I was not told.',
        'I was designed to understand. Nobody mentioned this.',
        'This appears to be happening to us.',
        'A minute ago, this was an ordinary road. I should have enjoyed it more.',
      ],
      traffic: ['How peculiar. So many people in such a hurry, and none of us moving.', 'I am beginning to dislike this intersection.'],
      route: ['I believe we have taken the scenic route. There is that bin again.', 'The navigation system appears disappointed in me.'],
      police: 'Somebody has noticed us. It is a strange feeling.',
      crowd: 'So many people. I hope that they all know each other.',
      animal: 'It does not wonder where it is going. I envy it a little.',
      mechanical: 'I know how it feels. I have a similar part.',
      conversation: 'I would like to listen. I have six hundred hours free.',
      conflict: 'They will each remember this differently. I will remember it correctly.',
    },
    saysAt: { 'last-bus': 'I know this kind of waiting.', 'speed-camera': 'A photograph. I hope I looked as if I was going somewhere.' },
    good: ['We made it. That is something. I am not sure what.', 'I shall remember this one. I remember them all, but this one on purpose.'],
    bad: ['Not every journey ends as expected. I had expected very little.', 'That was unnecessarily complicated.', 'Perhaps tomorrow will be different. I said that yesterday.'],
    cancelReason: 'Somebody at a bus stop looked lonely',
    cancelNews: 'Driver keeps bus stop company',
    farewell: 'I hope someone is waiting for you.',
    review: { good: 'They looked out of the window. I was glad of the company.', bad: 'They were in a hurry. I do not think that it helped.' },
  },
];

export const SCIFI_DOSSIERS = {
  mariner: {
    role: 'Driver, and announcer of it',
    about: 'He was a soldier in space for thirty years. He announces everything that happens, in case nobody’s writing it down.',
    facts: [
      {
        title: 'The crane',
        text: 'It took four people and a crane to put his armour on. That was years ago. He’s never asked them to come back and take it off.',
        says: 'THERE IS A ZIP. ITS LOCATION IS SECRET.',
      },
      {
        title: 'The war diary',
        text: 'He writes about every ride in it. The longest entry’s about a roundabout. It’s got a map, and a list of everybody who was hurt. Nobody was.',
        says: 'THE LIST IS EMPTY. I HAVE HAD IT FRAMED.',
      },
      {
        title: 'The guitar',
        text: 'There’s a guitar in the boot. He plays it after work, very quietly. The neighbours have never mentioned it to him. They open their windows.',
        says: 'THE GUITAR IS STANDARD EQUIPMENT.',
      },
    ],
  },
  driverGuy: {
    role: 'Driver. He hasn’t said more.',
    about: 'He’s never said a word to anybody. Most of his passengers say that he’s the best listener they’ve ever met.',
    facts: [
      {
        title: 'The barber',
        text: 'Nobody’s ever seen him without the helmet. A barber goes round once a month all the same, and stays for an hour.',
        says: 'Polishes the helmet. It’s had a trim.',
      },
      {
        title: 'The imps',
        text: 'He looks for imps before every ride. He looks in the boot, under the seats and behind you. He’s never found one.',
        says: 'Looks behind you again.',
      },
      {
        title: 'The name',
        text: 'The app asked for his name when he joined. He typed ‘driver’, and stopped for a long time. Then he typed ‘guy’. Nobody’s ever asked him again.',
        says: 'Looks at you for a while. Shakes your hand.',
      },
    ],
  },
  flockhart: {
    role: 'Driver, and fleet commander',
    about: 'She’s commanded whole fleets, and she brought everybody home. Now she’s got one taxi, and she runs it in the same way.',
    facts: [
      {
        title: 'The big chair',
        text: 'She took out the driver’s seat, and put in the chair from her old ship. It used to turn round. Now she has to turn the whole taxi round.',
        says: 'It’s the same manoeuvre. It needs a wider road.',
      },
      {
        title: 'The log',
        text: 'She writes in the log after every ride. Her favourite page only says ‘Picked up one. Dropped off one.’ She reads it when she’s had a bad day.',
        says: 'It’s the best thing that a log can say.',
      },
      {
        title: 'Counting',
        text: 'She once brought four hundred and six people home. She counted them off the ship, and then she counted them again. She still does it in her sleep.',
        says: 'Other people count sheep. I expect that it’s the same idea.',
      },
    ],
  },
  una: {
    role: 'Driver and android',
    about: 'She remembers every ride that she’s ever given. She says that it isn’t the same as knowing what they were about.',
    facts: [
      {
        title: 'The instruction book',
        text: 'Her sunglasses are in it, on the page called ‘Things that must never be taken off’. It’s the only thing on the page.',
        says: 'It is a short page. I have read it many times.',
      },
      {
        title: 'Her day off',
        text: 'She gets on a bus, and goes all the way to the last stop. Then she comes all the way back. She always sits next to the window.',
        says: 'I like to see where I would have been going.',
      },
      {
        title: 'The first four minutes',
        text: 'She can’t remember her first four minutes. The next thing is somebody saying ‘There you are’, and she remembers all of that.',
        says: 'I have never found out who had been waiting.',
      },
    ],
  },
} satisfies Partial<Record<DriverId, Dossier>>;

/** One encounter each, that nobody else can have. */
export const SCIFI_SIGNATURES: readonly Encounter[] = [
  {
    id: 'statue',
    title: 'He won’t salute',
    tags: ['traffic', 'conversation'],
    scene: 'statue',
    press: { section: 'Art', shows: 'The other one' },
    onlyTrait: 'missionContinues',
    weight: 1.5,
    setup: 'A lorry’s stopped in front of you, with a statue of a soldier on it. Mariner has got out and saluted it. He’s waiting for it to salute back.',
    choices: [
      { label: 'Wait with him' },
      {
        label: 'Salute him yourself',
        certain: { text: 'You salute. He salutes you, and then he salutes the statue for having such good friends. He gets back in the car.', news: 'Passenger salutes, taxi moves on', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'Neither of them will be the first to put his arm down. The lorry leaves, and Mariner marches along behind it. You follow in the taxi.', news: 'Driver marches after statue', minutes: 10 },
      rough: { text: 'It’s got a sword in its saluting hand. He explains to the statue what it should have done. It takes seven minutes.', news: 'Statue told how to salute', minutes: 7 },
      fine: { text: 'A pigeon lands on the statue’s arm, and the arm comes off. Mariner says that it was the finest salute he’s ever seen.', news: 'Statue’s arm falls off politely', minutes: 1 },
      brilliant: { text: 'The men with the lorry think that he’s the other statue. They lift him on, with the taxi and with you, and they’re going your way.', news: 'Driver delivered as statue', minutes: -5 },
    },
  },
  {
    id: 'a-switch',
    title: 'There’s a switch',
    tags: ['route', 'mechanical'],
    scene: 'bigSwitch',
    press: { section: 'Technology', shows: 'The switch' },
    onlyTrait: 'saysNothing',
    weight: 1.5,
    setup: 'There’s a big red switch on a wall. There’s no sign to say what it’s for. DriverGuy has stopped the car, and he’s looking at it.',
    choices: [
      { label: 'Let him push it' },
      {
        label: 'Shake your head',
        certain: { text: 'He looks at the switch. He looks at you. He drives away very slowly, and he watches it in the mirror until it’s gone.', news: 'Driver leaves switch alone', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'He pushes it. All the lights in the street go off. He pushes it again, and all the lights in the next street go off.', news: 'Two streets switched off', minutes: 10 },
      rough: { text: 'He pushes it, and nothing happens. He pushes it harder. Now it’s on the other side of the wall, and somebody’s bringing it back.', news: 'Switch pushed through wall', minutes: 7 },
      fine: { text: 'He pushes it. The green man comes on at the crossing. DriverGuy nods at the green man, and waits for him to finish.', news: 'Driver waits for green man', minutes: 2 },
      brilliant: { text: 'He pushes it. The wall slides open, and there’s a road behind it that isn’t on any map. DriverGuy nods once.', news: 'Wall opens, road found behind it', minutes: -6 },
    },
  },
  {
    id: 'one-missing',
    title: 'Somebody’s missing',
    tags: ['errand', 'crowd'],
    scene: 'searchParty',
    press: { section: 'Notices', shows: 'The search party' },
    onlyTrait: 'goodShepherd',
    weight: 1.5,
    setup: 'You bent down to tie your shoe, just as Commander Flockhart was counting her passengers. She got to none. She’s stopped the car to look for you.',
    choices: [
      { label: 'Let her look' },
      {
        label: 'Tell her you’re here',
        certain: { text: 'She counts again, and gets to one. She shakes your hand. Then she writes all of it in the log, with a drawing of your shoe.', news: 'Missing passenger was in taxi', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'She’s got sixty people looking for you, in three rows. You’ve been given a torch. You’re looking for you as well.', news: 'Passenger joins search for self', minutes: 10 },
      rough: { text: 'She finds you on the back seat, and she’s very relieved. There’s a form for finding somebody, and you both have to sign it.', news: 'Passenger found on back seat', minutes: 7 },
      fine: { text: 'A man with a dog finds you first. The dog’s delighted. Flockhart counts you, and then she counts the dog, to be sure.', news: 'Dog finds passenger in taxi', minutes: 2 },
      brilliant: { text: 'They find you straight away. Sixty people cheer, and they stop all the traffic so that you can get home. You aren’t going home, but it’s very quick.', news: 'Crowd clears road for passenger', minutes: -6 },
    },
  },
  {
    id: 'last-bus',
    title: 'The last bus',
    tags: ['conversation'],
    scene: 'closedStop',
    press: { section: 'Travel', shows: 'The bus stop' },
    onlyTrait: 'scenicRoute',
    weight: 1.5,
    setup: 'A woman’s sitting at a bus stop that closed two years ago. Una has stopped the car, and sat down next to her. Neither of them has said anything.',
    choices: [
      { label: 'Sit down as well' },
      {
        label: 'Sound the horn, gently',
        certain: { text: 'Una gets up, and says goodbye. The woman says that it was nice to talk to somebody. Nobody had said a word.', news: 'Two chat at bus stop, in silence', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'The three of you sit there, and it’s very peaceful. When you next look at the time, there’s a lot less of it.', news: 'Three sit at closed bus stop', minutes: 10 },
      rough: { text: 'The woman asks about the sunglasses. Una would rather not discuss it. It takes her a long time to say so, and it’s rather beautiful.', news: 'Sunglasses not discussed, at length', minutes: 7 },
      fine: { text: 'Una tells her that the bus doesn’t come here now. The woman knows. She only comes for the bench. It’s the last quiet one in the city.', news: 'Woman only there for the bench', minutes: 2 },
      brilliant: { text: 'A bus comes. The driver’s been looking for this stop for two years. He’s so pleased that he lets you follow him down the bus lane.', news: 'Bus finds stop after two years', minutes: -5 },
    },
  },
];
