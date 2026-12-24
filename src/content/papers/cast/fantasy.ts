import type { About, Covers } from '../../../game/edition.ts';

/** What Marnie and Barnaby make of what the drivers in `content/cast` get up to. It works like the list in `../fantasy.ts`. */
export const FANTASY_CAST: About = {
  /* People from round here */
  'new-door': {
    good: [
      ['Door made out of what was round the door', '{news}. A door is a piece of wall that has agreed to move.', 'Is a box the outside of something, or the inside?'],
      ['A door is fitted, of the paper sort', '{news}. The city gate is oak, and nine feet thick. It has been stuck since 1502.'],
    ],
    bad: [
      ['Box turns out to have plans of its own', '{news}. Cardboard comes from trees, but only from the tired ones.', 'Is a box the outside of something, or the inside?'],
      ['The carriage is wanting a door', '{news}. A door was formerly hung with a blessing, and a man to open it.'],
    ],
  },
  professional: {
    good: [
      ['Man takes off mask, and is still him', '{news}. A mask is a face that can be kept in a pocket.', 'Who do robbers ring, when they have been robbed?'],
      ['A robber learns his manners', '{news}. The guild took seven years to do that, and there was a hat at the end of it.'],
    ],
    bad: [
      ['Man with sack is taken seriously', '{news}. Robbing is the second oldest job there is. The oldest is being robbed.', 'Who do robbers ring, when they have been robbed?'],
      ['The standard of robber is remarked upon', '{news}. In the old king’s time they wrote first, and it was spelled correctly.'],
    ],
  },
  favour: {
    good: [
      ['Favour goes back to where it came from', '{news}. A favour is money that remembers who had it last.', 'If everybody is even now, who was odd?'],
      ['An obligation is discharged', '{news}. The old families owed one another favours for centuries. It is how the city got its bridge.'],
    ],
    bad: [
      ['Passenger does something for somebody', '{news}. Nobody said what it was for. Most of history is like that.', 'If everybody is even now, who was odd?'],
      ['A debt of honour is carried through the streets', '{news}. The custom was to carry it on a cushion.'],
    ],
  },
  'five-friends': {
    good: [
      ['Man knows people, and they know him back', '{news}. A friend is a cousin who had a choice.', 'Did he know them before they were there?'],
      ['A gentleman is greeted at the roadside', '{news}. The third Duke also knew everybody, but then he had the list.'],
    ],
    bad: [
      ['Five people turn out to be friends', '{news}. It takes years to know somebody, and even longer to say goodbye.', 'Did he know them before they were there?'],
      ['Five introductions, in the open air', '{news}. They were done without a footman, and very nearly without end.'],
    ],
  },
  'given-a-beat': {
    good: [
      ['Singing breaks out, and nobody stops it', '{news}. A song is shouting that has been tidied.', 'Which came first, the drum or asking for quiet?'],
      ['An entertainment is given, and well received', '{news}. We went to disapprove. We stayed for the second verse.'],
    ],
    bad: [
      ['Show takes place where there was no show', '{news}. A theatre is a road with a roof, where everybody has stopped on purpose.', 'Which came first, the drum or asking for quiet?'],
      ['A performance is given upon the road', '{news}. The last one was stopped by the old king, who had not been offered a seat.'],
    ],
  },
  'next-song': {
    good: [
      ['Whales asked for directions, and have some', '{news}. Whales have been at sea for millions of years, and have never once been late.', 'Do whales know that it is music?'],
      ['A road is found by ear', '{news}. The heralds used to sing the way, and were paid by the corner.'],
    ],
    bad: [
      ['Whales asked for directions, but they are whales', '{news}. A whale only knows one road, and it is wet.', 'Do whales know that it is music?'],
      ['A journey is entrusted to some whales', '{news}. We once sent an army out behind a bagpipe. It was much the same.'],
    ],
  },
  'cup-of-tea': {
    good: [
      ['Shouting man found to have been thirsty', '{news}. Tea is what water does when it is being kind.', 'What did people do before tea, when it was bad?'],
      ['A quarrel is dissolved in tea', '{news}. The Peace of 1590 was reached in the same way, but with a larger pot.'],
    ],
    bad: [
      ['Shouting turns out to have been something else', '{news}. People are mostly feelings, with a coat on.', 'What did people do before tea, when it was bad?'],
      ['A gentleman gets down from his van to shout', '{news}. A quarrel used to have pistols, seconds and a breakfast. This one had cups.'],
    ],
  },
  'the-solo': {
    good: [
      ['Song found to have a middle', '{news}. A solo is when the rest of the band has gone to get a drink.', 'If it is loud enough, is it still only one guitar?'],
      ['Music is played at the crossroads', '{news}. We had asked for a lute. It was not a lute.'],
    ],
    bad: [
      ['Music gets into traffic, and cannot get out', '{news}. Loud is only quiet that is standing very close.', 'If it is loud enough, is it still only one guitar?'],
      ['A noise is made, and people stop for it', '{news}. The bells used to do that, but only for fires, and Dukes who were on fire.'],
    ],
  },
  appraisal: {
    good: [
      ['Two people agree about third person', '{news}. The third person was there as well, which is unusual.', 'If a mother is proud, how would anybody find out?'],
      ['The passenger is given a good character', '{news}. The first Duke’s mother never said as much for him. It is in her letters, and on his tomb.'],
    ],
    bad: [
      ['Passenger is described to passenger', '{news}. A mother is somebody who remembers a person from before they were any good at it.', 'If a mother is proud, how would anybody find out?'],
      ['The passenger is found wanting, by two judges', '{news}. The old court had three, and one of them was always asleep. It was kinder.'],
    ],
  },
  understudy: {
    good: [
      ['Man who is not Robin Hood gets to be him', '{news}. Acting is when everybody knows, and nobody says.', 'Who did Robin Hood want to be, when he was little?'],
      ['The theatre is served, after a fashion', '{news}. The outlaw himself was never late. He blew a horn, and it was understood that he had arrived.'],
    ],
    bad: [
      ['Robin Hood turns out to be several people', '{news}. The real one lived in a forest, so the parking was easier.', 'Who did Robin Hood want to be, when he was little?'],
      ['Robin Hood is let down by the present day', '{news}. This newspaper was against him at the time. We were against the forest as well.'],
    ],
  },
  slalom: {
    good: [
      ['Man goes round cone because it was there', '{news}. Other people have to go and find a mountain.', 'Does a cone know which side is its front?'],
      ['A cone is honoured', '{news}. The knights of this city rode at a post in the same way. It was usually the post that won.'],
    ],
    bad: [
      ['Man and cone unable to leave each other', '{news}. A cone is a mountain for people who have to be back by six.', 'Does a cone know which side is its front?'],
      ['A joust is held, against a cone', '{news}. The cone did not salute. We have made a note of the cone.'],
    ],
  },
  'old-pupil': {
    good: [
      ['Man from 1988 gets his answer', '{news}. A question is only an answer with its mouth open.', 'If rivers go to the sea, why do they not stay there?'],
      ['A pupil returns, with his hand still up', '{news}. We were also taught about the river, by the river. It did not take questions.'],
    ],
    bad: [
      ['Question about rivers goes on for some time', '{news}. A river is water that is late for something.', 'If rivers go to the sea, why do they not stay there?'],
      ['A lesson is resumed, after some years', '{news}. The last scholar to ask about the river was given a boat. We expect to hear from him.'],
    ],
  },
  'boss-fight': {
    good: [
      ['Big goose agrees to be got past', '{news}. In the old stories it was a dragon, but dragons are not so good on grass.', 'Where does a goose keep its temper?'],
      ['The goose is met, and the goose yields', '{news}. There has been no such victory since 1402, and that goose was outnumbered.'],
    ],
    bad: [
      ['Goose is not finished', '{news}. A goose is mostly neck, and the neck is mostly opinion.', 'Where does a goose keep its temper?'],
      ['A goose holds the road', '{news}. The Goose Charter is quite clear, and so was the goose.'],
    ],
  },
  'behind-him': {
    good: [
      ['Famous person found near ordinary kerb', '{news}. The dog did not know about any of it, which is how to tell a dog.', 'If everybody is filming it, who is it happening to?'],
      ['A person of note is noticed', '{news}. The sixth Duke was followed about by a man with an easel. It was considered restful.'],
    ],
    bad: [
      ['Man fails to look behind himself', '{news}. The past is behind everybody, and today so was a famous person.', 'If everybody is filming it, who is it happening to?'],
      ['A portrait is attempted, at arm’s length', '{news}. The painters of this city used to stand behind the picture, and not in front of it.'],
    ],
  },
  'upside-down': {
    good: [
      ['Seabird seen the wrong way up', '{news}. To the gull it was everybody else who was upside down, and in a taxi.', 'If a gull had a phone, who would it ring first?'],
      ['A gull’s business is discovered', '{news}. We kept a man on the harbour wall to ask them. He was asked to stop, by the gulls.'],
    ],
    bad: [
      ['Seabird knows more than it is saying', '{news}. Gulls cannot read, but that has never stopped anybody from having a phone.', 'If a gull had a phone, who would it ring first?'],
      ['The city is watched from above', '{news}. It used to be done by ravens, who had the courtesy to look sinister.'],
    ],
  },
  'hats-off': {
    good: [
      ['Funeral held, and everybody well', '{news}. Most funerals would be nicer if they were done like that.', 'What does somebody take off if they have no hat?'],
      ['The proper respect is shown, to nobody', '{news}. It was done beautifully. We have waited years for it, and will not be asking questions.'],
    ],
    bad: [
      ['People are sad together, without checking', '{news}. A hat is taken off to let the sadness out.', 'What does somebody take off if they have no hat?'],
      ['A procession forms of its own accord', '{news}. The hats came off in the correct order. We wept, chiefly about the order.'],
    ],
  },
  instruments: {
    good: [
      ['Taxi comes back down to where roads are', '{news}. Flying is only falling, done by somebody with a hat.', 'Is fog a cloud that has sat down?'],
      ['A carriage descends, and correctly', '{news}. The last man to try it went off the cathedral in 1611. He was very nearly right.'],
    ],
    bad: [
      ['Taxi goes into cloud without leaving road', '{news}. Fog is the only weather that hides, and nobody has asked what it did.', 'Is fog a cloud that has sat down?'],
      ['A gentleman waves a lamp in the fog', '{news}. The lamplighters were a guild, and it was forbidden to follow one home. We begin to see why.'],
    ],
  },
  'one-cow': {
    good: [
      ['Cow turns out to know what it is doing', '{news}. A cow has four stomachs, so one of them is free for thinking.', 'What does a cow count, when it cannot sleep?'],
      ['A cow conducts herself with distinction', '{news}. There is a cow on the city’s arms. She is holding a key, and nobody has dared to ask.'],
    ],
    bad: [
      ['Field found at end of road', '{news}. A field is where roads come from, before somebody picks them.', 'What does a cow count, when it cannot sleep?'],
      ['A carriage is taken into a field, asleep', '{news}. The fourth Duke was found in the same field, and said that it was a treaty.'],
    ],
  },
  'own-time': {
    good: [
      ['Road goes back to being a river for a bit', '{news}. A boat is a cart that has made its peace with water.', 'Who tests the person who does the tests?'],
      ['A boatman conducts himself well', '{news}. Carriages were also floated upon the moat, though only once each.'],
    ],
    bad: [
      ['Test found to have water in it', '{news}. An exam is when somebody who knows asks somebody who does not, and writes it down.', 'Who tests the person who does the tests?'],
      ['An examination is held at the water’s edge', '{news}. The river had an examiner of its own once, with a stick. He passed it every year.'],
    ],
  },
  'best-listener': {
    good: [
      ['Cow has feelings about poem', '{news}. Poetry is writing that has been told to stop before it gets to the edge.', 'Do cows have a favourite word?'],
      ['Verse is given its proper audience', '{news}. The last court poet was paid in cows. It is the first time that one has been consulted.'],
    ],
    bad: [
      ['Poem goes on longer than cow expected', '{news}. A poem is a very short book that somebody insists on reading out.', 'Do cows have a favourite word?'],
      ['A recital is given in a field', '{news}. It was longer than the siege, and there was less to eat.'],
    ],
  },

  /* Legends */
  'so-shiny': {
    good: [
      ['Light in box gets a visitor', '{news}. Things are shiny because they are trying to be the sun.', 'What is the opposite of shiny, and who buys it?'],
      ['A likeness is taken at great speed', '{news}. The sixth Duke moved once, in the ninth week of his, and is remembered as a smear.'],
    ],
    bad: [
      ['Fast thing stops, and that is the trouble', '{news}. Nobody really knows how to stop being fast. Most people just run out of it.', 'What is the opposite of shiny, and who buys it?'],
      ['A driver is dazzled by a lamp', '{news}. We lost most of a navy to that in 1640, and it was only a man with a bonfire.'],
    ],
  },
  'the-tomb': {
    good: [
      ['Triangle in road has a door in it', '{news}. A pyramid is a house for somebody who is not going to need the stairs.', 'Is a pyramid finished, or did they run out of up?'],
      ['A monument is called upon', '{news}. It was done with an axe, as it ought to be.'],
    ],
    bad: [
      ['Roundabout has history in the middle of it', '{news}. Four thousand years is a long time, even for people who were there.', 'Is a pyramid finished, or did they run out of up?'],
      ['A warrior addresses a monument', '{news}. We had begun to think that nobody would ever do it again. There was shouting. It was splendid.'],
    ],
  },
  'the-tortoise': {
    good: [
      ['Crowd turns into one large animal', '{news}. A real tortoise does this with only one person.', 'If everybody is the shell, who is the tortoise?'],
      ['The wall of shields is seen again', '{news}. We reported it as finished in 1388. We withdraw the word.'],
    ],
    bad: [
      ['People find out what lids are for', '{news}. A shield is a lid that has met somebody.', 'If everybody is the shell, who is the tortoise?'],
      ['The old drill is attempted, with dustbin lids', '{news}. The shields were dented, and smelled of fish. So did the originals.'],
    ],
  },
  'since-monday': {
    good: [
      ['Waiting works, if it is done for long enough', '{news}. A bus is a promise with a number on the front.', 'Where would they all be, if it had come on Monday?'],
      ['The patient are rewarded, as in the old tales', '{news}. The queue at the east gate stood for eleven years. It is now a street.'],
    ],
    bad: [
      ['People found where they were on Monday', '{news}. Monday was invented first, and the others were added to make up for it.', 'Where would they all be, if it had come on Monday?'],
      ['A queue recalls what it was promised', '{news}. A prophet who was wrong used to be put in a barrel. She was not even wrong.'],
    ],
  },
  'pole-position': {
    good: [
      ['Two cars set off, but only one is racing', '{news}. Winning is when somebody else was slower, and nobody asked them why.', 'Can a race be won by somebody who is buying eggs?'],
      ['A champion takes the field, such as it is', '{news}. There were once forty knights, and a pie. He had a small pink car to beat, and no pie.'],
    ],
    bad: [
      ['Race has only one person in it', '{news}. It is very hard to lose when nobody else is playing, but it has been done.', 'Can a race be won by somebody who is buying eggs?'],
      ['A champion challenges a shopper', '{news}. By the old rules, a knight who rode at somebody with a basket had to carry the basket.'],
    ],
  },
  'not-in-it': {
    good: [
      ['Picture taken of somebody not there', '{news}. The passenger was in it, sitting on nothing, which is how everybody sits if nobody checks.', 'If nobody saw her, how fast was she not going?'],
      ['The coachman is missing from the portrait', '{news}. The same thing happened to the ninth Duke, but that was paint, and on purpose.'],
    ],
    bad: [
      ['Woman too fast to have been anywhere', '{news}. Speed is how far a thing has gone wrong by the time it stops.', 'If nobody saw her, how fast was she not going?'],
      ['Haste is its own punishment, and also a fine', '{news}. Nobody in this city was early until 1840, and nobody had missed it.'],
    ],
  },
  'road-closed': {
    good: [
      ['Road turns out not to mind', '{news}. A road cannot really be closed, as it has no lid.', 'What does a road do on its day off?'],
      ['A barricade is passed, by a bird', '{news}. The last one in this city held for nine days. Nobody had thought of a bird.'],
    ],
    bad: [
      ['Bird does not see what everybody means', '{news}. She had not seen the sign, the man or the cone, so they may not have been there.', 'What does a road do on its day off?'],
      ['The road was closed, and had said so', '{news}. There was a man, a sign and a cone. The old wall never had more than the man.'],
    ],
  },
  'hold-these': {
    good: [
      ['Passenger becomes part of engine, briefly', '{news}. Electricity is lightning that has been taught to wait.', 'Where does electricity go, when nobody needs it?'],
      ['The lightning is harnessed, as to a cart', '{news}. It used to take a wizard, and he was made to live outside the walls.'],
    ],
    bad: [
      ['Cart found to have weather in it', '{news}. Nobody has ever seen electricity, only what it did to the curtains.', 'Where does electricity go, when nobody needs it?'],
      ['A carriage is powered by something or other', '{news}. A horse may bite, but it does not hum.'],
    ],
  },
  'sixty-years': {
    good: [
      ['Nobody sees man, and then nobody sees him go', '{news}. The best place to hide is behind being somebody that nobody is looking for.', 'How do two invisible people find each other?'],
      ['A feud is conducted properly, at last', '{news}. It has gone on for sixty years, without a single letter to this newspaper.'],
    ],
    bad: [
      ['Two quiet men make no noise at each other', '{news}. A rival is a friend who does not come round.', 'How do two invisible people find each other?'],
      ['A feud enters another year, in silence', '{news}. The old families fought for two centuries about a hedge, and one never heard the end of it.'],
    ],
  },

  /* The ones who change, make deals, or need feeding */
  'old-soldiers': {
    good: [
      ['Troll remembers somebody', '{news}. People who have been through something do not talk about it, so it is polite not to ask.', 'Is a gate still a gate, if it is not across anything?'],
      ['An old soldier is known at the bridge', '{news}. We looked for him in the rolls. There is a page, and somebody has asked us to leave it.'],
    ],
    bad: [
      ['Two people are quiet in the same place', '{news}. It is called remembering, and it is done standing up.', 'Is a gate still a gate, if it is not across anything?'],
      ['Two old soldiers meet at the toll', '{news}. We had a remark ready, about the traffic. We have put it away.'],
    ],
  },
  'free-if-finished': {
    good: [
      ['Man finishes soup, and gets to keep it', '{news}. Eating is the only sport where the loser is inside the winner.', 'How big does a bowl have to be before it is a bath?'],
      ['A feat of eating is recorded', '{news}. The second Duke once ate a swan, a table and an ambassador’s hat. He was not timed.'],
    ],
    bad: [
      ['Large soup is still happening', '{news}. Five minutes is not a long time, unless there is soup in it.', 'How big does a bowl have to be before it is a bath?'],
      ['A trial by soup', '{news}. It was an accepted form of trial until 1455. The soup was usually found innocent.'],
    ],
  },
  // The one that isn’t a joke. Marnie’s stopped explaining, and Barnaby’s gone to see to the lamp.
  'old-wish': {
    good: [
      ['Somebody waves, and it is all right', '{news}. There is usually a reason why things happen. Nobody needs one for this.', 'Is anybody else still waiting for somebody to wave?'],
      ['A small courtesy is returned', '{news}. We have no precedent for it. We have left a space in the book.'],
    ],
    bad: [
      ['There is somebody at the crossing', '{news}. It was asked who she is. Nobody laughed, so it was a proper question.', 'Did anybody ask if she was cold?'],
      ['A matter at the crossing', '{news}. There is an old custom of leaving a lamp there at night. We have gone down to see to it.'],
    ],
  },
  solicitor: {
    good: [
      ['Lawyer lives in bag, and seems to like it', '{news}. The law is very old, and has to be kept somewhere dark.', 'When a lawyer is shut, is he still charging?'],
      ['Counsel is consulted, in his box', '{news}. The city’s own lawyer was also kept in a box, after 1640. It was felt to be best.'],
    ],
    bad: [
      ['Bag has something to say', '{news}. A contract is a story where everybody has the same name, and it is “the party”.', 'When a lawyer is shut, is he still charging?'],
      ['A contract is mentioned, and it glows', '{news}. They used to be sealed with a candle. There is something to be said for a candle. It goes out.'],
    ],
  },
  'says-hes-fine': {
    good: [
      ['Man was fine, and now he is also dry', '{news}. A robot is a person that somebody finished.', 'If he was fine, what was the matter?'],
      ['A man of iron does a good deed', '{news}. The knights of this city were also iron, but only on the outside.'],
    ],
    bad: [
      ['Man in water says he is not in trouble', '{news}. A puddle is a lake that has not told anybody.', 'If he was fine, what was the matter?'],
      ['A boatman declines to be saved', '{news}. It is an old tradition. In the flood of 1703 the mayor had to be asked nine times.'],
    ],
  },
  'the-enemy': {
    good: [
      ['Van stops being in the way', '{news}. A war is when two people want the same place, and only one of them has a van.', 'If there is no enemy, who do the generals ring?'],
      ['The field is won without a blow', '{news}. There ought to have been a sword handed over, on a cushion. We have sent round a cushion.'],
    ],
    bad: [
      ['Van gets war all to itself', '{news}. History is written by whoever got the parking space.', 'If there is no enemy, who do the generals ring?'],
      ['War is declared upon a van', '{news}. We used to have heralds for that. One of them would have tried knocking on the window.'],
    ],
  },
  'the-cake': {
    good: [
      ['Cake makes somebody very happy', '{news}. It is not known what Dollop is. It is not really known what cake is, either.', 'What did people have on birthdays, before cake?'],
      ['A cake is received with proper feeling', '{news}. The old king once said “thank you” for a cake, and it was carved over the door.'],
    ],
    bad: [
      ['Cake does not get where it was going', '{news}. A cake is a loaf that has been told it is special.', 'What did people have on birthdays, before cake?'],
      ['A cake is lost to the nation', '{news}. The royal taster went the same way in 1660. He was buried with full honours, and a fork.'],
    ],
  },
};

