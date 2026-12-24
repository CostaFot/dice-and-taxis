import type { Driver, Trait } from '../../game/types.ts';
import { he, she } from '../cast/pronouns.ts';
import type { Dossier } from '../dossiers.ts';

/** The two who only drive in Eldritch City. Who they are is in `docs/cast.md`, and what Evelyn turns into is in `../powers.ts`. */

export const ELDRITCH_TRAITS: readonly Trait[] = [
  {
    id: 'tidal',
    name: 'Comes in with the tide',
    short: 'Tidal',
    blurb: 'Every stop brings the tide in. She’s good with people when it’s out, and with everything else when it’s in.',
  },
  {
    id: 'theOtherOne',
    name: 'It was the other one',
    short: 'The other one',
    blurb: 'Police fines are for whoever she was at the time. That’s nobody. Adds 1 after a bad result. She wasn’t there.',
    fines: 0,
    when: { afterBad: 1 },
  },
  {
    id: 'literal',
    name: 'Takes things literally',
    short: 'Literal',
    blurb: 'Adds 3 to errands and engines, and 2 to crowds. Takes 2 off conversations and finding the way.',
    mods: { errand: 3, mechanical: 3, crowd: 2, conversation: -2, route: -2 },
  },
  {
    id: 'bigHug',
    name: 'Big hug',
    blurb: 'Nothing’s ever a disaster. You’re inside the hug by then. It takes a minute a stop.',
    softens: true,
    minutes: { stop: 1 },
  },
];

export const ELDRITCH_DRIVERS: readonly Driver[] = [
  // She used to be in personnel. Turning into something else is a change of details, and she's got the form.
  {
    id: 'evelyn',
    city: 'eldritch',
    name: 'Evelyn Tide',
    short: 'Evelyn',
    pronouns: she,
    stars: 3,
    traits: ['tidal'],
    hidden: 'theOtherOne',
    price: 1.05,
    willing: 0.75,
    stubborn: 3,
    patience: 3,
    cancels: 0.04,
    car: '#1F7F86',
    dice: '#F3DFA8',
    quote: 'I’ll be somebody else by the time we get there. It’s been cleared.',
    accept: ['Thank you. I’ll put you down for both of us.', 'That’s fine. Sit anywhere that isn’t wet.'],
    reject: ['There are two of us on this licence, and neither will do it for that.', 'I’ve asked the other one. She said it in bubbles.'],
    leave: 'Evelyn has gone to get changed. She hasn’t taken any clothes.',
    idle: [
      'I share a desk with myself. One of us leaves it damp.',
      'I’ve got two birthdays, and I’ve asked for both of them off.',
      'I’ve had my photo retaken. They’ve stapled the other one to it.',
      'There’s a towel under your seat. It’s mine, but you’re welcome to it.',
    ],
    says: {
      default: 'Don’t mind me. I’m due to change at ten past.',
      police: 'Good afternoon, officer. Which of us was speeding?',
      animal: 'Let me. We’ve met. I was taller.',
      route: 'It’s left at low tide, and straight down at high.',
      conflict: 'I’d like that in writing, please. Waterproof, if you’ve got it.',
      mechanical: 'It’s only damp. Most things are, if you wait.',
      medical: 'I’ve got two lots of first aid. One of them’s for people.',
      crowd: 'If everybody could form an orderly shoal.',
    },
    saysAt: {
      'you-havent-seen': 'I wrote that form. Page two’s the good one.',
      'the-tide-is-early': 'It’s supposed to ring first. I’ve told it.',
    },
    good: ['That’s gone very smoothly. I’ll tell myself later.', 'Lovely. That can go in the dry file.'],
    bad: ['That’ll need two forms. One each.', 'I’d like it noted that I was somebody else at the time.'],
    cancelReason: 'Currently somebody else',
    cancelNews: 'Driver currently somebody else',
    farewell: 'Mind the step. One of us has been dripping.',
    review: { good: 'Didn’t ask which one was real.', bad: 'Sat on the towel.' },
  },
  // Somebody made him to do as he's told, and he's never stopped being pleased about it. Mind what you tell him.
  {
    id: 'shoggoth',
    city: 'eldritch',
    name: 'Mr Gloopkins',
    short: 'Mr Gloopkins',
    pronouns: he,
    stars: 2,
    traits: ['literal'],
    hidden: 'bigHug',
    price: 0.9,
    willing: 0.9,
    stubborn: 1.5,
    patience: 4,
    cancels: 0.06,
    car: '#FFDF8C',
    dice: '#A6E3E9',
    quote: 'Somebody told me to step on it. I’ve still got it. It’s flat.',
    accept: ['I’ve warmed up the seat. I’m the seat.', 'I’ll pick you up. Then I’ll put you down, in the car.'],
    reject: ['I was told to drive a hard bargain. It won’t start.', 'That’s a small number. I’ve looked at it closely, and it’s still small.'],
    leave: 'Mr Gloopkins was told to get lost. He’s having trouble finding it.',
    idle: [
      'I’ve got a supervisor. I’ll put him down when we get there.',
      'I’m holding the door on. It’s no trouble. I’d nothing else on this side.',
      'I like your coat. I like your bag. I haven’t met your shoes yet.',
      'They’ve asked me not to hug the buses. The buses never said anything.',
    ],
    says: {
      default: 'Shall I hug it?',
      police: 'He said to pull over. I haven’t got a pullover. I’ve got a hat.',
      animal: 'It wants a cuddle. Everything does. Some of them hide it.',
      conflict: 'He told me to back off. The back’s off. Where does he want it?',
      route: 'It says ‘turn left’. I’ve turned it left. Now what does it say?',
      mechanical: 'It’s only come loose. I’ll be a bolt.',
      traffic: 'I can go round, or over. I’ve been asked not to go through.',
      crime: 'He says that it’s a stick-up. I’ve stuck it up. It won’t come down.',
      conversation: 'I’m listening. I’ve put everything else down.',
    },
    saysAt: {
      'one-with-passenger': 'It can be with us. There’s room. I’m the room.',
      roadworks: 'It says ‘Men at Work’. He isn’t. Shall I tell him?',
    },
    good: ['I helped! Did you see which bit?', 'That was us! I’d like to do it again, but slower.'],
    bad: ['I did what the sign said. I think it was a rude sign.', 'I’ve said sorry to everybody, and the wall.'],
    cancelReason: 'Told to hold the line, and is still holding it',
    cancelNews: 'Taxi driver still holding the line',
    farewell: 'This is you. You’re here. I’ll let go when you’re ready.',
    review: { good: 'Said ‘bye’. I’ve kept it.', bad: 'Asked me to let go. I’ve let go.' },
  },
];

