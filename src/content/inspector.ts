import type { CityId, Encounter, PerkId, SceneId } from '../game/types.ts';

/**
 * Inspector Yesterday, who's after the player for a permit. It was sent in next year, turned down last year, and
 * it's waiting for an office that hasn't been built. He's the same man in every city, with the same badge and the
 * same moustache, and he comes in something different in each. When he turns up, and who can lose him, is in
 * `src/game/chase.ts`.
 *
 * He's a mechanical civil servant, and he's never cross. He's following up. Everything he says is a form he could
 * be reading from, and time's the only thing he's ever got wrong.
 */

export interface Incarnation {
  /** What he comes in, and both of them on their way somewhere. */
  vehicle: string;
  scene: SceneId;
  /** The upgrade that's from this city. There are three of them, and Eldritch City hasn't got one. */
  perk?: PerkId;
  /** For the home screen, once he's caught them. */
  blurb: string;
  quote: string;
  /** Fair warning, before the clock starts. `again` is for somebody he's caught before, wherever that was, or who lost him yesterday. */
  notice: { first: string; again: string };
  /** What's in the mirror as the car sets off. */
  behind: string;
  /** How he loses them, when he does. `now` is what he's doing about it for as long as they're still in the car. */
  away: { text: string; now: string; news: string };
}

export const INSPECTOR = {
  id: 'inspector',
  name: 'Inspector Yesterday',
  rank: 'Temporal Vehicle Compliance Inspector, Third Class',
  cities: {
    normal: {
      vehicle: 'The Pursuit Cabinet',
      scene: 'inspectorCabinet',
      perk: 'unofficialPen',
      blurb: 'He drives a filing cabinet, from the top drawer. Everybody he’s ever stopped is in the other two.',
      quote: 'I’m not chasing you. I’m following up.',
      notice: {
        first: 'There’s a notice on your front door. An inspector will be following you on this journey. It’s about a permit.',
        again: 'There’s another notice on your front door. It’s the same inspector and the same permit. He hopes that you’re well.',
      },
      behind: 'There’s a filing cabinet behind you. It’s indicating.',
      away: { text: 'He’s stopped to give a skip a parking ticket. {driver} hasn’t. You’ve lost him.', now: 'He’s giving a skip a parking ticket', news: 'Skip gets ticket, taxi gets away' },
    },
    future: {
      vehicle: 'The Walk-In Office',
      scene: 'inspectorOffice',
      perk: 'filingDevice',
      blurb: 'An office with legs. He works at the desk in the middle of it, and it’s open until he’s caught somebody.',
      quote: 'Kindly remain where you were.',
      notice: {
        first: 'There’s a notice on all of your screens. An inspector will be following you on this journey, on foot. They’re large feet.',
        again: 'There’s a notice on all of your screens. It’s the same inspector. He’d like you to know that he’s kept your place.',
      },
      behind: 'There’s an office behind you. It’s walking.',
      away: { text: 'He’s stopped to ask a vending machine for its papers. {driver} hasn’t. You’ve lost him.', now: 'He’s inspecting a vending machine', news: 'Vending machine asked for its papers' },
    },
    fantasy: {
      vehicle: 'The Authorised Dragon',
      scene: 'inspectorDragon',
      perk: 'rubberStamp',
      blurb: 'It’s brass, it runs on coal, and it’s insured. It doesn’t breathe fire. It breathes forms.',
      quote: 'It isn’t a hoard. It’s an archive.',
      notice: {
        first: 'A herald’s read you a notice. An inspector will be following you on this journey, by dragon. It’s about a permit.',
        again: 'A herald’s read you a notice. It’s the same inspector. He’s asked for you by name, and then by hat size.',
      },
      behind: 'There’s a dragon behind you. It’s wearing its number plates.',
      away: { text: 'He’s landed to move some ducks along. {driver} hasn’t stopped. You’ve lost him.', now: 'He’s moving some ducks along', news: 'Dragon moves ducks along' },
    },
    eldritch: {
      vehicle: 'The Compliance Bell',
      scene: 'inspectorSuit',
      blurb: 'It’s a diving bell on wheels, from the Abyssal Compliance Division. He’s inspected the bottom of the sea. The sea hadn’t got a permit.',
      quote: 'I’ve been to the bottom of this. It’s damp.',
      notice: {
        first: 'There’s a notice in your bath. An inspector will be following you on this journey. It’s about a permit. The notice is waterproof.',
        again: 'There’s another notice in your bath. It’s the same inspector. He’s made a note of how warm the water was.',
      },
      behind: 'There’s a diving bell behind you. It’s using its foghorn, but quietly.',
      away: { text: 'The inspector’s stopped, to ask a puddle how deep it is. {driver} hasn’t stopped. You’ve lost him.', now: 'He’s asking a puddle how deep it is', news: 'Puddle asked how deep it is' },
    },
  } as Record<CityId, Incarnation>,
} as const;

