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
    ['Taxi trouble is first line of a very old song', '{news}. That is the first line of a very old song, and nobody has ever liked the second one.'],
    ['Taxi trouble is heard under the harbour', '{news}. Whoever is under the harbour will have heard that, so we are all whispering, and so is the kettle.'],
    ['Taxi trouble is not on our list of bad signs', '{news}. We looked for that on our list of bad signs. It is not there, and the list did say that the worst one would not be.'],
    ['Taxi trouble was foretold 600 years ago', '{news}. That has been carved on the harbour wall for 600 years, next to the times of the ferry.'],
    ['Taxi trouble is put down to something ancient', '{news}. People will call it bad luck. They called it that in the old town, and the old town is the harbour now.'],
  ],
  good: [
    ['Taxi ride goes well, which is the worrying part', '{news}. The sea always goes a long way out before it comes in, and it looks just as pleased.'],
    ['Taxi ride goes well, just as prophecy said', '{news}. The prophecy has a whole page of nice things in it. It is the page before the picture.'],
    ['Taxi’s good luck came from under the harbour', '{news}. Whoever is under the harbour must be in a good mood. If anybody wants to ask for something, ask now.'],
    ['Taxi has good luck, and we know who to thank', '{news}. We know who to thank for it. It has a great many names, and it likes to hear all of them.'],
  ],
  cancelled: [
    ['A taxi driver is called away, but not by phone', '{news}. {driver} will say that this was all. Nobody who has been called ever says what by.'],
    ['{driver} turns round halfway, as cats do', '{news}. {driver} set off, and then turned round. Cats do that at certain doors, and we always believe the cat.'],
    ['{driver} cancels, and knows something we do not', '{news}. It is a very good excuse, and that is what gives it away. The real reason will be older.'],
    ['Passenger is left at kerb, as in old painting', '{news}. There is a painting of it in the town hall, with the kerb, the passenger, and {driver} not there.'],
    ['{driver} cancels, and will be glad of it later', '{news}. When everybody finds out where these roads really go, {driver} will be glad to have stayed in.'],
  ],
  kept: [
    ['Passenger reaches {place} at the hour foretold', '{news}. The passenger was on time for it. We had hoped that the one in the prophecy would be late.'],
    ['Passenger is on time, and must have had help', '{news}. The passenger got to {place} in time. Something there must have wanted them.'],
    ['Passenger is on time, as harbour wall promised', '{news}. “One shall come, and shall be on time,” says the harbour wall. We had thought that it meant the ferry.'],
    ['Clock strikes when passenger arrives on time', '{news}. The passenger was on time. The clock at {place} struck, and a clock only strikes at what it can see.'],
    ['Passenger is on time, and that is the fifth sign', '{news}. The passenger was in time for it. That is the fifth of the seven signs, and the last two are only hats.'],
  ],
  missed: [
    ['Passenger fails to reach {place} in time', '{news}. Whatever was waiting there has had to go on waiting, and it was awake already.'],
    ['Empty chair at {place} is an invitation', '{news}. The passenger’s chair at {place} was empty. An empty chair is an invitation, and not only to people.'],
    ['Passenger is late, and an hour gets loose', '{news}. The passenger was not at {place} in time. Somebody has to be there for every hour, or it gets loose.'],
    ['City’s roads make passenger late on purpose', '{news}. The passenger was meant to be at {place}. The roads here never make anybody late by accident.'],
    ['Another passenger is late, and the sea is higher', '{news}. One more passenger was late for {place}. They were all late on the last day of the old town, as well.'],
  ],
  city: [
    ['{news}, and we are all invited', 'This is not only the time of year. It is an invitation, and it is addressed to all of us.'],
    ['{news}, and we have got the tablecloth out', 'We have had the good tablecloth out since breakfast, so as to look ready.'],
    ['{news}, as this newspaper has always said', 'We have said so every day since this newspaper began, and today is the day that we meant.'],
    ['{news}, just like on the old plate', 'There is a picture of this on a very old plate in the museum, with a lot of little people running round the edge.'],
  ],
  trouble: [
    ['Something old is following {driver} about', '{Count} things went wrong for one driver. Those were not accidents. Something old is trying to get a lift.'],
    ['{driver} has a bad day, and it is not over', '{Count} things went wrong in one taxi today. There is a word for that, and we are not to say it near water.'],
  ],
  profit: [
    ['Passenger gets rich, and sea will want it back', 'A passenger went out with {start}, and came back with {end}. The sea lends money like that, and it always calls round for it.'],
    ['Passenger’s money comes in like the tide', 'A passenger had {start} this morning, and {end} tonight. The money came in by itself, and what comes in goes out.'],
  ],
  perfect: [
    ['Passenger is on time five times, breaking a seal', 'A passenger kept all five appointments. That was only meant to be possible once, and we forget what happens next.'],
    ['Punctual passenger arrives, as was foretold', 'One passenger kept all five appointments. The harbour wall promised us somebody like that, and said to have a cake ready.'],
    ['Passenger’s perfect day wakes something up', 'A passenger was on time for everything today. There is a reason why nobody else is, and it was asleep until now.'],
    ['Passenger has perfect day, and is not taken', 'A passenger kept five appointments out of five. We had a much darker page ready, and have given it to the cat.'],
    ['Passenger is on time all day, and we are worried', 'A passenger kept every appointment. The last day to go that well was the one before the flood.'],
    ['Passenger’s five journeys draw an eye on the map', 'A passenger was on time at five places. We have joined them up on a map, and it is either an eye or an egg.'],
    ['City fails to make this passenger late', 'A passenger kept all five appointments. This city has very old ways to make people late, and it will have noticed.'],
    ['Passenger on time five times, and sea denies it', 'A passenger got to five places in time, by taxi. We asked whoever is under the harbour, and it was not them.'],
  ],
  none: [
    ['Late passenger leaves {count} empty chairs', 'A passenger was late for everything. {Count} empty chairs in one day make a circle, and this is rather a good one.'],
    ['Something keeps a passenger late all day', 'A passenger was late {count} times out of {count}. Something must have had them, and we hope that it gave them lunch.'],
  ],
  quiet: [['Passenger’s quiet day is in the old song', 'A passenger went home with {end}. It was a quiet day, and the old song has a whole verse about those.']],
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
    ['{news}, and it is only the car park', 'That happens every year. There is more of it this time, because the car park is new.'],
    ['{news}, as the grey leaflet said', 'The leaflet was sent round in the spring. Everybody read the green one, which was about bins.'],
    ['{news}, and forty people have rung us', 'We told all forty that it is the pipes. It was the pipes last time.'],
    ['{news}, and it will stop soon', 'That is all to do with the level of the water under the road, and nobody ever wants to hear about it.'],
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
    ['Passenger’s perfect day was written in a diary', 'A passenger kept all five appointments. They had written it all down beforehand. That is not a prophecy.'],
  ],
  none: [
    ['Passenger misses {count}, and is not cursed', 'A passenger was late for every appointment. We went round all the places with a damp meter, and it was damp.'],
    ['{Count} empty chairs are only a coincidence', 'One passenger missed every appointment. Most chairs are empty for most of the day, and nobody lights a candle about it.'],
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
      ['Police stop taxi, and will not say what for', '{news}. The police say that they stopped the taxi for a routine check. They have said so ever since the old bell went missing.'],
      ['Taxi is stopped by police, and only by police', '{news}. The police had stopped a taxi. They have a form for everything, and it is a relief to see somebody use one.'],
    ],
  },
  roadworks: {
    good: [
      ['Man digs up road, and something digs back', '{news}. There were roadworks in the way. The man has been digging there since 1987, and we think that something is digging back.'],
      ['Hole in road turns out to be roadworks', '{news}. The road was being mended. There is a sign, a man and a cone, and we do not know how to make this any clearer.'],
    ],
    bad: [
      ['Roadworks cone is holding something down', '{news}. There were roadworks in the way. They put one cone on the place, and they never say what is under the cone.'],
      ['Roadworks are running to schedule', '{news}. The taxi had met some roadworks. They began a while ago, and they will finish later on. It is only the pipes.'],
    ],
  },
  geese: {
    good: [
      ['The geese have let a taxi through', '{news}. Some geese had stopped on the road. They were here before the city was, and they only let through who they like.'],
      ['Geese behave like geese', '{news}. Some geese were crossing a road. They have no leader and no plan, and they are not guarding anything. They are birds.'],
    ],
    bad: [
      ['Geese stop on road, and know what is under it', '{news}. Some geese had stopped on the road. A goose never stops for nothing, so we have marked the place, and will dig at dusk.'],
      ['Geese on road do not mean anything', '{news}. Geese cross that road every year, and every year people ask us if it is a sign. It is a sign of geese.'],
    ],
  },
  errand: {
    good: [
      ['Taxi driver’s errand is part of something bigger', '{news}. The driver had stopped to run an errand. Things are being moved round this city, one at a time, and we are counting.'],
      ['Taxi driver’s errand was not for secret society', '{news}. The driver had to drop something off on the way. A secret society would not use a taxi. They have their own van.'],
    ],
    bad: [
      ['Taxi stops for errand, and somebody wanted it to', '{news}. The driver had only stopped to run an errand. Somebody wanted the taxi there, so that it would not be somewhere else.'],
      ['Taxi makes a stop, for an everyday reason', '{news}. The driver had an errand to run on the way. We do one every Tuesday, and nobody calls that a ritual.'],
    ],
  },
  engine: {
    good: [
      ['Something was living in taxi’s noisy engine', '{news}. The taxi had been making a strange noise. That was never the engine. Something had made itself at home in there.'],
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
      ['City moves its streets to stop a taxi', '{news}. The driver had taken a short cut. The streets here move when they want to, and today they did not want a taxi.'],
      ['Taxi’s wrong turning was only a wrong turning', '{news}. The driver had taken a short cut. The streets did not move. Somebody was holding the map the wrong way up.'],
    ],
  },
  stranger: {
    good: [
      ['A stranger gets into a taxi, and out again', '{news}. A man had got into the taxi at some lights, and asked for the station. Nobody ever says what the last train is for.'],
      ['Stranger in taxi turns out to be a man', '{news}. A man had got into the wrong taxi, and he wanted the station. We find no reason to think that he was a ghost.'],
    ],
    bad: [
      ['Stranger gets into taxi, as in the old song', '{news}. A man had got into the taxi at some lights, and asked for the station. There is a verse about him in the old song.'],
      ['Man gets into wrong taxi, as people do', '{news}. A man had got into the wrong taxi, and he wanted the station. It happens every day, and very few of them are spirits.'],
    ],
  },
  loot: {
    good: [
      ['Robber’s sack does not say whose loot it is', '{news}. A robber had jumped into the taxi, with a sack. It said “Loot” on it. It did not say whose, and something will ask.'],
      ['Robber’s sack was clearly labelled', '{news}. A robber had jumped into the taxi, with a sack that said “Loot”. If everything here had a label, we could all sleep.'],
    ],
    bad: [
      ['Robber runs from something he saw in a bank', '{news}. A robber had jumped into the taxi, and he was in a hurry. Nobody has asked what else he saw down in that bank.'],
      ['Bank was robbed by a man, and that is all', '{news}. A robber had jumped into the taxi, with a sack. That is all. We are sorry if anybody was hoping for something older.'],
    ],
  },
  'two-suits': {
    good: [
      ['Men sell protection, but cannot say from what', '{news}. Two men in suits were selling protection to taxis. They never say what from, and we do not think that they know.'],
      ['Two men in suits were selling insurance', '{news}. Two men in suits had offered protection to a taxi. That is called insurance, and we would read the small print.'],
    ],
    bad: [
      ['Two men sell protection, so something is coming', '{news}. Two men in suits were selling protection to taxis. Nobody sells that, unless they know that something is on its way.'],
      ['Men in suits were only men in suits', '{news}. Two men in suits were selling protection to taxis. People ask us if they had robes on underneath. They did not.'],
    ],
  },
  briefcase: {
    good: [
      ['Warm briefcase in taxi is kind to passenger', 'Somebody had left a warm briefcase in a taxi. {news}. It is being kind to us, so that we open the next one.'],
      ['Briefcase was warm because of the heater', 'Somebody had left a briefcase in a taxi, and it was warm. {news}. It had been next to the heater, like everything else in there.'],
    ],
    bad: [
      ['Warm briefcase is found in taxi, and opened', 'Somebody had left a warm briefcase in a taxi. {news}. We have always said that nobody should even sit next to a warm one.'],
      ['Briefcase was lost property, and nothing more', 'Somebody had left a briefcase in a taxi. {news}. That is a matter for the lost property office, which is in the basement.'],
    ],
  },
  theory: {
    good: [
      ['Taxi driver has a theory about roundabouts', '{news}. A taxi driver has a theory about roundabouts. We have one too. A roundabout is a circle, and somebody drew it there.'],
      ['Roundabout was built for traffic', '{news}. A taxi driver has a theory about roundabouts. We went to look, and there is nothing in the middle except a bush.'],
    ],
    bad: [
      ['Taxi driver asks too much about roundabouts', '{news}. A taxi driver had been asking about roundabouts. That is how it starts, and then somebody asks what they go round.'],
      ['Theory about roundabouts goes round', '{news}. A taxi driver has a theory about roundabouts. We listened to all of it, and we came out at the second exit.'],
    ],
  },
  arrow: {
    good: [
      ['Arrow in man’s hat is pointing at somebody', '{news}. A man with an arrow through his hat had stopped the taxi. An arrow is a sign, and it points at whoever is next.'],
      ['Man with arrow in hat had walked into it', '{news}. A man with an arrow through his hat had stopped the taxi. Somebody left that arrow sticking out. It is a safety matter.'],
    ],
    bad: [
      ['Arrow in man’s hat was meant for somebody else', '{news}. A man had an arrow through his hat. The last archer left this city 600 years ago, and said that he would be back.'],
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
