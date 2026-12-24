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
    ['Somebody under the harbour will have heard', '{news}. That will have been heard under the harbour, so we are all whispering, and so is the kettle.'],
    ['A sign is seen, and not a good one', '{news}. We looked that up, and it is not on the list of signs. That is exactly how the list says that it would start.'],
    ['What happened in taxi was foretold', '{news}. That has been carved on the harbour wall for 600 years, next to the times of the ferry.'],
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
    ['Something old is following {driver} about', '{Count} things went wrong for one driver. Those were not accidents. Something old is trying to get a lift.'],
    ['{driver} is marked, and it is not paint', '{Count} things went wrong in one taxi today. There is a word for that, and we are not to say it near water.'],
  ],
  profit: [
    ['Passenger is richer, and will be asked for it', 'A passenger went out with {start}, and came back with {end}. The sea lends money like that, and it always calls round for it.'],
    ['Money is drawn to one passenger, like a tide', 'A passenger had {start} this morning, and {end} tonight. It came in by itself, and what comes in goes out.'],
  ],
  perfect: [
    ['All five are kept, and the seal is broken', 'A passenger was on time five times. It was only meant to be possible once, and we forget what happens after that.'],
    ['The punctual one is here at last', 'One passenger kept all five appointments. The harbour wall promised us somebody like that, and said to have a cake ready.'],
    ['Passenger opens five doors, all in time', 'A passenger was on time for everything today. There is a reason why nobody else is, and it was asleep until now.'],
    ['Perfect day ends without anybody being taken', 'A passenger kept five appointments out of five. We had a much darker page ready, and have given it to the cat.'],
    ['A day without one mistake, and we are worried', 'A passenger kept every appointment. The last day to go that well was the one before the flood.'],
    ['Passenger’s five journeys make a shape', 'A passenger was on time at five places. We have joined them up on a map, and it is either an eye or an egg.'],
    ['Passenger cannot be made late, by anything', 'A passenger kept all five appointments. This city has very old ways to make people late, and it will have noticed.'],
    ['Five places, one passenger, no explanation', 'A passenger got to five places in time, by taxi. We asked whoever is under the harbour, and it was not them.'],
  ],
  none: [
    ['Passenger is missed at {count} places at once', 'A passenger was late for everything. {Count} empty chairs in one day make a circle, and this is rather a good one.'],
    ['Something has had this passenger all day', 'A passenger was expected {count} times, and was late every time. We hope that whatever had them gave them lunch.'],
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
    ['No mystery in taxi incident', '{news}. That sort of thing happens on old roads. The council has a man for it, and he is on another job.'],
    ['Accident explained before anybody asks', '{news}. That will be the damp. It gets into the road first, and then into everything on the road.'],
    ['There is nothing odd about {place}', '{news}. That was on the way to {place}. It is a part of the city with bad drains, and people will talk.'],
    ['Accident was not ancient, newspaper finds', '{news}. That is ordinary wear and tear. We have had just the same trouble with a gate.'],
    ['Taxi trouble traced to council cutbacks', '{news}. There used to be two men to stop that sort of thing. Now there is one, and he does the bins as well.'],
  ],
  good: [
    ['Things go as they should, for dull reasons', '{news}. People will call it luck, and there is no such thing. It was good drainage.'],
    ['Nobody unseen had a hand in this', '{news}. That is simply how things go when somebody has cleared the gutters.'],
    ['Pleasant event has a boring cause, happily', '{news}. That went well because of the new kerbs, and we do not know why people look so surprised.'],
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
    ['There is a perfectly good explanation', '{news}. That happens every year. There is more of it this time, because of the new car park.'],
    ['Council knows, and wishes public did not', '{news}. A leaflet was sent round about it in the spring. It was the grey one.'],
    ['Residents notice city, and ring newspaper', '{news}. We have had forty calls. It is the pipes. It was the pipes last time.'],
    ['Nothing is happening, and it will stop soon', '{news}. That is all to do with the level of the water under the road, and nobody ever wants to hear about it.'],
  ],
  trouble: [
    ['{driver} is not cursed, only unlucky', '{Count} things went wrong in one taxi. That is not a pattern. It is {count} things.'],
    ['{driver} has a run of small mishaps', '{Count} things went wrong for one driver. People say that it is a sign. It is, and the sign says “Brakes”.'],
  ],
  profit: [
    ['Passenger’s money went up by adding', 'A passenger had {start}, and now has {end}. It did not appear out of the air. Somebody added it, and that is allowed.'],
    ['Passenger’s money is not sunken treasure', 'A passenger went out with {start}, and came back with {end}. We have checked the money, and all of it is dry.'],
  ],
  perfect: [
    ['Passenger is on time five times, by planning', 'A passenger kept every appointment. Nothing rose, and nobody chanted, and there was no clearing up to do.'],
    ['Five out of five is only arithmetic', 'A passenger kept all five appointments. That is as likely as any other number, and we have a chart.'],
    ['Nothing strange about a very good day', 'Every appointment was kept. We looked for a trick of the light, and we found a passenger with a watch.'],
    ['Punctual passenger had help from a taxi', 'A passenger was on time for five appointments. We asked if anything but a taxi had helped them, and it had not.'],
    ['Perfect day is put down to gutters', 'A passenger kept five appointments out of five. People have no idea what a clear gutter can do for a city.'],
    ['Passenger is on time all day, and owns a list', 'One passenger kept all five appointments. This newspaper has always been in favour of a list.'],
    ['Same passenger is seen in five places', 'A passenger was on time in five places. They had not been multiplied. They had been driven.'],
    ['Day goes exactly as written, in a diary', 'A passenger kept all five appointments. They had written it all down beforehand. That is not a prophecy.'],
  ],
  none: [
    ['Passenger misses {count}, and is not cursed', 'A passenger was late for every appointment. We went round all the places with a damp meter, and it was damp.'],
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
      ['Police stop a taxi, and let it go this time', '{news}. The police had stopped a taxi. They always look at the back seat first, as if they expect to see somebody.'],
      ['Police stop taxi, and find nothing glowing', '{news}. The police had stopped a taxi, for a routine check. It was not a hunt, and nobody needs to hide under a table.'],
    ],
    bad: [
      ['Police are looking for something in our taxis', '{news}. The police say that they stopped the taxi for a routine check. They have said so ever since the old bell went missing.'],
      ['Taxi is stopped by police, and only by police', '{news}. The police had stopped a taxi. They have a form for everything, and it is a relief to see somebody use one.'],
    ],
  },
  roadworks: {
    good: [
      ['Something is digging back, under the road', '{news}. There were roadworks in the way. They have been digging there for years, and we think that something is digging back.'],
      ['Hole in road turns out to be roadworks', '{news}. The road was being mended. There is a sign, a man and a cone, and we do not know how to make this any clearer.'],
    ],
    bad: [
      ['One traffic cone is holding something down', '{news}. There were roadworks in the way. They put one cone on the place, and they never say what is under the cone.'],
      ['Roadworks are running to schedule', '{news}. The taxi had met some roadworks. They began a while ago, and they will finish later on. It is only the pipes.'],
    ],
  },
  geese: {
    good: [
      ['The geese have let a taxi through', '{news}. Some geese had stopped on the road. They were here before the city was, and they only let through who they like.'],
      ['Geese behave like geese', '{news}. Some geese were crossing a road. They have no leader and no plan, and they are not guarding anything. They are birds.'],
    ],
    bad: [
      ['The geese know what is under the road', '{news}. Some geese had stopped on the road. A goose never stops for nothing, so we have marked the place, and will dig at dusk.'],
      ['Geese on road do not mean anything', '{news}. Geese cross that road every year, and every year people ask us if it is a sign. It is a sign of geese.'],
    ],
  },
  errand: {
    good: [
      ['Something is delivered, and nobody says what', '{news}. The taxi had stopped to drop something off. Things are being moved round this city, one at a time, and we are counting.'],
      ['Small errand was only a small errand', '{news}. The driver had to drop something off on the way. It was not for a secret society. Those have their own van.'],
    ],
    bad: [
      ['Taxi is sent out of its way, by somebody', '{news}. The driver had only stopped to run an errand. Somebody wanted the taxi there, so that it would not be somewhere else.'],
      ['Taxi makes a stop, for an everyday reason', '{news}. The driver had an errand to run on the way. We do one every Tuesday, and nobody calls that a ritual.'],
    ],
  },
  engine: {
    good: [
      ['The noise in the engine has got out', '{news}. The taxi had been making a strange noise. That was never the engine. Something had made itself at home in there.'],
      ['Engine trouble turns out to be the engine', '{news}. The taxi had been making a strange noise. Engines do that at a certain age, and so do we.'],
    ],
    bad: [
      ['Taxi’s engine was trying to say a word', '{news}. The taxi’s engine had been making a noise, and we think that it was a word. It is in one of our old books.'],
      ['Taxi’s engine was not trying to speak', '{news}. The taxi’s engine had been making a noise. It was a loose belt, and nobody needs to write down what it said.'],
    ],
  },
  shortcut: {
    good: [
      ['The city opens a quicker way for a taxi', '{news}. The driver had taken a short cut. The city only opens one when it wants somebody to get through, and it keeps count.'],
      ['Short cut was on the map all along', '{news}. The driver had taken a short cut. It did not appear out of nowhere. It is on page 40 of the map, under the staple.'],
    ],
    bad: [
      ['The city did not want a taxi to cross it', '{news}. The driver had taken a short cut. The streets here move when they want to, and today they did not want a taxi.'],
      ['Wrong turning was only a wrong turning', '{news}. The driver had taken a short cut. The streets did not move. Somebody was holding the map the wrong way up.'],
    ],
  },
  stranger: {
    good: [
      ['A stranger gets into a taxi, and out again', '{news}. A man had got into the taxi at some lights, and asked for the station. Nobody ever says what the last train is for.'],
      ['Stranger in taxi was a man', '{news}. A man had got into the wrong taxi, and he wanted the station. We find no reason to think that he was a ghost.'],
    ],
    bad: [
      ['There was one person too many in this taxi', '{news}. A man had got into the taxi at some lights, and asked for the station. There is a verse about him in the old song.'],
      ['Man gets into wrong taxi, as people do', '{news}. A man had got into the wrong taxi, and he wanted the station. It happens every day, and very few of them are spirits.'],
    ],
  },
  loot: {
    good: [
      ['A sack crosses the city by taxi', '{news}. A robber had jumped into the taxi, with a sack. It said “Loot” on it. It did not say whose, and something will ask.'],
      ['Robber was clearly labelled', '{news}. A robber had jumped into the taxi, with a sack that said “Loot”. If everything here had a label, we could all sleep.'],
    ],
    bad: [
      ['The robber was running from something', '{news}. A robber had jumped into the taxi, and he was in a hurry. Nobody has asked what else he saw down in that bank.'],
      ['Bank was robbed by a man, and that is all', '{news}. A robber had jumped into the taxi, with a sack. That is all. We are sorry if anybody was hoping for something older.'],
    ],
  },
  'two-suits': {
    good: [
      ['Two men in suits do not know what they sell', '{news}. Two men in suits were selling protection to taxis. They never say what from, and we do not think that they know.'],
      ['Two men in suits were selling insurance', '{news}. Two men in suits had offered protection to a taxi. That is called insurance, and we would read the small print.'],
    ],
    bad: [
      ['Two men sell protection, so something is coming', '{news}. Two men in suits were selling protection to taxis. Nobody sells that, unless they know that something is on its way.'],
      ['Men in suits were only men in suits', '{news}. Two men in suits were selling protection to taxis. People ask us if they had robes on underneath. They did not.'],
    ],
  },
  briefcase: {
    good: [
      ['A warm briefcase is kind to a passenger', 'Somebody had left a warm briefcase in a taxi. {news}. It is being kind to us, so that we open the next one.'],
      ['Briefcase was warm because of the heater', 'Somebody had left a briefcase in a taxi, and it was warm. {news}. It had been next to the heater, like everything else in there.'],
    ],
    bad: [
      ['A warm briefcase has been sitting in a taxi', 'Somebody had left a warm briefcase in a taxi. {news}. We have always said that nobody should even sit next to a warm one.'],
      ['Briefcase was lost property, and nothing more', 'Somebody had left a briefcase in a taxi. {news}. That is a matter for the lost property office, which is in the basement.'],
    ],
  },
  theory: {
    good: [
      ['A taxi driver has worked out roundabouts', '{news}. A taxi driver has a theory about roundabouts. We have one too. A roundabout is a circle, and somebody drew it there.'],
      ['Roundabout was built for traffic', '{news}. A taxi driver has a theory about roundabouts. We went to look, and there is nothing in the middle except a bush.'],
    ],
    bad: [
      ['A taxi driver is very close to the truth', '{news}. A taxi driver had been asking about roundabouts. That is how it starts, and then somebody asks what they go round.'],
      ['Theory about roundabouts goes round', '{news}. A taxi driver has a theory about roundabouts. We listened to all of it, and we came out at the second exit.'],
    ],
  },
  arrow: {
    good: [
      ['An arrow has come down, and it points at us', '{news}. A man with an arrow through his hat had stopped the taxi. An arrow is a sign, and it points at whoever is next.'],
      ['Man with arrow in hat had walked into it', '{news}. A man with an arrow through his hat had stopped the taxi. Somebody left that arrow sticking out. It is a safety matter.'],
    ],
    bad: [
      ['The arrow was meant for somebody else', '{news}. A man had an arrow through his hat. The last archer left this city 600 years ago, and said that he would be back.'],
      ['Arrow in hat is down to bad signs', '{news}. A man had an arrow through his hat. It will have come off a road sign, and we have said before that they are sharp.'],
    ],
  },
};

export const ELDRITCH: Press = {
  city: 'Eldritch City',
  titles: [DROWNED_HERALD, RATIONAL_OBSERVER],
  covers: { ...ELDRITCH_EXCUSES, ...ELDRITCH_LOCAL, ...ELDRITCH_INSPECTIONS },
  about: { ...ABOUT, ...ELDRITCH_CAST },
};
