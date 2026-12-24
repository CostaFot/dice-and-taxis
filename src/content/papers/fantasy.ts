import type { About, Press, Title } from '../../game/edition.ts';
import { FANTASY_CAST, FANTASY_EXCUSES } from './cast/fantasy.ts';
import { FANTASY_LOCAL } from './local/fantasy.ts';
import { FANTASY_INSPECTIONS } from './inspector.ts';

/** Marnie went to see for herself, and came back with a different question. */
const BENT_QUILL: Title = {
  id: 'bentQuill',
  name: 'The Bent Quill',
  slogan: 'Reporting what we think happened.',
  by: { name: 'Marnie Thistle', role: 'Special correspondent' },
  likes: { strange: 6, trait: 5, good: 3, bad: 3, disaster: 4, brilliant: 4, city: 3, kept: 3, missed: 3, perfect: 5, none: 5, trouble: 4, profit: 4, cancelled: 3 },
  bad: [
    ['Something happened, and then it was over', '{news}. Historians will say that it was bound to, but they always wait until afterwards.'],
    ['Taxi does not go as expected', '{news}. A taxi is a small room that is trying to leave.'],
    ['Accident happens on purpose', '{news}. Things go wrong so that people can tell when they are going right.'],
    ['Bad luck found on the way to {place}', '{news}. Luck is invisible, which is how it gets in.'],
    ['It was fine, and then it was this', '{news}. Between the two there was a gap, and nobody was watching the gap.'],
  ],
  good: [
    ['Thing goes right, and nobody is ready', '{news}. There is no word for this in the old language, because it never came up.'],
    ['Taxi briefly a good idea', '{news}. It is believed to have been the wheels.'],
    ['Everybody pleased, for some reason', '{news}. Happiness was invented quite late, and parts of the city are still waiting for it.'],
    ['Nothing wrong, say people near it', '{news}. That is also what people said about the volcano.'],
  ],
  cancelled: [
    ['Taxi does not arrive, in great detail', '{news}. {driver} was not there, and could be seen not being there from some way off.'],
    ['Driver finds new way of not coming', '{news}. That was {driver}. Not coming is our oldest form of transport.'],
    ['Taxi stops coming, having started', '{news}. {driver} was on the way, and then was not. The way is still there.'],
    ['Passenger stands next to no taxi', '{news}. It is hard to say how long a taxi has not been there, as nobody sees it start.'],
    ['Reason given for nothing happening', '{news}. That was from {driver}. Most things that do not happen never get a reason.'],
  ],
  kept: [
    ['Person goes to place, and is there', '{news}. The passenger said that they would be at {place}, and then they were. It is almost magic.'],
    ['Passenger arrives when it was the time', '{news}. Time was invented so that everybody could be at {place} at once.'],
    ['Journey ends at end', '{news}. It could have stopped anywhere, and it chose {place}.'],
    ['Passenger and clock agree for once', '{news}. The clock at {place} was already there, so it had an advantage.'],
    ['Somebody turns up, and it is them', '{news}. They were at {place} in person, which is thought to be the best way.'],
  ],
  missed: [
    ['Passenger elsewhere at important moment', '{news}. Everybody is somewhere else, if they are not at {place}.'],
    ['Nobody there, and everybody notices', '{news}. The passenger was absent from {place}. “Absent” is Latin for “not that one”.'],
    ['Gap in the shape of a passenger', '{news}. It was at {place}, roughly where the passenger would have gone.'],
    ['Thing happens without person', '{news}. If nobody had told {place} about time, it could have waited.'],
    ['Later turns out to be too late', '{news}. Nobody knows who decides when things start, but they had not asked the taxi.'],
  ],
  city: [
    ['City has something the matter with it', '{news}. It has been like this since records began, and nobody can remember who began them.'],
    ['It was like that all day', '{news}. In olden times people would have blamed a dragon. We have a council.'],
    ['Something in the air, and also the road', '{news}. Experts say that it will stop when it has finished.'],
    ['City slightly different from yesterday', '{news}. Everything begins like this, with somebody at a window saying “Oh”.'],
  ],
  trouble: [
    ['{driver} seen near a number of events', '{Count} things went wrong, and {driver} was at every one. Some people are just popular.'],
    ['Bad things found close to {driver}', '{Count} things went wrong round the same driver. It could be a curse, or it could be the steering.'],
  ],
  profit: [
    ['Passenger has more money than before', 'They had {start}, and then they had {end}. This is called economics, and nobody saw it happen.'],
    ['Money found to have had young', 'The passenger went out with {start}, and came home with {end}. It is best not to ask money where it has been.'],
  ],
  perfect: [
    ['Passenger does everything, and in order', 'They had five appointments, and went to five. A wizard has been asked to look into it.'],
    ['Person not late, all day', 'They were on time five times in a row. Once is a clock, and five is a prophecy.'],
    ['Five appointments end with somebody in them', 'The passenger went to them all. An appointment is a small box made of time, and they were the right size for it.'],
    ['Every appointment is kept, nobody says where', 'We asked where all five are being kept, and were told that it is not that sort of keeping.'],
    ['Passenger is early enough to be on time', 'They managed it five times. Being on time is when nobody says anything about it, so we are sorry to bring it up.'],
    ['Day found to have no holes in it', 'The passenger was where they said, all five times. A day like that would hold water. What do people put in theirs?'],
    ['Passenger does five things out of five', 'They went to every appointment they had. It would have been harder with a bigger number.'],
    ['Passenger and time seen together all day', 'They were at five places, and it was there each time. They looked happy. Has anybody told the moon?'],
  ],
  none: [
    ['Passenger visits none of the places', 'They had {count} appointments, and were not at any of them. It is hard to say which one they were not at most.'],
    ['Day takes place without passenger', '{Count} places were ready for them. The places are fine. A place cannot be late.'],
  ],
  quiet: [['Passenger goes home', 'They had {end}, and the same head as this morning. A hero is somebody who does that with a sword.']],
  marks: [
    'Is a road just a very long door?',
    'If a wheel only goes round, how does it get anywhere?',
    'What was late, before there were clocks?',
    'Do horses know about taxis?',
    'Who drives the driver home?',
    'Which came first, the journey or the being late for it?',
  ],
};

