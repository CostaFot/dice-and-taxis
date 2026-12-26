import type { Driver, DriverId, Encounter, Form, Power, Trait } from '../../game/types.ts';
import type { Dossier } from '../dossiers.ts';
import { she } from './pronouns.ts';

/**
 * Two streamers and two singers, who all drive taxis as well. Costa's brother asked for them. Who they are is in
 * `docs/cast.md`. The streamers' donations are a gauge like anybody else's, and the singing is in `src/game/singing.ts`.
 */

export const ONAIR_TRAITS: readonly Trait[] = [
  /* Tattie Jackett */
  { id: 'feelGood', name: 'Feel-good stream', short: 'Feel-good', blurb: 'A good roll brings a donation. At 3, her next roll gets 3 added.' },
  {
    id: 'thankYous',
    name: 'Thanks everybody',
    short: 'Thank-yous',
    blurb: 'Adds 2 to conversations and crowds.',
    mods: { conversation: 2, crowd: 2 },
  },
  { id: 'goesWithAnything', name: 'Goes with anything', blurb: 'Adds 1 to every roll. She’s a potato.', when: { always: 1 } },

  /* Misty Overcast */
  { id: 'sympathyVote', name: 'Sympathy vote', short: 'Sympathy', blurb: 'A bad stop brings a donation. At 2, her next roll gets 2 added and can’t be a disaster.' },
  { id: 'expectsTheWorst', name: 'Expects the worst', short: 'Gloomy', blurb: 'Takes 1 off the roll after a good one.', when: { afterGood: -1 } },
  { id: 'toldYouSo', name: 'Told you so', blurb: 'Adds 2 when something’s going on in the city.', when: { happening: 2 } },

  /* Lyra Limelight */
  { id: 'goodEar', name: 'Good ear', blurb: 'Adds 3 to car trouble and 2 to conversations. She can hear what’s wrong.', mods: { mechanical: 3, conversation: 2 } },
  { id: 'perfectionist', name: 'Perfectionist', blurb: 'Drives 10% slower. She redoes bits.', drive: 1.1 },
  {
    id: 'straightThrough',
    name: 'Straight through',
    blurb: 'Two in five arguments and crimes miss.',
    avoids: { chance: 0.4, tags: ['conflict', 'crime'], text: 'Something was about to happen to {driver}. It went straight through her.' },
  },

  /* Viola Tantrum */
  { id: 'keyChange', name: 'Key change', blurb: 'Adds −1 to 3. She decides in the middle.', whim: [-1, 0, 1, 3] },
  {
    id: 'makesAScene',
    name: 'Makes a scene',
    blurb: 'Crowds and arguments turn up twice as often. Adds 2 to both.',
    weights: { crowd: 2, conflict: 2 },
    mods: { crowd: 2, conflict: 2 },
  },
  {
    id: 'understudy',
    name: 'Understudy',
    blurb: 'Takes the first disaster of a ride for her.',
    saves: { text: 'Viola sends the understudy on. It’s Viola, in a hat. It’s a very good hat, and nobody’s hurt.', news: 'Understudy goes on, in a hat' },
  },
];

export const ONAIR_FORMS: readonly Form[] = [
  // Tattie. Everybody's having a lovely time, and then they all chip in.
  { id: 'onAir', trait: 'feelGood', name: 'On air', does: 'A good roll brings a donation. The goal’s 3.' },
  {
    id: 'goalReached',
    trait: 'feelGood',
    name: 'Goal reached',
    does: 'Adds 3 to the next roll. That uses up all of them.',
    when: { always: 3 },
    spends: true,
    says: 'That’s the goal! Thank you, Chat! This next one’s for you!',
    report: { still: 'Chat reached its goal, and Tattie is still thanking everybody.', was: 'Chat reached its goal on the way. Tattie thanked them all by name.' },
  },

  // Misty. It has to go wrong a bit first.
  { id: 'overcast', trait: 'sympathyVote', name: 'Overcast', does: 'A bad stop brings a donation. The sun comes out at 2.' },
  {
    id: 'sunnySpell',
    trait: 'sympathyVote',
    name: 'Sunny spell',
    does: 'Adds 2 to the next roll, which can’t be a disaster. That uses up all of them.',
    when: { always: 2 },
    softens: true,
    spends: true,
    says: 'Everybody’s being nice to me. I don’t know where to look.',
    report: { still: 'The sun has come out for Misty. She’s asking whose it is.', was: 'Misty had a sunny spell on the way. She’d said that it wouldn’t last.' },
  },
];

