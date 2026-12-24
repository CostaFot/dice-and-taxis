import type { Driver, Trait } from '../../game/types.ts';
import { he, she } from '../cast/pronouns.ts';
import type { Dossier } from '../dossiers.ts';

/** The two who only drive in Eldritch City. Who they are is in `docs/cast.md`, and what Evelyn turns into is in `../powers.ts`. */

export const ELDRITCH_TRAITS: readonly Trait[] = [
  {
    id: 'tidal',
    name: 'Comes in with the tide',
    short: 'Tidal',
    blurb: 'The tide comes in at every stop. She’s good with people when it’s out, and with everything else when it’s in.',
  },
  {
    id: 'theOtherOne',
    name: 'It was the other one',
    short: 'The other one',
    blurb: 'She never pays a police fine, because it was the other one who was driving. Adds 1 after a bad result.',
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
    blurb: 'Nothing’s ever a disaster, because he’s hugged you by then. The hugs take a minute a stop.',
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
    price: 1.1,
    willing: 0.75,
    stubborn: 3,
    patience: 3,
    cancels: 0.04,
    car: '#1F7F86',
    dice: '#F3DFA8',
    quote: 'I’ll be somebody else by the time we get there. I’ve filled in the form.',
    accept: ['Thank you. I’ll let the other me know.', 'That’s fine. Sit anywhere that isn’t wet.'],
    reject: ['There are two of us on this licence, and neither will do it for that.', 'I’ve asked the other me. She said no, in bubbles.'],
    leave: 'Evelyn has gone to get changed. She hasn’t taken any clothes.',
    idle: [
      'I share a desk with myself. One of us leaves it damp.',
      'I’ve got two birthdays, and I’ve asked for both of them off.',
      'There are two photos on my licence. They had to take one of them under water.',
      'There’s a towel under your seat. It’s mine, but you’re welcome to it.',
    ],
    says: {
      default: [
        'Don’t mind me. I turn into somebody else at ten past.',
        'One of me knows exactly what to do here. I’ll just check which one I am.',
        'This isn’t in my diary. It isn’t in the wet one, either.',
        'At my old office, we’d put a sign on this and go to lunch.',
        'If we need to discuss this, there’s a meeting room. It’s the boot.',
      ],
      police: 'Good afternoon, officer. Which of us was speeding?',
      animal: 'Let me talk to it. We’ve met. I was taller then.',
      route: 'At low tide it’s left here. At high tide it’s straight down.',
      conflict: 'I’d like that in writing, please. On something waterproof.',
      mechanical: 'It’s only damp. Most things are, if you wait.',
      medical: 'I’ve done two first aid courses. One of them was for people.',
      crowd: 'Could everybody keep together, please? Like fish.',
    },
    saysAt: {
      'you-havent-seen': 'I wrote that form. The best bit’s on page two.',
      'the-tide-is-early': 'The tide’s supposed to ring first. I’ve told it.',
    },
    good: ['That’s gone very smoothly. I’ll tell myself later.', 'Lovely. I’ll put that in the dry file. It’s a small file.'],
    bad: ['That’ll need two forms. One for each of me.', 'I was somebody else at the time. I’d like that written down.'],
    cancelReason: 'Currently somebody else',
    cancelNews: 'Driver currently somebody else',
    farewell: 'Mind the step. One of us has been dripping.',
    review: { good: 'Never asked which of me was real.', bad: 'Sat on my towel.' },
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
    quote: 'Somebody told me to step on it. I never found out what it was. It’s flat now.',
    accept: ['I’ve warmed up the seat. I’m the seat.', 'I’ll pick you up. Then I’ll put you down again, in the car.'],
    reject: ['They told me to drive a hard bargain. I can’t get it to start.', 'That’s a small number. I’ve looked at it closely, and it’s still small.'],
    leave: 'Somebody told Mr Gloopkins to get lost. He’s looking for it on the map.',
    idle: [
      'I’ve got a supervisor. I’m carrying him. I’ll put him down when we get there.',
      'I’m holding your door on. It’s no trouble. I wasn’t using that arm.',
      'I’ve made a new friend today. It’s you. I was going to tell you later.',
      'I’m not allowed to hug the buses. The buses never complained.',
    ],
    says: {
      default: [
        'Shall I hug it?',
        'They told me to use my initiative. Is this it?',
        'My supervisor’s shut his eyes. He must really trust me.',
        'I was told to expect the unexpected. I’ve made it a sandwich.',
        'In an emergency, I’m supposed to break the glass. I’ve brought a glass.',
      ],
      police: 'I’ve done nothing wrong today. It took me all morning.',
      animal: 'It wants a cuddle. Everything does. Some of them hide it.',
      conflict: 'They told me to back off. I’ve taken the back off. Where do they want it?',
      route: 'They told me to take the next left. I’ve taken it. Where shall I put it?',
      mechanical: 'It’s only come loose. I’ll be a bolt.',
      traffic: 'I can go round, or over. I’ve been asked not to go through.',
      crime: 'I was told that crime doesn’t pay, so I’ve paid for it. Was that right?',
      conversation: 'I’m listening. I’ve put everything else down.',
    },
    saysAt: {
      'one-with-passenger': 'It can be with us. There’s room. I’m the room.',
      roadworks: 'The sign says ‘Men at Work’. That man isn’t. Shall I tell him?',
    },
    good: ['I helped! Did you see which bit was me?', 'That was us! I’d like to do it again, but slower.'],
    bad: ['I did exactly what I was told. I think that somebody told me wrong.', 'I’ve said sorry to everybody. I’ve said sorry to the road as well.'],
    cancelReason: 'Told to hold the line, and is still holding it',
    cancelNews: 'Taxi driver still holding the line',
    farewell: 'This is you. You’re here. I’ll let go when you’re ready.',
    review: { good: 'Said ‘bye’ to me. I’ve kept it.', bad: 'Asked me to let go. I’ve let go.' },
  },
];

