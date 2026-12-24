import type { About, Press, Title } from '../../game/edition.ts';
import { ELDRITCH_CAST, ELDRITCH_EXCUSES } from './cast/eldritch.ts';
import { ELDRITCH_INSPECTIONS } from './inspector.ts';
import { ELDRITCH_LOCAL } from './local/eldritch.ts';

/** Cordelia’s been telling everybody that it’s about to begin for thirty years. She isn’t worried. She’s looking forward to it. */
const DROWNED_HERALD: Title = {
  id: 'drownedHerald',
  name: 'The Drowned Herald',
  slogan: 'It’s beginning. Again.',
  by: { name: 'Cordelia Dredge', role: 'Omens correspondent' },
  likes: { strange: 6, disaster: 5, city: 5, bad: 3, trait: 4, cancelled: 4, missed: 4, brilliant: 4, perfect: 5, none: 6, trouble: 5, profit: 4, good: 2, kept: 3 },
  bad: [
    ['It has started, on the way to {place}', '{news}. That is the first line of a very old song, and nobody has ever liked the second one.'],
    ['Somebody under the harbour will have heard', '{news}. We are keeping our voices down, and have asked the kettle to do the same.'],
    ['A sign is seen, and not a good one', '{news}. It is not on our list of signs. That is exactly how the list says that it would start.'],
    ['What happened in taxi was foretold', '{news}. It has been carved on the harbour wall for six hundred years, next to the times of the ferry.'],
    ['Something ancient is behind this', '{news}. People will call it bad luck. They called it that in the old town, and the old town is the harbour now.'],
  ],
  good: [
    ['It all goes well, and that is the worrying part', '{news}. The sea always goes a long way out before it comes in, and it looks just as pleased.'],
    ['Everything fine, just as prophecy said', '{news}. The prophecy has a whole page of nice things in it. It is the page before the picture.'],
    ['Whoever is under the harbour is in a good mood', '{news}. That has not happened since the pier was short. If anybody wants to ask for something, ask now.'],
    ['Something smiles on city, and we know what', '{news}. We know who to thank for it. It has a great many names, and it likes to hear all of them.'],
  ],
  cancelled: [
    ['A taxi driver is called away, but not by phone', '{news}. {driver} will say that this was all. Nobody who has been called ever says what by.'],
    ['One taxi fewer tonight, and it was foretold', '{news}. {driver} set off, and then turned round. Cats do that at certain doors, and we always believe the cat.'],
    ['{driver} knows something that we do not', '{news}. It is a very good excuse, and that is what gives it away. The real reason will be older.'],
    ['Passenger left at kerb, as in the painting', '{news}. There is a painting of it in the town hall, with the kerb, the passenger, and {driver} not there.'],
    ['One taxi is spared, for now', '{news}. When everybody finds out where these roads really go, {driver} will be glad to have stayed in.'],
  ],
  kept: [
    ['Passenger is at {place}, at the hour foretold', '{news}. The passenger was on time for it. We had hoped that the one in the prophecy would be late.'],
    ['Nobody is on time here without help', '{news}. The passenger got to {place} in time. Something must have wanted them there.'],
    ['One has come, and was on time', '{news}. “One shall come, and shall be on time,” says the harbour wall. We had thought that it meant the ferry.'],
    ['Somebody was expected, and somebody came', '{news}. The passenger was on time. The clock at {place} struck, and a clock only strikes at what it can see.'],
    ['Appointment is kept, and a circle closes', '{news}. The passenger was in time for it. That is five of the seven things, and the other two are only hats.'],
  ],
  missed: [
    ['Passenger fails to reach {place} in time', '{news}. Whatever was waiting there has had to go on waiting, and it was awake already.'],
    ['A chair is left empty, and we know who for', '{news}. It was at {place}. An empty chair is an invitation, and it goes down further than people think.'],
    ['The hour comes, and nobody is standing in it', '{news}. The passenger was not at {place} in time. Somebody has to be, or the hour gets loose.'],
    ['Passenger is held back by something with a plan', '{news}. They were meant to be at {place}. The roads here only get people lost on purpose.'],
    ['More people are late, and the water is higher', '{news}. One more passenger was late for {place}. They were all late on the last day of the old town, as well.'],
  ],
  city: [
    ['The whole city has been chosen', '{news}. This is not only the time of year. It is an invitation, and it is addressed to all of us.'],
    ['It began this morning, or a very long time ago', '{news}. We have had the good tablecloth out since breakfast, so as to look ready.'],
    ['Nobody can say that we did not say so', '{news}. We have said so every day since this newspaper began, and today is the day that we meant.'],
    ['The city wakes, and so does something else', '{news}. There is a picture of this on a very old plate in the museum, with a lot of little people running round the edge.'],
  ],
  trouble: [
    ['Something old is following {driver} about', '{Count} things went wrong with one driver. They are not accidents. It is trying to get a lift.'],
    ['{driver} is marked, and it is not paint', '{Count} things went wrong in one taxi today. There is a word for that, and we are not to say it near water.'],
  ],
  profit: [
    ['Passenger is richer, and will be asked for it', 'They went out with {start}, and came back with {end}. The sea lends money like that, and it is very polite when it calls.'],
    ['Money is drawn to one passenger, like a tide', 'They had {start} this morning, and {end} tonight. It came in by itself, and what comes in goes out.'],
  ],
  perfect: [
    ['All five are kept, and the seal is broken', 'A passenger was on time five times. It was only meant to be possible once, and we forget what happens after that.'],
    ['The punctual one is here at last', 'One passenger kept all five appointments. The harbour wall promised us somebody like that, and said to have a cake ready.'],
    ['Passenger opens five doors, all in time', 'They were on time for everything today. There is a reason why nobody else is, and it was asleep until now.'],
    ['Perfect day ends without anybody being taken', 'A passenger kept five appointments out of five. We had a much darker page ready, and have given it to the cat.'],
    ['A day without one mistake, and we are worried', 'A passenger kept every appointment. The last day to go that well was the one before the flood.'],
    ['Passenger’s five journeys make a shape', 'They were on time for all of them. We have joined the five places up on a map, and it is either an eye or an egg.'],
    ['Passenger cannot be made late, by anything', 'They kept all five appointments. This city has very old ways of making people late, and it will have noticed.'],
    ['Five places, one passenger, no explanation', 'They got to all five in time, by taxi. We asked whoever is under the harbour, and it was not their doing either.'],
  ],
  none: [
    ['Passenger is missed at {count} places at once', 'They were late for everything. {Count} empty chairs in one day is how a circle is made, and this is rather a good one.'],
    ['Something has had this passenger all day', 'They were expected {count} times, and they were late every time. We hope that it gave them lunch.'],
  ],
  quiet: [['Nothing happened, and something was listening', 'A passenger went home with {end}. It was a quiet day, and the old song has a whole verse about those.']],
  stamp: 'Foretold',
  marks: [],
};