export const ONAIR_POWERS = {
  tattie: {
    meter: {
      id: 'donations',
      name: 'Donations',
      about: 'Her mum always sends the first two.',
      most: 3,
      start: 2,
      better: 'up',
      adds: { good: 1 },
      keeps: true,
      forms: [
        { from: 0, form: 'onAir' },
        { from: 3, form: 'goalReached' },
      ],
    },
    moves: [],
  },
  misty: {
    meter: {
      id: 'sympathy',
      name: 'Donations',
      about: 'Chat always sends the first one early. They know how this goes.',
      most: 2,
      start: 1,
      better: 'up',
      adds: { bad: 1 },
      // Nobody has to roll anything for her to feel sorry for herself.
      undiced: true,
      keeps: true,
      forms: [
        { from: 0, form: 'overcast' },
        { from: 2, form: 'sunnySpell' },
      ],
    },
    moves: [],
  },
} satisfies Partial<Record<DriverId, Power>>;

export const ONAIR: readonly Driver[] = [
  // A potato with a stream. She looks after Chat as if they'd all come round for tea.
  {
    id: 'tattie',
    name: 'Tattie Jackett',
    short: 'Tattie',
    pronouns: she,
    stars: 2,
    traits: ['feelGood', 'thankYous'],
    hidden: 'goesWithAnything',
    price: 1,
    willing: 0.9,
    stubborn: 2,
    patience: 4,
    cancels: 0.03,
    car: '#A9DCE0',
    dice: '#E7C99A',
    quote: 'I’m live, I’m driving, and I’m a potato. Chat’s so proud of me.',
    accept: ['Yes! Chat, we’ve got a guest! Everybody look nice.', 'In you get! Mind the jacket. It’s foil, and it’s still hot.'],
    reject: ['Chat had a vote, and Chat said no. Chat said it ever so kindly.', 'I can’t for that. But thank you for asking! Thank you so much for asking!'],
    leave: 'Tattie has said goodbye to everybody, one at a time, and gone.',
    idle: [
      'One eye’s on the road, one’s on Chat and one’s on you. Potatoes get extra.',
      'My mum’s watching. She donates every time, and I give it back on Sunday.',
      'The jacket’s only for work. At home I’m just a potato.',
      'I was at the back of a cupboard for a year. That’s when I got my hair.',
    ],
    says: {
      default: [
        'Ooh, something’s happening! Thank you, whoever’s doing it!',
        'Everybody wave! I don’t know what it is. It’s never too early to wave.',
        'Chat wants to know if it’s friendly. So do I. Shall we ask it?',
        'Let’s all be nice to it, and see what it does.',
      ],
      police: 'Chat, sit up straight. It’s the police, and they look very smart.',
      animal: 'Hello, you! Chat, look at that face! It’s looking at yours!',
      crowd: 'Look, it’s Chat! They’ve got legs!',
      conflict: 'Somebody’s having a bad day. Chat, send them a heart.',
      medical: 'Chat, is anybody a doctor? Is anybody’s mum a doctor?',
      mechanical: 'The car’s making a new noise! Well done, car! What is it?',
    },
    saysAt: {
      'speed-camera': 'Another camera! Hello! Are you live as well?',
      'chip-van': 'Hello! What lovely chips! I don’t know any of them.',
    },
    good: ['Chat’s clapping! You can’t hear it. It’s mostly typing.', 'We did it! I’m going to thank everybody. Get comfortable.'],
    bad: ['Well, nobody got mashed. That’s how I look at it.', 'Oh dear. Chat’s gone to put the kettle on for you.'],
    cancelReason: 'Still thanking everybody from yesterday',
    cancelNews: 'Driver still thanking everybody',
    farewell: 'This is you! Chat wants to wave, so I’ll do it for them.',
    review: { good: 'They waved at Chat. Chat’s still talking about it.', bad: 'Very quiet. Chat’s a bit worried about them.' },
  },

  // The weather forecast, if it took things personally. Nothing's wrong with her that an audience can't fix.
  {
    id: 'misty',
    name: 'Misty Overcast',
    short: 'Misty',
    pronouns: she,
    stars: 1,
    traits: ['sympathyVote', 'expectsTheWorst'],
    hidden: 'toldYouSo',
    price: 1,
    willing: 0.9,
    stubborn: 2.5,
    patience: 3,
    cancels: 0.09,
    car: '#703F79',
    dice: '#F7C948',
    quote: 'Today’s outlook is bad, with a good chance of me telling you about it.',
    accept: ['Fine. Get in. It’ll go wrong, and I’ll want a witness.', 'Yes. Don’t get your hopes up. I’ve left mine at home.'],
    reject: ['For that? Chat, are you seeing this? They’re all seeing this.', 'No. I’d have said no to a good one as well.'],
    leave: 'Misty has gone. She says that you probably didn’t notice.',
    idle: [
      'There’s some light disappointment coming in from the left. It’s a bus.',
      'I’ve told Chat that we’ll break down. They’ve gone to get snacks.',
      'Were you looking? I did a really good sigh just then, and you missed it.',
      'That isn’t my hair. It’s a cloud. It followed me home.',
    ],
    says: {
      default: [
        'There it is. I said there’d be one. Chat, what did I say?',
        'I was nearly in a good mood just then. Did anybody get that on film?',
        'Here it comes. It’s moving in from the front, and it’s staying all day.',
        'This is my life. You’re only visiting.',
      ],
      police: 'Of course it’s the police. They never stop anybody who’s in a good mood.',
      crowd: 'Are they here for me? They’re not here for me. Don’t check.',
      animal: 'It hates me. No, it’s coming over. It likes me. I wasn’t ready.',
      traffic: 'Heavy traffic, with long spells of sitting here.',
      conflict: 'Somebody’s shouting, and it isn’t even at me.',
      mechanical: 'Listen to that. That’s the noise I do.',
      route: 'I’ve been lost since the last left. I was waiting for somebody to ask.',
    },
    saysAt: {
      'speed-camera': 'That’s the only camera that’s looked at me all day.',
      'nothing-wrong': 'Listen to that. Nothing. It’s the worst noise there is.',
    },
    good: ['It went well. Now we’ve got nothing to talk about.', 'That was nice. Don’t tell Chat. They’ll all leave.'],
    bad: ['And there it is. Thank you. I’ve been waiting all day.', 'Did everybody see that? I’m not doing it again. I might do it again.'],
    cancelReason: 'It was going to go wrong, so she’s saved you both the trip',
    cancelNews: 'Driver cancels before it goes wrong',
    farewell: 'You’re here, and you’re fine. I don’t know what I’m going to tell Chat.',
    review: { good: 'They listened to all of it. Even the middle.', bad: 'They looked out of the window during a really good sigh.' },
  },

  // She hears what note everything's in. She's a projection, and she does her seat belt up all the same.
  {
    id: 'lyra',
    name: 'Lyra Limelight',
    short: 'Lyra',
    pronouns: she,
    stars: 3,
    traits: ['goodEar', 'perfectionist'],
    hidden: 'straightThrough',
    price: 1,
    willing: 0.78,
    stubborn: 2.5,
    patience: 3,
    cancels: 0.03,
    car: '#303C71',
    dice: '#B7E532',
    quote: 'That horn’s a B flat. It could be a B, if somebody believed in it.',
    accept: ['Yes! Come in on four. One, two, three…', 'Lovely. Could you shut the door again, please? It was a little bit flat.', 'Yes! Could you hold this note for me? La laaa. I’m coming to get it.'],
    reject: ['That’s nearly a price. It’s one note too low.', 'No, thank you! I said that very nicely. I might say it again.'],
    leave: 'Lyra has gone, exactly on the beat.',
    idle: [
      'I’m made of light. I do my seat belt up all the same. It’s only polite.',
      'Please don’t open the glovebox. That’s where I’m coming from.',
      'You breathe in F. Most people are nowhere near a note.',
      'I’ve asked the indicator to slow down a bit. It was rushing.',
      'There’s a doorbell near here that goes la laaa. I visit it on Sundays.',
    ],
    says: {
      default: [
        'Ooh. Listen to that. I’ve never been in that key before.',
        'Ready? We’ll go on four. One, two… no, it’s started without us.',
        'I haven’t rehearsed this one. I’ve rehearsed everything else.',
        'Let’s wait and see. Nearly everything’s got a chorus.',
      ],
      mechanical: 'It isn’t broken. It’s only flat. Give it a moment.',
      police: 'What a lovely siren. It’s only got two notes, and it means both of them.',
      crowd: 'That’s a choir! They don’t know it yet. Somebody should tell them.',
      conflict: 'They’re both shouting in D. They’ve got so much in common.',
      animal: 'It’s trying to sing something. It’s nearly got the tune.',
      traffic: 'Nobody’s moving, so this is a good time to practise.',
      conversation: 'You start. I’ll come in underneath.',
    },
    saysAt: {
      'speed-camera': 'A flash, and no music? What a waste.',
      'in-time': 'He’s nearly got it. Nearly is the hardest part to listen to.',
    },
    good: ['And hold it… and breathe. That was perfect.', 'Did you hear that? Nobody was early, and nobody was late.'],
    bad: ['That was a wrong note. Most of the good songs have got one.', 'Again, from the top? No? Then we’ll say that we meant it.'],
    cancelReason: 'Stopped to tune a doorbell',
    cancelNews: 'Driver stops to tune doorbell',
    farewell: 'That’s the last note. Off you go, while it’s still ringing.',
    review: { good: 'They hummed along, and got the hard part. I nearly cried.', bad: 'They whistled. It’s still in the car. I’ve had all the windows open.' },
  },

  // She's the star, the critic and the one who's just walked out. She's always back before it matters.
  {
    id: 'viola',
    name: 'Viola Tantrum',
    short: 'Viola',
    pronouns: she,
    stars: 2,
    traits: ['keyChange', 'makesAScene'],
    hidden: 'understudy',
    price: 1.05,
    willing: 0.75,
    stubborn: 3,
    patience: 2,
    cancels: 0.09,
    car: '#FFCF5C',
    dice: '#9B63E6',
    quote: 'I’m never singing again. That was the old me. This is a new song.',
    accept: ['Yes! No. Yes. Ignore the middle one. It was for effect.', 'Get in. You’re playing the duke. Nobody trusts the duke.', 'Yes! La la LAAA! No, that was too happy. I’ll say yes again, but sadly.'],
    reject: ['No! And there’s a second verse, and that’s no as well.', 'I’m insulted. It’s wonderful. I’ll use it in the second half.'],
    leave: 'Viola has walked out. She left the door open, so that people could watch.',
    idle: [
      'I’ve walked out of three musicals. I was the only one in two of them.',
      'You’re my sister in this bit. We haven’t spoken for years. Keep it up.',
      'I’ve changed my mind about the next left. I haven’t told the car.',
      'My hair’s a curtain. If it closes, that’s the end, and you can clap.',
      'La la LAAA! That’s how it ends. I do the end first, in case I walk out.',
    ],
    says: {
      default: [
        'Nobody told me there’d be a twist. I wrote it, but nobody told me.',
        'I’m not coming out for this. I’m in a car. I’m still not coming out.',
        'Hold my coat. No, give it back. I need it to storm off in.',
        'Everybody gasp! That was only you. Do it again, for all of us.',
      ],
      crowd: 'An audience! Everybody act as if I’m not here. No, more than that.',
      conflict: 'At last. Somebody who shouts back.',
      police: 'I’ll confess! Not to this. I’ve just got a really good confession.',
      animal: 'It’s looking at me as if it wants my part.',
      traffic: 'Everybody’s stopped. That’s called a pause, and it’s mine now.',
      mechanical: 'The engine’s walked out. I respect that.',
      route: 'We’re lost. Good. The last song was all about knowing where we were.',
    },
    saysAt: { 'my-song': 'I’ve never heard it before in my life, and it’s mine.' },
    good: ['I meant to do that! I decided just now.', 'That’s the ending! No. Keep going. I’ve thought of a better one.'],
    bad: ['I’m leaving! I’m back. What did I miss?', 'That’s the end of act one. It’s supposed to be sad.'],
    cancelReason: 'Stormed out of the car. She was the only one in it.',
    cancelNews: 'Driver storms out of own taxi',
    farewell: 'This is where you leave me. We’ll tell everybody that I left you.',
    review: { good: 'They gasped in all the right places.', bad: 'They clapped when I’d only stopped for breath.' },
  },
];

