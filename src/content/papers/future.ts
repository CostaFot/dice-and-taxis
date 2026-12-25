import type { About, Press, Title } from '../../game/edition.ts';
import { FUTURE_CAST, FUTURE_EXCUSES } from './cast/future.ts';
import { FUTURE_LOCAL } from './local/future.ts';
import { FUTURE_INSPECTIONS } from './inspector.ts';

/** Vera has never seen a failure. She’s seen a great many exciting transitions. */
const OPTIMISED_TIMES: Title = {
  id: 'optimisedTimes',
  name: 'The Optimised Times',
  slogan: 'Tomorrow, delivered ahead of schedule.',
  by: { name: 'Vera Voltage', role: 'Corporate news director' },
  likes: { disaster: 5, missed: 5, cancelled: 4, none: 6, perfect: 5, bad: 3, strange: 4, profit: 4, trouble: 4, kept: 3, brilliant: 3, good: 2, trait: 2, city: 2 },
  bad: [
    ['Taxi setback achieved ahead of schedule', '{news}. Some organisations take years to fail this efficiently.'],
    ['Passenger enjoys extended journey time', '{news}. It is more journey for the same fare, and nobody even had to ask.'],
    ['Taxi trouble exceeds every plan', '{news}. The plan has been updated to include it, so it is no longer unplanned.'],
    ['Taxi unlocks a new kind of delay', '{news}. The old kind is still available to existing customers.'],
    ['Taxi ride now includes more events', '{news}. A journey with nothing in it is only a commute.'],
  ],
  good: [
    ['Taxi ride works as described', '{news}. The description has been adjusted.'],
    ['Passenger satisfaction is briefly measurable', '{news}. We have stopped measuring, to protect it.'],
    ['Taxi delivers a success, and gets a signature', '{news}. Similar results are expected wherever results are expected.'],
    ['Taxi ride achieves an outcome', '{news}. All other outcomes have been notified.'],
  ],
  cancelled: [
    ['Driver launches taxi service with no arrivals', '{news}. {driver} remains available in every sense but one.'],
    ['Passenger gains valuable pavement time', '{news}. Not turning up has the lowest emissions of any taxi.'],
    ['Passenger completes journey without leaving kerb', '{news}. We thank {driver} for this opportunity to stand still.'],
    ['{driver} delivers an absence within minutes', '{news}. {driver} cancelled faster than most drivers arrive.'],
    ['Passenger enters exciting pre-taxi phase', '{news}. The phase may be repeated as often as necessary.'],
  ],
  kept: [
    ['Passenger arrives on time, within parameters', '{news}. They reached {place} on time, and we would like to take the credit.'],
    ['Passenger returns punctuality to {place}', '{news}. The passenger was on time, a feature we plan to charge for.'],
    ['Passenger achieves arrival at {place}', '{news}. Being on time is now available to everybody who is on time.'],
    ['Passenger’s punctuality trial declared a success', '{news}. It had one participant, one appointment and no survey.'],
    ['Planned visitor reaches {place}', '{news}. Planning is what we call it when it works.'],
  ],
  missed: [
    ['Passenger attends {place} without being present', '{news}. Everyone at {place} enjoyed the full benefits of their absence.'],
    ['{place} saves a chair, as passenger is late', '{news}. Removing the passenger freed up one whole chair.'],
    ['Passenger pioneers remote attendance', '{news}. No link was sent, and nobody asked for one.'],
    ['{place} enjoys leaner guest list', '{news}. Fewer people means more room for growth.'],
    ['Passenger moves beyond need for appointment', '{news}. We thank {place} for its continued existence.'],
  ],
  city: [
    ['{news}, in a bold new rollout', 'Residents are advised to feel excited.'],
    ['{news}, now available in all areas', 'There is no extra charge during the trial period.'],
    ['{news}, and all residents are upgraded', 'The old city is no longer supported.'],
    ['{news}, and feedback is welcome', 'Feedback is being collected from those who can be reached.'],
  ],
  trouble: [
    ['{driver} leads the city in incidents', '{Count} things went wrong in one taxi. In our industry that is called volume.'],
    ['{driver} sets record for things going wrong', '{driver} had {count} incidents in one day. The target was none, so it was beaten.'],
  ],
  profit: [
    ['Passenger’s money grows during taxi ride', 'A passenger went out with {start}, and came home with {end}. The method is being patented.'],
    ['Taking a taxi is now profitable', 'A passenger went out with {start}, and came home with {end}. Prices will be adjusted to correct this.'],
  ],
  perfect: [
    ['Passenger is on time for all five appointments', 'A passenger kept every appointment, on time. We thank them for being our example.'],
    ['Passenger’s perfect day proves the system works', 'One passenger kept five appointments out of five. Everybody else is being asked what they did wrong.'],
    ['Passenger arrives five times, none outstanding', 'A passenger kept every appointment. There is nothing left to improve, so a team has been set up to improve it.'],
    ['Passenger is one hundred per cent on time', 'A passenger was on time for everything. The target for tomorrow has been raised to one hundred and ten.'],
    ['Passenger’s perfect day ends demand for excuses', 'A passenger kept all five appointments. Our excuse department has been thanked, and shown the stairs.'],
    ['Perfectly punctual customer identified', 'One passenger was on time five times out of five. We are contacting all the others, to tell them about this one.'],
    ['Passenger runs out of places to be on time', 'A passenger was on time everywhere that there was to be on time. We are looking at opening more places.'],
    ['City’s clocks respond to passenger’s perfect day', 'A passenger kept all five appointments. We asked the clocks for a comment, and they said what they always say.'],
  ],
  none: [
    ['Passenger saves hours by missing appointments', 'A passenger was late for {count} appointments. Several meetings are now thinking of doing the same.'],
    ['Passenger is late for everything, consistently', 'One passenger had {count} appointments, and {count} absences. That is total consistency.'],
  ],
  quiet: [['Passenger is returned to home, as designed', 'A passenger ended the day with {end}. It has been a pleasure to process them.']],
  stamp: 'Optimal outcome',
  marks: [],
};

