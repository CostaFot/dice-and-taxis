import type { Covers, Take } from '../../../game/edition.ts';

/** What Marnie would like to know is the same however it went, so it’s only written down once. */
const asking = (question: string, covers: Covers): Covers =>
  Object.fromEntries(Object.entries(covers).map(([news, [[headline, story], barnaby]]) => [news, [[headline, story, question] as Take, barnaby]]));

/** What Marnie and Barnaby make of what only ever happens in Fantasy City: Marnie first. It works like the list in `../normal.ts`. */
export const FANTASY_LOCAL: Covers = {
  /* One of the frogs */
  ...asking('If it rains frogs, where did they evaporate from?', {
    'Frogs queue for windscreen wiper': [
      ['Frogs line up, to go side to side on windscreen', 'Frogs are queuing for a ride on a windscreen wiper, and there is a height limit. This is how funfairs began.'],
      ['The frogs form a queue upon a windscreen', 'Some frogs waited their turn upon a windscreen, and observed a height limit. It is more than the lords managed in 1714.'],
    ],
    'Frog doesn’t take eyes off passenger': [
      ['Frog on wiper keeps looking at passenger', 'The wiper took it left, and right, and left, and it never looked away. A frog’s eyes are on the outside, so it can do that.'],
      ['A frog stares at a passenger, and is not sorry', 'A frog rode a windscreen wiper, and looked only at the passenger. The old king’s portrait does the same, and is far less damp.'],
    ],
    'Frog hops off, nothing said': [
      ['Frog gets off taxi, and nobody mentions it', 'A frog came down with the rain, sat on a taxi, and then went. Not saying anything is also a thing to say.'],
      ['A frog is dismissed from a taxi, without a word', 'A frog hopped off a windscreen, and nobody spoke of it again. The old court dealt with most of its dukes in that way.'],
    ],
    'Traffic stops for frog': [
      ['Frog on taxi puts out arm, and is obeyed', 'A frog held on to a taxi, put out one arm, and everybody stopped. It is the only known use for a frog’s arm.'],
      ['The traffic yields to a frog', 'A frog put out an arm from a windscreen, and every carriage stopped. No constable has had such presence since 1833.'],
    ],
    'Frog asks for Royal Palace': [
      ['Frog in taxi knows where it is going', 'A frog said “Royal Palace” to a taxi, and nothing else. It may have been a prince, or it may have just liked the sound of it.'],
      ['A frog asks a taxi for the Royal Palace', 'A frog sat in front, and gave its destination as though it were expected. The gates opened for worse, in 1551.'],
    ],
    'Frog dropped off at puddle': [
      ['Frog in taxi only wanted a puddle', 'A driver took the frog to a puddle, and it waved. A frog that comes down with the rain has missed its stop.'],
      ['A frog is escorted to its puddle, by taxi', 'The frog was set down with every courtesy, and waved until the carriage had gone. We have seen ambassadors leave with less.'],
    ],
    'Frogs told to get down at once': [
      ['Frogs get down from taxi, when told by witch', 'A witch knew one frog’s mother, so they all got down at once. Everybody has a mother, even if they came down with the rain.'],
      ['A witch sends the frogs home, to their mothers', 'A witch mentioned one of the frogs’ mothers, and they all climbed down. The city’s mothers have kept order since 1283.'],
    ],
  }),

  /* It’s a pumpkin now */
  ...asking('Which is a pumpkin more like, a taxi or a soup?', {
    'Taxi goes soft, shoe lost': [
      ['Taxi turns into pumpkin, and then into soup', 'The passenger was in it up to the ankles, and lost a shoe and the steering wheel. In the stories, it is always a shoe.'],
      ['A carriage is lost to the lightning, and soup', 'A taxi became a pumpkin, and then soup, and a shoe was lost. In the old tale the shoe was found, and a prince came of it.'],
    ],
    'Mice say they’re horses': [
      ['Mice turn up for taxi, and are nearly horses', 'A taxi had turned into a pumpkin, and some mice came and said that they were horses. They have the right number of legs.'],
      ['The horses for a pumpkin carriage are mice', 'A carriage became a pumpkin, and some mice came forward to draw it. We have not seen such volunteers since the siege of 1602.'],
    ],
    'Pumpkin rolls downhill': [
      ['Taxi turns into pumpkin, finds out what round is', 'Lightning had made it a pumpkin, and it rolled down a hill. If it had been uphill, it would have had to be another vegetable.'],
      ['A pumpkin taxi descends a hill, with haste', 'A taxi was made a pumpkin by the lightning, and then it rolled away. The third Duke left office in the same way, in 1459.'],
    ],
    'Pumpkin takes first prize': [
      ['Taxi wins prize for being a vegetable', 'Lightning had only just made it a pumpkin, so it was very fresh. Somebody pinned a rosette on it, and the road was shut.'],
      ['A pumpkin taxi is honoured above its station', 'The pumpkin was a taxi until this morning, and now it has a rosette and a closed road. We spent forty years asking for one of those.'],
    ],
    'Pumpkin turns back into taxi': [
      ['Taxi gets over being a pumpkin', 'The pumpkin took four minutes, and the seat belt was last to change back. Some things are a pumpkin for longer than others.'],
      ['A pumpkin is returned to service, as a taxi', 'The spell wore off in four minutes, and left a smell of soup. In 1230 a spell lasted, and people planned around it.'],
    ],
    'Taxi door eaten in good faith': [
      ['Driver eats taxi’s door, as it was pumpkin', 'The driver thought that the taxi was for sharing. If a door can be eaten, it was always food, and only pretending.'],
      ['Barry Crumb eats a carriage door, and is sorry', 'The carriage was a pumpkin at the time, which is no excuse. At the siege we ate the doors, and they were oak.'],
    ],
    'Taxi seats “always were green”': [
      ['Taxi comes back from pumpkin with green seats', 'A witch turned a pumpkin into a taxi again, and the seats came back green. Pumpkins are green first, so it may not be finished.'],
      ['A witch repairs a pumpkin, with a key', 'A witch scratched a mark with a key, and a pumpkin was a taxi once more. The seats are green. We have noticed.'],
    ],
  }),

  /* Something behind you */
  ...asking('Does the wind know where it is going?', {
    'Wind drops four hundred pages': [
      ['Wind writes book, and lets go of it', 'The book was four hundred pages long, and they went everywhere. Nobody will ever know what order they were in.'],
      ['The wind publishes a book, at length', 'The wind wrote four hundred pages, and let them go in the road. We have published since 1388, and never dropped one.'],
    ],
    'Wind tries on taxi sign': [
      ['Wind takes taxi’s sign, to see if it suits it', 'The wind took the sign off a taxi, and tried it on. Nobody can see the wind, so it has never known what it looks like.'],
      ['The wind removes a sign from a taxi', 'The wind took a taxi’s sign, to wear it. The cathedral’s weathercock went up in 1377, so that the wind would have its own.'],
    ],
    'Wind says well done': [
      ['Wind turns out to be nice, and says so', 'The wind only wanted to tell the passenger “well done”. Most people are against it, because of hats.'],
      ['The wind pays a compliment to a taxi', 'The wind came up behind a taxi, cleared its throat, and said “well done”. It has said nothing so kind to us since 1820.'],
    ],
    'Wind gives taxi lift': [
      ['Wind picks up taxi, so that it can chat', 'The wind and the taxi were going the same way. People used to say that the wind talks, and it was only waiting for company.'],
      ['A taxi is carried by the wind', 'The wind lifted a taxi from the road, so that they might talk. The last to travel so was a Bishop, in 1266, and he had not asked.'],
    ],
    'Wind looks in at other window': [
      ['Wind looks in at both windows of taxi', 'The passenger shut one window, so the wind went round to the other. It has never been inside anything, and wonders what it is like.'],
      ['The wind is refused by a taxi, and looks in', 'The passenger closed a window to it, and it tried the other one. The old palace let it in by forty windows, as a guest.'],
    ],
    'Wind gets solo at last': [
      ['Wind plays music for six streets', 'A driver opened the roof, and the wind did a solo. It has always been in music, but only behind the flutes.'],
      ['The wind is given a solo, by a driver', 'A driver opened the roof, and the wind played for six streets. The cathedral organ has kept it on a short lead since 1434.'],
    ],
    'Man wants rematch with wind': [
      ['Man races wind, and asks it to start again', 'A driver says that the wind was ahead of him to begin with. He has gone back to do it again, so that it is fair.'],
      ['A driver demands satisfaction of the wind', 'The driver says that the wind had a start, and is trying again. The first Duke declared war on it in 1208. It is still on.'],
    ],
  }),

  /* One minor wish */
  ...asking('If a wish comes true, was it a wish or only early?', {
    'Traffic wished away, and road': [
      ['Passenger wishes away traffic, and road goes too', 'The passenger wished that there was no traffic, and the road went with it. The two had only ever come as a set.'],
      ['The passenger’s wish costs the city a road', 'The passenger wished for no traffic, and the road was taken away as well. Wishes once came with a warning, read out by a herald.'],
    ],
    'Passenger given very long minute': [
      ['Passenger asks for a minute, and gets a long one', 'The passenger wished for one more minute, and it is still going on. A minute is only sixty seconds if nobody is watching it.'],
      ['The passenger is granted a minute, and it stays', 'The passenger wished for a minute, and is still having it. The old king’s minutes were like that, and nobody was allowed to say so.'],
    ],
    'No gold left, spoons available': [
      ['Rainbow runs out of gold, but has spoons', 'The passenger was given a nice spoon. Everybody looks for gold at the end of a rainbow, which is why there is none left.'],
      ['The rainbow is out of gold, and offers a spoon', 'The passenger was offered a spoon, and took it. The treasury has been in the same position since 1598, but without the spoon.'],
    ],
    'Passenger wishes taxi nearly there': [
      ['Taxi arrives without doing the middle part', 'The passenger wished that they were nearly there, and they were. The middle has to be somewhere, so somebody else may have it.'],
      ['A taxi’s journey is shortened, by wish', 'The passenger wished to be nearly there, and was. The road was not consulted. It was laid in 1302, and is offended.'],
    ],
    'Clerk gets cushion': [
      ['Clerk’s wish for cushion gets him a cushion', 'The clerk had waited his whole life for a cushion, and could not say anything. Some wishes are the right size.'],
      ['A clerk of wishes receives a cushion', 'The passenger gave up a wish so that the clerk might have a cushion. The clerks of 1344 were given a nail, and were better for it.'],
    ],
    'Man reads back of wish form': [
      ['Driver finds lot of writing on back of wish form', 'A driver is reading out the back of a wish form, and is very happy. The back is where people put the part they meant.'],
      ['Norman reads the small print of a wish aloud', 'A driver has begun the small print, and is in high spirits. The proper length for a wish was settled in 1190, and it was one line.'],
    ],
    'Nun’s wish skips the queue': [
      ['Nun asks sky directly, and sky says yes', 'Sister Bernadette did not fill in the form for wishes. There is a form for the sky, but it is very high up.'],
      ['Sister Bernadette goes over a clerk’s head', 'Sister Bernadette looked up and made her wish, and it was done. The clerk must note it down, and does not know which box to use.'],
    ],
    'Clerk holds up traffic with both hands': [
      ['Clerk stops all traffic, because of one word', 'A driver read the form, looked at the clerk, and said “minor”. He held up the whole road with both hands, as it was all he had left.'],
      ['A clerk holds back the traffic, for a fairy', 'The clerk used both hands, and Miss Wishwell had only said “minor”. In 1766 the clerks were kept behind a grille, and we see why.'],
    ],
  }),

  /* Through the roof */
  ...asking('What does glitter do in the dark?', {
    'Glitter found in next week': [
      ['Lump of glitter bursts, and gets into next week', 'A lump of glitter burst in a taxi, and it is in the engine, the road and next week. Somebody will have to tell next week.'],
      ['The glitter reaches next week', 'A lump of glitter burst in a carriage, and is now in next week. We shall print next week’s edition early, so as to see.'],
    ],
    'Passenger looks very well': [
      ['Passenger looks lovely, covered in glitter', 'The passenger was covered in glitter, and people kept stopping the car to tell them so. The stars have the same trouble.'],
      ['The passenger’s glitter is admired in the street', 'The passenger was covered in glitter, and was stopped again and again. The fifth Duke paid for the same effect, in 1512.'],
    ],
    'Glitter to be found for years': [
      ['Glitter leaves taxi, but not all of it', 'The passenger threw the glitter out, and will be finding it for years. Glitter is the only thing that is never finished.'],
      ['A lump of glitter is cast out of a taxi', 'The glitter will be found about the city for years, and on everybody. We found some from 1694 last week, in the accounts.'],
    ],
    'Jeweller stops traffic for glitter': [
      ['Man cries at lump of glitter, and buys it', 'The man was a jeweller, and he stopped the whole road for some glitter. A jewel is a stone that has been looked at for long enough.'],
      ['A jeweller weeps upon the highway, at glitter', 'The jeweller stopped every carriage for a lump of glitter, and paid for it. The crown jewels have not moved anybody since 1667.'],
    ],
    'Lump of glitter gets out at opera': [
      ['Lump of glitter goes to opera, by taxi', 'A lump of glitter wore a seat belt, and left some of itself on the passenger. People do that as well, but it is harder to see.'],
      ['A lump of glitter is conveyed to the opera', 'The glitter had its seat belt done up for it. In 1730 the opera was lit with candles, and nobody there was so well turned out.'],
    ],
    'Couple stop to look at mantelpiece': [
      ['Couple want glitter for shelf, but have no shelf', 'Keith and Marge had glitter and no mantelpiece, so they stopped to look at one. A mantelpiece is a shelf that is proud of a fire.'],
      ['Keith and Marge stop to consider a mantelpiece', 'Keith and Marge had some glitter for a mantelpiece, but no mantelpiece. In 1541 people had one first, and then looked for something.'],
    ],
    'Every lump of glitter gone': [
      ['Zip likes shiny things, so glitter is gone', 'A driver took every lump of glitter, and then he went too. He was two streets away when he was last anywhere.'],
      ['The city’s glitter is removed, by Zip', 'The driver took every lump of glitter in moments. The royal treasure took a month to steal, in 1403, and they left a note.'],
    ],
  }),

  /* How you say it */
  ...asking('If a spell is said wrong, who is it rude to?', {
    'Third way to say “hex” found': [
      ['Passenger finds new way to say “hex”', 'There were two ways to say “hex”, and two wizards. Now there is a third, and the wizards are coming over together.'],
      ['The passenger mispronounces “hex”, to wizards', 'The passenger found a third way to say “hex”, and both wizards are coming to discuss it. The second was also a mistake, in 1345.'],
    ],
    'Taxi now wheelbarrow': [
      ['Taxi becomes wheelbarrow, after wizards’ row', 'The passenger said “hex” correctly, and the taxi is now a wheelbarrow. A wheelbarrow is a taxi with the other wheels taken out.'],
      ['A wizard reduces a carriage to a wheelbarrow', 'The passenger pronounced “hex” correctly, and this is what it does. The wizards have been saying it wrong since 1409, to be safe.'],
    ],
    'Cough settles nothing, pleases both': [
      ['Passenger coughs, and wizards both agree with it', 'Two wizards heard the cough, and both nodded, as it was how they say “hex”. A cough is a word for when there are too many words.'],
      ['A cough soothes a war between wizards', 'Two wizards both took a cough for the right way to say “hex”. The treaty of 1533 was also settled by a cough, and held until lunch.'],
    ],
    'War over, street to be told': [
      ['Wizards’ war ends, and street has to be told', 'Two wizards found that they had both been right. Somebody has gone to tell the street, as the street was in the middle of it.'],
      ['The Wizards’ War is concluded, and both won', 'The wizards both claim to have been right from the start. The street will be informed by messenger, as is proper.'],
    ],
    'Bollard turns into swan': [
      ['Bollard becomes swan, and is cross about it', 'Two wizards went back to their fight, and a bollard was standing nearby. Swans hiss because they used to be something else.'],
      ['The wizards promote a bollard to swan', 'Two wizards changed a bollard, without looking. Swans belong to the crown by a law of 1281, and the council has lost a bollard.'],
    ],
    'Wizard says “sorry” wrong': [
      ['Wizard says “sorry” wrong, and it is a spell', 'A nun made two wizards apologise, and one of them said it in a way that was a spell. They have started again.'],
      ['A wizard’s apology is offered, and mispronounced', 'A nun had asked two wizards for an apology. Their war has begun again, and this time it is about “sorry”, which is a harder word.'],
    ],
    'Both wizards to write to somebody': [
      ['Wizards stop fighting, to write angry letters', 'A witch told two wizards that their word was only a cough with a hat on. Nobody can fight and write at the same time.'],
      ['Two wizards withdraw, to write letters', 'A witch called their word a cough with a hat on. They have gone to write to somebody, and we have cleared a space.'],
    ],
  }),

  /* Something on the roof */
  ...asking('Does a dragon know that it is not allowed?', {
    'Dragon takes taxi home': [
      ['Dragon likes taxi, and takes it home', 'The dragon lives in a chimney. People keep their fires in the same place, so they must have got it from the dragons.'],
      ['A dragon carries off a taxi, to a chimney', 'The dragon took the taxi home to a chimney. In 1212 a dragon took princesses, who could at least be ransomed.'],
    ],
    'Dragon purrs, taxi comes unglued': [
      ['Dragon purrs, and taxi stops being one piece', 'Everything that was glued came off. It turns out that a taxi is mostly glue, with some wheels to keep it in.'],
      ['A dragon purrs, and a carriage is undone', 'Everything that was glued has come apart. The coaches of 1650 were held with nails, and no dragon had anything to say about it.'],
    ],
    'Taxi gains sunroof': [
      ['Dragon sneezes, and taxi has hole in roof', 'The dragon was very sorry. A dragon’s sneeze is the same as a person’s, except that it goes through.'],
      ['A dragon apologises for a sneeze', 'The sneeze left a hole in a carriage’s roof, and the dragon was ashamed. We have not had an apology from one since 1138.'],
    ],
    'Dragon tells passenger about day': [
      ['Dragon flies taxi, and talks the whole way', 'The dragon had enjoyed its day, and wanted to tell somebody. Nobody ever asks a dragon about its day, because of the fire.'],
      ['A dragon carries a taxi, and chats', 'The dragon flew the taxi most of the way, and described its day. The dragon of 1303 did neither, and we had to build a wall.'],
    ],
    'Dragon fetches tree': [
      ['Dragon is thrown a stick, and brings back a tree', 'The passenger threw a stick, and the dragon fetched a tree. A tree is a stick that has not been broken off yet.'],
      ['A dragon is thrown a stick, and fetches a tree', 'The dragon came back with a tree, and would like that thrown as well. The forest has written to us, and wants the tree back.'],
    ],
    'Dragon follows woman for six streets': [
      ['Dragon follows Tiny, who scratched it', 'A driver scratched a dragon behind the wing, and it followed her for six streets. Other people went another way, to give them room.'],
      ['Tiny leads a dragon through the city, on foot', 'The dragon followed a driver who had scratched its wing, for six streets. The last to lead one so was Saint Swerve, in 1104.'],
    ],
    'Dragon not a bird, says form': [
      ['Taxi finds that dragon is not a bird', 'The taxi has a setting for birds, and a dragon is not one. It is filling in a form about the difference, which is mostly the fire.'],
      ['A dragon is refused the title of bird, by CABBY', 'The carriage only had a setting for birds, and is writing to somebody about it. The heralds settled it in 1365, and in colour.'],
    ],
    'Dragon breathes, driver breathes back': [
      ['Barry Burst turns out to be as hot as dragon', 'A dragon breathed on a driver, and he breathed on it. Then it went and stood further away, to be polite.'],
      ['Barry Burst answers a dragon in kind', 'The dragon breathed on a driver, and he breathed on it, and it withdrew. In 1303 this took an archbishop and two hundred men.'],
    ],
  }),

  /* Both of them */
  ...asking('Who does the procession wave at, if everybody is in it?', {
    'Guild of Queues has new member': [
      ['Passenger joins queue of the Guild of Queues', 'The passenger had joined the Guild of Queues, and was at the back of it. Everybody in a queue is at the back of somebody.'],
      ['The Guild of Queues admits a passenger, last', 'The passenger was placed at the rear, as is the custom. The guild was founded in 1145, and the founder is nearly at the front.'],
    ],
    'Taxi float marked down': [
      ['Taxi in procession is asked what it is', 'The taxi had joined a procession, and said that it was a taxi. A judge took a point off, as it was very like one.'],
      ['A taxi float is marked down, for realism', 'A taxi joined a procession as a taxi, and looked exactly like one. In 1601 a float of the siege was so good that we surrendered.'],
    ],
    'Taxi goes by with Butchers': [
      ['Taxi is given hat, and becomes a butcher', 'The taxi went by with the rest of the butchers. Anybody can be a butcher, if they have the hat.'],
      ['A taxi is received among the Butchers', 'The taxi was given a hat, and a place behind the cleavers. We opposed the admission of taxis in 1907, and still do.'],
    ],
    'Whole procession follows taxi': [
      ['Whole procession goes wherever passenger goes', 'Somebody had given the passenger the big stick. Whoever holds the big stick is in front, and whoever is in front knows the way.'],
      ['The passenger leads both processions, by staff', 'The passenger was handed the staff, and both guilds followed them to their appointment. The old king had to ask.'],
    ],
    'Rival guilds both insist on going last': [
      ['Two guilds are polite at each other, in road', 'The guilds are each waiting for the other to go first, which is the rudest thing they know. It is a fight, but with manners in it.'],
      ['Two guilds each refuse to go first', 'Neither will go first. It is an insult of the old sort, and we have not seen it done so well since 1478.'],
    ],
    'Guilds agree about noise': [
      ['Two guilds agree, for once, that it is loud', 'A driver’s music was louder than both guilds put together. They had not agreed about anything since the wall went up.'],
      ['The guilds are united by a taxi’s noise', 'A driver’s music drowned both processions, and they agreed to be offended. They had agreed on nothing since 1177.'],
    ],
    'Two guilds fall in behind taxi': [
      ['One word turns two processions round', 'A driver said one word, and both guilds followed him, in step. He has been asked to come back next year and say it again.'],
      ['Maximus Fareus commands two guilds, who obey', 'A driver gave one order, and they fell in behind him. The old king was obeyed like that in 1398, on a good day.'],
    ],
    'Knight salutes sixty guilds': [
      ['Knight asks after sixty guilds’ mothers', 'The knight saluted sixty guilds, one at a time, and asked after their mothers. It is a safe question, as everybody has had one.'],
      ['Sir Pouncealot salutes sixty guilds, in turn', 'A knight saluted every guild in turn, and asked after their mothers. It took a while. It was always supposed to.'],
    ],
  }),

  /* Another one of you */
  ...asking('If both of them are the passenger, which one is late?', {
    'Taxi stuck in Tuesday': [
      ['Taxi goes through portal, and it is Tuesday', 'The taxi has to wait in the portal until it is today. Days take a day each, which is how everybody knows how long one is.'],
      ['A taxi is detained in Tuesday, by a portal', 'The taxi went into a portal, and must remain there until today. The portal of 1422 led to a Sunday, and people brought sandwiches.'],
    ],
    'Taxi comes out upside down': [
      ['Taxi comes out of portal the other way up', 'Everybody was very kind about the taxi being upside down. Being upside down is the right way up, for somebody on the other side.'],
      ['A taxi leaves a portal, upon its roof', 'The taxi went into a portal the right way up, which is all that was asked of it. We were very civil about it.'],
    ],
    'Step was signposted': [
      ['Step in portal is found exactly where sign said', 'The passenger had read the sign, and then there was a step. Signs are usually about something, so it is worth looking.'],
      ['The portal’s step is where it was stated to be', 'The passenger had read the sign, and found the step all the same. The sign went up in 1712, after the Duchess.'],
    ],
    'Passenger looked so young': [
      ['Passenger sees self going into portal', 'The passenger came out of a portal near its other end, and saw themselves going in. They looked so young. It was a minute ago.'],
      ['The passenger meets their former self', 'The passenger came out of a portal as they went in, and thought how young they looked. We feel the same about 1388.'],
    ],
    'Passenger waves to self': [
      ['Two passengers wave, and they are both them', 'The second passenger was coming out of a portal, and looked tired. They looked as if they knew how it ended.'],
      ['The passenger is greeted by themselves', 'The passenger waved, and waved back. One of them came out of a portal, and looked as if there was something we ought to know.'],
    ],
    'Portal has door round back': [
      ['Portal turns out to have back door', 'A driver used to know the man who had the back door, and they went in through a cupboard. Most things have a back, if somebody asks.'],
      ['A portal is entered by the tradesmen’s door', 'The portal has a cupboard round the back, known to the driver. In 1505 there was a man in there, and he took hats.'],
    ],
    'Portal to be left there on Friday': [
      ['Professor finds portal that she has not left yet', 'The professor will put the portal there on Friday, and she has the key to it today. This makes sense, if it is read backwards.'],
      ['A portal is claimed by its future owner', 'A professor says that she will leave it there on Friday. We have put it in Friday’s paper, and we are running late.'],
    ],
    'Man tries to catch portal changing': [
      ['Man goes in and out of portal, to surprise it', 'A driver says that the portal changes when he is not looking. Everything does that, so it is very good of him to check.'],
      ['Norman keeps watch on a portal, from both sides', 'The driver goes into the portal, and out, and in again, in case it changes. We kept a man at the east gate for that, until 1744.'],
    ],
  }),

  /* The troll’s side of it */
  ...asking('If the troll is on strike, who is not paying him?', {
    'Trolls ask passenger to say few words': [
      ['Trolls want to know what passenger thought', 'A troll asked the passenger to think about his strike, and then all the others wanted to hear. Thinking is quicker than saying it.'],
      ['The passenger addresses the striking trolls', 'The passenger was asked for a few words upon the strike, by every troll there. The last to give any, in 1688, had to move abroad.'],
    ],
    'Passenger wouldn’t live under bridge': [
      ['Passenger is asked to live under bridge, pauses', 'A troll had asked, and the pause was the answer. A bridge is a roof that was meant for a river, so most people would have to think.'],
      ['The passenger hesitates, before a striking troll', 'The passenger was asked if they would live beneath a bridge, and took too long. The troll’s people have lived there since 1240.'],
    ],
    'Troll lets it go': [
      ['Troll asks if passenger really thought about it', 'The passenger said that they had thought about the strike, and he let it go. Thinking cannot be seen, so he had to trust them.'],
      ['The striking troll accepts the passenger’s word', 'The passenger said that they had thought about the troll’s strike, and he believed them. In 1240 he would have checked.'],
    ],
    'Troll carries taxi over bridge': [
      ['Troll carries taxi, as somebody liked his bridge', 'The passenger had told the troll that it was a nice bridge. It was always a nice bridge, but somebody has to say it.'],
      ['A compliment is paid to a bridge, and its troll', 'The troll was so moved that he carried the carriage over it. The bridge was built in 1240, and had never been told.'],
    ],
    'Passenger shouts “BRIDGE”': [
      ['Passenger holds end of troll’s sign, and shouts', 'The troll’s sign was long, and they had the end that said “bridge”. They shouted it whenever he nodded, in case it fell off.'],
      ['The passenger joins in a troll’s strike', 'The passenger held one end of the sign, and shouted “bridge” when the troll nodded. The cries of 1659 were longer, and ruder.'],
    ],
    'Man joins troll’s strike': [
      ['Man who is not troll joins trolls’ strike', 'A driver told a troll on strike that he knew how it felt. It is called solidarity, because it is harder to push over.'],
      ['Barry Crumb takes up the troll’s cause', 'The driver is not a troll, but told one that he knew how it felt. The last man to do so, in 1311, had not been asked either.'],
    ],
    'Troll offered combat, then biscuit': [
      ['Knight offers troll fight, and also biscuit', 'Nobody had ever offered the troll both. A biscuit is for after, but sometimes it is better to have it first.'],
      ['A knight challenges the troll, with a biscuit', 'The knight offered single combat, and then a biscuit, and the troll moved aside. In 1336 there was no biscuit, and it took all day.'],
    ],
    'Troll wins chair and second bridge': [
      ['Troll on strike gets chair, Sundays and a bridge', 'A driver got the troll a chair and a bridge at a red light. A red light is when nobody can go, so people have time to be fair.'],
      ['The striking troll’s terms are met, by Priya', 'A driver settled the troll’s terms while the light was red. The Treaty of the River took seven years, and nobody got a chair.'],
    ],
  }),

  /* A knot */
  ...asking('What does a broom do when it has swept everywhere?', {
    'Brooms want it in writing': [
      ['Sixty brooms would like “sorry” written down', 'The brooms brought a pen, a wizard and sixty copies. Sorry is easy to say, and hard to spell when somebody is watching.'],
      ['The brooms require an apology in writing', 'The passenger apologised aloud, and the brooms declined it. They brought a pen, a wizard and sixty copies, as was done in 1500.'],
    ],
    'Mop accepts brooms’ apology': [
      ['Passenger says sorry to mop by mistake', 'The mop was very nice about it. A mop is a broom that has been crying.'],
      ['A mop accepts an apology meant for brooms', 'The passenger had apologised to a mop. Mops have been mistaken for brooms since 1821, and have never once said so.'],
    ],
    'Broom leans on passenger': [
      ['Broom comes down from knot, and has a lean', 'A broom leaned on the passenger, and the others went home. Brooms lean on things because nobody has told them they can sit.'],
      ['A broom rests upon the passenger', 'The broom came down and leaned for a while, and the rest went home. We had a page who did the same, from 1612 to 1631.'],
    ],
    'Brooms sweep road for taxi': [
      ['Brooms make road so clean that people are in it', 'Sixty brooms swept it for the taxi, all the way there. Now that it is clean, nobody knows where to put their feet.'],
      ['Sixty brooms sweep the road for a passenger', 'Sixty brooms swept the road, all the way to the appointment. It was last done for a queen, in 1560, and she had asked.'],
    ],
    'Brooms go into smaller knot': [
      ['Brooms stop, to work out why they are cross', 'The passenger asked what the apology was for, and they could not agree. They have made a smaller knot, so as to hear each other.'],
      ['The brooms adjourn, to a smaller knot', 'The passenger had asked what the apology was for. The council of 1372 had the same trouble, and is still in there.'],
    ],
    'Brooms gone before count of three': [
      ['Brooms do not wait to hear Doris say three', 'A driver began to count, and they went when she got to two. Nobody knows what comes at three, because nobody has ever waited.'],
      ['The brooms disperse, at the count of two', 'A driver had promised to count to three. We had a nurse who counted, in 1840, and we have never found out either.'],
    ],
    'Witch uses broom’s full name': [
      ['Broom is told off by its whole name', 'A witch knew one of them, and used all of its names. When that happens it is best to come down, even if it was not them.'],
      ['A witch addresses a broom in full', 'A witch did it, and all sixty brooms came down at once. The full name was last used on the sixth Duke, who also came down.'],
    ],
  }),

  /* Any other business */
  ...asking('If the dead can vote, what do the living do?', {
    'Dead read minutes from 1340': [
      ['Dead hold meeting, and read out the last one', 'Last time was in 1340. A meeting is how people remember what they forgot to do, so this one has a lot to get through.'],
      ['The dead read the minutes of 1340, at last', 'The dead are upon the first item, and the passenger sat through it. We were at that meeting. We had hoped it was forgotten.'],
    ],
    'Worms vote too close to call': [
      ['Dead hold vote about worms', 'The dead are voting about worms, and it is very close. Everybody there knows a worm, so it is hard to be fair.'],
      ['The dead divide upon the question of worms', 'The passenger was present for the vote, which is very close. The vote of 1340 was about bells, and was also close.'],
    ],
    'Dead vote to let taxi go': [
      ['Dead agree that passenger’s taxi should go', 'The dead were asked if there was any other business, and somebody had a taxi. The dead are in no hurry, but they know what one is.'],
      ['The dead carry a motion, to release a taxi', 'The motion was that the taxi should go, and nobody objected. The dead have always been the best at committees.'],
    ],
    'Dead vote for lie down': [
      ['Dead agree to lie down again', 'The passenger suggested lying down, and nobody had ever said anything so popular. Nobody had asked them to get up, either.'],
      ['The dead resolve to lie down', 'The passenger proposed lying down, and it was carried at once. It is the first sensible motion in this city since 1340.'],
    ],
    'Man at back “not dead” either': [
      ['Man at meeting of dead is also not dead', 'The passenger told a meeting of the dead that they were not dead, and so did a man at the back. There may be more of them.'],
      ['A gentleman among the dead is not dead', 'The gentleman had told the meeting that he was alive, and nobody had written it down. The passenger said the same, and was let go.'],
    ],
    'Two of the dead aren’t': [
      ['Two of the dead found to be still going', 'A doctor knew that two of the dead were alive, and had been paid not to say. Now they are paying the passenger as well.'],
      ['Two members of the dead are found alive', 'A doctor had been paid not to say which two, and so now has the passenger. The membership list has not been checked since 1455.'],
    ],
    'Dead all settling in nicely': [
      ['Dead stand up for Mr Mortimer, who asked', 'The driver asked the dead if they were settling in, and they were. Then he put the chairs away, because somebody has to.'],
      ['The dead rise, for Mr Mortimer', 'The driver asked after the comfort of the dead, and put the chairs away himself. We have not seen such manners since 1340.'],
    ],
    'Driver owes dead money': [
      ['Mr Vesper would rather not see the dead', 'The driver owes most of the dead money, and wanted to go round the back. They cannot spend it, but they do remember.'],
      ['The dead notice a debt, and Mr Vesper', 'A driver owes most of the dead money, and asked to go round the back. A debt of the old sort outlives everybody he knew.'],
    ],
  }),

  /* Brooms only */
  ...asking('If it is on the form, does that make it a broom?', {
    'Taxi sweeps street, misses bit': [
      ['Taxi sweeps street, to be a broom', 'A broom inspector said that it had missed a bit. Everybody misses a bit, which is why there is always somewhere to sweep.'],
      ['A taxi sweeps the street, for an inspector', 'The taxi swept a street to prove that it was a broom, and missed a bit. The sweepers of 1590 also missed it. It has a plaque.'],
    ],
    'Inspector fetches longer form': [
      ['Broom inspector needs more paper', 'The inspector said that the taxi was a very wide broom, and has gone for a longer form. Paper comes in sizes because of this.'],
      ['The broom inspector’s form is found too short', 'The inspector considers the taxi a wide broom, and has gone for a longer one. Forms were longer in 1780, and nobody finished them.'],
    ],
    'Taxi passed as roadworthy broom': [
      ['Taxi is now officially a broom', 'An inspector ticked “broom” and “roadworthy”, and never looked up. A form cannot see what it is about, so it has to trust people.'],
      ['A taxi is certified as a broom', 'The taxi is also a roadworthy one, says the form. The city’s records are never wrong, so it has been a broom since this morning.'],
    ],
    'Taxi cleared to four hundred feet': [
      ['Taxi passes as broom, may go very high, does not', 'The taxi passed as a broom, and may fly up to four hundred feet. It used about six, as it is best to start low.'],
      ['A taxi is licensed to fly, as a broom', 'The taxi may ascend to four hundred feet, and got to about six. In 1266 the Bishop went higher, without a licence, and we lost him.'],
    ],
    'Taxi in wrong queue': [
      ['Taxi found to be in queue for brooms', 'The right queue was behind the taxi, so it let that one go past. The same thing happens with time, but slower.'],
      ['A taxi is directed out of the queue for brooms', 'The taxi had been in the queue for brooms, and let the right one pass. In 1611 there was one queue, and everybody was in it.'],
    ],
    'Broom “perfectly normal”, says man': [
      ['Man says broom is normal, so now it is not', 'An inspector had not been worried, until a driver said not to be. Nobody ever says that a chair is a perfectly normal chair.'],
      ['Steve Normal vouches for a broom, unwisely', 'A driver called the broom perfectly normal, and the inspector looked again. The spy of 1655 was also called perfectly normal.'],
    ],
    'Inspector has heard enough': [
      ['Couple argue about broom until they are let go', 'One said that the taxi was not a broom, and the other asked how they would know. The inspector did not want to find out.'],
      ['A domestic dispute ends a broom inspection', 'A couple could not agree whether their taxi was a broom, and were let go. The siege was lifted in the same way, says a diary.'],
    ],
    'Broom inspector fails own inspection': [
      ['Broom inspector is inspected, and is upside down', 'The inspector’s clipboard was the wrong way up, and a driver turned it round. It said that the inspector had failed.'],
      ['A broom inspector is found wanting', 'A driver turned her clipboard the right way up, and failed her. The inspectors of 1702 were inspected daily, before breakfast.'],
    ],
  }),

  /* Daisies */
  ...asking('Are the daisies passengers now?', {
    'Taxi lost in own wood': [
      ['Taxi grows into wood, and is lost in it', 'The passenger got out for some air, and now cannot find the car. It is in there somewhere, being a tree.'],
      ['A taxi is lost, in a wood of its own', 'The wood began with a witch and some moss, and now nobody can find the car. The Great Forest began in 1180, when a man parked.'],
    ],
    '“Daisies” turn to look': [
      ['Flowers in taxi turn to look', 'The flowers are not daisies. Daisies only look at the sun, so the passenger may have been very bright.'],
      ['The flowers in a taxi turn to look', 'The flowers in the taxi were thought to be daisies. The court gardener of 1499 could tell a daisy at a glance, and was also watched.'],
    ],
    'Daisies picked, rattle back': [
      ['Daisies were holding taxi together', 'The passenger picked some, and the rattle came back. It is best to ask what a flower is doing before it is picked.'],
      ['The passenger picks a bouquet from a taxi floor', 'The flowers had been curing a rattle, which has returned. The third Duke did the same in 1463, and lost a county.'],
    ],
    'Nobody will drive on daisies': [
      ['Daisies clear road, by being nice', 'The daisies came up all along the road, and nobody else wanted to drive on them. The witch did, as she had put them there.'],
      ['The road is planted with daisies', 'Nobody would drive over the daisies but the witch. It is the first time since 1508 that the road has looked as if somebody owned it.'],
    ],
    'Bee gets into taxi': [
      ['Nobody mentions daisies in taxi, and bee gets in', 'The driver said nothing about the flowers, and nor did the passenger. The bee did not say anything either, but louder.'],
      ['A bee is admitted to a taxi, for the daisies', 'The bee came for the daisies, which nobody had mentioned. In 1718 a bee required an introduction, and usually a hive.'],
    ],
  }),

  /* Give way */
  ...asking('Who does a sign give way to?', {
    'Road sign “fought like lion”': [
      ['Knight beats road sign, and stays with it', 'The knight said that the sign had fought like a lion, and is waiting with it until somebody comes. Lions do not often have poles.'],
      ['A road sign falls to a knight, in fair combat', 'The sign came down on the bonnet, and the knight has promised to wait until it is collected. That was the custom in 1355.'],
    ],
    'Knight draws with road sign': [
      ['Knight and road sign agree to fight every year', 'The knight and the sign had a draw, so they will fight again every year. That is how birthdays work as well.'],
      ['A knight’s duel with a road sign is drawn', 'The knight and the sign will fight again every year, and he has written down the date. It is the first such fixture since 1599.'],
    ],
    'Knight straightens road sign': [
      ['Knight knocks down road sign, and puts it back', 'The knight was sorry when the sign fell. It is standing up again, and it still says to give way, so it must have meant it.'],
      ['A knight makes amends to a road sign', 'The knight knocked a sign flat, and then stood it up and straightened it. The treaty of 1333 was signed in much the same spirit.'],
    ],
    'Road sign gives way': [
      ['Road sign does what it says, and gives way', 'The sign said to give way, and then it gave way. A sign that keeps its word is called a promise.'],
      ['A road sign yields to a knight', 'The sign gave way, and he bowed to it, and went first. That is exactly how it was done in 1227. We wept.'],
    ],
    'Passenger gives way beautifully': [
      ['Passenger gives way to road sign, for knight', 'The passenger gave way beautifully, and he was moved. Giving way is when one person goes second, so that there can be a first.'],
      ['The passenger yields to a road sign, by request', 'The passenger gave way with great feeling, and took some time. The squires of 1400 practised for a year before they were let out.'],
    ],
  }),

  /* Formerly Street */
  ...asking('Does a street know its name, or only the people in it?', {
    'Street renamed, ribbon cut': [
      ['Street named after passenger, who cuts ribbon', 'The street wanted a new name, and it chose theirs. Now that it has their name, it may come when they are called.'],
      ['A street is named for the passenger', 'The passenger has a street now, and was obliged to cut the ribbon. The last to be given a street was a horse, in 1722.'],
    ],
    'Street takes it personally': [
      ['Street does not like the name it was offered', 'The street wanted to know what the passenger meant by it. Nobody knows what they mean until somebody asks, and then it is too late.'],
      ['A street is offended by a new name', 'The street asked the passenger what they meant by it. It was called something else in 1296, and has never forgiven that either.'],
    ],
    'Street tries out new name': [
      ['Street practises its new name', 'The street was saying it to itself as the taxi went by. People do that as well, in the bath.'],
      ['A street is heard trying out a name', 'The street was repeating it quietly as the carriage passed. The first Duke rehearsed his in the same way, for a week.'],
    ],
    'Street becomes different street': [
      ['Street turns into other street, to help taxi', 'The passenger gave it the name of the street they wanted, and it became that street. The other one may have to find a new name.'],
      ['A street obliges the passenger, by changing', 'The street took the name of the one they wanted, and so became it. We recorded the same courtesy in 1466, from a bridge.'],
    ],
    'Street blushes': [
      ['Street goes quiet, and its stones go warm', 'The passenger said that they liked its name. A street cannot smile, so warm stones are the only way to tell if it is happy.'],
      ['A street is complimented, and blushes', 'The cobbles are warm. We remember when they were laid, in 1571, and nobody said anything kind to them then.'],
    ],
    'Street remembered by first name': [
      ['Street takes taxi all the way, to say thank you', 'A driver had called it by its first name, and nobody ever does. It has been waiting at the corner ever since it was a field.'],
      ['A street is greeted by its first name', 'The street was so pleased that it carried the taxi there itself. Its first name has not been used since 1366, by anybody but us.'],
    ],
  }),

  /* In the stone */
  ...asking('If the sword is stuck, who is the stone working for?', {
    'New ruler to attend meeting on bins': [
      ['Passenger pulls sword from stone, gets the bins', 'The sword came out of the stone, so they are in charge of everything. Most of everything turns out to be bins.'],
      ['A new sovereign is summoned, about the bins', 'The passenger drew the sword from the stone, and must now attend to the bins. In 1405 this took a coronation first.'],
    ],
    'Sword moves a bit': [
      ['Sword nearly comes out of stone', 'Everybody saw the sword move, and would like the passenger to do it again. Nearly is very hard to do twice.'],
      ['The sword in the stone is seen to stir', 'The crowd would like the passenger to stay, and do it again. We have been watching it since 1288, and we agree.'],
    ],
    'Certificate for not moving sword': [
      ['Passenger gets certificate for not moving sword', 'The sword stayed where it was, and they were given a small certificate that says so. The stone should have one too.'],
      ['The sword in the stone declines the passenger', 'The passenger was given a small certificate. In 1205 people were given a cold bath, and told to be grateful.'],
    ],
    'Nobody had thought of stone': [
      ['Passenger picks up stone, sword comes too', 'Everybody had been pulling the sword, because it was the part that looked like it came out. The road is clear now.'],
      ['The stone is lifted, sword and all', 'The passenger moved the stone out of the road. It was put there in 1205, and nobody had ever suggested moving it.'],
    ],
    'Passenger buys nice gloves': [
      ['Passenger buys gloves, instead of pulling sword', 'Everybody thought that they had already had a go, because of the gloves. Gloves are a very good way to have done something.'],
      ['The passenger buys gloves, and avoids a sword', 'The passenger was taken for somebody who had tried the sword, and let past. The old king never tried it either. He had good gloves.'],
    ],
    'Knight queues for own sword': [
      ['Sword in stone turns out to be somebody’s', 'A knight had left the sword there in the spring, while he tied his boot. He is in the queue for it, because it is only fair.'],
      ['The sword in the stone is claimed by a knight', 'A knight put the sword down in the spring, to tie his boot, and is now in the queue for it. We had dated it to 1205.'],
    ],
    'Sword, stone and man moved': [
      ['Tiny moves sword, stone and man to pavement', 'A driver carried the sword, the stone, and somebody who had not let go. He had been pulling for a while, and deserved the lift.'],
      ['Tiny moves the sword and stone to the pavement', 'A driver put the stone on the pavement, with the sword, and a man who had not let go. It had been in the road since 1205.'],
    ],
    'Sword “a bit small”': [
      ['Sword comes out of stone, but is the wrong size', 'A driver drew the sword, said that it was a bit small, and put it back. The stone has been told not to worry.'],
      ['Xandria draws the sword, and puts it back', 'A driver found the sword a bit small, and put it back. We were at the forging, in 1205, and it was thought large.'],
    ],
  }),

  /* Free samples */
  ...asking('Who tests a potion, if everybody is being polite?', {
    'Passenger worn in wrong direction': [
      ['Passenger drinks potion, becomes hat, is worn', 'The passenger drank a potion, and somebody tried them on and walked off. A hat goes where its head goes, so it is often late.'],
      ['The passenger is mistaken for a hat', 'The passenger had been turned into a hat, and was worn off in the wrong direction. The first Duke was a hat for most of 1210.'],
    ],
    'Taxi goes back for own passenger': [
      ['Driver looks for passenger, who is there', 'The passenger had drunk a potion, and could not be seen. The driver went back to find them, and took them along to help look.'],
      ['A driver goes back for an invisible passenger', 'The passenger had become invisible, and was thought to have got out. In 1320 a driver would have felt the weight.'],
    ],
    'Horses mostly saying “horse”': [
      ['Horses found to be saying “horse”', 'The passenger drank a potion, and could understand horses. It is a very short language, but it has everything they need.'],
      ['The speech of horses is translated, as “horse”', 'The horses are mostly saying “horse”. We suspected it in 1433, and paid a scholar to confirm it. He became a horse.'],
    ],
    'Passenger faster than taxi': [
      ['Potion makes everything slow except passenger', 'The passenger had drunk a potion, so they got out and pushed the taxi. Time is only slow if somebody is watching it from outside.'],
      ['The passenger gets out, and pushes the taxi', 'A potion had slowed everything but them, and they got out and pushed. It is how the first taxi was demonstrated, in 1896.'],
    ],
    'Passenger drives, to be polite': [
      ['Passenger drives taxi, so as not to drink potion', 'The passenger told the man with the potions that they were driving. Then they had to drive, or it would have been a lie.'],
      ['The passenger takes the wheel, out of courtesy', 'The passenger had told a man that they were driving, and so they drove. A lie was corrected in the same way in 1490, with an army.'],
    ],
    'Potions fine, says doctor on ceiling': [
      ['Doctor says potions are fine, from ceiling', 'The doctor drank all three, to be sure. The ceiling is the best place to say it, as nobody can argue up there.'],
      ['Dr Voss pronounces the potions safe, from above', 'The doctor drank all three, and gave her opinion from the ceiling. We have not had a doctor so high since 1664.'],
    ],
    'Drain says thank you': [
      ['Drain is given potion, and is grateful', 'A witch poured a potion into a drain, and it said thank you. Drains swallow everything all day, and nobody ever asks if it was nice.'],
      ['A drain thanks a witch, for a potion', 'A witch poured a potion down a drain, and it thanked her. The drains of this city date from 1390, and have never spoken.'],
    ],
  }),

  /* The chosen one */
  ...asking('Who chose the person who does the choosing?', {
    'Chosen one fetches shopping': [
      ['Chosen one is chosen to get shopping', 'The shop was up a mountain. The map was for finding it, and the sword was for the string on the parcel.'],
      ['A prophecy is found to concern groceries', 'The passenger was sent up a mountain for a man’s shopping. The prophecies of 1300 were about kings, but kings ate as well.'],
    ],
    'Prophecy starts before rivers': [
      ['Man tells passenger prophecy from the beginning', 'The prophecy started before there were any rivers, so the first part was mostly dry land. It got to the passenger much later.'],
      ['A man recites a prophecy, from before rivers', 'The prophecy begins before there were rivers. The second Duke heard it in 1350, and moved one so as to finish sooner.'],
    ],
    'Very small sword changes hands': [
      ['Chosen one gets sword, and gives it away', 'The prophecy said to pass the sword on to somebody else. That is how most prophecies work, and nobody minds.'],
      ['The chosen one passes on a very small sword', 'The passenger had the sword for a moment, and then the next person had it. In 1310 it was a full-sized sword. It has been washed.'],
    ],
    'Appointment was foretold': [
      ['Prophecy says passenger should go to appointment', 'The passenger was going there anyway, so the prophecy came true very quickly. The road had been swept, in case it was one.'],
      ['The passenger’s appointment was foretold', 'A man in a hood had the appointment in writing, and the road was swept. A prophecy has not come true so promptly since 1214.'],
    ],
    'Quest goes to car behind': [
      ['Passenger’s quest moves back one car', 'The passenger said that the chosen one was in the car behind. A man in a hood went there, and everybody in it got out.'],
      ['A quest is declined, and passed to a rear car', 'The passenger named the car behind, and everybody in it got out. No quest has begun with a queue since 1277.'],
    ],
    'Quest over by next corner': [
      ['Quest finished at next corner, was a cat', 'A knight said yes before he had been told what it was. It was a cat, and most things are, if somebody waits.'],
      ['A knight completes a quest, before hearing it', 'A knight accepted at once, and by the next corner it was done. It was a cat. In 1338 he would have got a song.'],
    ],
    'Other chosen one has folder': [
      ['Chosen one is Auntie Cassandra, she says', 'The driver says that she is the chosen one, and always has been. A man in a hood is reading her folder, to see if it is true.'],
      ['Auntie Cassandra is chosen, and has the papers', 'The driver is a chosen one too, and has a folder. The man in the hood is reading it. In 1234 the chosen had no documents.'],
    ],
  }),

  /* Cards, please */
  ...asking('Who checks the cards of the Guild of Cards?', {
    'Third guild says it’s their street': [
      ['Third guild man arrives, to stop the first two', 'The third man was from the Guild of Men Who Stop Cars, and it was his street. Now they must begin again, so that he can stop it.'],
      ['A third guild claims the right to stop a taxi', 'The Guild of Men Who Stop Cars says that the street is theirs. The other two must begin again, which is the old way, and we approve.'],
    ],
    'Rival guilds share witness': [
      ['Two guilds both choose passenger as witness', 'The guilds were having a row, and each asked the passenger to see it. The passenger saw it twice, so it must have happened.'],
      ['The passenger is witness to two guilds at once', 'The guilds each chose the passenger, which is the most that they have agreed upon in years. A witness in 1525 was paid in geese.'],
    ],
    'Guild cards all out of date': [
      ['Guild men’s cards turn out to be old', 'Two guild men looked at their cards, said nothing, and went home. A card is only true for a while, and then it is a bookmark.'],
      ['The guilds’ cards are found to have lapsed', 'The guilds’ two men went home, and nothing was said. Our own card lapsed in 1502, and we have been very careful since.'],
    ],
    'Guild men arrest each other': [
      ['Two guild men arrest each other at once', 'The street went very quiet after that. It is hard to say which of them was taken away, as they were both holding on.'],
      ['Officers of two guilds arrest one another', 'The street was then very quiet. We have not known such peace since 1429, when it was done to the whole council.'],
    ],
    'Guild of Passengers elects president': [
      ['Passenger is elected, by everybody in guild', 'The passenger joined the Guild of Passengers, and was the only one in it. They let themselves through, as presidents do.'],
      ['The passenger is made president, of themselves', 'The passenger joined the Guild of Passengers, and was elected by the whole of it. It is the first honest election since 1412.'],
    ],
    'Man says he’s in “the normal one”': [
      ['Man says that he is in the normal guild', 'Nobody had heard of the normal guild, but he was very sure. There are sixty guilds, so it would be strange if one was normal.'],
      ['Steve Normal claims membership of a guild', 'When asked which, he said “the normal one”. There was a Normal Guild until 1740, and nobody could say what it did.'],
    ],
    'Both guilds work for same man': [
      ['Two guild men find out who they both work for', 'A driver asked two guild men, and they both said that it was him. He was so proud of them that the taxi could go.'],
      ['Two guilds have one master, and he drives a taxi', 'The master of both was driving the taxi, and was very proud of them. The guilds were founded in 1150 to prevent exactly this.'],
    ],
  }),

  /* A day off */
  ...asking('What is a gargoyle for, if it is not on a roof?', {
    'Gargoyle sits in front, taxi tips up': [
      ['Gargoyle sits in front of taxi, so back goes up', 'The gargoyle is made of stone, so the passenger could see a lot more of the sky. Most people have to go outside for that.'],
      ['A taxi is tilted, by a gargoyle', 'The gargoyle sat in front, and the rear wheels left the road. It was carved for a tower in 1298, and towers do not tip.'],
    ],
    'Gargoyle “can’t help it”': [
      ['Rain comes out of gargoyle, all over dashboard', 'The gargoyle cannot help it, as that is what it was made for. Everybody has something they do when it rains.'],
      ['A gargoyle performs its duty, inside a taxi', 'The rain came, and then came out of the gargoyle’s mouth. We have watched it do this since 1298, from below.'],
    ],
    'Gargoyle likes everybody’s shoes': [
      ['Gargoyle sees city from ground, and likes shoes', 'The gargoyle had only ever seen the tops of people’s heads. Shoes are the part of a person that is nearest to where they are going.'],
      ['A gargoyle passes comment upon our shoes', 'The gargoyle has not seen shoes before, as it usually looks from a roof. They have improved since 1298. Little else has.'],
    ],
    'Gargoyle pulls face at junctions': [
      ['Gargoyle makes face, and other cars let taxi go', 'The gargoyle did it at every junction, and nobody went in front. Faces were invented so that people would know when to stop.'],
      ['A gargoyle proves useful at junctions', 'The gargoyle pulled a face at each junction, and nobody went in front. It was made for that, and has been at it since 1298.'],
    ],
    'Gargoyle looks down on taxi': [
      ['Gargoyle goes back up, to look down on taxi', 'There was no room for the gargoyle in the taxi, so it went back to its roof. It is good at looking down, as it was carved like that.'],
      ['A gargoyle is refused a seat in a taxi', 'The gargoyle has gone back to its roof, and is looking down at the taxi. It has done it to us since 1298. We have got used to it.'],
    ],
    'Gargoyle asked for its left side': [
      ['Gargoyle has a left side, it turns out', 'A driver asked to see its left side, and nobody ever had. It has gone back up to tell the others.'],
      ['Gloria Flash asks a gargoyle for its best side', 'The gargoyle was asked for its left side, which had been against the wall since 1298. It has gone to tell the others.'],
    ],
  }),

  /* Wolf, goat, cabbage */
  ...asking('What did the wolf think the cabbage was for?', {
    'Goat eats map, meter and door': [
      ['Goat eats taxi, starting with the map', 'After the map, it had the meter, and most of a door. A wolf came along as well, and sat very close to it.'],
      ['A goat eats a taxi, in good company', 'The goat ate the map, the meter and most of a door. A wolf sat beside it, and behaved as the old king did at a banquet.'],
    ],
    'Goat taken over, and back': [
      ['Goat goes over crossing, and then comes back', 'A man had to get a wolf over as well, and he says that it is nearly right. The cabbage is waiting, as it always does.'],
      ['A goat is taken across the road, and returned', 'There is also a wolf, and their owner says that it is nearly right. The city solved it in 1251, by eating the cabbage.'],
    ],
    '“Thank goodness,” says goat': [
      ['Goat gets away from wolf, and says so', 'The goat got out on the other side, and was very pleased. It had been next to a wolf for some time, and that is hard to enjoy.'],
      ['A goat gives thanks upon crossing the road', 'The goat got over, and said “thank goodness”. Few arrivals in this city have been so sincere since 1603.'],
    ],
    'Goat knows better way over': [
      ['Goat knew the way over all along', 'The goat goes over every day, and it has a better way. Nobody had asked it, because it was the goat.'],
      ['A goat is found to know the road better', 'The goat crosses every day, and its way is the better one. We have had surveyors since 1617, and none of them was a goat.'],
    ],
    'Man down to wolf': [
      ['Man is left with wolf, and that is all', 'The passenger took his cabbage, and when they looked back there was just the wolf. It is not known where the goat was.'],
      ['A gentleman with a goat is reduced to a wolf', 'The passenger drove off with the cabbage, and the goat is not to be found. We put it to the wolf, who declined to comment.'],
    ],
    'Woman carries wolf, goat and man': [
      ['Tiny solves old puzzle, by picking it up', 'A driver took a wolf, a goat and a cabbage over under one arm. Then she went back for their owner, as he was part of it.'],
      ['Tiny answers the riddle of the wolf and goat', 'A driver carried the wolf, the goat and the cabbage together, and then the man. Scholars had asked for eight hundred years.'],
    ],
    'Wolf told to sit, everybody sits': [
      ['Everybody sits down, because wolf was told to', 'A witch told the wolf to sit, and it did. So did the man and the passenger, in case they were the wolf.'],
      ['A witch tells a wolf to sit, and all do', 'The witch told a wolf to sit, and everybody sat. It was the first time since 1351 that everybody in this city did the same thing.'],
    ],
    'Goat gets gold star': [
      ['Goat gets star for something Singh worked out', 'A driver solved the puzzle in his head, and gave the star to the goat. The goat had been the hardest part, so it was fair.'],
      ['A goat is awarded a gold star, by Singh', 'A driver had solved the riddle in his head, as he once set it for homework. The scholars of 1370 needed a boat, and a second goat.'],
    ],
  }),

  /* Broken down */
  ...asking('If the horse says it is not the horse, who is it?', {
    'Horse has list': [
      ['Horse was the problem with cart, and has a list', 'The horse had been waiting for somebody to say so. It is a long list, as horses do not get many chances.'],
      ['A horse confesses to stopping a cart, at length', 'The cart had stopped because of the horse, which has a list of grievances. The cavalry of 1757 had one too. It was mostly the Duke.'],
    ],
    'Horse stops chewing': [
      ['Cart is missing a wheel, and horse went quiet', 'There was a wheel missing, and the horse stopped chewing when it was mentioned. Horses do not eat wheels, as a rule.'],
      ['A cart loses a wheel, and the horse says nothing', 'The horse had been chewing until somebody mentioned the wheel. We do not accuse anybody. We only mention the chewing.'],
    ],
    'Horse never told about handbrake': [
      ['Handbrake stopped cart, which was news to horse', 'The handbrake was on, and nobody had told the horse about it. The horse must have thought that carts were just like that.'],
      ['A cart-horse was never told of the handbrake', 'The brake was on, and the horse had been pulling against it. We have never been informed of anything either, since 1388.'],
    ],
    'Horse and cart “just went”': [
      ['Cart mends itself, by leaving', 'The passenger was looking underneath, and then there was no underneath. The cart had gone, and so had the horse.'],
      ['A cart departs during its own inspection', 'The passenger stood up, and the horse and cart had gone. A horse in 1819 would have said goodbye.'],
    ],
    'Everybody believes horse': [
      ['Everybody agrees that it was not the horse', 'The people round the broken cart nodded, and the horse nodded as well. It is very hard to argue with something that nods.'],
      ['A horse’s word is accepted, about a cart', 'The horse said that the fault was not its own, and everybody nodded, the horse included. It is how the council of 1392 was cleared.'],
    ],
    'Knight pushes cart himself': [
      ['Knight lets horse go, and pushes cart himself', 'The knight undid the straps, and the horse went to see Gladys. He is pushing the cart himself, and nobody knows who Gladys is.'],
      ['A knight takes the place of a horse', 'The knight freed a cart’s horse, to visit his own, and pushed the cart himself. We have not seen that since 1301, and we stood up.'],
    ],
  }),

  /* What can happen anywhere, and only goes like this here */
  ...asking('If the king is in disguise, who is being the king?', {
    'Taxi now mostly army': [
      ['Taxi found to have army in it', 'A man in a crown got in, and then his brother, and his brother had an army. It must have been a very small war.'],
      ['The king brings his army, by taxi', 'The king got in, and his brother, and the army that his brother had brought. In 1407 they marched, and it was better for the boots.'],
    ],
    'King asleep on passenger': [
      ['King falls asleep on passenger', 'There is a law about waking a king, so nobody did. It is not known how long a king sleeps, as nobody may find out.'],
      ['The king falls asleep upon the passenger', 'There is a law about waking the king, and we wrote it, in 1395. The passenger did not move, as is right.'],
    ],
    'King matches coins, pays half': [
      ['King matches the money, so he pays with it', 'A king held each coin next to his face, to check. Coins have a face on them so that they know who to belong to.'],
      ['The king pays his half of a taxi fare', 'The king held each coin beside his face, for comparison. The likeness was good. In 1290 they were of a frog, and caused trouble.'],
    ],
    'Passenger made duke, has to share': [
      ['Passenger is made into half a duke, by king', 'A king made them a duke, and there is one already, so they have to share. It is not known which half does the waving.'],
      ['The passenger is created a duke, in part', 'The king paid the fare, and made the passenger a duke. There is one already. The last two to share fell out over a river, in 1432.'],
    ],
  }),
  'Dragon asleep on gate': [
    ['Dragon is found where map said it would be', 'The map said “Here be dragons”, and there was one dragon. It was asleep on the gate, so nobody could go back out.'],
    ['An old map is vindicated, by a dragon', 'The map has said “Here be dragons” since 1217, and now there is one, asleep upon the gate. We never doubted that map.'],
  ],

  /* Where they were going */
  'Spelling test fills tank': [
    ['Passenger spells ten words, and six can swim', 'The passenger spelled ten out of ten, and six of the answers are in a tank. It is important to spell things right, if they can swim.'],
    ['The passenger spells ten words, and fills a tank', 'Ten words were spelled correctly, and six of them had to go in the tank. In 1444 a pupil spelled “moat”, and we all got out.'],
  ],
  'Student marked absent, vanishes': [
    ['Late student is marked absent, and vanishes', 'The passenger was late, so the teacher marked them absent, and it worked. It wore off at lunch, as nobody is absent for lunch.'],
    ['A late student is struck off, and disappears', 'The passenger was marked absent, and ceased to be anywhere until lunch. Teachers of the old sort could do that with a look.'],
  ],
  'Broom passes test, sweeps mayor': [
    ['Broom is so happy that it sweeps up mayor', 'The broom had passed its test, and swept the floor, the street and the mayor. He is now the cleanest part of the city.'],
    ['The mayor is swept up, by a licensed broom', 'The broom had passed its test, and swept up the mayor in its joy. No mayor has been swept since 1561, and that one had asked.'],
  ],
  'Broom gets licence by itself': [
    ['Broom passes its test without any person', 'The passenger was late, so the broom went in by itself. Now it has a licence, and it is not sure that they should have one.'],
    ['A broom is licensed in its own right', 'The broom did not wait for the passenger, and got its licence. It is the first to do so without a witch since 1561.'],
  ],
  'Passenger claims for wings': [
    ['Passenger is treated as a dragon, for tax', 'The passenger ticked the wrong box for tax, and was let off the fire. They get a bit back for the wings, which they have not got.'],
    ['The passenger is taxed as a dragon', 'The passenger was excused the fire damage, and repaid a little for the wings. The dragon of 1303 paid in full, and in sheep.'],
  ],
  'Passenger at large, says tax office': [
    ['Tax office looks for dragon, who is passenger', 'The passenger was late for the tax office, so they are down as a dragon at large. A knight called round, and left his card.'],
    ['The passenger is declared a dragon at large', 'The tax office has the passenger down as a dragon. A knight called, and left his card. In 1303 he would have left the sword in.'],
  ],
  'Half-price carpet goes up': [
    ['Half-price carpet goes up, which is half of it', 'The passenger had paid half price for it, and that was for the first half. The other half is coming down, and is extra.'],
    ['A flying carpet goes up, as was paid for', 'The carpet was half price, and went up beautifully. In 1503 a carpet also came down, and that was included.'],
  ],
  'Carpet leaves without buyer': [
    ['Flying carpet gets tired of waiting for buyer', 'The passenger was late for the carpet, and it went. Nobody bought it, so it must have bought itself.'],
    ['A flying carpet departs, unpurchased', 'The carpet had waited for the passenger, and then it went. One of the old school would have waited, and been walked on.'],
  ],
  'Secret guild turns out to be candles': [
    ['Secret guild has a secret, and it is candles', 'The guild would not say what its secret was until they had sworn. It is always something, and this time it was candles.'],
    ['The secret guild is the Candlemakers', 'The passenger swore, and was told, and tried not to look disappointed. We were sworn in 1421. It was candles then as well.'],
  ],
  'Drains man joins secret guild': [
    ['Man comes about drains, joins secret guild', 'The passenger was late, so a secret guild swore in whoever was there. He can still do the drains, but he has to keep it secret.'],
    ['A secret guild admits the man about the drains', 'The passenger was late, and a man had come about the drains, and now he is treasurer. He is the first since 1600 to be any use.'],
  ],
  'Button found, with better coat': [
    ['Lost button comes home, with a better coat', 'The passenger had asked for the button back, and it came with a better coat. Perhaps it got cold.'],
    ['A lost button is returned, and has done well', 'The button was asked for in the spring, and has come home with a much better coat. Sons of this city used to do that, in 1760.'],
  ],
  'Passenger given dry sock': [
    ['Passenger asks for lost button, gets sock', 'The passenger was late for their button, and it had been put with the socks. A sock is bigger, so they may have done well.'],
    ['The passenger seeks a button, and gets a sock', 'The passenger’s button had been filed among the hosiery. The sock is very dry, which is more than the shrine could say in 1681.'],
  ],
  'Door cleared, leaves by other door': [
    ['Door is found not guilty, and leaves by a door', 'The door was free to go, but not by itself, so it was carried out through another door. The other door was not charged.'],
    ['A door is acquitted, and carried out by another', 'The passenger carried the door from the court, through a different one. It is the first to be let off since 1520.'],
  ],
  'Front door sent inside': [
    ['Guilty front door has to be an inside door', 'The court found the door guilty, so it has to be an inside door now. It will not see the postman again, which was the point.'],
    ['A front door is sentenced to the interior', 'The passenger was late, and the door was found guilty. In 1520 it would have been hanged, and nobody could have told the difference.'],
  ],
  'Tree to think about apology': [
    ['Tree gets apology, and needs time to think', 'The passenger said sorry for leaning on a tree. It will write to their grandchildren, which for a tree is quite soon.'],
    ['A tree receives the passenger’s apology', 'The passenger apologised for leaning upon a tree, and a reply is expected in about a century. We have cleared the post for it.'],
  ],
  'Tree sets off to find passenger': [
    ['Tree leaves forest, to find passenger', 'The passenger was late, so the tree is coming to them. It should be there in about sixty years, if it goes straight.'],
    ['A tree sets out in search of the passenger', 'The tree is expected in sixty years. We remember the last one to set out, in 1606, and it has almost arrived.'],
  ],
  'Troll handed candle': [
    ['Troll is handed candle, and it was not thrown', 'The passenger handed a troll a candle, and nobody had ever done that before. He had always had to catch things.'],
    ['A housewarming gift is put in a troll’s hand', 'The gift was a candle, for his new house. Things have only ever been thrown at him, and we are sorry to say that some were ours.'],
  ],
  'Guests eat chairs at housewarming': [
    ['Troll’s party runs out of chairs, by eating them', 'The passenger was late, and missed a very nice chair. A chair is a table for one person, so it was probably an honest mistake.'],
    ['The furniture is eaten at a troll’s housewarming', 'The passenger arrived too late for the chairs, which were very good. The first Duke’s feasts went the same way, by the table.'],
  ],
  'Stranger arrives, as foretold': [
    ['Prophecy comes true, and then there is no more', 'The prophecy said that a stranger would come, and one did. Everybody had thought that there would be another page.'],
    ['The passenger fulfils a prophecy', 'A stranger was to come in the afternoon, and came. The prophecy had no second page. We had always suspected the binding.'],
  ],
  'Wrong stranger made king': [
    ['Man stops to ask directions, and is made king', 'The passenger was late, so a man who only wanted directions was crowned. He still does not know where he is, but it is his now.'],
    ['The wrong stranger is crowned, in error', 'The man was crowned when he had only stopped for directions. We crowned one like that in 1436, and he was the best we ever had.'],
  ],
  'Ghost asks tenant to use doors': [
    ['Ghost lets flat to somebody with feet', 'The ghost asked the passenger to use the doors, as he has had trouble before. Walking through walls is rude, if they are his walls.'],
    ['A ghost accepts a living tenant', 'The ghost has asked the passenger to use the doors. The haunted lodgings of 1720 had no doors, and no complaints.'],
  ],
  'Flat goes to quiet couple': [
    ['Ghost lets flat to two people who are very quiet', 'The passenger was late, and a ghost gave the flat to a couple. They have been dead for years, so it will be easy to keep tidy.'],
    ['A ghost lets his flat to the dead', 'The passenger was late, and the flat went to a quiet couple, dead for years. We recommended the dead as tenants in 1733.'],
  ],
  'Dead get through to passenger': [
    ['Dead hold séance, and passenger answers', 'The passenger knocked once for yes, and the dead were very excited. It was about the noise, as it usually is with neighbours.'],
    ['The dead reach the living, about the noise', 'The passenger knocked once, for yes, and the dead were delighted. It concerned the noise. We have been complaining since 1388.'],
  ],
  'Living don’t exist, say dead': [
    ['Dead decide that nobody living is there', 'The dead held a séance, and the passenger was late, so nobody knocked. It is a reasonable mistake, if nobody ever answers.'],
    ['The dead conclude that the living do not exist', 'The passenger was late, and nobody knocked at the séance. We have felt the same way ourselves, since 1890.'],
  ],
  'Guilds furious, in right order': [
    ['Every guild is cross at dinner, but in order', 'The passenger did the seating plan, and everybody was angry in the right place. That is all a plan can do.'],
    ['The guilds are seated for dinner, and offended', 'The guilds were furious in the correct order, thanks to the passenger’s plan. In 1415 the plan was a fight, and it was quicker.'],
  ],
  'Every guild sits at head of table': [
    ['Guilds’ dinner table is found to have only heads', 'The passenger was late, so every guild sat at the top. The table goes round the corner now, and nobody is at the bottom.'],
    ['Every guild is seated above every other', 'There was no seating plan, as the passenger was late. The table now goes round the corner. The first Duke’s went round a hill.'],
  ],
  'Baby dragon sleeps right through': [
    ['Baby dragon sleeps, and passenger sits still', 'The passenger sat so still that they are cooked on one side. It is what happens to anybody near a dragon, so it went well.'],
    ['A baby dragon sleeps, by the passenger', 'The passenger sat by a dragon without moving, and is now done on one side. The nurse of 1303 did not move either, and is a monument.'],
  ],
  'Dragon joins in at opera': [
    ['Baby dragon sings along, and opera is over', 'The passenger was late, so the baby dragon had to be taken along. There is nothing after a dragon, so it was the end.'],
    ['The opera is lost, to a baby dragon', 'The passenger was late, so the baby was taken along, and sang. The opera of 1711 also ended in fire, and got three encores.'],
  ],
  'Skull wins quiz': [
    ['Skull wins quiz, as it remembers every king', 'The passenger’s team won, as their skull had worked for most of them. A skull is a head that has finished, so it has time to think.'],
    ['The quiz is won by a skull, who knew everybody', 'The skull knew every king, and had served most of them. We were not invited, though we also knew them, and they knew us.'],
  ],
  'Turnip not to blame for quiz loss': [
    ['Turnip comes second in quiz, for passenger', 'The passenger was late, so a turnip sat in for them. It did not know any answers, but it did not get any wrong either.'],
    ['A turnip takes the passenger’s place at a quiz', 'The team came second, and nobody blames the turnip. We had thought that turnips were finished, as a force, in 1624.'],
  ],
  'Guest asks for five more minutes': [
    ['Woman sleeps a hundred years, wants five more', 'The guest at the inn said minutes and not years, but nobody can be sure. The passenger is to knock again in a hundred years.'],
    ['A guest sleeps a century, and asks for more', 'The guest has had a hundred years already. The passenger has been engaged to knock at the end of the next hundred as well.'],
  ],
  'Guest overstays by a century': [
    ['Guest sleeps on, as passenger did not knock', 'The passenger was late, so the guest has gone into another hundred years. She will be very surprised by the bill, eventually.'],
    ['A guest at an inn outstays her century', 'Nobody knocked, so the guest will be charged for another. We were once charged for an afternoon, in 1790, and have never gone back.'],
  ],
  'Crown arrives slightly warm': [
    ['Crown is warm, so passenger tried it on', 'The passenger had been told not to try the crown on, and had been told twice. A crown is the only hat that remembers.'],
    ['The king’s crown is delivered, and has been worn', 'The crown was warm, and there was a line upon the passenger’s head. A page tried it on in 1480, and nobody told the king.'],
  ],
  'King crowned with pie dish': [
    ['King is crowned with something for pies', 'The passenger was late with the crown, so they used a pie dish. He says that it is the first one that has ever fitted.'],
    ['The king is crowned with a pie dish', 'The dish is the only crown that has ever fitted the king, so he has kept it. The crown of 1399 was also a dish. Nobody says so.'],
  ],
  'Frog only wanted a lift': [
    ['Frog is kissed by palace, and is still frog', 'The frog had only wanted a lift. It is hard to say so, when somebody is already kissing.'],
    ['The palace kisses a frog, to no purpose', 'The frog was only a frog, and had only wanted a lift. The prince of 1290 was also a frog, but had the decency to change.'],
  ],
  'Prince found in coat pocket': [
    ['Frog turns into prince, in passenger’s pocket', 'The passenger was late, and midnight came while the frog was in there. A pocket is not meant for princes, as they are bigger.'],
    ['A prince is discovered in the passenger’s pocket', 'The prince had been a frog until midnight. The pocket was not built for him, and neither, we recall, was the throne of 1290.'],
  ],

  /* What was going on */
  'Shower perfectly ordinary, for ponds': [
    ['Frogs fall as rain, but ponds do not mind', 'The sky rained frogs, which is ordinary for a pond. A pond is where frogs go when they have finished being rain.'],
    ['The city is rained upon, by frogs', 'We recall the frogs of 1207, which were larger, and knew their place. Everybody ought to have a hat.'],
  ],
  'Stay in, say wizards, from indoors': [
    ['Wizards say to stay inside, from inside', 'The wizards were inside already, to test it. There is a storm of spells, and the signposts keep changing their minds.'],
    ['The wizards advise us to stay in, from indoors', 'The wizards told us all to stay in, and said it from indoors. In 1418 one stood out in the storm, and people knew where he was.'],
  ],
  'Wind enchanted, nobody wants to ask': [
    ['Wind is magic today, and nobody asked it why', 'The wind is behind everybody today, and it makes everything faster. Nobody wants to ask who did it, in case it was them.'],
    ['The wind has been enchanted, without us', 'The wind is behind everybody, and nobody will say who did it. The wind of 1266 was also enchanted, and took a bishop.'],
  ],
  'Wishes granted, while stocks last': [
    ['Rainbow grants wishes, if it has any left', 'The wishes are only small ones, and there is a form. A wish is a thing that was going to happen, if somebody else was in charge.'],
    ['The council grants minor wishes, by rainbow', 'The wishes are subject to approval, and to there being any. In 1190 they were larger, and the council was a turnip by teatime.'],
  ],
  'Hail valuable, and stuck to everybody': [
    ['Hail is worth money, but will not come off', 'The hail is made of glitter, and it is very beautiful. Nobody can spend it, because it is on everybody’s trousers.'],
    ['A valuable hail of glitter falls upon the city', 'The hail is glitter, and it will not come out of the upholstery. The last valuable hail, in 1621, was coins, and it hurt.'],
  ],
  'Wizards can’t agree, street now frog': [
    ['Street is turned into frog, over one word', 'Two wizards cannot agree how to say a spell, and the street was in the middle. It is not known what the frog thinks.'],
    ['Two wizards quarrel, and a street is a frog', 'The wizards disagree about the saying of one spell. In 1345 it was two spells, and the cathedral was a duck until spring.'],
  ],
  'Dragon safe, insurers disagree': [
    ['Dragon escapes, and is not dangerous yet', 'The dragon is on the roofs, and it has not hurt anybody yet. The insurance company thinks that “yet” is an important word.'],
    ['The dragon has escaped, again', 'The dragon is said to be harmless, by all but the insurers. The dragon of 1303 was said to be harmless, by the dragon.'],
  ],
  'Procession upsets Guild of Processions': [
    ['Guild of Processions says procession is wrong', 'The Guild of Processions has complained about a procession. It is not clear who to, as they are the ones who do processions.'],
    ['The Guild of Processions dislikes a procession', 'The guild does not like the procession, which we also think is too short. In 1497 it took three days, and people were born in it.'],
  ],
  'Other side of portal may be Tuesday': [
    ['Portal opens, and it might be Tuesday', 'People go in one end and come out the other, which is how doors work. Nobody knows who left it open.'],
    ['A portal opens, without notice', 'We were given no warning, and nor was Tuesday. The portal of 1422 was announced for a month, and opened on time.'],
  ],
  'Troll wants less insulting bridge': [
    ['Troll goes on strike, for a nicer bridge', 'The troll says that the bridge he has is insulting. A bridge cannot say anything, so it must be the shape.'],
    ['The river troll goes on strike', 'The troll would like a bridge that is less insulting. It was built in 1240, to insult him, and it has done its duty.'],
  ],
  'Queue of brooms forms committee': [
    ['Brooms stop in air, to have a meeting', 'The brooms were stuck in a queue, so they made a committee. A committee is a queue that has sat down.'],
    ['The city’s brooms assemble, and will not move', 'The brooms have formed a queue, and the queue has formed a committee. The council was founded in the same way, in 1166.'],
  ],
  'Meeting to last until everyone’s dead': [
    ['Dead hold meeting, and have questions', 'The meeting will last until everybody there is dead, and most of them are. They have a lot of questions saved up.'],
    ['The dead hold a meeting, upon old business', 'The meeting is to last until everybody is dead. The meeting of 1340 was the same, and the minutes are still being read.'],
  ],
  'Brooms told to dismount': [
    ['Brooms are asked to get off themselves', 'The annual inspection is on, and nobody is allowed to ride into it. Nobody knows how a broom gets off itself.'],
    ['The annual inspection of brooms begins', 'All are to dismount, brooms included. It was first held in 1266, after the Bishop.'],
  ],

  /* What the witch and the knight can do about it */
  'Taxi mended, smells of turnips': [
    ['Witch mends taxi with string, and something else', 'The witch added a third thing, which she would not name. It smells of turnips, so nobody will ever know what it was.'],
    ['A taxi is repaired, by witchcraft and turnips', 'String and nettles were used, and it smells of turnips. The palace coach was mended in this way in 1577, and smells of them still.'],
  ],
  'Shield “very brave”, says knight': [
    ['Knight tells shield that it was brave', 'The knight told his shield that it had been very brave. It said nothing, as the brave ones do not like to talk about it.'],
    ['A knight commends his shield for bravery', 'The knight praised his shield himself, after it took the blow. A shield was knighted in 1419, and nobody could carry it again.'],
  ],

  /* Drivers who didn’t come */
  'Witch called out to urgent hedge': [
    ['Witch does not come, as a hedge needed her', 'Hedges are slow, so an urgent one must have been urgent for years. The passenger was not urgent, so they waited.'],
    ['A hedge has more need of a witch than us', 'The hedge was urgent, and the passenger was not. The one at the palace was urgent from 1538 to 1570, and was never seen to.'],
  ],
  'Knight challenged by No Entry sign': [
    ['Knight cannot come, as No Entry sign said so', 'The sign told a knight that there was no entry, and he has stayed to argue. The passenger was not on the sign at all.'],
    ['A knight is detained, by a No Entry sign', 'The knight’s challenge was a No Entry sign, and he could not refuse. We have not had a better excuse for a carriage since 1609.'],
  ],
};