export const ONAIR_DOSSIERS = {
  tattie: {
    role: 'Driver, streamer and potato',
    about: 'She streams every ride. She thanks everybody who’s watching, and then everybody who meant to.',
    facts: [
      {
        title: 'The jacket',
        text: 'The jacket’s made of foil, and she made it herself. People keep trying to put butter in it.',
        says: 'They mean well. I’ve got a whole drawer of butter.',
      },
      {
        title: 'Her biggest fan',
        text: 'Her mum has watched every one of her streams, from start to finish. Nobody’s shown her how to turn it off.',
        says: 'She thinks that I live in the phone. She keeps it by the window, for the light.',
      },
      {
        title: 'The ƒ5',
        text: 'Whenever a ride goes well, somebody sends her ƒ5 without leaving a name. She sends it on to somebody who’s having a worse day, with a smiley face.',
        says: 'It always comes with the same message. It says, ‘Whatever.’ I love it.',
      },
    ],
  },
  misty: {
    role: 'Driver, and today’s forecast',
    about: 'She streams everything that goes wrong. When nothing does, she tells everybody about the last time.',
    facts: [
      {
        title: 'The cloud',
        text: 'It isn’t hair. It’s a small cloud that followed her home one night. She’s put up a notice, but nobody’s come to ask for it.',
        says: 'It rained on me once, by accident. It did me a rainbow to say sorry.',
      },
      {
        title: 'The good day',
        text: 'She once had a whole day when nothing went wrong. She streamed all of it. Nobody’s ever asked her about it, so she brings it up.',
        says: 'It was awful. I had to talk about a sandwich.',
      },
      {
        title: 'The smiley face',
        text: 'Whenever a ride goes badly, somebody sends her ƒ5 and a smiley face, with no name. She can’t keep it. She sends it to somebody who’s doing well.',
        says: 'I put ‘Whatever’ on it. I don’t want them to think that I’m nice.',
      },
    ],
  },
  lyra: {
    role: 'Driver, singer and light',
    about: 'She’s made of light, and she comes out of a box in the glovebox. She does everything in time, and that includes parking.',
    facts: [
      {
        title: 'The switch',
        text: 'There’s a switch on the box that she comes out of. One end says ‘on’, and the other end says ‘louder’. It’s never been past the middle.',
        says: 'I’m saving it for somebody who really needs it.',
      },
      {
        title: 'The doorbells',
        text: 'She’s tuned every doorbell in her street. If they all rang at once, it’d be the start of a song. They never have.',
        says: 'One day somebody’s going to deliver something to everybody.',
      },
      {
        title: 'The gap',
        text: 'There’s a gap in the middle of every song that she sings. She counts it on her fingers, and then she carries on. She’s never said what goes there.',
        says: 'It isn’t empty. It’s somebody else’s turn.',
      },
    ],
  },
  viola: {
    role: 'Driver, singer and whole cast',
    about: 'She’s been in a great many shows, and she’s walked out of most of them. She’s usually back before anybody’s noticed.',
    facts: [
      {
        title: 'A grey hat',
        text: 'She’s got an understudy, in case she ever can’t go on. It’s Viola, in a hat. The two of them aren’t speaking.',
        says: 'She wants my part. She knows all of my lines.',
      },
      {
        title: 'The critic',
        text: 'She reviews herself every night. She once gave herself one star, and wouldn’t speak to the critic for a week.',
        says: 'She was right about the second half. That’s what hurt.',
      },
      {
        title: 'The bit in the middle',
        text: 'There’s a short tune that she practises every day. It doesn’t start properly, it doesn’t finish, and it isn’t in any of her songs.',
        says: 'It’s not a song. It’s for the middle of one.',
      },
    ],
  },
} satisfies Partial<Record<DriverId, Dossier>>;