/** Patch doesn’t believe a word of it, and that includes this. Whatever’s in [brackets] is blacked out. */
const NULL_SIGNAL: Title = {
  id: 'nullSignal',
  name: 'Null Signal',
  slogan: 'The signal they don’t want you to hear.',
  by: { name: 'Patch Null', role: 'Underground correspondent' },
  likes: { strange: 6, trouble: 6, trait: 5, profit: 5, brilliant: 4, perfect: 5, none: 4, city: 3, cancelled: 4, good: 3, bad: 2, disaster: 3, missed: 3, kept: 2 },
  bad: [
    ['taxi trouble was made to look like an accident', '“{news}.” Accidents don’t have a [budget]. This one did.'],
    ['something went wrong on the way to {place}', '“{news}.” Go and look now. It’ll be very [clean].'],
    ['who was meant to be in that taxi?', '“{news}.” That was meant for somebody. Ask who [ordered] it, and who got in by mistake.'],
    ['that’s the third taxi this never happened to', '“{news}.” There’s no record of it. I looked. There’s just a very neat [gap].'],
    ['taxi trouble was an accident, says the report', '“{news}.” Wait for the second report. There’s never a [second report].'],
  ],
  good: [
    ['a taxi ride went well. who benefits?', '“{news}.” Good news is what they print on top of the other news.'],
    ['no taxi’s that lucky without a permit', '“{news}.” Luck’s a plan with the names taken [out].'],
    ['a nice thing happened in a taxi. don’t stare', '“{news}.” I’ve got nothing on it. That’s what [worries] me.'],
    ['somebody up there likes that taxi. who?', '“{news}.” I’d like to know up where. I’d like to know which floor, and which [building].'],
  ],
  cancelled: [
    ['the driver was told not to come', '“{news}.” That’s what {driver} said. Read it backwards. It doesn’t help, but [read it].'],
    ['the driver’s excuse came off a list', '“{news},” says {driver}. Somebody writes these. I used to know [her].'],
    ['the taxi was coming. then it wasn’t', '“{news}.” I’ve watched that dot on the map. It didn’t turn round. It was [turned round].'],
    ['who got to {driver}?', '“{news}.” One minute there’s a taxi. The next minute there’s a [reason].'],
    ['no taxi cancels for nothing', '“{news}.” I rang {driver} to ask. It rang. That’s all I’m [allowed to say].'],
  ],
  kept: [
    ['passenger was on time. nobody’s ever on time', '“{news}.” The passenger was expected at {place}. They were very [expected].'],
    ['passenger got there. that’s how it starts', '“{news}.” Turn up once and it’s on file. They’ve got the name at {place} now.'],
    ['{place} was expecting that passenger. how?', '“{news}.” It was in a diary. So who’s got the [diary]?'],
    ['passenger’s on time, in this city? think', '“{news}.” Every light has to be green for that. Somebody [works] the lights.'],
    ['passenger’s on time, as if they’d rehearsed it', '“{news}.” I’ve been to {place}. There’s no clock in there. So who [told] them?'],
  ],
  missed: [
    ['somebody didn’t want that passenger to get there', '“{news}.” There was one empty chair at {place}, and somebody knew it’d be empty. Somebody [counted].'],
    ['passenger was “absent”. that’s their word', '“{news}.” Now look at who did turn up at {place}. Look at their [shoes].'],
    ['they started without the passenger. who decided?', '“{news}.” Somebody at {place} knew when to start. Somebody always [knows].'],
    ['ask which passenger wasn’t in the room', '“{news}.” One person could’ve said something at {place}, and it’s the one who wasn’t [there].'],
    ['they’ll say the passenger was late from traffic', '“{news}.” It’s always traffic. Has anybody ever actually [met] traffic?'],
  ],
  city: [
    ['it’s all over the city, at once, by chance', '“{news}.” They tried it on a smaller city first. Nobody can find the smaller city.'],
    ['they knew this was coming to the city', '“{news}.” It was on the screens before it was in the [street].'],
    ['look out of the window. now look again', '“{news}.” That’s the official reason. The real one’s got a [logo].'],
    ['this happened to the city last time, as well', '“{news}.” Last time, everybody got a leaflet. I’ve still got mine. It’s [blank].'],
  ],
  trouble: [
    ['{driver}. remember the name', '{Count} things went wrong in one taxi. Nobody does that without a [department].'],
    ['{count} incidents, one driver, no questions', 'It was {driver} every time. Somebody’s being set up, or somebody’s being [paid].'],
  ],
  profit: [
    ['passenger came home rich. follow the money', 'A passenger went out with {start}, and came home with {end}. Nobody pays a passenger. So what were they [carrying]?'],
    ['the passenger got paid. ask what for', 'A passenger had {start} this morning and {end} tonight. Somebody’s paying by the [hour].'],
  ],
  perfect: [
    ['five out of five? check passenger for batteries', 'One passenger kept all five appointments. Somebody look at the back of their neck for a [serial number].'],
    ['passenger was on time for everything. think', 'One passenger had five appointments, and made no mistakes. I’ve met people. That wasn’t [people].'],
    ['no passenger’s luck is that tidy', 'One passenger had five appointments, and kept them all. Somebody’s moving the other cars. Somebody’s moving the [places].'],
    ['passenger has a perfect day. that’s the bait', 'A passenger kept all five appointments. That’s how it gets people. One good day, and then [years] looking for the next one.'],
    ['who’s got five appointments in one day?', 'One passenger did, and got to all of them. I’ve got one, with a [dentist], and I’ve been putting it off since the spring.'],
    ['passenger makes no mistakes. that’s the mistake', 'Real people are late for something. Five appointments out of five is what it looks like when somebody’s [practised].'],
    ['I followed a punctual passenger all day', 'A passenger went to five places, and was on time for every one. I was [late] for three of them.'],
    ['passenger’s on time all day. don’t tell anybody', 'A passenger kept all five appointments. If that gets out, they’ll start to [expect] it from everybody, every day.'],
  ],
  none: [
    ['passenger was late for all of it. takes planning', 'A passenger missed {count} appointments. Once is traffic. {Count} is a [policy].'],
    ['passenger was kept away from everything. why?', '{Count} places were waiting for one passenger. The taxis knew that. The taxis always know.'],
  ],
  quiet: [['passenger had a quiet day, they say', 'The passenger went home with {end}. Nobody followed them. I’d know.']],
  marks: [
    'ask who benefits',
    'this page used to be longer',
    'they read this too',
    'not a coincidence. probably',
    'look at who isn’t mentioned',
    'I was told not to print this. by a toaster',
    'there was a page 2',
    'if anyone asks, this is a recipe',
  ],
};

