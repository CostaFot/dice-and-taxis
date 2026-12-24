import type { Covers, Take } from '../../../game/edition.ts';

/** What Marnie would like to know is the same however it went, so it’s only written down once. */
const asking = (question: string, covers: Covers): Covers =>
  Object.fromEntries(Object.entries(covers).map(([news, [[headline, story], barnaby]]) => [news, [[headline, story, question] as Take, barnaby]]));

/** What Marnie and Barnaby make of what only ever happens in Fantasy City: Marnie first. It works like the list in `../normal.ts`. */
export const FANTASY_LOCAL: Covers = {
  /* One of the frogs */
  ...asking('If it rains frogs, where did they evaporate from?', {
    'Frogs queue for windscreen wiper': [
      ['Frogs line up to go side to side', 'They are queuing for a ride on a windscreen wiper, and there is a height limit. This is how funfairs began.'],
      ['The frogs form an orderly queue', 'They waited in turn upon a windscreen, and observed a height limit. It is more than the lords managed in 1714.'],
    ],
    'Frog doesn’t take eyes off passenger': [
      ['Frog on wiper keeps looking at passenger', 'It went left, and right, and left, and never looked away. A frog’s eyes are on the outside, so it can do that.'],
      ['A frog stares, and does not apologise', 'It rode a windscreen wiper, and looked only at the passenger. The portrait of the old king does the same, and is far less damp.'],
    ],
    'Frog hops off, nothing said': [
      ['Frog gets off, and nobody mentions it', 'A frog came down with the rain, sat on a taxi, and went. Not saying anything is also a thing to say.'],
      ['A frog is dismissed, without a word', 'It hopped off the windscreen, and nobody spoke of it again. The old court dealt with most of its dukes in that way.'],
    ],
    'Traffic stops for frog': [
      ['Frog signals, and is obeyed', 'It held on to a taxi, put out one arm, and everybody stopped. It is the only known use for a frog’s arm.'],
      ['The traffic yields to a frog', 'It put out an arm from a windscreen, and every carriage stopped. There has not been a constable with such presence since 1833.'],
    ],
    'Frog asks for Royal Palace': [
      ['Frog knows where it is going', 'It said “Royal Palace” to a taxi, and nothing else. It may have been a prince, or it may have just liked the sound of it.'],
      ['A frog requests the Royal Palace', 'It sat in front, and gave its destination as though it were expected. The gates opened for worse, in 1551.'],
    ],
    'Frog dropped off at puddle': [
      ['Frog only wanted a puddle', 'The driver took it there, and it waved. A frog that comes down with the rain has missed its stop.'],
      ['A frog is escorted to its puddle', 'It was set down with every courtesy, and waved until the carriage had gone. We have seen ambassadors leave with less.'],
    ],
    'Frogs told to get down at once': [
      ['Frogs get down when told', 'A witch knew one frog’s mother, so they all got down at once. Everybody has a mother, even if they came down with the rain.'],
      ['The frogs are sent home', 'A witch mentioned one of their mothers, and they all climbed down. The city’s mothers have kept order since 1283.'],
    ],
  }),

  /* It’s a pumpkin now */
  ...asking('Which is a pumpkin more like, a taxi or a soup?', {
    'Taxi goes soft, shoe lost': [
      ['Taxi turns into pumpkin, then into soup', 'The passenger was in it up to the ankles, and lost a shoe and the steering wheel. It is always a shoe, in the stories.'],
      ['A carriage is lost to the lightning', 'It became a pumpkin, and then it became worse. A shoe was lost. In the old tale the shoe was found, and a prince came of it.'],
    ],
    'Mice say they’re horses': [
      ['Mice turn up, and are nearly horses', 'A taxi had turned into a pumpkin, and some mice came and said that they were horses. They have the right number of legs.'],
      ['The horses are mice', 'A carriage became a pumpkin, and some mice came forward to draw it. We have not seen such volunteers since the siege of 1602.'],
    ],
    'Pumpkin rolls downhill': [
      ['Taxi finds out what round is for', 'It was a pumpkin by then, and it rolled. If it had been uphill, it would have had to be a different vegetable.'],
      ['A pumpkin descends a hill', 'It had been a taxi, and it went down, and that was all. The third Duke left office in the same way, in 1459.'],
    ],
    'Pumpkin takes first prize': [
      ['Taxi wins prize for being a vegetable', 'It had been struck by lightning and become a pumpkin, so it was very fresh. A rosette was pinned on it, and the road was shut.'],
      ['A pumpkin is honoured above its station', 'It was a taxi until this morning, and now it has a rosette and a closed road. We spent forty years asking for a closed road.'],
    ],
    'Pumpkin turns back into taxi': [
      ['Taxi gets over being a pumpkin', 'It took four minutes, and the seat belt was last to change back. Some things are a pumpkin for longer than others.'],
      ['A pumpkin is returned to service', 'The spell wore off in four minutes, and left a smell of soup. In 1230 a spell lasted, and people planned around it.'],
    ],
    'Taxi door eaten in good faith': [
      ['Driver eats part of taxi, which was a pumpkin', 'He thought that it was for sharing. If a door can be eaten, it was always food, and only pretending.'],
      ['A door is eaten, and the eater is sorry', 'The carriage was a pumpkin at the time, which is no excuse. At the siege we ate the doors, and they were oak.'],
    ],
    'Taxi seats “always were green”': [
      ['Taxi comes back with the wrong seats', 'A witch turned a pumpkin into a taxi again, and the seats came back green. Pumpkins are green first, so it may not be finished.'],
      ['A repair is made, with a key', 'A witch scratched a mark with it, and the pumpkin was a taxi once more. The seats are green. We have noticed.'],
    ],
  }),

  /* Something behind you */
  ...asking('Does the wind know where it is going?', {
    'Wind drops four hundred pages': [
      ['Wind writes book, and lets go of it', 'It was four hundred pages long, and they went everywhere. Nobody will ever know what order they were in.'],
      ['The wind publishes, and at length', 'It wrote four hundred pages, and let them go in the road. We have published since 1388, and never once dropped it.'],
    ],
    'Wind tries on taxi sign': [
      ['Wind takes sign, to see if it suits it', 'It took the sign off the top of a taxi, and tried it on. Nobody can see the wind, so it has never known what it looks like.'],
      ['The wind removes a sign from a carriage', 'It wished to wear it. The weathercock on the cathedral was put up in 1377 so that the wind would have something of its own.'],
    ],
    'Wind says well done': [
      ['Wind turns out to be nice', 'It only wanted to tell the passenger well done. Most people are against it, because of hats.'],
      ['The wind pays a compliment', 'It came up behind a taxi, cleared its throat, and said “well done”. We have had nothing so kind from it since 1820.'],
    ],
    'Wind gives taxi lift': [
      ['Wind carries taxi, so that it can chat', 'It was going the same way. People used to say that the wind talks, and now we know that it was only waiting for company.'],
      ['A taxi is carried by the wind', 'It was lifted from the road, so that they might talk. The last to travel so was a Bishop, in 1266, and he had not asked.'],
    ],
    'Wind looks in at other window': [
      ['Wind looks in at both windows', 'The first window was put up, so it went round to the other one. It has never been inside anything, and wonders what it is like.'],
      ['The wind is refused, and looks in', 'A window was closed to it, and it tried the other one. In the old palace it came in by forty windows, and was a guest.'],
    ],
    'Wind gets solo at last': [
      ['Wind plays music for six streets', 'A driver opened the roof, and it did a solo. The wind has always been in music, but only behind the flutes.'],
      ['The wind is given a solo', 'A driver opened the roof, and it played for six streets. The cathedral organ has kept it on a short lead since 1434.'],
    ],
    'Man wants rematch with wind': [
      ['Man races wind, and asks it to start again', 'He says that it was ahead of him to begin with. He has gone back to do it again, so that it is fair.'],
      ['A driver demands satisfaction of the wind', 'He says that it had a start, and has gone back for another try. The first Duke declared war on the wind in 1208. It is still on.'],
    ],
  }),

  /* One minor wish */
  ...asking('If a wish comes true, was it a wish or only early?', {
    'Traffic wished away, and road': [
      ['Passenger wishes away traffic, gets no road', 'They wished that there was no traffic, and the road went with it. The two had only ever come as a set.'],
      ['A wish is granted, and a road is lost', 'The passenger wished for no traffic, and the road was taken away as well. Wishes once came with a warning, read out by a herald.'],
    ],
    'Passenger given very long minute': [
      ['Passenger asks for minute, and gets long one', 'It is still going on. A minute is only sixty seconds if nobody is watching it.'],
      ['A minute is granted, and outstays its welcome', 'The passenger asked for one, and is still having it. The old king’s minutes were like that, and nobody was allowed to mention it.'],
    ],
    'No gold left, spoons available': [
      ['Rainbow runs out of gold, has spoons', 'The passenger was given a nice one. Everybody looks for gold at the end of a rainbow, which is why there is none left.'],
      ['The rainbow is out of gold', 'The passenger was offered a spoon, and took it. The treasury has been in the same position since 1598, but without the spoon.'],
    ],
    'Passenger wishes taxi nearly there': [
      ['Taxi arrives without doing the middle part', 'The passenger wished that they were nearly there, and they were. The middle has to be somewhere, so somebody else may have it.'],
      ['A journey is shortened, by wish', 'The passenger wished to be nearly there, and was. The road was not consulted. It was laid in 1302, and is offended.'],
    ],
    'Clerk gets cushion': [
      ['Clerk wishes for cushion, and gets cushion', 'He had waited his whole life for it, and could not say anything. Some wishes are the right size.'],
      ['A clerk receives a cushion', 'The passenger gave up a wish so that he might have it. The clerks of 1344 were given a nail, and were better for it.'],
    ],
    'Man reads back of wish form': [
      ['Man finds lot of writing on back of form', 'He is reading it out, and has not been so happy for years. The back is where people put the part they meant.'],
      ['The small print of a wish is read aloud', 'A gentleman has begun, and is in high spirits. The proper length for a wish was settled in 1190, and it was one line.'],
    ],
    'Nun’s wish skips the queue': [
      ['Nun asks sky directly, and sky says yes', 'She did not fill in the form. There is a form for the sky, but it is very high up.'],
      ['A sister goes over the clerk’s head', 'She looked up, and it was done. The clerk has been asked to note it, and does not know which box to use.'],
    ],
    'Clerk holds up traffic with both hands': [
      ['Clerk stops traffic, because of one word', 'A driver read his form, and said “minor”. He held up the whole road with both hands, as it was all he had left.'],
      ['A clerk holds back the traffic', 'He used both hands, and she had only said “minor”. In 1766 the clerks were kept behind a grille, and we now see why.'],
    ],
  }),

  /* Through the roof */
  ...asking('What does glitter do in the dark?', {
    'Glitter found in next week': [
      ['Glitter gets into time', 'A lump of it burst in a taxi, and it is in the engine, the road and next week. Somebody will have to tell next week.'],
      ['The glitter reaches next week', 'A lump burst in a carriage, and is now in next week. We shall print next week’s edition early, so as to see.'],
    ],
    'Passenger looks very well': [
      ['Passenger looks lovely, and cannot help it', 'They were covered in glitter, and people kept stopping the car to tell them so. The stars have the same trouble.'],
      ['The passenger is admired in the street', 'They were covered in glitter, and were stopped again and again. The fifth Duke paid for the same effect, in 1512.'],
    ],
    'Glitter to be found for years': [
      ['Glitter leaves, but not all of it', 'The passenger threw it out, and will be finding it for years. Glitter is the only thing that is never finished.'],
      ['A lump of glitter is cast out', 'It will be found about the city for years, and on everybody. We found some from 1694 last week, in the accounts.'],
    ],
    'Jeweller stops traffic for glitter': [
      ['Man cries at glitter, and buys it', 'He was a jeweller, and he stopped the whole road for it. A jewel is a stone that has been looked at for long enough.'],
      ['A jeweller weeps upon the highway', 'He stopped every carriage for a lump of glitter, and paid for it. The crown jewels have not moved anybody since 1667.'],
    ],
    'Lump of glitter gets out at opera': [
      ['Glitter goes to opera by taxi', 'It wore its seat belt, and left some of itself on the passenger. People do that as well, but it is harder to see.'],
      ['The glitter is conveyed to the opera', 'It had its seat belt done up for it. In 1730 the opera was lit with candles, and nobody there was so well turned out.'],
    ],
    'Couple stop to look at mantelpiece': [
      ['Couple want glitter, but need shelf first', 'They had glitter and no mantelpiece, so they stopped to look at one. A mantelpiece is a shelf that is proud of a fire.'],
      ['A household stops to consider a mantelpiece', 'They had glitter to put upon it, and nothing to put it on. In 1541 people had the mantelpiece first, and then looked for something.'],
    ],
    'Every lump of glitter gone': [
      ['Somebody very quick likes shiny things', 'Every lump of glitter went, and so did he. He was two streets away when he was last anywhere.'],
      ['The glitter is removed, by a driver', 'He took every lump of it in moments. The royal treasure took a month to steal, in 1403, and they left a note.'],
    ],
  }),

  /* How you say it */
  ...asking('If a spell is said wrong, who is it rude to?', {
    'Third way to say “hex” found': [
      ['Passenger finds new way to say old word', 'There were two ways to say “hex”, and two wizards. Now there is a third, and the wizards are coming over together.'],
      ['The passenger mispronounces a spell', 'They found a third way to say “hex”, and both wizards are coming over to discuss it. The second way was also a mistake, in 1345.'],
    ],
    'Taxi now wheelbarrow': [
      ['Taxi has fewer wheels than before', 'The passenger said “hex” right, so the taxi is a wheelbarrow. It is a taxi with the other wheels taken out.'],
      ['A carriage is reduced to a wheelbarrow', 'The passenger pronounced “hex” correctly, and this is what it does. The wizards have been saying it wrong since 1409, to be safe.'],
    ],
    'Cough settles nothing, pleases both': [
      ['Passenger coughs in the middle of word', 'Both wizards nodded, as it was how they say “hex”. A cough is a word for when there are too many words.'],
      ['A dispute is soothed by a cough', 'It was taken for the right way to say “hex”, by both sides. The treaty of 1533 was also settled by a cough, and held until lunch.'],
    ],
    'War over, street to be told': [
      ['War ends, and street has to be told', 'Both wizards said that was what they had said. Somebody has gone to tell the street, because the street was in the middle of it.'],
      ['The Wizards’ War is concluded', 'Both sides claim to have been right from the start. The street will be informed by messenger, as is proper.'],
    ],
    'Bollard turns into swan': [
      ['Bollard becomes swan, and is cross about it', 'The wizards went back to their fight, and it was standing nearby. Swans hiss at people because they used to be something else.'],
      ['A bollard is promoted to swan', 'Two wizards did it, without looking. Swans belong to the crown by a law of 1281, and the council has lost a bollard.'],
    ],
    'Wizard says “sorry” wrong': [
      ['Wizard gets “sorry” wrong, and it counts', 'A nun made them apologise, and one of them said it in a way that was a spell. They have started again.'],
      ['An apology is offered, and mispronounced', 'A nun had asked for it. The war has begun again, and this time it is about “sorry”, which is a harder word.'],
    ],
    'Both wizards to write to somebody': [
      ['Wizards leave, to write letters', 'A witch told them that their word was only a cough with a hat on. Nobody can fight and write at the same time.'],
      ['Two wizards withdraw, to write letters', 'A witch called their word a cough with a hat on. They have gone to write to somebody, and we have cleared a space.'],
    ],
  }),

  /* Something on the roof */
  ...asking('Does a dragon know that it is not allowed?', {
    'Dragon takes taxi home': [
      ['Dragon likes taxi, and takes it home', 'It lives in a chimney. People keep their fires in the same place, so they must have got it from the dragons.'],
      ['A dragon carries off a carriage', 'It has been taken to a chimney, where the dragon lives. In 1212 they took princesses, who at least could be ransomed.'],
    ],
    'Dragon purrs, taxi comes unglued': [
      ['Dragon purrs, and taxi stops being one piece', 'Everything that was glued came off. It turns out that a taxi is mostly glue, with some wheels to keep it in.'],
      ['A dragon purrs, and a carriage is undone', 'Everything that was glued has come apart. The coaches of 1650 were held with nails, and no dragon had anything to say about it.'],
    ],
    'Taxi gains sunroof': [
      ['Dragon sneezes, and taxi has a window in roof', 'It was very sorry. A dragon’s sneeze is the same as a person’s, except that it goes through.'],
      ['A dragon apologises for a sneeze', 'It has left a hole in a carriage’s roof, and was at once ashamed of it. We have not had an apology from a dragon since 1138.'],
    ],
    'Dragon tells passenger about day': [
      ['Dragon flies taxi, and talks the whole time', 'It had had a nice day, and wanted to tell somebody. Nobody ever asks a dragon about its day, because of the fire.'],
      ['A dragon carries the passenger, and chats', 'It flew them most of the way, and told them about its day. The dragon of 1303 did neither, and we had to build a wall.'],
    ],
    'Dragon fetches tree': [
      ['Dragon brings back more than was thrown', 'The passenger threw a stick, and it fetched a tree. A tree is a stick that has not been broken off yet.'],
      ['A dragon is thrown a stick', 'It has returned with a tree, and would like that thrown as well. The forest has written to us. It wants the tree back.'],
    ],
    'Dragon follows woman for six streets': [
      ['Dragon finds somebody it likes', 'A driver scratched it behind the wing, and it followed her for six streets. Other people went another way, to give them room.'],
      ['A dragon is led through the city on foot', 'It followed a driver who had scratched its wing, for six streets. The last to lead one like that was Saint Swerve, in 1104.'],
    ],
    'Dragon not a bird, says form': [
      ['Taxi finds out what dragon is not', 'It has a setting for birds, and this was not a bird. It is filling in a form about the difference, which is mostly the fire.'],
      ['A dragon is refused the title of bird', 'The carriage had only provision for birds, and is writing to somebody about it. The heralds settled it in 1365, and in colour.'],
    ],
    'Dragon breathes, driver breathes back': [
      ['Man turns out to be as hot as dragon', 'It breathed on him, and he breathed on it. Then it went and stood further away, to be polite.'],
      ['A dragon is answered in kind', 'It breathed on a driver, and he breathed on it, and it withdrew. In 1303 this took an archbishop and two hundred men.'],
    ],
  }),

  /* Both of them */
  ...asking('Who does the procession wave at, if everybody is in it?', {
    'Guild of Queues has new member': [
      ['Passenger joins end of something long', 'It was the Guild of Queues, and they were at the back of it. Everybody in a queue is at the back of somebody.'],
      ['The Guild of Queues admits a passenger', 'They were placed at the rear, as custom requires. The guild was founded in 1145, and the founder is nearly at the front.'],
    ],
    'Taxi float marked down': [
      ['Taxi asked what it is meant to be', 'It had joined a procession, and said that it was a taxi. The judge took a point off, as it was very like one.'],
      ['A float is marked down for realism', 'It came as a taxi, and looked exactly like one. In 1601 a float of the siege was so convincing that we surrendered to it.'],
    ],
    'Taxi goes by with Butchers': [
      ['Taxi put in hat, becomes a butcher', 'It went by with the rest of them. Anybody can be a butcher, if they have the hat.'],
      ['A taxi is received among the Butchers', 'It was given a hat, and a place behind the cleavers. We opposed the admission of taxis in 1907, and still do.'],
    ],
    'Whole procession follows taxi': [
      ['Procession goes wherever passenger goes', 'Somebody had given them the big stick. Whoever holds the big stick is in front, and whoever is in front knows the way.'],
      ['The passenger leads the procession', 'They were handed the staff, and both guilds followed them to their appointment. The old king had to ask.'],
    ],
    'Rival guilds both insist on going last': [
      ['Two guilds are polite at each other', 'Each is waiting for the other to go first, which is the rudest thing they know. It is a fight, but with manners in it.'],
      ['Two guilds decline to precede one another', 'Neither will go first. It is an insult of the old sort, and we have not seen it done so well since 1478.'],
    ],
    'Guilds agree about noise': [
      ['Two guilds agree, for once, that it is loud', 'A driver’s music was louder than both of them put together. They had not agreed about anything since the wall went up.'],
      ['The guilds are united by noise', 'A driver’s music drowned both processions, and they agreed to be offended. They had agreed on nothing since 1177.'],
    ],
    'Two guilds fall in behind taxi': [
      ['One word turns two processions round', 'A driver said it, and both guilds followed him, in step. He has been asked to come back next year and say it again.'],
      ['Both guilds are commanded, and obey', 'A driver gave one order, and they fell in behind him. The old king was obeyed like that in 1398, on a good day.'],
    ],
    'Knight salutes sixty guilds': [
      ['Knight asks after sixty guilds’ mothers', 'He saluted sixty guilds, one at a time, and asked after their mothers. It is the only safe question, as everybody has had one.'],
      ['A salute is given sixty times', 'A knight saluted every guild in turn, and asked after their mothers. It took a while. It was always supposed to.'],
    ],
  }),

  /* Another one of you */
  ...asking('If both of them are the passenger, which one is late?', {
    'Taxi stuck in Tuesday': [
      ['Taxi goes through portal, and it is Tuesday', 'It has to wait in there until it is today. Days take a day each, which is how everybody knows how long one is.'],
      ['A carriage is detained in Tuesday', 'It went into the portal, and must remain until today arrives. The portal of 1422 led to a Sunday, and people brought sandwiches.'],
    ],
    'Taxi comes out upside down': [
      ['Taxi comes out of portal the other way up', 'Everybody was very kind about it. Being upside down is the right way up, for somebody on the other side.'],
      ['A carriage emerges upon its roof', 'It went into a portal the right way up, which is all that was asked of it. We were very civil about it.'],
    ],
    'Step was signposted': [
      ['Step found exactly where sign said', 'The passenger had read the sign, and then there was a step. Signs are usually about something, so it is worth looking.'],
      ['The step is where it was stated to be', 'The passenger had read the sign, and found the step all the same. The sign went up in 1712, after the Duchess.'],
    ],
    'Passenger looked so young': [
      ['Passenger sees self going into portal', 'They came out near where they were going, and saw themselves going in. They looked so young. It was a minute ago.'],
      ['The passenger meets their former self', 'They came out of a portal as they went in, and thought how young they looked. We feel the same about 1388.'],
    ],
    'Passenger waves to self': [
      ['Two passengers wave, and they are both them', 'One of them was coming out of a portal, and looked tired. They looked as if they knew how it ended.'],
      ['The passenger is greeted by themselves', 'They waved, and waved back. One of them came out of a portal, and looked as if there was something we ought to know.'],
    ],
    'Portal has door round back': [
      ['Portal turns out to have back door', 'A driver used to know the man who had it, and they went in through a cupboard. Most things have a back, if somebody asks.'],
      ['A portal is entered by the tradesmen’s door', 'It was a cupboard round the back, known to the driver. In 1505 there was a man there, and he took hats.'],
    ],
    'Portal to be left there on Friday': [
      ['Professor finds portal she has not left yet', 'She will put it there on Friday, and she has the key to it today. This makes sense, if it is read backwards.'],
      ['A portal is claimed by its future owner', 'A professor says that she will leave it there on Friday. We have put it in Friday’s paper, and we are running late.'],
    ],
    'Man tries to catch portal changing': [
      ['Man goes in and out of portal to surprise it', 'He says that it changes when he is not looking. Everything does that, so it is very good of him to check.'],
      ['A gentleman keeps watch on a portal', 'He goes in, and out, and in again, in case they change it. We kept a man at the east gate for the same reason, until 1744.'],
    ],
  }),

  /* The troll’s side of it */
  ...asking('If the troll is on strike, who is not paying him?', {
    'Trolls ask passenger to say few words': [
      ['Trolls want to know what passenger thought', 'A troll asked them to think about his strike, and then all the others wanted to hear. Thinking is quicker than saying it.'],
      ['The passenger addresses the trolls', 'They were asked for their thoughts upon the strike, by every troll there. The last speaker, in 1688, was brief, and moved abroad.'],
    ],
    'Passenger wouldn’t live under bridge': [
      ['Passenger asked to live under bridge, pauses', 'The pause was the answer. A bridge is a roof that was meant for a river, so most people would have to think about it.'],
      ['The passenger hesitates, at the bridge', 'They were asked if they would live beneath it, and took too long about it. The troll’s people have lived there since 1240.'],
    ],
    'Troll lets it go': [
      ['Troll asks if passenger really thought about it', 'They said that they did, and he let it go. Thinking cannot be seen from outside, so it has to be taken on trust.'],
      ['The troll accepts the passenger’s word', 'He asked whether they had thought about it, and they said that they had. In 1240 he would have checked.'],
    ],
    'Troll carries taxi over bridge': [
      ['Troll carries taxi, because of something nice', 'Nobody had ever told him that it was a nice bridge. It was always a nice bridge, but somebody has to say it.'],
      ['A compliment is paid to a bridge', 'The troll was so moved that he carried the carriage over it. The bridge was built in 1240, and had never been told.'],
    ],
    'Passenger shouts “BRIDGE”': [
      ['Passenger holds end of sign, and shouts it', 'The troll’s sign was long, and they had the end that said “BRIDGE”. They shouted it whenever he nodded, in case it fell off.'],
      ['The passenger joins in at the bridge', 'They held one end of the sign, and shouted “BRIDGE” when the troll nodded. The cries of 1659 were longer, and worse spelled.'],
    ],
    'Man joins troll’s strike': [
      ['Man who is not troll joins trolls', 'He is a driver, and he said that he knew how it felt. It is called solidarity, because it is harder to push over.'],
      ['A driver takes up the troll’s cause', 'He is not a troll, and said that he knew how it felt. The last man to stand with the trolls, in 1311, had not been asked either.'],
    ],
    'Troll offered combat, then biscuit': [
      ['Knight offers troll fight, and also biscuit', 'Nobody had ever offered him both. A biscuit is for after, but sometimes it is better to have it first.'],
      ['A knight challenges the troll, with refreshments', 'He offered single combat, and then a biscuit, and the troll moved aside. In 1336 there was no biscuit, and it took all day.'],
    ],
    'Troll wins chair and second bridge': [
      ['Troll gets chair, Sundays and another bridge', 'A driver arranged it at a red light. A red light is when nobody can go, so people have time to be fair.'],
      ['The troll’s terms are met', 'A driver settled them while the light was red. The Treaty of the River took seven years, and nobody got a chair.'],
    ],
  }),

  /* A knot */
  ...asking('What does a broom do when it has swept everywhere?', {
    'Brooms want it in writing': [
      ['Brooms would like sorry written down', 'They brought a pen, a wizard and sixty copies. Sorry is easy to say, and hard to spell when somebody is watching.'],
      ['The brooms require it in writing', 'An apology was offered aloud, and declined. They supplied a pen, a wizard and sixty copies, which is how it was done in 1500.'],
    ],
    'Mop accepts brooms’ apology': [
      ['Passenger says sorry to mop by mistake', 'The mop was very nice about it. A mop is a broom that has been crying.'],
      ['The mop accepts on behalf of the brooms', 'The passenger apologised to the wrong one. Mops have been mistaken for brooms since 1821, and have never once said so.'],
    ],
    'Broom leans on passenger': [
      ['Broom comes down, and has a bit of a lean', 'It leaned on the passenger, and the others went home. Brooms lean on things because nobody has told them they can sit.'],
      ['A broom rests upon the passenger', 'It came down, and leaned for a while, and the rest went home. We had a page who did the same, from 1612 to 1631.'],
    ],
    'Brooms sweep road for taxi': [
      ['Road so clean that passenger is in it', 'Sixty brooms swept it for the taxi, all the way there. Now that it is clean, nobody knows where to put their feet.'],
      ['The road is swept before the passenger', 'Sixty brooms did it, all the way to the appointment. It was last done for a queen, in 1560, and she had asked.'],
    ],
    'Brooms go into smaller knot': [
      ['Brooms stop to work out what it was about', 'They were asked what the apology was for, and could not agree. They have made a smaller knot, so as to hear each other.'],
      ['The brooms adjourn to a smaller knot', 'They had been asked what they were owed an apology for. The council of 1372 did the same, and is still in there.'],
    ],
    'Brooms gone before count of three': [
      ['Brooms do not wait to hear three', 'A driver began to count, and they went when she got to two. Nobody knows what comes at three, because nobody has ever waited.'],
      ['The brooms disperse at the count of two', 'A driver had promised to count to three. We had a nurse who counted, in 1840, and we have never found out either.'],
    ],
    'Witch uses broom’s full name': [
      ['Broom told off by its whole name', 'A witch knew one of them, and used all of its names. When that happens it is best to come down, even if it was not them.'],
      ['A broom is addressed in full', 'It came down at once, and so did the other fifty-nine. The full name was last used on the sixth Duke, who also came down.'],
    ],
  }),

  /* Any other business */
  ...asking('If the dead can vote, what do the living do?', {
    'Dead read minutes from 1340': [
      ['Dead read out what happened last time', 'Last time was in 1340. A meeting is how people remember what they forgot to do, so this one has a lot to get through.'],
      ['The minutes of 1340 are read at last', 'The dead are upon the first item, and the passenger sat through it. We were at that meeting. We had hoped it was forgotten.'],
    ],
    'Worms vote too close to call': [
      ['Dead hold vote about worms', 'It is very close. Everybody there knows a worm, so it is hard to be fair.'],
      ['The dead divide upon the question of worms', 'The passenger was present for the vote, which is very close. The vote of 1340 was about bells, and was also close.'],
    ],
    'Dead vote to let taxi go': [
      ['Dead agree that taxi should go', 'They were asked if there was any other business, and somebody had a taxi. The dead are not in a hurry, but they know what it is.'],
      ['A motion is carried among the dead', 'It was proposed that the taxi should go, and nobody objected. The dead have always been the best at committees.'],
    ],
    'Dead vote for lie down': [
      ['Dead agree to lie down again', 'The passenger suggested it, and nobody had ever said anything so popular. Nobody had asked them to get up, either.'],
      ['The dead resolve to lie down', 'The passenger proposed it, and it was carried at once. It is the first sensible motion in this city since 1340.'],
    ],
    'Man at back “not dead” either': [
      ['Man at meeting also not dead', 'The passenger said that they were not dead, and a man at the back said that he had said that. There may be more of them.'],
      ['A gentleman at the back is not dead', 'He had told the meeting so, and nobody had written it down. The passenger said the same, and was allowed to go.'],
    ],
    'Two of the dead aren’t': [
      ['Two of the dead found to be still going', 'A doctor knew, and they had been paying her not to say. Now they are paying the passenger, who has not said it either.'],
      ['Two members of the dead are alive', 'A doctor had been paid not to mention it, and so now has the passenger. The membership list has not been checked since 1455.'],
    ],
    'Dead all settling in nicely': [
      ['Dead stand up for man who asks how they are', 'He asked if everybody was settling in, and they were. Then he put the chairs away, because somebody has to.'],
      ['The dead rise for a driver', 'He asked after their comfort, and put the chairs away himself. We have not seen such manners at a meeting since 1340.'],
    ],
    'Driver owes dead money': [
      ['Driver would rather not see the dead', 'He owes most of them money, and wanted to go round the back. The dead cannot spend it, but they do remember.'],
      ['A debt is noticed by the dead', 'A driver owes most of them money, and asked to go round the back. A debt of the old sort outlives everybody he knew.'],
    ],
  }),

  /* Brooms only */
  ...asking('If it is on the form, does that make it a broom?', {
    'Taxi sweeps street, misses bit': [
      ['Taxi sweeps street, to be a broom', 'The inspector said that it had missed a bit. Everybody misses a bit, which is why there is always somewhere to sweep.'],
      ['A carriage sweeps the street', 'It did so to prove that it was a broom, and missed a bit. The sweepers of 1590 also missed it. It has a plaque.'],
    ],
    'Inspector fetches longer form': [
      ['Broom inspector needs more paper', 'She said that the taxi was a very wide broom, and has gone for a longer form. Paper comes in sizes because of things like this.'],
      ['A form is found to be too short', 'The inspector considers the taxi a wide broom, and has gone for a longer one. Forms were longer in 1780, and nobody finished them.'],
    ],
    'Taxi passed as roadworthy broom': [
      ['Taxi is now officially a broom', 'The inspector ticked “broom” and “roadworthy”, and never looked up. A form cannot see what it is about, so it has to trust people.'],
      ['A carriage is certified as a broom', 'It is also roadworthy, according to the form. The city’s records are never wrong, so it has been a broom since this morning.'],
    ],
    'Taxi cleared to four hundred feet': [
      ['Taxi allowed to go very high, and does not', 'It passed as a broom, and may fly up to four hundred feet. It used about six, as it is best to start low.'],
      ['A carriage is licensed to fly', 'It may ascend to four hundred feet, and got to about six. In 1266 the Bishop went higher, without a licence, and we lost him.'],
    ],
    'Taxi in wrong queue': [
      ['Taxi found to be in queue for brooms', 'The right queue was behind it, so it let that one go past. The same thing happens with time, but slower.'],
      ['A carriage is directed to another queue', 'It had been in the queue for brooms, and let the right one pass. In 1611 there was one queue, and everybody was in it.'],
    ],
    'Broom “perfectly normal”, says man': [
      ['Man says broom is normal, and now it is not', 'The inspector had not been worried, until he said not to be. Nobody ever says that a chair is a perfectly normal chair.'],
      ['A broom is vouched for, unwisely', 'A driver called it perfectly normal, and the inspector looked again. The spy of 1655 was also called perfectly normal.'],
    ],
    'Inspector has heard enough': [
      ['Couple argue about broom until they are let go', 'One said that it was not a broom, and the other asked how they would know. The inspector did not want to find out.'],
      ['A domestic dispute ends an inspection', 'A couple could not agree whether it was a broom, and were let go. The siege was lifted in the same way, says a diary.'],
    ],
    'Broom inspector fails own inspection': [
      ['Inspector inspected, and found upside down', 'Her clipboard was the wrong way up, and a driver turned it round. It said that the inspector had failed.'],
      ['An inspector is found wanting', 'A driver turned her clipboard the right way up, and failed her. The inspectors of 1702 were inspected daily, before breakfast.'],
    ],
  }),

  /* Daisies */
  ...asking('Are the daisies passengers now?', {
    'Taxi lost in own wood': [
      ['Taxi grows into wood, and is lost in it', 'The passenger got out for some air, and now cannot find the car. It is in there somewhere, being a tree.'],
      ['A carriage is lost in a wood of its own', 'It began with a witch and some moss, and now nobody can find it. The Great Forest began in 1180, with a man who had parked.'],
    ],
    '“Daisies” turn to look': [
      ['Flowers in taxi turn to look', 'They are not daisies. Daisies only look at the sun, so the passenger may have been very bright.'],
      ['The flowers in a carriage take an interest', 'They were thought to be daisies. The court gardener of 1499 could tell a daisy at a glance, and he was also watched.'],
    ],
    'Daisies picked, rattle back': [
      ['Daisies were holding taxi together', 'The passenger picked some, and the rattle came back. It is best to ask what a flower is doing before it is picked.'],
      ['A bouquet is gathered from the floor of a taxi', 'The flowers had been curing a rattle, which has returned. The third Duke did the same in 1463, and lost a county.'],
    ],
    'Nobody will drive on daisies': [
      ['Daisies clear road by being nice', 'They came up all along it, and nobody else wanted to drive on them. The witch did, as she had put them there.'],
      ['The road is planted with daisies', 'Nobody would drive over them but the witch. It is the first time since 1508 that the road has looked as if somebody owned it.'],
    ],
    'Bee gets into taxi': [
      ['Nobody mentions daisies, and a bee gets in', 'The driver said nothing about the flowers, and nor did the passenger. The bee did not say anything either, but louder.'],
      ['A bee is admitted to a carriage', 'It came for the daisies, which nobody had mentioned. In 1718 a bee required an introduction, and usually a hive.'],
    ],
  }),

  /* Give way */
  ...asking('Who does a sign give way to?', {
    'Road sign “fought like lion”': [
      ['Knight wins against sign, and stays with it', 'He said that it had fought like a lion, and will wait with it until somebody comes. Lions do not have poles, as a rule.'],
      ['A sign falls in honourable combat', 'It came down on the bonnet, and the knight has promised to wait until it is collected. That was the custom in 1355.'],
    ],
    'Knight draws with road sign': [
      ['Knight and sign agree to keep fighting', 'It was a draw, so they will do it again every year. That is how birthdays work as well.'],
      ['A duel with a road sign is drawn', 'It is to be repeated annually, and he has written down the date. We have reserved the page. It is the first since 1599.'],
    ],
    'Knight straightens road sign': [
      ['Knight knocks down sign, and puts it back', 'He was sorry straight away. It is standing up again, and it still says to give way, so it must have meant it.'],
      ['A knight makes amends to a road sign', 'He knocked it flat, and then stood it up and straightened it. The treaty of 1333 was signed in much the same spirit.'],
    ],
    'Road sign gives way': [
      ['Sign does what it says', 'It said to give way, and then it gave way. A sign that keeps its word is called a promise.'],
      ['A sign yields to a knight', 'It gave way, and he bowed to it, and went first. That is exactly how it was done in 1227. We wept.'],
    ],
    'Passenger gives way beautifully': [
      ['Passenger gives way to sign, for knight', 'They did it beautifully, and he was moved. Giving way is when one person goes second, so there can be a first.'],
      ['The passenger yields, on a knight’s behalf', 'It was done with great feeling, and took some time. The squires of 1400 practised it for a year before they were let out.'],
    ],
  }),

  /* Formerly Street */
  ...asking('Does a street know its name, or only the people in it?', {
    'Street renamed, ribbon cut': [
      ['Street named after passenger, who cuts ribbon', 'They had suggested a name, and it chose theirs. Now that it has their name, it may come when they are called.'],
      ['A street is named for the passenger', 'They were obliged to cut the ribbon. The last person to have a street named for them was a horse, in 1722.'],
    ],
    'Street takes it personally': [
      ['Street does not like name it was offered', 'It wanted to know what the passenger meant by it. Nobody knows what they mean until somebody asks, and then it is too late.'],
      ['A street is offended by a suggestion', 'It asked the passenger what they meant by it. The street was called something else in 1296, and has never forgiven that either.'],
    ],
    'Street tries out new name': [
      ['Street practises its new name', 'It was saying it to itself as the taxi went by. People do that as well, in the bath.'],
      ['A street is heard trying out a name', 'It was repeating it quietly to itself as the carriage passed. The first Duke rehearsed his in the same way, for a week.'],
    ],
    'Street becomes different street': [
      ['Street turns into other street, to help', 'The passenger suggested the name of the street they wanted, and it became it. The other one may now have to find a new name.'],
      ['A street obliges the passenger', 'It took the name of the street they wanted, and so became it. We recorded the same courtesy in 1466, from a bridge.'],
    ],
    'Street blushes': [
      ['Street goes quiet, and its stones go warm', 'The passenger said that they liked its name. It is the only way to tell if a street is happy, as it cannot smile.'],
      ['A street is complimented, and blushes', 'The cobbles are warm. We remember when they were laid, in 1571, and nobody said anything kind to them then.'],
    ],
    'Street remembered by first name': [
      ['Street takes taxi all the way, to say thank you', 'A driver had called it by its first name, and nobody ever does. It has been waiting at the corner ever since it was a field.'],
      ['A street is greeted by its first name', 'It was so pleased that it carried the taxi there itself. The name has not been used since 1366, by anybody but us.'],
    ],
  }),

  /* In the stone */
  ...asking('If the sword is stuck, who is the stone working for?', {
    'New ruler to attend meeting on bins': [
      ['Passenger rules city, and must do bins', 'The sword came out of the stone, so they are in charge of everything. Most of everything turns out to be bins.'],
      ['A new sovereign is summoned to a meeting', 'The passenger drew the sword from the stone, and must now attend to the bins. In 1405 this took a coronation first.'],
    ],
    'Sword moves a bit': [
      ['Sword nearly comes out of stone', 'Everybody saw it move, and would like the passenger to do it again. Nearly is very hard to do twice.'],
      ['The sword is seen to stir', 'The crowd would like the passenger to stay, and do it again. We have been watching it since 1288, and we agree.'],
    ],
    'Certificate for not moving sword': [
      ['Passenger given certificate for trying', 'The sword stayed where it was, and they were given a small certificate that says so. The stone should have one too.'],
      ['The sword declines the passenger', 'They were given a small certificate. In 1205 they were given a cold bath, and told to be grateful.'],
    ],
    'Nobody had thought of stone': [
      ['Passenger picks up stone, sword comes too', 'Everybody had been pulling the sword, because it was the part that looked like it came out. The road is clear now.'],
      ['The stone is lifted, sword and all', 'It was moved from the road, which had not occurred to anybody. It was put there in 1205, and nobody has ever suggested it.'],
    ],
    'Passenger buys nice gloves': [
      ['Passenger buys gloves instead of sword', 'Everybody thought that they had already had a go, because of the gloves. Gloves are a very good way to have done something.'],
      ['The passenger purchases a pair of gloves', 'They were taken for somebody who had tried the sword, and let through. The old king never tried it either. He had good gloves.'],
    ],
    'Knight queues for own sword': [
      ['Sword in stone turns out to be somebody’s', 'A knight had left it there in the spring, while he tied his boot. He is in the queue for it, because it is only fair.'],
      ['A legend is claimed by its owner', 'A knight put it down in the spring, to tie his boot, and is now in the queue for it. We had dated it to 1205.'],
    ],
    'Sword, stone and man moved': [
      ['Stone moved to pavement, with man on end', 'A driver carried the sword, the stone, and somebody who had not let go. He had been pulling for a while, and deserved the lift.'],
      ['The stone is moved to the pavement', 'A driver put it there, with the sword, and a man who had not let go. It has been in the road since 1205.'],
    ],
    'Sword “a bit small”': [
      ['Sword comes out, but not the right size', 'A driver drew it, said that it was a bit small, and put it back. The stone has been told not to worry.'],
      ['The sword is drawn, and returned', 'A driver found it a bit small, and put it back. We were at the forging, in 1205, and it was thought large.'],
    ],
  }),

  /* Free samples */
  ...asking('Who tests a potion, if everybody is being polite?', {
    'Passenger worn in wrong direction': [
      ['Passenger becomes hat, and is worn away', 'They drank a potion, and somebody tried them on and walked off. A hat goes where its head goes, so it is hard to be on time.'],
      ['The passenger is mistaken for a hat', 'They had been turned into one, and were worn off in the wrong direction. The first Duke was a hat for most of 1210.'],
    ],
    'Taxi goes back for own passenger': [
      ['Driver looks for passenger, who is there', 'The passenger had drunk a potion, and could not be seen. The driver went back to find them, and took them along to help look.'],
      ['A driver goes back for nobody', 'The passenger had become invisible, and was thought to have got out. In 1320 a driver would have felt the weight.'],
    ],
    'Horses mostly saying “horse”': [
      ['Horses found to be saying “horse”', 'The passenger drank a potion, and could understand them. It is a very short language, but it has everything they need.'],
      ['The speech of horses is translated', 'They are mostly saying “horse”. We suspected it in 1433, and paid a scholar to confirm it. He became a horse.'],
    ],
    'Passenger faster than taxi': [
      ['Everything goes slowly except passenger', 'They had drunk a potion, so they got out and pushed the taxi. Time is only slow if somebody is watching it from outside.'],
      ['The passenger pushes the carriage', 'A potion had slowed everything but them, and they got out and pushed. It is how the first taxi was demonstrated, in 1896.'],
    ],
    'Passenger drives, to be polite': [
      ['Passenger drives taxi, so as not to drink', 'They had told the man with the potions that they were driving. Then they had to drive, because it would have been a lie.'],
      ['The passenger takes the reins, out of courtesy', 'They had told a man that they were driving, and so they drove. A lie was corrected in the same way in 1490, with an army.'],
    ],
    'Potions fine, says doctor on ceiling': [
      ['Doctor says potions are fine, from ceiling', 'She drank all three, to be sure. The ceiling is the best place to say it, as nobody can argue up there.'],
      ['The potions are pronounced safe, from above', 'The doctor drank all three, and gave her opinion from the ceiling. We have not had a doctor so high since 1664.'],
    ],
    'Drain says thank you': [
      ['Drain is grateful', 'A witch poured a potion into it, and it said thank you. Drains swallow everything all day, and nobody ever asks if it was nice.'],
      ['A drain expresses its thanks', 'A witch poured a potion down it, and it thanked her. The drains of this city date from 1390, and have never spoken.'],
    ],
  }),

  /* The chosen one */
  ...asking('Who chose the person who does the choosing?', {
    'Chosen one fetches shopping': [
      ['Chosen one chosen to get shopping', 'It was up a mountain. The map was to the shop, and the sword was for the string on the parcel.'],
      ['The prophecy concerns groceries', 'The passenger was sent up a mountain for a man’s shopping. The prophecies of 1300 were about kings, but kings ate as well.'],
    ],
    'Prophecy starts before rivers': [
      ['Man tells prophecy from very beginning', 'It started before there were any rivers, so the first part was mostly about dry land. It got to the passenger much later.'],
      ['A prophecy is recited in full', 'It begins before there were rivers. The second Duke heard it in 1350, and moved one so as to finish sooner.'],
    ],
    'Very small sword changes hands': [
      ['Passenger given sword, and gives it away', 'The prophecy was to pass it on to somebody else. That is how most prophecies work, and nobody minds.'],
      ['A sword is passed on, as instructed', 'The passenger had it for a moment, and then the next person had it. In 1310 it was a full-sized sword. It has been washed.'],
    ],
    'Appointment was foretold': [
      ['Prophecy says passenger should go to appointment', 'They were going there anyway, so it came true very quickly. The road had been swept, in case it was a prophecy.'],
      ['The passenger’s appointment was foretold', 'A man in a hood had it in writing, and the road was swept. A prophecy has not come true so promptly since 1214.'],
    ],
    'Quest goes to car behind': [
      ['Quest moves back one car', 'The passenger said that it was the car behind. A man in a hood went there, and everybody in it got out.'],
      ['A quest is declined, and passed to the rear', 'The passenger named the car behind, and everybody in it got out. No quest has begun with a queue since 1277.'],
    ],
    'Quest over by next corner': [
      ['Quest finished at next corner, was a cat', 'A knight said yes before he had been told what it was. It was a cat, and most things are, if somebody waits.'],
      ['A quest is completed before it was explained', 'A knight accepted at once, and by the next corner it was done. It was a cat. In 1338 he would have got a song.'],
    ],
    'Other chosen one has folder': [
      ['Chosen one is somebody else, with folder', 'The driver said that it was her, and that it always had been. The man in the hood is reading her folder, to see if it is true.'],
      ['A second chosen one presents her papers', 'She has a folder, and the man in the hood has got in to read it. In 1234 the chosen were chosen without documents.'],
    ],
  }),

  /* Cards, please */
  ...asking('Who checks the cards of the Guild of Cards?', {
    'Third guild says it’s their street': [
      ['Third man arrives, to stop the first two', 'He was from the Guild of Men Who Stop Cars, and it was his street. Now they have to begin again, so that he can stop it.'],
      ['A third guild claims the street', 'It was the Guild of Men Who Stop Cars. The other two must begin again, which is the old way, and we approve.'],
    ],
    'Rival guilds share witness': [
      ['Two guilds both choose same witness', 'Each of them asked the passenger to see it. The passenger saw it twice, so it must have happened.'],
      ['The passenger is witness to both sides', 'Each guild chose them, which is the most that they have agreed upon in years. A witness in 1525 was paid in geese.'],
    ],
    'Guild cards all out of date': [
      ['Everybody’s card turns out to be old', 'Nobody said anything, and they all went home. A card is only true for a while, and then it has to be asked again.'],
      ['The guilds’ cards are found to have lapsed', 'Both men went home, and nothing was said. Ours lapsed in 1502, and we have been very careful since.'],
    ],
    'Guild men arrest each other': [
      ['Two men arrest each other at once', 'The street went very quiet after that. It is hard to say which of them was taken away, as they were both holding on.'],
      ['The officers of two guilds arrest one another', 'The street was then very quiet. We have not known such peace since 1429, when it was done to the whole council.'],
    ],
    'Guild of Passengers elects president': [
      ['Passenger elected by everybody in guild', 'It was the Guild of Passengers, and they were the only one in it. They let themselves through, which is what presidents do.'],
      ['A president lets themselves through', 'The passenger joined the Guild of Passengers, and was elected by the whole of it. It is the first honest election since 1412.'],
    ],
    'Man says he’s in “the normal one”': [
      ['Man says he is in the normal guild', 'Nobody had heard of it, but he was very sure. There are sixty guilds, and it would be strange if one of them was normal.'],
      ['A gentleman claims membership of a guild', 'When asked which, he said “the normal one”. There was a Normal Guild until 1740, and nobody could say what it did.'],
    ],
    'Both guilds work for same man': [
      ['Man finds out who everybody works for', 'He asked both guild men, and they both said it was him. He was so proud of them that the taxi could go.'],
      ['Two guilds are found to have one master', 'He was in the taxi, and was very proud of them. The guilds were founded in 1150 to prevent exactly this.'],
    ],
  }),

  /* A day off */
  ...asking('What is a gargoyle for, if it is not on a roof?', {
    'Gargoyle sits in front, taxi tips up': [
      ['Gargoyle sits in front, back goes up', 'It is made of stone, so the passenger could see a lot more of the sky. Most people have to go outside for that.'],
      ['A carriage is tilted by a gargoyle', 'It sat in front, and the rear wheels left the road. It was carved for a tower in 1298, and towers do not tip.'],
    ],
    'Gargoyle “can’t help it”': [
      ['Rain comes out of gargoyle, onto dashboard', 'It cannot help it, as that is what it was made for. Everybody has something they do when it rains.'],
      ['A gargoyle performs its duty, in a carriage', 'It rained, and the water came out of the gargoyle’s mouth. We have watched it do this since 1298, from below.'],
    ],
    'Gargoyle likes everybody’s shoes': [
      ['Gargoyle sees city from ground, likes shoes', 'It had only ever seen the tops of people’s heads. Shoes are the part of a person that is nearest to where they are going.'],
      ['A gargoyle comments upon the shoes', 'It has not seen them before, as it usually looks from a roof. The shoes have improved since 1298. Little else has.'],
    ],
    'Gargoyle pulls face at junctions': [
      ['Gargoyle makes face, and everybody lets it go', 'It did it at every junction, and nobody went in front. Faces were invented so that people would know when to stop.'],
      ['The gargoyle proves useful at junctions', 'It pulled a face at each, and nobody went before it. That is the office of a gargoyle, and it has held it since 1298.'],
    ],
    'Gargoyle looks down on taxi': [
      ['Gargoyle goes back up to look down', 'There was no room for it in the taxi, so it went back up on its roof. It is very good at looking down, as it was carved like that.'],
      ['A gargoyle is refused a seat', 'It has gone back to its roof, and is looking down at the taxi. It has done it to us since 1298, and we have got used to it.'],
    ],
    'Gargoyle asked for its left side': [
      ['Gargoyle has left side, it turns out', 'A driver asked to see its left side, and nobody ever had. It has gone back up to tell the others.'],
      ['A gargoyle is asked for its best side', 'It was asked for the left, which had been against the wall since 1298. It has gone to tell the others.'],
    ],
  }),

  /* Wolf, goat, cabbage */
  ...asking('What did the wolf think the cabbage was for?', {
    'Goat eats map, meter and door': [
      ['Goat eats taxi, starting with the map', 'It had the meter, and most of a door. The wolf came along as well, and sat very close to the goat.'],
      ['A goat is entertained in a carriage', 'It ate the map, the meter and most of a door. The wolf sat beside it, and behaved as the old king did at a banquet.'],
    ],
    'Goat taken over, and back': [
      ['Goat goes over, and then comes back', 'The wolf went over as well, and the man says that it is nearly right. The cabbage is waiting, as it always does.'],
      ['A goat is taken across, and returned', 'The man says that it is nearly right. The city solved it in 1251, by eating the cabbage.'],
    ],
    '“Thank goodness,” says goat': [
      ['Goat says thank goodness', 'It got out on the other side, and was very pleased. It had been next to a wolf for some time, and that is hard to enjoy.'],
      ['A goat gives thanks upon arrival', 'It said “thank goodness” on the far side. Few arrivals in this city have been so sincere since 1603.'],
    ],
    'Goat knows better way over': [
      ['Goat knew the way all along', 'It does this every day, and it has a better way over. Nobody had asked it, because it was the goat.'],
      ['A goat is found to know the road', 'It goes over every day, and its way is the better one. We have had surveyors since 1617, and none of them was a goat.'],
    ],
    'Man down to wolf': [
      ['Man left with wolf, and that is all', 'The passenger took his cabbage, and when they looked back there was just the wolf. It is not known where the goat was.'],
      ['A gentleman is reduced to a wolf', 'The passenger drove off with the cabbage, and the goat is not to be found. We put it to the wolf, who declined to comment.'],
    ],
    'Woman carries wolf, goat and man': [
      ['Woman solves old puzzle by picking it up', 'She took the wolf, the goat and the cabbage over under one arm. Then she went back for the man, as he was part of it.'],
      ['The riddle of the crossing is answered', 'A driver carried the wolf, the goat and the cabbage together, and then the man. Scholars had asked for eight hundred years.'],
    ],
    'Wolf told to sit, everybody sits': [
      ['Everybody sits down, because wolf did', 'A witch told the wolf to sit, and it did. So did the man and the passenger, in case they were the wolf.'],
      ['Order is restored, by a witch', 'She told the wolf to sit, and everybody sat. It was the first time since 1351 that everybody in this city did the same thing.'],
    ],
    'Goat gets gold star': [
      ['Goat gets star for something man did', 'A driver worked it out in his head, and gave the star to the goat. The goat had been the hardest part, so it was fair.'],
      ['The goat is awarded a gold star', 'A driver had solved the riddle in his head, as he once set it for homework. The scholars of 1370 needed a boat, and a second goat.'],
    ],
  }),

  /* Broken down */
  ...asking('If the horse says it is not the horse, who is it?', {
    'Horse has list': [
      ['Horse was the problem, and has a list', 'It had been waiting for somebody to say so. It is a long list, as horses do not get many chances.'],
      ['The horse confesses, at length', 'It was the horse, and it has a list of grievances. The cavalry of 1757 also had a list. It was mostly the Duke.'],
    ],
    'Horse stops chewing': [
      ['Cart has three wheels, and horse knows', 'There was a wheel missing, and the horse stopped chewing when it was mentioned. Horses do not eat wheels, as a rule.'],
      ['A wheel is gone, and the horse falls silent', 'It had been chewing until somebody mentioned the wheel. We do not accuse anybody. We only mention the chewing.'],
    ],
    'Horse never told about handbrake': [
      ['Cart stopped by something horse did not know', 'It was the handbrake, and nobody had told the horse about it. It must have thought that carts were just like that.'],
      ['The horse was not informed of a handbrake', 'The brake was on, and the horse had been pulling against it. We have never been informed of anything either, since 1388.'],
    ],
    'Horse and cart “just went”': [
      ['Cart mends itself by leaving', 'The passenger was looking underneath, and then there was no underneath. It had gone, and so had the horse.'],
      ['A cart departs during its own inspection', 'The passenger stood up, and the horse and cart had gone. A horse in 1819 would have said goodbye.'],
    ],
    'Everybody believes horse': [
      ['Everybody agrees that it is not the horse', 'They stood round the broken cart and nodded, and the horse nodded as well. It is very hard to argue with something that nods.'],
      ['The horse’s word is accepted', 'It said that the fault was not its own, and everybody nodded, and so did the horse. It was how the council of 1392 was cleared.'],
    ],
    'Knight pushes cart himself': [
      ['Knight lets horse go, and pushes cart', 'He undid the straps, and it went to see Gladys. He is pushing the cart himself, and nobody knows who Gladys is.'],
      ['A knight takes the horse’s place', 'He released it, to visit his own horse, and pushed the cart himself. We have not seen that since 1301, and we stood up.'],
    ],
  }),

  /* What can happen anywhere, and only goes like this here */
  ...asking('If the king is in disguise, who is being the king?', {
    'Taxi now mostly army': [
      ['Taxi found to have army in it', 'A man in a crown got in, and then his brother, and his brother had an army. It must have been a very small war.'],
      ['An army is conveyed by taxi', 'The king got in, and his brother, and the army that his brother had brought. In 1407 they marched, and it was better for the boots.'],
    ],
    'King asleep on passenger': [
      ['King falls asleep on passenger', 'There is a law about waking him, so nobody did. It is not known how long a king sleeps, as nobody may find out.'],
      ['The king sleeps upon a subject', 'There is a law about waking him, and we wrote it, in 1395. The passenger did not move, as is right.'],
    ],
    'King matches coins, pays half': [
      ['Man matches money, so he pays with it', 'He held each coin next to his face, to check. Coins have a face on them so that they know who to belong to.'],
      ['The king pays his half of the fare', 'He held each coin beside his face, for comparison. The likeness was good. The coins of 1290 were of a frog, and caused trouble.'],
    ],
    'Passenger made duke, has to share': [
      ['Passenger made into half a duke', 'There is one already, so they will have to share. It is not known which half does the waving.'],
      ['The passenger is created a duke, in part', 'The king paid the fare, and made them a duke. There is one already. The last two to share fell out over a river, in 1432.'],
    ],
  }),
  'Dragon asleep on gate': [
    ['Dragon found where map said it would be', 'The map said “Here be dragons”, and it was only one dragon. It was asleep on the gate, so nobody could go back out.'],
    ['The map is vindicated, by a dragon', 'It has said “Here be dragons” since 1217, and now there is one, asleep upon the gate. We never doubted that map.'],
  ],

  /* Where they were going */
  'Spelling test fills tank': [
    ['Words turned into what they said', 'The passenger got ten out of ten, and six of the answers are in a tank. It is important to spell things right, if they can swim.'],
    ['The spelling test is passed, and kept', 'Ten words were spelled correctly, and six of them had to go in the tank. In 1444 a pupil spelled “moat”, and we all got out.'],
  ],
  'Student marked absent, vanishes': [
    ['Passenger not there, and then really not there', 'They were late, so the teacher marked them absent, and it worked. It wore off at lunch, as nobody can be absent for lunch.'],
    ['The passenger is struck from the register', 'They were marked absent, and ceased to be anywhere until lunch. Teachers of the old sort could do that with a look.'],
  ],
  'Broom passes test, sweeps mayor': [
    ['Broom so happy that it sweeps mayor', 'It had passed its test, and swept the floor, the street and him. The mayor is now the cleanest part of the city.'],
    ['The mayor is swept, by a licensed broom', 'It had passed its test, and was carried away. No mayor has been swept since 1561, and that one had asked for it.'],
  ],
  'Broom gets licence by itself': [
    ['Broom passes test without any person', 'The passenger was late, so it went in by itself. Now it has a licence, and it is not sure that they should have one.'],
    ['A broom is licensed in its own right', 'It did not wait for the passenger, and passed. It is the first broom to pass without a witch since 1561.'],
  ],
  'Passenger claims for wings': [
    ['Passenger treated as dragon, for tax', 'They had ticked the wrong box, and were let off the fire. They get a bit back for the wings, which they have not got.'],
    ['The passenger is taxed as a dragon', 'They were excused the fire damage, and repaid a little for the wings. The dragon of 1303 paid in full, and in sheep.'],
  ],
  'Passenger at large, says tax office': [
    ['Tax office looks for passenger, who is a dragon', 'They were late, so they are down as being at large. A knight called round, and left his card, which is what knights do now.'],
    ['The passenger is declared at large', 'The tax office has them down as a dragon. A knight called, and left his card. In 1303 he would have left the sword in.'],
  ],
  'Half-price carpet goes up': [
    ['Carpet goes up, which is half of flying', 'The passenger had paid half price for it, and it was the first half. The other half is coming down, and is extra.'],
    ['A carpet ascends, as far as was paid for', 'It was half price, and went up beautifully. In 1503 a carpet also came down, and that was included.'],
  ],
  'Carpet leaves without buyer': [
    ['Carpet gets tired of waiting', 'The passenger was late for it, and it went. Nobody bought it, so it must have bought itself.'],
    ['A carpet departs, unpurchased', 'It had waited for the passenger, and then it went. A carpet of the old school would have waited, and been walked on.'],
  ],
  'Secret guild turns out to be candles': [
    ['Passenger swears oath, and it is candles', 'The guild would not say what it was until they had sworn. It is always something, and this time it was candles.'],
    ['The secret guild is the Candlemakers', 'The passenger swore, and was told, and tried not to look disappointed. We were sworn in 1421. It was candles then as well.'],
  ],
  'Drains man joins secret guild': [
    ['Man comes about drains, is now treasurer', 'The passenger was late, so a secret guild swore in whoever was there. He can still do the drains, but he has to keep it secret.'],
    ['A secret guild admits the man about the drains', 'The passenger was late, and he was there, and now he is treasurer. He is the first since 1600 to be any use.'],
  ],
  'Button found, with better coat': [
    ['Button finds its own way home', 'The passenger had asked for it back, and it came with a better coat. Perhaps it got cold.'],
    ['A button is returned, and has done well', 'It was asked for in the spring, and has come home with a much better coat. The sons of this city used to do that, in 1760.'],
  ],
  'Passenger given dry sock': [
    ['Passenger loses button, gets sock', 'They were late, and the button had been put with the socks. A sock is bigger, so they may have done well out of it.'],
    ['The passenger is issued with a sock', 'Their button had been filed among the hosiery. The sock is very dry, which is more than the shrine could say in 1681.'],
  ],
  'Door cleared, leaves by other door': [
    ['Door found not to have done it', 'It was free to go, but it could not go by itself, so it was carried out through another door. The other door was not charged.'],
    ['A door is acquitted', 'It was carried from the court, through a different door, by the passenger. It is the first to be let off since 1520.'],
  ],
  'Front door sent inside': [
    ['Front door is now an inside door', 'It was found guilty, so it has to be an inside door now. It will not see the postman again, which was probably the point.'],
    ['A front door is sentenced to the interior', 'The passenger was late, and it was found guilty. In 1520 it would have been hanged, and nobody could have told the difference.'],
  ],
  'Tree to think about apology': [
    ['Tree needs some time to think', 'The passenger said sorry for leaning on it. It will write to their grandchildren, which for a tree is quite soon.'],
    ['The tree receives an apology', 'The passenger apologised for leaning upon it, and a reply is expected in about a century. We have cleared the post for it.'],
  ],
  'Tree sets off to find passenger': [
    ['Tree leaves to find passenger', 'They were late, so it is coming to them. It should be there in about sixty years, if it goes straight.'],
    ['A tree sets out in search of the passenger', 'It is expected in sixty years. We remember the last one to set out, in 1606, and it has almost arrived.'],
  ],
  'Troll handed candle': [
    ['Troll given something, and not thrown it', 'The passenger handed him a candle, and nobody had ever done that before. He had always had to catch things.'],
    ['A gift is placed in a troll’s hand', 'It was a candle, for his new house. Things have only ever been thrown at him, and we are sorry to say that some were ours.'],
  ],
  'Guests eat chairs at housewarming': [
    ['Party runs out of chairs, as they were eaten', 'The passenger was late, and missed a very nice chair. A chair is a table for one person, so it was probably an honest mistake.'],
    ['The furniture is eaten at a housewarming', 'The passenger arrived too late for the chairs, which were very good. The first Duke’s feasts went the same way, by the table.'],
  ],
  'Stranger arrives, as foretold': [
    ['Prophecy comes true, and then stops', 'It said that a stranger would come, and one did. Everybody had thought that there would be another page.'],
    ['The passenger fulfils a prophecy', 'A stranger was to come in the afternoon, and came. The prophecy had no second page. We had always suspected the binding.'],
  ],
  'Wrong stranger made king': [
    ['Man stops for directions, and is made king', 'The passenger was late, so they used him instead. He still does not know where he is, but it is his now.'],
    ['A stranger is crowned, in error', 'He had only stopped for directions. We crowned a man like that in 1436, and he was the best we ever had.'],
  ],
  'Ghost asks tenant to use doors': [
    ['Ghost lets flat to somebody with feet', 'He asked them to use the doors, as he has had trouble before. Walking through walls is rude, if they are his walls.'],
    ['A ghost accepts a tenant', 'He has asked that they use the doors. The haunted lodgings of 1720 had no doors, and no complaints.'],
  ],
  'Flat goes to quiet couple': [
    ['Flat let to two people who are very quiet', 'The passenger was late, and a ghost gave it to them. They have been dead for years, so it will be easy to keep tidy.'],
    ['A flat is let to the dead', 'The passenger was late, and it went to a quiet couple, dead for years. We recommended the dead as tenants in 1733.'],
  ],
  'Dead get through to passenger': [
    ['Dead hold séance, and passenger answers', 'They knocked once for yes, and the dead were very excited. It was about the noise, as it usually is with neighbours.'],
    ['The dead succeed in reaching the living', 'The passenger knocked once, for yes, and they were delighted. It concerned the noise. We have been complaining since 1388.'],
  ],
  'Living don’t exist, say dead': [
    ['Dead decide that nobody is alive', 'Nobody knocked, as the passenger was late. It is a very reasonable mistake, if nobody ever answers.'],
    ['The dead conclude that we are not here', 'The passenger was late, and nobody knocked at the séance. We have felt the same way ourselves, since 1890.'],
  ],
  'Guilds furious, in right order': [
    ['Every guild cross, but in a straight line', 'The passenger did the seating plan, and everybody was angry in the right place. That is all a plan can do.'],
    ['The guilds are seated, and offended', 'They were furious in the correct order, thanks to the passenger’s plan. In 1415 the plan was a fight, and it was quicker.'],
  ],
  'Every guild sits at head of table': [
    ['Table found to have only heads', 'The passenger was late, so every guild sat at the top. The table goes round the corner now, and nobody is at the bottom.'],
    ['Every guild is placed above every other', 'There was no seating plan, as the passenger was late. The table now goes round the corner. The first Duke’s went round a hill.'],
  ],
  'Baby dragon sleeps right through': [
    ['Dragon sleeps, and passenger sits still', 'They sat so still that they are cooked on one side. It is what happens to anybody who sits near a dragon, so it went well.'],
    ['A dragon sleeps, under supervision', 'The passenger did not move, and is now done on one side. The nurse of 1303 did not move either, and is a monument.'],
  ],
  'Dragon joins in at opera': [
    ['Dragon sings along, and opera is over', 'The passenger was late, so she was taken along, and joined in. There is nothing after that, so it was the end.'],
    ['The opera is lost, to a dragon', 'The passenger was late, and she was taken along, and sang. The opera of 1711 also ended in fire, and got three encores.'],
  ],
  'Skull wins quiz': [
    ['Skull remembers every king', 'The passenger’s team won, because it had worked for most of them. A skull is a head that has finished, so it has time to think.'],
    ['The quiz is won by a skull', 'It knew every king, and had served most of them. We were not invited, though we also knew them, and they knew us.'],
  ],
  'Turnip not to blame for quiz loss': [
    ['Turnip comes second in quiz', 'The passenger was late, so a turnip sat in for them. It did not know any answers, but it did not get any wrong either.'],
    ['A turnip takes the passenger’s place', 'The team came second, and nobody blames it. We had thought that turnips were finished, as a force, in 1624.'],
  ],
  'Guest asks for five more minutes': [
    ['Woman sleeps for hundred years, wants five more', 'They were minutes, not years, but nobody can be sure. The passenger is coming back to knock again, in a hundred years.'],
    ['A sleeper requests five more minutes', 'She has had a hundred years already. The passenger has been engaged to knock at the end of the next hundred as well.'],
  ],
  'Guest overstays by a century': [
    ['Guest still asleep, as nobody knocked', 'The passenger was late, so she has gone into another hundred years. She will be very surprised by the bill, eventually.'],
    ['A guest outstays her century', 'Nobody knocked, and she will be charged for another. We were once charged for an afternoon, in 1790, and have never gone back.'],
  ],
  'Crown arrives slightly warm': [
    ['Crown was warm, and passenger has a line', 'They had been told not to try it on, and they had been told twice. A crown is the only hat that remembers.'],
    ['The crown is delivered, and has been worn', 'It was warm, and there was a line upon the passenger’s head. A page tried it on in 1480, and nobody told the king.'],
  ],
  'King crowned with pie dish': [
    ['King crowned with something for pies', 'The passenger was late with the crown, so they used a pie dish. He says that it is the first one that has ever fitted.'],
    ['The king is crowned with a pie dish', 'It is the only one that has ever fitted him, and he has kept it. The crown of 1399 also began as a dish, and nobody says so.'],
  ],
  'Frog only wanted a lift': [
    ['Frog kissed, and is still frog', 'He had only wanted a lift. It is hard to say so, when somebody is already kissing.'],
    ['A frog is kissed, to no purpose', 'He was a frog, and said that he had only wanted a lift. The prince of 1290 was also a frog, but had the decency to change.'],
  ],
  'Prince found in coat pocket': [
    ['Frog turns into prince, in pocket', 'The passenger was late, and it went midnight while he was in there. A pocket is not meant for princes, as they are bigger.'],
    ['A prince is discovered in a pocket', 'He had been a frog until midnight. The pocket was not built for him, and neither, we recall, was the throne of 1290.'],
  ],

  /* What was going on */
  'Shower perfectly ordinary, for ponds': [
    ['Rain is frogs, but ponds do not mind', 'It rained frogs, which is ordinary for a pond. A pond is where frogs go when they have finished being rain.'],
    ['The city is rained upon, by frogs', 'We recall the frogs of 1207, which were larger, and knew their place. Everybody ought to have a hat.'],
  ],
  'Stay in, say wizards, from indoors': [
    ['Wizards say to stay inside, and they are right', 'They were inside already, to test it. There is a storm of spells, and the signposts keep changing their minds.'],
    ['The wizards advise us to remain indoors', 'They gave the advice from indoors. In 1418 a wizard stood out in the storm, and was struck, and people knew where they were.'],
  ],
  'Wind enchanted, nobody wants to ask': [
    ['Wind is magic, and nobody asked it why', 'It is behind everybody today, and it makes everything faster. Nobody wants to ask who did it, in case it was them.'],
    ['The wind is enchanted, and we are not', 'It is behind everybody, and nobody will say who did it. The wind of 1266 was also enchanted, and took a bishop.'],
  ],
  'Wishes granted, while stocks last': [
    ['Rainbow grants wishes, if it has any left', 'They are only small ones, and there is a form. A wish is a thing that was going to happen, if somebody else was in charge.'],
    ['Minor wishes are granted by the council', 'They are subject to approval, and to there being any. The wishes of 1190 were larger, and the council was a turnip by teatime.'],
  ],
  'Hail valuable, and stuck to everybody': [
    ['Hail is worth money, but will not come off', 'It is made of glitter, and it is very beautiful. Nobody can spend it, because it is on their trousers.'],
    ['A valuable hail falls upon the city', 'It is glitter, and it will not come out of the upholstery. The last valuable hail, in 1621, was coins, and it hurt.'],
  ],
  'Wizards can’t agree, street now frog': [
    ['Street turns into frog, because of a word', 'Two wizards cannot agree how to say a spell, and the street was in the middle. It is not known what the frog thinks.'],
    ['The wizards quarrel, and a street is a frog', 'They disagree about the saying of one spell. In 1345 it was two spells, and the cathedral was a duck until spring.'],
  ],
  'Dragon safe, insurers disagree': [
    ['Dragon gets out, and is not dangerous', 'It is on the roofs, and it has not hurt anybody yet. The insurance company thinks that “yet” is an important word.'],
    ['The dragon has escaped, again', 'It is said to be harmless, by everybody but the insurers. The dragon of 1303 was said to be harmless, by the dragon.'],
  ],
  'Procession upsets Guild of Processions': [
    ['Procession found to be the wrong sort', 'The Guild of Processions has complained about it. It is not clear who they will complain to, as they are the ones who do it.'],
    ['The Guild of Processions files a complaint', 'It is about the procession, which we also think is too short. In 1497 it went on for three days, and people were born in it.'],
  ],
  'Other side of portal may be Tuesday': [
    ['Portal opens, and it might be Tuesday', 'It goes in one end and comes out the other, which is how doors work. Nobody knows who left it open.'],
    ['A portal opens, without notice', 'We were given no warning, and nor was Tuesday. The portal of 1422 was announced for a month, and opened on time.'],
  ],
  'Troll wants less insulting bridge': [
    ['Troll on strike, and would like a nicer bridge', 'He says that the one he has is insulting. A bridge cannot say anything, so it must be the shape.'],
    ['The river troll withdraws his labour', 'He would like a bridge that is less insulting. It was built in 1240, to insult him, and it has done its duty.'],
  ],
  'Queue of brooms forms committee': [
    ['Brooms stop in air to have meeting', 'They were stuck in a queue, so they made a committee. A committee is a queue that has sat down.'],
    ['The brooms assemble, and will not disperse', 'They have formed a queue, and the queue has formed a committee. The council was founded in the same way, in 1166.'],
  ],
  'Meeting to last until everyone’s dead': [
    ['Dead hold meeting, and have questions', 'It will last until everybody there is dead, and most of them are. They have a lot of questions saved up.'],
    ['The dead convene, upon old business', 'The meeting is to last until everybody is dead. The meeting of 1340 was the same, and the minutes are still being read.'],
  ],
  'Brooms told to dismount': [
    ['Brooms asked to get off themselves', 'It is the annual inspection, and nobody is allowed to ride into it. Nobody knows how a broom gets off itself.'],
    ['The annual inspection of brooms begins', 'All are to dismount, brooms included. It was first held in 1266, after the Bishop.'],
  ],

  /* What the witch and the knight can do about it */
  'Taxi mended, smells of turnips': [
    ['Witch mends taxi with string and nettles', 'There was a third thing, which she would not name. It smells of turnips, so nobody will ever know what it was.'],
    ['A carriage is repaired by witchcraft', 'String and nettles were used, and it smells of turnips. The palace coach was mended in this way in 1577, and smells of them still.'],
  ],
  'Shield “very brave”, says knight': [
    ['Shield praised for standing in the way', 'The knight told it that it had been very brave. It said nothing, as the brave ones do not like to talk about it.'],
    ['A shield is commended for its bravery', 'The knight told it so himself, after it took the blow. One was knighted in 1419, and would not be carried by anybody after that.'],
  ],

  /* Drivers who didn’t come */
  'Witch called out to urgent hedge': [
    ['Witch does not come, as a hedge needed her', 'Hedges are slow, so an urgent one must have been urgent for years. The passenger was not urgent, so they waited.'],
    ['A hedge requires a witch', 'It was urgent, and the passenger was not. The hedge at the palace was urgent from 1538 to 1570, and was never seen to.'],
  ],
  'Knight challenged by No Entry sign': [
    ['Knight cannot come in, because sign said so', 'It told him that there was no entry, and he has stayed to argue. The passenger was not on the sign at all.'],
    ['A knight is detained by a challenge', 'It was a No Entry sign, and he could not refuse. We have not had a better excuse for a carriage since 1609.'],
  ],
};
