import type { Covers, Press, Title } from '../../game/edition.ts';
import { NORMAL_CAST } from './cast/normal.ts';
import { NORMAL_INSPECTIONS } from './inspector.ts';

/** Rex is always furious, mostly about taxis, and always in whole sentences. He’s never once been wrong, he says. */
const RED_LIGHT: Title = {
  id: 'redLight',
  name: 'The Red Light',
  slogan: 'If it happened, it’s a scandal.',
  by: { name: 'Rex Ruckus', role: 'Editor-in-chief' },
  likes: { disaster: 5, trouble: 6, cancelled: 4, strange: 5, bad: 3, missed: 3, none: 6, profit: 4, city: 1, trait: 2, brilliant: 2, perfect: 4, good: 1, kept: 0 },
  bad: [
    ['{news}, and taxis are to blame!', 'It happened in a taxi, as these things always do. We ask how many more times, and we are running out of paper.'],
    ['{news}, and nobody has resigned!', 'We rang the council, and it was engaged. That is exactly what a council with something to hide would be.'],
    ['{news}, and in public!', 'It was on the way to {place}, where anybody might have seen. We say ban taxis, and ban {place} to be safe.'],
    ['{news}, and nobody is in charge!', 'We put it to a taxi driver, who said “Where to?” That tells the public all it needs to know.'],
    ['{news}, just as we warned!', 'We warned this city in June, and again in August. Nobody listened, and we could not be happier.'],
  ],
  good: [
    ['{news}, and we smell a rat!', 'It went well, and it was in a taxi. Nobody can tell us when that last happened, or who is being paid.'],
    ['{news}, but it will not last!', 'One nice thing happens in a taxi, and they all expect a parade. They will not get one from this newspaper.'],
    ['{news}, but at what cost?', 'Everybody there was smiling. That is how it starts, and it is how we got roundabouts.'],
    ['{news}, or so they say!', 'Everybody who was there tells us that it was good news. They would say that, because they were there.'],
  ],
  cancelled: [
    ['{news}, so passenger is dumped!', 'That was the reason that {driver} gave for not coming. We have had better ones from children, and from the council.'],
    ['Taxi cancelled, because “{news}”!', 'A passenger stood at the kerb waiting for {driver}. They might as well have waited for a bus.'],
    ['{news}, and now we have to walk!', '{driver} set off, and then turned round. Even a boomerang gets there first.'],
    ['{news}, says runaway cabbie!', 'It is the worst excuse of the week, and it came from {driver}. Last week’s was a taxi as well.'],
  ],
  kept: [
    ['{news}, and passenger was on time!', 'They got to {place} by taxi, and they were not even late. We have asked for a recount.'],
    ['{news}, because a taxi was on time!', 'One passenger got to {place} when they said that they would. We ask who they think they are.'],
    ['{news}, and we were late for it!', 'The passenger got to {place} in time. We had sent a man there as well, and he is still looking for a cab.'],
  ],
  missed: [
    ['{news}, and taxis are the reason!', 'A passenger was expected at {place}, and never came. We asked a cabbie where they were, and got the football.'],
    ['{news}, because nobody turned up!', 'There was one empty chair at {place}, and there always is. It is always a taxi that was meant to fill it.'],
    ['{news}, and passenger saw none of it!', 'They were not at {place}, because we looked. Nobody ever thinks to look in the taxis.'],
    ['{news}, and passenger missed it!', 'They were supposed to be at {place}. First the taxis took our roads, and now they want our afternoons.'],
  ],
  city: [
    ['{news}, and nobody is doing anything!', 'It went on all day, all over the city. We blame the council, but we blame the taxis first.'],
    ['{news}, and we are paying for it!', 'We looked out of the window, and there it was. We have shut the window, and we say shut the city.'],
    ['{news}, and there is no way out!', 'We rang the council, and it was there too. We would run for our lives, but we would need a taxi.'],
  ],
  trouble: [
    ['{Count} things go wrong with one cabbie!', 'It was {driver} every single time. We say give the rest of the city a turn.'],
    ['{driver} is to blame, and always is!', '{Count} things went wrong today, and one name kept coming up. We have now printed it twice.'],
  ],
  profit: [
    ['Passenger gets rich in a taxi!', 'They left home with {start} and came back with {end}. Nobody has ever made money in the back of a cab, and we have tried.'],
    ['Passenger’s wallet now fatter than ours!', 'It had {start} in it this morning, and {end} tonight. We say turn out their pockets, and then share it.'],
  ],
  perfect: [
    ['Five out of five on time is a fix!', 'One passenger kept every appointment they had. Nobody does that in this city, so we are having the clocks checked.'],
    ['Passenger on time all day without an excuse!', 'They had five appointments, and they kept the lot. We cannot get a plumber to keep one.'],
    ['Passenger shows off by being on time five times!', 'They kept five appointments in one day. The rest of us have been waiting in for a sofa since Monday.'],
    ['Passenger turns up everywhere, on time!', 'We had a photographer at all five places. He has come back with five pictures of somebody arriving.'],
    ['Taxis can be on time, and they never told us!', 'A passenger kept all five appointments, so it was possible. We ask what the taxis have been doing all these years.'],
    ['Perfect day leaves this newspaper with nothing!', 'Every appointment was kept, and nobody is to blame. We have looked everywhere, and we are still looking.'],
    ['Passenger runs out of things to be late for!', 'They had five appointments, and they were on time for all of them. We dread to think what they will do tomorrow.'],
    ['Nobody needs five appointments, say experts!', 'One passenger had that many today, and kept every one. We say have one appointment, miss it, and lie down.'],
  ],
  none: [
    ['Passenger misses every single appointment!', '{Count} places expected them, and {count} places are still waiting. This was the work of taxis.'],
    ['Passenger gets nowhere all day, and by taxi!', 'They had {count} appointments, and missed the lot. This newspaper has the front page that it was born for.'],
  ],
  quiet: [['Passenger goes home, and that is all!', 'They had {end} on them, and nothing to say for themselves. We were in that hedge for hours.']],
  stamp: 'Scandal!',
  marks: [],
};

/** Penelope would never raise her voice. She raises an eyebrow, and people move house. */
const GILDED_GAZETTE: Title = {
  id: 'gildedGazette',
  name: 'The Gilded Gazette',
  slogan: 'For those who matter.',
  by: { name: 'Penelope Worthington', role: 'Society columnist' },
  likes: { trait: 5, brilliant: 4, kept: 4, perfect: 6, profit: 6, strange: 4, missed: 3, good: 3, none: 5, disaster: 2, cancelled: 2, trouble: 3, bad: 1, city: 1 },
  bad: [
    ['{news}, one is sorry to hear', 'It was on the way to {place}, where these things happen. One sends a card, and stays in.'],
    ['{news}, in full view of the public', 'One tried not to look, and has now had to have it described three times.'],
    ['{news}, and nobody was dressed for it', 'There is a right way for a journey to go wrong. It involves a better car.'],
    ['{news}, and one will say no more', 'It would be unkind to go into the details. They are being passed round at luncheon.'],
  ],
  good: [
    ['{news}, one is pleased to report', 'Something was bound to go well in a taxi eventually. One had simply not expected to be asked to print it.'],
    ['{news}, and very nicely too', 'It was all rather well done, for a taxi. One must not encourage them.'],
    ['{news}, to general surprise', 'One or two people even enjoyed it. It is hardly the season’s high point, but it is on the list.'],
  ],
  cancelled: [
    ['{news}, so nobody came', '{driver} sent regrets, and the passenger was left on the pavement. One has been let down by better.'],
    ['{news}, by way of an excuse', 'It was good enough for {driver}, who did not come. In one’s own day, one simply had a headache.'],
    ['Taxi sends a very poor excuse', '“{news}” was the whole of it. {driver} might at least have sent a second page.'],
    ['{driver} is not coming', '“{news}” was the reason given. One keeps a list of excuses by the telephone, and that is not on it.'],
  ],
  kept: [
    ['{news}, and the passenger was there', 'They reached {place} on time, which is a little keen. One allows it from people who are new.'],
    ['{news}, and without any delay', 'The passenger was expected at {place}, and actually came. It is no way to get oneself talked about.'],
    ['Passenger arrives on time at {place}', '{news}. The passenger was there for it. One has always found that the interesting people come later.'],
    ['{news}, as arranged', 'The passenger was at {place} at the hour they were asked for. One hopes that somebody was there to notice.'],
  ],
  missed: [
    ['{news}, in the passenger’s absence', 'They were expected at {place}, and did not come. One prefers to be missed on purpose.'],
    ['{news}, and nobody sent word', 'The passenger did not get to {place} in time. A good note is remembered for longer than a guest.'],
    ['Passenger is missed at {place}', '{news}. The passenger was not there for it. One can only be missed properly by people one has met.'],
    ['{news}, and the passenger was elsewhere', 'They were not at {place} to see it. Everybody who was there is telling everybody who was not.'],
  ],
  city: [
    ['{news}, one gathers', 'It went on all over the city. One saw it from the window, and drew the curtain.'],
    ['{news}, and how tiresome it is', 'Nobody can talk about anything else, so one has had to find other people.'],
    ['{news}, all day', 'It went on all over the city. One does not object to it, only to its being for everybody.'],
  ],
  trouble: [
    ['{driver} has a trying day', '{Count} things went wrong in the one car. One begins to feel for the car.'],
    ['{driver} is much talked about', 'There were {count} incidents in one day, and one has not even been introduced.'],
  ],
  profit: [
    ['Passenger comes into money', 'They went out with {start} and came home with {end}. One does not ask, but one has started nodding to them.'],
    ['Passenger is suddenly much more interesting', 'They had {start} this morning, and {end} this evening. One had always said that they had something.'],
  ],
  perfect: [
    ['Passenger is punctual five times in one day', 'They kept every appointment they had. It is all rather eager.'],
    ['Passenger seen everywhere, and always on time', 'There were five engagements, and not one of them was missed. One worries that they enjoy it.'],
    ['Passenger offers no excuses all day', 'They had five engagements, and were on time for them all. One looks for a flaw, and finds only the enthusiasm.'],
    ['Passenger’s flawless day tires everybody else', 'They kept every appointment they had. One had an aunt who did that, and nobody ever asked her to stay.'],
    ['Nobody is kept waiting all day', 'Five places expected the passenger, and five received them. One had rather been counting on the gossip.'],
    ['Passenger gives hosts no time to talk', 'They were punctual five times over. One needs ten minutes in which to discuss a guest before they come in.'],
    ['Passenger will be asked again', 'They were on time for all five engagements. One would have them to dinner, but one would have to be ready.'],
    ['Passenger’s perfect day is a little loud', 'They had five appointments, and were on time for each. Once is manners. After three, one takes it personally.'],
  ],
  none: [
    ['Passenger is expected in {count} places', 'They were seen at none of them. There is no surer way to be talked about.'],
    ['Passenger leaves {count} empty chairs', 'They had {count} engagements, and kept none. One has built an entire reputation on less.'],
  ],
  quiet: [['Passenger goes home, and stays there', 'They had {end}, and kept their opinions to themselves. One was quite moved.']],
  marks: [
    'No further correspondence will be enjoyed.',
    'The other newspaper will have raised its voice.',
    'We do not, as a rule, cover roads.',
    'Our columnist was not present, and is glad of it.',
    'Readers who take taxis are asked not to write in.',
    'The Editor regrets that this happened outdoors.',
    'This newspaper was delivered by a footman. He walked.',
    'The Gazette does not gossip. It is told things.',
  ],
};

/**
 * What the two of them make of each headline in the Daily Detour, word for word: Rex first, then
 * Penelope. Change a headline and this has to change with it. The tests say which.
 */