/** Why they didn’t come, and what some of them did about it when it all went wrong. */
export const FANTASY_EXCUSES: Covers = {
  'Taxi goes soggy': [
    ['Taxi goes back to being trees', '{news}. It will be leaves next, if nobody says anything.'],
    ['A carriage is lost to the damp', '{news}. The cathedral has been left out in all weathers since 1120, and it has never gone soft.'],
  ],
  'Family matter resolved': [
    ['Family has matter, and then does not', '{news}. A family is a group of people who all know what it was, and do not say.'],
    ['A family matter is settled, and quickly', '{news}. The old houses took a century over theirs, and there were songs about it.'],
  ],
  'Man still saying goodbye': [
    ['Goodbye found to be longer than hello', '{news}. Nobody knows who said the first goodbye. He may not have finished.'],
    ['A leave-taking of the old length', '{news}. We approve. The second Duke took a fortnight to leave a room, and was thought abrupt.'],
  ],
  'City mourns lost eyelash': [
    ['Small hair missed by large city', '{news}. An eyelash is there to keep things out of the eye, so it may have seen something.'],
    ['A day of mourning is observed, for a lash', '{news}. The flag is at half mast. It has been since 1893, as the rope is stuck.'],
  ],
  'Taxi blames Mercury': [
    ['Planet gets in the way from a long way off', '{news}. Mercury is the smallest one, so it has to make its own fun.'],
    ['The stars are consulted, and blamed', '{news}. The court astrologer was only ever permitted to blame Saturn.'],
  ],
  'Duck helped across road': [
    ['Duck gets to the other side', '{news}. It is usually a chicken, and nobody ever finds out why.'],
    ['A duck is given precedence', '{news}. This is correct. In a procession a duck comes after the mayor, and before a passenger.'],
  ],
  'Parents’ evening gets loud': [
    ['School hears back from a parent', '{news}. Schools were invented so that children could be told off by somebody with a timetable.'],
    ['A parent makes herself heard', '{news}. We went to that school. Nobody ever raised their voice for us. We have sent her a small medal.'],
  ],
  'Passenger double-books self': [
    ['Passenger arranges to be in two places', '{news}. Only ghosts have ever managed it, and they are always late for one.'],
    ['The passenger’s diary is found in disorder', '{news}. A person of quality had a man for that, and the man had a smaller man.'],
  ],
  'Ladder, cake and vicar all found': [
    ['Three things found, and nobody asks what for', '{news}. A ladder is stairs for one person. The cake and the vicar are the normal kind.'],
    ['A ladder, a cake and a vicar are procured', '{news}. It used to be a very common order. Nobody now living remembers what it was for.'],
  ],
  'Retired champion finds better corner': [
    ['Man prefers a different bend', '{news}. A corner is two roads meeting, and one of them being surprised.'],
    ['A corner is preferred to a passenger', '{news}. The corners of this city are very fine. They were put in by a Duke who could not draw a line.'],
  ],
  'Driver still considering it': [
    ['Thought takes up whole road', '{news}. Thinking is talking, but with the door shut.'],
    ['A driver pauses to reflect', '{news}. The city fathers considered the bridge for sixty years. It was built while they were at lunch.'],
  ],
  'Taxi delayed by extra level': [
    ['Game will not end, so nobody can leave it', '{news}. In ancient times a game went on until somebody was king.'],
    ['A contest goes to a fifth game', '{news}. The chess match of 1711 is also undecided. Both gentlemen are dusted on Fridays.'],
  ],
  'Ring light dies, tributes pour in': [
    ['Lamp goes out, and is missed', '{news}. Everything that shines has to stop, except the sun, which only goes round the back.'],
    ['A light goes out in the city', '{news}. We did not know the lamp. We are told that it was always on.'],
  ],
  'Woman followed by own car': [
    ['Woman followed by what she was sitting in', '{news}. The same thing happens to snails, and they have got used to it.'],
    ['A lady is pursued by her own carriage', '{news}. It is a form of loyalty. The third Duke’s carriage once went to his wedding without him.'],
  ],
  'Hearse passed by bus': [
    ['Something passes, and it is a bus', '{news}. Everybody goes in the end, but a bus goes every ten minutes.'],
    ['A hearse is overtaken', '{news}. It was the one carriage in this city that nobody ever passed. We had thought it was manners.'],
  ],
  'Taxi waits for permission to land': [
    ['Taxi goes round until somebody says stop', '{news}. The trouble with a circle is that nobody was there when it started.'],
    ['A carriage awaits leave to descend', '{news}. He is quite right to ask. We have written out the permission, and are looking for somebody tall.'],
  ],
  'Man oversleeps, still at it': [
    ['Man comes to the end of being awake', '{news}. Sleep was discovered by somebody who was trying to do something else.'],
    ['The driver is abed', '{news}. The city watch slept through the whole of 1422, and there were no complaints.'],
  ],
  'Examiner fails self': [
    ['Woman catches herself at it', '{news}. It was very fair of her, and she has not forgiven it.'],
    ['A judge finds against herself', '{news}. It is the first honest verdict in this city since 1530, and that one was a mistake.'],
  ],
  'Sunset delays taxi': [
    ['Sun goes down while people are looking', '{news}. It goes under the city at night, which is why some of the cellars are warm.'],
    ['The sunset is permitted to interrupt', '{news}. We have had eight hundred years of them. The one in 1604 was better attended.'],
  ],
  'Taxi finishes ride without passenger': [
    ['Journey goes off by itself', '{news}. The passenger was still at the beginning, which is the part that journeys leave behind.'],
    ['The carriage arrives, unencumbered', '{news}. The old coaches also left without people, but they would come back round and gloat.'],
  ],
  'Duchess busy slaying, back by tea': [
    ['Something is having a worse day', '{news}. To slay a thing is like killing it, but in better boots.'],
    ['A duchess attends to her duties', '{news}. It is about time that somebody did. We have wept on the type, and this may smudge.'],
  ],
  'Taxi recalled to Rome': [
    ['Rome wants one of its people back', '{news}. Rome was not built in a day, so they may still be short of hands.'],
    ['Rome sends for its legionary', '{news}. We had hoped that they had forgotten. We never gave them back the road, either.'],
  ],
  'Taxi cancelled before it was booked': [
    ['Passenger changes mind that they have not had', '{news}. Time is what stops everything from having happened already. It cannot have been looking.'],
    ['A refusal arrives before the invitation', '{news}. It is rude, but it is early. We have waited years to say that of a taxi.'],
  ],
  'Champion refuses to leave podium': [
    ['Man stays at the top of small stairs', '{news}. A podium is a staircase for people who have already arrived.'],
    ['A champion declines to step down', '{news}. The fifth Duke did the same. In the end they built the palace round him.'],
  ],
  'Taxi waits nearly a second': [
    ['Woman waits, but nobody sees her do it', '{news}. A second is called that because there was one before it.'],
    ['The driver does not tarry', '{news}. A coachman would wait until the horse complained. The horse was from a very good family.'],
  ],
  'Taxi due round again in April': [
    ['Bird to come back in spring, as birds do', '{news}. The others go somewhere warm. It is thought that she goes past it.'],
    ['The next carriage is in April', '{news}. It is in keeping with tradition. The post from 1890 is also expected.'],
  ],
  'Power cut blamed on taxi': [
    ['Dark comes early, and somebody owns up', '{news}. Dark is not made of anything. It is what was there before the bill.'],
    ['The city is returned to candlelight', '{news}. For a little while everything was as it should be, and nobody could see it.'],
  ],
  'Man defeated by low chair': [
    ['Chair has man, and is not giving him back', '{news}. A chair is a lap that nobody is using.'],
    ['A warrior is detained by the furniture', '{news}. The throne is also low. It has decided the succession twice.'],
  ],
  'Darkness calls wrong number': [
    ['Darkness rings, but not for him', '{news}. It must have been for somebody else’s darkness. People do not always check.'],
    ['The darkness makes an error', '{news}. In the old prophecies it always got the name right, and it came in person.'],
  ],
  'Man shouts on cliff until teatime': [
    ['Man has word with the sea', '{news}. The sea did not say anything, but it went out.'],
    ['A gentleman shouts from the cliff', '{news}. The city had an official shouter until 1777. He was dismissed, but nobody could tell him.'],
  ],
  // She’s frightened, so nobody makes anything of this one.
  'Something comes to collect taxi': [
    ['Something has come for somebody', '{news}. Nobody knows what it was. Somebody ought to go round, with a light.'],
    ['A driver is sent for', '{news}. We know the old stories about that. We have not printed them.'],
  ],
  'Ancient entity naps in sunbeam': [
    ['Something older than time has a lie-down', '{news}. If it is older than time, it has probably earned it.'],
    ['The ancient one is at rest', '{news}. The prophecy says that it will wake. It does not mention the cushion.'],
  ],
  'Taxi finds one bolt too many': [
    ['Small piece of metal belongs to somebody', '{news}. It is thought to be the first thing that was ever lost by being found.'],
    ['A bolt is found, and honestly reported', '{news}. When the clock tower was finished there were eleven left over. We do not stand under it.'],
  ],
  'Commander called to budget meeting': [
    ['Soldier sent in to face some numbers', '{news}. Wars are very expensive, which is why people like to hold them somewhere else.'],
    ['A commander is summoned by the purse', '{news}. The great siege was very nearly lost to a meeting. The enemy sent in sandwiches.'],
  ],
  'Taxi smells bakery, is gone': [
    ['Smell of bread turns out to be stronger', '{news}. A smell is a piece of food that has gone on ahead.'],
    ['A driver is drawn away by buns', '{news}. We lost a cavalry charge to the same bakery in 1645.'],
  ],
  'Nothing happened, say witnesses': [
    ['Nothing happens, and people saw it', '{news}. It is very hard to see nothing, and they had all seen the same one.'],
    ['No event is recorded', '{news}. We have entered it in full.'],
  ],
  'Taxi trouble solved with hairgrip': [
    ['Small bent thing beats large broken thing', '{news}. A hairgrip is a spanner for the head.'],
    ['A carriage is held together by a hairgrip', '{news}. So is the crown. It is not generally known.'],
  ],
  'Taxi ride sponsored by mattress': [
    ['Bed pays for taxi', '{news}. People have always kept their money under a mattress, so it was bound to learn.'],
    ['A mattress acts as patron', '{news}. The Dukes were also patrons of the road, and were about as lively.'],
  ],
  'Woman had folder ready': [
    ['Woman knew, and had written it down', '{news}. A prophecy is a guess that has been kept in a folder.'],
    ['A lady is found to have kept records', '{news}. We have proposed. That is to say, we have proposed a joint archive.'],
  ],
  'It was all a dream': [
    ['Bad thing turns out not to have been one', '{news}. Dreams are made at night, by people with no training.'],
    ['The events are withdrawn', '{news}. We had already set the type. It was a very good accident.'],
  ],
  'Accident fails to have happened': [
    ['Accident goes to live in the past', '{news}. Most accidents are there already, but this one was given a head start.'],
    ['We take delivery of an accident, for 1642', '{news}. We have found it in our pages for that year. We had blamed a comet.'],
  ],

  /* DriverGuy, who’d never tell them why */
  'Driver points at sky, leaves': [
    ['Man points up, and everybody looks', '{news}. A finger is the oldest kind of map. It only has one place on it.'],
    ['A coachman points to the heavens', '{news}. The ninth Duke pointed at everything, and kept a man who went to see what it was.'],
  ],
};
