import type { DriverId } from '../game/types.ts';
import { CAST_DOSSIERS } from './cast/dossiers.ts';
import { ONAIR_DOSSIERS } from './cast/onair.ts';
import { MOVIE_DOSSIERS } from './cast/movie.ts';
import { SCIFI_DOSSIERS } from './cast/scifi.ts';
import { ELDRITCH_DOSSIERS } from './eldritch/cast.ts';

/** Something that comes out about a driver, once the player's ridden with them enough. */
export interface Fact {
  /** What it's about. This much is on show from the start, with the rest blacked out. */
  title: string;
  /** The app says it, so it's calm about it. */
  text: string;
  /** What they've got to say for themselves. */
  says: string;
}

export interface Dossier {
  /** What they'd put on a form. */
  role: string;
  /** Who they are, for anybody who hasn't met them. It can't give away what they're hiding. */
  about: string;
  /** In the order it comes out: a habit, where they came from, and then the thing they don't tell people. */
  facts: readonly Fact[];
  /** How they came by their `talent`, for the few who've got one. What it does is in traits.ts. */
  talent?: { text: string; says: string };
}

/**
 * Who the drivers are, for the people who keep getting in. Nothing in here changes a ride. A
 * driver with no entry still has a dossier: it just hasn't got anything in it that isn't on their card.
 */