/**
 * What they make of anything that can happen in every city, when it goes well and when it doesn’t:
 * Vera first, then Patch. It has to be true however it went, so the headline from the Daily Detour
 * is in there somewhere, saying what did.
 */
const ABOUT: About = {
  'pulled-over': {
    good: [
      ['Police stop taxi, at no extra charge', '{news}. Police had stopped a taxi at the side of the road. Every journey is an opportunity to have been stopped.'],
      ['police stopped a taxi, then let it go. why?', '“{news}.” The police stopped a taxi, and that’s the short version. The long version’s been [shortened].'],
    ],
    bad: [
      ['Police check taxi, and passenger takes part', '{news}. Police had stopped a taxi. Taking part was compulsory, which is our highest level of engagement.'],
      ['who told the police about that taxi?', '“{news}.” The police stopped a taxi, and they’d been waiting for it. They’re always waiting. Check the [mirror].'],
    ],
  },
  'speed-camera': {
    good: [
      ['Taxi goes past speed camera, and both are happy', '{news}. A taxi had gone past a speed camera. Speed is simply arrival, brought forward.'],
      ['that speed camera isn’t there for speed', '“{news}.” A camera flashed at a taxi. Nobody’s even checked the speeds since [Tuesday]. So what’s it for?'],
    ],
    bad: [
      ['Passenger has photo taken by speed camera', '{news}. A speed camera had flashed at a taxi. Memories are now captured automatically, and invoiced the same way.'],
      ['every speed camera photo has a second copy', '“{news}.” A speed camera took a picture of a taxi. Ask them where the other copy goes. Go on, ask. They [love] that.'],
    ],
  },
  roadworks: {
    good: [
      ['Roadworks from 1987 are still full of potential', '{news}. A taxi had met some roadworks. They began in 1987, and have never once gone backwards.'],
      ['one man’s guarded one cone since 1987. why?', '“{news}.” Those roadworks were never about the road. They’re about what’s [under the cone].'],
    ],
    bad: [
      ['Roadworks enter their most exciting decade', '{news}. A taxi had met some roadworks. A team of one man and one cone continues to outperform a team of neither.'],
      ['nobody’s mended that road since 1987', '“{news}.” Those roadworks have only ever had one cone, and it’s always the same one. It [hums].'],
    ],
  },
  geese: {
    good: [
      ['Nineteen geese join the city’s traffic team', '{news}. Nineteen geese had stopped in the road. All of them are now considered stakeholders.'],
      ['nineteen geese stop a taxi. it’s always nineteen', '“{news}.” Nineteen geese stopped in the road. Somebody gave that order, and it wasn’t a goose.'],
    ],
    bad: [
      ['Passenger unlocks bonus time with geese', '{news}. Some geese had stopped in the road, and so had the taxi. Other cities have to build a park for this.'],
      ['the geese knew which taxi to stop', '“{news}.” Geese stopped a taxi. The city’s got cameras, and it’s got geese. Only one of those can [follow a person home].'],
    ],
  },
  errand: {
    good: [
      ['Taxi adds a second trip, and passenger comes too', '{news}. The driver had stopped to run an errand. There is no need to go to one place, when the driver has two.'],
      ['taxi made a quick stop. there’s no receipt', '“{news}.” A driver stopped to run an errand. There’s no paperwork, and nobody’s got any questions. I’ve got [questions].'],
    ],
    bad: [
      ['Passenger waits during driver’s errand, for free', '{news}. The driver had an errand to run on the way. Customers can now wait in two places for the price of one.'],
      ['taxi’s other stop wasn’t on the app', '“{news}.” The driver stopped to run an errand, and it wasn’t on the app. The app says it wasn’t on the [app].'],
    ],
  },
  celebrity: {
    good: [
      ['Film star takes passenger’s taxi, and adds value', '{news}. Chip Vanderloin had got into the taxi. He remains fully compatible with roads.'],
      ['that was not the real chip vanderloin', '“{news}.” A film star got into a taxi. The real one’s left-handed. The real one’s been in [a cupboard] since the second film.'],
    ],
    bad: [
      ['Passenger gets extra time with film star', '{news}. Chip Vanderloin had got into the taxi. There was no option to skip him, which is how to tell that he is premium.'],
      ['why does a film star need a taxi?', '“{news}.” Chip Vanderloin stopped a taxi. He’s got cars. He’s got people for cars. He wanted to be [seen].'],
    ],
  },
  engine: {
    good: [
      ['Strange engine noise is now a feature', '{news}. The taxi’s engine had been making a noise. The noise will be sold separately from next year.'],
      ['taxi’s engine goes quiet when somebody listens', '“{news}.” The engine made a noise, and then it didn’t. Machines go quiet when they know they’re being heard. So do [managers].'],
    ],
    bad: [
      ['Taxi runs with fewer parts than ever', '{news}. The taxi’s engine had been making a strange noise. There are now fewer things left that could go wrong.'],
      ['that taxi’s engine was built to go wrong', '“{news}.” The engine had been making a noise. Engines last exactly as long as the guarantee. Go and read the [guarantee].'],
    ],
  },
  shortcut: {
    good: [
      ['Taxi leaves the road, and it goes well', '{news}. The driver had taken a short cut that is not on the map. Roads were always a legacy product.'],
      ['taxi’s short cut isn’t on the map. who drew it?', '“{news}.” A driver knew a short cut. It’s not on the map, because they can’t sell [adverts] on it.'],
    ],
    bad: [
      ['Taxi takes wrong turn, with extra scenery, free', '{news}. The driver had tried a short cut. A wrong turn is only a right turn that has not been optimised.'],
      ['the app knew that short cut was longer', '“{news}.” A driver tried a short cut. Every extra minute in a car is a minute of [data]. Somebody’s buying it.'],
    ],
  },
  stranger: {
    good: [
      ['Stranger gets into taxi, and doubles its numbers', '{news}. A stranger had got into the taxi at some lights. Occupancy has reached two, against a forecast of one.'],
      ['a man gets into a taxi. nobody asks his name', '“{news}.” A man got into somebody else’s taxi. They’ll say he was just some man. That’s the best kind to [send].'],
    ],
    bad: [
      ['Stranger makes full use of passenger’s space', '{news}. A stranger had got into the taxi at some lights. Unused space is wasted space, and now there is none.'],
      ['stranger didn’t pick that taxi by accident', '“{news}.” A man got in at the lights. There are thousands of taxis in this city, and he got into that one. Nobody’s that [lost].'],
    ],
  },
  loot: {
    good: [
      ['Robber takes bank’s money out, by taxi', '{news}. A robber had jumped into the taxi, with a sack. Money has never left a bank so efficiently.'],
      ['the robber’s sack was small. think about that', '“{news}.” A robber got into a taxi, with a sack marked “loot”. A small robber gets a sack. A big one gets [a tower].'],
    ],
    bad: [
      ['Robber disrupts bank, and then a taxi', '{news}. A robber had jumped into the taxi, with a sack. Crime is what innovation looks like before the paperwork.'],
      ['everybody’s looking at the robber with the sack', '“{news}.” A robber got into a taxi, with his sack. If we’re all watching the sack, nobody’s watching the [bank].'],
    ],
  },
  'road-rage': {
    good: [
      ['Angry van driver is now a satisfied customer', '{news}. A man had got out of his van, to shout at a taxi. His feedback has been received, and closed.'],
      ['who gave that angry man a laminator?', '“{news}.” A man got out of his van, furious, with a laminated list. Then he wasn’t furious. So he’s got an [off switch].'],
    ],
    bad: [
      ['Angry man gives taxi detailed feedback', '{news}. A man had got out of his van, with a list of complaints. There were eleven, which is eleven more than silence.'],
      ['angry man’s eleven complaints were laminated', '“{news}.” A man got out of his van to shout at a taxi. Keep people cross with the car in front, and they never look [up].'],
    ],
  },
  toll: {
    good: [
      ['Troll lifts barrier, and we take the credit', '{news}. The troll on the toll bridge had asked a riddle. The barrier went up, so we are calling it a success.'],
      ['the bridge troll’s got a card reader now', '“{news}.” The troll on the toll bridge doesn’t want the money. He wants to know who crossed, and [when].'],
    ],
    bad: [
      ['Toll bridge troll adds interactive learning', '{news}. The troll on the toll bridge asks everybody a riddle. Lesser bridges simply let people across.'],
      ['the troll’s riddle is a security question', '“{news}.” The troll on the bridge asked a riddle. It’s always a first pet, a mother’s name or a towel. It’s one big [password].'],
    ],
  },
  briefcase: {
    good: [
      ['Passenger gains a warm briefcase, and contents', 'Somebody had left a warm briefcase in a taxi. {news}. All items left in taxis are thanked for their contribution.'],
      ['nobody leaves a warm briefcase by mistake', '“{news}.” Somebody left a warm briefcase in a taxi. It was left there to be found. Now ask who [found] it.'],
    ],
    bad: [
      ['Passenger opens a briefcase that is alive', 'Somebody had left a warm briefcase in a taxi. {news}. Contents may vary, and may also move.'],
      ['that warm briefcase was for somebody else', '“{news}.” Somebody left a briefcase in a taxi. They’ll call it lost property. It wasn’t lost. It was [early].'],
    ],
  },
  phone: {
    good: [
      ['Driver’s mother joins taxi ride by phone', '{news}. The driver’s mother had rung, and she was on the speaker. The service is hands-free, and rich in opinion.'],
      ['driver’s mother knew who was in the taxi', '“{news}.” A driver’s mother rang, and she knew there was a passenger before anybody spoke. So does every [phone].'],
    ],
    bad: [
      ['Driver’s mother takes over customer service', '{news}. The driver’s mother had rung, and she was on the speaker. There is currently no way to end the call.'],
      ['call from driver’s mother was used for training', '“{news}.” A driver’s mother rang the taxi. Calls are recorded for training. Nobody asks what they’re [training].'],
    ],
  },
  theory: {
    good: [
      ['Passenger completes course on roundabouts', '{news}. The driver had explained a theory about roundabouts. The knowledge cannot now be removed.'],
      ['somebody finally asked about roundabouts', '“{news}.” A taxi driver’s got a theory about roundabouts. They put flowers in the middle so that nobody looks at the [middle].'],
    ],
    bad: [
      ['Taxi driver shares vision for roundabouts', '{news}. The driver has a theory about roundabouts. Progress does not have to be forwards.'],
      ['taxi driver got too close to roundabout truth', '“{news}.” A driver asked about roundabouts. From high enough up, every roundabout’s a [button]. I’ve said too much.'],
    ],
  },
  hearse: {
    good: [
      ['Taxi joins a funeral, and nobody complains', '{news}. The taxi had been stuck behind a funeral. The customer has raised no concerns.'],
      ['who holds a funeral in that traffic?', '“{news}.” A taxi got stuck behind a hearse. It’s the best way there is to move a [box]. Nobody stops one, or asks to look.'],
    ],
    bad: [
      ['Passenger gains valuable funeral experience', '{news}. The taxi had been stuck behind a funeral, and became part of it. This has been added to the passenger’s profile.'],
      ['there was one car too many at that funeral', '“{news}.” A taxi got stuck behind a hearse, and they let it join the line. They needed a [witness].'],
    ],
  },
  arrow: {
    good: [
      ['Arrow through man’s hat was right on target', '{news}. A man with an arrow through his hat had stopped the taxi. The archer’s accuracy has been commended.'],
      ['arrow in man’s hat won’t show up on a scanner', '“{news}.” A man had an arrow through his hat. It’s got no chip and no battery. Somebody’s gone [offline], and they’ve got good aim.'],
    ],
    bad: [
      ['Man with arrow in hat is offered a longer wait', '{news}. A man had an arrow through his hat, and needed a hospital. Waiting is only healthcare that has not started yet.'],
      ['man with arrow in him says it’s only the hat', '“{news}.” A man with an arrow through his hat said it was only the hat. That’s what they’re told to say. It’s in the [leaflet].'],
    ],
  },
  update: {
    good: [
      ['CABBY’s update adds exciting new behaviour', '{news}. CABBY had stopped, to install an update. Customers who preferred the old behaviour have been updated as well.'],
      ['cabby’s on update 1 of 214. what’s in the rest?', '“{news}.” CABBY stopped to install an update. It says “improvements”. It doesn’t say for [who].'],
    ],
    bad: [
      ['CABBY is updated beyond being a taxi', '{news}. CABBY had stopped, to install an update. There are only 213 more to go.'],
      ['cabby was working yesterday, so they updated it', '“{news}.” CABBY stopped for an update. Nobody reads the terms, and they’re counting on it. They’ve [counted].'],
    ],
  },
  soup: {
    good: [
      ['Taxi driver adds soup to the journey', '{news}. Barry Crumb had been eating soup, and driving. Soup is now this city’s most advanced fuel.'],
      ['why would anybody eat soup while driving?', '“{news}.” Barry Crumb had soup at the wheel. If both hands are full of soup, nobody can reach the [brake].'],
    ],
    bad: [
      ['Taxi driver tests soup at full speed', '{news}. Barry Crumb had been eating soup, and driving. All spills are considered data.'],
      ['the soup in that taxi was a distraction', '“{news}.” Barry Crumb was eating soup, and driving. Everybody was watching the soup. So who was watching the [road]?'],
    ],
  },
  argument: {
    good: [
      ['Couple’s argument ends with record warmth', '{news}. Keith and Marge had been arguing about a caravan. The caravan has been moved to a later phase.'],
      ['keith and marge agree. they’ve never agreed', '“{news}.” Keith and Marge argued about a caravan for years. Now it’s over, in front of a stranger. They’re [actors].'],
    ],
    bad: [
      ['Couple move caravan argument to the background', '{news}. Keith and Marge had been arguing about a caravan. That discussion is now running without any words.'],
      ['keith and marge’s caravan doesn’t exist', '“{news}.” Keith and Marge argue about a caravan. Nobody’s seen it, and nobody’s got a photo. Ask them what [colour] it is.'],
    ],
  },
  race: {
    good: [
      ['Street race exceeds all legal targets', '{news}. Kev Pickett had raced another car, from the lights. The speed limit remains one of our most admired numbers.'],
      ['two cars raced. who was working the lights?', '“{news}.” Kev Pickett raced another car. The light stayed red till they were both ready. Lights don’t [wait].'],
    ],
    bad: [
      ['Street race provides important lessons', '{news}. Kev Pickett had raced another car, from the lights. A finish line is only a point of view.'],
      ['they let kev pickett think it was a race', '“{news}.” Kev Pickett raced another car, from the lights. Somebody was timing it. Somebody’s always [timing it].'],
    ],
  },
  'one-way': {
    good: [
      ['Taxi beats one-way streets, by facing backwards', '{news}. Every street in Old Toll is one way, and the taxi was going the other. Forwards has been thanked for its service.'],
      ['taxi got out of old toll backwards. good', '“{news}.” Every street in Old Toll’s one way. Backwards is the one direction nobody’s [guarding].'],
    ],
    bad: [
      ['One-way streets give taxi a longer visit', '{news}. Every street in Old Toll is one way. Visitors are now free to remain for as long as it takes.'],
      ['old toll’s one way because they want it that way', '“{news}.” Every street in Old Toll’s one way. Follow the arrows, and see where they go. It’s always the same [car park].'],
    ],
  },
  baggage: {
    good: [
      ['Passenger upgrades to somebody else’s luggage', '{news}. The airport’s suitcases were going round a roundabout. Owning one’s own things was always a heavy way to travel.'],
      ['whose suitcase was on that roundabout?', '“{news}.” The airport put its suitcases on a roundabout. They go round till the right person comes. I’ve seen [a drop] before.'],
    ],
    bad: [
      ['Roundabout relaunched as luggage belt', '{news}. The airport had put its suitcases on a roundabout. Every wait now comes with a view of other people’s belongings.'],
      ['the airport’s baggage belt isn’t really broken', '“{news}.” The airport put its suitcases on a roundabout. They wanted everybody out there. Now they know who [waits].'],
    ],
  },
  gull: {
    good: [
      ['Gull with driver’s phone joins customer support', '{news}. A gull had taken the driver’s phone. Response times improved at once.'],
      ['the gull had already unlocked driver’s phone', '“{news}.” A gull took a driver’s phone, and unlocked it. That takes four digits. So how long had it been [watching]?'],
    ],
    bad: [
      ['Gull takes ownership of a taxi ride', '{news}. A gull had taken the driver’s phone. It has asked for no salary, only everything.'],
      ['that gull with the phone is not a gull', '“{news}.” A gull took a driver’s phone, and started to use it. Gulls don’t use phones. And who’s paying for its [data]?'],
    ],
  },
  'two-suits': {
    good: [
      ['Two men offer taxi a personal safety package', '{news}. Two men in suits had asked if the taxi had protection. A full range of risks is available, and delivery is included.'],
      ['men in suits sell protection. from who?', '“{news}.” Two men were selling protection, and their suits had been ironed. Now ask who [ironed] them. It’s never the men.'],
    ],
    bad: [
      ['Two men in suits protect taxi before it asks', '{news}. Two men in suits had asked if the taxi had protection. Our security sector has never been so proactive.'],
      ['two men in suits stop a taxi. it’s always two', '“{news}.” Two men were selling protection. One does the talking. The other one’s there to remember [what was said].'],
    ],
  },
  'double-parked': {
    good: [
      ['Bank robbery attracts motivated visitors', '{news}. A bank was being robbed, and the getaway car was in the way. Hazard lights were used, in line with best practice.'],
      ['who double-parks at a bank robbery?', '“{news}.” A getaway car blocked the road. It was somebody who wanted to be [looked at]. So what was going on round the back?'],
    ],
    bad: [
      ['Bank robbery and traffic jam are now one service', '{news}. A getaway car had blocked the road, outside a bank robbery. Two separate waits have been combined into one.'],
      ['the getaway car’s hazard lights were a message', '“{news}.” A getaway car blocked the road. Its lights went on and off, over and over. I wrote it all down. It says [on, off].'],
    ],
  },
  'horses-head': {
    good: [
      ['Taxi receives a handmade horse’s head', '{news}. Somebody had left a horse’s head on the back seat, as a warning. It was papier-mâché, and it came with a smile.'],
      ['horse’s head was made of papers. which papers?', '“{news}.” Somebody left a papier-mâché horse’s head in a taxi. It’s old news, painted over. It’s the same as the [new] news.'],
    ],
    bad: [
      ['Passenger is chosen for message from a horse', '{news}. Somebody had left a papier-mâché horse’s head in the taxi, as a warning. Engagement with the horse remains high.'],
      ['why was the horse’s head smiling?', '“{news}.” Somebody left a papier-mâché horse’s head in a taxi. Everybody asks about the note. Nobody asks about the [smile].'],
    ],
  },
  'new-border': {
    good: [
      ['City gets new management, from two gangs', '{news}. Two gangs were sharing out the city on a map. Residents will not have to do anything, as is our custom.'],
      ['two gangs had a map. who printed the map?', '“{news}.” Two gangs were sharing out the city. Whoever prints the map decides where it folds. Now look [under the fold].'],
    ],
    bad: [
      ['Two gangs design the city together, in the road', '{news}. Two gangs were sharing out the city on a map. A border is simply an opportunity with a line round it.'],
      ['two gangs, one city. now count the pens', '“{news}.” Two gangs were drawing a border on a map. There were two pens. Somebody always brings [the pens].'],
    ],
  },
  'cheap-money': {
    good: [
      ['Money is now on sale at the roadside', '{news}. A man at some lights was selling banknotes, for less than they say on them. Money has never been better value.'],
      ['the banknote stall said “genuine-ish”', '“{news}.” A stall sold banknotes, marked “genuine-ish”. All money’s genuine-ish. He’s just the first to put it on a [sign].'],
    ],
    bad: [
      ['Passenger invests in homemade money', '{news}. A man at some lights was selling banknotes. The value of money may go down as well as out.'],
      ['look at the face on that fake banknote', '“{news}.” A man was selling banknotes off a stall. There’s always somebody’s face on them. Has anybody ever [met] one of them?'],
    ],
  },
};

export const FUTURE: Press = { city: 'Future City', titles: [OPTIMISED_TIMES, NULL_SIGNAL], covers: { ...FUTURE_EXCUSES, ...FUTURE_LOCAL, ...FUTURE_INSPECTIONS }, about: { ...ABOUT, ...FUTURE_CAST } };