export const ELDRITCH_DOSSIERS = {
  evelyn: {
    role: 'Driver, and also driver',
    about: 'She used to be in personnel, at Unusual Affairs. When the tide comes in, she turns into something else. She wrote the form for it herself.',
    facts: [
      {
        title: 'The form',
        text: 'It’s called a Change of Details. There’s a box for your old details and a box for your new ones. She’s had to ask for a bigger second box.',
        says: 'They gave me a longer one. I’d wanted a wider one.',
      },
      {
        title: 'Personnel',
        text: 'On their first day, she used to tell people about the one on the third floor. After six, she was the one on the third floor.',
        says: 'Everybody was very nice about it. They’d been told to be, by me.',
      },
      {
        title: 'Which way round',
        text: 'People think that Evelyn turns into the other one. It’s the other one who turns into Evelyn. She’s got used to the shoes.',
        says: 'Nobody’s ever asked. There isn’t a box for it.',
      },
    ],
  },
  shoggoth: {
    role: 'Driver, and seats',
    about: 'He’s big, he’s soft, and he does exactly as he’s told. People have learned to be careful what they tell him.',
    facts: [
      {
        title: 'His supervisor',
        text: 'He isn’t allowed to drive without one. The rules don’t say who’s got to hold who.',
        says: 'He’s very light. He says that it’s the worry.',
      },
      {
        title: 'The bow tie',
        text: 'They told him to come as a taxi driver. He misheard, and came as a taxi. He was very good. Two people had already got in.',
        says: 'I took them where they were going. Then I took them back, to say.',
      },
      {
        title: 'His day off',
        text: 'He was made to hold up the roof of the cathedral. After seven hundred years somebody told him to take a break. He went for a walk, and it sank.',
        says: 'I go back when I can, and I hold it up for a bit. Then they can have a wedding.',
      },
    ],
  },
} satisfies Record<string, Dossier>;
