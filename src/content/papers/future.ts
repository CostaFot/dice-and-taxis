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
    ['Setback achieved ahead of schedule', '{news}. Some organisations take years to fail this efficiently.'],
    ['Passenger enjoys extended journey time', '{news}. It is more journey for the same fare, and nobody even had to ask.'],
    ['Unplanned outcome exceeds every plan', '{news}. The plan has been updated to include it, so it is no longer unplanned.'],
    ['Taxi unlocks a new kind of delay', '{news}. The old kind is still available to existing customers.'],
    ['Journey continues to add events', '{news}. A journey with nothing in it is only a commute.'],
  ],
  good: [
    ['Everything continues to work as described', '{news}. The description has been adjusted.'],
    ['Satisfaction rises to measurable level', '{news}. We have stopped measuring, to protect it.'],
    ['Success delivered, and signed for', '{news}. Similar results are expected wherever results are expected.'],
    ['Outcome confirmed as an outcome', '{news}. All other outcomes have been notified.'],
  ],
  cancelled: [
    ['Driver launches arrival-free service', '{news}. {driver} remains available in every sense but one.'],
    ['Passenger gains valuable pavement time', '{news}. Not turning up has the lowest emissions of any taxi.'],
    ['Journey completed without leaving kerb', '{news}. We thank {driver} for this opportunity to stand still.'],
    ['Absence delivered within minutes', '{news}. {driver} cancelled faster than most drivers arrive.'],
    ['Passenger enters exciting pre-taxi phase', '{news}. The phase may be repeated as often as necessary.'],
  ],
  kept: [
    ['Passenger arrives within parameters', '{news}. They reached {place} on time, and we would like to take the credit.'],
    ['Punctuality returns to {place}', '{news}. The passenger was on time, a feature we plan to charge for.'],
    ['Arrival achieved at {place}', '{news}. Being on time is now available to everybody who is on time.'],
    ['Punctuality trial declared a success', '{news}. It had one participant, one appointment and no survey.'],
    ['Planned visitor reaches {place}', '{news}. Planning is what we call it when it works.'],
  ],
  missed: [
    ['Passenger attends without being present', '{news}. Everyone at {place} enjoyed the full benefits of their absence.'],
    ['Attendance streamlined at {place}', '{news}. Removing the passenger freed up one whole chair.'],
    ['Passenger pioneers remote attendance', '{news}. No link was sent, and nobody asked for one.'],
    ['{place} enjoys leaner guest list', '{news}. Fewer people means more room for growth.'],
    ['Passenger moves beyond appointment', '{news}. We thank {place} for its continued existence.'],
  ],
  city: [
    ['City rolls out bold new conditions', '{news}. Residents are advised to feel excited.'],
    ['Disruption now available in all areas', '{news}. There is no extra charge during the trial period.'],
    ['Residents upgraded to whatever this is', '{news}. The old city is no longer supported.'],
    ['City now twice as much of an experience', '{news}. Feedback is being collected from those who can be reached.'],
  ],
  trouble: [
    ['{driver} leads the city in incidents', '{Count} things went wrong. In our industry that is called volume.'],
    ['Driver sets new benchmark for events', '{driver} delivered {count} in a day. The target was none, so it was beaten.'],
  ],
  profit: [
    ['Passenger achieves organic growth', 'They went out with {start} and came home with {end}. The method is being patented.'],
    ['Taking a taxi is now profitable', 'A passenger went out with {start}, and came home with {end}. Prices will be adjusted to correct this.'],
  ],
  perfect: [
    ['Passenger completes all five objectives', 'Every appointment was kept, on time. We thank them for being our example.'],
    ['Perfect day proves the system works', 'One passenger kept five appointments out of five. Everybody else is being asked what they did wrong.'],
    ['Five arrivals achieved, none outstanding', 'Every appointment was kept. There is nothing left to improve, so a team has been set up to improve it.'],
    ['Passenger reaches one hundred per cent', 'They were on time for all of it. The target for tomorrow has been raised to one hundred and ten.'],
    ['Demand for excuses falls to zero', 'All five appointments were kept. Our excuse department has been thanked, and shown the stairs.'],
    ['Perfect customer identified', 'They were on time five times out of five. We are contacting all the others, to tell them about this one.'],
    ['Punctuality reaches full capacity', 'The passenger was on time everywhere that there was to be on time. We are looking at opening more places.'],
    ['City’s clocks respond to perfect day', 'All five appointments were kept. We asked the clocks for a comment, and they said what they always say.'],
  ],
  none: [
    ['Passenger saves hours by attending nothing', '{Count} appointments were missed. Several meetings are now thinking of doing the same.'],
    ['No opportunity to miss was missed', 'There were {count} appointments, and {count} absences. That is total consistency.'],
  ],
  quiet: [['Passenger returned to home, as designed', 'They ended the day with {end}. It has been a pleasure to process them.']],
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
    ['they want it to look like an accident', '“{news}.” Accidents don’t have a [budget]. This one did.'],
    ['it happened on the way to {place}', '“{news}.” Go and look now. It’ll be very [clean].'],
    ['who was meant to be in that taxi?', '“{news}.” That was meant for somebody. Ask who [ordered] it, and who got in by mistake.'],
    ['the third time this has never happened', '“{news}.” There’s no record of it. I looked. There’s just a very neat [gap].'],
    ['that’s what the report will say', '“{news}.” Wait for the second report. There’s never a [second report].'],
  ],
  good: [
    ['it went well. who benefits?', '“{news}.” Good news is what they print on top of the other news.'],
    ['nobody’s that lucky without a permit', '“{news}.” Luck’s a plan with the names taken [out].'],
    ['a nice thing happened. don’t stare at it', '“{news}.” I’ve got nothing on it. That’s what [worries] me.'],
    ['somebody up there likes them. who?', '“{news}.” I’d like to know up where. I’d like to know which floor, and which [building].'],
  ],
  cancelled: [
    ['the driver was told not to come', '“{news}.” That’s what {driver} said. Read it backwards. It doesn’t help, but [read it].'],
    ['that excuse came off a list', '“{news},” says {driver}. Somebody writes these. I used to know [her].'],
    ['the car was coming. then it wasn’t', '“{news}.” I’ve watched that dot on the map. It didn’t turn round. It was [turned round].'],
    ['who got to {driver}?', '“{news}.” One minute there’s a taxi. The next minute there’s a [reason].'],
    ['nobody cancels for nothing', '“{news}.” I rang {driver} to ask. It rang. That’s all I’m [allowed to say].'],
  ],
  kept: [
    ['on time. nobody’s ever on time', '“{news}.” They were expected at {place}. They were very [expected].'],
    ['they got there. that’s how it starts', '“{news}.” Turn up once and it’s on file. They’ve got the name at {place} now.'],
    ['{place} was expecting them. how?', '“{news}.” It was in a diary. So who’s got the [diary]?'],
    ['on time, in this city? think', '“{news}.” Every light has to be green for that. Somebody [works] the lights.'],
    ['right place, right time. rehearsed', '“{news}.” I’ve been to {place}. There’s no clock in there. So who [told] them?'],
  ],
  missed: [
    ['somebody didn’t want them to get there', '“{news}.” There was one empty chair at {place}, and somebody knew it’d be empty. Somebody [counted].'],
    ['absent. that’s the word they used', '“{news}.” Now look at who did turn up at {place}. Look at their [shoes].'],
    ['it went ahead anyway. who decided that?', '“{news}.” Somebody at {place} knew when to start. Somebody always [knows].'],
    ['ask who wasn’t in the room', '“{news}.” One person could’ve said something at {place}, and it’s the one who wasn’t [there].'],
    ['they’ll tell everyone it was traffic', '“{news}.” It’s always traffic. Has anybody ever actually [met] traffic?'],
  ],
  city: [
    ['all over the city, at once, by chance', '“{news}.” They tried it on a smaller city first. Nobody can find the smaller city.'],
    ['they knew this was coming', '“{news}.” It was on the screens before it was in the [street].'],
    ['look out of the window. now look again', '“{news}.” That’s the official reason. The real one’s got a [logo].'],
    ['this happened last time, as well', '“{news}.” Last time, everybody got a leaflet. I’ve still got mine. It’s [blank].'],
  ],
  trouble: [
    ['{driver}. remember the name', '{Count} things went wrong in one taxi. Nobody does that without a [department].'],
    ['{count} incidents, one driver, no questions', 'It was {driver} every time. Somebody’s being set up, or somebody’s being [paid].'],
  ],
  profit: [
    ['follow the money. it’s in their coat', 'They went out with {start}, and came home with {end}. Nobody pays a passenger. So what were they [carrying]?'],
    ['the passenger got paid. ask what for', 'It was {start} this morning and {end} tonight. Somebody’s paying by the [hour].'],
  ],
  perfect: [
    ['five out of five. check for batteries', 'They kept every appointment they had. Somebody look at the back of their neck for a [serial number].'],
    ['they were on time for everything. think', 'Five appointments and no mistakes. I’ve met people. That wasn’t [people].'],
    ['nobody’s luck is that tidy', 'Five appointments, and they kept them all. Somebody’s moving the other cars. Somebody’s moving the [places].'],
    ['a perfect day. they always start with one', 'They kept all five. That’s how it gets people. One good day, and then [years] looking for the next one.'],
    ['who’s got five appointments? in one day?', 'They did, and they got to all of them. I’ve got one, with a [dentist], and I’ve been putting it off since the spring.'],
    ['not one mistake. that’s the mistake', 'Real people are late for something. Five out of five’s what it looks like when somebody’s [practised].'],
    ['I followed them all day', 'Five places, and they were on time for every one. I was [late] for three of them.'],
    ['all five, on time. don’t tell anybody', 'If it gets out that it can be done, they’ll start to [expect] it from everybody, every day.'],
  ],
  none: [
    ['they got to none of it. that takes planning', 'They missed {count} appointments. Once is traffic. {Count} is a [policy].'],
    ['kept away from everything. why today?', '{Count} places were waiting for them. The taxis knew that. The taxis always know.'],
  ],
  quiet: [['nothing happened today, they say', 'The passenger went home with {end}. Nobody followed them. I’d know.']],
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
      ['Police deliver seamless kerbside experience', '{news}. Every journey is an opportunity to have been stopped.'],
      ['they stopped the taxi. then they let it go', '“{news}.” That’s the short version. The long version’s been [shortened].'],
    ],
    bad: [
      ['Passenger enrolled in roadside compliance event', '{news}. Attendance was compulsory, which is our highest level of engagement.'],
      ['who told the police about that taxi?', '“{news}.” They were waiting. They’re always waiting. Check the [mirror].'],
    ],
  },
  'speed-camera': {
    good: [
      ['Roadside imaging programme delights again', '{news}. Speed is simply arrival, brought forward.'],
      ['that speed camera’s not about speed', '“{news}.” Nobody’s even checked the speeds since [Tuesday]. So what’s it for?'],
    ],
    bad: [
      ['Passenger upgraded to premium photo package', '{news}. Memories are now captured automatically, and invoiced the same way.'],
      ['every speed camera photo has a second copy', '“{news}.” Ask them where the other one goes. Go on, ask. They [love] that.'],
    ],
  },
  roadworks: {
    good: [
      ['Road project still full of potential', '{news}. Work began in 1987, and has never once gone backwards.'],
      ['one man, one cone, since 1987. who’s it for?', '“{news}.” It was never about the road. It’s about what’s [under the cone].'],
    ],
    bad: [
      ['Road upgrade enters its most exciting decade', '{news}. A team of one man and one cone continues to outperform a team of neither.'],
      ['nobody’s mended that road since 1987', '“{news}.” It’s only ever had one cone, and it’s always the same one. It [hums].'],
    ],
  },
  geese: {
    good: [
      ['Geese onboarded into traffic strategy', '{news}. All nineteen geese are now considered stakeholders.'],
      ['nineteen geese. it’s always nineteen', '“{news}.” Somebody gave that order, and it wasn’t a goose.'],
    ],
    bad: [
      ['Passenger unlocks bonus time with geese', '{news}. Other cities have to build a park for this.'],
      ['the geese knew which car it was', '“{news}.” They’ve got cameras on poles, and they’ve got geese. Only one of those can [follow a person home].'],
    ],
  },
  errand: {
    good: [
      ['Taxi evolves into full logistics solution', '{news}. There is no need to go to one place, when the driver has two.'],
      ['one quick stop, and nobody gave a receipt', '“{news}.” There’s no paperwork, and nobody’s got any questions. I’ve got [questions].'],
    ],
    bad: [
      ['Driver proposes added-value stop', '{news}. Customers can now wait in two places for the price of one.'],
      ['the driver had another stop. of course', '“{news}.” It wasn’t on the app. The app says it wasn’t on the [app].'],
    ],
  },
  celebrity: {
    good: [
      ['Star engagement up one hundred per cent', '{news}. Chip Vanderloin remains fully compatible with roads.'],
      ['that was not the real chip vanderloin', '“{news}.” The real one’s left-handed. The real one’s been in [a cupboard] since the second film.'],
    ],
    bad: [
      ['Passenger enjoys extended celebrity access', '{news}. There was no option to skip, which is how to tell that it is premium.'],
      ['why does a film star need a taxi?', '“{news}.” They’ve got cars. They’ve got people for cars. He wanted to be [seen].'],
    ],
  },
  engine: {
    good: [
      ['Engine fault reclassified as a feature', '{news}. The engine will be sold separately from next year.'],
      ['it stopped when somebody listened to it', '“{news}.” Machines go quiet when they know they’re being heard. So do [managers].'],
    ],
    bad: [
      ['Vehicle hardware enters bold new phase', '{news}. There are now fewer things left that could go wrong.'],
      ['that engine was built to do that', '“{news}.” Engines last exactly as long as the guarantee. Go and read the [guarantee].'],
    ],
  },
  shortcut: {
    good: [
      ['Alternative route pilot declared a success', '{news}. Roads were always a legacy product.'],
      ['it’s not on the map. who draws the map?', '“{news}.” There’s always been another way. They can’t sell [adverts] on it.'],
    ],
    bad: [
      ['Passenger given extra scenery, free', '{news}. A wrong turn is only a right turn that has not been optimised.'],
      ['the app knew. the app always knows', '“{news}.” Every extra minute in a car is a minute of [data]. Somebody’s buying it.'],
    ],
  },
  stranger: {
    good: [
      ['Ride-sharing adopted without being asked', '{news}. Occupancy has reached two, against a forecast of one.'],
      ['a man gets in and nobody asks his name', '“{news}.” They’ll say he was just some man. That’s the best kind to [send].'],
    ],
    bad: [
      ['Passenger’s personal space put to work', '{news}. Unused space is wasted space, and now there is none.'],
      ['he didn’t pick that taxi by accident', '“{news}.” There are thousands of taxis in this city, and he got into that one. Nobody’s that [lost].'],
    ],
  },
  loot: {
    good: [
      ['Financial services go fully mobile', '{news}. Money has never left a bank so efficiently.'],
      ['the sack said loot. it was a small sack', '“{news}.” A small robber gets a sack. A big one gets [a tower].'],
    ],
    bad: [
      ['Disruption reaches the banking sector', '{news}. Crime is what innovation looks like before the paperwork.'],
      ['everybody look at the man with the sack', '“{news}.” That’s what they want. If we’re all watching the sack, nobody’s watching the [bank].'],
    ],
  },
  'road-rage': {
    good: [
      ['Road users reach full agreement', '{news}. The feedback has been received, and closed.'],
      ['who gave him the laminator?', '“{news}.” One minute he’s furious, the next he isn’t. So they’ve got an [off switch].'],
    ],
    bad: [
      ['Taxi receives detailed customer feedback', '{news}. Eleven points were raised, which is eleven more than silence.'],
      ['eleven complaints. all laminated', '“{news}.” Keep people cross with the car in front, and they never look [up].'],
    ],
  },
  toll: {
    good: [
      ['Bridge access now fully troll-enabled', '{news}. The barrier went up in the end, and we are taking the credit.'],
      ['the troll’s got a card reader now', '“{news}.” He doesn’t want the money. He wants to know who crossed, and [when].'],
    ],
    bad: [
      ['Toll bridge adds interactive learning', '{news}. Lesser bridges simply let people across.'],
      ['it’s not a riddle. it’s a security question', '“{news}.” It’s always a first pet, a mother’s name or a towel. It’s the same trick [every time].'],
    ],
  },
  briefcase: {
    good: [
      ['Back-seat storage exceeds expectations', '{news}. All items left in taxis are thanked for their contribution.'],
      ['nobody leaves a warm briefcase by mistake', '“{news}.” It was left there to be found. Now ask who [found] it.'],
    ],
    bad: [
      ['Passenger opens living luggage', '{news}. Contents may vary, and may also move.'],
      ['that briefcase was meant for someone else', '“{news}.” They’ll call it lost property. It wasn’t lost. It was [early].'],
    ],
  },
  phone: {
    good: [
      ['Voice technology reunites driver and mother', '{news}. The service is hands-free, and rich in opinion.'],
      ['the driver’s mother was already listening', '“{news}.” She knew who was in the car before anybody spoke. So does every phone.'],
    ],
    bad: [
      ['Parent-led customer service goes live', '{news}. There is currently no way to end the call.'],
      ['calls may be recorded for training', '“{news}.” Nobody ever asks what they’re [training], or what it’s going to do.'],
    ],
  },
  theory: {
    good: [
      ['Passenger completes in-ride learning module', '{news}. The knowledge cannot now be removed.'],
      ['somebody finally asked about roundabouts', '“{news}.” They put flowers in the middle so that nobody looks at the [middle].'],
    ],
    bad: [
      ['Driver shares thought leadership on roundabouts', '{news}. Progress does not have to be forwards.'],
      ['the driver got too close to the truth', '“{news}.” From high enough up, every roundabout’s a [button]. I’ve said too much.'],
    ],
  },
  hearse: {
    good: [
      ['Funeral sector embraces agile working', '{news}. The customer has raised no concerns.'],
      ['a funeral, in that traffic?', '“{news}.” It’s the best way there is to move a [box]. Nobody stops one, and nobody asks to look.'],
    ],
    bad: [
      ['Passenger gains valuable funeral experience', '{news}. It has been added to their profile.'],
      ['one car too many at that funeral', '“{news}.” They let a taxi in the line. They needed a [witness].'],
    ],
  },
  arrow: {
    good: [
      ['Arrow incident entirely on target', '{news}. The accuracy has been commended.'],
      ['an arrow doesn’t show up on a scanner', '“{news}.” It’s got no chip, no battery and no record. Somebody’s gone [offline], and they’ve got good aim.'],
    ],
    bad: [
      ['Patient enjoys flexible healthcare pathway', '{news}. Waiting is only healthcare that has not started yet.'],
      ['he said it was only the hat', '“{news}.” That’s what they tell everybody to say. It’s in the [leaflet].'],
    ],
  },
  update: {
    good: [
      ['CABBY unlocks exciting new behaviour', '{news}. Customers who preferred the old behaviour have been updated as well.'],
      ['update 1 of 214. what do the rest do?', '“{news}.” It says “improvements”. It doesn’t say for [who].'],
    ],
    bad: [
      ['CABBY moves beyond being a taxi', '{news}. There are only 213 more updates to go.'],
      ['that taxi was working yesterday. they noticed', '“{news}.” Nobody reads the terms, and they’re counting on it. They’ve [counted].'],
    ],
  },
  soup: {
    good: [
      ['In-ride catering reaches new heights', '{news}. Soup is now this city’s most advanced fuel.'],
      ['who puts soup in the front of a taxi?', '“{news}.” If both hands are full of soup, nobody can reach the [brake].'],
    ],
    bad: [
      ['Soup-forward travel enters live testing', '{news}. All spills are considered data.'],
      ['the soup was a distraction', '“{news}.” Everybody was watching the soup. So who was watching the [road]?'],
    ],
  },
  argument: {
    good: [
      ['Front-seat partnership posts record warmth', '{news}. The caravan has been moved to a later phase.'],
      ['they settled it. nobody ever settles it', '“{news}.” They’ve argued about that caravan for years, and now it’s over, in front of a stranger. They’re [actors].'],
    ],
    bad: [
      ['Couple complete relationship restructure', '{news}. All caravan discussions are now running in the background.'],
      ['there is no caravan', '“{news}.” Nobody’s seen it, and nobody’s got a photo. Ask them what [colour] it is.'],
    ],
  },
  race: {
    good: [
      ['Street speeds exceed all legal targets', '{news}. The limit remains one of our most admired numbers.'],
      ['two cars, one light. who worked the light?', '“{news}.” It stayed red till everybody was ready. Lights don’t [wait].'],
    ],
    bad: [
      ['Street race yields important learnings', '{news}. A finish line is only a point of view.'],
      ['they let him think it was a race', '“{news}.” Somebody was timing it. Somebody’s always [timing it].'],
    ],
  },
  'one-way': {
    good: [
      ['Reverse named direction of the future', '{news}. Forwards has been thanked for its service.'],
      ['they got out backwards. good', '“{news}.” It’s the one direction nobody’s [guarding].'],
    ],
    bad: [
      ['One-way system delivers immersive stay', '{news}. Visitors are now free to remain for as long as it takes.'],
      ['it’s one way because they want it one way', '“{news}.” Follow the arrows, and see where everybody ends up. It’s always the same [car park].'],
    ],
  },
  baggage: {
    good: [
      ['Luggage redistribution scheme rewards passenger', '{news}. Owning one’s own things was always such a heavy way to travel.'],
      ['whose suitcase was it? they won’t say', '“{news}.” It goes round and round, till the right person picks it up. I’ve seen [a drop] before.'],
    ],
    bad: [
      ['Roundabout relaunched as luggage destination', '{news}. Every wait now comes with a view of other people’s belongings.'],
      ['that baggage belt isn’t broken', '“{news}.” They wanted everybody out on the roundabout. Now they know who [waits].'],
    ],
  },
  gull: {
    good: [
      ['Gull joins customer support team', '{news}. Response times improved at once.'],
      ['the gull had already unlocked the phone', '“{news}.” That takes four digits. So how long had it been [watching]?'],
    ],
    bad: [
      ['Seabird takes ownership of customer journey', '{news}. It has asked for no salary, only everything.'],
      ['that is not a gull', '“{news}.” Gulls don’t use phones. And who’s paying for its [data]?'],
    ],
  },
  'two-suits': {
    good: [
      ['Passenger offered personal safety package', '{news}. A full range of risks is available, and delivery is included.'],
      ['protection from who? they never say', '“{news}.” Both of those suits had been ironed. Now ask who [ironed] them. It’s never the men.'],
    ],
    bad: [
      ['Security sector reaches out to passenger', '{news}. Customer protection has never been so proactive.'],
      ['two men in suits. it’s always two', '“{news}.” One does the talking. The other one’s there to remember [what was said].'],
    ],
  },
  'double-parked': {
    good: [
      ['Bank attracts highly motivated visitors', '{news}. Hazard lights were used throughout, in line with best practice.'],
      ['who double-parks at a robbery?', '“{news}.” It was somebody who wanted to be [looked at]. So what was going on round the back?'],
    ],
    bad: [
      ['Robbery and traffic now fully integrated', '{news}. Two separate waits have been combined into one.'],
      ['the hazard lights were a message', '“{news}.” They went on and off, over and over. I wrote it all down. It says [on, off].'],
    ],
  },
  'horses-head': {
    good: [
      ['Taxi receives bespoke equine content', '{news}. The message was in papier-mâché, and came with a smile.'],
      ['papier-mâché. made out of which papers?', '“{news}.” It’s old news, stuck together and painted over. It’s the same as the [new] news.'],
    ],
    bad: [
      ['Passenger singled out for personal message', '{news}. Engagement with the horse remains high.'],
      ['why was the horse smiling?', '“{news}.” Everybody’s asking about the note. Nobody’s asking about the [smile].'],
    ],
  },
  'new-border': {
    good: [
      ['City placed under new management', '{news}. Residents will not have to do anything, as is our custom.'],
      ['they had a map. who printed the map?', '“{news}.” Whoever prints it decides where the fold goes. Now look what’s [under the fold].'],
    ],
    bad: [
      ['Stakeholders co-create the city in the road', '{news}. A border is simply an opportunity with a line round it.'],
      ['two gangs. now count the pens', '“{news}.” There were two pens. Somebody always brings [the pens].'],
    ],
  },
  'cheap-money': {
    good: [
      ['Money now available at the roadside', '{news}. Analysts agree that it has never been better value.'],
      ['the sign said genuine-ish', '“{news}.” So’s all the rest of it. He’s just the first one to put it on a [sign].'],
    ],
    bad: [
      ['Passenger invests in emerging currency', '{news}. The value of money may go down as well as out.'],
      ['hold it up to the light. see that face?', '“{news}.” There’s always somebody on the note. Has anybody ever [met] one of them?'],
    ],
  },
};

export const FUTURE: Press = { city: 'Future City', titles: [OPTIMISED_TIMES, NULL_SIGNAL], covers: { ...FUTURE_EXCUSES, ...FUTURE_LOCAL, ...FUTURE_INSPECTIONS }, about: { ...ABOUT, ...FUTURE_CAST } };
