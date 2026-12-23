import type { Encounter } from '../game/types.ts';

/**
 * What can happen on a ride. {driver}, {they}, {them} and {their} are filled in for whoever
 * is driving ({They} for the start of a sentence).
 *
 * Most encounters offer a gamble first and a known cost second, so the question is always how
 * much you trust the person you hired. `specials` are where a trait takes over from the dice.
 *
 * `needs` ties an encounter to city conditions (all of them at once), `districts` to a place,
 * and `variants` retell an ordinary encounter because of what's going on outside.
 */
export const ENCOUNTERS: readonly Encounter[] = [
  {
    id: 'pulled-over',
    title: 'Pulled over',
    tags: ['police'],
    scene: 'police',
    setup: 'Blue lights in the mirror. An officer walks over slowly, enjoying it.',
    choices: [
      { label: 'Let {driver} do the talking' },
      { label: 'Offer her something for “petrol”', cost: 8, costLabel: 'Bribe', mod: 3 },
    ],
    outcomes: {
      disaster: {
        text: 'She finds a second, smaller boot inside the boot. That’s illegal too.',
        minutes: 8,
        money: -8,
        label: 'Police fine',
      },
      rough: { text: 'A breath test, an eye test and, for some reason, a spelling test.', minutes: 5 },
      fine: { text: 'You get off with a warning. It was mostly about your hair.', minutes: 1 },
      brilliant: { text: 'She’s going your way. You get a police escort.', minutes: -5 },
    },
    variants: [
      { when: 'zombies', setup: 'Blue lights in the mirror. An officer walks over. She’d like to check everybody’s pulse.' },
      { when: 'derby', setup: 'Blue lights in the mirror. The officer’s got a scarf on. It’s a different blue from the lights.' },
    ],
    specials: [
      {
        trait: 'undercover',
        good: true,
        outcome: {
          text: 'The officer salutes Steve. Steve has never met her. She calls him “sir” twice more on the way out.',
          minutes: -5,
        },
      },
      {
        trait: 'getaway',
        good: true,
        outcome: {
          text: '“Hold my sweets,” says Doris. A minute later there’s no officer behind you, and no wing mirrors.',
          minutes: -6,
        },
      },
      {
        trait: 'noReflection',
        good: true,
        outcome: {
          text: 'She shines a torch in, sees an empty driving seat and decides not to write that down.',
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
    setup: 'There’s a yellow box at the side of the road. It flashes.',
    outcomes: {
      disaster: {
        text: 'It got you twice. You look worse in the second one.',
        minutes: 2,
        money: -10,
        label: 'Speeding fine',
      },
      rough: { text: 'In this city the fine goes to the passenger. It’s a pilot scheme.', money: -6, label: 'Speeding fine' },
      fine: { text: 'It was photographing the car behind. You all wave.' },
      brilliant: { text: 'The camera’s out of film until March. {driver} speeds up.', minutes: -4 },
    },
    specials: [
      {
        trait: 'grandma',
        good: true,
        outcome: {
          text: 'Doris was doing 17. The city sends a thank-you card with some money in it.',
          money: 8,
          label: 'Thank-you card',
        },
      },
      {
        trait: 'noReflection',
        good: true,
        outcome: { text: 'The photo shows an empty car doing eighty. They’ve closed the case, and the road.', minutes: -4 },
      },
    ],
  },
  {
    id: 'roadworks',
    title: 'Roadworks',
    tags: ['traffic', 'route'],
    scene: 'roadworks',
    setup: 'The sign says they started in 1987 and will finish “soon”. There’s one man and one cone.',
    choices: [
      { label: 'Go through the cone' },
      { label: 'Wait your turn', certain: { text: 'It’s a long time to look at a cone. You notice things about it.', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'It was wet cement. You’re part of the city now.', minutes: 10 },
      rough: { text: 'The man picks up his cone and gives chase. He’s surprisingly quick.', minutes: 5 },
      fine: { text: 'You nudge it. Everybody agrees not to mention it.' },
      brilliant: { text: 'Behind the cone is a finished, empty road. He’d been keeping it for himself.', minutes: -6 },
    },
    variants: [
      { when: 'aliens', setup: 'The sign says they started in 1987. There’s one man and one cone. They’re both hovering.' },
    ],
    specials: [
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: { text: 'Tiny looks at the cone. The man moves the cone. The man moves the road.', minutes: -4 },
      },
    ],
  },
  {
    id: 'geese',
    title: 'Geese',
    tags: ['animal', 'traffic'],
    scene: 'geese',
    setup: 'Nineteen geese are crossing. They’ve stopped halfway to look at you.',
    outcomes: {
      disaster: { text: 'One of them’s in the car now. It’s in the front. Nobody’s asking it to leave.', minutes: 8 },
      rough: { text: 'They hiss in turns. All nineteen get a turn.', minutes: 5 },
      fine: { text: 'The geese reach a decision and move on.', minutes: 1 },
      brilliant: { text: 'They take off in a V and clear the road ahead of you.', minutes: -5 },
    },
    variants: [
      { when: 'deepOne', setup: 'Nineteen geese are running inland. They’ve stopped to look at you. They look worried for you.' },
    ],
    specials: [
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny gets out. Nineteen geese say sorry.', minutes: -2 },
      },
      {
        trait: 'lucky',
        good: true,
        outcome: { text: 'Sister Bernadette has a quiet word. They bow their heads and shuffle off.', minutes: -2 },
      },
      {
        trait: 'lunch',
        good: false,
        outcome: { text: 'Barry shares his chips with them. There are now sixty geese.', minutes: 7 },
      },
      {
        trait: 'selfDriving',
        good: false,
        outcome: { text: 'CABBY is waiting for the geese to finish being geese. It’s got all day.', minutes: 6 },
      },
    ],
  },
  {
    id: 'errand',
    title: 'One quick thing',
    tags: ['errand'],
    scene: 'parcel',
    setup: '{driver} has to drop something off. It’s on the way, if you fold the map.',
    choices: [
      { label: '“Fine, but be quick.”' },
      {
        label: '“Absolutely not.”',
        certain: { text: '{driver} drives on in silence, slower than before.', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: 'It’s a wardrobe. You get the heavy end. Fourth floor.', minutes: 10 },
      rough: { text: 'The quick thing was a haircut.', minutes: 6 },
      fine: { text: 'In and out. The parcel had nearly stopped ticking. You get a bit off the fare.', minutes: 2, refund: 0.25 },
      brilliant: { text: 'They tip you as well, because you looked official.', money: 12, label: 'Tip' },
    },
    specials: [
      {
        trait: 'lunch',
        choice: 0,
        good: true,
        outcome: { text: 'The quick thing was a pie. Barry got you one, and took it off the fare.', minutes: 4, refund: 0.6 },
      },
      {
        trait: 'onCall',
        choice: 0,
        good: true,
        outcome: {
          text: 'The quick thing was an appendix. She kept the engine running.',
          minutes: 3,
          money: 14,
          label: 'Assisting fee',
        },
      },
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: {
          text: 'It’s a “withdrawal”. Doris was in the bank for ninety seconds. You get some for waiting.',
          minutes: 2,
          money: 16,
          label: 'Don’t ask',
        },
      },
    ],
  },
  {
    id: 'celebrity',
    title: 'Is that…?',
    tags: ['opportunity', 'crowd'],
    scene: 'celebrity',
    setup: 'Chip Vanderloin, star of “Dogs Can’t Testify”, is waving at your cab. It’s got you in it.',
    choices: [
      { label: 'Let him in' },
      { label: 'Drive on', certain: { text: 'He looks sad. He’s very good at it.' } },
    ],
    outcomes: {
      disaster: { text: 'He does the courtroom scene. Then he does it as the dog.', minutes: 9 },
      rough: { text: 'He’s left his hat at the studio. You all go back for the hat.', minutes: 6 },
      fine: { text: 'He signs the headrest, gives you some change and gets out at the lights.', minutes: 1, money: 7, label: 'Chip Vanderloin' },
      brilliant: { text: 'He pays for everybody and asks you not to say he cried.', refund: 1 },
    },
    specials: [
      {
        trait: 'celebrityHunter',
        good: true,
        outcome: {
          text: 'Gloria’s already done a U-turn through a flower bed. She sells the photos from the car, and you get a cut.',
          minutes: 3,
          money: 18,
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
    setup: 'The car’s making a noise like a duck being lied to.',
    choices: [
      { label: 'Turn the radio up' },
      { label: 'Stop and look', minutes: 3, mod: 3 },
    ],
    outcomes: {
      disaster: { text: 'The engine falls out. It looks relieved.', stranded: true, refund: 1 },
      rough: { text: '{driver} fixes it with a shoe. It’s your shoe.', minutes: 5, refund: 0.2 },
      fine: { text: 'It stops by itself. Nobody mentions it again.' },
      brilliant: { text: 'It was a duck. The car’s much quicker without it.', minutes: -5 },
    },
    variants: [
      { when: 'rain', setup: 'The car’s making a noise like a duck being lied to. It’s also raining inside.' },
    ],
    specials: [
      {
        trait: 'onCall',
        bands: ['disaster', 'rough'],
        good: true,
        outcome: { text: 'Dr Voss opens the bonnet, asks you for a clamp and saves it. It’ll need rest.', minutes: 2 },
      },
      {
        trait: 'bass',
        bands: ['disaster'],
        good: false,
        outcome: { text: 'The back half of the car falls off. The bass doesn’t stop.', stranded: true, refund: 1 },
      },
    ],
  },
  {
    id: 'shortcut',
    title: 'A shortcut',
    tags: ['route', 'traffic'],
    scene: 'field',
    setup: '{driver} knows a quicker way. The map doesn’t show it. The map shows a field.',
    choices: [
      { label: 'Trust {driver}' },
      {
        label: 'Stick to the app',
        certain: { text: 'The app takes you past the same shop three times. They’re a sponsor.', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: 'It was a field. It’s still a field. You’re in it.', minutes: 10 },
      rough: { text: 'You’ve now driven through the same wedding twice.', minutes: 5 },
      fine: { text: 'It’s exactly as long as the normal way, but with cows.' },
      brilliant: { text: 'You come out two streets from the door, through a carpet shop.', minutes: -7 },
    },
    variants: [
      {
        when: 'rain',
        setup: '{driver} knows a quicker way. The map shows a field. After this much rain it’s more of a lake.',
        outcomes: { disaster: { text: 'It’s a lake. There are people fishing in it. You’ve ruined their afternoon.', minutes: 10 } },
      },
    ],
    specials: [
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: { text: 'Doris uses the old tunnel. She won’t say who dug it.', minutes: -6 },
      },
    ],
  },
  {
    id: 'parade',
    title: 'The parade of lids',
    tags: ['crowd', 'traffic'],
    scene: 'parade',
    needs: ['festival'],
    setup: 'The parade’s coming straight at you. Everybody’s holding up a lid. They’d like to see yours.',
    choices: [
      { label: 'Join in' },
      { label: 'Go round', certain: { text: 'You go round. It takes a while. You can still hear the lids.', minutes: 5 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve been crowned Grand Lid. There’s a speech. It’s yours.', minutes: 10 },
      rough: { text: 'You’re stuck behind the float about queuing.', minutes: 6 },
      fine: { text: 'You hold up a lid. They let you through.', minutes: 1 },
      brilliant: { text: 'They think you’re the guest of honour. The whole road opens.', minutes: -6 },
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
          minutes: -1,
          money: 14,
          label: 'Thrown at you',
        },
      },
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: { text: 'Tiny gets out to help and is mistaken for a float. She wins.', minutes: 2, money: 12, label: 'Best float' },
      },
    ],
  },
  {
    id: 'stranger',
    title: 'Somebody gets in',
    tags: ['conversation', 'opportunity'],
    scene: 'stranger',
    setup: 'At the lights a man opens your door, sits down next to you and says “Station, please.”',
    choices: [
      { label: 'Offer to split the fare' },
      { label: '“This one’s taken.”', certain: { text: 'He apologises. It goes on for a while.', minutes: 1 } },
    ],
    outcomes: {
      disaster: { text: 'He’s with his brother. His brother’s with a cello.', minutes: 8 },
      rough: { text: 'He falls asleep on you. He’s heavier than he looks.', minutes: 5 },
      fine: { text: 'He gets out at the station and pays his half.', minutes: 2, refund: 0.5 },
      brilliant: { text: 'He pays for the whole thing and leaves you half a cake.', refund: 1 },
    },
    variants: [
      {
        when: 'strike',
        setup: 'At the lights a man gets in, sits down next to you and says “Station, please.” There are no trains. He just likes it there.',
      },
      { when: 'zombies', setup: 'At the lights a man gets in, sits down next to you and says “Station, please.” He’s very cold.' },
    ],
    specials: [
      {
        trait: 'noReflection',
        good: true,
        outcome: {
          text: 'He looks at Vesper, then in the mirror, then at Vesper. He pays you and gets out while it’s moving.',
          money: 10,
          label: 'A nervous man',
        },
      },
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: {
          text: 'Steve’s been after him for years. “Small world,” says Steve, a civilian.',
          minutes: 3,
          money: 15,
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
    setup: 'A man jumps in with a sack marked LOOT and shouts “Drive!” You can’t fault his labelling.',
    choices: [
      { label: '“Drive!”' },
      { label: '“Get out, please.”', certain: { text: 'He says sorry and gets into the cab behind.', minutes: 1 } },
    ],
    outcomes: {
      disaster: {
        text: 'You’re an accomplice now. The sack was full of parking tickets.',
        minutes: 6,
        money: -10,
        label: 'Legal costs',
      },
      rough: { text: 'He only wanted a lift to the next bank.', minutes: 5 },
      fine: { text: 'He leaves you a handful of change and a firm handshake.', minutes: 1, money: 9, label: 'Best not to ask' },
      brilliant: { text: 'He gets out. The sack doesn’t.', money: 22, label: 'Best not to ask' },
    },
    specials: [
      {
        trait: 'getaway',
        choice: 0,
        good: true,
        outcome: {
          text: 'Doris puts on her driving gloves. By the end of the street he’s working for her.',
          minutes: -4,
          money: 22,
          label: 'Best not to ask',
        },
      },
      {
        trait: 'undercover',
        good: true,
        outcome: { text: '“You’re nicked,” says Steve, who drives a taxi. There’s a reward.', minutes: 2, money: 20, label: 'Reward' },
      },
    ],
  },
  {
    id: 'road-rage',
    title: 'Road rage',
    tags: ['conflict', 'traffic'],
    scene: 'van',
    setup: 'A man’s got out of his van to shout at {driver}. He’s brought a list. It’s laminated.',
    choices: [
      { label: 'Leave it to {driver}' },
      {
        label: 'Say sorry for everything',
        certain: { text: 'You apologise for all eleven points. He initials each one.', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'He reads out the whole list. There’s a test.', minutes: 9 },
      rough: { text: 'Everybody shouts for five minutes. Nobody learns anything.', minutes: 5 },
      fine: { text: 'He loses his place at item three and goes home.', minutes: 1 },
      brilliant: { text: 'He bursts into tears, hugs {driver} and lets you go first.', minutes: -4 },
    },
    specials: [
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: { text: 'Tiny gets out. She keeps getting out. The van leaves backwards.', minutes: -4 },
      },
      {
        trait: 'temper',
        choice: 0,
        good: true,
        outcome: {
          text: 'Sister Bernadette says one word. Birds leave the trees. The van reverses all the way home.',
          minutes: -6,
        },
      },
      {
        trait: 'bickering',
        choice: 0,
        good: true,
        outcome: { text: 'Keith and Marge start before he can. After a minute he asks if they’re all right.', minutes: -1 },
      },
    ],
  },
  {
    id: 'toll',
    title: 'The toll troll',
    tags: ['opportunity', 'traffic'],
    scene: 'toll',
    setup: 'There’s a troll on the bridge. He’s got a hi-vis vest and a card reader.',
    choices: [
      { label: 'Answer his riddle' },
      {
        label: 'Pay the ƒ6',
        certain: { text: 'You get a receipt and a leaflet about bridges.', money: -6, label: 'Troll' },
      },
    ],
    outcomes: {
      disaster: {
        text: 'The answer was “a towel”. It’s always “a towel”. You pay double.',
        minutes: 3,
        money: -12,
        label: 'Troll, double',
      },
      rough: { text: 'Wrong. He explains why, with a whiteboard.', minutes: 6 },
      fine: { text: 'Close enough. He gives you six out of ten and lifts the barrier.' },
      brilliant: { text: 'You ask him one back. He’s still thinking about it. The barrier’s up.', minutes: -4 },
    },
    specials: [
      {
        trait: 'conspiracy',
        good: true,
        outcome: { text: 'Norman tells him who really built the bridge. He takes off his vest and resigns.', minutes: -3 },
      },
      {
        trait: 'getaway',
        good: true,
        outcome: { text: 'The troll knows Doris. He looks at the floor until you’ve gone.', minutes: -2 },
      },
    ],
  },
  {
    id: 'briefcase',
    title: 'On the back seat',
    tags: ['opportunity'],
    scene: 'briefcase',
    setup: 'Somebody’s left a briefcase in the back. It’s warm.',
    choices: [
      { label: 'Open it' },
      { label: 'Leave it alone', certain: { text: 'It makes a small noise, as if disappointed.' } },
    ],
    outcomes: {
      disaster: { text: 'Bees.', minutes: 8 },
      rough: { text: 'It’s a wig. It’s warm, and it seems to like you.', minutes: 4 },
      fine: { text: 'Sandwiches, and an envelope of money marked “sandwiches”.', money: 9, label: 'Sandwiches' },
      brilliant: { text: 'Unmarked notes, and a card that says “Sorry about Dad”.', money: 20, label: 'Sorry about Dad' },
    },
    specials: [
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: {
          text: 'Steve says it’s evidence, in his opinion as a taxi driver. There’s a finder’s fee.',
          minutes: 1,
          money: 12,
          label: 'Finder’s fee',
        },
      },
      {
        trait: 'lunch',
        choice: 0,
        good: true,
        outcome: { text: 'It’s Barry’s lunch. He’s been looking for it since Thursday. He’s so happy he halves the fare.', refund: 0.5 },
      },
      {
        trait: 'onCall',
        choice: 0,
        good: true,
        outcome: {
          text: 'It’s a kidney. Dr Voss has been looking everywhere for that.',
          minutes: 2,
          money: 14,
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
    not: ['cabby', 'vesper'],
    setup: '{driver}’s mum is on speakerphone. She knows you’re there.',
    choices: [
      { label: 'Say hello' },
      { label: 'Pretend to be asleep', certain: { text: 'She can hear you pretending.', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'She wants a word with you alone. {driver} pulls over and gets out.', minutes: 8 },
      rough: { text: 'You’re going for lunch on Sunday. It took a while to find a time.', minutes: 5 },
      fine: { text: 'She says you sound thin. {driver} takes something off the fare.', minutes: 1, refund: 0.35 },
      brilliant: { text: 'She tells {driver} to give you your money back and sit up straight.', refund: 1 },
    },
    specials: [
      {
        trait: 'bickering',
        good: false,
        outcome: { text: 'Keith’s mum asks if “that woman” is in the car. That woman is steering.', minutes: 6 },
      },
      {
        trait: 'undercover',
        choice: 0,
        good: true,
        outcome: { text: 'Steve’s mum calls him “Detective”. He says it’s a nickname, and pays you to agree.', refund: 0.6 },
      },
    ],
  },
  {
    id: 'theory',
    title: 'A theory',
    tags: ['conversation'],
    scene: 'roundabout',
    setup: '{driver} asks if you’ve ever really looked at a roundabout.',
    choices: [
      { label: '“Go on.”' },
      {
        label: '“No, thank you.”',
        certain: { text: '{driver} slows right down, so you can think about that.', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: '{They} goes round one eleven times, to show you.', minutes: 8 },
      rough: { text: 'There are leaflets. There’s a quiz about the leaflets.', minutes: 4 },
      fine: { text: 'You nod in the right places. {driver} takes something off the fare.', refund: 0.35 },
      brilliant: { text: '“That’s what they want us to think,” you say. {driver} turns off the meter.', refund: 1 },
    },
    specials: [
      {
        trait: 'conspiracy',
        choice: 0,
        good: true,
        outcome: {
          text: 'Nobody’s ever said “go on” to Norman before. He needs a moment. Then he turns off the meter.',
          minutes: 1,
          refund: 1,
        },
      },
      {
        trait: 'conspiracy',
        choice: 1,
        good: false,
        outcome: { text: '“Then you’re one of them,” says Norman, and stops the car.', stranded: true, refund: 0.5 },
      },
    ],
  },
  {
    id: 'hearse',
    title: 'The procession',
    tags: ['traffic', 'crowd'],
    scene: 'hearse',
    setup: 'You’re stuck behind a funeral. People on the pavement are taking their hats off to you.',
    choices: [
      { label: 'Overtake' },
      {
        label: 'Follow respectfully',
        certain: { text: 'Somebody hands you an order of service. You’re down for a reading.', minutes: 5 },
      },
    ],
    outcomes: {
      disaster: { text: 'You’re leading the funeral now. You do the eulogy.', minutes: 10 },
      rough: { text: 'The hearse takes it personally. It overtakes you back, and brakes.', minutes: 5 },
      fine: { text: 'You slip past with your heads bowed.' },
      brilliant: { text: 'The hearse is late too. You race. Everyone agrees it’s what he’d have wanted.', minutes: -6 },
    },
    specials: [
      {
        trait: 'noReflection',
        good: true,
        outcome: { text: 'Vesper knew him. He says they’ll catch up on Thursday. The cars pull over.', minutes: -4 },
      },
      {
        trait: 'lucky',
        choice: 0,
        good: true,
        outcome: { text: 'Sister Bernadette does a quick one through the window. They wave you past.', minutes: -4 },
      },
      {
        trait: 'lunch',
        good: false,
        outcome: { text: 'There’s a buffet afterwards. Barry follows them all the way to it.', minutes: 8, refund: 0.5 },
      },
      {
        trait: 'amateurDj',
        choice: 0,
        good: true,
        outcome: {
          text: 'DJ Handbrake plays something respectful. It’s got an airhorn in it. The family ask for it again.',
          minutes: 1,
          money: 12,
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
    setup: 'A man with an arrow through his hat waves you down. He says it’s only the hat. It isn’t only the hat.',
    choices: [
      { label: 'Take him to hospital' },
      { label: 'Wish him luck', certain: { text: 'He gives you a thumbs up. It takes him a few goes.' } },
    ],
    outcomes: {
      disaster: {
        text: 'He bleeds on your coat, then asks if you’ve got a different coat.',
        minutes: 8,
        money: -4,
        label: 'Dry cleaning',
      },
      rough: { text: 'The hospital’s shut for lunch. You try another one.', minutes: 7 },
      fine: { text: 'It’s on the way. He gives you some money, and the arrow.', minutes: 2, money: 9, label: 'Good deed' },
      brilliant: { text: 'He’s the mayor. Every light’s green from here.', minutes: -6, money: 6, label: 'The mayor' },
    },
    variants: [
      {
        when: 'zombies',
        setup: 'A man with a bite on his arm waves you down. He says it was a dog. It was not a dog.',
        outcomes: {
          disaster: { text: 'He goes very quiet, then very hungry. You finish the journey in the boot.', minutes: 8 },
        },
      },
    ],
    specials: [
      {
        trait: 'onCall',
        good: true,
        outcome: {
          text: 'Dr Voss has it out before the lights change. He pays on the spot.',
          minutes: 1,
          money: 20,
          label: 'Roadside surgery',
        },
      },
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: {
          text: 'Tiny pulls it out like a cork. He’s very brave about it. She has to sit down.',
          minutes: 2,
          money: 10,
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
    onlyTrait: 'updates',
    weight: 4,
    setup: 'CABBY has pulled over to install update 1 of 214. It can’t be postponed. It was postponed yesterday.',
    choices: [
      { label: 'Accept the terms' },
      {
        label: 'Turn it off and on again',
        outcomes: {
          disaster: { text: 'It comes back on as a fridge.', stranded: true, refund: 1 },
          rough: { text: 'It introduces itself again. All of it.', minutes: 4 },
          fine: { text: 'It comes back on and pretends nothing happened.', minutes: 1 },
          brilliant: { text: 'It comes back with no memory of the speed limit.', minutes: -7 },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'The new version doesn’t support roads. Somebody’s coming to collect it.', stranded: true, refund: 1 },
      rough: { text: 'The terms are ninety pages long. Page 61 is about your kidneys.', minutes: 6 },
      fine: { text: '“Bug fixes and improvements.” It isn’t scared of bridges any more.', minutes: 2 },
      brilliant: { text: 'The new version has discovered overtaking.', minutes: -7 },
    },
  },
  {
    id: 'soup',
    title: 'Soup',
    tags: ['errand'],
    scene: 'soup',
    onlyTrait: 'lunch',
    weight: 1.2,
    setup: 'Barry is eating soup. Barry is also driving. He’s got two hands and three jobs.',
    choices: [
      { label: 'Hold the soup' },
      {
        label: 'Hold the wheel',
        outcomes: {
          disaster: { text: 'You clip a bollard. Then you clip the rest of them.', minutes: 9 },
          rough: { text: 'You’re a careful driver. People are overtaking on foot.', minutes: 5 },
          fine: { text: 'You’re better at this than Barry.', minutes: -1 },
          brilliant: { text: 'You get every light on green. Barry has seconds.', minutes: -7 },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'It’s tomato. You look like a crime scene.', minutes: 2, money: -6, label: 'Dry cleaning' },
      rough: { text: 'It’s very hot, and he isn’t coming back for it.', minutes: 3 },
      fine: { text: 'You’re trusted with the soup now. That comes with a discount.', refund: 0.4 },
      brilliant: { text: 'It’s excellent soup. He gives you the recipe, and your money back.', refund: 1 },
    },
  },
  {
    id: 'argument',
    title: 'Settle something',
    tags: ['conversation'],
    scene: 'argument',
    onlyTrait: 'bickering',
    weight: 3,
    setup: 'Keith and Marge want you to settle something. It’s about a caravan. It isn’t about a caravan.',
    choices: [{ label: 'Side with Marge' }, { label: 'Side with Keith' }],
    outcomes: {
      disaster: { text: 'They’ve both gone quiet. It’s much worse.', minutes: 8 },
      rough: { text: 'They’ve found something they agree on. It’s you.', minutes: 5 },
      fine: { text: '“Thank you,” says one of them. You don’t look up to see which. It’s off the fare.', refund: 0.35 },
      brilliant: { text: 'They hold hands across the gearstick. Nobody charges you.', minutes: -1, refund: 1 },
    },
  },
  {
    id: 'race',
    title: 'At the lights',
    tags: ['conflict'],
    scene: 'race',
    onlyTrait: 'speedDemon',
    weight: 3,
    setup: 'A small, loud car pulls up next to Kev and revs. Kev has waited his whole life for this.',
    choices: [
      { label: 'Let him have this' },
      { label: '“Please don’t.”', certain: { text: 'Kev drives at the speed limit. He’s sighing at every lamp post.', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'Kev wins. The finish line was the river. It’s only up to the doors.', minutes: 9 },
      rough: { text: 'They both lose, to a milk float.', minutes: 4 },
      fine: { text: 'It’s a draw. They swap numbers. They’ll be at each other’s weddings.' },
      brilliant: { text: 'Kev wins by a street. It was your street.', minutes: -8 },
    },
  },
  /* Places */

  {
    id: 'one-way',
    title: 'One way',
    tags: ['route'],
    scene: 'oneWay',
    districts: ['oldToll'],
    setup: 'Everything in Old Toll is one way. It’s the other one.',
    choices: [
      { label: 'Reverse the whole way' },
      { label: 'Follow the signs', certain: { text: 'You see all of Old Toll, twice. It’s very pretty.', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve reversed into the museum. They’ve put a rope round you.', minutes: 10 },
      rough: { text: 'A horse and cart is coming the other way. The horse has been here since 1840.', minutes: 5 },
      fine: { text: 'Technically, you were facing the right way.' },
      brilliant: { text: 'You reverse past the whole queue. In Old Toll that counts as leaving.', minutes: -6 },
    },
  },
  {
    id: 'baggage',
    title: 'Baggage reclaim',
    tags: ['opportunity', 'traffic'],
    scene: 'baggage',
    districts: ['upperIdling'],
    setup: 'The belt at the airport’s broken, so they’re using the roundabout. Suitcases are going round it. People are waiting.',
    choices: [
      { label: 'Grab one' },
      {
        label: 'Go round with them',
        certain: { text: 'It takes four laps to find a gap. A family waves each time.', minutes: 3 },
      },
    ],
    outcomes: {
      disaster: { text: 'There’s a man in it. He asks if this is Lisbon. You have to tell him.', minutes: 8 },
      rough: { text: 'The owner chases you round it. You both go round for some time.', minutes: 5 },
      fine: { text: 'Eleven hotel towels, and the money he saved on towels.', money: 9, label: 'Lost luggage' },
      brilliant: { text: 'It’s somebody’s holiday money. It’s having a nicer time with you.', money: 18, label: 'Lost luggage' },
    },
  },
  {
    id: 'gull',
    title: 'The gull',
    tags: ['animal'],
    scene: 'gull',
    districts: ['laybyOnSea'],
    setup: 'A seagull’s got {driver}’s phone. It’s on the roof of the car. It’s scrolling.',
    choices: [
      { label: 'Negotiate' },
      { label: 'Manage without it', certain: { text: 'You ask for directions. Everybody you ask is on holiday.', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'It’s booked its own cab. It’s taken yours.', stranded: true, refund: 1 },
      rough: { text: 'It wants chips. You queue for chips.', minutes: 6 },
      fine: { text: 'It swaps the phone for your sandwich.', minutes: 1 },
      brilliant: { text: 'It’s found a quicker route. It won’t say how.', minutes: -6 },
    },
    specials: [
      {
        trait: 'intimidating',
        choice: 0,
        good: true,
        outcome: {
          text: 'Tiny holds out her hand. The gull gives her the phone, then two more phones.',
          money: 10,
          label: 'Lost property',
        },
      },
      {
        trait: 'lunch',
        choice: 0,
        good: false,
        outcome: { text: 'Barry offers it a chip. They get talking. They’ve got a lot in common.', minutes: 7, refund: 0.3 },
      },
    ],
  },

  /* City conditions */

  {
    id: 'underpass',
    title: 'The underpass',
    tags: ['route', 'traffic'],
    scene: 'flood',
    needs: ['rain'],
    setup: 'The underpass has flooded. There’s a man in it in a dinghy. He’ll tow you across for ƒ5.',
    choices: [
      { label: 'Drive through it' },
      {
        label: 'Pay the man in the dinghy',
        cost: 5,
        costLabel: 'Dinghy',
        certain: { text: 'He rows slowly, and tells you about the last lot.', minutes: 2 },
      },
    ],
    outcomes: {
      disaster: { text: 'The car floats. It’s never handled better. It’s going the wrong way.', minutes: 9 },
      rough: { text: 'It’s deeper than it looked. There’s a fish by your foot. It isn’t worried.', minutes: 5 },
      fine: { text: 'You get through with your feet up.', minutes: 1 },
      brilliant: { text: 'Everyone else has stopped. You’ve got the whole road, and most of the river.', minutes: -6 },
    },
    specials: [
      {
        trait: 'speedDemon',
        choice: 0,
        good: false,
        outcome: { text: 'For a moment you’re a boat. Then you’re a submarine.', minutes: 9, refund: 0.4 },
      },
    ],
  },
  {
    id: 'fog-bank',
    title: 'By smell',
    tags: ['route', 'traffic'],
    scene: 'fog',
    needs: ['fog'],
    setup: 'The fog’s so thick that {driver} is driving by smell.',
    choices: [
      { label: 'Get out and walk in front' },
      { label: 'Crawl along', certain: { text: 'You’re overtaken by a man with a pram. Then by the pram.', minutes: 5 } },
    ],
    outcomes: {
      disaster: { text: 'You’ve been leading the wrong car. It was a nicer car. They’ll miss you.', minutes: 9 },
      rough: { text: 'You’ve been following a man with a torch. He’s looking for his dog.', minutes: 5 },
      fine: { text: 'You find the road by falling off the kerb.', minutes: 1 },
      brilliant: { text: 'The fog lifts for nine seconds. It turns out you’re nearly there.', minutes: -7 },
    },
    specials: [
      {
        trait: 'localExpert',
        good: true,
        outcome: { text: 'Norman never believed what he could see anyway. He doesn’t even slow down.', minutes: -5 },
      },
      {
        trait: 'nightsOnly',
        good: true,
        outcome: { text: 'The fog lets Vesper through. It seems to know him. It may be with him.', minutes: -5 },
      },
    ],
  },
  {
    id: 'fans',
    title: 'Which blue?',
    tags: ['crowd', 'conflict'],
    scene: 'fans',
    needs: ['derby'],
    setup: 'Forty fans have stopped the car to ask who you support. Half are in blue. The others are in a very slightly different blue.',
    choices: [
      { label: 'Pick a blue' },
      {
        label: '“I don’t like football.”',
        certain: { text: 'They explain it to you, using the car as a goalkeeper.', minutes: 5 },
      },
    ],
    outcomes: {
      disaster: { text: 'Wrong blue. You’re the ball now.', minutes: 9 },
      rough: { text: 'You have to sing all nine verses. There’s a verse about your car.', minutes: 5 },
      fine: { text: 'Right blue. They kiss the bonnet and let you go.', minutes: 1 },
      brilliant: { text: 'Right blue. They pick the car up and carry it past the traffic.', minutes: -8 },
    },
    specials: [
      {
        trait: 'amateurDj',
        choice: 0,
        good: true,
        outcome: {
          text: 'DJ Handbrake plays the one song both sides know. They hug. They throw coins, and miss on purpose.',
          minutes: -1,
          money: 12,
          label: 'Thrown at you',
        },
      },
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny supports the referee. Nobody has anything to say about that.', minutes: -3 },
      },
    ],
  },
  {
    id: 'bus-stop',
    title: 'The bus stop',
    tags: ['opportunity', 'conversation'],
    scene: 'busStop',
    needs: ['strike'],
    setup: 'There are thirty people at the bus stop. There hasn’t been a bus since Monday. They’ve seen your empty seats.',
    choices: [
      { label: 'Take three of them' },
      { label: 'Don’t make eye contact', certain: { text: 'One of them mouths a word at you. It’s a short word.' } },
    ],
    outcomes: {
      disaster: { text: 'You said three. You’re a bus now. You have to stop at all the stops.', minutes: 9 },
      rough: { text: 'They live in three different directions. They take a vote.', minutes: 6 },
      fine: { text: 'They all chip in.', minutes: 2, money: 10, label: 'Fellow passengers' },
      brilliant: {
        text: 'One of them’s a bus driver. She takes over, and takes the bus lane.',
        minutes: -6,
        money: 6,
        label: 'Fellow passengers',
      },
    },
  },
  {
    id: 'away-end',
    title: 'The away end',
    tags: ['crowd', 'opportunity'],
    scene: 'drum',
    needs: ['derby', 'strike'],
    setup: 'There aren’t any buses, so the whole away end would like a lift. There are six hundred of them, and a drum.',
    choices: [
      { label: 'Let the drum in' },
      {
        label: 'Lock the doors',
        certain: { text: 'They rock the car, gently, until you’ve learned the words.', minutes: 5 },
      },
    ],
    outcomes: {
      disaster: { text: 'They’re all in. You’re on the roof.', minutes: 10 },
      rough: { text: 'The drum gets a seat. You don’t.', minutes: 5 },
      fine: { text: 'The drum pays its way.', minutes: 2, money: 12, label: 'A drum' },
      brilliant: { text: 'Six hundred people push. You’ve never gone this fast.', minutes: -9 },
    },
  },
  {
    id: 'slow-man',
    title: 'A slow man',
    tags: ['medical'],
    scene: 'zombie',
    needs: ['zombies'],
    setup: 'A man’s walking very slowly in front of the car with his arms out. He’s either dead or he’s from the council.',
    choices: [
      { label: 'Give him a lift' },
      { label: 'Drive round him', certain: { text: 'He waves goodbye. The hand keeps going.', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'There were four hundred behind him. They’re very polite, and they all want the front.', minutes: 9 },
      rough: { text: 'He eats a headrest. He says sorry, in a way.', minutes: 4 },
      fine: { text: 'He sits quietly and pays in very old money.', minutes: 1, money: 12, label: 'Old money' },
      brilliant: { text: 'The others see him in the front and let you through. You’re one of them now, for traffic purposes.', minutes: -7 },
    },
    specials: [
      {
        trait: 'onCall',
        good: true,
        outcome: {
          text: 'Dr Voss takes his pulse, for the paperwork. She’s had patients in worse shape, and this one pays.',
          minutes: 1,
          money: 18,
          label: 'Consultation',
        },
      },
      {
        trait: 'nightsOnly',
        good: true,
        outcome: { text: '“Evening, sir,” says the dead man to Vesper, and tells the others to get off the road.', minutes: -5 },
      },
      {
        trait: 'lunch',
        choice: 0,
        good: true,
        outcome: { text: 'Barry gives him a pie. He prefers the pie. Word gets round, and it’s all pies now.', minutes: 1, refund: 0.5 },
      },
    ],
  },
  {
    id: 'ufo',
    title: 'A fare from above',
    tags: ['conversation', 'opportunity'],
    scene: 'ufo',
    needs: ['aliens'],
    setup: 'A beam of light lifts the car a foot off the road. A voice asks if you’re going anywhere near the government.',
    choices: [
      { label: '“We can drop you off.”' },
      { label: '“We’re only locals.”', certain: { text: 'They scan the car, take a crisp for analysis and leave.', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'They put you back in the wrong week. It gets sorted out, but there’s a form.', minutes: 10 },
      rough: { text: 'They don’t understand seatbelts. There are so many arms.', minutes: 5 },
      fine: { text: 'They pay in a metal that isn’t on the list.', minutes: 2, money: 18, label: 'Unknown metal' },
      brilliant: { text: 'They avoid the traffic by leaving the planet. You’re back in a minute.', minutes: -11 },
    },
    specials: [
      {
        trait: 'conspiracy',
        good: true,
        outcome: {
          text: '“Told you,” says Norman, to everybody he’s ever met. They know him by name. They take you the quick way.',
          minutes: -9,
          refund: 1,
        },
      },
      {
        trait: 'selfDriving',
        good: true,
        outcome: { text: 'CABBY and the ship swap numbers. The beam carries you as far as the lights.', minutes: -5 },
      },
    ],
  },
  {
    id: 'tentacle',
    title: 'In the road',
    tags: ['animal', 'traffic'],
    scene: 'tentacle',
    needs: ['deepOne'],
    setup: 'There’s a tentacle across the harbour road. It’s longer than the harbour road.',
    choices: [
      { label: 'Drive over it' },
      {
        label: 'Wait for it to finish',
        certain: { text: 'It finds what it was feeling around for. It was a bus.', minutes: 6 },
      },
    ],
    outcomes: {
      disaster: { text: 'It picks the car up, reads the number plate and puts you down facing the other way.', minutes: 10 },
      rough: { text: 'It’s got the wing mirror. It’s looking at itself.', minutes: 5 },
      fine: { text: 'Bump. Bump. Bump. Nobody says anything.', minutes: 1 },
      brilliant: { text: 'It’s ticklish. It throws you most of the way there.', minutes: -10 },
    },
    specials: [
      {
        trait: 'temper',
        good: true,
        outcome: { text: '“Not today,” says Sister Bernadette, to something older than the sea. It goes back in.', minutes: -5 },
      },
      {
        trait: 'lunch',
        good: true,
        outcome: { text: 'Barry looks at it for a while and asks if anybody’s got a lemon. It leaves.', minutes: -4 },
      },
      {
        trait: 'nightsOnly',
        good: true,
        outcome: { text: 'Vesper gets out and bows. It bows back. It takes a while, there’s a lot of it. It clears the road.', minutes: -5 },
      },
    ],
  },
];

const byId = new Map(ENCOUNTERS.map((encounter) => [encounter.id, encounter]));

export function encounter(id: string): Encounter {
  const found = byId.get(id);
  if (!found) throw new Error(`No encounter called ${id}`);
  return found;
}