/** Barnaby has been disappointed in this city since 1388. */
const ROYAL_CHRONICLE: Title = {
  id: 'royalChronicle',
  name: 'The Royal Chronicle',
  slogan: 'Preserving the record, properly.',
  by: { name: 'Barnaby Scribble', role: 'Editor' },
  likes: { kept: 4, missed: 5, cancelled: 4, disaster: 4, perfect: 6, none: 5, trouble: 5, bad: 3, strange: 4, profit: 4, city: 3, brilliant: 3, good: 2, trait: 3 },
  bad: [
    ['An incident, of the modern kind', '{news}. This city once went a hundred and four years without one. We were asleep for some of it.'],
    ['A regrettable scene upon the road', '{news}. It was on the way to {place}, a road laid for processions. The road has not been consulted.'],
    ['The decline of the city continues', '{news}. We first reported the decline in 1411, and have been right ever since.'],
    ['The founders look away', '{news}. Their statues all face the other direction, and we begin to see why.'],
    ['A matter we had hoped not to print', '{news}. We have put it on the front, as a punishment.'],
  ],
  good: [
    ['A matter ends with unexpected dignity', '{news}. We had written a stern column, and have had to put it back in the drawer.'],
    ['No cause for complaint, we regret to say', '{news}. We have been looking for one since this morning.'],
    ['An event is conducted almost correctly', '{news}. There ought to have been a trumpet.'],
    ['A satisfactory matter, on a small scale', '{news}. There will be no statue. There may be a stool.'],
  ],
  cancelled: [
    ['A driver sends excuses, unsealed', '{news}. {driver} did not come. There was no wax, no ribbon and no shame.'],
    ['The carriage does not attend', '{news}. That was all {driver} had to say. The third Duke once declined a picnic in nine volumes.'],
    ['{driver} is struck from the record', '{news}. We have used the thin pen, as a mark of contempt.'],
    ['The passenger waits, as at the siege', '{news}. At the siege, at least, somebody came.'],
    ['A promise, and what became of it', '{news}. A coachman’s word once outlived the coachman. This one did not outlive the street.'],
  ],
  kept: [
    ['The passenger is punctual, as was once usual', '{news}. They were at {place} at the hour appointed. In our day this was not news.'],
    ['An appointment is kept, and written down', '{news}. It was at {place}, and on time. We had to go and find the book.'],
    ['The passenger is received at {place}', '{news}. They came at the proper hour, and we have nothing to add. It is a terrible feeling.'],
    ['A small victory for the clock', '{news}. The clock tower was put up so that this would happen. It has taken three hundred years.'],
    ['Manners are observed at {place}', '{news}. They were on time, and made no speech about it. We have written one.'],
  ],
  missed: [
    ['An absence is recorded at {place}', '{news}. The passenger was expected at the hour appointed. The hour, at least, came.'],
    ['The passenger does not appear', '{news}. The last person to miss {place} so thoroughly has a plaque there.'],
    ['An empty chair, correctly placed', '{news}. The chair at {place} did everything that was asked of it.'],
    ['The hour passes, unaccompanied', '{news}. The bells at {place} were quite clear. We have been to see the bells.'],
    ['The seat of dishonour', '{news}. A place was kept at {place}. It will be kept now as a warning.'],
  ],
  city: [
    ['The city endures another day of it', '{news}. It has survived two sieges and a musical. It will survive this.'],
    ['A state of affairs is declared', '{news}. The bells were rung for it, though not by anybody who knew how.'],
    ['The almanac did not mention this', '{news}. We have spoken to the almanac.'],
    ['The city is not itself', '{news}. It has not been itself since the second Duke moved the river.'],
  ],
  trouble: [
    ['On the conduct of {driver}', 'There were {count} separate incidents. The stocks are in good repair. We merely mention it.'],
    ['{driver} enters the record {count} times', 'We have had to sharpen the quill. The worst duke this city ever had only managed one.'],
  ],
  profit: [
    ['The passenger returns enriched', 'They set out with {start} and came home with {end}. It is the newest money we have ever reported.'],
    ['A fortune is made, by today’s standards', 'The passenger had {start} in the morning, and {end} by night. The first Duke did the same, but with an army.'],
  ],
  perfect: [
    ['Five appointments kept, as people used to', 'Every one of them was on time. We have not had to set that sentence since the old king.'],
    ['The passenger does not disgrace us', 'They were punctual five times in a single day. A small bell will be rung.'],
    ['A whole day without an apology', 'The passenger was punctual five times. The last to manage it was Queen Ottoline, in 1374, and she had a horse.'],
    ['We find nothing to correct', 'Five appointments were kept, and all on time. We read the report four times, and had to sit down.'],
    ['The trumpeter is sent for', 'Every appointment was kept. That calls for a fanfare, and in 1488 it got one. We are looking for the trumpet.'],
    ['The passenger’s word is good five times', 'They gave their word at breakfast, and it had not gone off by supper. Words were better made in our day, but this one held.'],
    ['Punctuality is seen again in the city', 'We thought that it had died out in 1703. It has been reported at five addresses, and should not be startled.'],
    ['Nobody is kept waiting, or thanks us', 'All five appointments were kept. We have been asking for this since 1211, and should have liked a card.'],
  ],
  none: [
    ['{Count} absences in a single day', 'The passenger did not keep one appointment. The record had been held by a ghost.'],
    ['The passenger is nowhere received', 'They were expected in {count} places. In our day people were also late, but they were late in person.'],
  ],
  quiet: [['The passenger retires for the evening', 'They had {end}, and went home without a procession. There used to be a procession.']],
  marks: [
    'Correction: the old king was not old. He was tired.',
    'Correction: on page four, for “heroic”, read “wet”.',
    'Correction: the siege lasted nine days, not ten. The tenth was a Sunday.',
    'Correction: the first Duke was in fact the second. The first was a horse.',
    'Correction: we called the bridge “ancient”. It is merely neglected.',
    'Correction: this newspaper was founded in 1388, not 1389. We regret the year.',
    'Correction: there was no dragon. There was a very unpleasant lizard.',
  ],
};

