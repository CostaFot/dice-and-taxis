import type { About, Covers } from '../../../game/edition.ts';

/** What Cordelia and Leonard make of what the drivers in `content/cast` get up to. It works like the list in `../eldritch.ts`. */
export const ELDRITCH_CAST: About = {
  /* People from round here */
  'new-door': {
    good: [
      ['A new door is made, and it is very thin', '{news}. Uncle Cardboard had wanted a box for a new taxi door. A cardboard door does not keep anything out. It only asks.'],
      ['Cardboard door meets council standards', '{news}. Uncle Cardboard had wanted a box for a new taxi door. The doors at the town hall are made of the same thing.'],
    ],
    bad: [
      ['Uncle Cardboard’s taxi has a gap in it', '{news}. Uncle Cardboard had wanted a box, to make a taxi door. A taxi with no door is an invitation, and something will accept.'],
      ['Shortage of doors affects one taxi', '{news}. Uncle Cardboard had only wanted a new door. There is a long wait for doors in this city, because of all the knocking.'],
    ],
  },
  professional: {
    good: [
      ['Masked man sees who is driving, and gives in', '{news}. A robber had got into the taxi, and seen that Don Meteretti was driving. Even robbers are afraid of something.'],
      ['Robber turns out well in the end', '{news}. A robber had got into Don Meteretti’s taxi, and they had a talk. We have always said that the young need a hobby.'],
    ],
    bad: [
      ['A robber meets Don Meteretti, and that is worse', '{news}. A robber had got into Don Meteretti’s taxi. Every robber works for somebody, and it goes down a lot further than banks.'],
      ['Crime is down, now that it is supervised', '{news}. A robber had got into Don Meteretti’s taxi, and been given some advice. The council could use somebody like that.'],
    ],
  },
  favour: {
    good: [
      ['Favour is done, but nobody here is ever even', '{news}. A passenger had done Don Meteretti a favour, so now they are even. Nothing stays even here. The whole city slopes.'],
      ['Favour is returned, in the normal way', '{news}. A passenger had done a favour for Don Meteretti. We do not owe him anything, and we should like that in writing.'],
    ],
    bad: [
      ['A briefcase is taken to where it wanted to go', '{news}. A passenger had a briefcase to deliver, for Don Meteretti. We have counted the briefcases, and there is one for each of us.'],
      ['Briefcase is moved, and that is all we asked', '{news}. A passenger had a briefcase to deliver, for Don Meteretti. We asked him what was in it, and then we stopped asking.'],
    ],
  },
  'five-friends': {
    good: [
      ['Stavros knows everybody at the bus stop', '{news}. Stavros had stopped at a bus stop, and he knew all five people there. No bus has ever been seen at that bus stop.'],
      ['Popular man turns out to have friends', '{news}. Stavros had stopped at a bus stop, and he knew everybody there. He did not summon them. They were waiting for a bus.'],
    ],
    bad: [
      ['Five people were waiting for Stavros', '{news}. Stavros had stopped at a bus stop, and five people there all knew his name. We know that bus stop. We walk.'],
      ['Delay at bus stop was caused by friendship', '{news}. Stavros had stopped at a bus stop, because he knew everybody. It was not a secret meeting. Those are much shorter.'],
    ],
  },
  'given-a-beat': {
    good: [
      ['Nobody can say no to Carrie Mehome’s song', '{news}. Some football fans had a drum, so Carrie Mehome began to sing. Nobody has asked who taught her that song.'],
      ['Singing crowd were only football fans', '{news}. Some football fans had a drum, and Carrie Mehome sang. They were not under a spell. They were from out of town.'],
    ],
    bad: [
      ['Carrie Mehome sings, and something wakes up', '{news}. Carrie Mehome sang to somebody’s drum. The old books say that it begins with a drum, a voice and some feathers.'],
      ['Drums in the street were entertainment', '{news}. Carrie Mehome had been singing to a drum in the street. Anybody who rang us about the drum will be sent a programme.'],
    ],
  },
  'next-song': {
    good: [
      ['The whales have given a taxi directions', '{news}. Alex had let the next song choose the road, and it was whales. The whales knew the way, and they will want something for it.'],
      ['Song tells taxi where to go, by chance', '{news}. Alex had let the next song choose the road, and it was whales. It was only luck, and we would still buy a map.'],
    ],
    bad: [
      ['Whales call a taxi to the water', '{news}. Alex had let the next song choose the road, and it was whales. When a whale calls somebody, it is not to say hello.'],
      ['Whale song is found not to be a map', '{news}. Alex had let the next song choose the road, and it was whales. A whale does not know our one-way system.'],
    ],
  },
  'cup-of-tea': {
    good: [
      ['Big Teddy’s flask is never empty', '{news}. Big Teddy had given tea to an angry van driver. We have watched him pour it, and there is no bottom to that flask.'],
      ['Angry man is cured by a warm drink', '{news}. Big Teddy had given tea to an angry van driver. There was nothing in the cup but tea. We had it tested.'],
    ],
    bad: [
      ['Big Teddy’s tea makes people tell the truth', '{news}. Big Teddy had given tea to an angry van driver. People tell that flask everything, and we ask who the flask tells.'],
      ['People round flask were not a cult', '{news}. Big Teddy had poured tea for everybody. They were standing in a circle because that is how people stand round a flask.'],
    ],
  },
  'the-solo': {
    good: [
      ['Roxie plays a very old note, and it works', '{news}. Roxie had a guitar solo on, very loudly, at the lights. One of those notes has not been heard since the flood.'],
      ['Shaking in the street was only Roxie', '{news}. Roxie had a guitar solo on, very loudly, at the lights. The cracks in the road were there before she came.'],
    ],
    bad: [
      ['Roxie’s guitar solo can be heard underneath', '{news}. Roxie had a guitar solo on, very loudly, at the lights. Some of those notes should not be played so near the water.'],
      ['Loud noise at the lights was only music', '{news}. Roxie had a guitar solo on, at the lights. We listened to all seven minutes, and it was not calling anything up.'],
    ],
  },
  appraisal: {
    good: [
      ['Two great powers speak on the telephone', '{news}. Ms Tanaka had been on the telephone to the passenger’s mother. We felt the two of them speak, through the floor.'],
      ['Passenger’s appraisal goes well', '{news}. Ms Tanaka and the passenger’s mother had talked on the telephone. No magic was used. They had both made notes.'],
    ],
    bad: [
      ['Two people now know all about one passenger', '{news}. Ms Tanaka had been on the telephone to the passenger’s mother. Even the harbour is afraid of those two.'],
      ['Passenger is not cursed by own mother', '{news}. The passenger’s mother had been on the telephone to Ms Tanaka. It was not a curse. It was feedback.'],
    ],
  },
  understudy: {
    good: [
      ['Nobody has ever been allowed to stop this play', '{news}. Priya was getting an actor to his play. It has the same ending every night, and we ask who is making them do it.'],
      ['Man with arrow in hat was in a play', '{news}. Priya was getting an actor to his play, and he had an arrow in his hat. That only leaves one more arrow to explain.'],
    ],
    bad: [
      ['Something does not want the play to finish', '{news}. Priya was trying to get an actor to his play. Something there does not want anybody to see the last act.'],
      ['Trouble at theatre was not the ghost', '{news}. Priya was trying to get an actor to his play. Theatres always blame the ghost. It is always the timetable.'],
    ],
  },
  slalom: {
    good: [
      ['The cone was waiting for Kenji', '{news}. Kenji had stopped his taxi for one traffic cone. He and the cone looked at each other, as if they had met before.'],
      ['Cone and driver are both unharmed', '{news}. Kenji had stopped for a traffic cone, and driven round it. That is what a cone is for, and hardly anybody does it well.'],
    ],
    bad: [
      ['Kenji drives circles round a traffic cone', '{news}. Kenji was driving round a traffic cone. Circles are how people used to call things up out of the sea, so we took chairs.'],
      ['Circles on road were made by a taxi', '{news}. Kenji was driving round a traffic cone. Nobody needs to measure the circles that he left, or to lie down in them.'],
    ],
  },
  'old-pupil': {
    good: [
      ['Singh has known about the rivers since 1988', '{news}. An old pupil had got into Singh’s taxi, to ask about rivers. Nobody asks about those, unless one of them has called.'],
      ['Geography lesson is still useful', '{news}. An old pupil had got into Singh’s taxi, to ask about rivers. The rivers have not moved since 1988, whatever people say.'],
    ],
    bad: [
      ['Man is still asking about the rivers', '{news}. An old pupil had asked Singh about rivers. They all go to the same place here, and no teacher likes to say what is in it.'],
      ['Water runs downhill, as taught in class', '{news}. An old pupil had asked Singh about rivers. They do not go anywhere strange. They go to the sea, and the sea is only wet.'],
    ],
  },
  'boss-fight': {
    good: [
      ['The big goose stands aside for Jiyoon', '{news}. Jiyoon had met a very big goose in the road, and learned its steps. Nobody has danced those for four hundred years.'],
      ['Very large goose is only well fed', '{news}. Jiyoon had met a very big goose in the road. It is not guarding anything, and it has no secret form. People feed it.'],
    ],
    bad: [
      ['The goose moves in a very old pattern', '{news}. Jiyoon had met a very big goose in the road. It walks in a pattern, and the same one is on the floor of the old baths.'],
      ['Goose walks in pattern, because of grass', '{news}. Jiyoon had met a very big goose in the road, and says that it walks in a pattern. It goes left because the grass is there.'],
    ],
  },
  'behind-him': {
    good: [
      ['The dog is the one who is in charge', '{news}. Somebody very famous was standing behind The Influencer, with a dog. He did not notice them. The dog noticed him.'],
      ['Fame is caused by standing near a camera', '{news}. The Influencer had his camera out, and somebody famous was near it. Nobody sells their soul for fame. They stand about.'],
    ],
    bad: [
      ['The Influencer did not look behind him', '{news}. The Influencer was filming himself, and somebody famous was right behind him. One day it will be something else.'],
      ['Famous person was there the whole time', '{news}. Somebody famous was at the kerb, and The Influencer was looking the other way. He was not in a trance. He does that.'],
    ],
  },
  'upside-down': {
    good: [
      ['Auntie Cassandra was right about the gull', '{news}. Auntie Cassandra had seen a gull hanging upside down. For whoever that gull works for, it was the right way up.'],
      ['Gull was upside down for good reasons', '{news}. Auntie Cassandra says that a gull was spying on her, upside down. A gull will stand on its head for one chip.'],
    ],
    bad: [
      ['A gull was taking notes about a taxi', '{news}. A gull was hanging upside down over Auntie Cassandra’s taxi. She says that it takes notes. We have seen the notes.'],
      ['Gull does not work for anybody', '{news}. A gull was hanging upside down over Auntie Cassandra’s taxi, with a phone. It is only a bird. It will not know the code.'],
    ],
  },
  'hats-off': {
    good: [
      ['Every hat in the street comes off', '{news}. People in the street were taking their hats off to Mr Mortimer. We think that the hats went first. Hats know things.'],
      ['Hats came off because of the wind', '{news}. People in the street were taking their hats off to Mr Mortimer. That corner is very windy, and we have written about it.'],
    ],
    bad: [
      ['Cars follow Mr Mortimer without being asked', '{news}. Four cars had joined on behind Mr Mortimer’s, and nobody had asked them to. That is how the last procession begins.'],
      ['Line of cars was only a line of cars', '{news}. Four cars were following Mr Mortimer. It was not a procession. He does twenty, and nobody can overtake on that road.'],
    ],
  },
  instruments: {
    good: [
      ['A light in the fog leads a taxi safely home', '{news}. Captain Altitude had followed a man with a torch, in the fog. That was one of the kind lights. Some of them are not.'],
      ['Light in the fog was a man with a torch', '{news}. Captain Altitude had followed a light in the fog, and it was a man with a torch. It takes two batteries.'],
    ],
    bad: [
      ['A light in the fog was waving to somebody', '{news}. Captain Altitude had followed a light in the fog. It was not waving to him. It was waving to something bigger, higher up.'],
      ['Strange light in the fog is explained', '{news}. Captain Altitude had followed a light in the fog. It was a man with a torch. We always say to look for the man first.'],
    ],
  },
  'one-cow': {
    good: [
      ['One cow knows more than she says', '{news}. Mr Snooze had driven into a field, and was counting the cow. She has been there for longer than the field has.'],
      ['Cow is helpful, as cows often are', '{news}. Mr Snooze had driven into a field, and was counting the cow. She is not a messenger. She is a cow, and she was having lunch.'],
    ],
    bad: [
      ['Mr Snooze is counting cows in his sleep', '{news}. Mr Snooze was counting cows in a field, and had got to one. Something happens at seven, so we hope that he stays slow.'],
      ['Counting cows makes man sleepy', '{news}. Mr Snooze was counting cows in a field. People fall asleep when they do that. It is not a spell, and sheep work as well.'],
    ],
  },
  'own-time': {
    good: [
      ['The water let The Examiner go through', '{news}. The Examiner was testing a taxi in an underpass full of water. The sea is always polite to somebody with a clipboard.'],
      ['Underpass is flooded, as it was designed to be', '{news}. The Examiner was testing a taxi in an underpass full of water. It has been full since the day that it opened.'],
    ],
    bad: [
      ['A man rows in the underpass, and always has', '{news}. The Examiner was testing a taxi in a flooded underpass. There is a man in a boat there, and nobody saw him get in.'],
      ['Flooded underpass comes up in driving test', '{news}. The Examiner was testing a taxi in a flooded underpass. It is a blocked drain, and there are two marks for saying so.'],
    ],
  },
  'best-listener': {
    good: [
      ['The cow had heard the poem before', '{news}. Pablo the Poet was reading a poem to a cow, in a field. She did not ask what it meant. We think that she wrote it.'],
      ['Poem ends, and field goes back to normal', '{news}. Pablo the Poet was reading a poem to a cow. The grass in that field is flat because she lies on it, and for no other reason.'],
    ],
    bad: [
      ['Pablo reads a poem aloud, near the harbour', '{news}. Pablo the Poet was reading a poem to a cow, in a field. Some verses should only be read with the windows shut.'],
      ['Cow stares at poet, which is normal', '{news}. Pablo the Poet was reading a poem to a cow. She was not under a spell. That is how a cow looks at anything.'],
    ],
  },
  'so-shiny': {
    good: [
      ['Zip and the flashing light are friends now', '{news}. Zip had found a speed camera, and he thought that it was lovely. It only flashes at what it wants to remember.'],
      ['Flashing light was a speed camera', '{news}. Zip had found a speed camera, and he was very pleased with it. We have had six calls about that light since May.'],
    ],
    bad: [
      ['Zip cannot leave the flashing light alone', '{news}. Zip had found a speed camera, and he would not leave its light. That is how they used to catch fish in the harbour.'],
      ['Shiny thing belongs to the council', '{news}. Zip wanted to keep a speed camera, because it was shiny. It is bolted to the road for a reason, and now we know it.'],
    ],
  },
  'one-shoe': {
    good: [
      ['A shoe was waiting in the road for Zip', '{news}. Zip had found one tap shoe in the road. Nobody loses one shoe by accident. They leave it there to be followed.'],
      ['Shoe in the road had come off', '{news}. Zip had found one tap shoe in the road. People lose a shoe all the time, and most of those people are still here.'],
    ],
    bad: [
      ['There was only one shoe in the road', '{news}. Zip had found one tap shoe in the road. Something is still wearing the other one. We have heard it on our stairs.'],
      ['Single shoe is not a sign', '{news}. Zip had found one tap shoe in the road. It is not a sign of anything, except that somebody in this city has a cold foot.'],
    ],
  },
  'the-tomb': {
    good: [
      ['The pyramid lets Xandria go', '{news}. Xandria had found a pyramid on a roundabout. Nobody put it there. They built the roundabout to go round the pyramid.'],
      ['Pyramid is a garden ornament', '{news}. Xandria had found a pyramid on a roundabout. It is a garden ornament, and a local company paid for it.'],
    ],
    bad: [
      ['Xandria goes too near the pyramid', '{news}. Xandria had found a pyramid on a roundabout. It is there so that whatever is inside can never work out which way to go.'],
      ['Delay at roundabout, which has a pyramid', '{news}. Xandria had stopped at a roundabout, to look at the pyramid on it. We asked the council for roses, and we got that.'],
    ],
  },
  'the-tortoise': {
    good: [
      ['A crowd raises its shields to Maximus', '{news}. A crowd was holding up dustbin lids, and Maximus Fareus knew what it meant. So did the crowd, and nobody had told them.'],
      ['Dustbin lids are put to good use', '{news}. Maximus Fareus had met a crowd, with dustbin lids over their heads. It was not an army. It was the day for the bins.'],
    ],
    bad: [
      ['A crowd obeys Maximus, and cannot say why', '{news}. Maximus Fareus had met a crowd with dustbin lids, and they did as he said. Their hands knew how, and nobody had taught them.'],
      ['People with lids were waiting for the bins', '{news}. Maximus Fareus thought that some people with dustbin lids were his army. They were waiting for the bins, and so are we.'],
    ],
  },
  'since-monday': {
    good: [
      ['Professor Chronos’s Monday has come', '{news}. Professor Chronos had told some people that a bus would come on Monday. She had never said which Monday. It was this one.'],
      ['Waiting at a bus stop does work', '{news}. Professor Chronos had told some people to wait for a bus. They have only been there since Monday, which is about average.'],
    ],
    bad: [
      ['They have been waiting since Monday', '{news}. Some people had waited since Monday, because Professor Chronos said that it was coming. She never said that it was a bus.'],
      ['Queue blames professor, and not the council', '{news}. Professor Chronos had told some people that a bus was coming. The council would never have said anything so wild.'],
    ],
  },
  'pole-position': {
    good: [
      ['Roland Rocket wins, but against whom?', '{news}. Roland Rocket had raced a small pink car. He never saw who was driving it, and we do not think that anybody was.'],
      ['Fast driver is explained by fast car', '{news}. Roland Rocket had raced a small pink car. He has not made a deal with anything. He had his foot down.'],
    ],
    bad: [
      ['Roland Rocket was racing a small pink car', '{news}. Roland Rocket had raced a small pink car. There is one just behind him in every old painting, and nobody likes to say.'],
      ['Race was only some traffic lights', '{news}. Roland Rocket thought that he was in a race with a small pink car. It was on its way to buy bread.'],
    ],
  },
  'not-in-it': {
    good: [
      ['The camera cannot see The Smudge', '{news}. A speed camera took a picture of The Smudge’s taxi, and she is not in it. There is only a passenger, sitting on nothing.'],
      ['Driver missing from photo was just quick', '{news}. A speed camera took a picture of The Smudge’s taxi, and missed her. She is not invisible. She is early.'],
    ],
    bad: [
      ['There is no driver in this photograph', '{news}. A speed camera took a picture of The Smudge’s taxi, and she is not in it. We know of others who never come out in pictures.'],
      ['Speed camera is much too slow', '{news}. A speed camera took a picture of The Smudge’s taxi, and missed her. It was made for buses, and it has mostly seen a bench.'],
    ],
  },
  'road-closed': {
    good: [
      ['A closed road opens for Momentum Bird', '{news}. Momentum Bird had driven at a closed road, and it opened. A road is only closed until somebody comes who is fast enough.'],
      ['Road opens ahead of schedule', '{news}. Momentum Bird was the first to use a road that was still closed. It is four months early, and the paint is nearly dry.'],
    ],
    bad: [
      ['That road was closed for a reason', '{news}. Momentum Bird did not see that a road was closed. Whatever was behind that sign has seen Momentum Bird.'],
      ['Road sign was perfectly clear', '{news}. A sign said that a road was closed, and Momentum Bird went straight through it. We can only make the letters so big.'],
    ],
  },
  'hold-these': {
    good: [
      ['Something went right through a passenger', '{news}. Voltage had asked a passenger to hold two wires. Something went in at one hand, and it has not all come out yet.'],
      ['Loose wire was the only mystery', '{news}. Voltage had asked a passenger to hold two wires together. Most of the harbour is wired in the same way.'],
    ],
    bad: [
      ['Passenger holds two wires, and is noticed', '{news}. Voltage had asked a passenger to hold two wires. There is more than electricity in our wires, and some of it sings.'],
      ['Strange lights were only Voltage', '{news}. Voltage’s taxi was smoking, and a passenger had to hold two wires. Anybody who saw lights should ring her, and not us.'],
    ],
  },
  'sixty-years': {
    good: [
      ['Man was in the taxi, and then he was not', '{news}. A man had appeared in Old Man Flashstep’s taxi, between two sets of lights. We only know of one thing that does that.'],
      ['Man in taxi had used the door', '{news}. An old rival had got into Old Man Flashstep’s taxi. He did not appear out of the air. He used the door, and nobody looked.'],
    ],
    bad: [
      ['Two old rivals have found each other again', '{news}. Old Man Flashstep had found his old rival in the taxi. They last met sixty years ago, and the city still has the marks.'],
      ['Men who vanish are only quick', '{news}. Old Man Flashstep had found an old rival in his taxi. Nobody vanished, or appeared. They both wear very soft shoes.'],
    ],
  },
  'old-soldiers': {
    good: [
      ['Grit and a troll did something on a bridge', '{news}. Grit had met the troll from the toll bridge, and they know each other. Neither of them will say what the bridge did.'],
      ['Toll is discussed by two old colleagues', '{news}. Grit had met the troll from the toll bridge. He is only a troll in the sense that he lives under a bridge, and is a troll.'],
    ],
    bad: [
      ['Grit meets a troll from before', '{news}. Grit had met the troll from the toll bridge. Something happened to those two, and it has not finished happening.'],
      ['Delay at toll bridge is two old friends', '{news}. Grit had met the troll who takes the money at the toll bridge. The council should get a machine. A machine has no past.'],
    ],
  },
  'free-if-finished': {
    good: [
      ['Barry Burst has seen the bottom of the bowl', '{news}. Barry Burst had eaten a bowl of soup as big as a wheel. Nobody had ever seen the bottom of it, and there was a reason.'],
      ['Large soup is eaten by a hungry man', '{news}. Barry Burst had eaten a bowl of soup as big as a wheel. There was no trick to it. He had a spoon.'],
    ],
    bad: [
      ['Barry Burst looks into the soup for too long', '{news}. Barry Burst had been given a bowl of soup as big as a wheel. A bowl like that is not for eating. It is for looking into.'],
      ['Soup is not listening to anybody', '{news}. Barry Burst had been given a bowl of soup as big as a wheel. It is soup, and it was never going to answer him.'],
    ],
  },
  'old-wish': {
    good: [
      ['A girl at a crossing has Clementine’s face', '{news}. There was a girl at a crossing with Clementine’s face, and Clementine had said not to wave. We wave every time.'],
      ['Girl at a crossing simply crosses', '{news}. People say that a girl at a crossing looks like Clementine. She has two eyes and a nose, and so has nearly everybody.'],
    ],
    bad: [
      ['The girl at the crossing was there first', '{news}. There was a girl at a crossing with Clementine’s face. We think that the girl had it first.'],
      ['Girl at a crossing has a sister, probably', '{news}. Clementine did not like the look of a girl at a crossing. There is a school near there, and they all have the same coat.'],
    ],
  },
  solicitor: {
    good: [
      ['Hexa’s solicitor glows, and lives in a case', '{news}. Hexa’s solicitor was on the back seat, in a briefcase that glows. He has a copy of everything that we ever signed.'],
      ['Glowing briefcase was giving legal advice', '{news}. Hexa’s solicitor was on the back seat, in a briefcase. He works from in there, because the rents here are terrible.'],
    ],
    bad: [
      ['Hexa’s solicitor knows what was agreed', '{news}. Hexa’s solicitor was on the back seat, in a briefcase. What he has in writing was agreed before there was writing.'],
      ['Solicitor in briefcase charges by the minute', '{news}. Hexa’s solicitor was on the back seat, in a briefcase. There is nothing strange about him, except for his prices.'],
    ],
  },
  'says-hes-fine': {
    good: [
      ['The man in the underpass lets Gearshift go', '{news}. Gearshift had met a man in a boat, in a flooded underpass, who said that he was fine. The ones who row all say that.'],
      ['Flooded underpass has been dealt with', '{news}. Gearshift had gone to help a man in a flooded underpass. It was a blocked drain, and it only wanted very big hands.'],
    ],
    bad: [
      ['Gearshift goes in where nobody should', '{news}. Gearshift had gone into a flooded underpass, after a man who said that he was fine. It is not flooded. It is occupied.'],
      ['Man in boat was fine, as he had said', '{news}. Gearshift wanted to save a man from a flooded underpass. The man was in a boat, so he must have thought about the water.'],
    ],
  },
  'the-enemy': {
    good: [
      ['Lady Overdrive takes the road from a van', '{news}. Lady Overdrive had declared war on a van that was in the way. It is only practice, for what is behind the van.'],
      ['Van is moved, and nobody surrendered much', '{news}. Lady Overdrive had declared war on a van that was in the way. The sign there only says “Loading bay”.'],
    ],
    bad: [
      ['The war has begun, and it began with a van', '{news}. Lady Overdrive had declared war on a van. It has to start somewhere, and in the old paintings it starts with a van.'],
      ['War with van is over by lunchtime', '{news}. Lady Overdrive had declared war on a van that was in the way. Nobody was hurt, and somebody may get a parking ticket.'],
    ],
  },
  'the-cake': {
    good: [
      ['Dollop is given cake, and that was wise', '{news}. Somebody was carrying a big cake across the road, and Dollop got to it. It is always wise to feed the small ones first.'],
      ['Cake disappears in the natural way', '{news}. Somebody was carrying a big cake across the road, and Dollop ate it. That is where most cakes go in the end.'],
    ],
    bad: [
      ['A cake calls to Dollop from across the road', '{news}. Somebody was carrying a big cake across the road, and Dollop could hear it. A cake only calls to whoever it is for.'],
      ['Cake incident has no dark side', '{news}. Somebody was carrying a big cake across the road, and Dollop was hungry. We looked for more to this, and found crumbs.'],
    ],
  },

  /* And the ones who were there already */
  update: {
    good: [
      ['Somebody has changed CABBY', '{news}. CABBY had stopped, to install an update. We ask who wrote it, and what alphabet they used.'],
      ['CABBY’s update goes to plan', '{news}. CABBY had stopped, to install an update. Turning it off and on again has worked, and we say try it on the lighthouse.'],
    ],
    bad: [
      ['CABBY is being rewritten, a piece at a time', '{news}. CABBY had stopped, to install an update. It was the first of 214. We do not think that CABBY will be in there at the end.'],
      ['CABBY was not possessed, only updating', '{news}. CABBY had stopped, to install an update. It was not possessed. We looked, and there was nobody else in there.'],
    ],
  },
  soup: {
    good: [
      ['Barry Crumb’s soup is on his side, for now', '{news}. Barry Crumb was eating soup, and he was also driving. The soup let him. It does not do that for everybody.'],
      ['Soup in taxi is a success', '{news}. Barry Crumb was eating soup, and he was also driving. We looked for anything unusual in it, and there was a carrot.'],
    ],
    bad: [
      ['Barry Crumb’s soup was waiting for a corner', '{news}. Barry Crumb was eating soup, and he was also driving. The soup had waited all day for a corner, and it got one.'],
      ['Soup moved because the taxi did', '{news}. Barry Crumb was eating soup, and he was also driving. The soup did not attack anybody. It is a liquid, and they move.'],
    ],
  },
  argument: {
    good: [
      ['Keith and Marge stop, and it is very quiet', '{news}. Keith and Marge had been arguing about a caravan. Nobody has ever asked what was in that caravan.'],
      ['Argument about caravan ends by itself', '{news}. Keith and Marge had been arguing about a caravan. No spirit made them do it. It was a very small caravan.'],
    ],
    bad: [
      ['It has never really been about the caravan', '{news}. Keith and Marge had been arguing about a caravan. They have had that argument since before there were caravans.'],
      ['Cold feeling in taxi was only Marge', '{news}. Keith and Marge had been arguing about a caravan. If a taxi suddenly goes cold, it is not a ghost. It is Marge.'],
    ],
  },
  race: {
    good: [
      ['Kev Pickett’s race wakes the whole street', '{news}. Kev Pickett had raced another car, and woken the whole street. We do not mind that. We mind what is under the street.'],
      ['Rumbling in street was Kev Pickett', '{news}. Kev Pickett had raced another car. We had twelve calls about a deep rumbling, and it stopped when he did.'],
    ],
    bad: [
      ['Every road here slopes down to the harbour', '{news}. Kev Pickett had raced another car. All of the roads in this city slope down to the harbour, so the harbour always wins.'],
      ['Racing driver is beaten by the usual things', '{news}. Kev Pickett had raced another car. There is a speed limit, and it is there for everybody, with or without fins.'],
    ],
  },
};

