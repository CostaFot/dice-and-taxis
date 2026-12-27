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
  normal: '“Further to our last,” says the man in the filing cabinet. It’s the same permit as before.',
  future: 'The office sits down in front of you. “Welcome back,” says the inspector. It’s still your permit.',
  fantasy: 'The dragon’s back. The inspector’s tied a ribbon round your file. “Now, where were we?”',
  eldritch: 'A foghorn says your name. “It’s still the permit,” says the diving bell. “Thank you for holding.”',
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
    setup: 'A filing cabinet pulls you over. The man in it says your permit’s been refused. You haven’t applied yet.',
    choices: [
      { label: 'Let {driver} explain' },
      { label: 'Pay to have it looked into', cost: 30, costLabel: 'Handling fee', mod: 2 },
    ],
    outcomes: {
      disaster: {
        text: 'He files the taxi as evidence. He tries T for taxi, C for cab and V for vehicle. You’re sat in it all along.',
        news: 'Taxi filed under T, then C, then V',
        minutes: 16,
      },
      rough: { text: 'There’s a form for having no permit. He has to read you all of it before you can go. Then the small print.', news: 'Man reads form to passenger', minutes: 14 },
      fine: {
        text: 'You ask to see his own permit. It ran out in 1908. He has to fine himself, and the fine goes to you.',
        news: 'Inspector fines himself, pays witness',
        money: 50,
        label: MISTAKE,
      },
      brilliant: {
        text: 'He picks up the wrong stamp, and approves your permit. He pays you for the bother, and clears the road for you.',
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
        setup: 'A walking office sits down in front of you. Your permit’s been refused. You’re going to apply next year.',
        outcomes: {
          disaster: { text: 'You have to take a number before he’ll see you. It’s very long, and he’s counting up from one.', news: 'Passenger given very long number', minutes: 16 },
          rough: {
            text: 'He scans you, and then the taxi. He expects you to match. It takes him a long time to accept that you don’t.',
            news: 'Passenger doesn’t match taxi',
            minutes: 14,
          },
          fine: {
            text: 'If you don’t apply until next year, he can’t stop you until then. He lets you go, and pays for your time.',
            news: 'Offence put off until next year',
            money: 50,
            label: MISTAKE,
          },
          brilliant: {
            text: '“So I haven’t stopped you yet,” he says. He gives you time and money back, and the office holds up the traffic.',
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
        setup: 'A brass dragon lands. You need a permit from an office that hasn’t been built. Its rider’s happy to wait.',
        outcomes: {
          disaster: { text: 'The dragon breathes forms all over you. You have to sign every one. Then it takes another breath.', news: 'Dragon breathes forms on taxi', minutes: 16 },
          rough: { text: 'He makes you wait while they build the office. There’s a first stone, a long speech, and then a second stone.', news: 'First stone laid for permit office', minutes: 14 },
          fine: {
            text: 'You ask if the dragon’s got a permit. It hasn’t. He fines it, and pays you himself, as it hasn’t got pockets.',
            news: 'Dragon found to have no permit',
            money: 50,
            label: MISTAKE,
          },
          brilliant: {
            text: 'You ask where they’ll build it. He checks. His dragon’s parked there. He fines himself, pays you, and clears the road.',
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
        setup: 'A diving bell pulls you over. Your permit’s run out. It came from a place that nobody’s found yet.',
        outcomes: {
          disaster: { text: 'He has to inspect the taxi under pressure. He lowers it into the sea, and keeps lowering until you can feel it.', news: 'Taxi looked at under pressure', minutes: 16 },
          rough: {
            text: 'The form’s so waterproof that ink won’t stay on it. He tries every pen he’s got, and then tries them all again.',
            news: 'Ink runs off waterproof form',
            minutes: 14,
          },
          fine: {
            text: 'You ask who refused you. The signature’s older than paper. He has to pay you while he tries to read it.',
            news: 'Signature on permit older than paper',
            money: 50,
            label: MISTAKE,
          },
          brilliant: {
            text: 'You ask if anybody’s looked for the place. He finds it, with your permit in it. He pays you, and foghorns the road clear.',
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