/** The same as in the future: when it goes well and when it doesn’t, Marnie first, then Barnaby. */
const ABOUT: About = {
  'pulled-over': {
    good: [
      ['Law stops taxi, to see what it is', '{news}. The police are a kind of knight, except that they write it down.', 'The law has a long arm, but where is the rest of it?'],
      ['A carriage is halted, and released', '{news}. It was done with a lantern, and a noise by mouth. The second Duke had a trumpet.'],
    ],
    bad: [
      ['Taxi questioned for being a taxi', '{news}. Anything can be against the law, if enough people have stopped to look at it.', 'The law has a long arm, but where is the rest of it?'],
      ['The law detains a carriage, without ceremony', '{news}. It was formerly done with a proclamation, and a cushion.'],
    ],
  },
  'speed-camera': {
    good: [
      ['Box beside road does small lightning', '{news}. It is thought to be a very young storm.', 'Where does a flash go, when it has finished?'],
      ['A likeness is attempted from the roadside', '{news}. Portraits in this city were once sat for, and took a month.'],
    ],
    bad: [
      ['Roadside box paints passenger very quickly', '{news}. It used to take an artist weeks to do that, and everybody had to bring lunch.', 'Where does a flash go, when it has finished?'],
      ['A portrait is taken, without oils or permission', '{news}. The sixth Duke sat eleven weeks for his, and had to be told when it was over.'],
    ],
  },
  roadworks: {
    good: [
      ['Road still being invented', '{news}. It was begun in 1342, so it is one of the newer ones.', 'If it is a road, why does it need work?'],
      ['Progress upon the road, such as it is', '{news}. The city wall took nine years. We draw no comparison, but it was nine years.'],
    ],
    bad: [
      ['Cone protects road from being finished', '{news}. Nobody knows what a cone is for, but it has never lost.', 'If it is a road, why does it need work?'],
      ['The road is under repair, as it was in 1342', '{news}. The cathedral was finished sooner, and that fell down twice.'],
    ],
  },
  geese: {
    good: [
      ['Nineteen geese come to a view on a road', '{news}. A goose is a duck that has been promoted.', 'Do geese know that they are several?'],
      ['Geese conduct themselves correctly, for once', '{news}. They have had the right of way since the Goose Charter. It is time that somebody read it.'],
    ],
    bad: [
      ['Geese will not say what they want', '{news}. There are nineteen of them. It is thought that twenty would be showing off.', 'Do geese know that they are several?'],
      ['A disgraceful scene, with geese in it', '{news}. By ancient custom there ought to be twelve, and a chaplain.'],
    ],
  },
  errand: {
    good: [
      ['Taxi goes somewhere on the way to somewhere', '{news}. An errand is a journey that is too shy to say so.', 'If it is on the way, who put the way there?'],
      ['A small errand is got through', '{news}. It was done quickly, and with no procession at all. We mention it with sadness.'],
    ],
    bad: [
      ['Driver mentions one quick thing', '{news}. Nobody has ever seen a quick thing. Either they are too fast, or there are none.', 'If it is on the way, who put the way there?'],
      ['The driver’s own affairs intrude', '{news}. A coachman of the old school had no affairs. He had a hat.'],
    ],
  },
  celebrity: {
    good: [
      ['Famous man seen at his real size', '{news}. He is normally much bigger, and made of light.', 'Where do actors go when they are being themselves?'],
      ['An actor is noticed in the street', '{news}. Actors were formerly required to live outside the walls, and wave from there.'],
    ],
    bad: [
      ['Taxi found to have actor in it', '{news}. Acting is like lying, except that people buy a ticket.', 'Where do actors go when they are being themselves?'],
      ['An actor is permitted to continue', '{news}. There was a law against it until 1612, and the evenings were very pleasant.'],
    ],
  },
  engine: {
    good: [
      ['Noise in front of taxi goes back to sleep', '{news}. An engine is a small fire that has been told it is important.', 'Which part of a cart is the going part?'],
      ['The machinery recovers its composure', '{news}. A horse also makes noises, but a horse means them.'],
    ],
    bad: [
      ['Taxi comes apart to show how it works', '{news}. It turns out that the middle had been doing most of it.', 'Which part of a cart is the going part?'],
      ['The machinery fails, as we said it would', '{news}. This newspaper has opposed the wheel since it was first proposed.'],
    ],
  },
  shortcut: {
    good: [
      ['Another road found beside the first one', '{news}. A shortcut is an ordinary road that somebody is proud of.', 'If a field is not a road, why did it let them in?'],
      ['A road not known to this newspaper', '{news}. The road does not appear upon any map that we have approved.'],
    ],
    bad: [
      ['Taxi sees more of the world than it meant to', '{news}. Maps only say where things are. They have never said whether to go there.', 'If a field is not a road, why did it let them in?'],
      ['The proper road was available throughout', '{news}. The proper road has been there for eight hundred years. It has a statue.'],
    ],
  },
  stranger: {
    good: [
      ['Man in crown gets in, with false moustache', '{news}. Nobody knew who he was, because of the moustache. The crown may have been a hat.', 'If the king is in disguise, who is being the king?'],
      ['A gentleman travels in disguise, and a crown', '{news}. He wore a false moustache. We knew him at once, and have been asked to say that we did not.'],
    ],
    bad: [
      ['Man in false moustache sits next to passenger', '{news}. A moustache is a small hat for the mouth. His was not his.', 'If the king is in disguise, who is being the king?'],
      ['A person of rank rides with the public', '{news}. The old king also went about in disguise, as himself, and nobody noticed.'],
    ],
  },
  loot: {
    good: [
      ['Man with sack explains the economy', '{news}. Money goes from a bank to a person. It is called finance, unless he is running.', 'If money is safe in a bank, why does it keep leaving?'],
      ['Standards slip among robbers', '{news}. The highwaymen of this city left a card, and were asked back.'],
    ],
    bad: [
      ['Robbery goes wrong by carrying on', '{news}. Stealing is against the law, because otherwise there would be a queue.', 'If money is safe in a bank, why does it keep leaving?'],
      ['A robbery, poorly done', '{news}. We remember when it was a trade, with a guild, and a dinner.'],
    ],
  },
  'road-rage': {
    good: [
      ['Angry man runs out of angry', '{news}. Anger is kept in the neck, and there is only room for so much.', 'Why is it called road rage, when the road is so calm?'],
      ['A quarrel is abandoned without a duel', '{news}. The forms were available. Nobody asked for the forms.'],
    ],
    bad: [
      ['Man reads taxi a list of its faults', '{news}. He had it laminated, which is how they used to keep knights dry.', 'Why is it called road rage, when the road is so calm?'],
      ['A grievance is read aloud in the road', '{news}. He had at least brought a list. Eleven points is the correct number.'],
    ],
  },
  toll: {
    good: [
      ['Bridge found to have troll on it', '{news}. The bridge came first, and the troll was added to give it a point.', 'What did trolls do before there were bridges? Swim?'],
      ['The bridge is crossed, and the troll observed', '{news}. The post is hereditary. The vest is not, and we have written in about the vest.'],
    ],
    bad: [
      ['Troll wins at words', '{news}. A riddle is a question that already knows, and is being like that about it.', 'What did trolls do before there were bridges? Swim?'],
      ['The riddle is upheld', '{news}. The answer has not changed since the bridge was built. Nor, we regret, have the guesses.'],
    ],
  },
  briefcase: {
    good: [
      ['Small box found to have had plans', '{news}. A briefcase is what becomes of a treasure chest if it stays on at school.', 'Is a box still shut, if nobody wants to know?'],
      ['An item is found in a carriage', '{news}. Under the Act of 1388 it belongs to the Crown, the finder or the horse.'],
    ],
    bad: [
      ['Passenger opens box, learns about boxes', '{news}. The same thing happened in ancient times, and nobody learned anything then either.', 'Is a box still shut, if nobody wants to know?'],
      ['A case is opened that was none of theirs', '{news}. Curiosity was against the law until quite recently. Everybody was much happier.'],
    ],
  },
  phone: {
    good: [
      ['Driver’s mother discovered in small box', '{news}. She seemed quite comfortable, and did not ask to be let out.', 'Who was the first mother, and who rang her?'],
      ['A mother is consulted from a distance', '{news}. We used to send a messenger, and he was allowed to sit down afterwards.'],
    ],
    bad: [
      ['Voice with no body gives instructions', '{news}. In the old days it would have been a prophecy. It was the driver’s mum.', 'Who was the first mother, and who rang her?'],
      ['A mother’s word is final, we can confirm', '{news}. It has been so since the first Duke, whose mother is on the coins.'],
    ],
  },
  theory: {
    good: [
      ['Roundabout finally gets a hearing', '{news}. A roundabout is a road that has forgotten what it came in for.', 'Where is the start of a roundabout, and who was there?'],
      ['A lecture is given in a carriage', '{news}. Public speaking was formerly done from a balcony, so that people could leave.'],
    ],
    bad: [
      ['Taxi has long think about a circle', '{news}. Philosophers do this as well, but in a robe.', 'Where is the start of a roundabout, and who was there?'],
      ['The roundabout claims another mind', '{news}. This newspaper opposed the roundabout in 1820, and it went round us.'],
    ],
  },
  hearse: {
    good: [
      ['Very slow parade was for one person', '{news}. A funeral is a party that is held just too late to ask what he wanted.', 'Why do we drive slowest for whoever has the most time?'],
      ['A funeral, with some variations', '{news}. The order of service made no mention of taxis. It will have to be printed again.'],
    ],
    bad: [
      ['Taxi joins very quiet parade', '{news}. Everybody there was sad, and very few of them were in a hurry.', 'Why do we drive slowest for whoever has the most time?'],
      ['A funeral is joined out of order', '{news}. The correct place for a taxi in a procession is behind the goats.'],
    ],
  },
  arrow: {
    good: [
      ['Man found to have stick through hat', '{news}. An arrow is a spear for people who do not like meeting anybody.', 'How does an arrow know when it has arrived?'],
      ['An arrow is worn in the city', '{news}. This is correct only on Saint Swerve’s Day, and only from the left.'],
    ],
    bad: [
      ['Hat fails to stop arrow', '{news}. Hats are for rain. There is a different hat for arrows, and it is called a castle.', 'How does an arrow know when it has arrived?'],
      ['The wounded are put to inconvenience', '{news}. At the great siege there was a man with four, and he was home for supper.'],
    ],
  },
  update: {
    good: [
      ['Cart with no driver has a think', '{news}. It was thinking, or it was resting. Nobody can tell the two apart, even in people.', 'If nobody is driving, who is late?'],
      ['A carriage with no coachman improves itself', '{news}. The old coachmen also improved during the day, but it took gin.'],
    ],
    bad: [
      ['Cart with no driver changes its mind', '{news}. That is the trouble with giving something a mind. It will want to use it.', 'If nobody is driving, who is late?'],
      ['A carriage with no coachman disgraces itself', '{news}. We have written to it. It has not replied.'],
    ],
  },
  soup: {
    good: [
      ['Soup and driving done at the same time', '{news}. Soup was invented so that people could drink their dinner and get on.', 'Is soup a drink that has been through something?'],
      ['Luncheon is served at the reins', '{news}. The correct spoon for this is the smaller one, held in neither hand.'],
    ],
    bad: [
      ['Driver has soup where the steering should be', '{news}. Soup is the only food that is mostly not there.', 'Is soup a drink that has been through something?'],
      ['Soup is taken at the wrong time, and speed', '{news}. The tureen has not been allowed in a moving carriage since the scandal.'],
    ],
  },
  argument: {
    good: [
      ['Two people stop being right at each other', '{news}. A marriage is an agreement to have the same argument in the same house.', 'If they both won, who has the caravan?'],
      ['A domestic treaty is concluded', '{news}. It is the first since the Peace of the Two Kitchens, which lasted until pudding.'],
    ],
    bad: [
      ['Caravan starts argument without being there', '{news}. A caravan is a house that could not make up its mind.', 'If they both won, who has the caravan?'],
      ['A domestic matter is aired in a carriage', '{news}. It concerned a caravan. Wars have been fought over less, and with better manners.'],
    ],
  },
  race: {
    good: [
      ['Two carts try to be first at nothing', '{news}. There was no prize. Kings have fought whole wars on the same terms.', 'If everybody hurried, would it still be the same time?'],
      ['Two carriages race, without a starter', '{news}. The city had a racecourse once. It is now a road, which explains a great deal.'],
    ],
    bad: [
      ['Race not won in the usual sense', '{news}. In a race it is important to know where it stops.', 'If everybody hurried, would it still be the same time?'],
      ['A race is spoken of, to nobody’s credit', '{news}. The last one to be sanctioned was in 1734, and is still being appealed.'],
    ],
  },
  'one-way': {
    good: [
      ['Taxi goes forwards in the other direction', '{news}. A one-way street is a street that has made up its mind.', 'If a street is one way, how did the street get there?'],
      ['A carriage retires in reverse', '{news}. It is the correct way to leave the presence of a monarch, and we were briefly moved.'],
    ],
    bad: [
      ['Street will not let anybody go back', '{news}. It must have been built by somebody who never forgot anything.', 'If a street is one way, how did the street get there?'],
      ['The old streets stand firm', '{news}. Those streets were laid one way to confuse an army. The army is understood to be still in there.'],
    ],
  },
  baggage: {
    good: [
      ['Lost luggage found by somebody else', '{news}. Nobody really owns anything, if they are not holding it.', 'Does a suitcase know that it is away?'],
      ['Property changes hands upon a roundabout', '{news}. A trunk was once followed about by a man whose job it was to follow it.'],
    ],
    bad: [
      ['Suitcases go round and round, like the moon', '{news}. Nobody has come forward for the moon either.', 'Does a suitcase know that it is away?'],
      ['The city’s trunks go about unattended', '{news}. Luggage used to know its place, and that was on somebody’s head.'],
    ],
  },
  gull: {
    good: [
      ['Seabird turns out to be good with tools', '{news}. A gull is a chicken that has seen the world.', 'What does a gull do with a whole day?'],
      ['A gull shows a sense of duty', '{news}. We have had worse harbour masters, and their feathers were false.'],
    ],
    bad: [
      ['Seabird becomes owner of something', '{news}. The sea has always taken things. It used to come and do it itself.', 'What does a gull do with a whole day?'],
      ['The gulls grow bold', '{news}. In the old harbour, a gull took off its hat.'],
    ],
  },
  'two-suits': {
    good: [
      ['Two men offer to save taxi from two men', '{news}. It is quicker if the danger and the guard are the same person.', 'Who protects the protection?'],
      ['Two gentlemen of business are received', '{news}. Extortion was formerly a matter for barons. There was a banquet, and a receipt.'],
    ],
    bad: [
      ['Protection turns out to be what it was from', '{news}. A suit is a kind of armour, but for lunch.', 'Who protects the protection?'],
      ['A demand is made upon a carriage', '{news}. The barons used to do this in person, on a horse, and ask after the family.'],
    ],
  },
  'double-parked': {
    good: [
      ['Cart waits outside robbery, with its lights on', '{news}. A getaway car is an ordinary car that already knows how it ends.', 'If it is for getting away, why had it stopped?'],
      ['A robbery, and nowhere to leave the carriage', '{news}. The highwaymen had stables. It is always the small things that go first.'],
    ],
    bad: [
      ['Robbery gets in the way of road', '{news}. Crime does not pay, and it turns out that it does not park either.', 'If it is for getting away, why had it stopped?'],
      ['The road is closed, on account of a robbery', '{news}. In the old king’s time robbers used the tradesmen’s entrance.'],
    ],
  },
  'horses-head': {
    good: [
      ['Front of horse found to be made of paper', '{news}. It is the part of a horse that does the thinking, so it was mostly empty.', 'If it is only the head, is it still a horse?'],
      ['A horse’s head is received, in paper', '{news}. The first Duke was a horse, and we will not hear a word against them.'],
    ],
    bad: [
      ['Horse arrives in taxi, but not all of it', '{news}. It came with a note, because a head cannot do much on its own.', 'If it is only the head, is it still a horse?'],
      ['A warning is sent, and it is only paper', '{news}. A threat was once carved in oak, and handed down.'],
    ],
  },
  'new-border': {
    good: [
      ['Two gangs find edge of each other', '{news}. A border is a line that is only there if everybody looks at it.', 'Which side of a line is the line on?'],
      ['The boundaries are discussed without us', '{news}. The city was last divided in 1402, between two brothers and a goose.'],
    ],
    bad: [
      ['Two gangs cannot find middle of city', '{news}. The middle is only where all the edges have given up.', 'Which side of a line is the line on?'],
      ['A border is attempted by amateurs', '{news}. The men who built the city wall took nine years, and they had string.'],
    ],
  },
  'cheap-money': {
    good: [
      ['Man sells money, and wants money for it', '{news}. Money is paper that everybody has agreed not to laugh at.', 'How much did the first money cost?'],
      ['Coin of the realm is sold from a stall', '{news}. The Mint used to have a moat, and the moat had a man.'],
    ],
    bad: [
      ['Passenger buys money, and now has less', '{news}. Money is the only thing that has its price on the front.', 'How much did the first money cost?'],
      ['A banknote of doubtful family', '{news}. The old king clipped his own coins, and everybody was too polite to say so.'],
    ],
  },
};

export const FANTASY: Press = { city: 'Fantasy City', titles: [BENT_QUILL, ROYAL_CHRONICLE], covers: { ...FANTASY_EXCUSES, ...FANTASY_LOCAL, ...FANTASY_INSPECTIONS }, about: { ...ABOUT, ...FANTASY_CAST } };