/** What they make of the drivers’ reasons for not coming. */
export const ELDRITCH_EXCUSES: Covers = {
  'Driver currently somebody else': [
    ['Evelyn Tide is not Evelyn Tide at the moment', 'Evelyn Tide could not come for a passenger, because she was somebody else. We have met that one as well. She was very wet.'],
    ['Taxi driver was away from her desk', 'Evelyn Tide was somebody else when her passenger rang, so nobody came. It is the same as working shifts, except with fins.'],
  ],
  'Taxi driver still holding the line': [
    ['Somebody told Mr Gloopkins to hold the line', 'Mr Gloopkins is still holding the line, so his passenger had no taxi. Something is on the other end of it, and it is pulling.'],
    ['Telephone line is in safe hands', 'Mr Gloopkins had been asked to hold the line, so he never got to his passenger. No telephone line has been held so well.'],
  ],
  'Taxi goes soggy': [
    ['The damp has got Uncle Cardboard’s taxi', 'Uncle Cardboard’s taxi went soggy, so a passenger had to go without one. The water always starts with whatever is made of boxes.'],
    ['Damp is confirmed in cardboard taxi', 'Uncle Cardboard left a passenger waiting, because his taxi had gone soggy. It is damp. We have waited years to be this right.'],
  ],
  'Family matter resolved': [
    ['Family matter is over, and nobody will say how', 'Don Meteretti had a family matter to see to, so he did not come for his passenger. We asked the harbour, and it looked away.'],
    ['Family matter was only a family matter', 'Don Meteretti left a passenger waiting, to settle something at home. People will talk. We expect that it was about a lawnmower.'],
  ],
  'Man still saying goodbye': [
    ['Stavros has said a goodbye that has no end', 'Stavros is still saying goodbye, so he never reached his passenger. There is an old word for that, and they are still saying it.'],
    ['Goodbye takes longer than planned', 'Stavros was still saying goodbye when he should have been with a passenger. He had put his coat on, so it was nearly half over.'],
  ],
  'City mourns lost eyelash': [
    ['Something has taken Carrie Mehome’s eyelash', 'Carrie Mehome lost an eyelash, and a passenger lost a taxi. Everybody should look on the beach. That is where lost things come up.'],
    ['Eyelash is lost, and drains are being checked', 'Carrie Mehome could not come for a passenger, because one of her eyelashes had gone. It will be in the drain with everything else.'],
  ],
  'Taxi blames Mercury': [
    ['Mercury only stands in front of the real one', 'Alex did not come for a passenger, and says that Mercury did it. It is never Mercury. It is whatever Mercury is hiding.'],
    ['Planet had nothing to do with taxi', 'Alex did not come for a passenger, and blamed Mercury. Mercury is fifty million miles away, and has never used our roads.'],
  ],
  'Duck helped across road': [
    ['Big Teddy helps a duck to the other side', 'Big Teddy took a duck across a road, so a passenger had no taxi. The ducks had been one short on that side for years.'],
    ['Duck crosses the road, with some help', 'Big Teddy was helping a duck across the road, when he should have been with a passenger. We asked for a crossing there in March.'],
  ],
  'Parents’ evening gets loud': [
    ['Roxie shouts at a school, and something hears', 'Roxie got loud at a parents’ evening, so her passenger had no taxi. They heard her under the harbour, and they sat up straight.'],
    ['Terrible noise at school was a parent', 'The noise at the school was only Roxie, at a parents’ evening. It was not an ancient evil. A passenger was waiting for her outside.'],
  ],
  'Passenger double-books self': [
    ['Passenger was going to be in two places', 'Ms Tanaka would not come, because a passenger had booked two things at the same time. So there are two of them. Which one rang us?'],
    ['Mistake in diary is not time travel', 'Ms Tanaka would not come for a passenger who had booked two things at once. Two pages of their diary had stuck together.'],
  ],
  'Ladder, cake and vicar all found': [
    ['Priya finds a ladder, a cake and a vicar', 'Priya had to find all three, so she could not come for a passenger. Those are the only things on the list for the opening.'],
    ['Three missing things turn up', 'Priya found a ladder, a cake and a vicar, and could not fetch a passenger as well. Nothing is ever lost. It is behind something.'],
  ],
  'Retired champion finds better corner': [
    ['Kenji finds a corner that was not there before', 'Kenji left a passenger waiting, because he had found a better corner. The city puts new ones out at night, to see who comes.'],
    ['New corner is popular with drivers', 'Kenji did not come for a passenger, because he had found a better corner. The council put it in last week, and it was not cheap.'],
  ],
  'Driver still considering it': [
    ['Singh is still thinking, and that worries us', 'Singh has not come for his passenger, because he is still thinking about it. A man that wise does not need this long for a taxi.'],
    ['Decision about taxi is expected soon', 'Singh is still deciding whether to collect a passenger. There is no hurry. The council has been deciding about our kerbs since 1988.'],
  ],
  'Taxi delayed by extra level': [
    ['Jiyoon finds that there is one more level', 'Jiyoon did not come for a passenger, because there was an extra level. We have always said so. It is the one underneath.'],
    ['Extra level was the car park', 'Jiyoon missed a passenger, because there was a level that she had not expected. Nobody ever finds their car on the first level.'],
  ],
  'Ring light dies, tributes pour in': [
    ['A ring of light has gone out', 'The Influencer’s ring light went out, so a passenger had no taxi. The old books are clear on what comes when the ring goes dark.'],
    ['Ring light had a loose plug', 'The Influencer left a passenger waiting, because his ring light had gone out. It will be the plug. If not, it is the pipes.'],
  ],
  'Woman followed by own car': [
    ['Auntie Cassandra’s own car was following her', 'Auntie Cassandra left a passenger, to get away from a car, and the car was hers. We do not laugh. Ours has been very close all week.'],
    ['Car behind driver was the one she was in', 'Auntie Cassandra thought that a car was following her, and it was hers. That is what they do. A passenger was left at the kerb.'],
  ],
  'Hearse passed by bus': [
    ['A bus has gone in front of Mr Mortimer', 'Mr Mortimer did not collect a passenger, because a bus had overtaken him. So the order is wrong, and nobody knows who is next.'],
    ['Bus overtakes driver, as it is allowed to', 'Mr Mortimer left a passenger waiting, after a bus went past him. He was going at four miles an hour. It was bound to happen.'],
  ],
  'Taxi waits for permission to land': [
    ['Nobody will let Captain Altitude come down', 'Captain Altitude is waiting for permission to land, so his passenger has no taxi. They are keeping the ground clear for something.'],
    ['Taxi is waiting to land, on a road', 'Captain Altitude is waiting for permission to land, and a passenger is waiting for him. He is already on the road. He has been told.'],
  ],
  'Man oversleeps, still at it': [
    ['Mr Snooze must not be woken up', 'Mr Snooze slept through his passenger, and he is still asleep. We would leave him. Some say that the rest of us are only his dream.'],
    ['Long sleep is only a long sleep', 'Mr Snooze missed a passenger, because he was asleep. He has not been enchanted. He has got a very good pillow.'],
  ],
  'Examiner fails self': [
    ['The Examiner fails, and she was the best of us', 'The Examiner failed her own driving test, so a passenger had no taxi. If she cannot pass, nobody can, and that includes the sea.'],
    ['Examiner fails test, and test still works', 'The Examiner could not come for a passenger, because she had failed herself. It was the mirrors. We feel better about forms already.'],
  ],
  'Sunset delays taxi': [
    ['The sun waited for Pablo to finish his poem', 'Pablo the Poet stopped to describe a sunset, so a passenger had no taxi. The sun stayed up for him. It is not meant to do that.'],
    ['Sun sets, as it did yesterday', 'Pablo the Poet missed a passenger, because of a sunset. There is one every evening. The times are on our back page.'],
  ],
  'Taxi finishes ride without passenger': [
    ['Zip’s passenger was missing for a whole ride', 'Zip drove all the way there, and nobody noticed that his passenger was not in the taxi. We should all look down, and check.'],
    ['Taxi arrives on time, as booked', 'Zip did the whole ride, and left his passenger at the kerb. The taxi was very punctual. All of the paperwork is in order.'],
  ],
  'Duchess busy slaying, back by tea': [
    ['Xandria is out slaying, and took a sandwich', 'Xandria was slaying something, so a passenger had no taxi. She will be back by tea. She did not say what else will be.'],
    ['Taxi driver has something else on until tea', 'Xandria could not come for a passenger, as she was out slaying. It is mostly dead trees, and somebody has got to clear them.'],
  ],
  'Taxi recalled to Rome': [
    ['Rome has started to call them back', 'Maximus Fareus left his passenger, because he had been recalled to Rome. Rome has been quiet for a very long time. Why now?'],
    ['Taxi goes back to the maker for a new part', 'Maximus Fareus could not collect a passenger, because his taxi had been recalled to Rome. It will be the brakes. It was an old one.'],
  ],
  'Taxi cancelled before it was booked': [
    ['Professor Chronos knew how the ride would end', 'Professor Chronos cancelled a taxi before her passenger had booked it. She has seen what happens, and does not want to be in it.'],
    ['Taxi is cancelled in very good time', 'Professor Chronos cancelled a passenger’s taxi before they had booked it. We wish that the plumber would let us down so early.'],
  ],
  'Champion refuses to leave podium': [
    ['Roland Rocket is turning into a statue', 'Roland Rocket will not come down from the podium, so his passenger had no taxi. That is how all the statues in the square began.'],
    ['Podium needs better steps', 'Roland Rocket has not come down from the podium, and a passenger was left waiting. It is quite a drop. We have asked for a handrail.'],
  ],
  'Taxi waits nearly a second': [
    ['Most of a second is missing', 'The Smudge waited nearly a second for her passenger, and left. That second has not been seen since, and nobody will say who has it.'],
    ['Taxis now wait for nearly a second', 'The Smudge gave her passenger nearly a second to get in, and then drove off. That is longer than the lights on Fathom Street.'],
  ],
  'Taxi due round again in April': [
    ['Momentum Bird is coming round again in April', 'Momentum Bird could not stop for a passenger, and will be back in April. Nothing that goes away for so long comes back alone.'],
    ['Next taxi is expected in April', 'Momentum Bird went straight past a passenger, and will come round again in April. That is still more often than the bus.'],
  ],
  'Power cut blamed on taxi': [
    ['The lights go out, and we can hear it better', 'Voltage caused a power cut, and never reached her passenger. It is so quiet now. Everybody should go and listen at the plughole.'],
    ['Power cut was caused by a taxi', 'Voltage put the lights out, and left a passenger waiting. We had forty calls about the end of the world, and it was a fuse.'],
  ],
  'Man defeated by low chair': [
    ['A chair has beaten Old Man Flashstep', 'Old Man Flashstep could not get out of a low chair, so a passenger had no taxi. Nobody beats him, and the chair did not even move.'],
    ['Low chair is not a trap', 'Old Man Flashstep was held up by a low chair, and a passenger was held up by him. It should be four inches higher.'],
  ],
  'Darkness calls wrong number': [
    ['The darkness rang, and it wanted somebody else', 'Grit left a passenger, because the darkness had called him. It was a wrong number. So whose number was it trying to ring?'],
    ['Wrong number, says the darkness', 'Grit left a passenger to answer a call from the darkness, and it had the wrong number. We get those all day, for the chip shop.'],
  ],
  'Man shouts on cliff until teatime': [
    ['Barry Burst has been shouting at the sea', 'Barry Burst shouted on a cliff until teatime, so his passenger had no taxi. The sea was asleep. It will want to know who that was.'],
    ['Shouting on cliff was only shouting', 'Barry Burst left a passenger waiting, to shout on a cliff until teatime. He was not calling anybody up. It is good exercise.'],
  ],
  'Something comes to collect taxi': [
    ['Something has come for Clementine’s taxi', 'Something came and took Clementine Wishwell’s taxi, so a passenger had none. It has a list, and it has only done the taxis.'],
    ['Taxi was collected, as agreed', 'Something took back Clementine Wishwell’s taxi, so a passenger had none. She only rented it. People never read a form to the end.'],
  ],
  'Ancient entity naps in sunbeam': [
    ['Hexa is asleep, and we have shut the curtains', 'Hexa went to sleep in some sunshine, so a passenger had no taxi. The last ancient one was beaten in the same way, with a cushion.'],
    ['Taxi driver has a nap, and that is all', 'Hexa was asleep in the sun, when a passenger needed a taxi. People have rung us about an ancient power. It was snoring.'],
  ],
  'Taxi finds one bolt too many': [
    ['There is one bolt left over', 'Gearshift found a bolt that was not his, and never got to his passenger. So something else in this city is one bolt short.'],
    ['Spare bolt is quite usual', 'Gearshift had one bolt too many, and a passenger had no taxi. We put up a shelf on Sunday, and we had four.'],
  ],
  'Commander called to budget meeting': [
    ['Somebody is saving up for something', 'Lady Overdrive was called to a meeting about money, so a passenger had no taxi. We think that we know what they are saving up for.'],
    ['Budget meeting goes ahead', 'Lady Overdrive left a passenger waiting, to go to a budget meeting. It is the most exciting news that we have ever printed.'],
  ],
  'Taxi smells bakery, is gone': [
    ['A bakery called to Dollop, and Dollop went', 'Dollop smelled some bread, and a passenger’s taxi was gone. Nobody ever asks what that bakery is baking for, or how big it is now.'],
    ['Taxi was last seen outside a bakery', 'Dollop smelled fresh bread, and forgot about a passenger. It was not enchanted. It is a very good bakery, and it shuts at four.'],
  ],
  'Pensioner helps man with safe': [
    ['Doris Pickett is helping to open something', 'Doris Pickett left a passenger waiting, to help a man with a safe. Not every safe in this city was locked to keep people out.'],
    ['Safe was opened for ordinary reasons', 'Doris Pickett could not come for a passenger, because a man needed help with a safe. He had lost the key, and he had lost the house.'],
  ],
  'Driver overtakes own passenger': [
    ['Kev Pickett goes past, and does not look back', 'Kev Pickett drove so fast that he overtook the passenger he had come for. Nothing is chasing him yet. He must know something.'],
    ['Taxi driver passes passenger, and keeps going', 'Kev Pickett drove straight past the passenger that he had come for. It was not a curse. The road was clear, and he is Kev.'],
  ],
  'Passenger knows what they did': [
    ['Norman Flatley knows which one of us it is', 'Norman Flatley would not come, and says that his passenger knows what they did. We always knew that it would be one of us.'],
    ['Taxi driver will not say what passenger did', 'Norman Flatley left a passenger waiting, and says that they know why. We looked into it. They once owned a globe.'],
  ],
  'Taxi called away to miracle': [
    ['Sister Bernadette has a miracle, and told nobody', 'Sister Bernadette left a passenger waiting, as she was needed at a miracle. Nobody told us. We would have brought our own chairs.'],
    ['Miracle was mostly hard work', 'Sister Bernadette left a passenger waiting, because she was needed at a miracle. We expect that it was her, with a bucket.'],
  ],
  'Taxi cancelled over soup': [
    ['Barry Crumb will not leave his soup', 'Barry Crumb had some soup to finish, so a passenger had no taxi. Nobody ever asks what is at the bottom. He has gone to look.'],
    ['Taxi did not come, because of soup', 'Barry Crumb left a passenger waiting, so that he could finish his soup. We looked for a deeper reason, and there was some bread.'],
  ],
  'TV person buys melon': [
    ['Somebody from television needed a melon', 'Gloria Flash left her passenger, to photograph somebody famous with a melon. Nobody has said what the melon is for.'],
    ['Melon was bought for normal reasons', 'Gloria Flash missed a passenger, because somebody from television was buying a melon. We have seen the pictures. It was a melon.'],
  ],
  'Speaker falls on pedals': [
    ['DJ Handbrake’s music went down into the ground', 'A speaker fell on DJ Handbrake’s pedals, so his passenger had no taxi. We felt the beat in the floor, and our cellar joined in.'],
    ['Speaker was missing two screws', 'DJ Handbrake left a passenger waiting, as a speaker had come down on his pedals. Nobody pushed it. It was two screws short.'],
  ],
  'Driver following somebody, socially': [
    ['Steve Normal is following somebody', 'Steve Normal left a passenger waiting, because he was following somebody, socially. It is the word “socially” that keeps us awake.'],
    ['Taxi driver was out with a friend', 'Steve Normal was following somebody, socially, so he could not come for a passenger. It is nice that he gets out.'],
  ],
  'Small dog stops taxi': [
    ['One small dog stands in Tiny’s way', 'Tiny Morwenna met a small dog, so her passenger had no taxi. Everybody watches the big monsters, and never the small ones.'],
    ['Taxi was stopped by an ordinary dog', 'Tiny Morwenna met a small dog, and her passenger was left waiting. It was only a dog. We counted its legs, and there were four.'],
  ],
  'Patient wakes up': [
    ['Something has woken up at Dr Voss’s', 'Dr Lena Voss left a passenger waiting, because a patient had woken up. The others are still asleep, so we are on tiptoe.'],
    ['Patient wakes up, and that was the plan', 'Dr Lena Voss could not collect a passenger, because her patient had woken up. Patients are meant to do that. This one was early.'],
  ],
  'Couple can’t find car they’re in': [
    ['Keith and Marge’s car has learned to hide', 'Keith and Marge could not find their car, and they were sitting in it, so a passenger had none. It knows how to keep still.'],
    ['Lost car is found, with owners inside', 'Keith and Marge left a passenger waiting, because they could not find the car that they were in. It is a very common colour.'],
  ],
  'Taxi can’t find road': [
    ['A road has left, and CABBY knew it first', 'CABBY could not find the road to a passenger, and we believe it. That road had been looking for a way out for years.'],
    ['Road is still there, says council', 'CABBY left a passenger waiting, because it could not find the road. The road has not gone anywhere. It is under the new road.'],
  ],
  'Sun comes out, driver goes in': [
    ['Mr Vesper did not like the look of the sun', 'Mr Vesper went indoors when the sun came out, and left a passenger outside. He has seen a lot of suns. That one worried him.'],
    ['Taxi driver goes in, because of the glare', 'Mr Vesper did not collect a passenger, because the sun had come out. Wet roads can be very bright. He should try a hat.'],
  ],

  /* What only somebody in particular can do about it */
  'Nothing happened, say witnesses': [
    ['Something happened, and now it has not', 'Don Meteretti had a quiet word with some people, and now nothing ever happened. The harbour could learn a lot from that man.'],
    ['Nothing happened, and witnesses agree', 'Don Meteretti had a word with some people, and they all say that they saw nothing. Those are our kind of readers.'],
  ],
  'Taxi trouble solved with hairgrip': [
    ['Priya holds it all back with one hairgrip', 'Something was going wrong in a taxi, and Priya stopped it with a hairgrip. The people before us had to use a mountain.'],
    ['One hairgrip does the work of a department', 'Priya put a taxi right with a hairgrip, two telephone calls and a ladder. The council has a bigger budget, and no ladder.'],
  ],
  'It was all a dream': [
    ['Mr Snooze turns over, and it never happened', 'Something had gone wrong in a taxi. Then Mr Snooze turned over, and it was only his dream. We ask him to stay on that side.'],
    ['Bad luck turns out to be a dream', 'Mr Snooze’s taxi was in trouble, until he turned over, and it had been a dream. We had hoped for the same with the car park.'],
  ],
  'Lottery winner just likes the company': [
    ['Barry Crumb has always known the numbers', 'Barry Crumb won the lottery years ago, and drives a taxi for the company. Nobody asks who gave him the six numbers.'],
    ['Rich man drives taxi, for ordinary reasons', 'Barry Crumb won the lottery, and he only drives a taxi for the company. The money was luck. The company is mostly soup.'],
  ],

  /* DriverGuy, who’d never tell them why */
  'Driver points at sky, leaves': [
    ['Driver points at sky, and we wish he had not', 'DriverGuy pointed up, and left without his passenger. It is cloudy tonight. We have asked the clouds to stay where they are.'],
    ['Driver leaves after pointing at the sky', 'DriverGuy had a passenger to collect, and he pointed up instead. The council has looked. The sky is where it was left.'],
  ],
};