export const ELDRITCH_DOSSIERS = {
  evelyn: {
    role: 'Driver, and also driver',
    about: 'She used to look after the staff at Unusual Affairs. When the tide comes in, she turns into something else. She wrote the form for it herself.',
    facts: [
      {
        title: 'The form',
        text: 'It’s called a Change of Details. There’s a box for your old details and a box for your new ones. She’s had to ask for a bigger second box.',
        says: 'They gave me a longer box. I’d wanted a wider one.',
      },
      {
        title: 'The third floor',
        text: 'She used to warn new people about the one on the third floor. After six o’clock, she was the one on the third floor.',
        says: 'Everybody was very nice about it. I’d told them to be.',
      },
      {
        title: 'Which way round',
        text: 'People think that Evelyn turns into the other one. It’s the other one who turns into Evelyn. She’s got used to the shoes.',
        says: 'Nobody’s ever asked me. There isn’t a box for it on the form.',
      },
    ],
  },
  shoggoth: {
    role: 'Driver, and seats',
    about: 'He’s big, he’s soft, and he does exactly as he’s told. People have learned to be careful what they tell him.',
    facts: [
      {
        title: 'His supervisor',
        text: 'He isn’t allowed to drive without a supervisor. The rules don’t say which of them has to hold the other one.',
        says: 'He’s very light. I can hold him and steer, and still wave to people.',
      },
      {
        title: 'The bow tie',
        text: 'They told him to come dressed as a taxi driver. He misheard, and came as a taxi. He was so good that two people got in.',
        says: 'I took them home. Then I put a bow tie on, so that people could tell.',
      },
      {
        title: 'His day off',
        text: 'He was made to hold up the roof of the cathedral. After seven hundred years somebody told him to take a break. He went for a walk, and it sank.',
        says: 'I go back when I can, and hold it up for an hour. Then they can have choir practice.',
      },
    ],
  },
} satisfies Record<string, Dossier>;