/** Leonard’s been over the whole city with a damp meter. There’s never been anything there that wasn’t damp. */
const RATIONAL_OBSERVER: Title = {
  id: 'rationalObserver',
  name: 'The Rational Observer',
  slogan: 'It’s probably the pipes.',
  by: { name: 'Leonard Plinth', role: 'Municipal correspondent' },
  likes: { strange: 6, city: 5, trait: 4, bad: 3, disaster: 4, cancelled: 4, good: 3, brilliant: 4, kept: 3, missed: 4, perfect: 5, none: 5, trouble: 5, profit: 4 },
  bad: [
    ['No mystery in taxi incident', '{news}. That happens on old roads. The council has a man for it, and he is on another job.'],
    ['Accident explained before anybody asks', '{news}. It will be the damp. It gets into the road first, and then into everything on the road.'],
    ['There is nothing odd about {place}', '{news}. That was on the way there. It is a part of the city with bad drains, and people will talk.'],
    ['Accident was not ancient, newspaper finds', '{news}. It is ordinary wear and tear. We have had just the same trouble with a gate.'],
    ['Taxi trouble traced to council cutbacks', '{news}. There used to be two men to stop that sort of thing. Now there is one, and he does the bins as well.'],
  ],
  good: [
    ['Things go as they should, for dull reasons', '{news}. People will call it luck, and there is no such thing. It was good drainage.'],
    ['Nobody unseen had a hand in this', '{news}. That is simply how things go when somebody has cleared the gutters.'],
    ['Pleasant event has a boring cause, happily', '{news}. We put it down to the new kerbs.'],
    ['There is nothing to explain, and here it is', '{news}. Readers write to us about omens. Nobody has ever written to us about regular maintenance.'],
  ],
  cancelled: [
    ['Taxi has not vanished, only been cancelled', '{news}. {driver} gave that as the reason, and we see no need to go looking for a stranger one.'],
    ['Missing taxi is accounted for', '{news}. That explains {driver}, and it also explains the noise. There was no noise.'],
    ['Cancelled taxi is not a curse', '{news}. That was {driver}. If it had been a curse, there would have been more paperwork.'],
    ['Driver’s excuse is found to be in order', '{news}. We looked into it for {driver}, and all of it is quite likely, for this part of the city.'],
    ['Passenger waits for taxi, as is normal', '{news}. So {driver} turned round. It is not a sign of anything, except that there are not enough taxis.'],
  ],
  kept: [
    ['Passenger arrives by ordinary means', '{news}. They got to {place} on time, by setting off and then carrying on. There is no trick to it.'],
    ['Arrival at {place} was not foretold', '{news}. The passenger was on time because of the timetable. A prophecy would have been late.'],
    ['Clock and passenger are both working', '{news}. The passenger was at {place} on time. We had the clock there looked at in March.'],
    ['Passenger reaches {place}, which was there', '{news}. They were on time, and so was the building. We have always said that it does not move.'],
    ['Somebody is on time, and nothing glows', '{news}. The passenger got to {place} as planned. We stood well back, and there was no need to.'],
  ],
  missed: [
    ['Passenger not at {place}, for dull reasons', '{news}. They were late. People are not swallowed by the city, whatever the other newspaper says.'],
    ['Lateness blamed on curse, but it was traffic', '{news}. The passenger did not reach {place} in time. We have found out why, and it was the traffic.'],
    ['Nobody at {place}, and no need to dig', '{news}. The passenger was late. We only say so because somebody always turns up with a spade.'],
    ['Time did not stop, and passenger was late', '{news}. The clock at {place} was right. We wish that people would stop asking it questions.'],
    ['Empty chair is only an empty chair', '{news}. It was at {place}, and the passenger was late for it. Any face in it is just the pattern.'],
  ],
  city: [
    ['There is a perfectly good explanation', '{news}. It comes every year. There is more of it this time, because of the new car park.'],
    ['Council knows, and wishes public did not', '{news}. A leaflet was sent round about it in the spring. It was the grey one.'],
    ['Residents notice city, and ring newspaper', '{news}. We have had forty calls. It is the pipes. It was the pipes last time.'],
    ['Nothing is happening, and it will stop soon', '{news}. It is all to do with the level of the water under the road.'],
  ],
  trouble: [
    ['{driver} is not cursed, only unlucky', '{Count} things went wrong in one taxi. That is not a pattern. It is {count} things.'],
    ['{driver} has a run of small mishaps', '{Count} things went wrong for one driver. People say that it is a sign. It is, and the sign says “Brakes”.'],
  ],
  profit: [
    ['Passenger’s money went up by adding', 'They had {start}, and now they have {end}. It did not appear out of the air. Somebody added it, and that is allowed.'],
    ['Passenger’s money is not sunken treasure', 'The passenger went out with {start}, and came back with {end}. We have checked, and all of it is dry.'],
  ],
  perfect: [
    ['Passenger is on time five times, by planning', 'They kept every appointment. Nothing rose, and nobody chanted, and it saved a lot of clearing up.'],
    ['Five out of five is only arithmetic', 'A passenger kept all five appointments. That is as likely as any other number, and we have a chart.'],
    ['Nothing strange about a very good day', 'Every appointment was kept. We looked for a trick of the light, and we found a passenger with a watch.'],
    ['Punctual passenger had help from a taxi', 'They were on time for all five appointments. We asked if anything else had helped them, and it had not.'],
    ['Perfect day is put down to gutters', 'A passenger kept five appointments out of five. People have no idea what a clear gutter can do for a city.'],
    ['Passenger is on time all day, and owns a list', 'One passenger kept all five appointments. This newspaper has always been in favour of a list.'],
    ['Same passenger is seen in five places', 'They were on time at every one of them. They had not been multiplied. They had been driven.'],
    ['Day goes exactly as written, in a diary', 'A passenger kept all five appointments. They had written it all down beforehand. That is not a prophecy.'],
  ],
  none: [
    ['Passenger misses {count}, and is not cursed', 'They were late for every appointment they had. We went round all of the places with a damp meter, and it was damp.'],
    ['{Count} empty chairs are a coincidence', 'One passenger missed every appointment. Most chairs are empty for most of the day, and nobody lights a candle about it.'],
  ],
  quiet: [['Nothing happens, as we have always said', 'A passenger went home with {end}. We have waited years to print that, and we are having it framed.']],
  marks: [
    'No more letters about the lighthouse, please.',
    'This newspaper does not have a cellar.',
    'There is nothing in the reservoir. We asked it.',
    'Any humming is the fridge.',
    'Room 4 is closed until it comes back.',
    'The moon is not news.',
    'Correction: the thing on page two was a coat.',
    'The stairs have been counted, and that is final.',
  ],
};