/** What he says when it isn't the first time, wherever that was. It takes the place of the setup. */
export const AGAIN: Record<CityId, string> = {
  normal: '“Further to our last,” says the man in the filing cabinet. It’s still the permit.',
  future: 'The office sits down in front of you. “Welcome back.” You’ve got the same number.',
  fantasy: 'The dragon’s back, with your file. It’s got a ribbon on it now. “Where were we?”',
  eldritch: 'A foghorn says your name, and gets it right. “Thank you for holding,” says the diving bell. You weren’t.',
};

const MISTAKE = 'His mistake';

export const INSPECTIONS: readonly Encounter[] = [
  {
    id: INSPECTOR.id,
    title: INSPECTOR.name,
    tags: ['police', 'conversation'],
    saysAs: ['police'],
    scene: INSPECTOR.cities.normal.scene,
    press: { section: 'Politics', shows: 'The inspector' },
    chases: true,
    setup: 'A filing cabinet pulls you over. Your permit was turned down before you asked for it.',
    choices: [
      { label: 'Let {driver} explain' },
      { label: 'Pay to have it looked into', cost: 30, costLabel: 'Handling fee', mod: 2 },
    ],
    outcomes: {
      disaster: {
        text: 'He’s got to file the taxi. It goes under T, and then under C. You get it back when he’s done V, for vehicle.',
        news: 'Taxi filed under T, then C, then V',
        minutes: 16,
      },
      rough: { text: 'There’s a form for not having the form. He reads it to you. Then he does the notes.', news: 'Man reads form to passenger', minutes: 14 },
      fine: {
        text: 'You ask to see his permit. It ran out in 1908. He fines himself, and you’re the witness. Witnesses get paid.',
        news: 'Inspector fines himself, pays witness',
        money: 50,
        label: MISTAKE,
      },
      brilliant: {
        text: 'He shows you which stamp means no. It’s the other one. You’re approved. He pays you for the trouble, and he’s got to clear the road for you.',
        news: 'Inspector approves taxi by mistake',
        minutes: -5,
        money: 75,
        label: MISTAKE,
      },
    },
    variants: [
      {
        when: 'future',
        scene: INSPECTOR.cities.future.scene,
        setup: 'An office sits down in front of you. Your permit’s here. It’s from next year.',
        outcomes: {
          disaster: { text: 'You take a number. It’s a very long number. They’re starting from the other end.', news: 'Passenger given very long number', minutes: 16 },
          rough: {
            text: 'He scans you, and then he scans the taxi. You don’t match. It takes him a while to agree that you wouldn’t.',
            news: 'Passenger doesn’t match taxi',
            minutes: 14,
          },
          fine: {
            text: 'If the permit’s from next year, so’s the offence. He can’t stop you until then. He pays you for the wait.',
            news: 'Offence put off until next year',
            money: 50,
            label: MISTAKE,
          },
          brilliant: {
            text: '“Then I haven’t stopped you yet,” he says. He gives you the time back, and something for your trouble. The office holds up the traffic.',
            news: 'Office gives passenger time back',
            minutes: -5,
            money: 75,
            label: MISTAKE,
          },
        },
      },
      {
        when: 'fantasy',
        scene: INSPECTOR.cities.fantasy.scene,
        setup: 'A dragon lands. It’s about your permit. The office for it isn’t built yet. They’ll wait.',
        outcomes: {
          disaster: { text: 'The dragon breathes on you. It’s forms. You sign the ones that you can reach. It breathes in again.', news: 'Dragon breathes forms on taxi', minutes: 16 },
          rough: { text: 'You wait for the office with him. They lay the first stone. There’s a speech, and then there’s a second stone.', news: 'First stone laid for permit office', minutes: 14 },
          fine: {
            text: 'You ask if the dragon’s got a permit. He looks at it for a long time. He pays the fine himself. It hasn’t got pockets.',
            news: 'Dragon found to have no permit',
            money: 50,
            label: MISTAKE,
          },
          brilliant: {
            text: 'You ask where the office is going. He looks at the plans. He’s parked in it. You’re seen at once, he pays you, and the dragon clears the road.',
            news: 'Dragon parked in permit office',
            minutes: -5,
            money: 75,
            label: MISTAKE,
          },
        },
      },
      {
        when: 'eldritch',
        scene: INSPECTOR.cities.eldritch.scene,
        setup: 'A diving bell pulls you over. Your permit’s run out. It ran out in a place that nobody’s found yet.',
        outcomes: {
          disaster: { text: 'The taxi has to be looked at under pressure. He lowers it into the sea. He lowers it a bit more. He asks if you can feel it yet.', news: 'Taxi looked at under pressure', minutes: 16 },
          rough: {
            text: 'The form’s so waterproof that the ink runs off it. He tries all of his pens in order, and then in the other order.',
            news: 'Ink runs off waterproof form',
            minutes: 14,
          },
          fine: {
            text: 'You ask who turned you down. It’s somebody older than paper, and he can’t read the signature. He’s got to pay you until he can.',
            news: 'Signature on permit older than paper',
            money: 50,
            label: MISTAKE,
          },
          brilliant: {
            text: 'You ask if anybody’s looked in that place. He goes and looks, and there’s your permit. You get costs, and a foghorn to clear the road.',
            news: 'Permit found where nobody had looked',
            minutes: -5,
            money: 75,
            label: MISTAKE,
          },
        },
      },
    ],
  },
];
