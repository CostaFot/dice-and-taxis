import type { DriverId } from '../../game/types.ts';
import type { Dossier } from '../dossiers.ts';

/**
 * Who the newer drivers are. A few of these know something about somebody else's, and nobody points
 * it out. What `cast.md` says isn't settled, isn't settled here.
 */
export const CAST_DOSSIERS: Partial<Record<DriverId, Dossier>> = {
  /* People from round here */
  cardboard: {
    role: 'Founder, and head of tape',
    about: 'He built the taxi himself, and he’s proud of all of it. Some of it used to be a wardrobe.',
    facts: [
      {
        title: 'The showroom',
        text: 'He’s got a showroom. It’s the same car, parked facing the other way.',
        says: 'That’s the sports model.',
      },
      {
        title: 'The first box',
        text: 'He bought a fridge in 1998, and he’s never once opened it. He’d only wanted the box that it came in.',
        says: 'Lovely fridge, I expect.',
      },
      {
        title: 'The other car',
        text: 'He’s got a proper car. It’s in a garage, under a sheet, and there’s nothing wrong with it. He can’t think what to do with it.',
        says: 'I go and sit in it sometimes. Nothing comes off.',
      },
    ],
  },
  vito: {
    role: 'Deliveries and collections',
    about: 'He holds the door, he remembers your name, and he’s never raised his voice. Traffic lights tend to agree with him.',
    facts: [
      {
        title: 'The flowers',
        text: 'He writes down everybody who’s been rude to him, and everybody who’s been kind. They all get flowers.',
        says: 'Read the card. It matters a great deal which card.',
      },
      {
        title: 'The laundry',
        text: 'Everybody thinks that his laundry’s hiding something. It’s only a laundry, and it loses money. Everything else he does is to keep it open.',
        says: 'Four generations of shirts. I won’t be the one who closes.',
      },
      {
        title: 'The people who disappeared',
        text: 'Seventeen people have crossed him, and nobody’s seen them since. He found them all jobs by the sea. They run a crazy golf course.',
        says: 'They send a card at Christmas. I pretend I don’t know who it’s from.',
      },
    ],
  },
  stavros: {
    role: 'Friend of the family',
    about: 'He’s pleased to see everybody, and he was at most of their weddings. He’d have been here sooner, but he met a man.',
    facts: [
      {
        title: 'The keys',
        text: 'He’s got a key to half the houses in the city. He waters the plants when people are away. He’s moved some of the furniture.',
        says: 'The sofa was in the wrong place. They’ll see.',
      },
      {
        title: 'The short boat',
        text: 'He used to run a ferry. It was a ten-minute crossing, and he never did it in under three hours. He kept seeing people.',
        says: 'It’s the sea, my friend. Everybody’s on it.',
      },
      {
        title: 'Names',
        text: 'He can’t remember anybody’s name, and he’s never told them. That’s why it’s always “my friend”. He reads the drivers’ names off the app.',
        says: 'Linda’s is on her badge. A very considerate woman.',
      },
    ],
  },
  missBehave: {
    role: 'Headliner, twice nightly',
    about: 'She drives in heels, she’s never missed an entrance, and she’d like you to take your time looking.',
    facts: [
      {
        title: 'The wigs',
        text: 'There are fourteen wigs in the boot, and they’ve each got a name. Barbara has the front seat when it’s free.',
        says: 'Barbara’s had a very hard year, darling.',
      },
      {
        title: 'Her first part',
        text: 'She was a tree in the school play. Trees don’t get a song. By the second night, hers had two.',
        says: 'And a costume change. Autumn, darling.',
      },
      {
        title: 'The man in row F',
        text: 'The same man’s heckled her every Friday for eight years. When he missed one, she rang round the hospitals.',
        says: 'It was only a cold, darling. I took him some soup. He booed it.',
      },
    ],
  },
  alex: {
    role: 'Between bands',
    about: 'They aren’t really a taxi driver. They were out driving anyway, and there’s a meter. The music’s very good.',
    facts: [
      {
        title: 'The top floor',
        text: 'Alex likes the top of the car park at night. There’s a man up there who says good evening to the planes. They’ve never asked him why.',
        says: 'We sort of nod. It’s nice. Don’t tell him I said nice.',
      },
      {
        title: 'The hair dye',
        text: 'Nobody’s made the colour since 2009. Alex went round the shops and bought what was left, which was six tubes. There’s one now.',
        says: 'So that’s about a month. Then I’ll have to be somebody else.',
      },
      {
        title: 'The one they skip',
        text: 'There’s one song that Alex always skips. It comes on about once a week. They’ve never taken it off the list.',
        says: 'It’s fine. It’s just long.',
      },
    ],
  },
  teddy: {
    role: 'Driver, with blankets',
    about: 'There’s a blanket on the back seat, a flask in the front, and somebody asleep in a box. He says there’s no rush.',
    facts: [
      {
        title: 'The guest book',
        text: 'Every hedgehog he’s ever looked after has got a page in the guest book. They sign it by walking across it.',
        says: 'That one’s Gerald. He went round twice. He didn’t want to go.',
      },
      {
        title: 'The nightclub',
        text: 'He was a bouncer at a nightclub for ten years, and he never threw anybody out. He asked if they’d like him to ring their mum.',
        says: 'They mostly did, bless them.',
      },
      {
        title: 'The shouting',
        text: 'He lost his temper in 2011. He drove out to a field first, so that nobody would have to hear it. He went back the next day to say sorry.',
        says: 'To the field, love. It hadn’t done anything.',
      },
    ],
  },
  roxie: {
    role: 'Punk, and school governor',
    about: 'She’s raised three kids and a lot of noise. The wet wipes are in the glovebox, and so’s the spare plectrum.',
    facts: [
      {
        title: 'The shopping',
        text: 'She writes the shopping out as a set list. Milk’s always the encore.',
        says: 'Nobody’s going home till I’ve done milk.',
      },
      {
        title: 'The lullaby',
        text: 'She wrote her kids a lullaby. It’s got a chainsaw in it. They’ve never been able to sleep without it.',
        says: 'The youngest does the chainsaw himself now. Bloody proud of him.',
      },
      {
        title: 'The drummer',
        text: 'Every song she’s ever written is about her ex. He played the drums on all of them. He thinks they’re about somebody else.',
        says: 'He said whoever it was didn’t deserve me. I said, “count us in, Darren.”',
      },
    ],
  },
  tanaka: {
    role: 'Driver, by appointment',
    about: 'She’s never been late, and she’s never been early, which she says is the same mistake.',
    facts: [
      {
        title: 'Spontaneity',
        text: 'She’s spontaneous on the second Sunday of every month, from two until a quarter past.',
        says: 'Last month I bought a pear.',
      },
      {
        title: 'The railway',
        text: 'She ran the railway for a year, and every train was on time. The passengers weren’t ready for that. They missed all of them.',
        says: 'I had allowed for the trains. I hadn’t allowed for the people.',
      },
      {
        title: 'The one time she was early',
        text: 'She was born six days before she was due. It’s never come up, because nobody’s ever dared.',
        says: 'It’s been written down. It won’t happen again.',
      },
    ],
  },
  priya: {
    role: 'Stage manager, off stage',
    about: 'She’s mending something, planning something and parking, and she’s finished two of them. You’ll hear about it afterwards.',
    facts: [
      {
        title: 'The pockets',
        text: 'She’s never been asked for anything that wasn’t in one of her pockets. Somebody once asked for a duck.',
        says: 'Inside pocket, on the left. Careful, he’s asleep.',
      },
      {
        title: 'The bad night',
        text: 'One night the set fell down, the lead walked out and the curtain caught fire. The reviews were wonderful. They had to do it like that for six weeks.',
        says: 'Thirty-six curtains. Nobody ever asked where I was getting them.',
      },
      {
        title: 'Her one line',
        text: 'She’s been on the stage once. She had one line, and she forgot it. Nobody knew what to do, because she’s who they’d have asked.',
        says: 'It was “dinner is served”. I say it every night now. In case.',
      },
    ],
  },
  kenji: {
    role: 'Retired, his wife believes',
    about: 'He’s very calm, he’s brought tea, and he hasn’t gone round a corner forwards since 1981. None of it spills.',
    facts: [
      {
        title: 'The driveway',
        text: 'His driveway’s ten metres long, and it used to be straight. It’s got four hairpins in it now. The postman leaves everything at the bottom.',
        says: 'He could do it. He brakes too late.',
      },
      {
        title: 'The eggs',
        text: 'He learned to drive by delivering eggs, down a mountain, in the dark. He only ever broke one, and he knows which corner it was. They’ve all got names.',
        says: 'Sandra. There was a cat. I don’t blame the cat.',
      },
      {
        title: 'The record',
        text: 'His wife holds the record for that mountain. She’s eight seconds faster than he is. She’s never brought it up.',
        says: 'She says “drive safely, dear”. She knows exactly what she’s doing.',
      },
    ],
  },
  singh: {
    role: 'Geography, retired',
    about: 'He taught geography for thirty-one years, and he hasn’t quite finished. The car’s just been waxed. Please admire it.',
    facts: [
      {
        title: 'The clouds',
        text: 'He marks clouds out of ten. He’s only ever given one of them a ten. It was over a car park, and nobody else looked up.',
        says: 'It was shaped like a cloud. Perfect.',
      },
      {
        title: 'The school trips',
        text: 'He took six hundred children on school trips, over the years, and he brought back six hundred and two. He’s always wondered.',
        says: 'Very well behaved, both of them. One’s a dentist now.',
      },
      {
        title: 'How far he’s been',
        text: 'He’s taught eight thousand people where everything is. He’s never been further than the coast.',
        says: 'I’ve seen the photographs. It’s all where I said it was.',
      },
    ],
  },
  jiyoon: {
    role: 'Player one',
    about: 'She’s the best there is at four different games, and driving’s the one with weather in it. She’s brought her own chair.',
    facts: [
      {
        title: 'Red lights',
        text: 'She taps the steering wheel with her thumb at red lights. She’s trying to skip them.',
        says: 'It worked once. I’m not telling you what I pressed.',
      },
      {
        title: 'The first controller',
        text: 'Her first controller was broken, and it would only turn left. She got all the way to a final with it before anybody noticed.',
        says: 'You can get anywhere if you’ve got enough lefts.',
      },
      {
        title: 'The one she can’t beat',
        text: 'Somebody online beats her every Sunday, after lunch. They call her “love”, and then they take everything she’s got. She thinks it’s a teenager.',
        says: 'They always say “oh, bad luck, dear”. It’s so disrespectful.',
      },
    ],
  },
  influencer: {
    role: 'Full-time content',
    about: 'He’s very pleased to meet you, and he’d like you to do it again, facing the light. Eleven people are watching.',
    facts: [
      {
        title: 'Breakfast',
        text: 'He films his breakfast before he eats it, and that takes all morning. He hasn’t had a hot one in four years.',
        says: 'Eleven people liked the eggs, though.',
      },
      {
        title: 'The weather',
        text: 'He used to do the weather on television. He always stood in front of the bit that mattered. A whole town got wet.',
        says: 'But they all knew my name.',
      },
      {
        title: 'The eleven',
        text: 'Eleven people watch him, and he knows them all by name. If one of them goes quiet, he rings up to see how they are. He’s never filmed it.',
        says: 'Please don’t put that anywhere.',
      },
    ],
  },
  cassandra: {
    role: 'Concerned citizen',
    about: 'She’s very sure, she’s very kind, and she’s knitted you something. Phones go in the biscuit tin.',
    facts: [
      {
        title: 'The biscuit tin',
        text: 'There are twenty-six phones in it, and none of them’s hers. People keep getting out without them.',
        says: 'That’s how I know it works, dear. Not one of them’s rung.',
      },
      {
        title: 'The pigeon',
        text: 'She brought up a pigeon by hand, to find out who it was working for. He’s called Brian. He’s never cracked.',
        says: 'Twelve years, and not a word. That’s training.',
      },
      {
        title: 'Her old job',
        text: 'She worked for the council for thirty years, writing back to people with theories. She told every one of them there was nothing in it.',
        says: 'I’ve kept the letters, dear. I owe the lamp post man an apology.',
      },
    ],
  },
  mortimer: {
    role: 'Undertaker, by training',
    about: 'He’s softly spoken, he’s beautifully dressed, and he isn’t used to passengers who answer. Do sit up, if you’re able.',
    facts: [
      {
        title: 'The newspaper',
        text: 'He reads it from the back. He says that the front’s only news, and the back’s got people in it.',
        says: 'It’s always nice to see a familiar name.',
      },
      {
        title: 'His first career',
        text: 'He started out as a comedian. It always went very quiet. In the end he noticed that he liked the quiet.',
        says: 'I died most nights. It was good experience.',
      },
      {
        title: 'Wednesdays',
        text: 'He’s chosen where he’d like to be buried. It’s under a tree, with a view of the car park. He has his sandwiches there on Wednesdays.',
        says: 'One likes to know the neighbours.',
      },
    ],
  },
  altitude: {
    role: 'Captain, grounded',
    about: 'He was a pilot for thirty years, and he’s never quite landed. He’ll show you the exits. There are four. They’re doors.',
    facts: [
      {
        title: 'The trolley',
        text: 'He serves refreshments at half past, wherever the car happens to be. The trolley’s been in four accidents. The car hasn’t been in any.',
        says: 'Tea or coffee? Do mind your elbows.',
      },
      {
        title: 'His house',
        text: 'He used to fly over it on the way home. One evening he came down a little, to see if he’d left a light on. It’s a bungalow now.',
        says: 'I had left it on. So it wasn’t wasted.',
      },
      {
        title: 'The evenings',
        text: 'Most nights he goes up to the top of the car park and watches the planes come in. He says good evening to each of them.',
        says: 'They can’t hear me. It’s only polite.',
      },
    ],
  },
  snooze: {
    role: 'Asleep',
    about: 'It’s a bed, with a meter on it. He’s very comfortable, and so will you be. He says the sheep know the way.',
    facts: [
      {
        title: 'The alarm clock',
        text: 'It’s set for a quarter past seven. Nobody’s told it which day.',
        says: 'Is that it? No. That’s the sea.',
      },
      {
        title: 'The shop window',
        text: 'He used to work in one, showing people how comfortable the beds were. He was employee of the month six times. Nobody’s been able to tell him.',
        says: 'There was clapping. I thought it was rain.',
      },
      {
        title: 'The dream he doesn’t like',
        text: 'There’s one that he has quite often. He’s awake, it’s a Tuesday, and he’s got a great deal to do.',
        says: 'It’s horrible. I’ve got a stapler.',
      },
    ],
  },
  examiner: {
    role: 'Examiner, at all times',
    about: 'She’s got a clipboard and a very quiet pen. It isn’t a test. She’d like you to know that you’re failing it.',
    facts: [
      {
        title: 'The supermarket',
        text: 'She does a three-point turn with the trolley at the end of every aisle. She waits until it’s clear. It can take an afternoon.',
        says: 'Tinned fruit’s a blind corner. Nobody respects it.',
      },
      {
        title: 'Her own test',
        text: 'She passed her driving test first time. She reported the examiner for it.',
        says: 'I’d looked at a kerb. They let it go.',
      },
      {
        title: 'Full marks',
        text: 'She’s only ever given them once. It was to an elderly lady in a cardigan, who called her “dear” and did the whole test sideways.',
        says: 'I’ve looked for her since. I’d only like to watch her park.',
      },
    ],
  },
  pablo: {
    role: 'Poet, unfinished',
    about: 'He’s writing something, and you’re in it. He hasn’t got a pen. He says that’s never been the problem.',
    facts: [
      {
        title: 'The list',
        text: 'He’s got a list of everything that’s ever made him cry. There are four thousand things on it. Number seven’s a man carrying a door.',
        says: 'He was so careful with it.',
      },
      {
        title: 'His best-known work',
        text: 'He used to write the words on the backs of bottles. Everybody’s read him. “Keep upright. Rinse well.”',
        says: 'I was twenty-three. I meant every word of it.',
      },
      {
        title: 'The pen',
        text: 'He did have a pen. A woman at a bus stop lent it to him, in 1996. He’s gone back there every day since, to return it.',
        says: 'Nineteen verses. I couldn’t write them down. It was her pen.',
      },
    ],
  },

  /* Legends */
  zip: {
    role: 'Tenrec, not a hedgehog',
    about: 'He’s quick, he’s spiky, and he’s already asked if you’re ready. He’s asked again since.',
    facts: [
      {
        title: 'Films',
        text: 'He’s never seen the end of a film. He’s seen the beginning of two thousand.',
        says: 'They’re all about a lot of names!',
      },
      {
        title: 'The race',
        text: 'He lost a race to a tortoise, once. He’d got so far ahead that he came up behind it.',
        says: 'It had a lettuce. It had TIME for a LETTUCE.',
      },
      {
        title: 'The winter',
        text: 'Tenrecs are meant to sleep right through the winter. He went to bed in October, slept for the whole of it in twenty minutes, and got up.',
        says: 'Lovely! So rested! Loads of dreams! All of them short!',
      },
    ],
  },
  xandria: {
    role: 'Duchess of the Highway',
    about: 'She’s conquered seven kingdoms and a cycle lane. The axe is real. She’ll ask you to hold it.',
    facts: [
      {
        title: 'Queues',
        text: 'She doesn’t queue. She lays siege. The post office has surrendered twice.',
        says: 'They gave me a book of stamps. I spared them.',
      },
      {
        title: 'The kingdom',
        text: 'Her father divided it up between his daughters. He did it on a road map, after lunch. Her sister got the ring road, and a service station.',
        says: 'It’s got a bridge with a shop on it. I’ve made my peace with that. No, I haven’t.',
      },
      {
        title: 'The one that got away',
        text: 'There’s one battle she won’t talk about. It was with a self-service till. She left the bread behind.',
        says: 'It said that something was in the bagging area. I looked. There was nothing there.',
      },
    ],
  },
  maximus: {
    role: 'Legionary, on campaign',
    about: 'He’s on a campaign, and you’re on it as well now. He’s got a map, a spear and a packed lunch for two.',
    facts: [
      {
        title: 'The ditch',
        text: 'He digs a ditch round the car every night. The council fills it in every morning. They’ve never met.',
        says: 'They’re good. They had it level by seven. I’d have them in the legion.',
      },
      {
        title: 'His wages',
        text: 'Rome pays its soldiers in salt, and it still owes him for a week in March. He writes to them about it. They always send a postcard of a fountain.',
        says: 'It’s a good fountain. It isn’t salt.',
      },
      {
        title: 'The bend',
        text: 'There’s one bend that he likes. It’s down by the canal. He goes round it on his day off, and he’s never told anybody.',
        says: 'It’s a long, slow left. There’s a duck.',
      },
    ],
  },
  chronos: {
    role: 'Professor, but not yet',
    about: 'She’s met you before, and she says you’ll enjoy it. Nothing she’s warned people about has happened. She says to wait.',
    facts: [
      {
        title: 'Birthdays',
        text: 'She thanks people for their birthday cards before they’ve sent one. After that, they usually do.',
        says: 'You’ve got lovely handwriting. You’ll see.',
      },
      {
        title: 'The shed',
        text: 'The night before she built the time machine, she turned up from the future to tell herself not to. They finished it together by Sunday.',
        says: 'I’d brought cake. I remembered there’d been cake.',
      },
      {
        title: 'Why she’s here',
        text: 'She came back to stop something terrible from happening. She’s forgotten what it was.',
        says: 'It hasn’t happened, so either I’ve stopped it or it’s on Thursday.',
      },
    ],
  },
  rex: {
    role: 'Champion, 1974',
    about: 'He’s on his lap of honour. It started in 1974, and he’s picked you up on the way round. Do wave.',
    facts: [
      {
        title: 'The kitchen',
        text: 'There’s a podium in his kitchen. He has his breakfast on the top step. The cat’s third. The dog was disqualified.',
        says: 'He went before the toast did. The stewards had no choice.',
      },
      {
        title: 'His first race',
        text: 'He won it when he was nine, in a box with wheels on. He did a lap of honour. In the end his mother went home without him.',
        says: 'She left the light on. I saw it every time I came round.',
      },
      {
        title: 'The crowd',
        text: 'He’s got the crowd on a cassette, from the day he won. About halfway through, a man shouts “sit down, Roland”.',
        says: 'I never found out who he was. You can hear how much he cared.',
      },
    ],
  },
  blur: {
    role: 'Superhero, briefly',
    about: 'She’s picked you up, dropped you off and come back to see how you found it. Take your time. She can’t.',
    facts: [
      {
        title: 'The kettle',
        text: 'She’s never managed to make a cup of tea. She says that waiting for the kettle was the worst six years of her life.',
        says: 'I learned the oboe. It still hadn’t boiled.',
      },
      {
        title: 'How she got fast',
        text: 'She was struck by lightning in a queue. The doctors say that it was the lightning. She’s always thought it was the queue.',
        says: 'There were fifteen people in front of me. Something had to give.',
      },
      {
        title: 'The walk home',
        text: 'She walked home once. She did the whole way at the ordinary speed. It took forty minutes.',
        says: 'There was a tree. Did you know about trees?',
      },
    ],
  },
  momentum: {
    role: 'Bird, ongoing',
    about: 'She set off in March. She hasn’t stopped, and nobody’s told her that she can.',
    facts: [
      {
        title: 'The terrace',
        text: 'There’s a row of houses that she’s been through five times. They’ve given up on the walls. They say it’s nice to have the light.',
        says: 'They wave. I think it’s waving.',
      },
      {
        title: 'Her first passenger',
        text: 'He asked for the post office. They went past it in April. He’s still in there, and they get on very well.',
        says: 'He wanted to see the sea. I said, there it goes.',
      },
      {
        title: 'The brake',
        text: 'It was a present. It’s still in the box, and there’s a card with it that says who it’s from. She’s never opened it.',
        says: 'I’ll read it when I get there.',
      },
    ],
  },
  voltage: {
    role: 'Inventor, insulated',
    about: 'She’s put six batteries in a diesel, and she’s so pleased you’re here. Somebody’s got to hold the other end.',
    facts: [
      {
        title: 'The doorbell',
        text: 'It’s connected to the toaster. She’s never found out how. If you ring twice, you get crumpets.',
        says: 'Ring three times, and next door’s lights go out. He thinks it’s the wind.',
      },
      {
        title: 'Her first invention',
        text: 'She invented the light bulb when she was six. Nobody had told her that there already was one.',
        says: 'I thought everybody was just being brave.',
      },
      {
        title: 'The mains',
        text: 'Her house doesn’t get its electricity from the city. The city gets it from her. She found out last winter, when she lay down for a minute.',
        says: 'Four hundred houses. I haven’t told them. I just don’t lie down much.',
      },
    ],
  },
  flashstep: {
    role: 'Retired, unobserved',
    about: 'You won’t have noticed him. That’s sixty years of practice. There’s a mint on your seat, and it wasn’t there just now.',
    facts: [
      {
        title: 'His house, twice sold',
        text: 'It’s been sold twice, and he still lives there. The new people haven’t noticed. They think they’ve been very lucky with the garden.',
        says: 'They bought a very low chair. I’ve been raising it, a little every night.',
      },
      {
        title: 'The master',
        text: 'He trained in a master’s house for seven years, and never saw him once. He qualified on the day he noticed that there wasn’t one.',
        says: 'I’d been sweeping an empty house. It was very clean.',
      },
      {
        title: 'The painting',
        text: 'He broke in to the best-guarded house in the city, past the dogs and the lasers, and straightened a painting.',
        says: 'I’d seen it through the window. I couldn’t sleep.',
      },
    ],
  },

  /* Wonders */
  grit: {
    role: 'Holding a gate',
    about: 'He’s survived the end of everything, and he does airports now. He’d rather you didn’t ask if he’s all right.',
    facts: [
      {
        title: 'The corners',
        text: 'There’s a mouse living in the gate. He takes the corners slowly, and he’s never said why.',
        says: 'She gets carsick.',
      },
      {
        title: 'The gate',
        text: 'The castle’s gone, and so’s whoever told him to hold the gate. People still come up and ask to go through. He opens it for them.',
        says: 'I check the list first. There isn’t a list.',
      },
      {
        title: 'The horse',
        text: 'The horse has got a field now, with a view. Grit drives out there on Sundays, and parks where he won’t be seen.',
        says: 'He looks well. Somebody’s plaited him.',
      },
    ],
  },
  burst: {
    role: 'Strongest man alive, peckish',
    about: 'He could flatten a mountain, and he’s ever so sorry about the last one. He’d like to know if you’ve got any crisps.',
    facts: [
      {
        title: 'The front door',
        text: 'He’s on his twelfth front door. He’s careful with them. He says the trouble is that he’s always so pleased to be home.',
        says: 'It said pull! So I pulled!',
      },
      {
        title: 'How it started',
        text: 'He was a man who couldn’t open a jar. He did press-ups until he could, and then he forgot to stop.',
        says: 'Pickled onions! Totally worth it!',
      },
      {
        title: 'His sworn enemy',
        text: 'They meet on a cliff on the first of every month. They shout at each other for two hours, and then they go for a curry.',
        says: 'Oh, he’s lovely! He’s sworn to destroy me!',
      },
    ],
  },
  madoria: {
    role: 'Wishes, by arrangement',
    about: 'She’s very bright, she’s very polite, and she’d love to help. She’d love it even more if you didn’t ask.',
    facts: [
      {
        title: 'The wing mirror',
        text: 'She says good morning to her reflection every day. It used to say it first.',
        says: 'We take turns now! It’s better if I’m quick.',
      },
      {
        title: 'Her first wish',
        text: 'She was seven. She wished that everybody at school would remember her birthday. They still do. They come and stand outside.',
        says: 'They always bring a cake! I don’t think they want to.',
      },
      {
        title: 'The one she’s keeping',
        text: 'She’s got one wish of her own left. She’s had it for years. Now and then she gets it out and looks at it, and puts it back.',
        says: 'If I never use it, nobody has to pay. That’s nice, isn’t it?',
      },
    ],
  },
  hexa: {
    role: 'Ancient entity, house-trained',
    about: 'It’s older than the stars, and it’s about as big as a teapot. It’ll want to discuss terms. It’ll want your lap first.',
    facts: [
      {
        title: 'The throne',
        text: 'It’s got a throne of bone and starlight. It sleeps in the box that the throne came in.',
        says: 'The throne’s for visitors.',
      },
      {
        title: 'The other worlds',
        text: 'It was worshipped on forty other worlds. It gave them all up for this one, because of a radiator.',
        says: 'It comes on at six. You couldn’t possibly understand.',
      },
      {
        title: 'The appointment',
        text: 'Dr Voss gives it an injection every spring. It’s outlived thirty suns, and it still has to be got out from under the sofa.',
        says: 'I was guarding the sofa.',
      },
    ],
  },
  gearshift: {
    role: 'Taxi, fully certified',
    about: 'He’s a robot and he’s a car, and he’s delighted that you asked. There’s a leaflet. He’d be so pleased if you read it.',
    facts: [
      {
        title: 'The accident forms',
        text: 'He fills one in at the end of every day without an accident. It says “none”. He keeps them all.',
        says: 'I’ve had the first one framed.',
      },
      {
        title: 'The others',
        text: 'Everybody he trained with became a weapon. They meet up once a year. He’s the only one who gets thanked at work.',
        says: 'Nigel can level a city. He’s asked me if we’re hiring.',
      },
      {
        title: 'Regulation twelve',
        text: 'All lights must be left on overnight, in case of an emergency. It’s only ever applied to him. He isn’t very keen on the dark.',
        says: 'It’s a perfectly good regulation. I wrote it at three in the morning.',
      },
    ],
  },
  overdrive: {
    role: 'Commander, reassigned',
    about: 'She used to command something nine storeys tall. This taxi’s all there was in the budget. Salute, if you can find the room.',
    facts: [
      {
        title: 'The briefing',
        text: 'She holds one at six every morning. It’s her, the car, and a man who was waiting for a bus. He’s been promoted twice.',
        says: 'Good man. Asks the right questions. They’re mostly about the bus.',
      },
      {
        title: 'The last battle',
        text: 'She saved the city. She also stood on some of it. They gave her a medal and a bill.',
        says: 'I sold the medal. It covered the library. It didn’t cover the pier.',
      },
      {
        title: 'The old machine',
        text: 'They never scrapped it. It’s a block of flats now. She slows down whenever she goes past, and the top floor turns to look.',
        says: 'Eyes front, old girl.',
      },
    ],
  },
  pompom: {
    role: 'Round',
    about: 'Nobody knows what it is. It’s very pleased to see you. It’s looking at your bag.',
    facts: [
      {
        title: 'Menus',
        text: 'It’s eaten the menu in every café in the city. One of them’s started charging for it.',
        says: 'Page two’s the best one! Page two’s got soup on!',
      },
      {
        title: 'Where it came from',
        text: 'It was left on a doorstep, in a basket, with a note. There isn’t a note any more. There isn’t a basket.',
        says: 'Crunchy!',
      },
      {
        title: 'The museum',
        text: 'There’s a stone in the museum with a picture of it on. The stone’s four thousand years old. In the picture, it’s holding a bun.',
        says: 'That’s Dollop! That’s Dollop’s BUN!',
      },
    ],
  },
};