/** One encounter each, that nobody else can have. */
export const ONAIR_SIGNATURES: readonly Encounter[] = [
  {
    id: 'chip-van',
    title: 'The chip van',
    tags: ['opportunity', 'errand'],
    scene: 'chipVan',
    press: { section: 'Food', shows: 'The chip van' },
    onlyTrait: 'feelGood',
    weight: 1.5,
    setup: 'A chip van has stopped in the road, because it’s run out of potatoes. The man looks at Tattie for a long time. Tattie waves at him.',
    choices: [
      { label: 'Let her help him' },
      {
        label: 'Drive round him',
        certain: { text: 'She winds the window down and wishes him luck. He asks if she’s sure. She says that she’s never been surer.', news: 'Potato wishes chip van luck', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'She stays to serve. She thanks every customer by name. There are ninety of them in the queue, and there still aren’t any chips.', news: 'Ninety thanked, and no chips', minutes: 10 },
      rough: { text: 'She finds him a sack of potatoes. Then she has to say hello to each of them.', news: 'Potatoes greeted one at a time', minutes: 7 },
      fine: { text: 'She tells Chat, and Chat sends him a van full of potatoes. It’s nobody she knows.', news: 'Internet sends potatoes to chip van', minutes: 1 },
      brilliant: { text: 'He’d like her face on the side of the van. He pays for the picture, and the whole queue pushes the van out of your way.', news: 'Potato is new face of chip van', minutes: -4, money: 10, label: 'For the picture' },
    },
  },
  {
    id: 'nothing-wrong',
    title: 'Nothing’s wrong',
    tags: ['traffic', 'route'],
    scene: 'greenLights',
    press: { section: 'Weather', shows: 'A clear road' },
    onlyTrait: 'sympathyVote',
    weight: 3,
    setup: 'Every light is green, nobody’s shouting and the road’s empty. Misty has slowed right down. “This is how it always starts,” she says.',
    choices: [
      { label: 'Tell her to enjoy it' },
      {
        label: 'Wait for it with her',
        certain: { text: 'You both watch the road for a while. A leaf falls off a tree. “There,” says Misty, and she feels much better.', news: 'Leaf falls, driver not surprised', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'She tries so hard to enjoy it that she misses the turning. Then she misses the next one, and then the city.', news: 'Driver enjoys road, misses city', minutes: 10 },
      rough: { text: 'She stops at all six green lights, to be on the safe side. The people behind you agree with her now. It’s going wrong.', news: 'Taxi stops at six green lights', minutes: 7 },
      fine: { text: 'She says that it’s quite nice. She says it so quietly that Chat asks her to say it again.', news: 'Road “quite nice”, driver admits', minutes: 1 },
      brilliant: { text: 'She puts her foot down, and she laughs. It surprises both of you. She asks you not to tell anybody.', news: 'Driver seen enjoying herself', minutes: -6 },
    },
  },
  {
    id: 'in-time',
    title: 'He’s nearly got it',
    tags: ['mechanical', 'traffic'],
    scene: 'roadworks',
    press: { section: 'Music', shows: 'The soloist' },
    onlyTrait: 'goodEar',
    setup: 'A man’s digging up the road, and he keeps stopping and starting. Lyra can’t bear it. She’s got out of the car to count him in.',
    choices: [
      { label: 'Let her conduct' },
      {
        label: 'Ask him for a gap',
        certain: { text: 'He moves a cone, and you squeeze through. Lyra taps the cone on the way past. She says that it’s in E.', news: 'Traffic cone found to be in E', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'He’s got it now, and he won’t stop. Nor will the man in the next street. They’re digging up the whole road as a waltz.', news: 'Whole road dug up as a waltz', minutes: 10 },
      rough: { text: 'She’d like him to do it again from the start. He has to fill the hole in first.', news: 'Hole filled in for another go', minutes: 7 },
      fine: { text: 'He finds the beat, and then he finds the pipe. He’s never enjoyed a Monday so much, and it isn’t one.', news: 'Workman finds beat, then pipe', minutes: 2 },
      brilliant: { text: 'He does the last note with both hands, and somebody lifts the barrier exactly on the beat. The whole street waves you through.', news: 'Roadworks finish on high note', minutes: -6 },
    },
  },
  {
    id: 'my-song',
    title: 'Whose song is it?',
    tags: ['conflict', 'crowd'],
    scene: 'celebrity',
    press: { section: 'What’s on', shows: 'The other singer' },
    onlyTrait: 'makesAScene',
    setup: 'A famous singer’s crossing the road, with a dog that’s got the same hair. He’s singing. Viola has stopped the car. “That’s my song,” she says.',
    choices: [
      { label: 'Let her sing it back' },
      {
        label: 'Clap for both of them',
        certain: { text: 'You clap for each of them for exactly as long. They both bow, and they both think that they’ve won.', news: 'Both singers sure they won', minutes: 4 },
      },
    ],
    outcomes: {
      disaster: { text: 'They do all four acts. Viola plays the villain, the queen and the storm. The dog plays you.', news: 'Dog plays passenger in street opera', minutes: 10 },
      rough: { text: 'She storms off. You wait. She comes back for her coat, and then she storms off again, in the coat.', news: 'Singer storms off, twice', minutes: 7 },
      fine: { text: 'It turns out that neither of them wrote it. They’re both furious with somebody else now, and you can go.', news: 'Singers turn on third singer', minutes: 2 },
      brilliant: { text: 'It’s a duet. The crowd picks up the car so that Viola’s nearer to the high notes, and it puts you down three streets further on.', news: 'Taxi carried three streets by duet', minutes: -5 },
    },
  },
];
