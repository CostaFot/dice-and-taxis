import type { Driver, DriverId, Trait } from '../../game/types.ts';
import type { Dossier } from '../dossiers.ts';
import { she } from './pronouns.ts';

/** The first of the Movie pack. Who they are is in `docs/cast.md`. */

export const MOVIE_TRAITS: readonly Trait[] = [
  /* Val Headfirst */
  { id: 'bigFinish', name: 'Big finish', blurb: 'Rolls three dice. Over 12, the car catches fire, and the next roll is one die.', keepsAll: true, overheats: 12 },
  { id: 'stuntFee', name: 'Stunt fee', blurb: 'You get ƒ10 every time the car catches fire. Somebody was filming.', fireFee: { money: 10, label: 'Stunt fee' } },
];

export const MOVIE: readonly Driver[] = [
  // Calm about every fall, and very careful with small things.
  {
    id: 'val',
    name: 'Val Headfirst',
    short: 'Val',
    pronouns: she,
    stars: 2,
    traits: ['bigFinish'],
    hidden: 'stuntFee',
    price: 1.05,
    willing: 0.85,
    stubborn: 2,
    patience: 3,
    cancels: 0.04,
    car: '#FF6B1A',
    dice: '#2F6BD8',
    quote: 'I’ve gone through most kinds of window. Yours winds down, which is nice.',
    accept: ['Hop in. Don’t worry, I’m a professional.', 'Lovely. Seatbelt on, and tuck your chin in.'],
    reject: ['No, thank you. I’d need a crash mat for an offer like that.', 'That offer’s come off a roof without a rope. I’m leaving it there.'],
    leave: 'Val Headfirst has gone. She left by the window.',
    idle: [
      'I’ve just had a yoghurt. Goggles, gloves, the lot. No injuries.',
      'I retired twice. Neither of them took.',
      'I check my mirrors three times. Everything else can look after itself.',
      'I once did a car chase with a cold. I’m very proud of that one.',
    ],
    says: {
      default: [
        'Stay loose. You break less if you stay loose.',
        'I know this one. You tuck and you roll.',
        'This is where somebody usually shouts ‘cut’.',
        'Hang on. I’ll pop my goggles on.',
        'Big smile. There might be a camera.',
      ],
      traffic: 'In a film, I’d go over the top of all this.',
      route: 'I know a way. It’s got a ramp.',
      police: 'It’s a stunt car, officer. It’s meant to look like that.',
      crowd: 'Don’t wave at them. They’ll want me to do the door.',
      animal: 'Careful of the little fella. Goggles on.',
      mechanical: 'That bit’s meant to fall off. It is now, anyway.',
      conversation: 'Go ahead. I’ve got all the time in the world until the next roof.',
    },
    good: ['First take! I never get it on the first take.', 'Nobody got hurt. I nearly didn’t recognise it.'],
    bad: ['That’s fine. I’m trained to land like that.', 'We’ll go again. We can’t, but it’s nice to say it.'],
    cancelReason: 'Something on my sleeve was still smoking',
    cancelNews: 'Driver stops to put out sleeve',
    farewell: 'Out you get. Remember to roll when you land.',
    review: { good: 'Didn’t scream once. I’d put you in a film.', bad: 'Very tense in the back. You’d have broken something.' },
  },
];

export const MOVIE_DOSSIERS = {
  val: {
    role: 'Stunt double, retired twice',
    about: 'Calm, cheerful and very careful with a yoghurt. Has been thrown through most kinds of window.',
    facts: [
      {
        title: 'The goggles',
        text: 'They aren’t really for safety. She’s short-sighted, and they’re her glasses. She takes them off to go through a window.',
        says: 'I don’t need to see a window. It’s a big window.',
      },
      {
        title: 'Her fans',
        text: 'Nobody recognises her in the street, unless she’s on fire. Then they all want a photo.',
        says: 'Oh, now you know me.',
      },
      {
        title: 'The cereal box',
        text: 'Her first fall was off the garden shed, when she was seven. Her dad gave her ten out of ten, on the back of a cereal box. She still has it.',
        says: 'I’ve been trying for another ten ever since.',
      },
    ],
  },
} satisfies Partial<Record<DriverId, Dossier>>;