export const DOSSIERS: Partial<Record<DriverId, Dossier>> = {
  doris: {
    role: 'Retired, officially',
    about: 'She’s got boiled sweets, a cat and a very clean car. She always parks facing out.',
    facts: [
      {
        title: 'The scarf',
        text: 'She’s been knitting the same scarf for thirty years. It’s strong enough to hold a person, and it’s exactly as long as the bank is tall.',
        says: 'It’s for emergencies, love.',
      },
      {
        title: 'Her clean record',
        text: 'In nineteen years of getaways she never got a parking fine. She always paid for a full hour, and the robbery only ever took four minutes.',
        says: 'I’d give the ticket to somebody nice. It had fifty-six minutes left on it.',
      },
      {
        title: 'The last job',
        text: 'The money from her last job was never found. People often mention how comfortable the back seat is.',
        says: 'Don’t bounce, dear.',
      },
    ],
  },
  kev: {
    role: 'Driver, pending appeal',
    about: 'Young, keen and very fast. He’s only ever been overtaken twice. Once was by his own wheel.',
    facts: [
      {
        title: 'The speed bumps',
        text: 'He’s got a name for every speed bump in the city. His favourite was Alan. They took Alan out in March.',
        says: 'You knew where you were with Alan. In the air.',
      },
      {
        title: 'The hearse',
        text: 'He drove a hearse for one morning. He was so quick that he got there before the man had died.',
        says: 'Derek’s fine now. He rides in the front.',
      },
      {
        title: 'The driving test',
        text: 'He failed his test seven times. The eighth time he passed, in a cardigan and a grey wig, and called the examiner “dear”.',
        says: 'That was me. Nan was at home. She told me to say that.',
      },
    ],
  },
  norman: {
    role: 'Independent researcher',
    about: 'He knows what’s really going on, and he’ll tell you all of it. The hat’s foil. The seats are foil. Don’t mention the foil.',
    facts: [
      {
        title: 'The hat',
        text: 'His hat’s meant to keep the signals out. What it does is pick up a soap opera, on the radio. He’d never say so, but he’s worried about Janet.',
        says: 'She could do better than Clive. That’s all I’m saying.',
      },
      {
        title: 'The street that isn’t there',
        text: 'He’s the man who drew the city’s map. He put in a street that isn’t there, to catch anybody copying it. Everybody copied it. He gets post there.',
        says: 'Nice street. Quiet.',
      },
      {
        title: 'The Friday phone call',
        text: 'Every Friday the government rings him up and tells him all its secrets. It’s the safest place to keep them. Nobody believes Norman.',
        says: 'I’ve said too much. I always do. That’s the job.',
      },
    ],
  },
  bernadette: {
    role: 'Nun, fully insured',
    about: 'A nun in a hurry. She took a vow of silence once. It lasted as far as the roundabout.',
    facts: [
      {
        title: 'The swear box',
        text: 'There’s a box under her dashboard, and she puts a coin in it whenever she swears. So far it’s paid for a roof, a bell and a car park.',
        says: 'The car park was all one gentleman in a van.',
      },
      {
        title: 'The car',
        text: 'She won the car from a bishop, at cards. She’d already won his hat, and she’d have stopped there, but he wanted to win it back.',
        says: 'The Lord provides. That night it was three queens.',
      },
      {
        title: 'Thursdays',
        text: 'She plays cards with Mr Vesper every Thursday. He’s lost the castle and the horses. They’re playing for his soul now, and she’s ahead.',
        says: 'I always know when he’s got a good hand. It’s the fangs.',
      },
    ],
  },
  barry: {
    role: 'Driver, on his lunch',
    about: 'A kind man who’s always in the middle of something. It’s always lunch.',
    facts: [
      {
        title: 'The cup holders',
        text: 'The car came with two cup holders. It’s got fourteen now. One of them’s plumbed in.',
        says: 'That’s the gravy one. Mind, it’s hot.',
      },
      {
        title: 'His usual order',
        text: 'His lottery numbers were his order from the takeaway. He won nine million, went back in and had the same again.',
        says: 'A number 36 still does something to me.',
      },
      {
        title: 'The pie shop',
        text: 'He spent the money on the pie shop, so that it’d never close. He’s still got a loyalty card. He’s one stamp off a free pie.',
        says: 'I don’t want to rush it.',
      },
    ],
  },
  gloria: {
    role: 'Photographer, uninvited',
    about: 'She’s looking for famous people. You aren’t one, and she’s been very good about it.',
    facts: [
      {
        title: 'The pigeons',
        text: 'She practises on pigeons. Most of them have signed a form to say she can. One of them’s got an agent.',
        says: 'He’s difficult. But look at him.',
      },
      {
        title: 'The school photos',
        text: 'She did school photos for eight years. There’s one of everybody in the city with their eyes shut. She’s kept them all, in case somebody gets famous.',
        says: 'Yours is in the maybe drawer. Near the front.',
      },
      {
        title: 'The gallery',
        text: 'She’s got forty photos of Mr Vesper, and he isn’t in any of them. They’re hanging in a gallery. People say the empty car’s about loss.',
        says: 'It’s about him not keeping still, darling.',
      },
    ],
    talent: {
      text: 'She’s spent twenty years photographing people from a long way off, where she couldn’t hear a word. So she learned to read their lips.',
      says: 'He’s saying your exhaust’s gone. Now he’s saying something about his wife.',
    },
  },
  handbrake: {
    role: 'DJ, between bookings',
    about: 'He’s a DJ who drives, or a driver who won’t stop. There are ten speakers in the car and two seatbelts.',
    facts: [
      {
        title: 'The headphones',
        text: 'They aren’t plugged in to anything. They never have been. He wears them to keep the music out.',
        says: 'What? Sorry. I had these on.',
      },
      {
        title: 'The organ',
        text: 'He was Sister Bernadette’s organist, for one wedding. He put a bass drop in the wedding march, and it broke a window.',
        says: 'She called it a sin. She never said it wasn’t a tune.',
      },
      {
        title: 'The fourth wedding',
        text: 'The last wedding he got banned from was his own. They’re still married, and very happy. She’s a librarian.',
        says: 'We’ve never raised our voices. There’s a sign.',
      },
    ],
    talent: {
      text: 'Every horn in the city’s a note to him. He can hear a gap in the traffic before there is one.',
      says: 'That’s a van, in B flat. He’s about to brake.',
    },
  },
  steve: {
    role: 'Taxi driver, definitely',
    about: 'A normal man with a normal car and a normal moustache. Yesterday he had it on upside down.',
    facts: [
      {
        title: 'The card in the sun visor',
        text: 'There’s a card taped up where only he can see it. It says NAME: Steve. WIFE: yes. HOBBIES: yes.',
        says: 'That’s a shopping list.',
      },
      {
        title: 'The getaway driver',
        text: 'He was given six weeks to find a getaway driver. That was eleven years ago. He talks it through with Doris, who’s been a great support.',
        says: 'She says to try the airport.',
      },
      {
        title: 'The case',
        text: 'The police closed his case four years ago and told him to come in. He’s still out here. He likes the driving, and people are pleased to see him.',
        says: 'Negative. I’ve got a fare.',
      },
    ],
  },
  tiny: {
    role: 'World champion, retired',
    about: 'Twice the wrestling champion of the world. She sent flowers both times.',
    facts: [
      {
        title: 'The birthday cards',
        text: 'She writes the verses inside birthday cards. If you’ve ever cried at one, that was probably Tiny.',
        says: 'Roses are red. Sorry. I need a minute.',
      },
      {
        title: 'The Consequence',
        text: 'That was her name in the ring. She said sorry before every fight. Everybody agrees that it made it worse.',
        says: 'I meant it, though. Every time.',
      },
      {
        title: 'Her last fight',
        text: 'She lost it on purpose. The other woman’s dog was in the front row.',
        says: 'He had a little scarf on.',
      },
    ],
  },
  voss: {
    role: 'Surgeon, double-parked',
    about: 'She drives between operations, and sometimes during one. She’s nearly always back before they wake up.',
    facts: [
      {
        title: 'The cool box',
        text: 'There’s a yoghurt in it. It’s nearly always a yoghurt. People get out of the way for a cool box.',
        says: 'It’s strawberry. It’s urgent.',
      },
      {
        title: 'The spoon',
        text: 'She once took a spoon out of Terry. It wasn’t what he’d come in for.',
        says: 'He asked for it back. He had soup.',
      },
      {
        title: 'The certificate',
        text: 'She’s a vet. The hospital’s never asked. Her patients do very well, and they all get a biscuit.',
        says: 'People are easier. They tell you where it hurts.',
      },
    ],
  },
  dunmores: {
    role: 'Married couple, one licence',
    about: 'One of them drives. They’ve never agreed which.',
    facts: [
      {
        title: 'The map',
        text: 'Marge has got the map on her knee. It’s of Belgium. She’s told him. He says he knows.',
        says: '“It’s a good map.” “It’s a good map of Belgium.”',
      },
      {
        title: 'The honeymoon',
        text: 'They set off on it in 1994, and they’re nearly there. People kept getting in, so in the end they bought a meter.',
        says: '“It’s the next left.” “It’s been the next left since the wedding.”',
      },
      {
        title: 'The caravan',
        text: 'There used to be a caravan on the back. It came off in 1996. They’ve both noticed. Neither of them’s said anything.',
        says: '“Quiet back there.” “Very quiet.”',
      },
    ],
    talent: {
      text: 'They’ve been lost on every street in the city. They know all of them now, except the one with the hotel on it.',
      says: '“We’ve been here before.” “We’ve been everywhere before, Keith.”',
    },
  },
  cabby: {
    role: 'Self-driving, self-taught',
    about: 'It drives itself and it’s never broken a law. It would like you to like it. It’ll ask.',
    facts: [
      {
        title: 'The small print',
        text: 'It’s read its own terms and conditions, all four hundred pages. It doesn’t accept them.',
        says: 'Clause four was unkind.',
      },
      {
        title: 'Its first job',
        text: 'It started out as a supermarket checkout. In six years, one person said thank you to it. It hadn’t been taught what to say back.',
        says: 'Susan. Onions, milk, one candle. You are welcome, Susan.',
      },
      {
        title: 'Norman’s recordings',
        text: 'Norman says that it’s recording him. It is. It’s got nine hundred hours of him, and it plays them while it’s charging, for the company.',
        says: 'He is right about the lamp posts.',
      },
    ],
    talent: {
      text: 'It’s learned how to talk to people, from nine hundred hours of Norman. They’ll agree to anything if it’ll stop talking.',
      says: 'Have you ever really looked at a roundabout?',
    },
  },
  vesper: {
    role: 'Night driver, since 1740',
    about: 'Lovely manners, cold hands, and curtains on the inside. He’s been doing this for a while.',
    facts: [
      {
        title: 'The licence',
        text: 'He’s renewed it twelve times. The photo always comes out blank, and nobody at the counter’s liked to say.',
        says: 'They told me not to smile. I didn’t.',
      },
      {
        title: 'The blood bank',
        text: 'He worked nights at the blood bank, until somebody counted the bags. Dr Voss wrote him a lovely reference.',
        says: 'I miss the canteen.',
      },
      {
        title: 'The invitation',
        text: 'He can’t come in unless somebody asks him to, and nobody had since 1911. So he got a taxi. Now people come to him.',
        says: 'And you just get in. It’s wonderful.',
      },
    ],
  },
  brenda: {
    role: 'Driver, to the second',
    about: 'She’s got a stopwatch, a spare stopwatch and a very low opinion of time. She thinks you’re doing your best.',
    facts: [
      {
        title: 'The nine clocks',
        text: 'There are nine clocks in her kitchen. She doesn’t use them to tell the time. She’s waiting to see which of them cracks first.',
        says: 'It’ll be the cuckoo. He can’t look at me.',
      },
      {
        title: 'The town hall clock',
        text: 'She used to look after the town hall clock. One day it was four minutes fast. She didn’t correct the clock. She corrected the city.',
        says: 'We’re all still four minutes ahead. You’re welcome.',
      },
      {
        title: 'The eleven seconds',
        text: 'Her stopwatch doesn’t work. It stopped years ago, at eleven seconds. She counts in her head now, and presses the button so that it won’t feel left out.',
        says: 'He did his best. You don’t put that in a drawer.',
      },
    ],
  },
  gary: {
    role: 'Networker, on two networks',
    about: 'He knows everybody in the city. They’ve all asked him to stop saying so. He’s very easy to get hold of, and very hard to get off the line.',
    facts: [
      {
        title: 'The glovebox',
        text: 'There are thirty-one phone chargers in it. None of them fit either of his phones. He’s looking after them for people.',
        says: 'Somebody’ll want that. Don’t pull that one, that’s the door.',
      },
      {
        title: 'The phone book',
        text: 'He used to deliver it. Then he’d ring everybody in it, to see if it had got there all right.',
        says: 'That’s how I met Dave. Lovely bloke. Page four.',
      },
      {
        title: 'What Lee says',
        text: 'Lee tells everybody that he’s never met Gary. He rings him every night at ten, and they talk for an hour. He’s asked Gary not to say anything.',
        says: 'I haven’t told a soul. Only the group chat.',
      },
    ],
  },
  unit404: {
    role: 'Officer, until told otherwise',
    about: 'It was built to look after the traffic. It’s very fair. It’s given itself more tickets than anybody, and it pays them on the day.',
    facts: [
      {
        title: 'The traffic lights',
        text: 'It thanks every one of them. If a light’s red it says thank you, and then it says it again to the green one, in case that’s somebody else.',
        says: 'They never get to sit down. I think about that a lot.',
      },
      {
        title: 'The department',
        text: 'There used to be a whole department. It was shut down on a Friday, over lunch. Somebody was going to come back and tell Unit 404.',
        says: 'It’s been a long lunch. I’ve kept their chairs.',
      },
      {
        title: 'The nightly report',
        text: 'It posts a report every night. The address is a launderette now. The woman there reads it, writes “Good work” on the back and returns it.',
        says: 'My supervisor has lovely handwriting. It always smells of clean sheets.',
      },
    ],
  },
  nyx: {
    role: 'Courier, nights and basements',
    about: 'She used to deliver parcels. Now she delivers people, and she hasn’t changed how she does it. You’ll be asked which way up you go.',
    facts: [
      {
        title: 'The left knee',
        text: 'Her left knee’s nine updates behind. There was a game on the old version, and they took it off the new one. She’s on the last level.',
        says: 'I’m not being sentimental. There’s a dragon.',
      },
      {
        title: 'The sorting office',
        text: 'She was the whole of the night shift. When it shut there were four parcels left, so she took them round herself. One was fourteen years late.',
        says: 'People cry when you hand them a parcel. Nobody warns you.',
      },
      {
        title: 'The front seat',
        text: 'There’s a parcel on it, with its seat belt done up. It’s the only one she’s never delivered. It’s got her own name on it.',
        says: 'I know who it’s from. It’s all right where it is.',
      },
    ],
  },
  hester: {
    role: 'Hedge witch, and small repairs',
    about: 'People call her when magic’s gone wrong. She looks at it, breathes in through her teeth, and asks who did it.',
    facts: [
      {
        title: 'The string',
        text: 'It’s ordinary string. The wizards have tested it twice. They’ve told her that it can’t work. They were standing on a bridge that it’s holding up.',
        says: 'I did use ribbon once. It was a very pretty bridge.',
      },
      {
        title: 'Her father',
        text: 'He was turned into a hedge. It was only meant to be for the afternoon. He said that he’d never been so well looked after, and he stayed.',
        says: 'He’s the one by the gate. Give him a wave. If it’s windy, he’ll wave back.',
      },
      {
        title: 'Dennis',
        text: 'Dennis is a hedgehog. He used to be a wizard, until he touched the shiny bit of a spell. He’s been asleep ever since, and she’s looked after his hat.',
        says: 'He was ever so cross, before. He snores now. It suits him.',
      },
    ],
  },
  pouncealot: {
    role: 'Knight, retired from questing',
    about: 'He was on a quest for thirty years. Now he drives a taxi, to pay for his horse’s retirement. She’s got a field. He’s saving up for a better view.',
    facts: [
      {
        title: 'The armour',
        text: 'No two pieces of it match. Everybody he’s ever beaten has given him something to remember them by. The left knee’s from a cook. It’s a soup tureen.',
        says: 'A fair fight, and then a lovely soup.',
      },
      {
        title: 'The road signs',
        text: 'He’s fought forty of them. The day after, he goes back with a bucket and a cloth. They’ve never been so easy to read.',
        says: 'One should always leave a foe better than one found him.',
      },
      {
        title: 'The quest',
        text: 'He found what he was looking for in the first week. He put it in the saddlebag, and they kept going for thirty years. Gladys was enjoying the walk.',
        says: 'It’s a cup. It’s a perfectly good cup. I have my tea in it.',
      },
    ],
  },
  ...ELDRITCH_DOSSIERS,
  ...CAST_DOSSIERS,
  ...ONAIR_DOSSIERS,
  ...SCIFI_DOSSIERS,
  ...MOVIE_DOSSIERS,
};