const COVERS: Covers = {
  /* Pulled over */
  'Smaller boot found inside boot': [
    ['Police open taxi’s boot and find another boot', 'The second boot is smaller, and illegal as well, says the officer. This newspaper wants every boot in the city opened, and soon.'],
    ['Police find a second boot in a taxi’s boot', 'An officer opened the boot, and discovered a smaller one inside it. Nobody has ever accused a taxi of depth before.'],
  ],
  'Taxi given spelling test': [
    ['Cabbie pulled over and made to spell', 'Police gave a taxi driver a breath test, an eye test and then a spelling test. The public has a right to see the marks.'],
    ['Police ask a taxi driver to spell', 'The officer examined breath, then eyesight, then spelling. One applauds the ambition on both sides.'],
  ],
  'Passenger warned about geese': [
    ['Police let taxi go and blame the geese!', 'An officer stopped a cab, and all the passenger got was a warning about geese. Nobody said a word about taxis. Who is hiding what?'],
    ['Passenger receives a warning about geese', 'A police officer let the taxi go with some advice about geese. One has given the same advice for years, mostly at christenings.'],
  ],
  'Police escort for late passenger': [
    ['Late passenger gets a police escort across city!', 'Somebody running late was handed a police escort across the city. The rest of us sit in the traffic, and nobody sends us a siren.'],
    ['Passenger escorted by the police, by choice', 'An officer was going the same way, and went ahead of the taxi. Most people who travel with the police have less say in it.'],
  ],
  'Police salute ordinary taxi driver': [
    ['Why did police salute this cabbie?', 'An officer called Steve Normal “sir” three times. He says he only drives a taxi, which is exactly what he would say.'],
    ['Taxi driver addressed as “sir”', 'An officer saluted Mr Normal, and appeared to mean it. One has known earls wait years for less.'],
  ],
  'Grandmother outruns police': [
    ['Getaway gran Doris gives police the slip!', 'Doris Pickett handed over her sweets and left the law behind, along with both wing mirrors. Lock her up, or give her a job.'],
    ['Doris Pickett declines to be stopped by police', 'Doris asked the passenger to hold her sweets, and left the officer some way behind. Her manners were impeccable throughout.'],
  ],
  'Nobody was driving, say police': [
    ['Police find nobody driving taxi, and do nothing', 'An officer shone a torch on an empty driving seat and decided not to write it down. At last, a taxi driver we cannot blame.'],
    ['Police too polite to mention missing driver', 'An officer looked into a taxi, saw an empty seat at the wheel and thought it best not to write that down.'],
  ],

  /* Flash */
  'Passenger looks worse in second photo': [
    ['Cruel speed camera snaps passenger twice!', 'A camera photographed the same passenger two times, and the second picture was worse. We want the name of whoever is holding it.'],
    ['Speed camera takes two portraits of a passenger', 'A speed camera took both portraits at the roadside, and the second was the worse of the two. One should always stop after the first.'],
  ],
  'Passengers to pay speeding fines': [
    ['Cabbie speeds, and passenger gets the fine!', 'Passengers are paying the drivers’ fines, in a pilot scheme. The driver puts a foot down, and the poor soul in the back pays for it.'],
    ['Speeding fines now payable from the back seat', 'The driver went too fast, and the passenger was charged for it. Household staff have been hoping for this for centuries.'],
  ],
  'Taxi waves at speed camera': [
    ['Taxi taunts speed camera with a wave', 'The camera was after the car behind, so everybody in the cab gave it a wave. This is what taxis do when nobody stops them.'],
    ['Taxi waves at a photographer, and is ignored', 'The speed camera had wanted the car behind. One does admire people who can enjoy a party from the outside.'],
  ],
  'Speed camera out of film till March': [
    ['Taxis run riot as speed camera runs out of film', 'There will be no more film until March, and one cabbie sped up on the spot. This newspaper will hold a raffle for a new roll.'],
    ['Speed camera takes no pictures until March', 'The camera has run out of film, and a taxi went faster at once. So few people behave without a photographer.'],
  ],
  'City thanks woman for doing 17': [
    ['Pensioner gets paid for driving at 17!', 'The city sent Doris Pickett a card with money in it, just for going slowly. We have been going nowhere for years. Where is ours?'],
    ['City thanks Doris Pickett for driving slowly', 'Doris was doing 17, and the city sent her a card. There was money inside it, which one is too polite to have noticed.'],
  ],
  'Empty car does eighty': [
    ['Car does eighty with nobody at the wheel!', 'The speed camera has a photo of an empty taxi, and so they have closed the case. Is nobody driving this city either?'],
    ['Empty taxi photographed at eighty', 'There was nobody in the picture at all. It is the most flattering portrait of a taxi that one has seen.'],
  ],

  /* Roadworks */
  'Passenger looks at cone': [
    ['Passenger forced to stare at cone for ages', 'The roadworks have had one man and one cone since 1987, and a taxi passenger had to sit and look at both. We demand a second cone.'],
    ['Passenger makes a study of a traffic cone', 'The taxi was held at the roadworks, and there was nothing else to look at. One has sat through worse at the opera.'],
  ],
  'Passenger now part of city': [
    ['Taxi passenger set in cement, possibly for good!', 'The cab drove past a cone and into the wet part. The passenger is now a pavement, and the council will be digging it up by Friday.'],
    ['Passenger makes an impression, in wet cement', 'The passenger’s taxi drove into wet cement, and left its mark. Those roadworks had produced nothing else since 1987.'],
  ],
  'Man chases taxi with cone': [
    ['Cone man snaps and chases taxi down the road!', 'A workman picked up his cone and ran after a cab with it. Our only question is why nobody has done this before.'],
    ['Workman seen running, after a taxi', 'A man from the roadworks pursued a taxi, carrying his cone. It is the first sign of movement there since 1987.'],
  ],
  'Cone moved slightly': [
    ['Cone nudged, and witnesses hush it up', 'A taxi moved a cone at the roadworks, and everybody there agreed not to mention it. Well, this newspaper is mentioning the cone.'],
    ['Taxi nudges a cone, and nothing is said', 'Everybody present agreed not to mention the cone. It is a relief to find a taxi with some breeding.'],
  ],
  'Man kept finished road for himself': [
    ['Workman hid a finished road for himself!', 'Behind that cone was a brand new road with nobody on it. The whole city sat in traffic while one man had it all to himself.'],
    ['Workman found to have a private road', 'The workman had finished a road, and was keeping it for himself. One quite sees why, now that it has had a taxi on it.'],
  ],
  'Road moved at woman’s request': [
    ['Road moves after one look from Tiny', 'Tiny Morwenna looked at a cone, and the workman moved the whole road for her. Give that woman the bins, the buses and the budget.'],
    ['Workman moves a road for Tiny Morwenna', 'Tiny had only looked at his cone. One has a neighbour whom one would very much like her to look at.'],
  ],

  /* Geese */
  'Nobody asks goose to leave': [
    ['Goose seizes front seat of taxi!', 'A goose climbed into a cab, and nobody dared to ask it to leave. Today it has a taxi, and tomorrow it will want the town hall.'],
    ['Goose takes a taxi’s front seat, uninvited', 'Nobody in the taxi had the courage to mention it. One has given entire dinners under similar conditions.'],
  ],
  'Nineteen geese hiss, in turn': [
    ['Nineteen geese form a queue to hiss at taxi', 'Not one of them hissed out of turn. Somebody has been training those birds, and we intend to find out who is paying.'],
    ['Geese hiss at a taxi, one at a time', 'All nineteen waited politely for their turn to be rude. Theatre audiences could learn a great deal from them.'],
  ],
  'Geese reach decision': [
    ['Geese hold secret meeting in the road', 'Nineteen of them stopped a taxi, came to a decision and left without a word. The public has a right to know what was decided.'],
    ['Geese hold a meeting in the road, and agree', 'Nineteen of them settled the matter in the middle of the road. It was the best-run committee of the year.'],
  ],
  'Geese clear road for taxi': [
    ['Taxi gets its own squadron of geese!', 'The geese flew ahead in formation and cleared the road for a single cab. The rest of us are lucky if we get a bus lane.'],
    ['Geese clear the way for a taxi', 'Nineteen geese flew ahead of a taxi in formation. It was a better entrance than the occasion deserved.'],
  ],
  'Nineteen geese say sorry': [
    ['Nineteen geese forced to grovel to a cabbie!', 'All nineteen said sorry after Tiny Morwenna got out of her cab to see them. The council has never managed so much as one.'],
    ['Nineteen geese apologise to Tiny Morwenna', 'Tiny had only stepped out of her taxi. One’s nephew ought to meet her.'],
  ],
  'Geese bow heads for nun': [
    ['What did this nun say to nineteen geese?', 'Sister Bernadette had a quiet word, and nineteen geese bowed their heads and shuffled off. We will pay good money for that word.'],
    ['Geese bow their heads to a nun, and withdraw', 'Sister Bernadette had spoken to the geese quietly. No guest has made a more graceful exit all year.'],
  ],
  'Man’s chips attract sixty geese': [
    ['Chip blunder turns nineteen geese into sixty!', 'Barry Crumb shared his chips with the birds that were blocking his taxi, and forty-one more turned up. Do the sums next time, Barry.'],
    ['Barry Crumb gives a small lunch for sixty', 'Mr Crumb had offered his chips to nineteen geese, and they must have told their friends. One should always send invitations.'],
  ],
  'Geese still being geese': [
    ['Robot taxi defeated by nineteen geese!', 'CABBY is sitting in the road, waiting for nineteen geese to stop being geese. We were promised the future, and it has parked.'],
    ['CABBY waits for geese to finish', 'CABBY believes that being a goose is only a phase, and it has all day. One used to think the same about taxis.'],
  ],

  /* One quick thing */
  'Taxi driver not speaking to passenger': [
    ['Sulking cabbie gives passenger silent treatment', 'The passenger said no to an errand, so the driver went quiet and slowed down. People can get that at home for nothing.'],
    ['Taxi driver no longer speaking to passenger', 'The passenger had declined to stop for an errand, and the car went on in silence. Some people pay extra for that.'],
  ],
  'Passenger given heavy end of wardrobe': [
    ['Passenger hires taxi, ends up carrying wardrobe', 'The driver’s “one quick thing” was a wardrobe, going to the fourth floor. The customer got the heavy end.'],
    ['Passenger helps to carry a wardrobe upstairs', 'The driver’s errand was a wardrobe, and the passenger took the heavy end up four floors. One had supposed that wardrobes grew there.'],
  ],
  'Taxi stops for haircut': [
    ['Cabbie stops for haircut while passenger waits!', 'The driver called it “one quick thing” and came back with a trim. We hear that it is a very nice trim, and we are still furious.'],
    ['Taxi driver pauses the journey to be trimmed', 'The passenger waited in the car while the driver had a haircut. At last, somebody in the trade is making an effort.'],
  ],
  'Parcel had nearly stopped ticking': [
    ['Cabbie delivers a ticking parcel!', 'The parcel had nearly stopped by the time it was dropped off. The passenger got money off, and ought to have got a helmet.'],
    ['Taxi delivers a parcel that ticks', 'The parcel had nearly stopped by the time it arrived. The passenger received a discount and, one imagines, the rest of their life.'],
  ],
  'Passenger tipped for looking official': [
    ['Passenger pockets cash for looking official', 'All they did was stand beside a taxi while the driver ran an errand, and somebody tipped them. This is how councils get started.'],
    ['Passenger is taken for an official, and tipped', 'The passenger had the look of an official, and was tipped for it. It must have been the light.'],
  ],
  'Urgent errand was a pie': [
    ['Taxi makes emergency stop for a pie', 'Barry Crumb bought one for himself and another for his passenger, and took it off the fare. That is not kindness. That is hush pie.'],
    ['Mr Crumb stops his taxi for a pie', 'Mr Crumb bought one for the passenger as well, and took it off the fare. One is obliged to report a kindness.'],
  ],
  'Appendix out, engine still running': [
    ['Doctor stops taxi and takes out an appendix!', 'Dr Lena Voss left the engine running, performed an operation and got back in. It was very clever, but was she parked legally?'],
    ['Dr Voss removes an appendix between streets', 'Dr Voss kept the engine running, and was back directly. One’s own surgeon takes all morning, and talks about golf.'],
  ],
  'Pensioner makes quick withdrawal': [
    ['Doris in ninety-second bank “withdrawal”!', 'Doris was in and out before the engine cooled, with a cut for the passenger who waited. We have queued longer than that for the pen.'],
    ['Doris Pickett visits her bank for ninety seconds', 'Doris came back with something for the passenger. One has never been served so quickly by asking.'],
  ],

  /* Is that…? */
  'Film star sad, very good at it': [
    ['Taxi drives off without Chip Vanderloin!', 'The star of “Dogs Can’t Testify” was left looking heartbroken at the kerb. We have seen all his films, and this was his best work.'],
    ['Film star is left at the kerb by a taxi', 'A taxi left Mr Vanderloin at the kerb, looking sad. It is thought to be his most convincing performance.'],
  ],
  'Film star performs as dog in taxi': [
    ['Passenger trapped in taxi with barking star!', 'Chip Vanderloin performed his courtroom scene on the back seat, and then did it again as the dog. There ought to be a law.'],
    ['Film star gives a performance in a taxi, unasked', 'Mr Vanderloin did his courtroom scene in the back of a taxi, and then again as the dog. The dog was the more restrained.'],
  ],
  'Taxi goes back for star’s hat': [
    ['Taxi goes back for film star’s hat, never ours!', 'Chip Vanderloin left his hat at the studio, so the whole taxi turned round for it. When did a cab ever go back for an ordinary hat?'],
    ['Taxi goes back for Mr Vanderloin’s hat', 'Mr Vanderloin had left his hat at the studio. One once crossed a continent for a hat, but it was a better hat.'],
  ],
  'Headrest now worth something': [
    ['Film star caught writing on taxi!', 'Chip Vanderloin signed a headrest and got out at the lights. When our children do that, they are made to scrub it off.'],
    ['Taxi headrest acquires a famous signature', 'Mr Vanderloin signed it, and got out at the lights. It is now much the most valuable part of the car.'],
  ],
  'Film star did not cry': [
    ['Chip Vanderloin did not cry in a taxi', 'The film star paid for everybody and asked that nobody say he wept. We are proud to report, on page one, that he did not.'],
    ['Mr Vanderloin was not in tears, one is told', 'The film star paid the whole fare, and asked that nobody say he had cried. It has therefore not been said, except here.'],
  ],
  'Flower bed died for this photo': [
    ['Flowers flattened for a snap of Chip!', 'Gloria Flash drove through a flower bed to photograph a film star. We would never do that, and would like to buy the picture.'],
    ['Gloria Flash drives through a flower bed', 'Gloria Flash drove through it to photograph Mr Vanderloin. The flowers were the only ones behaving.'],
  ],

  /* That noise */
  'Engine leaves taxi, looks relieved': [
    ['Engine walks out on taxi!', 'The engine fell into the road, and is said to have looked relieved. If an engine will not stay in a taxi, why should anybody?'],
    ['Taxi and engine announce their separation', 'The engine fell out, and is said to look relieved. The passenger is living apart from them both, on the pavement.'],
  ],
  'Taxi runs on passenger’s shoe': [
    ['Cabbie mends engine with passenger’s shoe!', 'First cabbies wanted the fare, and now they want our footwear. We are telling the taxis of this city to keep off our socks.'],
    ['Passenger gives a shoe to the engine', 'The driver used the shoe to mend the car, and the car is still wearing it. One hopes that it was not half of a good pair.'],
  ],
  'Noise stops, nobody asks why': [
    ['Taxi makes strange noise, and nobody asks why', 'The noise stopped by itself, and the driver never looked and never mentioned it. That is exactly how bridges fall down.'],
    ['Nobody mentions the noise from the engine', 'The noise stopped of its own accord, and was not referred to again. The best families manage everything in that way.'],
  ],
  'Engine noise was a duck': [
    ['Duck found in taxi engine!', 'A taxi goes a good deal faster without a duck in it. Readers should ask their own driver, politely, how much of the cab is duck.'],
    ['Taxi much improved by the removal of a duck', 'The duck had been in the engine, making a noise. One has noticed the same improvement when certain guests go home.'],
  ],
  'Engine stable after surgery': [
    ['Taxi engine gets seen by a doctor before we do', 'Dr Lena Voss saved an engine at the roadside with a clamp and no waiting list. We have been waiting since April with a knee.'],
    ['Taxi’s engine comfortable after an operation', 'Dr Voss operated at the roadside, and the passenger handed her the clamp. The engine is resting, and asks for no flowers.'],
  ],
  'Taxi loses back half, keeps bass': [
    ['Half a taxi falls off, and the music plays on!', 'The back of DJ Handbrake’s cab is lying in the road, and the bass never missed a beat. We can hear it from this desk.'],
    ['DJ Handbrake’s taxi is reduced by half', 'The rear of the car fell off, and the music carried on. It was the wrong half.'],
  ],

  /* A shortcut */
  'Taxi passes same shop three times': [
    ['Exposed: why taxi passed one shop three times', 'The app sent a taxi round again because the shop is a sponsor. We would never stoop to that. (See our adverts, pages 2 to 9.)'],
    ['Taxi passes the same shop three times', 'The shop turns out to be a sponsor. One had assumed that the car was plucking up the courage to go in.'],
  ],
  'Field still a field': [
    ['Cabbie’s “shortcut” turns out to be a field', 'The taxi is sitting in the middle of a field, with a passenger inside. The map had said it was a field, and we stand with the map.'],
    ['Taxi goes to the country by mistake', 'The driver’s shortcut turned out to be a field, and has remained one. The air is said to do them good.'],
  ],
  'Taxi drives through wedding, twice': [
    ['Taxi crashes wedding, and then does it again!', 'The cab drove straight through the service, and a little later it drove through it again. Does nobody in this city knock?'],
    ['Taxi attends the same wedding twice', 'The taxi drove straight through the service on both occasions. There was nothing from it on the gift table.'],
  ],
  'Shortcut same length, has cows': [
    ['Shortcut exposed as no shorter at all', 'The shortcut is exactly as long as the proper road, but with cows. Somebody is doing well out of this, and we suspect the cows.'],
    ['Shortcut offers passenger the company of cows', 'The shortcut saved no time whatever. The conversation, however, is thought to have improved.'],
  ],
  'Taxi uses carpet shop as road': [
    ['Taxi drives clean through a carpet shop!', 'The taxi went in at one side and came out of the other, just to save time. Nobody has said what it did to the rugs.'],
    ['Taxi visits a carpet shop, and does not buy', 'The taxi drove in at one end and out at the other, as a shortcut. A great many people shop like that.'],
  ],
  'Grandmother has own tunnel': [
    ['Doris has a secret tunnel under the city!', 'Doris Pickett drove a passenger through a tunnel, and will not say who dug it. We have been asking for one bus shelter for years.'],
    ['Doris Pickett takes a private tunnel', 'Doris drove her passenger through a tunnel, and declined to say who had dug it. A lady never does.'],
  ],
  'Taxi ruins fishing': [
    ['Taxi plunges into lake and ruins the fishing!', 'The lake was the last quiet spot in the city, and then a cab drove into the middle of it. Will nobody think of the fish?'],
    ['Taxi joins a fishing party, in the lake', 'The taxi drove into the lake where some gentlemen were fishing. The afternoon was quite spoiled, and nobody knew how to say so.'],
  ],

  /* The parade of lids */
  'Lids heard for miles': [
    ['Festival of Lids can be heard for miles!', 'A taxi went the long way round to avoid the festival, and its passenger could still hear the lids. The lids are winning.'],
    ['Festival of Lids proves impossible to avoid', 'A taxi went a long way round, and could hear the lids all the same. One keeps a house in the country for precisely this.'],
  ],
  'Passenger crowned Grand Lid': [
    ['Unelected passenger crowned Grand Lid!', 'The festival gave a complete stranger the crown, and then the stranger gave a speech. Nobody was asked to vote.'],
    ['Passenger is raised to the rank of Grand Lid', 'The passenger had to give the speech themselves. The title ranks just below a viscount, and just above a saucepan.'],
  ],
  'Queue forms behind queuing float': [
    ['Parade float about queuing causes a queue', 'A taxi was stuck behind a float, and so was everybody behind the taxi. Somebody thought of this, and somebody else said yes.'],
    ['Taxi queues behind a float about queuing', 'A considerable queue formed behind the float, with a taxi in it. Art so rarely gets through to the traffic.'],
  ],
  'Passenger has lid': [
    ['Taxi passenger had a lid, and we ask why!', 'The parade asked to see a lid, the passenger held it up and they were let through. What sort of person leaves the house with a lid?'],
    ['Passenger comes to the parade with a lid', 'The parade asked to see one, and they had it with them. Nobody knows why it is lids, but one likes to see it done properly.'],
  ],
  'Wrong passenger is guest of honour': [
    ['Impostor in taxi fools the entire parade!', 'The crowd opened the whole road for its guest of honour, and it was only some passenger. The real one is still out there.'],
    ['Passenger is taken for the guest of honour', 'The crowd opened the whole road for the passenger. In such cases one nods, one waves and one never corrects anybody.'],
  ],
  'Parade throws money at DJ, hard': [
    ['DJ pelted with cash at parade!', 'DJ Handbrake opened his doors and turned up the music, and the crowd threw money at him, hard. It is a review we can agree with.'],
    ['Parade pays DJ Handbrake, at speed', 'DJ Handbrake turned up his music, and people threw money at him, some of it kindly. One rarely sees patronage and criticism at once.'],
  ],
  'Woman wins best float': [
    ['Shock as best float goes to a taxi driver', 'Tiny Morwenna only got out to carry a float that had broken down, and it won. The other floats should be ashamed of themselves.'],
    ['Tiny Morwenna wins a prize by helping', 'Tiny had stopped to carry a float that had broken down, and it was judged the best. The others have a year to think about it.'],
  ],

  /* Somebody gets in */
  'Man still apologising': [
    ['Stranger in wrong taxi won’t stop saying sorry', 'A man climbed in by mistake, and has been apologising ever since. That is more than any cabbie in this city has ever managed.'],
    ['Stranger in a taxi is sorry, at some length', 'A man had got into the wrong taxi, and was sorry at some length. It would have been quicker to keep him.'],
  ],
  'Taxi now mostly cello': [
    ['Taxi taken over by a cello!', 'A stranger got in at the lights, then his brother, and then his brother’s cello. We are only glad that nobody plays the piano.'],
    ['Taxi gives two brothers and a cello a lift', 'Two brothers got in at the lights with a cello, and took up most of the car. No back seat here has ever held so much culture.'],
  ],
  'Stranger asleep on passenger': [
    ['Passenger used as pillow by a total stranger!', 'A man got into the taxi at the lights, sat down and fell asleep on the passenger. Do none of these doors lock?'],
    ['Stranger falls asleep on a passenger', 'A stranger got into the passenger’s taxi at the lights, and fell asleep on them. It is as close to approval as most of us ever come.'],
  ],
  'Stranger pays his half': [
    ['Honest man found in taxi!', 'A man got in at the lights, rode to the station and paid for his half. He may be the only one in the city, and nobody took his name.'],
    ['Gentleman shares a taxi, and pays exactly half', 'A man got in at the lights, and settled up at the station. One knows two earls who could be told about him.'],
  ],
  'Stranger leaves half a cake': [
    ['Stranger pays taxi fare and leaves half a cake', 'A man who shared a taxi paid the fare and left half a cake. It sounds generous, until one asks what became of the other half.'],
    ['Uninvited guest in a taxi leaves half a cake', 'A stranger got into the taxi, paid the whole fare and left half a cake. One is not used to guests who contribute.'],
  ],
  'Man leaves moving taxi, pays first': [
    ['Man leaps from moving taxi!', 'A man looked at the driver, then in the mirror, then at the driver again. Then he paid and jumped. What did he see?'],
    ['Guest leaves a moving taxi, but settles up first', 'A man looked at Mr Vesper, then in the mirror, and then paid and got out. One rarely sees such manners under pressure.'],
  ],
  'Civilian makes arrest': [
    ['Cabbie arrests man who got into his taxi!', 'Steve Normal had been after the man for years. That is a long time for somebody who says he is only a civilian, Steve.'],
    ['Mr Normal arrests an old acquaintance', '“Small world,” he said to the man who had got into his taxi, and arrested him. One has been to parties like that.'],
  ],

  /* A man with a sack */
  'Robber takes next cab': [
    ['Robber told to leave taxi, so he takes the next', 'A robber said sorry, picked up his sack and got into the cab behind. They are not even running away now. They are queuing.'],
    ['Robber apologises, and takes the next cab', 'The robber had been asked to get out, and did so very nicely. It is a pity about the career.'],
  ],
  'Bank raid nets parking tickets': [
    ['Bank robber escapes with sack of parking tickets', 'The passenger who shared a cab with him is now an accomplice. In this city, even the loot turns out to be a fine.'],
    ['Bank robber finds that he has stolen fines', 'The sack was full of parking tickets, and the passenger is now an accomplice. One is judged by the company one shares a cab with.'],
  ],
  'Robber asks for next bank': [
    ['Taxi drives robber from one bank to the next!', 'The robber was not trying to get away. He only wanted a lift to his next job, and a cabbie in this city was happy to oblige.'],
    ['Robber asks for a lift to the next bank', 'The robber was on his rounds, and wished to keep to them. It is rare to meet a man who enjoys his work.'],
  ],
  'Robber has firm handshake': [
    ['Passenger shakes hands with bank robber', 'A robber shared the taxi, left some change and said a proper goodbye. That is more than anybody has ever had from the mayor.'],
    ['Robber commended on his handshake', 'The handshake was firm, and he left the passenger some change. The banks speak less highly of him.'],
  ],
  'Robber forgets sack': [
    ['City’s worst robber leaves his loot in a taxi', 'The robber got out and forgot the sack, and the passenger has kept it. So which of them is the robber now?'],
    ['Robber leaves his sack in a taxi', 'The robber did not come back for the sack, and nobody ran after him. It was an oversight on both sides.'],
  ],
  'Robber takes job with pensioner': [
    ['Doris Pickett hires bank robber on the spot!', 'The robber jumped into her cab with a sack, and she put on her driving gloves. By the end of the street he was on the payroll.'],
    ['Doris Pickett gives a bank robber a position', 'A robber got into Doris’s taxi, and was working for her by the end of the street. Good help will simply present itself.'],
  ],
  '“You’re nicked,” says taxi driver': [
    ['Cabbie nicks bank robber, and we want answers', 'Steve Normal arrested a robber in his own taxi, and there is a reward. He keeps saying that he is normal. Normal people never do.'],
    ['Mr Normal arrests a robber, which is not his job', 'Mr Normal has arrested a robber, who had at least been considerate enough to label his sack. There is a reward.'],
  ],

  /* Road rage */
  'Passenger sorry for eleven things': [
    ['Passenger says sorry eleven times for one cabbie', 'An angry motorist had a list, and they apologised for every item on it. There should have been a twelfth, from the driver.'],
    ['Passenger apologises to a motorist eleven times', 'An angry gentleman initialled each one, on a laminated list. One keeps such a list oneself, but would never laminate it.'],
  ],
  'Road rage ends in written test': [
    ['Furious motorist makes taxi sit a test!', 'The man behind read out everything the cab had done wrong, and then set questions on it. It should be compulsory, and weekly.'],
    ['Angry gentleman sets a taxi an examination', 'The gentleman read out his complaints, and then asked questions on them. The strangest people are keeping up standards.'],
  ],
  'Nobody learns anything': [
    ['Seven-minute shouting match solves nothing', 'A taxi and a motorist yelled at each other in the road, and nobody learned a thing. It was just like our morning meeting.'],
    ['Taxi and motorist shout, to no purpose', 'Everybody in the road shouted, and nobody was improved by it. One thought one had wandered into the other newspaper.'],
  ],
  'Angry man loses his place': [
    ['Angry motorist forgets why he was angry', 'A man had eleven complaints about a taxi, lost his place at number three and went home. We beg him to come back and finish.'],
    ['Angry gentleman loses his place in a complaint', 'The gentleman had reached the third item, and went home. A grievance should be learned by heart, like a sonnet.'],
  ],
  'Angry man needed a hug': [
    ['Road rage ends in tears and a hug for cabbie', 'A furious motorist broke down, embraced the driver and let the taxi go first. We had already written the story about the punch.'],
    ['Angry gentleman weeps, and embraces the driver', 'The gentleman had come to complain, and let the taxi go first instead. One looks at the sky until these things are over.'],
  ],
  'Van meets {driver}, leaves backwards': [
    ['Angry van man takes one look at Tiny and flees!', 'A van driver wanted a word with the cabbie. Then Tiny Morwenna got out to ask what was wrong, and he left in reverse.'],
    ['Van withdraws from Tiny Morwenna’s presence', 'Tiny had only asked the van’s driver what was wrong. He left without once turning his back, as one does with royalty.'],
  ],
  'Nun says word': [
    ['Nun says a word so strong that birds take off', 'Sister Bernadette said it once, and a van reversed all the way home. Our lawyers have seen the word, and they have gone home too.'],
    ['Sister Bernadette is obliged to say a word', 'The word was only a short one, but birds left the trees and a van went home. This newspaper knows it, and has never needed it.'],
  ],
  'Angry man worried about couple': [
    ['Angry motorist drowned out by Keith and Marge', 'A man came to shout at a taxi, but the two in the front had already started. Within a minute he was asking if they were all right.'],
    ['Angry gentleman is outshouted by Keith and Marge', 'Keith and Marge had begun shouting before he could. He was reduced to asking after their health.'],
  ],

  /* The toll troll */
  'Troll gives receipt': [
    ['Troll fleeces taxi and throws in a leaflet', 'The troll charged good money for his bridge, and all the passenger got was a receipt and a leaflet. We know what a bridge is.'],
    ['Troll issues a receipt, and a leaflet', 'A taxi paid to cross the bridge, and got a receipt and a leaflet. It is humbling that the city’s best-run office belongs to a troll.'],
  ],
  'It was a towel, says troll': [
    ['Exposed: troll’s riddle is always “a towel”!', 'A taxi passenger got it wrong, and the troll charged them double to cross the bridge. Cut this out and keep it in the glovebox.'],
    ['Passenger is undone by a troll’s riddle', 'A towel was the answer to the troll’s riddle, as it always is. One had it at once, of course, and would never have said.'],
  ],
  'Troll brings out whiteboard': [
    ['Troll holds up traffic to give a lecture', 'A passenger got his riddle wrong, so out came a whiteboard. We want to know who bought him the pens, and with whose money.'],
    ['Troll explains his riddle at some length', 'The passenger had got it wrong, and there was a whiteboard. One has escaped shorter lectures by fainting.'],
  ],
  'Troll gives passenger six out of ten': [
    ['Troll lets taxi over bridge for wrong answer', 'The answer was “close enough”, said the troll, and he gave it six out of ten. “Close enough” is how they built the bridge.'],
    ['Troll awards a passenger six out of ten', 'The answer to his riddle was nearly right, and up went the barrier. One would have given it five.'],
  ],
  'Troll still thinking': [
    ['Bridge troll baffled by passenger’s riddle!', 'Somebody finally asked the troll a riddle, and he is still at it. The barrier is up, so everybody should cross before he gets it.'],
    ['Bridge troll is given something to think about', 'The passenger asked the troll a riddle back, and he has not moved since. One should not give a troll an idea. He has no room for it.'],
  ],
  'Bridge troll resigns': [
    ['Troll quits after cabbie tells him the truth!', 'Norman Flatley told the troll who really built the bridge, and he took off his vest and left. Norman knows where our office is.'],
    ['Bridge troll resigns on a point of fact', 'Norman Flatley told the troll who had really built the bridge. One knew, of course. It was one’s uncle.'],
  ],
  'Troll afraid of pensioner': [
    ['What has Doris Pickett got on the bridge troll?', 'The troll stared at the floor until her taxi had gone, and he is a troll. Nobody is that scared of an innocent woman.'],
    ['Bridge troll will not look at Doris Pickett', 'The troll studied the ground until Doris had crossed. It is a pleasure to see somebody who knows how to behave.'],
  ],

  /* On the back seat */
  'Briefcase disappointed': [
    ['Mystery briefcase left unopened in taxi!', 'The briefcase made a noise on the back seat, and the passenger would not even look. We would have had it open in seconds.'],
    ['Passenger declines to open a briefcase', 'The briefcase seemed disappointed. One never opens other people’s. One waits to be told about them at luncheon.'],
  ],
  Bees: [
    ['Briefcase full of bees opened in taxi!', 'A passenger undid a briefcase, and out came the bees. Somebody packed them, and then forgot them, and is still at large.'],
    ['Passenger opens a briefcase, and finds bees', 'The bees had been left in the back of a taxi. That will teach the passenger to pry, and the bees to commute.'],
  ],
  'Warm wig takes to passenger': [
    ['Warm wig found in briefcase on back seat', 'The passenger opened a briefcase, and the wig seemed to like them. Somewhere in this city there is a judge with a cold head.'],
    ['Passenger makes a friend of a wig', 'The wig was in a briefcase, it was warm, and it seemed to like them. One is so glad that they have somebody.'],
  ],
  'Sandwich money found with sandwiches': [
    ['Sandwich slush fund found in back of taxi!', 'The briefcase held an envelope of cash marked “sandwiches”, next to some sandwiches. That is exactly how we would hide it.'],
    ['Sandwiches in a taxi found to have private means', 'The sandwiches were in a briefcase, with an envelope of money in their name. One knows viscounts with less put by.'],
  ],
  'Someone is sorry about boat': [
    ['Unmarked cash and a confession found in taxi!', 'The card in the briefcase said “Sorry about the boat”. If any reader is missing a boat, we would like to hear from them.'],
    ['Briefcase in a taxi is sorry about a boat', 'The card said “Sorry about the boat”, and the notes were unmarked. One has had that card. One’s own was thicker.'],
  ],
  'It’s evidence, says taxi driver': [
    ['Cabbie calls briefcase “evidence”, but of what?', 'Steve Normal says that is only his opinion as a taxi driver. He also knew all about the finder’s fee. We are watching, Steve.'],
    ['Mr Normal offers an opinion on a briefcase', 'The briefcase is evidence, he said, speaking purely as a taxi driver. One so rarely hears from experts.'],
  ],
  'Missing lunch found safe': [
    ['Lunch missing since Sunday is found in taxi!', 'Barry Crumb had looked for it everywhere except his own back seat. He halved the fare, and we hope that he binned the lunch.'],
    ['Mr Crumb is reunited with his lunch', 'The lunch had been missing since Sunday, and he was so happy that he halved the fare. One is not made of stone.'],
  ],
  'Lost kidney was on back seat': [
    ['Kidney left on back seat of taxi!', 'Dr Lena Voss says that she had been looking for that kidney everywhere. We advise anybody who has been in her cab to count theirs.'],
    ['Dr Voss finds a kidney that she had mislaid', 'The kidney was on the back seat of Dr Voss’s taxi. One once left a glove in a cab, and thought that careless.'],
  ],

  /* On speakerphone */
  'Mother hears passenger pretending': [
    ['Fake sleeper caught out by cabbie’s mum', 'The passenger pretended to nod off, and the driver’s mum could hear it down the phone. That woman should be running the police.'],
    ['Passenger’s sleep does not convince a mother', 'The driver’s mother rang, and could hear the passenger pretending. One does it at concerts, with the eyes open.'],
  ],
  'Driver’s mother wants a word': [
    ['Cabbie sent out of own taxi while mum talks!', 'The driver’s mum rang and wanted the passenger alone, so the driver had to stand in the road. What was said in there?'],
    ['Driver’s mother asks for a private word', 'The driver was sent to stand outside while the passenger took the call. One was proposed to in much the same way.'],
  ],
  'Passenger going to lunch on Sunday': [
    ['Cabbie’s mum traps passenger into Sunday lunch!', 'The driver’s mum took one phone call to do it, and there was no way out. The public has a right to know what she is cooking.'],
    ['Passenger is engaged for Sunday lunch', 'The driver’s mother asked the passenger, and it took a while to find a time. One understands that only one of the diaries was full.'],
  ],
  'Passenger hasn’t eaten, says mother': [
    ['Mum gets taxi fare cut with one phone call!', 'The driver’s mum could hear that the passenger had not eaten, and down came the price. Could she ring the gas board for us?'],
    ['Driver’s mother overhears an empty stomach', 'The driver’s mother could hear that the passenger had not eaten, and the fare came down. One dines before speaking to mothers.'],
  ],
  'Driver told to sit up straight': [
    ['Cabbie’s mum gets passenger a refund by phone!', 'In one phone call she got the passenger a refund and made the driver sit up straight. We have a list of others she could ring.'],
    ['Driver’s posture is corrected by telephone', 'The driver’s mother rang, and had the fare returned as well. One has long felt that what this city needed was a mother.'],
  ],
  '“That woman” was steering': [
    ['Keith’s mum asks for “that woman”, who hears it!', 'Keith’s mum rang the taxi and asked if “that woman” was in it. Marge was driving at the time. We have cleared pages two to nine.'],
    ['Keith’s mother asks after “that woman”', 'Keith’s mother was on the speakerphone, and that woman was steering. One would have paid for a seat.'],
  ],
  '“Detective” just a nickname': [
    ['Cabbie’s own mum calls him “Detective”!', 'Steve Normal says that it is a nickname, and he paid the passenger to agree. Nobody has ever had to pay for a nickname, Steve.'],
    ['Mr Normal’s mother has a name for him', 'Mr Normal’s mother calls him “Detective”, and he paid the passenger to find it charming. One would have done so for nothing.'],
  ],

  /* A theory */
  'Taxi slows down to make point': [
    ['Cabbie goes on go-slow over roundabout theory', 'The passenger had no interest in roundabouts, so the driver crawled to let them think again. We will believe anything to get home.'],
    ['Driver slows down, to talk about roundabouts', 'The passenger had not cared to hear the driver’s theory of roundabouts. They were given time to reconsider.'],
  ],
  'Taxi proves point, eleven times': [
    ['Taxi laps roundabout eleven times to win a row', 'The driver has a theory about roundabouts, and the passenger had to sit through all of it. We have seen one, and it was round.'],
    ['Passenger is shown a roundabout, eleven times', 'The driver had a theory about roundabouts, and wished to be thorough. One has been shown holiday photographs in the same spirit.'],
  ],
  'Taxi ride now includes quiz': [
    ['Cabbie springs a quiz on passenger!', 'First there were leaflets about roundabouts, and then there were questions about the leaflets. Nobody gets into a taxi to learn.'],
    ['Passenger is examined on the driver’s leaflets', 'The leaflets were about roundabouts, and there were questions afterwards. One had thought that Mr Ruckus did our worst printing.'],
  ],
  'Passenger nods in right places': [
    ['Passenger gets money off for nodding', 'All they did was agree with the driver’s theory about roundabouts, and the fare came down. This is how cabbies get their ideas.'],
    ['Passenger nods at a driver, and the fare falls', 'The passenger nodded all through the driver’s theory, and something came off the fare. One has kept a marriage going on less.'],
  ],
  '“That’s what they want us to think”': [
    ['Revealed: the magic words that make taxis free', 'A passenger told the driver “That’s what they want us to think”, and off went the meter. Cabbies do not want this getting out.'],
    ['Passenger agrees with a driver, and rides free', '“That’s what they want us to think,” they said, and the driver turned off the meter. One shall try it at the dressmaker’s.'],
  ],
  'Man finally asked to go on': [
    ['Somebody finally told Norman Flatley to go on', 'No passenger had told Norman to go on before. He needed a moment, and then he turned off the meter. We fear that he is still going.'],
    ['Norman Flatley is listened to', 'Nobody had ever listened to Mr Flatley before, and he charged nothing for the ride. One was moved, until one recalled the subject.'],
  ],
  'Passenger is one of them': [
    ['Passenger thrown out of taxi as “one of them”!', 'The passenger did not want Norman Flatley’s theory, so he stopped the car. We asked who “they” are. He said that we would say that.'],
    ['Passenger is put out of Norman Flatley’s taxi', 'The passenger had declined Norman Flatley’s theory, and he stopped the car. One had been waiting for somebody to say it.'],
  ],

  /* The procession */
  'Stranger gives reading at funeral': [
    ['Stranger from a taxi gives reading at funeral', 'A cab got stuck behind the hearse, and somebody handed the passenger an order of service. By then they were on it. Who checks?'],
    ['Passenger gives a reading at a funeral', 'The passenger’s taxi had only been stuck behind the hearse. That is the danger of following anything respectfully.'],
  ],
  'Late passenger leads funeral': [
    ['Taxi overtakes funeral and ends up leading it!', 'The passenger only wanted to get past, and finished up giving the eulogy. We would like to know if they got his name right.'],
    ['Passenger says a few words at a funeral', 'Their taxi had tried to pass the hearse, and found itself at the front. They gave the eulogy, since somebody had to.'],
  ],
  'Hearse takes it personally': [
    ['Hearse overtakes taxi in road rage horror!', 'A taxi overtook a funeral, so the hearse overtook the taxi and slammed on its brakes. For once, this newspaper is with the hearse.'],
    ['Hearse declines to be overtaken', 'The hearse passed the taxi in return, and braked. There is such a thing as an order of precedence.'],
  ],
  'Taxi overtakes funeral, sadly': [
    ['Taxi overtakes funeral with eyes on the floor', 'Everybody in the car bowed their heads as they passed the hearse, and that includes the driver. Somebody should have looked up.'],
    ['Taxi overtakes a funeral, with regret', 'Everybody in the car bowed their heads as they passed the hearse. No taxi has ever been so tactful at speed.'],
  ],
  'Funeral turns into race': [
    ['Hearse and taxi race each other to funeral!', 'The hearse and the taxi were both late, and everyone agreed that it was what he would have wanted. So why will nobody say who won?'],
    ['Hearse races a taxi, as both were late', 'Everybody agreed that the deceased would have wanted it. One hopes that he was asked.'],
  ],
  'Dead man free on Thursday': [
    ['Cabbie makes plans with dead man for Thursday!', 'Mr Vesper knew the man in the hearse, and says that they will catch up then. We are telling our readers to stay in.'],
    ['Mr Vesper makes plans with the deceased', 'Mr Vesper knew the gentleman in the hearse, and is to see him on Thursday. One does admire a person who keeps in touch.'],
  ],
  'Nun does funeral through window': [
    ['Nun conducts drive-by funeral!', 'Sister Bernadette did a quick service from her taxi window, and the mourners waved her past. Does anybody get out of a car now?'],
    ['Sister Bernadette holds a very short funeral', 'The sister took the service through the window of her taxi, and was waved on. It is the length that one has always recommended.'],
  ],
  'Taxi follows funeral to buffet': [
    ['Cabbie gatecrashes funeral for the buffet!', 'Barry Crumb followed the mourners all the way there with a passenger in the back. We are waiting to hear about the quiche.'],
    ['Mr Crumb pays his respects to the buffet', 'Mr Crumb followed a funeral the whole way to the sandwiches. That sort of devotion cannot be taught.'],
  ],
  'Airhorn a hit at funeral': [
    ['Family demands more airhorn at funeral!', 'DJ Handbrake played the mourners something respectful, with an airhorn in it, and they wanted it again. We despair of this city.'],
    ['Mourners ask to hear the airhorn again', 'DJ Handbrake had played something respectful, with a horn in it. One has altered one’s will to prevent this.'],
  ],

  /* Flagged down */
  'Man with arrow in hat says he’s fine': [
    ['Taxi drives past man with an arrow in his hat!', 'A man with an arrow in his hat put his thumb up. The driver wished him luck and carried on. Whatever happened to stopping?'],
    ['Gentleman with an arrow insists that he is well', 'The gentleman gave a taxi a thumbs up, after some practice. It is exactly how one ought to behave with an arrow.'],
  ],
  'Injured man unhappy with coat': [
    ['Arrow victim bleeds on coat, then insults it!', 'A passenger gave a wounded man a lift, and he asked for a different one to bleed on. Give that man a medal for cheek.'],
    ['Injured gentleman has views on a coat', 'The gentleman bled on the passenger’s coat, and asked whether they had another. He was in a poor way, but he had kept his standards.'],
  ],
  'Hospital shuts for lunch': [
    ['Hospital shuts for lunch on man with an arrow in', 'A taxi rushed the man to hospital and found the door locked, so they had to try another one. We hope that the soup was worth it.'],
    ['Hospital is found to be at luncheon', 'The hospital had closed, and a gentleman with an arrow in him was driven to another. One never calls before two.'],
  ],
  'Passenger given arrow': [
    ['Passenger keeps the arrow that shot a man!', 'A wounded man was dropped at the hospital, and handed the arrow over with some cash. That is evidence, and now it is an ornament.'],
    ['Passenger is given an arrow, with thanks', 'The arrow came from a gentleman whom they had taken to hospital. It will want a small plinth.'],
  ],
  'Man with arrow is the mayor': [
    ['Mayor shot in the hat with an arrow!', 'A taxi picked the mayor up, and every light on the way was green. So he could always do that, and he never told us.'],
    ['Mayor is collected from the roadside', 'The mayor had an arrow through his hat, and every light was green from there. One had always said that the hat was a mistake.'],
  ],
  'Arrow out before lights change': [
    ['Doctor pulls arrow out of man at the lights!', 'Dr Lena Voss had finished before the lights went green, and he paid her on the spot. That is quicker than getting past reception.'],
    ['Dr Voss removes an arrow at the lights', 'The doctor had it out before the lights changed, and the gentleman paid on the spot. One usually sends a cheque, by and by.'],
  ],
  'Arrow comes out like a cork': [
    ['Tiny pulls arrow out of man like a cork!', 'The man was very brave about it, and it was Tiny who had to sit down. Will somebody please get Tiny Morwenna a biscuit?'],
    ['Tiny Morwenna draws an arrow like a cork', 'The gentleman was very brave, and she had to sit down. One is the same after a good Burgundy.'],
  ],
  'Passenger finishes journey in boot': [
    ['Passenger flees to boot as stranger gets hungry!', 'The taxi had picked up a man with an arrow in him, and he went very quiet. We would have locked that boot from the inside.'],
    ['Passenger completes the journey in the boot', 'The injured gentleman on the back seat had become hungry. One must always ask about diets beforehand.'],
  ],

  /* Update available */
  'Taxi comes back as fridge': [
    ['Robot taxi turned off and on, returns as fridge!', 'CABBY was only meant to be installing an update. It is the first taxi in this city that anybody would want at home.'],
    ['CABBY finds its true calling as a refrigerator', 'CABBY was switched off, and that is how it came back. It is already better company.'],
  ],
  'Taxi introduces itself again': [
    ['Robot taxi says hello twice to same passenger', 'CABBY was turned off and on, and then did its whole introduction again from the top. Even the mayor stops after one.'],
    ['CABBY introduces itself a second time', 'CABBY had been restarted, and had forgotten the passenger completely. One has the same trouble with ambassadors.'],
  ],
  'Taxi says nothing happened': [
    ['Robot taxi conks out, then pretends it did not!', 'CABBY came back on, and would not talk about it. It is new to the taxi trade, and it is learning fast.'],
    ['CABBY goes blank, and denies it', 'CABBY went quite blank, came back and pretended otherwise. It will do very well in society.'],
  ],
  'Taxi forgets speed limit': [
    ['Robot taxi forgets there is a speed limit!', 'CABBY was turned off and on, and the speed limit was the one thing it lost. Every cabbie in this city has the same fault.'],
    ['CABBY forgets the speed limit', 'CABBY was restarted, and could not recall that there was one. One has had chauffeurs like that, after lunch.'],
  ],
  'Taxi no longer supports roads': [
    ['Robot taxi gives up on roads!', 'CABBY’s new version does not support them, and somebody is coming to take it away. It is a car. Roads were the whole idea.'],
    ['CABBY gives up roads', 'The new version does not support roads, and somebody is coming to collect it. One gave up bridge in much the same way.'],
  ],
  'Kidneys covered on page 61': [
    ['Read page 61! Robot taxi wants our kidneys', 'CABBY’s new terms are ninety pages long, and nobody ever reads them. We read one page, and we are going no further.'],
    ['CABBY’s terms run to ninety pages, and a kidney', 'The passenger was asked to accept them all. One found the prose rather flat until page 61.'],
  ],
  'Taxi no longer scared of bridges': [
    ['Robot taxi was scared of bridges all along!', 'An update has cured CABBY’s fear of bridges, and nobody told us. We dread to think how many it has crossed with its eyes shut.'],
    ['CABBY gets over its fear of bridges', 'Nobody had known that CABBY was afraid of bridges. It is always the quiet ones.'],
  ],
  'Taxi discovers overtaking': [
    ['Robot taxi learns to overtake!', 'CABBY used to wait its turn, and then somebody updated it. They have spent a fortune on turning it into a cabbie.'],
    ['CABBY discovers overtaking', 'The new version has taught it ambition. One remembers when it knew its place, which was behind.'],
  ],

  /* Soup */
  'Passenger hits all the bollards': [
    ['Passenger wipes out an entire row of bollards!', 'Barry Crumb was having his soup, so somebody else had to steer. This is the true cost of soup, and nobody is talking about it.'],
    ['Passenger is introduced to the bollards', 'The passenger was steering while Mr Crumb had his soup, and clipped a bollard. For the sake of symmetry, they clipped the rest.'],
  ],
  'Taxi overtaken on foot': [
    ['Pedestrians overtake taxi as passenger drives', 'Barry Crumb was having his soup, so somebody else had to steer, and people were walking past. At last, a safe pair of hands.'],
    ['Passenger proves a very careful driver', 'The passenger steered while Mr Crumb had his soup, and was overtaken by people on foot. One should never be seen to hurry.'],
  ],
  'Passenger drives better than driver': [
    ['Passenger drives taxi better than the cabbie!', 'Barry Crumb needed both hands for his soup, so a member of the public took over. We have been saying this for years.'],
    ['Passenger drives better than Mr Crumb', 'The passenger had taken over while Mr Crumb had his soup. It is not a crowded field.'],
  ],
  'Passenger drives, driver has seconds': [
    ['Cabbie eats soup twice while passenger drives!', 'Every light was green, and Barry Crumb sat there with a second bowl. We only want to know which of them paid the fare.'],
    ['Mr Crumb has more soup, as the passenger drives', 'The passenger was driving at the time, and every light was green. One always eats better when somebody else is working.'],
  ],
  'Crime scene was soup': [
    ['Bloodbath in taxi turns out to be tomato soup', 'Barry Crumb’s passenger was wearing his lunch. We had already printed the front page, and it was a good one.'],
    ['Passenger wears Mr Crumb’s tomato soup', 'The soup gave the impression of a crime. Red is such a difficult colour to carry.'],
  ],
  'Passenger left holding soup': [
    ['Cabbie hands passenger hot soup and forgets it', 'Barry Crumb has shown no sign of wanting it back. First they take the fare, and then they take away the use of our hands.'],
    ['Passenger is given soup to hold, indefinitely', 'The soup is very hot, and Mr Crumb shows no sign of wanting it back. One inherited a house on similar terms.'],
  ],
  'Passenger trusted with soup': [
    ['Passenger gets money off for holding soup!', 'Barry Crumb cut the fare for a passenger who kept hold of his lunch. It starts with soup, and it always ends in stew.'],
    ['Passenger is trusted with Mr Crumb’s soup', 'Holding the soup is the highest honour that he has to give, and it came with a discount.'],
  ],
  'Driver shares soup recipe': [
    ['Cabbie gives away soup, recipe and the fare!', 'Barry Crumb fed his passenger, shared his secret and handed back the money. Nobody is that nice. Somebody test that soup.'],
    ['Mr Crumb’s soup is found to be excellent', 'Mr Crumb gave the passenger the recipe, and the fare back. One has suggested that one’s cook drive about a little.'],
  ],

  /* Settle something */
  'Couple go quiet': [
    ['Keith and Marge go quiet, and city fears worst', 'The couple were arguing in their taxi about a caravan, and now there is silence. It was never about a caravan.'],
    ['Keith and Marge fall silent', 'The silence is much worse than the arguing. One knows that silence. In our house it was called Christmas.'],
  ],
  'Couple agree it’s the passenger': [
    ['Keith and Marge agree at last: blame passenger!', 'The couple had never seen eye to eye until they had a passenger to be cross with. This newspaper was founded on the same idea.'],
    ['Keith and Marge unite against the passenger', 'The couple have found that neither of them cares for the passenger. It so often takes somebody from outside to save a marriage.'],
  ],
  'Taxi waits for two apologies': [
    ['Marge stops taxi until everybody says sorry!', 'Marge pulled over, and would not budge until she had two apologies. One of the guilty parties was not even married to her.'],
    ['Marge is apologised to, twice', 'Marge had pulled over until both Keith and the passenger said sorry. One does so admire a woman who can wait.'],
  ],
  'Woman won’t share map': [
    ['Passenger backs Keith, and Marge keeps the map!', 'Keith was very grateful, which was nice for everybody until they needed to turn left. Always find out who has the map.'],
    ['Passenger sides with Keith, but not with the map', 'The passenger had agreed with Keith, who was grateful. Marge had the map, and was not.'],
  ],
  'Man allowed to put foot down': [
    ['Marge lets Keith put his foot down, just once', 'Marge let Keith go fast one time, and that is how it starts. They said “just this once” about the bypass, and it is still there.'],
    ['Keith is permitted to hurry', 'Keith put his foot down, and Marge allowed it, this once. One allowed it once oneself. There is still a mark in the hall.'],
  ],
  'Man finally suggests quicker way': [
    ['Keith knew a quicker way all along!', 'Nobody had ever agreed with Keith before, and somebody did, and he knew a quicker way. We dread to think what else he is hiding.'],
    ['Keith is agreed with, and blossoms', 'Nobody had ever agreed with Keith before, and he showed them a quicker way. One ought to agree with people more. One shan’t.'],
  ],
  'One of couple says thank you': [
    ['Mystery “thank you” heard in front of taxi!', 'Keith or Marge thanked the other one, and the passenger was too scared to look up. We will protect the identity of whoever it was.'],
    ['Keith or Marge says thank you', 'The passenger thought it wiser not to look up and see who had said it. An ambassador could not have handled it better.'],
  ],
  'Couple hold hands across gearstick': [
    ['Keith and Marge caught holding hands at wheel!', 'Keith and Marge held hands across the gearstick, with a passenger in the back. There is a time for that, and it is not third gear.'],
    ['Keith and Marge are seen holding hands', 'The couple did it across the gearstick, and charged nobody for the ride. One will be quite all right in a moment.'],
  ],

  /* At the lights */
  '{driver} obeys speed limit, sighs': [
    ['Kev Pickett obeys speed limit and sulks', 'Kev sighed at every lamp post on the way. The public paid for those lamp posts, Kev, and they deserve better.'],
    ['Kev Pickett drives nicely, for once', 'Kev had been asked to, and he sighed at every lamp post. It is the nearest that road has come to poetry.'],
  ],
  '{driver} wins race into river': [
    ['Kev Pickett wins street race, lands in river!', 'The finish line was under water, and so is his taxi, up to the doors. He is the champion, and he can swim home with the cup.'],
    ['Kev Pickett is first into the river', 'The race finished in the river, and Kev won. One does not expect to see him overtaken.'],
  ],
  'Milk float wins street race': [
    ['Kev Pickett beaten by a milk float!', 'Kev raced a rival away from the lights, and the milk went past them both. We demand to know what is under that bonnet.'],
    ['Milk float wins a street race, modestly', 'Kev Pickett and another gentleman were some way behind. One has always backed dairy.'],
  ],
  'Street race ends in friendship': [
    ['Street racers finish level and become friends!', 'Kev Pickett and his rival swapped numbers instead of insults. We had sent a man to photograph the crash, and he cried.'],
    ['Street race ends in friendship, and two weddings', 'Kev Pickett and his rival finished level, and will be attending each other’s. One’s first thought is for the parking.'],
  ],
  'Taxi wins race by a street': [
    ['Kev Pickett wins street race by a whole street!', 'People live on that street, and one of them was his passenger. We say ban racing, and well driven.'],
    ['Kev Pickett wins a race by a street', 'The street was the passenger’s own. One congratulates it on its composure.'],
  ],

  /* One way */
  'Old Toll seen twice in one day': [
    ['Taxi goes round Old Toll twice, thanks to signs', 'Old Toll is all one way, so the passenger saw the whole place and then saw it again. We suspect the gift shop.'],
    ['Passenger sees Old Toll, and sees it again', 'Old Toll is very pretty, and it only goes one way. One has cousins like that.'],
  ],
  'Museum gains taxi': [
    ['Taxi reverses into museum, and museum keeps it!', 'The museum has put a rope round the taxi already. It is the right place for one, next to all the other things that no longer work.'],
    ['Museum acquires a taxi, with passenger', 'The taxi arrived backwards, and there is now a rope round it. One finds the passenger a little overlit.'],
  ],
  'Horse stuck since 1840': [
    ['Horse trapped in one-way system since 1840!', 'A taxi met a horse in Old Toll, coming the other way with its cart. This newspaper will have it home by Christmas.'],
    ['Horse has been waiting in Old Toll since 1840', 'The horse met a taxi coming the other way, and did not complain. The taxi managed rather less.'],
  ],
  'Taxi was facing the right way': [
    ['Taxi escapes ticket for reversing down street', 'The street was one way, but the cab was “technically” facing the right way. We have looked up “technically”, and it means guilty.'],
    ['Taxi obeys a one-way street, technically', 'The taxi reversed all the way down, and so was always facing as instructed. It is how the law likes to be obeyed.'],
  ],
  'Taxi leaves town backwards': [
    ['Taxi jumps the entire queue in reverse!', 'The taxi backed out of Old Toll past everybody, and nobody stopped it. They thought it was leaving, and they were so happy.'],
    ['Taxi leaves Old Toll backwards', 'The taxi reversed past the entire queue. One leaves the presence of a queen in the same way, though without indicating.'],
  ],

  /* Baggage reclaim */
  'Family waves at taxi, four times': [
    ['Taxi trapped with luggage on airport roundabout!', 'The taxi took four laps to get out, and one family waved every time. Nobody at an airport is that happy without a reason.'],
    ['Family waves at the same taxi four times', 'The taxi was going round the airport roundabout with the luggage. By the third lap one would have had to send a card.'],
  ],
  'Man in suitcase isn’t in Lisbon': [
    ['Man found in suitcase thinks he is in Lisbon!', 'A taxi passenger picked the case up at the airport roundabout, and had to break the news. Who zips up a man and sends him here?'],
    ['Gentleman arrives by suitcase', 'A man climbed out and asked if this was Lisbon, and the passenger had to tell him. There is never a good moment.'],
  ],
  'Owner chases own suitcase': [
    ['Suitcase chase on the airport roundabout!', 'A passenger grabbed the wrong case, and its owner ran after them for lap after lap. For once we are cheering for the pedestrian.'],
    ['Suitcase’s owner chases a passenger in circles', 'The case’s owner pursued the passenger round and round the roundabout. One’s own say “Not mine”, and are never troubled.'],
  ],
  'Eleven hotel towels found': [
    ['Eleven hotel towels found in suitcase!', 'The case came off the airport roundabout, with the cash that its owner had saved on towels. How wet does one man get?'],
    ['Suitcase contains eleven towels, all from hotels', 'The money that he had saved on towels was in there too. One takes only the slippers.'],
  ],
  'Holiday money having nice time': [
    ['Somebody’s holiday money goes home in a taxi', 'A passenger took a case off the airport roundabout, and it was full of money. Somewhere there is a man in shorts with nothing.'],
    ['Holiday money goes home with a stranger', 'The money was in a suitcase at the airport, and is now with the passenger. One is told that it prefers the company.'],
  ],

  /* The gull */
  'Nobody here is from here': [
    ['Nobody in Layby-on-Sea knows the way!', 'A gull had the driver’s phone, so the passenger asked the way, and everybody was on holiday. Who is running that town, the gulls?'],
    ['Nobody at the seaside is from the seaside', 'Everybody that the passenger asked was on holiday. A gull had the driver’s telephone all the while, and nobody thought to ask it.'],
  ],
  'Gull takes taxi': [
    ['Seagull steals phone, books taxi and drives off!', 'The gull left the passenger standing at the kerb. We have seen worse behaviour from cabbies, and we have seen it today.'],
    ['Gull takes the passenger’s taxi', 'The gull had made a booking, on the driver’s telephone. One cannot argue with a bird that plans ahead.'],
  ],
  'Gull wants chips, gets chips': [
    ['Gull holds phone to ransom for chips!', 'The passenger queued for chips and paid up. This newspaper does not negotiate with gulls, and now every gull there will want some.'],
    ['Gull’s demands are met with chips', 'The gull was holding the driver’s telephone, and somebody had to go and queue. One has known divorces settled for more.'],
  ],
  'Gull swaps phone for sandwich': [
    ['Gull swaps stolen phone for a sandwich!', 'The passenger handed over their own lunch to get the driver’s phone back. We call that crime, and the gull calls it catering.'],
    ['Gull is quite reasonable about a telephone', 'The gull gave the telephone back for the passenger’s sandwich. One wishes that builders were so straightforward.'],
  ],
  'Gull finds quicker route': [
    ['Gull steals phone, and finds a quicker route!', 'The gull knows the roads better than the cabbie does, and it will not say how. Somebody give that bird a licence.'],
    ['Gull finds a taxi a quicker route', 'The gull had the driver’s telephone, found a quicker route and would not say how. The competent never explain.'],
  ],
  'Gull returns three phones': [
    ['Seagull caught with three stolen phones!', 'Tiny Morwenna held out her hand, and the gull gave back hers and then two more. If a gull has robbed anybody today, call her.'],
    ['Gull gives up three telephones to Tiny Morwenna', 'Tiny had only held out her hand. Confession is so good for the feathers.'],
  ],
  'Man and gull get talking': [
    ['Cabbie makes friends with thieving gull!', 'The gull had Barry Crumb’s phone, so he offered it a chip, and now they are chatting. Which of them is the bad influence?'],
    ['Mr Crumb finds a kindred spirit in a gull', 'The two of them fell into conversation over a chip. They have a great deal in common, though one of them flies.'],
  ],

  /* The underpass */
  'Underpass gets ferry service': [
    ['Taxi charged to cross a flooded road by dinghy!', 'The man rowing the dinghy goes slowly, and tells his passengers about the last lot. He will not say how it ended for them.'],
    ['Taxi crosses the underpass behind a dinghy', 'The man in the dinghy spoke all the way over of the last people he took. In such cases one tips, and does not ask.'],
  ],
  'Taxi makes good boat': [
    ['Taxi floats off down the underpass!', 'The taxi has never handled so well, and it is going the wrong way. We said they should be sunk, and now we find that they float.'],
    ['Taxi takes to the water', 'The underpass had flooded, and the car has never handled better. It is going the wrong way, like most yachtsmen.'],
  ],
  'Fish found in taxi, not worried': [
    ['Fish found in taxi, and it is not even worried!', 'The fish swam in at the flooded underpass and settled by a passenger’s foot. That is not the calm of a fish on its first ride.'],
    ['Fish travels by taxi, and is unmoved', 'The fish came in with the flood, and sat beside the passenger’s foot without concern. Breeding will tell.'],
  ],
  'Passenger puts feet up': [
    ['Passenger puts feet up as underpass floods!', 'The passenger rode through it like royalty while the rest of us waded. Some of us are still wearing the socks.'],
    ['Passenger puts their feet up in the taxi', 'The underpass had flooded, so for once there was a reason. One hopes that they have since been put down.'],
  ],
  'Taxi gets river to itself': [
    ['Taxi hogs flooded road as sensible people stop', 'The taxi drove straight into the water, and got there first. This newspaper cannot condone it, and is sick that it worked.'],
    ['Taxi enjoys a private river', 'The underpass had flooded, and everybody else had stopped. One simply outlasts the others.'],
  ],
  'Taxi now a submarine': [
    ['Kev Pickett’s taxi becomes a submarine!', 'Kev drove into a flooded underpass, and for a moment it was a boat. We have timed the moment, and it was a short one.'],
    ['Kev Pickett’s taxi goes under', 'The taxi was briefly a boat, and is now a submarine. One admires anybody who keeps trying new things.'],
  ],

  /* By smell */
  'Taxi overtaken by pram': [
    ['Taxi overtaken in fog by runaway pram!', 'First a man went past on foot, and then his pram went past without him. That makes two overtakes, and one of them was asleep.'],
    ['Taxi is passed by a gentleman, and then his pram', 'The road was foggy, and they came separately. One did wonder whether to say something, and to which.'],
  ],
  'Passenger leads wrong car through fog': [
    ['Passenger guides wrong car through the fog!', 'The passenger walked in front of a taxi for ages, and it was not even theirs. Somebody got a free guide, and never said a word.'],
    ['Passenger escorts a better car through the fog', 'The passenger was walking ahead of what they took to be their taxi. It was a nicer one, so one quite understands.'],
  ],
  'Taxi joins search for dog': [
    ['Taxi follows man with torch, and he is lost too!', 'The man was out in the fog looking for his dog, and had no idea that he was leading anybody. Has anyone seen the dog?'],
    ['Taxi helps a gentleman to look for his dog', 'The taxi had been following his torch through the fog, in the belief that he knew the way. One does this with governments.'],
  ],
  'Passenger finds road by falling': [
    ['Passenger falls off kerb and finds the road!', 'The fog is so thick that this is now how people find the road. We pay for street lamps, and we steer by bruises.'],
    ['Passenger locates the road by falling into it', 'There was fog, and then there was the kerb. Great discoveries are always made by somebody not looking.'],
  ],
  'Fog lifts for nine seconds': [
    ['Fog lifts for nine seconds, then comes back!', 'A taxi was nearly there, and its passenger got one good look before it closed in again. Somebody is working that fog.'],
    ['Fog lifts, and thinks better of it', 'There was a view for nine seconds, and the taxi was nearly there. One has had whole holidays with less.'],
  ],
  'Driver hadn’t noticed fog': [
    ['Norman Flatley drives into thick fog flat out!', 'Norman has never believed what he can see, so it makes no difference to him. It made a difference to his passenger.'],
    ['Norman Flatley is unaware of the fog', 'Mr Flatley has never trusted what he can see, and so he was not missing anything.'],
  ],
  'Fog says it’s with the driver': [
    ['The fog moves aside for this cabbie!', 'The fog let Mr Vesper straight through, as if it knew him. We cannot see our own feet, and we would like to know who he spoke to.'],
    ['Mr Vesper and the fog are acquainted', 'The fog stood aside for his taxi, and closed again behind him. One understands that they may have come together.'],
  ],

  /* Which blue? */
  'Taxi plays in goal': [
    ['Football fans put a taxi in goal!', 'The passenger told them that they had no interest in football, so forty supporters explained it to them, with the car as goalkeeper.'],
    ['Football is explained, using a taxi', 'The passenger had said that they did not care for football. The car was put in goal, and did no worse than most.'],
  ],
  'Passenger used as ball': [
    ['Fans use passenger as football!', 'Forty supporters asked which blue the passenger followed, and it was the wrong one. The referee, as usual, was looking elsewhere.'],
    ['Passenger takes part in football, as the ball', 'The passenger had named the wrong blue to forty supporters, and was the ball. It is so important to find one’s position.'],
  ],
  'Fans add verse about taxi': [
    ['Passenger made to sing nine-verse football song!', 'Forty fans would not let the taxi go until it was finished, and one of the verses is about the taxi. Not one is about us.'],
    ['Football song acquires a verse about a taxi', 'There are nine verses in all, and the passenger had to sing every one. One understands that the third has a tune.'],
  ],
  'Fans kiss taxi': [
    ['Football fans kiss a taxi!', 'The passenger named the right blue, so forty of them queued up at the bonnet. We hope that they know where it has been.'],
    ['Football supporters kiss a taxi on the bonnet', 'The passenger had named the correct blue. It is rather more affection than the car is used to.'],
  ],
  'Fans carry taxi past traffic': [
    ['Football fans pick up taxi and run off with it!', 'Football fans carried a taxi past the traffic because its passenger follows the right blue. Football has finally done some good.'],
    ['Taxi is carried past the traffic by admirers', 'Football supporters took a taxi past all the traffic. One’s grandmother travelled that way, with fewer songs.'],
  ],
  'Rival fans hug, blame DJ': [
    ['Rival fans hug in street, and DJ is to blame!', 'DJ Handbrake played the one song that both blues know. Then they threw coins at him, and missed on purpose. It is sickening.'],
    ['Rival supporters are moved by DJ Handbrake', 'DJ Handbrake played the one song that they share, and there was embracing. Coins were thrown, and politely missed.'],
  ],
  'Woman supports referee': [
    ['Tiny tells forty fans she supports the referee!', 'Forty fans had demanded to know which blue she was. Nobody said another word, and it was derby day.'],
    ['Tiny Morwenna declares for the referee', 'Forty football supporters had asked her, and not one had a further question. It is how one closes a subject.'],
  ],

  /* The bus stop */
  'Short word mouthed at taxi': [
    ['Taxi leaves thirty people stranded at bus stop!', 'The taxi had empty seats, and it drove straight by. Somebody mouthed a word at it that we cannot print, but we do agree with it.'],
    ['A word is mouthed at a passing taxi', 'The word was a short one, from a bus stop with thirty people at it. One did not need the sound.'],
  ],
  'Taxi is now a bus': [
    ['Taxi lets in three people and turns into a bus!', 'The taxi now has to stop at every stop. At last, there is one in this city that goes where it is told.'],
    ['Taxi becomes a bus, by being kind', 'The taxi had offered three people a lift from the bus stop, and now has to call at all the others. One should never begin.'],
  ],
  'Taxi route goes to vote': [
    ['Democracy breaks out in taxi, and takes ages!', 'Three strangers from a bus stop wanted to go three different ways, so they held a vote. We demand a recount.'],
    ['Taxi holds a vote on where it is going', 'Three strangers had got in, and wished to go three different ways. One sees now why it had never been tried.'],
  ],
  'Strangers chip in': [
    ['Strangers share taxi and all pay their way!', 'Three people got in at the bus stop, and every one of them chipped in without an argument. We are having the water tested.'],
    ['Strangers in a taxi all contribute', 'The strangers had been collected from a bus stop, and each of them gave something. Nobody even had to be looked at.'],
  ],
  'Bus driver takes over taxi': [
    ['Striking bus driver seizes taxi, uses bus lane!', 'The bus driver got in as a passenger and could not help herself. She was better than the cabbie, and we promised not to tell him.'],
    ['Bus driver takes the wheel of a taxi', 'The bus driver had only been given a lift, and could bear it no longer. She used the lane provided.'],
  ],

  /* The away end */
  'Passenger learns the words': [
    ['Football fans rock taxi until passenger sings!', 'Six hundred fans kept it up, very gently, until the poor soul inside knew all the words. Schools should try it.'],
    ['Passenger is taught a football song', 'Six hundred supporters rocked the taxi, gently, until the words were learned. One’s piano teacher was less patient.'],
  ],
  'Six hundred fit in one taxi': [
    ['Six hundred fans squeeze into a single taxi!', 'The whole away end got in, and the passenger who was paying for it had to ride on the roof. That is taxis all over.'],
    ['Taxi gives six hundred people a lift', 'There was room for all the football supporters inside, and for the passenger on the roof. One had no idea that it was so spacious.'],
  ],
  'Drum gets seat': [
    ['Drum gets seat in taxi while passenger stands!', 'The away end let their drum in first. They have already had our bus lanes, and now they are giving our seats to percussion.'],
    ['Passenger gives up their seat for a drum', 'The drum had come a long way for the match. One always stands for a guest.'],
  ],
  'Drum pays its own fare': [
    ['Football drum pays its own taxi fare!', 'The drum got in with the away end, sat down and paid its way. It has better manners than most of the council, and a better beat.'],
    ['Drum settles its account with a taxi', 'The drum had travelled with the football supporters, and paid its way. One has dined with percussionists who did not.'],
  ],
  'Taxi runs on six hundred fans': [
    ['Six hundred fans push taxi to its top speed!', 'The fans pushed it faster than it has ever gone. Every cabbie will want some now, and there are simply not enough to go round.'],
    ['Taxi is propelled by the public', 'Six hundred football supporters pushed it, and it has never gone so well. One had wondered what they were for.'],
  ],

  /* A slow man */
  'Man waves hand off': [
    ['Dead man waves at taxi, and his hand flies off!', 'The driver went round the dead man and carried on. Somebody has to pick that up, and the council says that it is not them.'],
    ['Farewell wave is overdone by a dead gentleman', 'The gentleman’s hand went with it, and the taxi drove on. A nod is quite sufficient.'],
  ],
  'Four hundred dead want front seat': [
    ['Four hundred dead all want the front seat!', 'A taxi stopped to give one of them a lift, and the rest were right behind him. It is the same with the living, and with buses.'],
    ['Four hundred of the dead ask for the front seat', 'Four hundred of them each said please to a taxi driver. One would settle for half of that in the living.'],
  ],
  'Dead man eats headrest': [
    ['Dead man eats taxi!', 'A dead man was offered a lift, sat down nicely and started on the headrest. He said that he was sorry, and then he had some more.'],
    ['Dead guest in a taxi eats the headrest', 'The gentleman was dead, and apologised as well as he could. Somebody ought to have offered him something sooner.'],
  ],
  'Dead man pays his fare': [
    ['Dead man is best taxi passenger in the city!', 'The dead man sat quietly, bothered nobody and paid his share. The living should be ashamed, and so should whoever was driving.'],
    ['Dead gentleman pays his way', 'The gentleman sat quietly in the taxi, and paid in very old money. One always prefers it.'],
  ],
  'Passenger dead, for traffic purposes': [
    ['Passenger plays dead to beat the traffic!', 'The passenger put a dead man in the front, and the others moved aside for one of their own. It is a scandal, and it does work.'],
    ['Passenger passes for dead, in traffic', 'The dead took the passenger for one of their own, and cleared the road at once. It is all a question of whom one sits with.'],
  ],
  'Dead man sees doctor, pays': [
    ['Dead man gets a doctor before the rest of us!', 'Dr Lena Voss took his pulse in her taxi, and he paid at once. We have been on hold since nine this morning, and we are alive.'],
    ['Dr Voss examines a dead gentleman', 'Dr Voss took his pulse, for the paperwork, and he paid at once. She has had worse patients, and later ones.'],
  ],
  '“Evening, sir,” says dead man': [
    ['Why do the dead call this cabbie “sir”?', 'A dead man said good evening to Mr Vesper, and then ordered the others off the road. Nobody is that polite to a taxi driver.'],
    ['Mr Vesper is recognised by the dead', 'One of the dead called him “sir”, and had the road cleared. One can always tell by the staff.'],
  ],
  'Dead prefer pies': [
    ['Barry Crumb’s pies save city from the dead!', 'Barry gave a pie to a dead man, and now none of them will eat anything else. It hurts us to say it, but well done, Barry.'],
    ['The dead come round to pies', 'Mr Crumb offered one of them a pie, and it was preferred. The passenger is trying not to ask to what.'],
  ],

  /* A fare from above */
  'Aliens take crisp': [
    ['Aliens cross the galaxy to steal a crisp!', 'Aliens lifted a taxi into the air, scanned it and left with one crisp. They could have had the driver, and they went for the crisp.'],
    ['Visitors from space leave with a crisp', 'The visitors had searched the whole taxi, and took it away for analysis. There was nothing else in the car worth having.'],
  ],
  'Taxi returned to wrong week': [
    ['Aliens put taxi back in the wrong week!', 'The aliens’ mistake has been sorted out, but the passenger had to fill in a form. So there are councils in space as well.'],
    ['Taxi is returned to the wrong week', 'The taxi’s visitors from above had been careless, and there was a form. One would have kept quiet, and gone to the races.'],
  ],
  'Aliens struggle with seatbelts': [
    ['Aliens defeated by a taxi seatbelt!', 'The aliens have crossed the stars with all those arms, and not one of them can do up a buckle. And we were told to be frightened.'],
    ['Guests from space are defeated by seatbelts', 'The guests had a great many arms between them, and no idea where to put any. One was the same at one’s first ball.'],
  ],
  'Aliens pay fare in unknown metal': [
    ['Aliens pay taxi fare in mystery metal!', 'The metal is not on any list, and the driver took it without a murmur. The same cabbies will not take a slightly torn note from us.'],
    ['Visitors from space pay in a new sort of metal', 'The metal is not on the list, and it is a little showy, but then they have only just arrived.'],
  ],
  'Taxi briefly leaves planet': [
    ['Traffic so bad that taxi goes via space!', 'Aliens took a taxi off the planet and had it back within a minute. It was quicker than the ring road, and the council should resign.'],
    ['Taxi goes abroad to avoid the traffic', 'The taxi left the planet for a minute, with some visitors, and came back. One goes in August.'],
  ],
  '{driver} was right': [
    ['Norman Flatley was right about the aliens!', 'The aliens know Norman by name, and gave his taxi a lift. We called him a crank on page one, and we apologise on page nineteen.'],
    ['Visitors from space ask for Norman Flatley', 'The visitors knew him by name, and took his taxi the quick way. One has been going to the wrong lectures.'],
  ],
  'Taxi gets spaceship’s number': [
    ['Robot taxi swaps numbers with a spaceship!', 'CABBY was carried as far as the lights in a spaceship’s beam. If this is how the invasion starts, it will start with a dinner.'],
    ['CABBY exchanges numbers with a spaceship', 'CABBY was seen as far as the lights, by beam. It is early days, but there is talk.'],
  ],

  /* In the road */
  'Tentacle was after a bus': [
    ['Sea monster finds the bus we were waiting for!', 'The monster felt about in the harbour road until it had a bus. We have stood there for forty minutes, and it only had to reach.'],
    ['Tentacle finds the bus that it wanted', 'The tentacle had been feeling about on the harbour road, and a taxi waited. One had not known that buses could be hailed like that.'],
  ],
  'Tentacle turns taxi round': [
    ['Sea monster checks taxi’s number plate!', 'The monster picked a cab up, read the plate and put it down backwards. That is more checking than the council has ever done.'],
    ['Tentacle inspects a taxi, and returns it', 'The tentacle read the number plate, and set the car down facing home. One has been received like that by duchesses.'],
  ],
  'Tentacle sees itself in mirror': [
    ['Vain sea monster steals mirror from taxi!', 'The monster is lying across the harbour road, gazing at itself, and nobody can get past. We have all worked with somebody like that.'],
    ['Tentacle admires itself in a taxi’s mirror', 'A tentacle has taken a taxi’s wing mirror, and was some time about it. One was tactful, and said nothing.'],
  ],
  'Three bumps go unmentioned': [
    ['Taxi drives over sea monster and says nothing!', 'There were three bumps, and nobody in the car mentioned any of them. We have offered the tentacle the number of our lawyer.'],
    ['Taxi drives over a tentacle, and nobody says so', 'There were three bumps, and then a silence. It is what the weather is for.'],
  ],
  'Tentacle is ticklish': [
    ['Ticklish sea monster throws taxi across city!', 'So that is its weakness, and the army never thought to look. We ask every reader with a feather to go to the harbour.'],
    ['Tentacle is found to be ticklish', 'The tentacle threw a taxi most of the way across the city, quite helplessly. One had thought it rather grand until then.'],
  ],
  'Nun tells monster “not today”': [
    ['Nun sends sea monster home with two words!', '“Not today,” said Sister Bernadette, and back into the harbour went the monster. We would like her to meet the bus company.'],
    ['Sister Bernadette sends a sea monster home', '“Not today,” she said, to a creature older than the sea. One has tried that tone on waiters. It works.'],
  ],
  'Sea monster leaves over lemon': [
    ['Sea monster flees man who wanted a lemon!', 'Barry Crumb looked at the monster for a while, and then asked if anybody had a lemon. For once, our sympathy is with the monster.'],
    ['Mr Crumb asks for a lemon, and a monster leaves', 'The monster had been lying across the harbour road. His appetite has never been of use to anybody else before.'],
  ],
  'Sea monster bows to taxi driver': [
    ['Sea monster bows to a cabbie!', 'Mr Vesper got out of his taxi and bowed, and the monster bowed back and cleared the road. Nobody bows to an ordinary cabbie.'],
    ['Mr Vesper and a sea monster exchange bows', 'Mr Vesper went first, and the creature answered in full. There was a great deal of it, and all of it was correct.'],
  ],

  /* Two men in suits */
  'Tenth protection is free': [
    ['Protection racket brings in a loyalty card!', 'Pay two men in suits nine times, and they will not break anything on the tenth. We asked our butcher for the same deal.'],
    ['Two gentlemen in suits reward a regular', 'The passenger paid them for protection, and had a card stamped. The tenth is free. One’s dressmaker has never offered as much.'],
  ],
  'Men in suits remove four wheels': [
    ['Gang in suits takes all four wheels off taxi!', 'The passenger had asked what they needed protection from, and was shown. It is the first straight answer in this city for years.'],
    ['Two gentlemen relieve a taxi of its wheels', 'The gentlemen took all four wheels, and both of them had come in suits. So few people dress for work any more.'],
  ],
  'Protection racket has slides': [
    ['Gang makes taxi sit through a slide show!', 'Two men in suits explained their protection racket from the beginning, with pictures. Whatever happened to a brick and a window?'],
    ['Two gentlemen give a presentation, with menaces', 'The gentlemen explained their protection scheme from the beginning, and there were slides. One has been to weddings with fewer.'],
  ],
  'Racket goes away to think': [
    ['Protection racket baffled by a simple question!', 'Somebody in a taxi asked what the protection was from, and the gang went away to talk about it. The council uses the same trick.'],
    ['Protection racket is asked a good question', 'The passenger asked what the protection was from. The gentlemen have gone away to discuss it. One does the same with bills.'],
  ],
  'Passenger sells racket protection': [
    ['Passenger sells protection to protection racket!', 'Two crooks stopped a taxi, and had no protection themselves. The biggest villain in this story was on the back seat.'],
    ['Protection racket is found to be unprotected', 'The gentlemen had no protection themselves, so the passenger sold them some. One once sold a cousin his own piano in that way.'],
  ],
  'Gangsters say sorry to taxi': [
    ['Thugs say sorry to Doris, and then to her car!', 'Doris Pickett took off her glasses and said “Hello, Nigel”, and that was the end of it. We have never been so scared of a pensioner.'],
    ['Two gangsters apologise to Doris Pickett', '“Hello, Nigel,” she said to a man selling protection. Both he and his colleague apologised to her, and then to the car.'],
  ],
  'Racket offers protection to police': [
    ['Cabbie nicks gang that offered him protection!', 'Two crooks offered Steve Normal protection, and he nicked them both. He says that any taxi driver would have. None ever has.'],
    ['Mr Normal arrests two men selling protection', 'The gentlemen had offered some to Mr Normal, who turns out to have the police. Now they have them as well.'],
  ],
  'Racket asks {driver} for protection': [
    ['Gang begs {driver} for protection!', 'Two men in suits tried to frighten a cabbie, and then the cabbie got out of the car. We would like protection too, from cabbies.'],
    ['{driver} is asked for protection by a gang', 'The gentlemen had been offering it themselves until {driver} got out of the car. On reflection, they would rather have some.'],
  ],
  'Racket behind with its protection': [
    ['Protection gang is behind on its protection!', 'Two men tried to sell protection to Don Meteretti, and they buy theirs from him. They are a month late, and we fear for them.'],
    ['Protection gang owes Don Meteretti a month', 'The gentlemen offered Don Meteretti protection, and they owe him for theirs. One crosses the road from one’s florist.'],
  ],

  /* A bank robbery */
  'Robbers go back for pens': [
    ['Bank robbers go back in for the pens!', 'The robbers already had the money, and they gave a cheerful wave on the way out. How is anybody meant to fill in a form now?'],
    ['Bank robbers go back in, for the pens', 'The robbers had the money, but not the pens. They did wave. One has had guests leave with less, and say nothing at all.'],
  ],
  'Robbers hold talk on manners': [
    ['Bank robbers stop robbery to demand an apology!', 'A taxi had beeped at them, and they would not go on until everybody had said sorry. For once a cabbie has been told.'],
    ['Bank robbers object to being beeped at', 'The robbers put down their work, and spoke to the taxi about manners. One is entirely on their side.'],
  ],
  'Robbers, police and taxi all stuck': [
    ['Bank robbery grinds to a halt, thanks to a taxi!', 'A taxi blocked in the robbers, who blocked in the taxi, and then the police blocked in everybody. Nobody got away, or got anywhere.'],
    ['Bank robbers, police and a taxi are parked in', 'The robbers, the taxi and the police had all parked each other in. One has been to that party, and also blamed the cars.'],
  ],
  'Getaway driver parks properly': [
    ['Getaway driver parks better than any cabbie!', 'The driver was in the middle of a bank robbery, and he still said sorry and moved the car. What excuse do the taxis have?'],
    ['Getaway driver thinks better of his parking', 'The driver mouthed “sorry” to a taxi, went round the corner and parked properly. One hopes that the bank was as well treated.'],
  ],
  'Robber directs traffic, very well': [
    ['Bank robber comes out and fixes the traffic!', 'The robber had the cars moving in no time, with a robbery going on behind him. The council has had years, and no other commitments.'],
    ['Bank robber shows a gift for traffic', 'The robber came out to direct the cars, and was very good. One had assumed that people robbed banks for want of a hobby.'],
  ],
  'Getaway car parked by taxi driver': [
    ['Doris Pickett parks bank robbers’ getaway car!', 'Doris backed the car in first time, and the robbers said that they had heard of her. We would love to know what they have heard.'],
    ['Doris Pickett parks the getaway car', 'The robbers’ car was in the way, so Doris reversed it in for them. They had heard of her. One is beginning to.'],
  ],
  'Getaway car arrested for parking': [
    ['Getaway car arrested at last, for its parking!', 'Steve Normal nicked the bank robbers first, and then the car. That is one down, and this city has thousands of taxis left.'],
    ['Mr Normal arrests a car for its parking', 'Mr Normal had already arrested the bank robbers who came in it. He does not like to leave anyone out.'],
  ],
  'Robbers put it all back till Wednesday': [
    ['Bank robbery postponed until Wednesday!', 'Don Meteretti told the gang that they had the wrong day, and they put everything back. Will somebody please warn the bank?'],
    ['Bank robbery is held on the wrong day', 'The robbery was down for Wednesday, said Don Meteretti, and they put everything back. One has arrived at a dinner like that.'],
  ],
  'Getaway driver fails test, sixth time': [
    ['Getaway driver cannot drive, and never could!', 'The Examiner leaned in and failed the driver for the sixth time, and then again for moving. It is a scandal in a balaclava.'],
    ['The Examiner fails a getaway driver', 'The Examiner failed the getaway driver for the sixth time, and then for moving. One had a governess who would have failed them all.'],
  ],
  'Robbers say taking pens is too far': [
    ['Bank robbers shocked by thief in taxi!', 'Zip took every pen in the bank, chains and all, and the gang walked out in disgust. They say that there are limits. Since when?'],
    ['Bank robbers are shocked by Zip, and leave', 'Zip had taken the pens, still on their chains. There are limits, said the robbers, and one had often wondered where.'],
  ],

  /* A warning */
  'Horse’s head won’t fit in boot': [
    ['Horse’s head refuses to go in taxi’s boot!', 'The head would not fit forwards or backwards. It went in sideways, still staring at the passenger. Gangs never think about luggage.'],
    ['Horse’s head proves difficult to place', 'The head is in the boot sideways, watching the passenger. One has seated uncles with less trouble.'],
  ],
  'Gang threatens wrong taxi, explains': [
    ['Bungling gang sends horse’s head to wrong taxi!', 'The horse’s head was meant for the cab behind, and the gang was mortified. We say do both cabs, and then the rest of the rank.'],
    ['Horse’s head is delivered to the wrong taxi', 'The gang had meant the head for the taxi behind. They were mortified, and explained at length. One always checks the envelope.'],
  ],
  'Gang only has one horse’s head': [
    ['Cash-strapped gang has just one horse’s head!', 'The gang wants it back from the taxi, as there are three more threats to deliver today. This is what cuts look like.'],
    ['Gang needs its only horse’s head back', 'The gang has only the one, and three more warnings to deliver today. One does the same with a good hat.'],
  ],
  'Gang opens petting zoo': [
    ['Horse’s head was an advert for a petting zoo!', 'The gang says that nobody was being threatened, and that children go free. We are more frightened than we were before.'],
    ['Gang denies threat, and opens a petting zoo', 'The horse’s head in the taxi was by way of an invitation. One has had worse ones, and gone.'],
  ],
  'Pantomime horse gets its front back': [
    ['Front half of horse found in taxi!', 'The horse is from a pantomime, and the back half has been wandering the streets since Tuesday. Nobody thought to ring us.'],
    ['Pantomime horse is reunited with itself', 'The horse’s front was in a taxi. The back had been looking for it since Tuesday, with both arms out.'],
  ],
  'Message from horses has two sides': [
    ['The horses have sent us a message, says cabbie!', 'Norman Flatley read out the note on the horse’s head, and then he read out the back. We only wanted to know what was on the back.'],
    ['Norman Flatley hears from the horses', 'Mr Flatley read out the gang’s note, and then the back of it. One never reads the back. That is where people are sincere.'],
  ],
  'Glitter leads police to gang': [
    ['Gang signs horse’s head with its own address!', 'Steve Normal dusted the head for fingerprints first. It had a name on it as well, and glitter, so he can put the little brush away.'],
    ['Horse’s head gives a name and address', 'Mr Normal dusted the head for fingerprints, and found both, with glitter. Few invitations are so complete.'],
  ],
  'Horse’s head goes on uncle’s fridge': [
    ['Gang’s horse’s head goes up on Don’s fridge!', 'Don Meteretti says that his nephew made the head, and told everybody to look at the ears. We looked, and they are very good ears.'],
    ['Don Meteretti’s nephew made the horse’s head', 'The head was left in a taxi, and now it is going on the fridge. One’s own nephews only write.'],
  ],
  'Horse’s head offered half a funeral': [
    ['Undertaker offers horse’s head half a funeral!', 'The head is made of paper, and Mr Mortimer still got out his tape measure and quoted half price. Nobody has told us which half.'],
    ['Mr Mortimer makes a horse’s head a fair offer', 'Mr Mortimer will bury the head for half price, and says that it went smiling. One has a half veil, for just such an occasion.'],
  ],

  /* A map in the road */
  'Gangs agree to agree on Monday': [
    ['Gangs to decide who owns city on Monday!', 'Two gangs stared at a map in the road for ages, and then put it off. They are already as slow as the council, and better dressed.'],
    ['Gangs put off dividing the city until Monday', 'The gangs had looked at a map of the city for a long time. They would do very well on a committee.'],
  ],
  'Gang border goes through mum’s kitchen': [
    ['Passenger cuts two mums’ kitchens in half!', 'The gangs asked for a line on a map, and it went straight through both. Two hard men then had to ring home and explain.'],
    ['Gang border runs through two kitchens', 'The kitchens belong to the gangs’ mothers, who had to be telephoned. One would have paid to be the telephone.'],
  ],
  'Two gangs, one ruler': [
    ['Two gangs, one city and only one ruler!', 'The gangs want a nice straight border, and nobody thought to bring a second ruler. They call this organised crime.'],
    ['Gangs find themselves short of a ruler', 'The gangs wished to divide the city with a straight line, and had one between two. History is mostly this.'],
  ],
  'Gangs agree for first time since bins': [
    ['Gangs agree on something at last!', 'Two gangs both nodded at a new border, for the first time since the bins. Nobody will tell us what happened with the bins.'],
    ['Two gangs approve of the same border', 'The passenger drew the line for the gangs. It is the first thing that they have agreed on since the bins, which one missed.'],
  ],
  'Gangs get a roundabout each': [
    ['Gangs given a roundabout each, and they clap!', 'A taxi passenger handed over public property to keep the peace. We have always wanted rid of roundabouts, but not like this.'],
    ['Gangs receive a roundabout each, and applaud', 'The passenger had shared out the city between them. One has seen an inheritance divided with less grace.'],
  ],
  'Both gangs do as taxi driver says': [
    ['Doris Pickett tells two gangs where border goes!', 'Doris drew the border where it went in her day, and both gangs said “Yes, Doris.” Who is this woman, and is she free on Thursday?'],
    ['Doris Pickett remembers where the border went', 'Doris drew the border for two gangs, who said “Yes, Doris.” One would like to have her at the next family lunch.'],
  ],
  'Gangs sign city over to police': [
    ['Gangs sign the whole city over to the police!', 'Steve Normal drew their border round the station, and neither side read it first. Always read it first, even if it is a map.'],
    ['Two gangs sign the city over to the police', 'Mr Normal drew the gangs’ border round the police station, and both of them signed it. One never signs anything before tea.'],
  ],
  'Both gangs say city’s Don Meteretti’s': [
    ['Don Meteretti pockets the entire city!', 'The Don folded up the gangs’ map and asked whose it was, and they both said that it was his. This newspaper has always admired him.'],
    ['City now belongs to Don Meteretti', 'The Don asked two gangs whose city it was, and they both said his. One sent a note at once, to say how well it suits him.'],
  ],
  'Gangs join empire, get sandals': [
    ['Hard men of two gangs end up in sandals!', 'Maximus Fareus drew a line on two gangs’ map, straight to Rome, and they are in an empire now. Nobody fears a man with his toes out.'],
    ['Gangs are annexed, and given sandals', 'Maximus Fareus had drawn one line on their map, straight to Rome. One can only pray that nobody wears socks.'],
  ],
  'Gang border made of paw prints': [
    ['Gangs too soft to wipe up Hexa’s paw prints!', 'Hexa walked across their map while the ink was wet, and now that is the border. We have seen the little toes, and we understand.'],
    ['Hexa settles a border, on foot', 'Hexa walked across the gangs’ map while the ink was wet. Most borders were drawn with less thought.'],
  ],

  /* A good deal */
  'Forger’s leaflet very well printed': [
    ['Fake money man hands out leaflets!', 'A passenger turned down a man’s fake banknotes, and he gave them a leaflet. It is better printed than we are, and we are livid.'],
    ['Passenger accepts a leaflet from a forger', 'The passenger had declined his banknotes, and he took it very well. The printing was excellent. It would be.'],
  ],
  'Passenger’s face on fake note': [
    ['Taxi passenger’s face found on fake banknote!', 'The police would like to know why, and so would we. Kings have had to wait years, and some of them had to be beheaded first.'],
    ['Passenger appears on a banknote', 'The banknote is a forgery, and the police have questions. One’s own family waited four generations to be on anything.'],
  ],
  'Fake note fools nobody, four times': [
    ['Passenger tries same fake note in four shops!', 'Not one shop was fooled by the note, and the last one asked for more. We would like the name of that shop. We have a drawer.'],
    ['Passenger’s banknote is refused in four shops', 'The banknote was a poor likeness, though the last shop asked for more. There is always one that will take anybody.'],
  ],
  'Man sells real money at a loss': [
    ['Man sells real money cheap at the lights!', 'The man is not a forger at all. He is just very bad at business, and somebody ought to stop him as soon as we have been.'],
    ['Man on a stall sells real money at a loss', 'The man is not a forger, as it turns out. He is simply very bad at it. One has a brother in the same line.'],
  ],
  'Forger loses count, and money': [
    ['Money man loses count and gives away double!', 'A passenger bought one banknote from a man’s stall and got two, both of them real. He should be running the bank.'],
    ['Gentleman selling banknotes has trouble counting', 'The gentleman gave the passenger two instead of one, and both were real. One does not point these things out.'],
  ],
  'Taxi reports passenger to bank': [
    ['Robot taxi grasses on its own passenger!', 'CABBY worked out that a banknote is made of paper, and reported the passenger to the bank. We had hoped that nobody would notice.'],
    ['CABBY is surprised by a banknote', 'CABBY has found out that they are paper, and has told the bank about the passenger. Nobody had liked to tell it.'],
  ],
  'Money stall shut down by taxi driver': [
    ['Cabbie arrests a man, and then his stall!', 'Steve Normal shut down the cheap money, and kept the sign “for the office”. He drives a taxi, so we would love to see the office.'],
    ['Mr Normal arrests a market stall', 'The stall was selling banknotes, and he took the man first. He has kept the sign, which said “Genuine-ish”, and one covets it.'],
  ],
  'Nobody saw money stall, says everybody': [
    ['What money stall? Nobody saw a money stall!', 'Don Meteretti could not see a stall selling money, and the passenger was paid not to see it either. We await our envelope.'],
    ['Don Meteretti fails to notice a stall', 'The stall was selling money, and its owner paid the passenger to miss it too. One has overlooked a good deal for nothing.'],
  ],
  'Forger talked into money off money': [
    ['Priya gets money off money!', 'The money was already going cheap, and she beat the man down again. He is still at his stall, working it out on his fingers.'],
    ['Priya obtains a reduction on a banknote', 'The man selling it is not sure who won. One never asks for a reduction. One merely looks tired.'],
  ],

  /* What drivers do by themselves */
  'Nan turns up with spanner': [
    ['Cabbie’s nan shames every garage in the city', 'Kev Pickett rang his nan for help, and Doris arrived with a spanner and a flask. No garage in this city has ever brought us a flask.'],
    ['Grandmother comes to taxi driver’s rescue', 'Doris Pickett went to her grandson Kev’s aid with a spanner and a flask. One’s own mechanic has never thought to bring refreshments.'],
  ],
  'Lottery winner just likes the company': [
    ['Lottery winner drives a taxi for the company!', 'Barry Crumb has been rich all along, and he gave back half the fare. We have met the company, and he must be very lonely.'],
    ['Mr Crumb is, it emerges, rich', 'Mr Crumb won the lottery, drives for the company and returned half the fare. One had always wondered about the soup.'],
  ],

  /* Not turning up */
  'Pensioner helps man with safe': [
    ['Pensioner helps burglar with his safe!', 'Doris Pickett left a passenger waiting to help a man carry a safe. He told her that it was his, and they always do.'],
    ['Mrs Pickett stops to help a man with a safe', 'Doris left her passenger waiting, but the man could not have managed alone. He was most insistent that it was his.'],
  ],
  'Driver overtakes own passenger': [
    ['Cabbie overtakes his own passenger!', 'Kev Pickett was sent to pick a passenger up, and he was going too fast to stop. He is less of a taxi and more of a rumour.'],
    ['Kev Pickett passes his passenger at speed', 'Kev had come to collect them, and overtook them. One has been cut dead by a duke, but never at sixty.'],
  ],
  'Passenger knows what they did': [
    ['Passenger knows what they did, says cabbie!', 'Norman Flatley cancelled, and said that his passenger knows what they did. We do not know what they did, and we have not slept.'],
    ['Mr Flatley says that his passenger knows why', 'Mr Flatley declined to collect them, and would only say that they know what they did. One nods gravely, and asks around.'],
  ],
  'Taxi called away to miracle': [
    ['Nun dumps passenger for a miracle!', 'Sister Bernadette says that the miracle was sudden, and that she cannot discuss it. If it was any good, she would tell everybody.'],
    ['Sister Bernadette is called away to a miracle', 'The sister was unable to discuss it, and her passenger was left at the kerb. As excuses go, it has a very good address.'],
  ],
  'Taxi cancelled over soup': [
    ['Cabbie abandons passenger for soup!', 'Barry Crumb gave one word as his reason, and the word was “soup”. The passenger was also getting cold, but nobody asks them.'],
    ['Mr Crumb is detained by soup', 'Mr Crumb cancelled on his passenger, and gave that one word as his reason. One has refused palaces at greater length.'],
  ],
  'TV person buys melon': [
    ['Telly star buys melon, and passenger pays price!', 'Gloria Flash dropped a fare to photograph a star with a melon. We would have done the same, and we are ready to buy.'],
    ['Somebody from television buys a melon', 'Gloria Flash left her passenger standing so as to see the melon. One has never been seen with a melon, and one is careful.'],
  ],
  'Speaker falls on pedals': [
    ['DJ’s own speaker attacks his taxi!', 'The speaker fell on the pedals, so DJ Handbrake had to cancel. That music has been trying to stop the traffic for years.'],
    ['DJ Handbrake is kept away by his own speaker', 'The speaker fell on the pedals, and he was unable to come. It is the kindest thing that it has ever done.'],
  ],
  'Driver following somebody, socially': [
    ['Steve Normal follows somebody “socially”!', 'Steve left a passenger at the kerb and went after a man. Nobody has ever been followed socially, and we follow people for a living.'],
    ['Mr Normal is following somebody, socially', 'Mr Normal said so to his passenger, who was left at the kerb. One has been followed that way for years. It is exhausting.'],
  ],
  'Small dog stops taxi': [
    ['Small dog brings taxi to a standstill!', 'Tiny Morwenna saw a small dog, and needed a minute, and her passenger got nothing. If anybody has a picture of the dog, we will pay.'],
    ['Tiny Morwenna stops for a small dog', 'Tiny needed a minute with the dog, and her passenger needed a taxi. It was felt that the dog had the stronger case.'],
  ],
  'Patient wakes up': [
    ['Patient wakes up, and doctor runs back!', 'Dr Lena Voss had already left to collect a passenger. She says only that he woke up, and she does not say it as if it is good.'],
    ['Dr Voss is recalled by a patient', 'The patient woke up, and so Dr Voss could not come for her passenger. It was thoughtless of him.'],
  ],
  'Couple can’t find car they’re in': [
    ['Couple lose car while sitting in it!', 'Keith and Marge cancelled because they could not find it. The authorities have given these two a licence each.'],
    ['Keith and Marge mislay their car', 'Keith and Marge were in it at the time, and could not come. One feels that it was never really the car they were looking for.'],
  ],
  'Taxi can’t find road': [
    ['Robot taxi cannot find road!', 'CABBY cancelled on its passenger with the words “Road not found”. It is the flat grey thing, CABBY, and we have hundreds.'],
    ['CABBY is unable to find a road', 'CABBY was expected by a passenger at the time. It has learned from four million crashes, but not where they happened.'],
  ],
  'Sun comes out, driver goes in': [
    ['Sun comes out, and cabbie runs indoors!', 'Mr Vesper left his passenger standing in the sunshine. We have known some workshy drivers, but none has ever blamed the sun.'],
    ['Mr Vesper withdraws from the sun', 'The sun came out briefly, so he went in, and the passenger was not collected. It is how one has kept one’s own complexion.'],
  ],

  /* Where they were going */
  'Tooth returned to dentist': [
    ['Dentist takes back tooth, for somebody else!', 'The tooth is going into a new mouth this afternoon. This newspaper will never trust another smile, and least of all a new one.'],
    ['Tooth is returned to its dentist', 'The passenger brought the tooth back, and another patient is to have it this afternoon. One has done the same with a tiara.'],
  ],
  'Patient leaves with dog’s tooth': [
    ['Dentist gives patient a dog’s tooth!', 'The passenger never brought back the human tooth, so out came the spare. Nobody has asked the dog how it is meant to eat.'],
    ['Patient is fitted with a dog’s tooth', 'The passenger did not bring back the usual one. One gathers that the dog was very good about it.'],
  ],
  'New starter leaves same day': [
    ['New starter gets job, does it and leaves!', 'The passenger did a whole job in a day, and Pym & Pym even paid. It has taken us thirty years, and we are still on the first part.'],
    ['Passenger’s career is over by evening', 'The passenger got the job at Pym & Pym, did it, and left it. One’s brother took three days, and has never really recovered.'],
  ],
  'Chair gets job': [
    ['Chair gets job ahead of a human being!', 'The passenger missed their interview at Pym & Pym, so the firm hired what they would have sat on. It will be boss by June.'],
    ['Pym & Pym appoint a chair', 'The candidate did not come to the interview, and the chair was already there. It is said to be very supportive.'],
  ],
  'Careers day involves hose': [
    ['Fake firefighter turns up at school with hose!', 'The passenger has never put out a fire in their life. The children had a lovely day, and that is how it starts.'],
    ['Children are shown a hose at careers day', 'The visiting firefighter was not one, but the hose was real. One has known ministers get by on less.'],
  ],
  'Real firefighter visits school': [
    ['School gets a real firefighter by mistake!', 'The passenger was only pretending to be a firefighter. The children could tell the difference, and we want to know who told them.'],
    ['School has to make do with a real firefighter', 'The passenger was to have pretended, and did not come. The children could tell. Children are dreadful snobs.'],
  ],
  'Placebo quite strong, says patient': [
    ['Patient given nothing, and it was too strong!', 'The passenger got the placebo in a medical trial. They could feel it. We ask how much nothing these doctors are handing out.'],
    ['Passenger is affected by a placebo', 'There was nothing in the pill, and the passenger found it quite strong. One ought to begin with a smaller nothing.'],
  ],
  'Pigeon put in charge of trial': [
    ['Pigeon now running medical trial!', 'The pigeon got a dose because the passenger never turned up. We wrote to complain, and we have had a very sensible reply.'],
    ['Pigeon is promoted at a medical trial', 'The pigeon was given a dose meant for the passenger, and now it runs the trial. One rises so quickly in the sciences.'],
  ],
  'Tall man walks free': [
    ['Man walks free from court because he is tall!', 'Tall was all that the passenger could tell the judge about him. We demand to know what happens to people of medium height.'],
    ['Defendant is tall, court is told', 'The passenger could think of nothing else to say for the defendant, and he was released. The best references are short.'],
  ],
  'Guilty man was expecting someone': [
    ['Guilty man’s only witness never turned up!', 'The man looked for the passenger in the gallery, all the way to the verdict. Even we would have come, and we wanted him guilty.'],
    ['Guilty man had been expecting company', 'The guilty man looked for the passenger in the gallery all through the trial. One always sends flowers, at the very least.'],
  ],
  'Hamster suddenly better at wheel': [
    ['Hamster swapped, and children not told!', 'The hamster is suddenly much better on the wheel. Everybody at 42 Speed Bump Lane says how well it looks, and we feel sick.'],
    ['Hamster is much improved', 'The hamster has taken to the wheel as if it were another hamster. One asks nothing, and smiles at the children.'],
  ],
  'Hamster has gone to “farm”': [
    ['There is no farm, says this newspaper!', 'The passenger told some children that the hamster had gone to one. If there is, it must have nine million hamsters by now.'],
    ['Hamster retires to the country', 'The children were told that it has gone to a farm. One knows several people who went there after the war.'],
  ],
  'Best man meets groom': [
    ['Best man meets groom for first time at wedding!', 'The passenger still cried at the right bit. We have been married three times, and nobody we knew ever cried at any of it.'],
    ['Best man is introduced to the groom', 'The two met at the wedding, and the passenger wept in the right place. One would never have known, and one always knows.'],
  ],
  'Couple wed with onion ring': [
    ['Couple forced to marry with an onion ring!', 'The best man had the real ring, and he never turned up. The guests say that it was more moving. We only had calamari.'],
    ['Couple marry with an onion ring', 'The passenger had the other one, and did not come. It is, at least, a generous setting.'],
  ],
  'Cousin carried from will reading': [
    ['Heir walks off with a lamp, clock and cousin!', 'The will left them whatever they could carry. Nobody has been able to tell us what happens if the cousin is not finished with.'],
    ['Passenger inherits a lamp, a clock and a cousin', 'The passenger was left whatever they could carry out of the house. One would have gone back for the other lamp.'],
  ],
  'Cat left to late relative': [
    ['Greedy cousin clears house with a wheelbarrow!', 'The passenger was late for the will, and all that was left was the cat. The cat saw everything, and so far it has not talked.'],
    ['Cousin arrives first, with a wheelbarrow', 'By the time the passenger was expected, there was only the cat. One always gives a cousin the wrong time.'],
  ],
  'Duel ends in apology, and hat': [
    ['Duel called off after one man says sorry!', 'We had gone all the way to the roundabout, with chairs. The passenger went home with his hat, and we went home with nothing.'],
    ['Duel ends with an apology and a hat', 'The other gentleman said that he was sorry, and the passenger kept his hat. It is how one’s family came by the house.'],
  ],
  'Duel won by only man there': [
    ['Man wins duel all by himself!', 'A man stood alone on the roundabout and beat the passenger, who never came. It is the first thing to be finished there in years.'],
    ['Duel is decided by attendance', 'The passenger was not there for the duel, and has lost. The rules are quite clear, and one’s great-uncle died of them.'],
  ],
  'Coat to be seen again Tuesday': [
    ['Coat gets second date after just one dinner!', 'The passenger is seeing the coat again on Tuesday, and it paid. We have asked for a picture of whatever is inside.'],
    ['Passenger is to see the coat again', 'The passenger and the coat had dinner, the coat paid, and it is to be Tuesday. One’s own husband was mostly coat.'],
  ],
  'Blind date marries waiter': [
    ['Jilted blind date marries the waiter!', 'The passenger never showed up, and the waiter kept coming back to ask if everything was all right. That is all any of us want.'],
    ['Blind date marries the waiter', 'The passenger was not at the table, and the waiter was. They have been invited to the wedding, and one hopes that they can find it.'],
  ],
  'Demon moves out, blames guest': [
    ['Demon driven out of its own home!', 'The demon told everybody at 9 Gridlock Gardens that the passenger was “a lot”. It has haunted there for years, and never complained.'],
    ['Demon leaves on account of the company', 'The demon found the passenger “a lot”, and has given up the house. One has left parties for the same reason.'],
  ],
  'Demon signs tenancy agreement': [
    ['Demon gets a flat before our children do!', 'Nobody came to drive the demon out, so now it has a tenancy agreement and answers the door. We bet that it got its deposit back.'],
    ['Demon takes 9 Gridlock Gardens', 'The passenger did not come to remove the demon, and it has signed a tenancy agreement. It may be just what the street needs.'],
  ],
  'Passenger proud of stranger’s son': [
    ['Passenger so proud of a total stranger’s son!', 'The boy is doing very well at school, and he is not the passenger’s. Ours are ours, and we have never felt anything like it.'],
    ['Passenger is proud of somebody else’s son', 'The boy is doing very well at school, and he is not theirs. One suspects that the two are connected.'],
  ],
  'Boy adopted at parents’ evening': [
    ['Teacher adopts boy at parents’ evening!', 'Nobody came for him, so he went home with geography. At least somebody in this city will always know where he is.'],
    ['Boy goes home with the geography teacher', 'Nobody came to parents’ evening for him, and he has been adopted. One was very nearly brought up by Latin.'],
  ],
  'Wrong cousin collected': [
    ['Passenger picks up the wrong cousin at airport!', 'The wrong man was thrilled to be met, and he paid for the parking. No real cousin has ever done that. Did nobody notice?'],
    ['Passenger collects a cousin who is not theirs', 'The cousin was delighted, and he paid for the parking. One would gladly exchange several.'],
  ],
  'Visitor picks family with pool': [
    ['Visitor dumps his family for one with a pool!', 'Nobody met him at the airport, so he went home with another lot. We rang to ask if they had room, and they have stopped answering.'],
    ['Visitor chooses a family with a pool', 'Nobody came to the airport to meet the visitor, and so he looked about. One had been told that relations could not be chosen.'],
  ],
  'Passenger screams at own party': [
    ['Screams heard from flat, and it was a party!', 'The passenger had to look surprised, and then everybody gave them money. We would scream for a good deal less.'],
    ['Passenger is surprised, rather loudly', 'Friends had hidden in the flat, and shouted, and the passenger screamed. There was money in the card, which one overlooks.'],
  ],
  'Party guest still behind sofa': [
    ['Party guest still hiding behind sofa!', 'The passenger never came to their own surprise party, and everybody else went home. Nobody has told him, and he is doing so well.'],
    ['A guest remains behind the sofa', 'The surprise party broke up when the passenger did not come. There is always one who does not know how to leave.'],
  ],
  'Bank robbed on account': [
    ['Bank robbers get away by cab, on account!', 'The robbers used the passenger’s account, and it will all come out on the bill. We always said that taxis were behind everything.'],
    ['Bank robbers charge the cab to an account', 'The account is the passenger’s, and everybody got away. Paying at the time is so very new money.'],
  ],
  'Stolen gold charged bus fare': [
    ['Bus driver makes stolen gold buy a ticket!', 'The robbers had no getaway driver, so they took the bus. That driver is the only honest person in this whole story.'],
    ['Stolen gold is obliged to take the bus', 'The passenger was to have driven the robbers, and did not come. The gold paid as a passenger, and is said to be mortified.'],
  ],
  'Stand named after face': [
    ['Stadium names a stand after passenger’s face!', 'The face saved a goal in the cup final. It is the best thing anybody has done for that club in years, and it was not even looking.'],
    ['Face is honoured at the stadium', 'The face stopped the ball in the cup final, and now a stand is named after it. Most of us have to die, and then pay.'],
  ],
  'Bin keeps clean sheet in cup final': [
    ['Bin plays in goal, and lets in nothing!', 'The passenger never turned up for the cup final, so it went on instead. It cost nothing, and it did not kiss the badge once.'],
    ['Bin performs well in the cup final', 'The bin kept goal in the passenger’s place, and nothing got past it. One has asked whether it does front doors.'],
  ],
  'Audience stands, some to leave': [
    ['Whole theatre stands up, and some of it leaves!', 'The passenger got a standing ovation on opening night. We were on our feet as well, but our cab was here.'],
    ['The audience rises, for two reasons', 'Some were applauding the passenger, and some were trying to leave. A good performance has something for everybody.'],
  ],
  'Coat gets four stars': [
    ['Coat goes on instead of star, and triumphs!', 'The passenger missed opening night, and their understudy was a coat. It got four stars, and it was the warmest thing in the show.'],
    ['Coat triumphs at the End of the Pier', 'The coat went on in the passenger’s place, and was given four stars. The lining, one hears, was very moving.'],
  ],

  /* A café in the road */
  'Taxi driver has the specials': [
    ['Cabbie stops in middle of road for lunch!', 'Barry Crumb asked about the specials, and put a napkin in. He has a passenger in the car, and nobody asked what they were having.'],
    ['Mr Crumb takes a table in the road', 'Mr Crumb read the menu, asked about the specials and put in a napkin. No other driver there knew how to behave.'],
  ],
  'Table six not alone': [
    ['Telly star caught at table six with somebody!', 'Gloria Flash sold the picture before they had even got the bill. She did not sell it to us, and she knows what she has done.'],
    ['Television star is not alone at table six', 'The company was at table six, and Gloria Flash had sold the picture before the bill came. One always asks for table nine.'],
  ],
  'Taxi stops for very small coffee': [
    ['Whole road held up by one tiny coffee!', 'The café would not move the table until the coffee was finished. We have seen bigger thimbles, and they were drunk quicker.'],
    ['Taxi waits for a very small coffee', 'The café moved the table as soon as the cup was empty. One wishes that every guest came with such a clear end.'],
  ],
  'Second date continues on taxi': [
    ['Couple refuse to end date on roof of taxi!', 'The couple have a tablecloth and a candle up there, and it is going well. They have not offered a penny towards the fare.'],
    ['Second date continues on top of a taxi', 'The couple have a cloth and a candle, and would like to stay. One hopes that the car will be asked to the wedding.'],
  ],
  'Taxi moves soup': [
    ['Taxi driver interferes with a customer’s soup!', 'The cab got into the soup, and took several goes to put it back. First they had our bus lanes, and now they have started on lunch.'],
    ['Taxi moves somebody’s soup, and is asked not to', 'The taxi took several attempts to put the soup back. In a good house, one’s soup is moved only once, and never by a car.'],
  ],
  'Drinkers lift glasses for taxi': [
    ['Whole café raises its glasses to a taxi!', 'The customers say that they were only letting it underneath. That is how it starts, and next they will want a statue.'],
    ['Café lifts its glasses, and a taxi goes under', 'Nothing was spilt. One’s brother-in-law has never managed to get past a drink at all.'],
  ],
  'Waiter guides taxi to safety': [
    ['Hero waiter clears road with a tray!', 'A waiter ran in front of a taxi, waving it through, and he used to do the same at airports. We ask who is doing the airports now.'],
    ['Waiter guides a taxi, as he once did aeroplanes', 'The waiter ran ahead with his tray raised, and cleared the road. One is usually just handed one’s coat.'],
  ],

  /* Two men and some leaves */
  'Leaf blowers get kick drum': [
    ['DJ adds drums to leaf blowers, and people dance!', 'DJ Handbrake heard two men blowing leaves and said that it needed a beat. That is how low this city’s nightlife has sunk.'],
    ['DJ Handbrake improves two leaf blowers', 'DJ Handbrake felt that the noise lacked a drum, and gave it one. Everybody left dancing. One’s own gardener is not to hear of this.'],
  ],
  'Leaf blowers still level': [
    ['Leaf war still level after three months!', 'Two men have been blowing the same pile at each other since October. We say send them both off, and let the leaves decide it.'],
    ['Two leaf blowers have been level since October', 'The two men blow the same leaves at each other, and it is a draw. Several good marriages work in the same way.'],
  ],
  'Leaves find home in taxi': [
    ['Leaf war ends, with every leaf in a taxi!', 'Two men who agree on nothing agreed on that. It is the first good use that anybody has found for a cab.'],
    ['Leaves are found a home, in a taxi', 'Two men who could not agree about the leaves have agreed on that. One’s family settled the matter of an aunt in the same way.'],
  ],
  'Supervisor found in leaves': [
    ['Leaf boss found asleep under the leaves!', 'Two men were working, and the third was in the pile, and he was in charge. We say check the council’s leaves next.'],
    ['Supervisor is discovered beneath some leaves', 'The man was asleep in the pile that his men were blowing about. One has always said that good management should not be noticed.'],
  ],
  'Leaf truce lasts four seconds': [
    ['Leaf war stops for four beautiful seconds!', 'The two men even nodded to each other as a taxi went by. Then they started again, and we do not mind saying that we wept.'],
    ['Two men with leaf blowers call a truce', 'The men stopped for a taxi, nodded, and began again after four seconds. One’s family does the same for photographs.'],
  ],
  'Taxi powered by leaf blowers': [
    ['Taxi climbs hill on leaf blowers alone!', 'Two men got behind a taxi, and it has never gone so fast. This newspaper wants to know who has been selling us engines.'],
    ['Taxi is helped up a hill by leaf blowers', 'Two men with blowers got behind a taxi, and it has never gone so well. A little encouragement is all that most of us require.'],
  ],

  /* A snowman with a clipboard */
  'Snowman given friend': [
    ['Cabbie builds second snowman in blocked road!', 'Tiny Morwenna could not bear to drive at the first one, so she made it a friend. It is the nicest traffic jam we have ever hated.'],
    ['Snowman is found some company', 'The snowman was in Tiny Morwenna’s way, so she got out and built it a friend. So few hostesses would take the trouble.'],
  ],
  'Snowman survives taxi': [
    ['Snowman beats Kev Pickett!', 'Kev went at it sideways, at sixty, and it never moved. Whoever built that snowman should be put in charge of the bridge.'],
    ['Kev Pickett goes round a snowman, sideways', 'Kev did it at sixty, and is now facing it from the other side. It is the longest that he has looked at anybody.'],
  ],
  'Passenger reasons with snowman': [
    ['Passenger waits politely for snowman to move!', 'The passenger felt that it was only fair to give it a while. The snowman is made of snow, and it has until March.'],
    ['Snowman is given every chance to move', 'The passenger waited a while, which was only fair. One has had colder replies from people with a pulse.'],
  ],
  'Bollard found in snowman': [
    ['Snowman was hiding a bollard all along!', 'A taxi found out with its front end. We have always said that children could not be trusted, and nobody would print it but us.'],
    ['Snowman is found to have a bollard inside', 'The front of a taxi was the first to know. One should always ask what a person is built on.'],
  ],
  'Thirty children want a word': [
    ['Taxi surrounded by thirty children with snow!', 'The children built the snowman, and want a word about it. They are a mob, and they have to be in bed by seven.'],
    ['Thirty sculptors wish to speak to a taxi', 'The snowman was theirs, and each of them has brought snow. One has met whole academies with less to say.'],
  ],
  'Snowman waves taxi through': [
    ['Snowman waves traffic through, and does it well!', 'Some say that it was only the wind. In that case, we would like the wind to do the ring road as well.'],
    ['Taxi is waved through by a snowman', 'The snowman’s wave may have been the wind. One has been waved at by royalty, and wondered the same.'],
  ],
  'Snowman knows which road is gritted': [
    ['Snowman knows the only gritted road in city!', 'The council would not tell anybody, but the snowman pointed the way for a taxi. Make it mayor now, before it gets warm.'],
    ['Snowman gives a taxi directions', 'The snowman pointed out the only road that had been gritted. One is not often helped by somebody with so much to lose.'],
  ],

  /* A pigeon with a lot to get through */
  'Man asks pigeons one question': [
    ['Pigeons flee after one question from cabbie!', 'Norman Flatley asked the pigeons who was paying for all this. The whole square was empty in ten seconds, and that is an answer.'],
    ['Mr Flatley clears a square with one question', 'Mr Flatley had asked a great many pigeons who was paying. It is not a thing that one asks at a conference.'],
  ],
  'Woman asks pigeon question': [
    ['Cabbie picks up pigeon and asks it a question!', 'Tiny Morwenna carried the pigeon to the pavement first, in both hands, and then put her hand up. No minister would let us do that.'],
    ['Pigeon takes a question from the floor', 'Tiny Morwenna had first carried the pigeon to the pavement, in both hands. One has longed to do it to after-dinner speakers.'],
  ],
  'Pigeon makes good points on bread': [
    ['Pigeon’s speech on bread makes a lot of sense!', 'The pigeon spoke from the front of a taxi, and there is a second half to come. We would vote for him, and so would our bread.'],
    ['Pigeon speaks well on the subject of bread', 'The pigeon made some good points, and there was a second half. There is always a second half.'],
  ],
  'Four thousand pigeons join taxi': [
    ['Four thousand pigeons ride in taxi for nothing!', 'The one giving the speech has not even noticed that they left with him. Somebody is going to have to wipe that car down.'],
    ['Conference of pigeons moves to a taxi', 'All four thousand went along with it, and the speaker did not notice. One once had a luncheon get away like that.'],
  ],
  'Pigeon starts again from beginning': [
    ['Pigeon starts entire speech again from the top!', 'Some of the pigeons had only just landed, so he went back for them, with a taxi waiting. Next time we say lock the sky.'],
    ['Pigeon kindly begins his speech again', 'The pigeon did it for the benefit of those who had just landed. One had never been so glad of a hat.'],
  ],
  'Pigeons clap, leave': [
    ['Pigeon finishes speech on time!', 'The pigeon spoke, everybody clapped, and that was the end of it. The council’s last meeting has been going on since the spring.'],
    ['Pigeons applaud a speaker, and are gone', 'With pigeons, the applause and the leaving are the same thing. One has often suspected it of the theatre.'],
  ],
  'Pigeon talk moves to bigger venue': [
    ['Pigeon so popular that he needs a bigger room!', 'Four thousand went with him, just to hear about bread. We gave a talk once, and it was us and the caretaker.'],
    ['Pigeon’s talk outgrows the square', 'The speaker is a pigeon, and four thousand others followed him out of it. One has left a great many rooms, and never been followed.'],
  ],

  /* The school gates */
  'Forty parents know this woman': [
    ['Forty cars move at one word from Doris!', 'Doris taught most of those parents to swim, and they still do as they are told. We would love to know what went on in that pool.'],
    ['Doris Pickett is known at the school gates', 'Doris had taught most of the parents to swim, and they moved for her. One does not forget who held up one’s chin.'],
  ],
  'Cars park in order of size': [
    ['Brenda blows whistle, and forty cars line up!', 'Brenda blew her whistle once, and they parked in order of size. We have had traffic lights for years, and never got a queue.'],
    ['Forty cars are arranged by size', 'Brenda Stopwatch blew a whistle, and the cars saw to it themselves. One has attempted it with nephews.'],
  ],
  'Forty children cross by name': [
    ['Lollipop lady makes taxi wait for forty names!', 'The lollipop lady had every child cross one at a time, and called them all out. We say do it again, with the middle names.'],
    ['Forty children are announced at a crossing', 'The lollipop lady called each of them by name, while a taxi waited. One has been to balls where it was done worse.'],
  ],
  'Passenger given child with recorder': [
    ['Boy with recorder let loose in taxi!', 'The boy is called Oliver, and he knows most of a song. Nobody can say when it will end, because he does not know that part.'],
    ['Taxi is given a boy with a recorder', 'The boy is called Oliver, and he knows most of a song. One supports an orchestra on much the same terms.'],
  ],
  'Committee meets on taxi': [
    ['School committee holds meeting on a taxi!', 'The meeting was about cake, and the passenger was on the committee before they could get out. We want the minutes, and the cake.'],
    ['Passenger finds themselves on a cake committee', 'The committee met then and there, on the bonnet of the taxi, to discuss cake. One has lost friends over cake.'],
  ],
  'Child was going anyway': [
    ['Passenger sends a total stranger to school!', 'The passenger pointed at a child, and in it went. It turns out that it was going anyway, but nobody knew that at the time.'],
    ['Passenger sends a child into school', 'The passenger had been asked to choose a child, and it was going in already. The best decisions are made before one arrives.'],
  ],
  'Lollipop lady stops whole road': [
    ['Lollipop lady stops entire road with a stick!', 'Nobody argued with her. We have a police force, a mayor and an army, and not one of them has thought of a stick.'],
    ['Road is held for a passenger and a child', 'The lollipop lady stopped all the traffic, and the child was waved off. One felt that there ought to have been a band.'],
  ],

  /* A pothole with a lamp in it */
  'Surgeon closes pothole': [
    ['Doctor closes pothole just by saying so!', 'Dr Lena Voss looked in, said “It’ll need closing” and closed it. The council has told us for years that it was complicated.'],
    ['Dr Voss closes a pothole', 'The doctor looked into the hole for a while, and said that it would need closing. It is so restful to watch it happen to a road.'],
  ],
  'Pothole has character, says agent': [
    ['Estate agent tries to sell hole in road!', 'The agent says that the pothole is compact, and has character. We asked about the damp, and he remembered another appointment.'],
    ['Pothole has character, one is told', 'The pothole is also compact, and the agent would not be drawn on the damp. One bought a house in the country on the same terms.'],
  ],
  'Pothole now comes with taxi': [
    ['Taxi falls in pothole, and price goes up!', 'The agent says that the hole comes with a car now. The passenger has been asked to wait outside, and they were outside already.'],
    ['Pothole is now offered with a motor car', 'A taxi is in it, and so the agent has raised the price. It is always the furnishings that sell a room.'],
  ],
  'Pothole won’t take a double': [
    ['Agent measures taxi’s wheel for a bedroom!', 'The wheel had fallen into the agent’s pothole, and he handed it back up. The room will not take a double, and we have been in worse.'],
    ['Pothole’s bedroom is on the small side', 'The agent measured a taxi’s wheel in the hole, and says that it will not take a double. One’s own did not, after a while.'],
  ],
  'Couple being brave about pothole': [
    ['Young couple about to buy a pothole!', 'The couple were at the edge with a tape measure, being brave about it. We remember when that money would buy a whole road.'],
    ['Couple view a pothole, and are brave about it', 'The couple had brought a tape measure. One remembers seeing the west wing for the first time.'],
  ],
  'Pothole has back door': [
    ['Pothole’s secret back door is no secret now!', 'The pothole’s door comes out two streets away. The agent begged us to keep quiet until somebody signs, so we put it on the front.'],
    ['Pothole proves to have a back door', 'The door comes out two streets away. The agent would like that kept quiet until somebody has signed, so one mentions it only here.'],
  ],

  /* A diversion */
  'Sign moved after phone call': [
    ['Road sign moved as a favour to a mate!', 'Gary Two Phones was at the sign man’s wedding, so he rang him up. We have been writing letters since 1998, like fools.'],
    ['Road sign is moved, for a friend', 'Gary Two Phones had been to the wedding of the man who puts the signs out, and rang him. It is why one goes to them.'],
  ],
  'Sign turned round by citizen': [
    ['“Any citizen could do that,” says Steve Normal!', 'Steve had just turned a road sign to point the other way. We have met a lot of citizens, and none of them has ever used the word.'],
    ['Mr Normal turns a road sign round', 'Mr Normal took the sign down, turned it round and put it back. Any citizen could do that, he says. One has never met any citizen.'],
  ],
  'Diversion ends eventually': [
    ['Taxi gets out of diversion alive!', 'The taxi went all the way round, and the passenger has now seen the lot. We had given them up, and written something nice.'],
    ['Passenger completes the diversion', 'The passenger has now seen all of the diversion. People used to do the same with Italy, and were asked to talk about it afterwards.'],
  ],
  'Couple meet and marry on diversion': [
    ['Couple meet and marry while stuck on diversion!', 'The couple have been on the diversion since spring, and now it has one of its own. We give the marriage longer than the road.'],
    ['Wedding is announced from the diversion', 'The couple met on the diversion in the spring, and have yet to find the way off. One is always asked where people meet now.'],
  ],
  'Arrow painter runs out of right': [
    ['Man who paints arrows has run out of right!', 'From now on, everything goes left. We have looked at a map, and this newspaper’s office will never be seen again.'],
    ['Painter of arrows has no more right', 'The painter has used the last of it, and has only left. One turns left, and thinks of him.'],
  ],
  'Road found behind sign': [
    ['Missing road found behind its own sign!', 'The sign says that it is sorry, but it must have known. We ask what else they are keeping behind there, and if it is the buses.'],
    ['Road comes to light behind a sign', 'The sign says that it is sorry. An apology is so much warmer in reflective lettering.'],
  ],
  'Van full of signs isn’t lost': [
    ['Taxi follows van that ruins roads!', 'The van was full of signs, and knew the way, because that is where it is putting them next. We say hide the roads until it has gone.'],
    ['Van full of signs shows a taxi the way', 'The van was going there itself, since that is the next road to be closed. One did so enjoy that road.'],
  ],

  /* The last marrow */
  'Marrow cooked on engine': [
    ['Cabbie cooks a marrow on his engine!', 'Barry Crumb bought it at the market, with some butter. We have always said that taxis were overheated, and nobody saw the upside.'],
    ['Mr Crumb roasts a marrow on his engine', 'Mr Crumb had bought a marrow, and some butter. One is told that it wants an hour, or the ring road twice.'],
  ],
  'Man isn’t driver’s uncle, he says': [
    ['Uncle says that he is not cabbie’s uncle!', 'Then he gave the passenger a marrow, and money for their trouble. No stranger has ever been that keen to end a conversation.'],
    ['Man with a marrow denies a relation', 'Gary Two Phones says that he is his uncle, and the man says not. One has said the same, at christenings.'],
  ],
  'Marrow buckled up': [
    ['Marrow wears a seatbelt in back of taxi!', 'The marrow sat up straight, and gave nobody any trouble. It is the best passenger that this city’s cabs have had all year.'],
    ['Marrow travels in a seatbelt', 'The passenger strapped the marrow in themselves. One can tell a great deal about people from how they are with a vegetable.'],
  ],
  'Passenger now runs vegetable stall': [
    ['Passenger ends up with a vegetable stall!', 'The passenger stopped a taxi for one minute, and a man talked them into running his stall. There is a queue for carrots already.'],
    ['Passenger goes into the vegetable trade', 'A man talked them into taking over his stall, and people are asking for carrots. One has sent somebody round.'],
  ],
  'Crowd holds marrow': [
    ['Whole street queues up to hold a marrow!', 'The seller had shouted that he was being robbed, and that brought a crowd. We had a go, and it is heavier than it looks.'],
    ['Crowd takes turns to hold a marrow', 'The seller had said that he was being robbed. It is how one’s family gets through a will.'],
  ],
  'Man pays to be rid of marrow': [
    ['Man pays passenger to take his marrow away!', 'The passenger never asked what was wrong with the marrow. It is out there now, in a taxi, and nobody has warned the public.'],
    ['Man pays to be rid of a marrow', 'The passenger took the marrow, and did not ask why. One accepted a racehorse on those terms, and now one asks.'],
  ],
  'Marrow comes second': [
    ['Marrow robbed of first prize!', 'The marrow came in a taxi, was sold to a stall and still finished second. We have seen the winner, and its uncle was a judge.'],
    ['Marrow is placed second', 'The passenger sold the marrow to the next stall, who entered it. Second is the nicest place, since nobody asks one to speak.'],
  ],

  /* Somebody else's motorcade */
  'Driver hasn’t got earpiece, he says': [
    ['“What earpiece?” says man with an earpiece!', 'Steve Normal was asked about his earpiece in the mayor’s motorcade. They moved him to the front, so somebody was listening.'],
    ['Mr Normal is moved to the front of a motorcade', 'A man in the motorcade had asked about his earpiece, and he said that he had none. The discreet are always placed well.'],
  ],
  'Mayor buys photo of mayor': [
    ['Mayor caught dribbling on a treaty!', 'Gloria Flash got the picture, and he bought it from her before we could. That is our money, and we paid for the treaty as well.'],
    ['Mayor acquires a portrait of himself', 'Gloria Flash took the photograph while he slept on a treaty. It is a speaking likeness, and he has seen to it that it will not.'],
  ],
  'Sleeve thinks about it': [
    ['Mayor’s security has to ask a sleeve!', 'A man listened to the passenger, and then talked to his cuff, and everybody waited. At least the sleeve thought about it.'],
    ['Sleeve is consulted in the motorcade', 'A man with an earpiece put the passenger’s case to it, and it took its time. One does like a sleeve that thinks.'],
  ],
  'Passenger opens library': [
    ['Library opened by somebody out of a taxi!', 'The passenger got mixed up in a motorcade, and was handed the big scissors. So what did the mayor open, and was it a tin?'],
    ['Passenger opens a library', 'The passenger had been mistaken for somebody, and was given the large scissors. There is a tour. One is never mistaken for anybody.'],
  ],
  'Queue of babies at taxi': [
    ['Parents push babies through taxi’s window!', 'The parents wanted them kissed by somebody important, and it was only a passenger. Those babies will have to be done again.'],
    ['Several babies are presented at a taxi', 'The babies were passed in to be kissed, and passed out again. One shakes hands, and leaves it at that.'],
  ],
  'Crowd weeps at taxi': [
    ['Crowd weeps as taxi drives past!', 'The taxi was in the motorcade, so people thought that it was somebody. We have cried at a lot of taxis, and never got a flag.'],
    ['Taxi is wept over by a crowd', 'The taxi had been taken for somebody, and it turned off at the lights without a word. That is exactly how it ought to be done.'],
  ],
  'Passenger promises bridge': [
    ['Passenger promises city a new bridge!', 'The passenger shouted about it from a car doing sixty, and the mayor has said less. We want it by Friday, with no taxis on it.'],
    ['Passenger promises the public a bridge', 'The promise was made from a moving car, with every light green. One has been promised a great deal at that speed.'],
  ],

  /* A duck in a hurry */
  'Woman wades with taxi and duck': [
    ['Tiny carries taxi through flood, and duck too!', 'Tiny got out, picked up the car and waded. That duck can swim, and it sat there and let her.'],
    ['Tiny Morwenna carries a taxi through the flood', 'Tiny got out and waded with it, and gave a duck a lift. It is a mark of breeding to accept.'],
  ],
  'Flood goes down, takes shoe': [
    ['Flood runs off with a passenger’s shoe!', 'The passenger stood and watched the shoe go. We have asked the police to look for one wet shoe, and they have found four hundred.'],
    ['Flood leaves, taking a shoe', 'The shoe was the passenger’s, and they watched it go. One should always see a guest off, whatever they have under their arm.'],
  ],
  'Duck leads taxi to pond': [
    ['Taxi follows duck, and ends up in pond!', 'The duck was going home, and nobody in the car thought about where that might be. Now the taxi is at the deep end of a pond.'],
    ['Duck goes home, and a taxi goes with it', 'The duck’s pond is very nice, and the car is at the deep end. One should ask where people live before one follows them there.'],
  ],
  'Taxi struggling, says duck': [
    ['Taxi comes bottom of a class of ducklings!', 'There are seven of them and they are all doing very well. The cab has an engine and four wheels, and we want to see its report.'],
    ['Taxi joins a class of ducklings', 'There are seven others, and they are all further on. One had a governess who used the word “trying” in the same way.'],
  ],
  'Duck finds road': [
    ['Duck finds the road that nobody else could!', 'The duck went left in the flood, and there the road was. This city has a whole department for that, and none of them can even float.'],
    ['Taxi follows a duck, with success', 'The duck went left through the flood, and there was a road. One has been led by ministers who could not say as much.'],
  ],
  'Duck beats traffic': [
    ['Duck gets taxi there before everybody!', 'The duck knew about the current, and they came in sideways, a whole street ahead. The rest of us used the road, like idiots.'],
    ['Taxi arrives sideways, on a duck’s advice', 'The duck understood the current, and they were a street ahead of everybody. It is no way to enter a room, but it is noticed.'],
  ],

  /* The marathon */
  '{driver} takes marathon record': [
    ['{driver} wins a medal in under a second!', 'The cab went over the marathon’s finishing line, and that was all it took. Thousands of people have trained for that with legs.'],
    ['{driver} sees a finishing line, and takes it', 'The line was the marathon’s, it took under a second, and there is a medal. One understands that it is usual to run first.'],
  ],
  'Eleven knees done from taxi': [
    ['Doctor mends eleven knees without leaving cab!', 'Dr Lena Voss leaned out and did marathon runners as they came. Somebody out there still has one bad knee, and we want them found.'],
    ['Dr Voss sees to eleven knees', 'The knees were marathon runners’, and she did not get out of the taxi. One notes that it is an odd number, and does not ask.'],
  ],
  'Wardrobe finishes last': [
    ['Man dressed as wardrobe finishes marathon!', 'The wardrobe came last, and the passenger clapped him all the way in. We have nothing to say about taxis today. We are too upset.'],
    ['Wardrobe completes the marathon', 'The wardrobe was a man dressed as one. He was the last to finish, and the passenger clapped. Good furniture is never in a hurry.'],
  ],
  'Taxi wins marathon': [
    ['Taxi wins marathon, and must be tested!', 'There was a podium and an anthem, and now they want something in a cup. It is full of petrol, and it has never hidden it.'],
    ['Taxi wins the marathon, and is handed a cup', 'The cup is for a sample. One no longer accepts drinks at sporting events.'],
  ],
  'Teapot hits wall': [
    ['Teapot down in the marathon!', 'A man dressed as one hit the wall, fell on his spout, and had a taxi stuck behind him. It had better not have beeped.'],
    ['Teapot is overcome in the marathon', 'The teapot had hit the wall, as runners say, and gone down on his spout. One suspects that nobody had warmed him first.'],
  ],
  'Taxi overtaken by banana': [
    ['Taxi overtaken by a banana and two nuns!', 'The runners were in the marathon, and went past the taxi on foot. It hid up a side road for the shame, and so it should.'],
    ['Taxi is overtaken by a banana and two nuns', 'The banana and the nuns were running the marathon. One does not mind being passed, but one likes to know them.'],
  ],
  'Leader is in taxi': [
    ['Whole marathon moves over for a taxi!', 'The runners thought that the taxi was the leader. Not one of them looked down and noticed that it had wheels.'],
    ['Runners make way for their leader, a taxi', 'The taxi was driving on the course, and was taken for him. One has seen a good many leaders arrive in just that way.'],
  ],

  /* Brenda's eleven seconds */
  'Passenger says “only” about seconds': [
    ['Passenger says “only eleven seconds” to Brenda!', 'Brenda Stopwatch has been explaining what is wrong with “only” ever since. Has anybody taken them any water?'],
    ['Passenger says “only” to Brenda Stopwatch', 'The passenger said it of eleven seconds, and Brenda took it up. One knew a man who said it of a duchess.'],
  ],
  'Taxi waits until it isn’t early': [
    ['Taxi made to wait outside for being early!', 'Brenda Stopwatch sat her passenger at the kerb until they were on time. We have waited thirty years for a cab that was even late.'],
    ['Taxi waits until it is punctual', 'The taxi was early, so Brenda Stopwatch had it sit at the kerb. One has walked round many a square for the same reason.'],
  ],
  'Only the watch stops': [
    ['Brenda stops the clock, and time ignores her!', 'Brenda Stopwatch wanted to talk about the time, so she pressed the button. The rest of it carried on. We are as shocked as she is.'],
    ['Brenda Stopwatch stops her watch, to no effect', 'Brenda had wished to discuss the time, and it went on without her. It has never waited for one either.'],
  ],
  'Nine seconds recovered': [
    ['Nine missing seconds found, but two still out!', 'Brenda Stopwatch had lost eleven seconds, and she is writing to somebody about the rest. They were last seen at a red light.'],
    ['Nine seconds are returned to Brenda Stopwatch', 'Two seconds are still out, and she will be writing to somebody. One lent a weekend once, and never saw it again.'],
  ],
  'Woman had six minutes saved up': [
    ['Cabbie has been hoarding minutes since March!', 'Brenda Stopwatch had put six of them by, and gave them to a passenger. The rest of us have been late since March. Now we know why.'],
    ['Brenda Stopwatch had some minutes put by', 'Brenda had been saving minutes since March, and gave her passenger six. One only ever gets a diary.'],
  ],
  'Driver has laminated card for this': [
    ['Brenda has a card for when it all goes wrong!', 'Brenda Stopwatch had allowed for this, and it is even laminated. We have asked if there is one about us, and she would not say.'],
    ['Brenda Stopwatch has a card for disasters', 'Brenda has a card for the occasion, and it has been laminated. One’s own disasters are so rarely catered for.'],
  ],
  'Passenger eleven seconds late': [
    ['Cabbie dumps passenger over eleven seconds!', 'Brenda Stopwatch had counted every one of them. We have always wanted a taxi that ran on time, and we would like to take it back.'],
    ['Passenger is late by eleven seconds', 'Brenda Stopwatch did not wait. One keeps people waiting for an hour, but one does it on purpose.'],
  ],

  /* Gary's other phone */
  'Phone rings for six streets': [
    ['Phone rings for six whole streets in taxi!', 'The phone is one of Gary’s, and the passenger just held it. They will have that tune for life, and now we have it too.'],
    ['Telephone rings for six streets', 'The telephone was one of Gary’s, and his passenger will always have the tune. One was at school with somebody like that.'],
  ],
  'Taxi collects corner sofa': [
    ['Passenger picks up phone and gets a sofa!', 'The passenger answered for Gary Two Phones and said yes, and now there is a corner one to collect. This is why we never pick up.'],
    ['Passenger says yes to a sofa, by telephone', 'The passenger had answered a telephone for Gary Two Phones, and it is a corner one. One should always ask which corner.'],
  ],
  'Mother not fooled': [
    ['Cabbie’s mum not fooled by voice on phone!', 'Gary Two Phones had his passenger answer it, and she knew in a second. She is still on the line, and it has gone very quiet.'],
    ['Gary’s mother is not taken in by a passenger', 'The mother had rung Gary Two Phones, and his passenger answered. She has not hung up. One recognises the technique.'],
  ],
  'Voice note is mostly wind': [
    ['Taxi stops to listen to wind on a phone!', 'Somebody sent the wind to Gary Two Phones as a message, and they heard it to the end. There is wind outside, and it is free.'],
    ['Telephone message proves to be mostly wind', 'Gary Two Phones and his passenger heard it through to the end. One has sat through a christening that said less.'],
  ],
  'Shortcut goes through garage': [
    ['Taxi drives straight through a man’s garage!', 'The man is called Dave, and he sent Gary Two Phones the route himself. That is what happens when people make friends with taxis.'],
    ['Shortcut goes through somebody’s garage', 'The garage is Dave’s, and he had recommended it to Gary Two Phones himself. One does so like to be shown round.'],
  ],
  'Driver takes other call, goes there': [
    ['Cabbie answers other phone and drives off to it!', 'Gary Two Phones was on his way to a passenger when it rang. We say take one of them off him, and then the other.'],
    ['Gary Two Phones takes a call, and goes to that', 'Gary had been on his way to a passenger. It is how one leaves most dinners.'],
  ],

  /* What was going on */
  'Nobody remembers why it’s lids': [
    ['City shuts for lids, and nobody knows why!', 'The Festival of Lids is on again. We asked everybody there what it was for, and all they did was hold them up.'],
    ['Festival of Lids is here again', 'Nobody remembers why it is lids, and nobody likes to ask. One could say as much of the opera.'],
  ],
  'Meterborough lose to Meterborough': [
    ['Meterborough robbed by Meterborough!', 'One lot walked out on the other in 1911, and they still cannot be in the same ground without somebody losing. It is always us.'],
    ['Meterborough lose, to Meterborough', 'One side left the other in 1911, and they still have to meet. It is so much like visiting one’s mother.'],
  ],
  'Bus drivers want what cabbies have': [
    ['Bus drivers want to be treated like cabbies!', 'There are no buses until drivers get the same treatment. We have seen how cabbies are treated, because it is mostly us.'],
    ['Buses and trains stop out of envy', 'The drivers want what the drivers have. One’s own staff tried it, and there was a very difficult Thursday.'],
  ],
  'Dead rise, allow extra time': [
    ['Dead rise, and nobody thinks of the traffic!', 'The dead have had all the time in the world, and they had to do it today. Not one of them has taken a bus.'],
    ['The dead have risen, and are receiving visitors', 'One is asked to allow extra time. Several of them have never looked better.'],
  ],
  'Aliens double-parked': [
    ['Aliens cross galaxy, and then double-park!', 'The aliens came all that way, and left it next to somebody’s hatchback. We say no welcome until they have been given a ticket.'],
    ['Visitors from another world double-park', 'The aliens have come a very long way to do it. One makes allowances, the first time.'],
  ],
  'Swimming not advised': [
    ['Huge old thing wakes up in harbour!', 'The official advice is not to go swimming. We would like to thank the official, and ask what he does the rest of the year.'],
    ['Something very old gets up in the harbour', 'Swimming is not advised. It is the oldest family in the district, and one has left a card.'],
  ],
  'Month’s rain lasts twelve minutes': [
    ['City gets month’s rain in twelve minutes!', 'Nothing else here has ever been finished in twelve minutes. We say put the rain in charge of the roadworks.'],
    ['The month’s rain is over in twelve minutes', 'One need not think of it again until next month. If only the opera would come to the same arrangement.'],
  ],
  'One lamp post still visible': [
    ['Fog steals city, and leaves one lamp post!', 'We used to have streets here, and a town hall. We would like the streets back.'],
    ['City is reduced to a single lamp post', 'The fog has hidden the rest. One has never seen the place look better.'],
  ],
  'City behaves for an hour': [
    ['City nice to itself for a whole hour!', 'The sun came out, and nobody shouted at anybody. It is over now, and we would like to apologise to our readers.'],
    ['City behaves itself for an hour', 'The sun was out, and people were kind to each other. One had the car brought round, but by then it was over.'],
  ],
  'Trees take over roads for autumn': [
    ['Trees dump their leaves on our roads again!', 'The trees drop them every year, and not one has ever swept up. They had all summer to think of somewhere else.'],
    ['The trees are undressing, in the road', 'The trees do it every autumn, and never think of the neighbours. One looks away until the spring.'],
  ],
  'City forgets how roads work': [
    ['City forgets how to drive because of some snow!', 'Nobody can remember how a road works. The taxis never knew, so for once it is a fair race.'],
    ['Snow falls, and everybody is amazed', 'Nobody can remember how a road works. One’s own was cleared by somebody, and one has not asked by whom.'],
  ],
  'Pigeons refuse designated seating': [
    ['Pigeons refuse to sit where they are told!', 'The pigeons are in town for a conference, and seats were put out. They are using everything else. We would not look up.'],
    ['Pigeons decline the seating provided', 'The pigeons are here for a conference, and prefer to perch. One has never cared for a place card either.'],
  ],
  'Every parent finds same shortcut': [
    ['Every parent in city finds same shortcut!', 'The parents all took the shortcut at once, so it is now the longest road we have. Make them walk, we say, and drive the children.'],
    ['Shortcut is discovered by everybody', 'Every parent in the city is now in the shortcut. That is the trouble with a good secret, and with having children.'],
  ],
  'Road develops basement': [
    ['Road gets a basement, and nobody asked for it!', 'We rang to find out if the hole had permission. They said that nothing down there had asked them either.'],
    ['Road now has a basement', 'So has everybody else in one’s street. One does hope that there is not to be a cinema.'],
  ],
  'Roadworks to finish eventually': [
    ['Roadworks will finish “eventually”, say signs!', '“Eventually” is the only date that anybody will give. We will be paying our council tax on the same day.'],
    ['Roadworks are given a finishing date', 'The date is “eventually”. One admires the candour, and has begun to use it in replies to invitations.'],
  ],
  'Vegetables fresh, tempers aren’t': [
    ['Fury at the market over some lovely leeks!', 'Everybody there is shouting and shoving. It is our sort of place, and the carrots are very good too.'],
    ['Market is in, and in a mood', 'The vegetables are fresh, and the tempers are not. One sends the cook, and hears about it in the gravy.'],
  ],
  'Mayor goes somewhere, apparently': [
    ['Mayor off somewhere, and nobody knows where!', 'The mayor has gone to something important, we are told. That rules out here, and we have asked if he has to come back.'],
    ['Mayor is going somewhere important', 'Nobody has been told where. It is how one can tell that it is luncheon.'],
  ],
  'Ducks enjoying flood': [
    ['City floods, and the ducks are loving it!', 'The ducks could not be happier if they had planned it. This newspaper does not believe in coincidence.'],
    ['Ducks are having a very good flood', 'One does not often see them on the better streets. They have been no trouble, and have kept to the middle.'],
  ],
  'Marathon runners not registered': [
    ['Thousands run through city without permission!', 'Nobody has signed up for this marathon, so we ask what they are running from. If it comes past our office, we are going too.'],
    ['Marathon is held without introductions', 'None of the runners has registered. They simply came. It is how one’s garden parties began to go wrong.'],
  ],
};

export const NORMAL: Press = { city: 'Normal City', titles: [RED_LIGHT, GILDED_GAZETTE], covers: { ...COVERS, ...NORMAL_CAST, ...NORMAL_INSPECTIONS }, about: {} };
