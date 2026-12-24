import type { About, Covers } from '../../../game/edition.ts';

/** What Cordelia and Leonard make of what the drivers in `content/cast` get up to. It works like the list in `../eldritch.ts`. */
export const ELDRITCH_CAST: About = {
  /* People from round here */
  'new-door': {
    good: [
      ['A new door is made, and it is very thin', '{news}. Uncle Cardboard made the door out of a box. Nobody has asked what a door that thin could keep out.'],
      ['Cardboard door meets council standards', '{news}. Uncle Cardboard fitted it himself. The doors at the town hall are made of the same thing.'],
    ],
    bad: [
      ['Uncle Cardboard’s taxi has a gap in it', '{news}. There ought to be a door there. A gap with no door in it counts as an invitation.'],
      ['Shortage of doors affects one taxi', '{news}. Uncle Cardboard only wanted a new door. The council gives them out, from an office behind a locked door.'],
    ],
  },
  professional: {
    good: [
      ['Masked man sees who is driving, and gives in', '{news}. He took off his mask when he saw Don Meteretti. Everybody has one thing that they are afraid of.'],
      ['Robber turns out well in the end', '{news}. Don Meteretti had a word with him. We have always said that the young need somewhere to go in the evenings.'],
    ],
    bad: [
      ['Don Meteretti has a robber in his hands', '{news}. Every robber works for somebody, and so does that somebody. It goes down a lot further than banks.'],
      ['Crime is down, now that it is supervised', '{news}. Don Meteretti had given a robber some advice. We would like to see him on the planning committee.'],
    ],
  },
  favour: {
    good: [
      ['Favour is done, but nobody here is ever even', '{news}. That was a favour for Don Meteretti. Nothing in this city can be even. It was built on a slope.'],
      ['Favour is returned, in the normal way', '{news}. A passenger had owed one to Don Meteretti. We owe him nothing, and would like that written down.'],
    ],
    bad: [
      ['A briefcase is taken to where it wanted to go', '{news}. That was a favour for Don Meteretti. We have seen all of those briefcases go by, and they add up to something.'],
      ['Briefcase is moved, and that is all we asked', '{news}. That was a favour for Don Meteretti. We asked him what was in it, and then we stopped asking.'],
    ],
  },
  'five-friends': {
    good: [
      ['Stavros knows everybody at the bus stop', '{news}. There were five of them waiting there, and he knew them all. No bus has ever stopped at that bus stop.'],
      ['Popular man turns out to have friends', '{news}. Stavros had stopped at a bus stop. He did not summon anybody. They were waiting for a bus.'],
    ],
    bad: [
      ['Five people were waiting for Stavros', '{news}. They were standing at a bus stop, and all five of them knew his name. We walked home the other way.'],
      ['Delay at bus stop was caused by friendship', '{news}. Stavros knew everybody there. It was not a secret meeting. Secret meetings are shorter.'],
    ],
  },
  'given-a-beat': {
    good: [
      ['A crowd knew Carrie Mehome’s song already', '{news}. Carrie Mehome had been given a drum beat, and she sang. Nobody had taught them the words.'],
      ['Singing crowd were only football fans', '{news}. Carrie Mehome had joined in with them. They were not under a spell. They were from out of town.'],
    ],
    bad: [
      ['Carrie Mehome sings, and something wakes up', '{news}. It has always needed three things to begin. They are a drum, a voice, and some feathers.'],
      ['Drums in the street were entertainment', '{news}. Carrie Mehome was singing. Anybody who rang us about the drums will be sent a programme.'],
    ],
  },
  'next-song': {
    good: [
      ['The whales have given a taxi directions', '{news}. Alex let the next song choose the road, and the song was whales. They want something brought to them.'],
      ['Song tells taxi where to go, by chance', '{news}. Alex had let the next song choose the road. A song was bound to be right one day.'],
    ],
    bad: [
      ['Whales call a taxi to the water', '{news}. Alex let the next song choose the road, and the song was whales. When whales call somebody, they mean it.'],
      ['Whale song is found not to be a map', '{news}. Alex had let the next song choose the road. We would have asked at the petrol station.'],
    ],
  },
  'cup-of-tea': {
    good: [
      ['Big Teddy’s flask is never empty', '{news}. Big Teddy had given him a cup of tea. We have watched him pour, and there is no bottom to that flask.'],
      ['Angry man is cured by a warm drink', '{news}. Big Teddy had given him a cup of tea. There was nothing in it but tea. We had it tested.'],
    ],
    bad: [
      ['Big Teddy’s tea makes people tell the truth', '{news}. Big Teddy had only poured the tea. If anybody has a secret in this city, they should bring their own drink.'],
      ['People round flask were not a cult', '{news}. Big Teddy had brought tea for everybody. That is what a flask is for, and nobody was wearing a robe.'],
    ],
  },
  'the-solo': {
    good: [
      ['A whole street nods, all at the same time', '{news}. Roxie was playing a guitar solo at the lights. They had all been waiting for that note, and nobody had told them to.'],
      ['Shaking in the street was only Roxie', '{news}. Roxie had her music on at the lights. The cracks in the road were there before.'],
    ],
    bad: [
      ['Roxie’s guitar solo can be heard underneath', '{news}. Roxie was playing it at the lights. Some of those notes should not be played so near the water.'],
      ['Loud noise had seven minutes left to go', '{news}. It was the guitar solo in Roxie’s taxi. We listened to all of it, and it was not calling anything.'],
    ],
  },
  appraisal: {
    good: [
      ['Two great powers speak on the telephone', '{news}. Ms Tanaka was talking to the passenger’s mother. We felt it through the floor.'],
      ['Passenger’s appraisal goes well', '{news}. Ms Tanaka and the passenger’s mother had gone through it together. No magic was used. They had notes.'],
    ],
    bad: [
      ['Two people now know all about one passenger', '{news}. They are Ms Tanaka and the passenger’s own mother. Even the harbour is afraid of those two.'],
      ['Passenger is not cursed by own mother', '{news}. She had only been talking to Ms Tanaka about them. It was all very useful, and there will be another one.'],
    ],
  },
  understudy: {
    good: [
      ['A play has the same ending every night', '{news}. Robin Hood was late for his play, and Priya got him a lift. We ask who is making them do it again and again.'],
      ['Man with arrow in hat was in a play', '{news}. He is an actor, and a friend of Priya’s. That leaves only one other arrow in this city to explain.'],
    ],
    bad: [
      ['Something does not want the play to finish', '{news}. Priya was only trying to get an actor to the theatre. It has never once reached the last act.'],
      ['Trouble at theatre was not the ghost', '{news}. Priya was trying to get an actor there on time. Theatres always blame a ghost. It is always the timetable.'],
    ],
  },
  slalom: {
    good: [
      ['The cone was waiting for Kenji', '{news}. Kenji had stopped his taxi for one traffic cone. They looked at each other first, like people who have met.'],
      ['Cone and driver are both unharmed', '{news}. Kenji drove round a traffic cone, and that is what a cone is for. Hardly anybody uses them properly.'],
    ],
    bad: [
      ['Kenji drives circles round a traffic cone', '{news}. Circles are how they used to call it up out of the sea. We went to watch, and took a chair.'],
      ['Circles on road were made by a taxi', '{news}. Kenji had found a traffic cone. There is no need for anybody to measure the circles, or to lie down in them.'],
    ],
  },
  'old-pupil': {
    good: [
      ['Singh has known about the rivers since 1988', '{news}. An old pupil had asked him about them. We ask why a grown man needs to know where they all go.'],
      ['Geography lesson is still useful', '{news}. Singh taught him about rivers in 1988. The rivers have not moved since, whatever people say.'],
    ],
    bad: [
      ['Man is still asking about the rivers', '{news}. He was an old pupil of Singh’s. All of our rivers go to the same place, and teachers do not like to say what is in it.'],
      ['Water runs downhill, as taught in class', '{news}. Singh had an old pupil in his taxi. Rivers do not go anywhere strange. They go to the sea, and the sea is wet.'],
    ],
  },
  'boss-fight': {
    good: [
      ['The big goose stands aside for Jiyoon', '{news}. Jiyoon knew the steps. They are very old steps, and nobody has danced them for a goose in four hundred years.'],
      ['Very large goose is only well fed', '{news}. Jiyoon got her taxi past it. It is not a guardian, and it has no secret form. People give it bread.'],
    ],
    bad: [
      ['The goose moves in a very old pattern', '{news}. Jiyoon was writing down how it walks. The same pattern is on the floor of the old baths, under the mat.'],
      ['Goose walks in pattern, because of grass', '{news}. Jiyoon thinks that the goose follows a pattern. It goes left because that is where the grass is.'],
    ],
  },
  'behind-him': {
    good: [
      ['The dog is the one who is in charge', '{news}. A very famous person had a dog, and The Influencer never noticed them. The dog noticed him.'],
      ['Fame is caused by standing near a camera', '{news}. That was The Influencer’s camera. Nobody had to sell their soul for it. They only had to stand there.'],
    ],
    bad: [
      ['The Influencer did not look behind him', '{news}. Somebody famous was standing right behind him. One day it will be something else.'],
      ['Famous person was there the whole time', '{news}. The Influencer was looking the other way. People do that with the lighthouse, and then they write to us.'],
    ],
  },
  'upside-down': {
    good: [
      ['Auntie Cassandra was right about the gull', '{news}. The gull had been hanging upside down. For whoever it works for, that is the right way up.'],
      ['Gull was upside down for good reasons', '{news}. Auntie Cassandra thinks that it is a spy. A gull will stand on its head for one chip.'],
    ],
    bad: [
      ['A gull was taking notes about a taxi', '{news}. Auntie Cassandra saw it first. It was hanging upside down, so that nobody could read what it wrote.'],
      ['Gull does not work for anybody', '{news}. Auntie Cassandra says that it was sent. It is a bird that has found a phone. It will not know the number.'],
    ],
  },
  'hats-off': {
    good: [
      ['Every hat in the street comes off', '{news}. People were taking their hats off to Mr Mortimer. The hats went first. A hat always knows first.'],
      ['Hats came off because of the wind', '{news}. People seemed to be taking their hats off to Mr Mortimer. It was a windy corner.'],
    ],
    bad: [
      ['Cars follow Mr Mortimer without being asked', '{news}. Four cars had joined on behind Mr Mortimer’s. That is how the long one starts, and nobody knows the way.'],
      ['Line of cars was only a line of cars', '{news}. They were all behind Mr Mortimer. Nobody can overtake on that road, and it does look respectful.'],
    ],
  },
  instruments: {
    good: [
      ['A light in the fog leads a taxi safely home', '{news}. Captain Altitude followed a man with a torch. It was one of the kind lights. They are not all kind.'],
      ['Light in the fog was a man with a torch', '{news}. Captain Altitude had followed it. It was a perfectly good torch, and it takes two batteries.'],
    ],
    bad: [
      ['A light in the fog was waving to somebody', '{news}. Captain Altitude thought that it was for him. We think that it was for something bigger, and higher up.'],
      ['Strange light in the fog is explained', '{news}. Captain Altitude had followed a man with a torch. We always say to look for the man before looking for a ghost.'],
    ],
  },
  'one-cow': {
    good: [
      ['One cow knows more than she says', '{news}. Mr Snooze had been counting her, in a field. She has been there for longer than the field has.'],
      ['Cow is helpful, as cows often are', '{news}. Mr Snooze had stopped in her field to count her. She is not a message from anybody. She is a cow.'],
    ],
    bad: [
      ['Mr Snooze is counting cows in his sleep', '{news}. Mr Snooze had got as far as one. We are told that something happens at seven, so we hope that he stays slow.'],
      ['Counting cows makes man sleepy', '{news}. Mr Snooze had stopped in a field to count them. No spell was used. It works with sheep as well.'],
    ],
  },
  'own-time': {
    good: [
      ['The water let The Examiner go through', '{news}. The underpass was full of water. The sea is always polite to anybody with a clipboard.'],
      ['Underpass is flooded, as it was designed to be', '{news}. The Examiner was testing a taxi there. It has been full of water since the day it opened.'],
    ],
    bad: [
      ['A man rows in the underpass, and always has', '{news}. The Examiner was testing a taxi there. Nobody has ever seen the man in the boat get in, or get out.'],
      ['Flooded underpass comes up in driving test', '{news}. The Examiner was testing a taxi in it. It is a blocked drain, and there are two marks for saying so.'],
    ],
  },
  'best-listener': {
    good: [
      ['The cow had heard the poem before', '{news}. Pablo the Poet had read it to a cow in a field. She did not ask what it meant, because she knew.'],
      ['Poem ends, and field goes back to normal', '{news}. Pablo the Poet had been reading to a cow. The grass is flat there because she was lying on it.'],
    ],
    bad: [
      ['Pablo reads a poem aloud, near the harbour', '{news}. Pablo the Poet had only a cow to stop him. Some verses should be read with the windows shut.'],
      ['Cow stares at poet, which is normal', '{news}. Pablo the Poet was reading to her. She was not under a spell. That is how a cow looks at anything.'],
    ],
  },
  'so-shiny': {
    good: [
      ['Zip and the flashing light are friends now', '{news}. Zip had found a speed camera. It only flashes at things that it wants to remember.'],
      ['Flashing light was a speed camera', '{news}. Zip was very pleased with it. We have had six calls about that light, and it has been there since May.'],
    ],
    bad: [
      ['Zip cannot leave the flashing light alone', '{news}. It flashes, and he goes back to it. That is how they used to catch fish, off the old harbour.'],
      ['Shiny thing belongs to the council', '{news}. Zip had taken a liking to a speed camera. It is bolted to the road for a reason, and the reason was Zip.'],
    ],
  },
  'one-shoe': {
    good: [
      ['A shoe was waiting in the road for Zip', '{news}. Zip had found one tap shoe. Nobody loses one shoe by accident. They leave it there to be followed.'],
      ['Shoe in the road had come off', '{news}. Zip had found one tap shoe. People lose them all the time, and most of those people are still here.'],
    ],
    bad: [
      ['There was only one shoe in the road', '{news}. Zip wanted the other one. We think that something is still wearing it. We have heard it on our stairs.'],
      ['Single shoe is not a sign', '{news}. Zip was very taken with it. It means that somebody in this city has got one cold foot.'],
    ],
  },
  'the-tomb': {
    good: [
      ['The pyramid lets Xandria go', '{news}. Xandria had found a pyramid on a roundabout. Nobody put it there. They put the roundabout round it.'],
      ['Pyramid is a garden ornament', '{news}. Xandria had found it on a roundabout. A local company paid for it, and it will not say which one.'],
    ],
    bad: [
      ['Xandria goes too near the pyramid', '{news}. The pyramid is in the middle of a roundabout. That is so that whatever is inside can never work out the way.'],
      ['Delay at roundabout, which has a pyramid', '{news}. Xandria had stopped to look at it. We were against the pyramid. We had asked for a bed of roses.'],
    ],
  },
  'the-tortoise': {
    good: [
      ['A crowd raises its shields to Maximus', '{news}. Maximus Fareus only had to ask. They had their dustbin lids ready. Who keeps a dustbin lid ready?'],
      ['Dustbin lids are put to good use', '{news}. Maximus Fareus had organised everybody. It was the day for the bins, so there were a lot of lids about.'],
    ],
    bad: [
      ['A crowd obeys Maximus, and cannot say why', '{news}. Maximus Fareus had given an order. Their hands knew what to do with a dustbin lid, and nobody had taught them.'],
      ['People with lids were waiting for the bins', '{news}. Maximus Fareus thought that they were an army. The bin lorry comes at seven, and they had got there early.'],
    ],
  },
  'since-monday': {
    good: [
      ['Professor Chronos’s Monday has come', '{news}. Professor Chronos had told people that a bus was coming on Monday. She had never said which Monday.'],
      ['Waiting at a bus stop does work', '{news}. Professor Chronos had told people to wait there. They only waited since Monday, and that is about average.'],
    ],
    bad: [
      ['They have been waiting since Monday', '{news}. Professor Chronos had told them that it was coming. We were told that as well, and nobody meant a bus.'],
      ['Queue blames professor, and not the council', '{news}. Professor Chronos had told people that a bus was coming. The council would never have said anything so wild.'],
    ],
  },
  'pole-position': {
    good: [
      ['Roland Rocket wins, but against whom?', '{news}. Roland Rocket had raced a small pink car. He never saw who was in it, and we do not think that anybody was.'],
      ['Fast driver is explained by fast car', '{news}. Roland Rocket had raced away from the lights. He has not made a deal with anybody. He had his foot down.'],
    ],
    bad: [
      ['Roland Rocket was racing a small pink car', '{news}. There is always a small pink car next to him, in the old paintings. Nobody has liked to tell him.'],
      ['Race was only some traffic lights', '{news}. Roland Rocket had thought that it was a race. The other car was on its way to buy bread.'],
    ],
  },
  'not-in-it': {
    good: [
      ['The camera cannot see The Smudge', '{news}. The Smudge is not in the photograph. There is only a passenger, sitting on nothing, and looking very worried.'],
      ['Driver missing from photo was just quick', '{news}. The Smudge had already gone by when the camera went off. Nobody is invisible. Some people are early.'],
    ],
    bad: [
      ['There is no driver in this photograph', '{news}. The Smudge was driving, and the camera missed her. We know some others who never come out in photographs.'],
      ['Speed camera is much too slow', '{news}. The Smudge had gone by before it went off. It was made for buses, and it is only ever really seen a bench.'],
    ],
  },
  'road-closed': {
    good: [
      ['A closed road opens for Momentum Bird', '{news}. Momentum Bird had driven straight at it. A road is only closed until something is fast enough to ask.'],
      ['Road opens ahead of schedule', '{news}. Momentum Bird was the first to use it. That is four months early, and the paint was nearly dry.'],
    ],
    bad: [
      ['That road was closed for a reason', '{news}. Momentum Bird never saw the sign. Whatever was behind the sign has now seen Momentum Bird.'],
      ['Road sign was perfectly clear', '{news}. The sign said that the road was closed, and Momentum Bird went through it. We can only make the letters so big.'],
    ],
  },
  'hold-these': {
    good: [
      ['Something went right through a passenger', '{news}. Voltage had given them two wires to hold. It went in at one hand, and it has not all come out of the other.'],
      ['Loose wire was the only mystery', '{news}. Voltage had asked a passenger to hold two wires together. Most of the harbour is wired in the same way.'],
    ],
    bad: [
      ['Passenger holds two wires, and is noticed', '{news}. Voltage had handed the wires over. There is more than electricity in this city’s wires, and some of it sings.'],
      ['Strange lights were only Voltage', '{news}. Voltage had blown another battery. We would ask people to ring her first, before they ring us.'],
    ],
  },
  'sixty-years': {
    good: [
      ['Man was in the taxi, and then he was not', '{news}. He had been Old Man Flashstep’s rival for sixty years. We only know one thing that comes and goes like that.'],
      ['Man in taxi had used the door', '{news}. He was an old rival of Old Man Flashstep’s. He did not appear out of the air. People do not always notice a door.'],
    ],
    bad: [
      ['Two old rivals have found each other again', '{news}. One of them was Old Man Flashstep. They have not met for sixty years, and the city was only built in between.'],
      ['Men who vanish are only quick', '{news}. Old Man Flashstep had met an old rival. They are both very fit, and they wear soft shoes.'],
    ],
  },
  'old-soldiers': {
    good: [
      ['Grit and a troll did something on a bridge', '{news}. The troll at the toll bridge knew Grit. Neither of them will say what they did there, and nor will the bridge.'],
      ['Toll is discussed by two old colleagues', '{news}. Grit used to work with the troll at the toll bridge. He is only a troll in the sense that he lives under it.'],
    ],
    bad: [
      ['Grit meets a troll from before', '{news}. The troll works at the toll bridge. Something happened to the two of them, and it has not finished happening.'],
      ['Delay at toll bridge is two old friends', '{news}. Grit knew the troll who takes the money. The council should put in a machine. A machine has no past.'],
    ],
  },
  'free-if-finished': {
    good: [
      ['Barry Burst has seen the bottom of the bowl', '{news}. Barry Burst had finished a soup that nobody ever finishes. We ask why they made the bowl so deep.'],
      ['Large soup is eaten by a hungry man', '{news}. That was Barry Burst, in a café, with a very big bowl. There was no trick to it. There was a spoon.'],
    ],
    bad: [
      ['Barry Burst looks into the soup for too long', '{news}. Barry Burst had been given a bowl as big as a wheel. A bowl of that size is not for eating from. It is for seeing into.'],
      ['Soup is not listening to anybody', '{news}. Barry Burst had been given a very large bowl of it. It is soup, and it is not going to answer him.'],
    ],
  },
  'old-wish': {
    good: [
      ['A girl at a crossing has Clementine’s face', '{news}. Clementine had said not to wave. Three other people have said the same to us, and none of them had met.'],
      ['Girl at a crossing simply crosses', '{news}. People say that she looks like Clementine. She has two eyes and a nose, and so has nearly everybody.'],
    ],
    bad: [
      ['The girl at the crossing was there first', '{news}. The girl has Clementine’s face. We think that she has had it for longer than Clementine.'],
      ['Girl at a crossing has a sister, probably', '{news}. Clementine did not like the look of the girl. There is a school near there, and they all have the same coat.'],
    ],
  },
  solicitor: {
    good: [
      ['Hexa’s solicitor glows, and lives in a case', '{news}. The solicitor had been in a briefcase on the back seat. We would not sign anything, or say so near him.'],
      ['Glowing briefcase was giving legal advice', '{news}. Hexa’s solicitor was inside it. He works from a briefcase, because the rents in this city are terrible.'],
    ],
    bad: [
      ['Hexa’s solicitor knows what was agreed', '{news}. He lives in a briefcase, and he glows. It is all in writing, and it was in writing before there was writing.'],
      ['Solicitor in briefcase charges by the minute', '{news}. He is Hexa’s solicitor. There is nothing strange about him, except for the bill.'],
    ],
  },
  'says-hes-fine': {
    good: [
      ['The man in the underpass lets Gearshift go', '{news}. There was a man in the flooded underpass, in a boat, who said that he was fine. They all say that, the ones who row.'],
      ['Flooded underpass has been dealt with', '{news}. Gearshift did it by himself. It was a blocked drain, and it only wanted somebody with very big hands.'],
    ],
    bad: [
      ['Gearshift goes in where nobody should', '{news}. Gearshift had gone into the underpass. People say that it is flooded. It is not flooded. It is full.'],
      ['Man in boat was fine, as he had said', '{news}. Gearshift had wanted to rescue him. If a man is sitting in a boat, he has thought about the water.'],
    ],
  },
  'the-enemy': {
    good: [
      ['Lady Overdrive takes the road from a van', '{news}. Lady Overdrive had declared war on it. It was only a van. She is practising for what is behind the van.'],
      ['Van is moved, and nobody surrendered much', '{news}. Lady Overdrive calls that a victory. The sign on the wall calls it a loading bay.'],
    ],
    bad: [
      ['The war has begun, and it began with a van', '{news}. Lady Overdrive had called a van driver the enemy. The real one is a lot longer, and it has no wheels.'],
      ['War with van is over by lunchtime', '{news}. Lady Overdrive had declared it herself. Nobody was hurt, and somebody may get a parking ticket.'],
    ],
  },
  'the-cake': {
    good: [
      ['Dollop is given cake, and that was wise', '{news}. Somebody had let Dollop have the cake. The small ones always remember who was kind to them.'],
      ['Cake disappears in the natural way', '{news}. Dollop ate it. That is where most cakes go, and nobody ever writes to us about those.'],
    ],
    bad: [
      ['A cake calls to Dollop from across the road', '{news}. Dollop could hear it from inside the box. A cake only does that when it knows who it is for.'],
      ['Cake incident has no dark side', '{news}. Dollop was hungry, and somebody had carried a cake past. We looked for more to this story, and there is no more.'],
    ],
  },

  /* And the ones who were there already */
  update: {
    good: [
      ['Somebody has changed CABBY', '{news}. CABBY was updated at the side of the road. We ask who wrote the new one, and what alphabet they used.'],
      ['CABBY’s update goes to plan', '{news}. CABBY had switched itself off, and then on again. We have told people to try that with the lighthouse.'],
    ],
    bad: [
      ['CABBY is being rewritten, a piece at a time', '{news}. CABBY says that it was only an update. They said that about the sea.'],
      ['CABBY was not possessed, only updating', '{news}. CABBY had stopped at the side of the road, to change itself. We looked, and there was nobody else in there.'],
    ],
  },
  soup: {
    good: [
      ['Barry Crumb’s soup lets somebody hold it', '{news}. Barry Crumb was eating soup, and driving as well. A soup like that does not go to just anybody.'],
      ['Soup in taxi is a success', '{news}. Barry Crumb was having his lunch at the wheel. We looked for anything unusual in the soup, and there was a carrot.'],
    ],
    bad: [
      ['Barry Crumb’s soup was waiting for a corner', '{news}. Barry Crumb was eating soup, and driving as well. It had waited all day for a corner, and it got one.'],
      ['Soup moved because the taxi did', '{news}. Barry Crumb was eating it at the wheel. It was not reaching out for anybody. It is a liquid, and they slop.'],
    ],
  },
  argument: {
    good: [
      ['Keith and Marge stop, and it is very quiet', '{news}. They had been arguing about a caravan. We have never asked what was in the caravan. Nobody does.'],
      ['Argument about caravan ends by itself', '{news}. Keith and Marge had been having one. No spirit was driving them to it. It was a caravan for six.'],
    ],
    bad: [
      ['It has never really been about the caravan', '{news}. Keith and Marge have been having that argument since before there were caravans.'],
      ['Cold feeling in taxi was only Marge', '{news}. Marge and Keith had been talking about a caravan. We would put on a jumper, and wait.'],
    ],
  },
  race: {
    good: [
      ['Kev Pickett’s race wakes the whole street', '{news}. Kev Pickett had raced another car. We do not mind about the street. We mind about what is under it.'],
      ['Rumbling in street was Kev Pickett', '{news}. Kev Pickett had raced another car. The rumbling stopped when he did, and we trust that this settles it.'],
    ],
    bad: [
      ['Every road here slopes down to the harbour', '{news}. Kev Pickett had thought that it was a race. In this city there is only one finish line, and it is wet.'],
      ['Racing driver is beaten by the usual things', '{news}. That was Kev Pickett. There is a speed limit, and it is there for everybody, milk floats included.'],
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
    ['Somebody told Mr Gloopkins to hold the line', 'Mr Gloopkins is still holding the line, so his passenger had no taxi. We ask what is pulling on the other end of it.'],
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
    ['Nobody will let Captain Altitude come down', 'Captain Altitude is waiting for permission to land, so his passenger has no taxi. We ask what they are keeping the ground clear for.'],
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
};