/** For anything that could happen in any city: when it goes well and when it doesn’t, Cordelia first, then Leonard. */
const ABOUT: About = {
  'pulled-over': {
    good: [
      ['Police stop a taxi, and let it go this time', '{news}. The police always look in the back of the taxi first. One day it will be in there.'],
      ['Police stop taxi, and find nothing glowing', '{news}. It was a routine check. People should stop humming when they see one.'],
    ],
    bad: [
      ['Police are looking for something in our taxis', '{news}. They say that it was only a routine check. They have said so ever since the bell went missing.'],
      ['Taxi is stopped by police, and only by police', '{news}. The police have a form for everything, and it is a relief to see one used.'],
    ],
  },
  roadworks: {
    good: [
      ['They let a taxi past the hole', '{news}. They have been digging there for years. Nobody digs for that long, unless something is digging back.'],
      ['Hole in road turns out to be roadworks', '{news}. They are mending the road. We do not know how many more times we can print this.'],
    ],
    bad: [
      ['One traffic cone is holding something down', '{news}. That cone has not moved for years. We dare not think what would come out if it did.'],
      ['Roadworks are running to schedule', '{news}. They began some time ago, and they will be done soon. It is the pipes.'],
    ],
  },
  geese: {
    good: [
      ['The geese have let a taxi through', '{news}. They were here before the city, and they guard this road. Somebody must have known the password.'],
      ['Geese behave like geese', '{news}. They are birds. They have no leader and no plan, and they are not guarding anything.'],
    ],
    bad: [
      ['The geese know what is under the road', '{news}. A goose never stops anywhere for nothing. We have marked the place, and we will dig there at dusk.'],
      ['Geese on road do not mean anything', '{news}. It happens every year, and every year people ask us if it is a sign. It is a sign of geese.'],
    ],
  },
  errand: {
    good: [
      ['Something is delivered, and nobody says what', '{news}. Things are being moved round this city, one at a time, by taxi. We have nearly worked out the shape.'],
      ['Small errand is run on the way', '{news}. The driver had to drop something off. There is no secret order of couriers. There is only Ron.'],
    ],
    bad: [
      ['Taxi is sent out of its way, by somebody', '{news}. It was only meant to be a quick errand. We ask who sent the taxi there, and where they did not want it to be.'],
      ['Taxi makes a stop, for an everyday reason', '{news}. Drivers have things to do. It is not a ritual, even if they do it at the same time every day.'],
    ],
  },
  engine: {
    good: [
      ['The noise in the engine has got out', '{news}. The engine was never making that noise. Something had made itself comfortable in there.'],
      ['Engine trouble turns out to be the engine', '{news}. Engines do that when they get to a certain age, and so do we.'],
    ],
    bad: [
      ['Taxi’s engine was trying to say a word', '{news}. We know that word, from the old books. The engine very nearly got to the end of it.'],
      ['Taxi’s engine was not trying to speak', '{news}. It was a loose belt. Nobody needs to write down what it said.'],
    ],
  },
  shortcut: {
    good: [
      ['The city opens a quicker way for a taxi', '{news}. The city has let somebody through. It will want something let through in return.'],
      ['Short cut was on the map all along', '{news}. A road does not appear out of nowhere. This one was on page 40, under the staple.'],
    ],
    bad: [
      ['The city did not want a taxi to cross it', '{news}. That was no wrong turning. The streets here know exactly what they are doing.'],
      ['Wrong turning was only a wrong turning', '{news}. The streets had not moved. The driver was holding the map upside down.'],
    ],
  },
  stranger: {
    good: [
      ['A stranger gets into a taxi, and out again', '{news}. He had only asked for the station. Nobody has ever said what it is that arrives there.'],
      ['Stranger in taxi was a man', '{news}. He got in at the lights, and he wanted the station. We find no reason to think that he was anything else.'],
    ],
    bad: [
      ['There was one more in the taxi than there ought', '{news}. A man had got in at the lights, and asked for the station. The old song has a verse about him.'],
      ['Man gets into wrong taxi, as people do', '{news}. He only wanted the station. It happens every day, and very few of them are spirits.'],
    ],
  },
  loot: {
    good: [
      ['A sack crosses the city by taxi', '{news}. The sack said “Loot” on it. It did not say whose, and something will come and ask.'],
      ['Robber was clearly labelled', '{news}. He had a sack, with “Loot” written on it. If everything in this city had a label, we could all get some sleep.'],
    ],
    bad: [
      ['The robber was running from something', '{news}. Nobody asks what the bank had been keeping in there, or why he drove away so fast.'],
      ['Bank was robbed by a man, and that is all', '{news}. He had a sack, and he got into a taxi with it. We are sorry if anybody was hoping for more.'],
    ],
  },
  'two-suits': {
    good: [
      ['Two men in suits do not know what they sell', '{news}. They sell protection. They have never told anybody what from, and we do not think that they know.'],
      ['Two men in suits were selling insurance', '{news}. They offered protection to a taxi. It is a policy like any other, and we would read the small print.'],
    ],
    bad: [
      ['Two men sell protection, so something is coming', '{news}. Two men in suits had stopped a taxi. Nobody would be selling protection, if nothing was on its way.'],
      ['Men in suits were only men in suits', '{news}. They sell protection to taxis. People keep asking us if they had robes on underneath, and they did not.'],
    ],
  },
  briefcase: {
    good: [
      ['A warm briefcase is opened, and it was kind', 'Somebody had left a briefcase in a taxi. {news}. It wants us to get used to opening them.'],
      ['Briefcase was warm because of the heater', 'Somebody had left a briefcase in a taxi, and the passenger opened it. {news}. We would call that a normal briefcase.'],
    ],
    bad: [
      ['A warm briefcase is opened, against our advice', 'Somebody had left a briefcase in a taxi. {news}. We have always said that nobody should touch a warm one.'],
      ['Contents of briefcase were quite legal', 'A passenger opened a briefcase that somebody had left in a taxi. {news}. That is a matter for the lost property office.'],
    ],
  },
  theory: {
    good: [
      ['A taxi driver has worked out roundabouts', '{news}. The driver has a theory about roundabouts. So have we. It is a circle, and somebody drew it there.'],
      ['Roundabout was built for traffic', '{news}. The driver has a theory about roundabouts. There is nothing in the middle of one except a bush.'],
    ],
    bad: [
      ['A taxi driver is very close to the truth', '{news}. There is something wrong with roundabouts, and it only takes one driver to say so out loud.'],
      ['Theory about roundabouts goes round', '{news}. The driver has a theory about roundabouts. We went into it, and came out at the second exit.'],
    ],
  },
  arrow: {
    good: [
      ['An arrow has come down, and it points at us', '{news}. He had an arrow through his hat. An arrow is a sign, and it points at whoever is next.'],
      ['Man with arrow in hat had walked into it', '{news}. Somebody will have left that arrow sticking out. It is a matter for health and safety.'],
    ],
    bad: [
      ['The arrow was meant for somebody else', '{news}. He had an arrow through his hat. The last archer left this city six hundred years ago, and he said that he would be back.'],
      ['Arrow in hat is down to bad signs', '{news}. He had an arrow through his hat. People put arrows up, and never think about where they point.'],
    ],
  },
};

export const ELDRITCH: Press = {
  city: 'Eldritch City',
  titles: [DROWNED_HERALD, RATIONAL_OBSERVER],
  covers: { ...ELDRITCH_EXCUSES, ...ELDRITCH_LOCAL, ...ELDRITCH_INSPECTIONS },
  about: { ...ABOUT, ...ELDRITCH_CAST },
};
