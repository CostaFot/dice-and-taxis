import type { Covers, Press, Title } from '../../game/edition.ts';

/** Rex is always shouting, mostly about taxis. He’s never once been wrong, he says. */
const RED_LIGHT: Title = {
  id: 'redLight',
  name: 'The Red Light',
  slogan: 'If it happened, it’s a scandal.',
  by: { name: 'Rex Ruckus', role: 'Editor-in-chief' },
  likes: { disaster: 5, trouble: 6, cancelled: 4, strange: 5, bad: 3, missed: 3, none: 6, profit: 4, city: 1, trait: 2, brilliant: 2, perfect: 4, good: 1, kept: 0 },
  bad: [
    ['{news}! Taxi to blame!', 'It happened in a TAXI. It ALWAYS happens in a taxi. How many more times?'],
    ['{news}! And nobody has resigned!', 'We rang the council. It was ENGAGED. That’s what they WANT us to think.'],
    ['{news}! How was this allowed?', 'It was on the way to {place}, in BROAD PUBLIC. Ban taxis! Ban {place}!'],
    ['{news}! Is anyone in charge?', 'We put it to a taxi driver, who said “Where to?” That says it ALL.'],
    ['{news}! We warned this city!', 'We warned it in JUNE. We warned it in CAPITALS. Did anybody LISTEN?'],
  ],
  good: [
    ['{news}! What are they hiding?', 'It went WELL. In a TAXI. When did that last happen? Who’s being PAID?'],
    ['{news}! It won’t last!', 'One nice thing happens to a taxi and they expect a PARADE. Not from US.'],
    ['{news}! But at what cost?', 'Everybody’s SMILING. That’s how it starts. That’s how we got ROUNDABOUTS.'],
    ['{news}! Don’t be fooled!', 'It’s GOOD NEWS, says everyone who was there. They would. They were THERE.'],
  ],
  cancelled: [
    ['{news}! Passenger left at kerb!', '{driver} CANCELLED. Is that a reason? Is that even a SENTENCE?'],
    ['Cancelled! “{news}”!', 'A passenger stood there WAITING for {driver}. They might as well have waited for a BUS.'],
    ['{news}! So now we WALK?', '{driver} set OFF and then turned ROUND. Even a BOOMERANG gets there FIRST!'],
    ['{news}! Excuse of the week!', 'It came from {driver}. It beat LAST week’s, which was ALSO a taxi. Ban EXCUSES!'],
  ],
  kept: [
    ['{news}! Passenger on time!', 'They got to {place} and they weren’t even LATE. By TAXI! We’ve asked for a RECOUNT.'],
    ['On time! “{news}”!', 'One passenger got to {place} when they SAID they would. Who do they think they ARE?'],
    ['{place}! On time! Who let them?', '{news}! And the passenger was THERE! We had a MAN there as well. HE was late!'],
  ],
  missed: [
    ['{news}! Taxis to blame!', 'They were EXPECTED at {place}. Where were they? Ask a TAXI DRIVER. They won’t know EITHER.'],
    ['{news}! Because nobody turned up!', 'There was ONE empty place at {place}. There’s always one. It’s always TAXIS.'],
    ['{news}! Where were they?', 'Not at {place}! We LOOKED! Nobody ever thinks to look in the TAXIS! LOOK IN THE TAXIS!'],
    ['No-show at {place}!', '{news}! The passenger MISSED it! First taxis took our ROADS. Now they want our AFTERNOONS!'],
  ],
  city: [
    ['{news}! Is nobody in charge?', 'It was the WHOLE DAY. It was EVERYWHERE. We blame the council. We blame taxis FIRST.'],
    ['{news}! And we’re paying for it!', 'We looked out of the window and THERE IT WAS. Shut the window! Shut the CITY!'],
    ['{news}! It’s EVERYWHERE!', 'We rang the council. It was there TOO. We’d run for our LIVES, but we’d need a TAXI!'],
  ],
  trouble: [
    ['{Count} things go wrong! One driver!', 'It was {driver}. EVERY time. Give the rest of the city a TURN!'],
    ['It was {driver}! It’s always {driver}!', '{Count} things went wrong and ONE NAME kept coming up. We’ve printed it TWICE.'],
  ],
  profit: [
    ['Where did all that money come from?', 'They left home with {start}. They came back with {end}. Nobody gets RICH in a taxi. NOBODY!'],
    ['Passenger’s wallet fatter than ours!', 'Out with {start}. Home with {end}. Turn out their POCKETS! Turn out EVERYBODY’S!'],
  ],
  perfect: [
    ['Five out of five! It’s a fix!', 'EVERY appointment! ON TIME! Nobody does that in this city. Somebody check the CLOCKS!'],
    ['On time all day! What’s their game?', 'Five appointments. FIVE! We can’t get a PLUMBER to do ONE!'],
  ],
  none: [
    ['Not one! Every appointment missed!', '{Count} places expected them. {Count} places are STILL WAITING. Taxis did this. TAXIS!'],
    ['Zero! Nil! Nought! None!', 'The passenger got NOWHERE. All day! By TAXI! This paper has the front page it was BORN for.'],
  ],
  quiet: [['Passenger goes home! That’s it?', 'They had {end} on them and NOTHING to say for themselves. We were in that HEDGE for HOURS!']],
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
    ['{news}, in full view of the public', 'One tried not to look. One has now had to have it described three times.'],
    ['{news}, and nobody was dressed for it', 'There is a right way for a journey to go badly. It involves a better car.'],
    ['{news}. We say no more', 'It would be unkind to go into it. The details are being passed round at luncheon.'],
  ],
  good: [
    ['{news}, one is pleased to report', 'It was bound to go well for them eventually. One simply had not expected to be asked to print it.'],
    ['{news}, and very nicely too', 'It was all rather well done, for a taxi. One must not encourage them.'],
    ['{news}, to general surprise', 'Nobody was hurt, and one or two people enjoyed it. It is hardly the season’s high point, but it is on the list.'],
  ],
  cancelled: [
    ['{news}, so nobody came', '{driver} sent regrets, and the passenger was left on the pavement. One has been let down by better.'],
    ['{news}, by way of excuse', 'It was good enough for {driver}, who did not come. In our day one simply had a headache.'],
    ['A cancellation, and a poor one', '“{news}” was the whole of it. {driver} might at least have sent a second page.'],
    ['{driver} is not coming', '{news}, it seems. One keeps a list of excuses by the telephone, and that is not on it.'],
  ],
  kept: [
    ['{news}, and the passenger was there', 'They reached {place} on time, which is a little keen. One allows it from people who are new.'],
    ['{news}, promptly', 'The passenger was expected at {place} and actually came. It is no way to be talked about.'],
    ['A guest arrives at {place}', '{news}. They were on time. One has always found that the interesting people come after.'],
    ['{news}, as arranged', 'The passenger was at {place} at the hour they were asked for. One hopes that somebody was there to notice.'],
  ],
  missed: [
    ['{news}, in the passenger’s absence', 'They were expected at {place}. One prefers to be missed on purpose.'],
    ['{news}, and nobody sent word', 'The passenger did not get to {place} in time. A note would have been nice. A good one is remembered longer than a guest.'],
    ['Somebody is not at {place}', '{news}. It was the passenger. One can only be missed properly by people one has met.'],
    ['{news}, as they will hear', 'The passenger was not at {place} to see it. Everybody who was is telling everybody who was not.'],
  ],
  city: [
    ['{news}, one gathers', 'It went on all over the city. One saw it from the window, and drew the curtain.'],
    ['{news}. How tiresome', 'It is all anybody could talk about, so one has had to find other people.'],
    ['{news}, all day', 'One does not object to it. One objects to it being for everybody.'],
  ],
  trouble: [
    ['{driver} has a trying day', '{Count} things went wrong in the one car. One begins to feel for the car.'],
    ['{driver} much talked about', 'It was {count} incidents, and all before one had been introduced.'],
  ],
  profit: [
    ['Passenger comes into money', 'They went out with {start} and came home with {end}. One does not ask. One has started nodding to them.'],
    ['Passenger suddenly much more interesting', 'It was {start} this morning, and {end} by the end. One had always said they had something.'],
  ],
  perfect: [
    ['Passenger punctual five times in one day', 'They kept every appointment they had. It is all rather eager.'],
    ['Passenger seen everywhere, on time', 'It was five engagements, and not one of them missed. One worries that they enjoy it.'],
  ],
  none: [
    ['Passenger expected in {count} places', 'They were seen at none of them. It is much the surest way to be talked about.'],
    ['A day of empty chairs', 'The passenger had {count} engagements and kept none. One has built an entire reputation on less.'],
  ],
  quiet: [['Passenger goes home, and stays there', 'They had {end}, and kept their opinions to themselves. One was quite moved.']],
  marks: [
    'No further correspondence will be enjoyed.',
    'The other newspaper will have this in capitals.',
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
    ['Police find another boot inside taxi boot!', 'They opened the boot. There was a SMALLER BOOT in it. How deep does this go? Who’s CHECKING?'],
    ['Taxi found to have hidden depths', 'An officer has discovered a smaller boot inside the boot. It is the first time anybody has accused a taxi of depth.'],
  ],
  'Taxi given spelling test': [
    ['Can taxi drivers even spell? Police find out!', 'First the breath test. Then the eye test. Then SPELLING. We asked for the marks. Nobody would spell them OUT.'],
    ['Police ask taxi to spell', 'The driver was examined on breath, eyesight and spelling. One applauds the ambition on both sides.'],
  ],
  'Passenger warned about geese': [
    ['Police warn passenger! About GEESE!', 'Not about TAXIS. About GEESE! What do they KNOW? How many geese ARE there? Is one of them DRIVING?'],
    ['A word of caution, concerning geese', 'A passenger was let off with a warning, and it was about geese. One has been saying the same for years, mostly at christenings.'],
  ],
  'Police escort for late passenger': [
    ['Police escort! For a taxi! Who paid?', 'One passenger was in a hurry and got BLUE LIGHTS. This paper’s been in a hurry since 1974. Where are OURS?'],
    ['Police accompany passenger, by choice', 'An officer escorted the taxi because she was going that way. Most people who travel with the police have less say in it.'],
  ],
  'Police salute ordinary taxi driver': [
    ['Why are police saluting this cabbie?', 'An officer called Steve Normal “SIR”. He says he’s a TAXI DRIVER. That’s exactly what he WOULD say.'],
    ['Taxi driver addressed as “sir”', 'An officer saluted Mr Normal, and seemed to mean it. One has known earls wait years for less.'],
  ],
  'Grandmother outruns police': [
    ['Hold my sweets! Doris outruns the law!', 'Doris Pickett lost the POLICE. She also lost both WING MIRRORS. Lock her up! Or give her a JOB!'],
    ['Doris Pickett declines to be stopped', 'She handed the passenger her sweets and left the police behind. Her manners were impeccable throughout.'],
  ],
  'Nobody was driving, say police': [
    ['Nobody was driving! And nobody cares!', 'Police shone a torch in and found NO DRIVER. They wrote down NOTHING. At last, a taxi driver we can’t blame!'],
    ['Driver not at home to police', 'An officer looked in, saw an empty seat and was too well bred to mention it.'],
  ],

  /* Flash */
  'Passenger looks worse in second photo': [
    ['Flashed twice! Camera shows no mercy!', 'TWO flashes. TWO photos. The second one is WORSE. We could print it. We have STANDARDS. (See page 9.)'],
    ['Passenger sits for two portraits', 'Both were taken at the roadside, by the police. The sitter might try a third, with somebody who likes them.'],
  ],
  'Passengers to pay speeding fines': [
    ['Driver speeds! Passenger pays! We scream!', 'There’s a new pilot scheme and the fine goes to the BACK SEAT. Whose idea was that? Put THEM in the back seat!'],
    ['Fines now payable from the rear', 'The driver was too fast and the passenger was charged. It is the sort of arrangement staff have always hoped for.'],
  ],
  'Taxi waves at speed camera': [
    ['Taxi taunts speed camera!', 'The flash was for the car BEHIND. So they WAVED. This is what taxis do when nobody STOPS them.'],
    ['Taxi waves at photographer, is ignored', 'The camera had wanted the car behind. One does admire people who can enjoy a party from outside.'],
  ],
  'Speed camera out of film till March': [
    ['No film! No law! Taxis run riot till March!', 'The speed camera’s EMPTY. A taxi found out and SPED UP. How much is a roll of film? We’ll hold a RAFFLE!'],
    ['No photographs until March', 'The speed camera is out of film, and a taxi went faster at once. So few people behave without a photographer.'],
  ],
  'City thanks woman for doing 17': [
    ['Seventeen! And they sent her a card!', 'Doris Pickett did SEVENTEEN and the city said THANK YOU. There was MONEY in it. We’ve been doing NOTHING for years!'],
    ['Correct use of stationery, at last', 'The city has sent a card to thank Doris Pickett for driving at 17. There was money inside, which one overlooks.'],
  ],
  'Empty car does eighty': [
    ['Eighty miles an hour! Nobody at the wheel!', 'They’ve got a PHOTO. There’s NOBODY in it. They’ve closed the case! Is NOBODY running this city?'],
    ['Empty taxi photographed at eighty', 'There is no one to be seen in it. It is the most flattering picture of a taxi one has come across.'],
  ],

  /* Roadworks */
  'Passenger looks at cone': [
    ['Cone hell! Passenger forced to look at it!', 'ONE cone. ONE man. Since 1987! Where’s the ROAD? Where’s the APOLOGY? Where’s the OTHER cone?'],
    ['Passenger makes a study of a cone', 'There was nothing else to look at and a good deal of time to do it. One has sat through worse at the opera.'],
  ],
  'Passenger now part of city': [
    ['Stuck in the road! For ever!', 'A taxi went through a CONE and into WET CEMENT. The passenger is now PAVEMENT. The council will dig them up by TUESDAY.'],
    ['Passenger finally makes an impression', 'It is in cement, and expected to last. The roadworks began in 1987, and this is their first result.'],
  ],
  'Man chases taxi with cone': [
    ['Cone man snaps! Taxi chased down road!', 'He picked up his CONE and he RAN at it. We have ONE question. Why has nobody done this BEFORE?'],
    ['Workman seen running', 'A man from the roadworks pursued a taxi with his cone. It is the first sign of movement there since 1987.'],
  ],
  'Cone moved slightly': [
    ['Cone moved! Then came the cover-up!', 'Everybody agreed not to MENTION it. Well, we’re mentioning it. WE ARE MENTIONING THE CONE.'],
    ['A cone is nudged, and nothing is said', 'Everybody present agreed not to mention it. At last, a taxi with some breeding.'],
  ],
  'Man kept finished road for himself': [
    ['Secret road! One man had it all along!', 'It’s FINISHED. It’s EMPTY. It was behind the CONE. This city sat in traffic and he had a ROAD!'],
    ['A private road is discovered', 'A workman had been keeping it to himself. One quite sees why. It has now had a taxi on it.'],
  ],
  'Road moved at woman’s request': [
    ['One look from Tiny! Whole road moves!', 'They’ve been at it since 1987. Tiny Morwenna LOOKED at them and it was DONE. Put her in charge of the BINS!'],
    ['Road moved, on request', 'Tiny Morwenna looked at a cone, and a man moved the road. One has a neighbour one would like her to look at.'],
  ],

  /* Geese */
  'Nobody asks goose to leave': [
    ['Goose hijacks taxi! Driver does nothing!', 'It got in the FRONT. Nobody asked it to LEAVE. Today a taxi. Tomorrow, the TOWN HALL.'],
    ['A goose takes the front seat', 'Nobody had the courage to mention it. One has given entire dinners under similar conditions.'],
  ],
  'Nineteen geese hiss, in turn': [
    ['Hissed at by nineteen geese! In a queue!', 'They took TURNS. Geese don’t take TURNS. Who’s TRAINING them? Who’s FUNDING them?'],
    ['Geese hiss, and wait their turn', 'All nineteen queued politely to be rude. The theatre could learn something.'],
  ],
  'Geese reach decision': [
    ['Geese hold secret talks in road!', 'Nineteen geese stopped a taxi, held a MEETING and LEFT. What was DECIDED? Who took the MINUTES?'],
    ['Geese confer, agree and go home', 'They settled the matter in the middle of the road. It was the best-run committee of the year.'],
  ],
  'Geese clear road for taxi': [
    ['Taxis using geese now! Is that legal?', 'They flew in a V. They cleared the ROAD. For ONE cab! The rest of us get a bus lane. SOMETIMES.'],
    ['Taxi preceded by geese', 'They flew ahead in formation and cleared the way. It was a better entrance than the occasion deserved.'],
  ],
  'Nineteen geese say sorry': [
    ['Nineteen geese forced to apologise!', 'Tiny Morwenna got OUT. Nineteen geese said SORRY. We’ve waited years for ONE apology! Does she do COUNCILS?'],
    ['Nineteen apologies received', 'Tiny Morwenna stepped out of her taxi, and the geese were sorry. One’s nephew ought to meet her.'],
  ],
  'Geese bow heads for nun': [
    ['What did the nun say to the geese?', 'It was a QUIET WORD. Nineteen geese BOWED and SHUFFLED OFF. What was the word? WHAT WAS THE WORD?'],
    ['Geese withdraw, with bowed heads', 'Sister Bernadette had spoken to them. It was the most graceful exit anybody has made all year.'],
  ],
  'Man’s chips attract sixty geese': [
    ['Chip blunder! Now there are sixty geese!', 'There were NINETEEN. Then Barry Crumb SHARED HIS CHIPS. Now there are SIXTY. Do the SUMS, Barry!'],
    ['A small lunch for sixty', 'Barry Crumb offered his chips to nineteen geese, and sixty came. One should always send invitations.'],
  ],
  'Geese still being geese': [
    ['Robot cab beaten by birds!', 'CABBY sat there waiting for the geese to stop BEING GEESE. So THIS is the future. It’s PARKED.'],
    ['CABBY waits for geese to finish', 'It believes that being a goose is only a phase. One thought the same of taxis.'],
  ],

  /* One quick thing */
  'Taxi driver not speaking to passenger': [
    ['Cabbie sulks! Passenger gets silent treatment!', 'The passenger said NO to a detour. The driver said NOTHING. SLOWLY. Is THAT on the receipt?'],
    ['Driver not speaking to passenger', 'An errand had been declined, and so was all further conversation. Some people pay extra for that.'],
  ],
  'Passenger given heavy end of wardrobe': [
    ['Passenger pays for taxi! Carries wardrobe!', 'It was “ONE QUICK THING”. It was a WARDROBE. It was the FOURTH FLOOR. They wanted a ride and got a JOB!'],
    ['Passenger moves in furniture circles', 'It was a wardrobe, up four floors, and they had the heavy end. One had always wondered how it got up there.'],
  ],
  'Taxi stops for haircut': [
    ['Hair-raising! Cabbie stops for a trim!', 'The passenger WAITED. The city WAITED. The driver had a HAIRCUT. We’ve seen it. It’s FINE. That’s not the POINT!'],
    ['Driver pauses journey to be trimmed', 'The passenger waited while it was done. At last, somebody in the trade is making an effort.'],
  ],
  'Parcel had nearly stopped ticking': [
    ['It was ticking! And they delivered it!', 'The driver dropped it off when it had NEARLY stopped. NEARLY! The passenger got money off. For what? LIVING?'],
    ['A parcel is delivered, ticking', 'It had nearly stopped by the time it arrived. The passenger received a discount and, one imagines, the rest of their life.'],
  ],
  'Passenger tipped for looking official': [
    ['Fake official pockets cash!', 'All they did was STAND THERE, looking OFFICIAL. Somebody TIPPED them. That’s how it starts. That’s how we got the COUNCIL.'],
    ['Passenger briefly taken for somebody', 'They looked official, and were tipped for it. It must have been the light.'],
  ],
  'Urgent errand was a pie': [
    ['The errand was a pie! It was a pie!', 'Barry Crumb stopped the taxi for PASTRY. He bought the passenger one TOO. That’s not kindness. That’s HUSH PIE.'],
    ['Mr Crumb calls on a pie', 'He bought the passenger one as well, and took it off the fare. One is obliged to report a kindness.'],
  ],
  'Appendix out, engine still running': [
    ['Doc nips out for appendix! Leaves engine on!', 'Dr Lena Voss stopped the cab, took out an APPENDIX and got back IN. Very clever. And WHERE was she PARKED?'],
    ['Appendix removed between engagements', 'Dr Voss kept the engine running and was back directly. One’s own surgeon takes all morning, and talks about golf.'],
  ],
  'Pensioner makes quick withdrawal': [
    ['Ninety seconds! Doris in bank “withdrawal”!', 'In and OUT, and a cut for the passenger just for WAITING. We’ve waited in that bank for HOURS. We got a PEN.'],
    ['Doris Pickett attends to her banking', 'She was ninety seconds, and found something for the passenger. One has never been served so quickly by asking.'],
  ],

  /* Is that…? */
  'Film star sad, very good at it': [
    ['Snubbed! Taxi drives past Chip Vanderloin!', 'He WAVED. They LEFT him there. The star of “Dogs Can’t Testify”! Have these people no TELEVISION?'],
    ['Film star not collected', 'Mr Vanderloin was left at the kerb, looking sad. It is thought to be his most convincing work.'],
  ],
  'Film star performs as dog in taxi': [
    ['Star barks in taxi! There was no escape!', 'Chip Vanderloin did the COURTROOM scene. Then he did it as the DOG. Those doors were SHUT. Somebody ring SOMEBODY!'],
    ['Mr Vanderloin performs, unasked', 'He gave the courtroom scene in the back of a taxi, and then again as the dog. The dog was the more restrained.'],
  ],
  'Taxi goes back for star’s hat': [
    ['One rule for hats! Another for us!', 'They turned the taxi ROUND for Chip Vanderloin’s HAT. When did a taxi ever go back for an ORDINARY hat?'],
    ['A hat is sent for', 'Mr Vanderloin had left it at the studio, and everybody went back. One has crossed a continent for a hat. It was a better hat.'],
  ],
  'Headrest now worth something': [
    ['Film star vandalises taxi!', 'Chip Vanderloin WROTE on the headrest and got out at the LIGHTS. When our kids do it, it’s GRAFFITI!'],
    ['Taxi headrest acquires a signature', 'Mr Vanderloin signed it and got out at the lights. It is now the most valuable part of the car.'],
  ],
  'Film star did not cry': [
    ['Chip Vanderloin did not cry in a taxi!', 'He paid for EVERYBODY and asked nobody to say he CRIED. So we won’t. WE WON’T SAY HE CRIED.'],
    ['Mr Vanderloin was not in tears', 'He paid the whole fare, and asked that nobody say he cried. It has therefore not been said, except here.'],
  ],
  'Flower bed died for this photo': [
    ['Flowers slaughtered for snap of Chip!', 'Gloria Flash did a U-turn through a FLOWER BED to get a photo. We’d NEVER do that. How much does she WANT for it?'],
    ['A flower bed makes way for the press', 'Gloria Flash drove through it to photograph Mr Vanderloin. The flowers were the only ones behaving.'],
  ],

  /* That noise */
  'Engine leaves taxi, looks relieved': [
    ['Even the engines are leaving taxis!', 'It FELL OUT. It looked RELIEVED. If the ENGINE won’t stay in a taxi, why should ANYONE?'],
    ['Engine and taxi announce separation', 'The engine has gone, and is said to look relieved. The passenger is also living apart from it, on the pavement.'],
  ],
  'Taxi runs on passenger’s shoe': [
    ['Cabbie takes passenger’s shoe for engine!', 'First they want the FARE. Then they want the SHOE. What’s next? The SOCK? This paper says NO to sock!'],
    ['A shoe is put to use', 'It was the passenger’s, and it is now part of the engine. One hopes it was not one of a pair.'],
  ],
  'Noise stops, nobody asks why': [
    ['Noise stops! Taxi driver asks no questions!', 'It made a noise. Then it DIDN’T. Nobody LOOKED. Nobody ASKED. This is how bridges fall DOWN.'],
    ['A noise is not discussed', 'It stopped of its own accord, and nobody referred to it again. It is how the best families manage.'],
  ],
  'Engine noise was a duck': [
    ['It was a duck! It was a duck all along!', 'There was a DUCK in the engine. It goes FASTER without it. How many of our taxis are mostly DUCK?'],
    ['Duck no longer in engine', 'The car is much quicker without it. One has noticed the same thing after certain guests go home.'],
  ],
  'Engine stable after surgery': [
    ['Car gets seen by doctor before we do!', 'Dr Lena Voss saved an ENGINE at the roadside. No waiting list! We’ve had this KNEE since April!'],
    ['Engine comfortable after operation', 'Dr Voss performed it at the roadside, with a clamp held by the passenger. It is resting. No flowers, please.'],
  ],
  'Taxi loses back half, keeps bass': [
    ['Half a taxi falls off! The bass plays on!', 'The BACK of DJ Handbrake’s cab is in the ROAD. The music DIDN’T STOP. We can hear it from HERE.'],
    ['Taxi reduced by half', 'The rear of DJ Handbrake’s car fell off, and the music went on. It was the wrong half.'],
  ],

  /* A shortcut */
  'Taxi passes same shop three times': [
    ['Same shop! Same shop! Same shop!', 'The app went past it THREE TIMES. It’s a SPONSOR. This newspaper would NEVER. (See adverts, pages 2 to 9.)'],
    ['A shop is passed, and passed, and passed', 'It turns out to be a sponsor. One had assumed the taxi was plucking up the courage to go in.'],
  ],
  'Field still a field': [
    ['That’s not a road! That’s a field!', 'The map said FIELD. The driver said SHORTCUT. It was a FIELD. This newspaper stands with the MAP.'],
    ['Taxi spends time in the country', 'The shortcut was a field, and has remained one. The air is said to do them good.'],
  ],
  'Taxi drives through wedding, twice': [
    ['I do! Look out! Taxi hits wedding twice!', 'ONE wedding. TWO taxis. And they were the SAME TAXI! Does nobody in this city KNOCK?'],
    ['Taxi attends wedding, and returns', 'It passed through the same service twice and stayed for neither. There was nothing from it on the gift table.'],
  ],
  'Shortcut same length, has cows': [
    ['Shortcut exposed! It’s not even short!', 'It’s EXACTLY as long as the road. All it’s got is COWS. Who’s behind it? FOLLOW THE MILK.'],
    ['Passenger enjoys company of cows', 'The shortcut was no shorter, but it did have cows. The conversation is thought to have improved.'],
  ],
  'Taxi uses carpet shop as road': [
    ['Taxi drives through carpet shop! On purpose!', 'In one side and out the OTHER. It saved them MINUTES. What did it save the RUGS?'],
    ['Taxi comes in through the carpets', 'It entered a carpet shop at one end and left by the other without buying. A great many people shop like that.'],
  ],
  'Grandmother has own tunnel': [
    ['Doris has her own tunnel! Who dug it?', 'She won’t SAY. It goes right UNDER us. We’ve been asking for a bus shelter for NINE YEARS!'],
    ['Doris Pickett uses her tunnel', 'She declined to say who dug it. A lady never does.'],
  ],
  'Taxi ruins fishing': [
    ['Taxi in lake! Is nothing sacred?', 'Fishing was the LAST quiet thing we had. Then a TAXI drove into it. Won’t somebody think of the FISH?'],
    ['Taxi joins fishing party', 'It arrived in the middle of the lake. The afternoon was spoiled, and nobody could think how to say so.'],
  ],

  /* The parade of lids */
  'Lids heard for miles': [
    ['The lids! The lids! Make them stop!', 'A taxi went the LONG WAY ROUND and could STILL hear them. The lids are WINNING.'],
    ['Lids audible from some distance', 'A taxi went a long way round to avoid the festival, and failed. One keeps a house in the country for precisely this.'],
  ],
  'Passenger crowned Grand Lid': [
    ['Who voted for the Grand Lid?', 'A taxi passenger’s been CROWNED. There was a SPEECH. There was no ELECTION. Is this how it ENDS?'],
    ['A new title is conferred', 'The passenger is now Grand Lid, and had to give the speech. It ranks just below a viscount and just above a saucepan.'],
  ],
  'Queue forms behind queuing float': [
    ['Stuck behind a float about being stuck!', 'The float was about QUEUING. A QUEUE formed. This city’s eating ITSELF.'],
    ['Float about queuing proves persuasive', 'A considerable queue formed behind it. Art so rarely gets through to taxis.'],
  ],
  'Passenger has lid': [
    ['They had a lid on them the whole time!', 'The parade asked to see a LID. The passenger PRODUCED one. Who carries a LID? Who ARE these people?'],
    ['Passenger correctly equipped', 'They were asked to show a lid, and had one with them. Nobody knows why it is lids, but one likes to see it done properly.'],
  ],
  'Wrong passenger is guest of honour': [
    ['Impostor waved through parade!', 'They opened the WHOLE ROAD for the guest of honour. It was some PASSENGER. The real one’s STILL OUT THERE!'],
    ['Guest of honour is somebody else', 'The crowd opened the road for the wrong person. One nods, one waves, and one never corrects them.'],
  ],
  'Parade throws money at DJ, hard': [
    ['DJ pelted with cash! Crowd means it!', 'DJ Handbrake turned it UP. They threw MONEY at him, HARD. Finally, a review we AGREE with.'],
    ['Music is rewarded, at speed', 'The parade threw money at DJ Handbrake, and some of it was meant kindly. One rarely sees patronage and criticism combined.'],
  ],
  'Woman wins best float': [
    ['She wasn’t even in it! And she won!', 'Tiny Morwenna only got out to HELP. They gave her BEST FLOAT. The other floats should be ASHAMED.'],
    ['Best float goes to a passer-by', 'Tiny Morwenna had stopped to help, and was given the prize. The others have had since last year to think about it.'],
  ],

  /* Somebody gets in */
  'Man still apologising': [
    ['Sorry! Sorry! Sorry! He won’t stop!', 'He got in the wrong taxi and said SORRY. And said it. And SAID it. When did a taxi driver ever say it ONCE?'],
    ['An apology overstays', 'A man had got into the wrong taxi, and was sorry at some length. It would have been quicker to keep him.'],
  ],
  'Taxi now mostly cello': [
    ['Cello takes over taxi!', 'A man got IN. Then his BROTHER. Then his brother’s CELLO. What’s NEXT? A PIANO? There’s no ROOM for a PIANO!'],
    ['A cello is given a lift', 'It got in at the lights, with two brothers. It is the most culture that seat has ever held.'],
  ],
  'Stranger asleep on passenger': [
    ['Stranger uses passenger as pillow!', 'He got in at the LIGHTS. He sat DOWN. He went to SLEEP on them. Do these doors not LOCK?'],
    ['Passenger found to be restful', 'A stranger got in at the lights and fell asleep on them. It is as close to approval as most of us get.'],
  ],
  'Stranger pays his half': [
    ['Honest man found in taxi!', 'He got in, sat down and PAID HIS HALF. He’s the only one in the CITY and nobody got his NAME.'],
    ['Gentleman pays exactly half', 'He joined at the lights, alighted at the station and settled up. One knows two earls who could be told about him.'],
  ],
  'Stranger leaves half a cake': [
    ['Who ate the other half of the cake?', 'A stranger paid the WHOLE fare and left HALF a cake. Half! What’s he HIDING? Where’s the REST?'],
    ['Stranger brings cake, leaves some', 'He paid for everything, and left half of it behind. One is not used to guests who contribute.'],
  ],
  'Man leaves moving taxi, pays first': [
    ['Man jumps from moving taxi!', 'He looked at the DRIVER. He looked in the MIRROR. He PAID and he JUMPED. What did he SEE? What DIDN’T he?'],
    ['Guest leaves early, settles first', 'He looked at Mr Vesper, then in the mirror, then paid and got out while it was moving. That is manners under pressure.'],
  ],
  'Civilian makes arrest': [
    ['Taxi driver arrests man! Can they do that?', 'Steve Normal says he’s a CIVILIAN. He’d been after this man for YEARS. Civilians don’t DO that, Steve!'],
    ['Mr Normal renews an acquaintance', '“Small world,” he said, and arrested him. One has been to parties like that.'],
  ],

  /* A man with a sack */
  'Robber takes next cab': [
    ['Robber asked to leave! So he took another!', 'He said SORRY and got in the cab BEHIND. They’re not even running AWAY now! They’re QUEUING!'],
    ['Robber apologises, takes next cab', 'He was asked to get out, and did so very nicely. It is a pity about the career.'],
  ],
  'Bank raid nets parking tickets': [
    ['Bank robber steals parking tickets!', 'A whole SACK of them! In this city even the LOOT is a FINE. And the passenger’s an ACCOMPLICE!'],
    ['Thief disappointed by contents', 'The sack was full of parking tickets, and the passenger is now an accomplice. One is judged by the company one shares a cab with.'],
  ],
  'Robber asks for next bank': [
    ['Taxi runs robber from bank to bank!', 'He didn’t want to get AWAY. He wanted the NEXT ONE. Is there a DISCOUNT? Is there a LOYALTY CARD?'],
    ['Robber keeps up his rounds', 'He asked only for a lift to the next bank. It is rare to meet a man who enjoys his work.'],
  ],
  'Robber has firm handshake': [
    ['They shook hands with a robber!', 'He rode in a taxi, left some CHANGE and shook HANDS. That’s more than we ever got from the MAYOR.'],
    ['Robber commended on his handshake', 'It was firm, and it came with some change. The banks speak less highly of him.'],
  ],
  'Robber forgets sack': [
    ['City’s worst robber leaves loot in taxi!', 'He GOT OUT. The sack DIDN’T. And the passenger KEPT it. So who’s the robber NOW? WHO?'],
    ['A sack is left behind', 'Its owner did not come back for it, and nobody ran after him. It was an oversight on both sides.'],
  ],
  'Robber takes job with pensioner': [
    ['Robber jumps in cab! Doris hires him!', 'He shouted “DRIVE!” She put on her GLOVES. By the end of the street he was on the PAYROLL. Is this a JOBS BOOM?'],
    ['Doris Pickett takes on staff', 'A robber had entered her employment by the end of the street. Good help will simply present itself.'],
  ],
  '“You’re nicked,” says taxi driver': [
    ['Arrested! By a cabbie! So who is Steve?', 'He nicked a ROBBER in his own TAXI and there’s a REWARD. Steve Normal is NORMAL. It’s in the NAME. That’s what worries us.'],
    ['Mr Normal exceeds his duties', 'He has arrested a robber, who had at least labelled his luggage. There is a reward.'],
  ],

  /* Road rage */
  'Passenger sorry for eleven things': [
    ['Eleven apologies! None from the driver!', 'The PASSENGER said sorry. ELEVEN times. The DRIVER just sat there. There should have been TWELVE!'],
    ['Passenger sorry on eleven counts', 'Each apology was initialled, on a laminated list. One keeps such a list oneself, but would never laminate it.'],
  ],
  'Road rage ends in written test': [
    ['Angry man makes taxi sit exam!', 'He had a LIST. He read out ALL of it. Then there was a TEST. It’s the best thing to happen to our roads in YEARS!'],
    ['Complaint includes examination', 'A gentleman read out his list, and then set questions on it. Standards are being kept up by the strangest people.'],
  ],
  'Nobody learns anything': [
    ['Five minutes of shouting! We loved it!', 'EVERYBODY shouted and NOBODY learned anything. That’s not road rage. That’s our MORNING MEETING.'],
    ['A frank exchange, to no purpose', 'Everybody shouted, and nobody was improved by it. One thought one had wandered into the other newspaper.'],
  ],
  'Angry man loses his place': [
    ['Come back, sir! There were eight more!', 'He had ELEVEN things to shout at a taxi driver. He lost his place at THREE and went HOME. FINISH THE LIST!'],
    ['Angry gentleman loses his place', 'He was at item three, and went home. A complaint should be learned by heart, like a sonnet.'],
  ],
  'Angry man needed a hug': [
    ['He came to shout! He hugged a cabbie!', 'A furious man burst into TEARS and let the taxi go FIRST. What’s happened to this city? What’s happened to RAGE?'],
    ['Tears at the kerbside', 'An angry gentleman wept, embraced the driver and gave way. One looks at the sky until it is over.'],
  ],
  'Van meets {driver}, leaves backwards': [
    ['Van takes one look and leaves backwards!', 'He wanted a WORD with the driver. The driver was TINY MORWENNA. He’ll be in reverse till TUESDAY.'],
    ['Van withdraws', 'Its driver had come to complain, and then met Tiny Morwenna. He left without once turning his back, as one does with royalty.'],
  ],
  'Nun says word': [
    ['Nun says word! We can’t print it! We tried!', 'Birds left the TREES. A van reversed all the way HOME. Our lawyers have seen the word. Our lawyers have gone HOME.'],
    ['Sister Bernadette says a word', 'It was only one, and the birds left the trees. This newspaper knows it, of course, but has never needed it.'],
  ],
  'Angry man worried about couple': [
    ['Angry man beaten to it by Keith and Marge!', 'He came to SHOUT. They’d ALREADY STARTED. He asked if they were ALL RIGHT. They’re not, sir. NOBODY is.'],
    ['Angry man finds the position taken', 'Keith and Marge had begun before he could. He was reduced to asking after their health.'],
  ],

  /* The toll troll */
  'Troll gives receipt': [
    ['Troll charges taxi to cross a bridge!', 'And then he gives them a LEAFLET about it. We KNOW what a bridge is! It’s a road with a TROLL on!'],
    ['Troll issues receipt', 'There was a leaflet as well. It is humbling that the best-run office in the city belongs to a troll.'],
  ],
  'It was a towel, says troll': [
    ['It’s always a towel! Riddle racket exposed!', 'Get it wrong and pay DOUBLE. The answer’s “a towel”. It’s ALWAYS “a towel”. Cut this out! TELL EVERYONE!'],
    ['Passenger undone by a towel', 'It was the answer to the riddle, as it always is. One had it at once, of course, and would never have said.'],
  ],
  'Troll brings out whiteboard': [
    ['Troll lectures taxi! There were diagrams!', 'They got the riddle WRONG. Out came the WHITEBOARD. Who gave him PENS? Who’s paying for these PENS?'],
    ['Troll explains, at length', 'The passenger had the riddle wrong, and there was a whiteboard. One has escaped shorter lectures by fainting.'],
  ],
  'Troll gives passenger six out of ten': [
    ['Six out of ten! And he let them across!', '“Close enough,” is it? It’s a BRIDGE! “Close enough” is how they BUILT it!'],
    ['Troll awards six out of ten', 'The answer was nearly right, and the barrier went up. It is a generous mark. One would have said five.'],
  ],
  'Troll still thinking': [
    ['Troll stumped! Barrier up! Go! Go! Go!', 'Somebody asked HIM one. He’s STILL THINKING. Everybody get across that bridge before he gets it!'],
    ['Troll lost in thought', 'The passenger asked him a riddle back, and he has not moved since. It is unkind to give a troll an idea. He has nowhere to put it.'],
  ],
  'Bridge troll resigns': [
    ['Troll quits! What did the cabbie tell him?', 'Norman Flatley told him WHO REALLY BUILT THE BRIDGE. He took off his VEST and he WALKED. Norman! RING US!'],
    ['Troll resigns on a point of fact', 'Norman Flatley told him who really built the bridge. One knew, of course. It was one’s uncle.'],
  ],
  'Troll afraid of pensioner': [
    ['What has Doris got on the troll?', 'He looked at the FLOOR till she’d gone. He’s a TROLL. He eats GOATS. What did Doris Pickett DO?'],
    ['Troll remembers Doris Pickett', 'He studied the ground until she had crossed. It is a pleasure to see somebody properly introduced.'],
  ],

  /* On the back seat */
  'Briefcase disappointed': [
    ['Mystery briefcase! And they didn’t even look!', 'It was WARM. It made a NOISE. They left it ALONE. We’d have had it open in SECONDS!'],
    ['Briefcase left unopened', 'It seemed disappointed. One does not open other people’s briefcases. One waits to be told at luncheon.'],
  ],
  Bees: [
    ['Bees! Bees! Bees! Bees in a taxi!', 'They were in a BRIEFCASE. Who packs BEES? Who packs bees and then FORGETS them?'],
    ['A few words on the subject of bees', 'There were some in the briefcase. That will teach the passenger to pry, and the bees to commute.'],
  ],
  'Warm wig takes to passenger': [
    ['It’s a wig! It’s warm! It likes them!', 'They opened a briefcase and a WIG took to them. It’s still WARM. Somewhere out there a judge is COLD.'],
    ['Passenger makes a friend, a wig', 'It was in the briefcase, it was warm, and it seemed to like them. One is glad they have somebody.'],
  ],
  'Sandwich money found with sandwiches': [
    ['Sandwich slush fund found in taxi!', 'An envelope of CASH, marked “sandwiches”. Next to it? SANDWICHES. That’s what they’d WANT it to look like!'],
    ['Sandwiches found to have private means', 'They had an envelope of money, with their name on it. One knows viscounts with less put by.'],
  ],
  'Someone is sorry about boat': [
    ['Who’s sorry? And WHAT boat?', 'Unmarked NOTES. A card that says “Sorry about the boat”. WHOSE boat? Is it OURS? Has anybody LOOKED?'],
    ['A card, with money enclosed', 'It said “Sorry about the boat”, and the notes were unmarked. One has had that card. One’s was thicker.'],
  ],
  'It’s evidence, says taxi driver': [
    ['“It’s evidence,” says man who drives taxi!', 'Evidence of WHAT, Steve? For WHOM, Steve? There’s a finder’s FEE. Right. FINE, Steve.'],
    ['Mr Normal offers an opinion', 'The briefcase is evidence, he said, speaking as a taxi driver. One so rarely hears from experts.'],
  ],
  'Missing lunch found safe': [
    ['Found! The lunch lost since Thursday!', 'Barry Crumb looked EVERYWHERE. It was on his own BACK SEAT. It was still WARM. We have QUESTIONS.'],
    ['Mr Crumb reunited with lunch', 'It had been missing since Thursday, and he was so happy that he halved the fare. One is not made of stone.'],
  ],
  'Lost kidney was on back seat': [
    ['Who leaves a kidney in a cab?', 'Dr Lena Voss had looked EVERYWHERE for it. It’s got an OWNER, that! Check under the SEATS, people!'],
    ['A kidney is returned to its doctor', 'Dr Voss had been looking for it. One once left a glove in a taxi, and thought that careless.'],
  ],

  /* On speakerphone */
  'Mother hears passenger pretending': [
    ['Fake sleeper caught! By phone! By Mum!', 'The passenger pretended to be ASLEEP. The driver’s mum could HEAR it. Give that woman a BADGE!'],
    ['Sleep not convincing, says mother', 'She could hear the passenger pretending. One does it at concerts, with the eyes open.'],
  ],
  'Driver’s mother wants a word': [
    ['Cabbie sent out of own cab! By Mum!', 'She wanted the passenger ALONE. The driver got OUT and stood there. What was SAID? Why won’t they TALK?'],
    ['A private word with the driver’s mother', 'The driver was sent to stand outside for it. It is how one was proposed to.'],
  ],
  'Passenger going to lunch on Sunday': [
    ['Trapped! Mum names the day!', 'One phone call and they’re going round on SUNDAY. What’s she COOKING? The public has a right to KNOW.'],
    ['Passenger engaged for Sunday', 'The driver’s mother has asked them to lunch. It took a while to find a time, though one understands only one diary was full.'],
  ],
  'Passenger hasn’t eaten, says mother': [
    ['Mum gets fare cut with one phone call!', 'She could HEAR that the passenger hadn’t EATEN. Down came the PRICE. Can she do the GAS BILL? Can she do it TONIGHT?'],
    ['An empty stomach is overheard', 'The driver’s mother heard it by telephone, and the fare came down. One dines before speaking to anybody’s mother.'],
  ],
  'Driver told to sit up straight': [
    ['Sit up straight! Mum sorts out taxi trade!', 'She made the driver give the money BACK and SIT UP. ONE phone call! What’s the council been DOING?'],
    ['Driver’s posture corrected by telephone', 'The fare was returned as well. One has long felt that what this city needed was a mother.'],
  ],
  '“That woman” was steering': [
    ['“Is that woman there?” She was steering!', 'Keith’s mum said it on SPEAKERPHONE. In front of MARGE. We’ve cleared pages two to NINE.'],
    ['A remark is overheard', 'Keith’s mother asked whether “that woman” was in the car. That woman was steering it. One would have paid for a seat.'],
  ],
  '“Detective” just a nickname': [
    ['His own mum calls him “Detective”!', 'Steve Normal says it’s a NICKNAME. He PAID the passenger to agree. Nobody PAYS for a nickname, Steve!'],
    ['Mr Normal’s mother has a name for him', 'It is “Detective”. He gave the passenger some of the fare back to find it charming.'],
  ],

  /* A theory */
  'Taxi slows down to make point': [
    ['One-cab go-slow over roundabouts!', 'The passenger said NO THANK YOU to a theory. The driver SLOWED DOWN. Tell US the theory! We’ll take ANY theory! Just DRIVE!'],
    ['Taxi slows down, for emphasis', 'The passenger had not cared to discuss roundabouts. They were given time to reconsider.'],
  ],
  'Taxi proves point, eleven times': [
    ['Eleven times round! Is the driver all right?', 'They went round a roundabout ELEVEN TIMES to prove a point. What was the point? It was ROUND.'],
    ['Passenger shown a roundabout', 'The taxi went round it eleven times. One has been shown holiday photographs in the same spirit.'],
  ],
  'Taxi ride now includes quiz': [
    ['There’s a quiz now! In the taxi!', 'First the LEAFLETS. Then a QUIZ about the leaflets. Nobody gets in a taxi to LEARN!'],
    ['Passenger examined on leaflets', 'There were leaflets, and then questions on the leaflets. One had thought Mr Ruckus’s the worst printing in the city.'],
  ],
  'Passenger nods in right places': [
    ['Passenger nods for cash!', 'All they did was NOD and the fare came DOWN. So THAT’S how taxi drivers get away with it! NODDERS!'],
    ['Passenger nods, to good effect', 'It was in all the right places, and it took something off the fare. One has kept a marriage going on less.'],
  ],
  '“That’s what they want us to think”': [
    ['Magic words get passenger free ride!', '“That’s what they WANT us to think.” Say it in a taxi and it’s FREE. That’s what THEY want us to think.'],
    ['A remark proves worth the fare', '“That’s what they want us to think,” said the passenger, and the meter went off. One shall try it at the dressmaker’s.'],
  ],
  'Man finally asked to go on': [
    ['Somebody told him to go on! He went on!', 'NOBODY’S ever said “go on” to Norman Flatley. He needed a MOMENT. Then it was FREE. We’re not saying it NOW.'],
    ['Norman Flatley is listened to', 'It had not happened before, and he charged nothing for it. One felt quite moved, and then remembered the subject.'],
  ],
  'Passenger is one of them': [
    ['Thrown out for being one of them!', 'They said “No, thank you” to Norman Flatley. He STOPPED THE CAR. Who are THEY? Do they need a LIFT?'],
    ['Passenger found to be one of them', 'Norman Flatley stopped the car and let them out. One had been waiting for somebody to say it.'],
  ],

  /* The procession */
  'Stranger gives reading at funeral': [
    ['Taxi passenger ends up in funeral!', 'They followed it POLITELY and somebody handed them a READING. Did nobody CHECK? Anyone could be reading ANYTHING!'],
    ['Passenger gives reading at funeral', 'They had only been stuck behind it. That is the danger of following anything respectfully.'],
  ],
  'Late passenger leads funeral': [
    ['Taxi overtakes funeral! Ends up leading it!', 'They only wanted to get PAST. They did the EULOGY. Did they even KNOW him? Did they get his NAME right?'],
    ['A few words from the traffic', 'The taxi tried to pass a funeral and found itself at the front. The passenger gave the eulogy. Somebody had to.'],
  ],
  'Hearse takes it personally': [
    ['Hearse road rage! It cut them up!', 'A taxi overtook a HEARSE. So the hearse overtook it BACK. And BRAKED. We’re with the HEARSE.'],
    ['Hearse declines to be passed', 'It overtook the taxi in return, and braked. There is such a thing as an order of precedence.'],
  ],
  'Taxi overtakes funeral, sadly': [
    ['No respect! Taxi overtakes funeral!', 'They BOWED THEIR HEADS while they did it. Eyes on the ROAD! Or on the FLOOR! PICK ONE!'],
    ['Taxi overtakes, with regret', 'Heads were bowed all the way past the procession. It is the most tactful thing a taxi has done at speed.'],
  ],
  'Funeral turns into race': [
    ['Dead heat! Taxi races hearse!', 'They were BOTH late. They RACED. It’s what he’d have WANTED. So who WON? Why won’t they say who WON?'],
    ['Hearse and taxi both late, race', 'Everybody agreed that it was what he would have wanted. One hopes that he was asked.'],
  ],
  'Dead man free on Thursday': [
    ['They’re meeting Thursday! One of them’s dead!', 'Mr Vesper KNEW him. He says they’ll CATCH UP. On THURSDAY. Cancel Thursday! CANCEL THURSDAY!'],
    ['Mr Vesper has plans for Thursday', 'He is to catch up with the gentleman in the hearse. One does admire a person who keeps in touch.'],
  ],
  'Nun does funeral through window': [
    ['Nun does funeral through taxi window!', 'Sister Bernadette did a QUICK ONE and they waved her PAST. Is there anything people WON’T do from a taxi?'],
    ['A short service, from the car', 'Sister Bernadette did it through the window and was waved on. It is the length one has always recommended.'],
  ],
  'Taxi follows funeral to buffet': [
    ['Cabbie tails funeral to get to buffet!', 'Barry Crumb followed them ALL THE WAY. With a PASSENGER in the back! Was there a QUICHE? We’re waiting to HEAR.'],
    ['Mr Crumb pays his respects to the buffet', 'He followed the procession the whole way to it. That sort of devotion cannot be taught.'],
  ],
  'Airhorn a hit at funeral': [
    ['Airhorn at a funeral! They asked for more!', 'DJ Handbrake played something RESPECTFUL. It had an AIRHORN in it. They wanted it AGAIN. We’ve lost this WHOLE CITY.'],
    ['Family asks for airhorn again', 'DJ Handbrake had offered something respectful, with a horn in it. One has altered one’s will to prevent this.'],
  ],

  /* Flagged down */
  'Man with arrow in hat says he’s fine': [
    ['Taxi drives past man with arrow in him!', 'He put his THUMB up. It took him a few GOES. And they DROVE ON! “Good luck,” they said! GOOD LUCK!'],
    ['Gentleman with arrow insists he is well', 'He gave a thumbs up, after some practice. It is exactly how one ought to behave with an arrow.'],
  ],
  'Injured man unhappy with coat': [
    ['He bled on the coat! Then he insulted it!', 'They gave him a LIFT to HOSPITAL. He asked if there was a DIFFERENT coat. Give that man a medal! For CHEEK!'],
    ['Injured man has views on coat', 'He bled on the passenger’s, and asked whether they had another. He was in a poor way, but he had kept his standards.'],
  ],
  'Hospital shuts for lunch': [
    ['Hospital shut for lunch! Arrow still in!', 'The man had an ARROW in him. They sent him to ANOTHER one. What were they HAVING? It had better have been GOOD.'],
    ['Hospital at luncheon', 'It was closed, and the gentleman with the arrow had to go elsewhere. One never calls before two.'],
  ],
  'Passenger given arrow': [
    ['They kept the arrow! Isn’t that evidence?', 'He got out at the hospital and GAVE it to them. With MONEY. So who SHOT him? Did anybody ASK?'],
    ['An arrow changes hands', 'The passenger saw a gentleman to hospital, and was given it as a thank-you. It will want a small plinth.'],
  ],
  'Man with arrow is the mayor': [
    ['Somebody’s shot the mayor! In the hat!', 'A taxi gave him a lift and EVERY LIGHT WENT GREEN. So he CAN do it! He could ALWAYS do it!'],
    ['Mayor collected from roadside', 'He had an arrow through his hat, and every light was green from there. One had always said it was a mistake, that hat.'],
  ],
  'Arrow out before lights change': [
    ['Arrow out before the lights change!', 'Dr Lena Voss PULLED it, he PAID, and it was GREEN. Is that the hospital now? Is it OPEN on SUNDAYS?'],
    ['Arrow removed at the lights', 'Dr Voss was finished before they changed, and the gentleman paid on the spot. One sends a cheque, by and by.'],
  ],
  'Arrow comes out like a cork': [
    ['Pop! Tiny pulls arrow out of man!', 'He was BRAVE about it. SHE had to sit DOWN. Somebody get Tiny Morwenna a BISCUIT!'],
    ['Arrow drawn, and a chair', 'Tiny Morwenna took it out like a cork, and then had to sit down. One is the same after a good Burgundy.'],
  ],
  'Passenger finishes journey in boot': [
    ['Passenger in boot! Biter in back seat!', 'He said it was a DOG. It was NOT A DOG. They did the rest of the journey in the BOOT. We’d have done the SAME.'],
    ['Passenger travels below', 'They finished the journey in the boot, after a guest became hungry. One must always ask about diets beforehand.'],
  ],

  /* Update available */
  'Taxi comes back as fridge': [
    ['The taxi’s a fridge! It’s a fridge now!', 'They turned it OFF and ON again and it came back as a FRIDGE. It’s the first taxi we’ve ever WANTED.'],
    ['CABBY finds its true calling', 'It was switched off, and came back as a refrigerator. It is already better company.'],
  ],
  'Taxi introduces itself again': [
    ['Robot taxi says hello! Again! All of it!', 'They turned it off and on and it did the WHOLE INTRODUCTION from the TOP. Not even the MAYOR does that!'],
    ['CABBY introduced a second time', 'It had forgotten the passenger completely, and began again. One has the same trouble with ambassadors.'],
  ],
  'Taxi says nothing happened': [
    ['Robot taxi in cover-up!', 'It went OFF. It came ON. It says NOTHING HAPPENED. It’s been a taxi five minutes and it’s already learned to LIE!'],
    ['CABBY had no lapse, says CABBY', 'It went quite blank, came back and pretended otherwise. It will do very well in society.'],
  ],
  'Taxi forgets speed limit': [
    ['Robot taxi forgets the speed limit!', 'They turned it off and on, and ONE thing was gone. Every cabbie in this city has the SAME FAULT!'],
    ['CABBY forgets itself', 'It was restarted, and could not recall a speed limit. One has had chauffeurs like that, after lunch.'],
  ],
  'Taxi no longer supports roads': [
    ['Robot taxi no longer does roads!', 'The new version doesn’t SUPPORT them. It’s a CAR! That’s the ONE THING! That’s the ONE THING, CABBY!'],
    ['CABBY gives up roads', 'The new version does not support them, and somebody is coming to collect it. One must cut out what no longer serves one.'],
  ],
  'Kidneys covered on page 61': [
    ['Read page 61! They want our kidneys!', 'NINETY PAGES of terms and nobody READS them. We read ONE. It was page 61. CANCEL EVERYTHING!'],
    ['Ninety pages, and a kidney', 'The passenger was asked to accept CABBY’s terms. One found the prose rather flat until page 61.'],
  ],
  'Taxi no longer scared of bridges': [
    ['It was scared of bridges? Since when?', 'They’ve FIXED it. It isn’t frightened ANY MORE. How many bridges did it cross in TEARS? Who KNEW?'],
    ['CABBY gets over its fear of bridges', 'One wishes it well, and notes that nobody had been told. It is always the quiet ones.'],
  ],
  'Taxi discovers overtaking': [
    ['Robot learns to overtake! Everybody hide!', 'It used to WAIT. Then they UPDATED it. Now it drives like all the REST. They’ve made it a TAXI DRIVER!'],
    ['CABBY discovers ambition', 'The new version has taught it to overtake. One remembers when it knew its place, which was behind.'],
  ],

  /* Soup */
  'Passenger hits all the bollards': [
    ['Every bollard! They hit every single one!', 'Barry Crumb had his SOUP, so the PASSENGER steered. ONE bollard went. Then ALL of them. That’s the true cost of SOUP.'],
    ['Passenger is introduced to the bollards', 'They were steering while Mr Crumb had his soup. They clipped one and then, for the sake of symmetry, the others.'],
  ],
  'Taxi overtaken on foot': [
    ['Taxi overtaken by people walking!', 'Barry Crumb had SOUP, so the PASSENGER steered. So SLOWLY that people WALKED PAST. Good! Hire THEM!'],
    ['Passenger a very careful driver', 'They steered while Mr Crumb had his soup, and were passed by people on foot. One should never be seen to hurry.'],
  ],
  'Passenger drives better than driver': [
    ['Passenger drives taxi! Is better at it!', 'A member of the PUBLIC took the wheel and beat the PROFESSIONAL. He was having SOUP. We’ve said this for YEARS!'],
    ['Passenger found to have a talent', 'They drive better than Mr Crumb, who was having soup at the time. It is not a crowded field.'],
  ],
  'Passenger drives, driver has seconds': [
    ['Passenger drives! Barry has more soup!', 'EVERY light was GREEN. The PASSENGER did the driving. The DRIVER did the SOUP. TWICE! So who paid WHO?'],
    ['Mr Crumb takes a second helping', 'The passenger drove, and every light was green. One always eats better when somebody else is working.'],
  ],
  'Crime scene was soup': [
    ['Bloodbath in taxi! No! Wait! Soup!', 'It was RED. It was EVERYWHERE. It was TOMATO. We’d already printed the FRONT PAGE.'],
    ['Passenger wears tomato', 'It came from Mr Crumb’s soup, and gave the impression of a crime. It is a difficult colour to carry.'],
  ],
  'Passenger left holding soup': [
    ['He’s not coming back for the soup!', 'It’s HOT. Barry Crumb handed it OVER and that was THAT. First they take the FARE. Then they give people SOUP.'],
    ['Passenger given soup to hold, indefinitely', 'It was very hot, and Mr Crumb showed no sign of wanting it back. One inherited a house on similar terms.'],
  ],
  'Passenger trusted with soup': [
    ['Hold my soup! The deal that shames a city!', 'Hold a man’s SOUP and the fare comes DOWN. It starts with SOUP. It ends with a STEW. Where are the POLICE?'],
    ['Passenger trusted with soup', 'It is the highest honour Mr Crumb has to give, and it came with a discount.'],
  ],
  'Driver shares soup recipe': [
    ['Free ride! Free recipe! What does he want?', 'Barry Crumb gave a passenger his SOUP, his SECRET and their MONEY BACK. Nobody’s that nice! Check the SOUP!'],
    ['Mr Crumb’s soup is excellent', 'He gave the passenger the recipe, and charged nothing for the ride. One has suggested that one’s cook drive about a little.'],
  ],

  /* Settle something */
  'Couple go quiet': [
    ['They’ve stopped talking! Take cover!', 'Keith and Marge have gone QUIET. It’s about a CARAVAN. It was NEVER about a caravan. Clear the AREA!'],
    ['Keith and Marge fall silent', 'It is much worse than the talking. One knows the sound. In our house it was called Christmas.'],
  ],
  'Couple agree it’s the passenger': [
    ['Keith and Marge agree! It’s the passenger!', 'They’ve never agreed on ANYTHING. Then they found somebody to BLAME. Good for them! It’s how this PAPER started!'],
    ['Keith and Marge reconciled', 'They have found that neither of them cares for the passenger. It is so often somebody outside a marriage who saves it.'],
  ],
  'Taxi waits for two apologies': [
    ['Taxi STOPS till somebody says sorry!', 'Marge pulled OVER! It took TWO apologies to get going again. One of them wasn’t even MARRIED to her!'],
    ['Marge is apologised to, twice', 'She pulled over until they had both said it. One does so admire a woman who can wait.'],
  ],
  'Woman won’t share map': [
    ['Passenger takes sides! Loses map!', 'Keith said THANK YOU. Marge didn’t. And WHO had the MAP? That’s right! NOT KEITH!'],
    ['One does not side against the map', 'The passenger agreed with Keith, who was grateful. Marge had the map, and was not.'],
  ],
  'Man allowed to put foot down': [
    ['He put his foot down! She LET him!', 'Keith went FASTER, and Marge ALLOWED it. Just this ONCE! That’s what they said about the BYPASS!'],
    ['A gentleman is permitted to hurry', 'Keith put his foot down, and Marge allowed it, this once. One allowed it once. There is still a mark in the hall.'],
  ],
  'Man finally suggests quicker way': [
    ['He KNEW a quicker way! He said NOTHING!', 'Keith’s had it ALL ALONG! How many YEARS? How many cold DINNERS? What ELSE isn’t he telling us?'],
    ['Keith is agreed with, and blossoms', 'Nobody had ever done it before, and he took them a quicker way. One ought to agree with people more. One shan’t.'],
  ],
  'One of couple says thank you': [
    ['Thank you? In a taxi? Who said that?', 'It came from the FRONT. The passenger didn’t dare LOOK. Own up, Keith! Or MARGE! Which of them SAID it?'],
    ['A thank-you, of uncertain origin', 'It was either Keith or Marge, and the passenger did not look up to see. That is called diplomacy.'],
  ],
  'Couple hold hands across gearstick': [
    ['Hands on the wheel! Not on each other!', 'Keith and Marge HELD HANDS across the GEARSTICK. It’s very NICE. It’s very MOVING. That’s the PROBLEM! It was MOVING!'],
    ['Keith and Marge seen holding hands', 'It was across the gearstick, and nobody was charged. One will be quite all right in a moment.'],
  ],

  /* At the lights */
  '{driver} obeys speed limit, sighs': [
    ['Cabbie obeys the law! Won’t stop sighing!', 'Kev Pickett did the SPEED LIMIT. He SIGHED at every LAMP POST. We didn’t light those posts to be SIGHED at, Kev!'],
    ['Kev Pickett drives nicely', 'He had been asked to, and sighed at every lamp post. It is the nearest that road has come to poetry.'],
  ],
  '{driver} wins race into river': [
    ['He won! It was a river! He won a river!', 'Kev Pickett RACED and the finish line was WET. It’s up to the DOORS. Give him his medal! Make it HEAVY!'],
    ['Kev Pickett enters the river', 'He was the first to do so, and is therefore the winner. One does not expect to see him overtaken.'],
  ],
  'Milk float wins street race': [
    ['Beaten by a milk float!', 'Kev Pickett RACED the car next to him and they BOTH lost. To MILK. How fast are our MILKMEN? Who’s BUILDING these things?'],
    ['Milk float wins street race, modestly', 'Kev Pickett and another gentleman were some way behind. One has always backed dairy.'],
  ],
  'Street race ends in friendship': [
    ['Street racers swap numbers! It’s a disgrace!', 'It was a DRAW. Now they’re FRIENDS. We’d sent a man to photograph the CRASH!'],
    ['Race ends in an understanding', 'It was a draw, and numbers were exchanged. They will be at each other’s weddings. One thinks of the parking.'],
  ],
  'Taxi wins race by a street': [
    ['Racing in our streets! And he won! Boo!', 'Kev Pickett won by a WHOLE STREET. People LIVE on streets! That’s what they’re FOR!'],
    ['Kev Pickett comes first, by a street', 'It was the passenger’s street. One congratulates it on its composure.'],
  ],

  /* One way */
  'Old Toll seen twice in one day': [
    ['Round and round Old Toll! Who’s to blame?', 'They followed the SIGNS and saw the WHOLE PLACE. TWICE. Who put those signs up? The GIFT SHOP?'],
    ['Passenger sees Old Toll, and again', 'It is very pretty, and it only goes one way. One has cousins like that.'],
  ],
  'Museum gains taxi': [
    ['Taxi reverses into museum! Leave it there!', 'They’ve put a ROPE round it. GOOD! It’s where they ALL belong! Next to the other things that DON’T WORK!'],
    ['Museum acquires a taxi', 'It arrived backwards, and there is now a rope round it. One finds the passenger a little overlit.'],
  ],
  'Horse stuck since 1840': [
    ['Horse stuck in Old Toll since 1840!', 'It’s a ONE-WAY STREET. It’s been there since EIGHTEEN FORTY. We’ll have it out by CHRISTMAS! Sign our PETITION!'],
    ['Horse keeps its place', 'It has been in the same queue since 1840, and has not once complained. The taxi managed rather less.'],
  ],
  'Taxi was facing the right way': [
    ['They got away with it! On a technicality!', 'It REVERSED down a one-way street. “Technically” it was FACING the right way. TECHNICALLY! Ban the WORD!'],
    ['Taxi technically correct', 'It reversed the whole way, and so was always facing as instructed. It is how the law likes to be obeyed.'],
  ],
  'Taxi leaves town backwards': [
    ['Taxi jumps queue! In reverse!', 'It went past EVERYBODY, BACKWARDS. Nobody stopped it. They thought it was LEAVING. We ALL did. We were so HAPPY.'],
    ['Taxi leaves Old Toll backwards', 'It reversed past the entire queue. One leaves a palace in the same way, though without indicating.'],
  ],

  /* Baggage reclaim */
  'Family waves at taxi, four times': [
    ['Trapped on roundabout with the suitcases!', 'FOUR LAPS! And a family WAVED every time. What do they KNOW? What are they so HAPPY about?'],
    ['A family waves, and waves', 'The taxi went round with the luggage four times. By the third lap one would have had to send a card.'],
  ],
  'Man in suitcase isn’t in Lisbon': [
    ['Man in suitcase! He thinks it’s Lisbon!', 'It’s NOT Lisbon! Who sold him that TICKET? Who ZIPPED HIM UP? A man can’t zip HIMSELF up! WE’VE TRIED!'],
    ['A gentleman arrives by suitcase', 'He asked whether this was Lisbon, and the passenger had to tell him. There is never a good moment.'],
  ],
  'Owner chases own suitcase': [
    ['Stop, thief! Suitcase chase on roundabout!', 'They grabbed a STRANGER’S case. He went after them. ROUND and ROUND! He’s the only one in this story in the RIGHT!'],
    ['A suitcase is contested', 'Its owner pursued the passenger round the roundabout for some time. One marks one’s own “Not mine”, and is never troubled.'],
  ],
  'Eleven hotel towels found': [
    ['Eleven towels! Is this the big one?', 'One suitcase. ELEVEN hotel towels. And CASH! Who NEEDS eleven? How WET is this man?'],
    ['Eleven towels, all from hotels', 'They were in the suitcase, with the money saved on towels. One takes only the slippers.'],
  ],
  'Holiday money having nice time': [
    ['Somebody’s holiday is in a taxi!', 'They grabbed a case off the ROUNDABOUT and it was full of MONEY. Someone’s at that airport in SHORTS with NOTHING!'],
    ['Holiday money changes its plans', 'It was in a suitcase, and is now with the passenger. One is told it prefers the company.'],
  ],

  /* The gull */
  'Nobody here is from here': [
    ['Nobody in Layby-on-Sea knows the way!', 'A GULL had the phone, so they had to ASK. Everybody was on HOLIDAY. Who’s RUNNING the place? The GULLS?'],
    ['Directions sought by the sea', 'Everybody they asked was on holiday. A gull had the telephone, and nobody thought to ask it.'],
  ],
  'Gull takes taxi': [
    ['A seagull has stolen a taxi!', 'It took the PHONE. It BOOKED. It LEFT. The passenger’s on the KERB. We’ve seen worse drivers. TODAY.'],
    ['Gull takes the taxi', 'It had made a booking, and the passenger gave way. One cannot argue with a bird who plans ahead.'],
  ],
  'Gull wants chips, gets chips': [
    ['Gull holds phone to ransom! Chips paid!', 'It wanted CHIPS. They QUEUED for them! We do NOT negotiate with GULLS! They’ll ALL want chips now!'],
    ['Gull’s terms are met', 'It wanted chips in return for a telephone, and somebody had to queue. One has known divorces settled for more.'],
  ],
  'Gull swaps phone for sandwich': [
    ['Phone-for-sandwich deal struck with gull!', 'It got a SANDWICH. They got the PHONE. Fair? FAIR? Nobody asked the SANDWICH.'],
    ['A gull is quite reasonable', 'It returned a telephone in exchange for the passenger’s sandwich. One wishes that builders were so straightforward.'],
  ],
  'Gull finds quicker route': [
    ['Seagull better than cabbie! It’s official!', 'It stole the PHONE and found a QUICKER WAY. It won’t say HOW. Give it a LICENCE! Give it a HAT!'],
    ['Gull proves a capable navigator', 'It found a quicker route, and would not say how. The competent never explain.'],
  ],
  'Gull returns three phones': [
    ['That gull had three phones on it!', 'Tiny Morwenna held out her HAND. It gave back ONE. Then TWO MORE. Whose ARE they? ANSWER them!'],
    ['Gull makes a clean breast of it', 'Tiny Morwenna held out her hand, and it gave up three telephones. Confession is so good for the feathers.'],
  ],
  'Man and gull get talking': [
    ['Cabbie makes friends with thief! It’s a gull!', 'It had his PHONE. Barry Crumb gave it a CHIP. Now they CHAT. Whose side is he ON?'],
    ['Mr Crumb finds a kindred spirit', 'He and a gull fell into conversation over a chip. They have a great deal in common, though one of them flies.'],
  ],

  /* The underpass */
  'Underpass gets ferry service': [
    ['Charged to cross a road! In a dinghy!', 'He rows SLOWLY. He tells them about the LAST LOT. What happened to the last lot? WHAT HAPPENED TO THE LAST LOT?'],
    ['A crossing is made by dinghy', 'The man in it spoke of his last passengers all the way over. One tips, in such cases, and does not ask.'],
  ],
  'Taxi makes good boat': [
    ['Taxi floats away! It’s better at it!', 'It’s never handled so WELL. It’s going the WRONG WAY. Sink the lot of them! Oh. We CAN’T.'],
    ['Taxi takes to the water', 'It has never handled better, and it is going the wrong way. One knows several yachtsmen like that.'],
  ],
  'Fish found in taxi, not worried': [
    ['Fish in taxi! It wasn’t even worried!', 'It was by the passenger’s FOOT. It was CALM. What has this fish SEEN? How often does it TRAVEL?'],
    ['Fish unmoved by taxi', 'It was found beside the passenger’s foot, and showed no concern. Breeding will tell.'],
  ],
  'Passenger puts feet up': [
    ['Feet up! While the rest of us get wet!', 'The underpass is FLOODED and they rode through like KINGS. Some of us have WET SOCKS! SOME OF US HAVE WET SOCKS!'],
    ['Passenger puts their feet up', 'The underpass was flooded, so for once there was a reason. One hopes that they have since been put down.'],
  ],
  'Taxi gets river to itself': [
    ['Taxi hogs entire river! It was a road!', 'Everybody else STOPPED. Everybody else was SENSIBLE. So guess who got there FIRST! It makes us SICK!'],
    ['Taxi enjoys a private river', 'Everybody else had stopped, which is the secret of a good river. One simply outlasts the others.'],
  ],
  'Taxi now a submarine': [
    ['Car! Boat! Submarine! What next, Kev?', 'Kev Pickett drove into a FLOOD. For a moment it was a BOAT. It was a very SHORT moment.'],
    ['Kev Pickett goes under', 'His taxi was briefly a boat, and is now a submarine. One admires anybody who keeps trying new things.'],
  ],

  /* By smell */
  'Taxi overtaken by pram': [
    ['Overtaken by a pram! Nobody was pushing it!', 'The man went past FIRST. Then the PRAM went past. That’s TWO overtakes! By ONE FAMILY!'],
    ['Taxi passed by a pram', 'The gentleman came first, and the pram some time later. One did wonder whether to say something, and to which.'],
  ],
  'Passenger leads wrong car through fog': [
    ['Fog blunder! They led the wrong car!', 'They walked in front of it for AGES. It wasn’t even THEIRS. Somebody out there got a FREE GUIDE!'],
    ['Passenger escorts a better car', 'They walked ahead through the fog, and it was the wrong one. It was much nicer, so one does not blame them.'],
  ],
  'Taxi joins search for dog': [
    ['They followed a torch! He’d lost his dog!', 'NOBODY knew the way. NOBODY! And where’s the DOG? Hold the FRONT PAGE! Find that DOG!'],
    ['Taxi helps to look for a dog', 'It had been following a gentleman’s torch, in the belief that he knew the way. One does this with governments.'],
  ],
  'Passenger finds road by falling': [
    ['Fell off kerb! So that’s where the road is!', 'NOBODY can see the roads in this city! People have to FALL into them! What are we PAYING for? FOG?'],
    ['Passenger locates road', 'They fell off the kerb, and there it was. The great discoveries are all made by somebody not looking.'],
  ],
  'Fog lifts for nine seconds': [
    ['Nine seconds of sky! Then they took it back!', 'The fog LIFTED. The taxi was nearly THERE. Then DOWN it came! Who’s WORKING this fog?'],
    ['Fog lifts, and thinks better of it', 'There was a view for nine seconds, and they were nearly there. One has had whole holidays with less.'],
  ],
  'Driver hadn’t noticed fog': [
    ['He hadn’t noticed the fog! He was driving!', 'Norman Flatley didn’t even SLOW DOWN. He’s never believed what he can SEE. Is he RIGHT? Are WE the fog?'],
    ['Norman Flatley unaware of fog', 'He has never trusted what he can see, and so he was not missing anything.'],
  ],
  'Fog says it’s with the driver': [
    ['The fog knows him! The fog knows him!', 'It let Mr Vesper THROUGH. How does a man get to know FOG? Where do they MEET? What do they TALK about?'],
    ['Mr Vesper and the fog are acquainted', 'It stood aside for him. One understands that they may have come together.'],
  ],

  /* Which blue? */
  'Taxi plays in goal': [
    ['They put the taxi in goal!', 'The passenger said they don’t LIKE football. So the fans EXPLAINED it. With the CAR. GOOD! Everyone should know the RULES!'],
    ['Football explained, using a taxi', 'The passenger had said that they did not care for it. The car was put in goal, and did no worse than most.'],
  ],
  'Passenger used as ball': [
    ['Wrong blue! Passenger used as ball!', 'There are TWO blues. They picked the OTHER one. And where was the REFEREE? Where he ALWAYS is!'],
    ['Passenger takes part in football', 'They chose the wrong blue, and were the ball. It is so important to find one’s position.'],
  ],
  'Fans add verse about taxi': [
    ['Nine verses! And one’s about the taxi!', 'They had to sing the LOT. Nobody writes a verse about US. Forty people! Nine verses! NOT ONE about US!'],
    ['A verse is written for the taxi', 'There are nine in all, and the passenger sang every one. One understands that the third has a tune.'],
  ],
  'Fans kiss taxi': [
    ['They kissed it! They kissed the taxi!', 'It was the RIGHT BLUE. So they KISSED THE BONNET. Do they know where it’s BEEN? It’s been in TRAFFIC!'],
    ['Bonnet kissed by supporters', 'The passenger had named the correct blue. It is rather more affection than the car is used to.'],
  ],
  'Fans carry taxi past traffic': [
    ['Football fans pick up taxi and run!', 'They CARRIED it past the TRAFFIC. It’s the most useful thing football has EVER done.'],
    ['Taxi carried through the streets', 'Supporters picked it up and took it past the traffic. One’s grandmother travelled that way, with fewer songs.'],
  ],
  'Rival fans hug, blame DJ': [
    ['Both blues hug! This isn’t football!', 'DJ Handbrake played the ONE song they both know. They HUGGED. They threw coins and missed ON PURPOSE. It’s SICKENING.'],
    ['Both blues moved by DJ Handbrake', 'He played the one song that they share, and there was embracing. The coins were thrown wide, out of respect.'],
  ],
  'Woman supports referee': [
    ['She supports the referee! Nobody argued!', 'Forty fans asked Tiny Morwenna which BLUE. She said the REFEREE. SILENCE! In THIS city! On DERBY DAY!'],
    ['Tiny Morwenna declares for the referee', 'Forty supporters had asked her, and not one had a further question. It is how one closes a subject.'],
  ],

  /* The bus stop */
  'Short word mouthed at taxi': [
    ['Thirty left at bus stop! Taxi looks away!', 'It had EMPTY SEATS. One of them mouthed a WORD at it. We can’t print the word. We AGREE with the word.'],
    ['A word is mouthed at a taxi', 'It was a short one, and it came from the bus stop. One did not need the sound.'],
  ],
  'Taxi is now a bus': [
    ['It was a taxi! Now it’s a BUS!', 'They said THREE could get in. Now it stops at ALL the stops. At LAST, a taxi that does as it’s TOLD!'],
    ['Taxi becomes public transport', 'It began with three guests, and now calls at every stop. That is what comes of being nice.'],
  ],
  'Taxi route goes to vote': [
    ['Democracy in a taxi! It takes ages!', 'THREE strangers. THREE directions. So they VOTED. Who COUNTED them? We demand a RECOUNT!'],
    ['Taxi holds an election', 'Three strangers wished to go three different ways, and it went to a vote. One sees now why it was never tried.'],
  ],
  'Strangers chip in': [
    ['Strangers pay their way! What’s the catch?', 'They all CHIPPED IN. Nobody ARGUED. In THIS city? In a TAXI? What’s in the WATER?'],
    ['Strangers contribute', 'They had been collected from a bus stop, and each gave something. Nobody even had to be looked at.'],
  ],
  'Bus driver takes over taxi': [
    ['Bus driver seizes taxi! Uses bus lane!', 'There’s a STRIKE on and she STILL can’t help herself. She was BETTER at it, too. Don’t tell the BUSES!'],
    ['A professional takes the wheel', 'One of the guests drives a bus, and could bear it no longer. She used the lane provided.'],
  ],

  /* The away end */
  'Passenger learns the words': [
    ['Fans rock taxi till passenger sings!', 'SIX HUNDRED of them! GENTLY! Nobody got out till they knew the WORDS. SCHOOLS should try it!'],
    ['Passenger is taught a song', 'Six hundred supporters rocked the taxi, gently, until it was learned. One’s piano teacher was less patient.'],
  ],
  'Six hundred fit in one taxi': [
    ['Six hundred in one taxi! Passenger on roof!', 'The WHOLE AWAY END got in. The one who was PAYING went on the ROOF. And the driver LET them!'],
    ['Six hundred accept a lift', 'There was room for all of them, and for the passenger on the roof. One had no idea that taxis were so spacious.'],
  ],
  'Drum gets seat': [
    ['The drum sat down! The passenger didn’t!', 'They let a DRUM in and it got the SEAT. Can it PAY? Can it VOTE? Not YET it can’t!'],
    ['Passenger gives up seat for drum', 'It had come a long way for the match. One always stands for a guest.'],
  ],
  'Drum pays its own fare': [
    ['Even the drum paid! Drum for mayor!', 'It got IN. It sat DOWN. It PAID ITS WAY. It’s got more manners than the whole COUNCIL!'],
    ['Drum settles its account', 'It travelled with the away end, and paid its way. One has dined with percussionists who did not.'],
  ],
  'Taxi runs on six hundred fans': [
    ['Forget petrol! Six hundred fans push taxi!', 'It’s never gone so FAST. They’ll all want one now! There aren’t ENOUGH fans! There’ll be QUEUES!'],
    ['Taxi propelled by the public', 'Six hundred supporters pushed, and it went very well. One had wondered what they were for.'],
  ],

  /* A slow man */
  'Man waves hand off': [
    ['His hand came off! And they drove away!', 'He WAVED. The hand KEPT GOING. The taxi went ROUND him. So whose job is it to pick up HANDS?'],
    ['A farewell is overdone', 'A dead gentleman waved, and his hand went with it. A nod is quite sufficient.'],
  ],
  'Four hundred dead want front seat': [
    ['Four hundred dead! All want the front!', 'They stopped for ONE. There were FOUR HUNDRED behind him. That’s always the way with the DEAD! And with BUSES!'],
    ['Four hundred dead, all very polite', 'Each of them wanted the front seat, and each said please. One would have the first half of that in the living.'],
  ],
  'Dead man eats headrest': [
    ['He ate the headrest! What’s next, the head?', 'They gave a DEAD MAN a lift and he ate the CAR. He said SORRY. In a WAY. WHAT way?'],
    ['Guest starts on the headrest', 'The gentleman was dead, and apologised as well as he could. Somebody ought to have offered him something sooner.'],
  ],
  'Dead man pays his fare': [
    ['Even the dead pay! What’s our excuse?', 'He sat QUIETLY. He PAID. He’s the best passenger this city has ever HAD, and he’s DEAD.'],
    ['A dead gentleman pays his way', 'It was very old money. One always prefers it.'],
  ],
  'Passenger dead, for traffic purposes': [
    ['Passenger joins the dead to beat traffic!', 'The dead saw one of THEIRS in front and moved OVER. They’ve got a LANE now! THE DEAD HAVE THEIR OWN LANE!'],
    ['Passenger counted among the dead', 'It was for traffic purposes only, and the road was cleared at once. It is all a question of whom one sits with.'],
  ],
  'Dead man sees doctor, pays': [
    ['Dead man gets seen before the rest of us!', 'Dr Lena Voss took his PULSE. He’s DEAD! We’ve been on hold since NINE, and WE’RE not!'],
    ['Dead man attended by Dr Voss', 'She took his pulse, for the paperwork, and he paid at once. She has had worse patients, and later ones.'],
  ],
  '“Evening, sir,” says dead man': [
    ['Why do the dead call this cabbie “sir”?', '“Evening, SIR,” said the dead man to Mr Vesper, and told the others to MOVE. What is he? Their MANAGER?'],
    ['Mr Vesper is recognised', 'A dead man called him “sir”, and had the road cleared. One can always tell by the staff.'],
  ],
  'Dead prefer pies': [
    ['Pies save city from the dead!', 'Barry Crumb gave one a PIE. Now it’s ALL PIES. He saved us. Him! With PASTRY! It HURTS to print this.'],
    ['The dead come round to pies', 'Mr Crumb offered one, and it was preferred. The passenger is trying not to ask to what.'],
  ],

  /* A fare from above */
  'Aliens take crisp': [
    ['Aliens steal crisp! Whose crisp was it?', 'They crossed the STARS. They scanned a TAXI. They left with ONE CRISP. What FLAVOUR? What do they KNOW?'],
    ['Visitors leave with a crisp', 'They had come a very long way, and took one for analysis. There was nothing else in the car worth having.'],
  ],
  'Taxi returned to wrong week': [
    ['They put the taxi back in the wrong week!', 'It’s been SORTED OUT. There was a FORM. A form! Even SPACE has a COUNCIL!'],
    ['Taxi returned to the wrong week', 'There was a form, and it has been put right. One would have kept quiet, and gone to the races.'],
  ],
  'Aliens struggle with seatbelts': [
    ['So many arms! Aliens beaten by seatbelt!', 'They crossed the GALAXY and they can’t do a BUCKLE. And we’re meant to be FRIGHTENED? CLUNK! It goes CLUNK!'],
    ['Guests defeated by seatbelts', 'They had a great many arms between them, and no idea where to put any. One was the same at one’s first ball.'],
  ],
  'Aliens pay fare in unknown metal': [
    ['Aliens pay cabbie in mystery metal!', 'It isn’t on the LIST. It isn’t on ANY list. And the taxi TOOK it! They won’t take a torn note off US!'],
    ['Visitors pay in something new', 'The metal is not on any list. It is a little showy, but then they have only just arrived.'],
  ],
  'Taxi briefly leaves planet': [
    ['Traffic so bad that taxi goes to space!', 'It was QUICKER! Via SPACE! That’s how bad these roads are! FIX THE ROADS! It’s ROCKETS next!'],
    ['Taxi goes abroad, and returns', 'It left the planet for a minute, to avoid the traffic. One goes in August.'],
  ],
  '{driver} was right': [
    ['Norman was right! Norman was right!', 'They know him by NAME. They gave him a LIFT. We called him a CRANK. On page ONE! We’re sorry on page NINETEEN.'],
    ['Norman Flatley is greeted from above', 'They knew him by name, and took him the quick way. One has been going to the wrong lectures.'],
  ],
  'Taxi gets spaceship’s number': [
    ['Robot taxi flirts with spaceship!', 'They SWAPPED NUMBERS. The beam took it as far as the LIGHTS. Is this how the invasion starts? With a DATE?'],
    ['CABBY makes a connection', 'It has exchanged numbers with a spaceship, which saw it as far as the lights. It is early days, but there was a beam.'],
  ],

  /* In the road */
  'Tentacle was after a bus': [
    ['It wanted a bus! It got a bus! How?', 'It felt about in the harbour road till it FOUND one. We’ve waited FORTY MINUTES for that bus! Give it BACK!'],
    ['Tentacle finds its bus', 'It had been feeling about for one, and the taxi waited. One did not know that they could be hailed like that.'],
  ],
  'Tentacle turns taxi round': [
    ['Sea monster reads taxi’s number plate!', 'It picked it UP. It CHECKED it. It put it down BACKWARDS. That’s more than the COUNCIL does!'],
    ['Taxi inspected, and returned', 'A tentacle read its number plate and set it down facing home. One has been received like that by duchesses.'],
  ],
  'Tentacle sees itself in mirror': [
    ['Vain monster can’t stop looking at itself!', 'It’s got a taxi’s WING MIRROR. It’s been there for AGES. The harbour road’s SHUT so it can do its SUCKERS!'],
    ['Something ancient sees its reflection', 'It has taken a wing mirror, and was some time about it. One was tactful, and said nothing.'],
  ],
  'Three bumps go unmentioned': [
    ['Bump! Bump! Bump! And they said nothing!', 'They drove a TAXI over a TENTACLE. Nobody said a WORD. What if it’s got a LAWYER? Whose TENTACLE was it?'],
    ['Three bumps, and no conversation', 'The taxi had driven over a tentacle, and nobody remarked on it. It is what the weather is for.'],
  ],
  'Tentacle is ticklish': [
    ['Tickled! Monster throws taxi across city!', 'It’s TICKLISH! THAT’S its weakness! Everybody down to the harbour! Bring a FEATHER!'],
    ['Tentacle found to be ticklish', 'It threw the taxi most of the way there, quite helplessly. One had thought it rather grand until then.'],
  ],
  'Nun tells monster “not today”': [
    ['Nun one, sea monster nil!', '“Not today,” she said. It went back IN. It’s older than the SEA! What’s the harbour master even FOR?'],
    ['Sister Bernadette sends it back', '“Not today,” she said, to something older than the sea. One has tried that tone on waiters. It works.'],
  ],
  'Sea monster leaves over lemon': [
    ['He asked for a lemon! The monster ran!', 'Barry Crumb looked at a SEA MONSTER and thought LUNCH. And it KNEW. It’s the monster we feel SORRY for.'],
    ['Mr Crumb asks for a lemon', 'The creature left directly. It is the first time that his appetite has been of use to anybody else.'],
  ],
  'Sea monster bows to taxi driver': [
    ['The monster bowed! To a taxi driver!', 'Mr Vesper BOWED. It bowed BACK. How do they KNOW each other? Why does EVERYTHING know him?'],
    ['Bows exchanged at the harbour', 'Mr Vesper went first, and the creature answered in full. There was a lot of it, and all of it was correct.'],
  ],

  /* Two men in suits */
  'Tenth protection is free': [
    ['Protection racket has loyalty card!', 'Pay for NINE and the TENTH is FREE! Nine WHAT? We asked our BUTCHER for the same deal. He said NO.'],
    ['Two gentlemen reward a regular', 'The passenger paid, and had a card stamped. The tenth protection is free. One’s dressmaker has never offered as much.'],
  ],
  'Men in suits remove four wheels': [
    ['Four wheels gone! In SUITS!', 'The passenger asked “Protection from WHAT?” So they SHOWED them. It’s the first straight answer this city’s had in YEARS!'],
    ['Taxi relieved of its wheels', 'Two men in suits took all four, and it needed both of them. So few people dress for work any more.'],
  ],
  'Protection racket has slides': [
    ['Gang makes taxi sit through slides!', 'They explained CRIME from the BEGINNING. With SLIDES. Whatever happened to a BRICK through the WINDOW?'],
    ['A presentation, with menaces', 'Two men explained their protection scheme from the beginning, and there were slides. One has been to weddings with fewer.'],
  ],
  'Racket goes away to think': [
    ['Protection from what? Gang stumped!', 'Nobody had ever ASKED them! They’ve gone off to TALK about it. That’s what the COUNCIL says. EVERY time.'],
    ['Two men are asked a good question', 'It was what the protection was from. They have gone away to discuss it. One does the same with bills.'],
  ],
  'Passenger sells racket protection': [
    ['Passenger runs protection racket!', 'Two crooks came to SELL it and went home having BOUGHT it! So who’s protecting US? Is there a DISCOUNT?'],
    ['Racket found to be unprotected', 'They had none themselves, so the passenger sold them some. One once sold a cousin his own piano in much the same way.'],
  ],
  'Gangsters say sorry to taxi': [
    ['Thugs say sorry! To a CAR!', 'Doris Pickett took her GLASSES off. They said SORRY to HER, and then to the TAXI. When does a taxi say sorry to US?'],
    ['Doris Pickett meets an old acquaintance', 'She took off her glasses and said “Hello, Nigel.” Both men apologised to her, and then to the car. That is breeding.'],
  ],
  'Racket offers protection to police': [
    ['Gang picks on the wrong cabbie!', 'Two crooks offered PROTECTION to Steve Normal. He NICKED them. BOTH of them! Since when can a CABBIE do THAT?'],
    ['Mr Normal is offered protection', 'It turns out that he has the police. The two men who asked him now have them as well.'],
  ],
  'Racket asks {driver} for protection': [
    ['Gang begs {driver} for protection!', 'Two men in suits tried to FRIGHTEN a cabbie. Then the cabbie got OUT. Now THEY want protection! So do WE! From CABBIES!'],
    ['{driver} gets out, and is asked for help', 'Two men in suits had been offering protection. On reflection, they would rather have some.'],
  ],

  /* A bank robbery */
  'Robbers go back for pens': [
    ['They took the money! They took the PENS!', 'The robbers came OUT, went back IN, and took the PENS. Then they WAVED. How do we fill in the FORMS now?'],
    ['Robbers forget something, and go back', 'It was the pens. They already had the money. They did wave. One has had guests leave with less and say nothing at all.'],
  ],
  'Robbers hold talk on manners': [
    ['Bank robbers demand an apology!', 'A taxi BEEPED. They stopped the ROBBERY to talk about MANNERS. Everybody had to say SORRY. Even the TAXI? GOOD!'],
    ['A beep is rightly resented', 'The robbers put down their work and spoke to the taxi about manners. One is entirely on their side.'],
  ],
  'Robbers, police and taxi all stuck': [
    ['Cops stuck! Robbers stuck! Guess why!', 'A TAXI! It blocked in the ROBBERS. They blocked in the TAXI. The POLICE blocked in EVERYBODY. Ban PARKING!'],
    ['A robbery that nobody could leave', 'The robbers, the taxi and the police had all parked each other in. One has been to that party, and also blamed the cars.'],
  ],
  'Getaway driver parks properly': [
    ['Crook parks better than cabbies!', 'The getaway driver said SORRY, went round the CORNER and PARKED. A CRIMINAL did that! What’s the TAXIS’ excuse?'],
    ['Getaway driver thinks better of it', 'The driver mouthed “sorry”, went round the corner and parked properly. One hopes that the bank was as well treated.'],
  ],
  'Robber directs traffic, very well': [
    ['Bank robber fixes the traffic!', 'He came OUT, he directed the TRAFFIC and it MOVED. The council’s had YEARS. HE was in the middle of a ROBBERY!'],
    ['Robber shows a gift for traffic', 'He came out of the bank to direct it, and was very good. One had assumed that people robbed banks for want of a hobby.'],
  ],
  'Getaway car parked by taxi driver': [
    ['Cabbie parks getaway car! In ONE go!', 'Doris Pickett did it BACKWARDS. The robbers had HEARD of her. What have they HEARD? Why haven’t WE?'],
    ['Doris Pickett parks it for them', 'It was the getaway car, and she reversed it in at the first attempt. The robbers had heard of her. One is beginning to.'],
  ],
  'Getaway car arrested for parking': [
    ['At last! A car’s been arrested!', 'Steve Normal nicked the ROBBERS. Then he nicked the CAR, for PARKING. That’s ONE! Now do the TAXIS!'],
    ['A car is taken into custody', 'Mr Normal arrested everybody, and then the getaway car, for its parking. He does not like to leave anyone out.'],
  ],

  /* A warning */
  'Horse’s head won’t fit in boot': [
    ['Horse’s head STARES at passenger!', 'It wouldn’t go in the boot FORWARDS. It wouldn’t go in BACKWARDS. It went in SIDEWAYS, and it’s still LOOKING!'],
    ['A horse’s head is difficult to place', 'It would not go in forwards or backwards. It is in the boot sideways, watching. One has seated uncles with less trouble.'],
  ],
  'Gang threatens wrong taxi, explains': [
    ['Wrong taxi! Gang bungles threat!', 'The horse’s head was for the taxi BEHIND. They’re very EMBARRASSED. Do BOTH taxis! Do ALL the taxis!'],
    ['A threat goes to the wrong address', 'It was meant for the taxi behind. The gang was mortified, and explained at length. One always checks the envelope.'],
  ],
  'Gang only has one horse’s head': [
    ['One horse’s head! Between a whole gang!', 'They want it BACK. They’ve got three more WARNINGS to do TODAY. This is CUTS! This is what CUTS look like!'],
    ['A horse’s head is asked for back', 'The gang has only the one, and three more warnings to deliver today. One does the same with a good hat.'],
  ],
  'Gang opens petting zoo': [
    ['Gang goes soft! Opens petting zoo!', 'A horse’s HEAD! With a WARNING on it! And it was for a PETTING ZOO! What HAPPENED at the petting zoo?'],
    ['No threat was intended', 'The horse’s head was to do with a petting zoo, which the gang has just opened. One has had worse invitations.'],
  ],
  'Pantomime horse gets its front back': [
    ['Half a horse found in taxi!', 'It’s the FRONT half. The BACK half’s been walking round since TUESDAY with its arms OUT. And NOBODY rang US?'],
    ['A couple is reunited', 'The front of a pantomime horse has been returned to the back, who had been looking since Tuesday, with both arms out.'],
  ],
  'Message from horses has two sides': [
    ['It’s the horses! Norman read the note!', 'He read out the FRONT. Then he read out the BACK. What was ON the back? What do the horses WANT?'],
    ['Norman Flatley hears from the horses', 'He read out the note, and then the other side of it. One never reads the other side. That is where people are sincere.'],
  ],
  'Glitter leads police to gang': [
    ['Gang signs its own horse’s head!', 'With a NAME! And an ADDRESS! And GLITTER! Steve Normal checked it for FINGERPRINTS. They’d WRITTEN IT DOWN, Steve!'],
    ['The address was on the horse', 'Mr Normal dusted it for fingerprints, and found a name, an address and glitter. Few invitations are so complete.'],
  ],

  /* A map in the road */
  'Gangs agree to agree on Thursday': [
    ['City’s fate to be decided Thursday!', 'Two gangs are sharing it OUT. On a MAP. In the ROAD. They’ll decide on THURSDAY. Who’s asking US? NOBODY!'],
    ['No decision about the city till Thursday', 'Two gangs looked at a map for a long time, and then put it off. They would do very well on a committee.'],
  ],
  'Gang border goes through mum’s kitchen': [
    ['Passenger cuts mum’s kitchen in half!', 'One LINE on a MAP and it went through BOTH gangs’ mums’ KITCHENS! They had to ring HOME! Who gets the KETTLE?'],
    ['Border runs through two kitchens', 'They belong to the gangs’ mothers, and both sides had to telephone home. One would have paid to be the telephone.'],
  ],
  'Two gangs, one ruler': [
    ['One ruler! Between TWO gangs!', 'They want the border STRAIGHTER and somebody only brought ONE RULER. This is meant to be ORGANISED crime!'],
    ['A shortage of rulers', 'Two gangs would like a straighter border, and have one ruler between them. History is mostly this.'],
  ],
  'Gangs agree for first time since bins': [
    ['What did the gangs agree about the bins?', 'They like the new BORDER. They both NODDED. It’s the first time since the BINS. WHAT about the BINS? TELL US!'],
    ['Both gangs nod', 'They approved of the passenger’s border. It is the first thing they have agreed on since the bins, which one missed.'],
  ],
  'Gangs get a roundabout each': [
    ['Roundabouts given away! To GANGS!', 'One EACH! They CLAPPED! They stopped the TRAFFIC! We’ve wanted rid of roundabouts for YEARS! Not like THIS!'],
    ['A roundabout each, and applause', 'The passenger shared out the city, and both gangs clapped. One has seen an inheritance divided with less grace.'],
  ],
  'Both gangs do as taxi driver says': [
    ['Doris Pickett tells gangs what’s what!', 'She drew the BORDER. She said it went THERE in her DAY. They said “YES, DORIS.” BOTH of them! WHO IS SHE?'],
    ['Doris Pickett remembers where it went', 'She drew the border where it was in her day, and two gangs said “Yes, Doris.” One would like her at the next family lunch.'],
  ],
  'Gangs sign city over to police': [
    ['Gangs hand whole city to police!', 'Steve Normal drew round the POLICE STATION. They both SIGNED it. READ IT FIRST! Nobody ever READS IT FIRST!'],
    ['Two signatures are obtained', 'Mr Normal drew the border round the police station, and both gangs signed. One never signs anything before tea.'],
  ],

  /* A good deal */
  'Forger’s leaflet very well printed': [
    ['Fake money man has LEAFLETS!', 'The passenger said NO and got one ANYWAY. It’s very well PRINTED. It’s better than THIS! Who’s his PRINTER?'],
    ['A leaflet is accepted', 'A man selling banknotes took no for an answer, and gave the passenger a leaflet. The printing was excellent. It would be.'],
  ],
  'Passenger’s face on fake note': [
    ['Passenger’s face on dodgy cash!', 'Police want to know WHY. So do WE! They’ve never put a TAXI PASSENGER on the money. There’s a REASON for that!'],
    ['Passenger appears on a banknote', 'It is a forgery, and the police have questions. One’s own family waited four generations to be on anything.'],
  ],
  'Fake note fools nobody, four times': [
    ['Four shops! One fake note! No shame!', 'The passenger tried ALL FOUR. The last one asked for MORE. WHICH shop? We’ve got a DRAWER full!'],
    ['Passenger’s money refused in four shops', 'It was a poor likeness. The last shop did ask if there were any more. There is always one that will take anybody.'],
  ],
  'Man sells real money at a loss': [
    ['REAL money! Going CHEAP! In the ROAD!', 'He’s not even a FORGER! He’s just BAD at it! Somebody STOP him! But not till WE get there!'],
    ['The money was real all along', 'He is not a forger. He simply sells money for less than it is worth. One has a brother in the same line.'],
  ],
  'Forger loses count, and money': [
    ['Two for one! On MONEY!', 'He lost COUNT. He handed over TWO and they were both REAL. This man should be running the BANK! He’d be no WORSE!'],
    ['Counting proves difficult', 'The man on the stall gave the passenger two banknotes instead of one. Both were real. One does not point these things out.'],
  ],
  'Taxi reports passenger to bank': [
    ['Taxi grasses on its own passenger!', 'CABBY looked at a banknote and said it was PAPER. Then it REPORTED them! To the BANK! It’s been COUNTING!'],
    ['CABBY is surprised by money', 'It has noticed that a banknote is paper, and has written to the bank about the passenger. Nobody had liked to tell it.'],
  ],
  'Money stall shut down by taxi driver': [
    ['Cabbie arrests a STALL!', 'Steve Normal nicked the MAN. Then he nicked the STALL. He kept the SIGN, for “the OFFICE”. WHAT office? He drives a TAXI!'],
    ['A stall is helping with enquiries', 'Mr Normal arrested the man, and then the stall. He has kept the sign. It said “GENUINE-ISH”, and one covets it.'],
  ],

  /* What drivers do by themselves */
  'Nan turns up with spanner': [
    ['He rang his nan! She brought a spanner!', 'Kev Pickett was in TROUBLE and Doris TURNED UP. With a FLASK. Does every cabbie have one of these? WHY NOT?'],
    ['A grandmother is sent for', 'Kev Pickett telephoned his, and she came with a spanner and a flask. The flask was for afterwards. That is planning.'],
  ],
  'Lottery winner just likes the company': [
    ['He’s rich! Barry’s been rich all along!', 'He won the LOTTERY. He gave back HALF THE FARE. He drives a taxi for the COMPANY! In THIS city! With THESE people!'],
    ['Mr Crumb is, it emerges, rich', 'He drives for the company, and returned half the fare. One had always felt there was something distinguished about the soup.'],
  ],

  /* Not turning up */
  'Pensioner helps man with safe': [
    ['Granny stops to help man with SAFE!', 'Doris Pickett CANCELLED for it! Whose safe WAS it? Did anybody ASK? Who takes a SAFE for a WALK?'],
    ['A kindness, and a safe', 'Doris Pickett left her passenger waiting, to help a man with his safe. One was so pleased to hear that it was his.'],
  ],
  'Driver overtakes own passenger': [
    ['He drove right past them! Too fast to stop!', 'Kev Pickett was sent to PICK THEM UP. He OVERTOOK them. That’s not a taxi. That’s a RUMOUR.'],
    ['Kev Pickett passes without stopping', 'He had come for the passenger, and overtook them. One has been cut by a duke, but never by a taxi.'],
  ],
  'Passenger knows what they did': [
    ['They know what they did! We don’t!', 'Norman Flatley CANCELLED. He says the passenger KNOWS WHAT THEY DID. What did they DO? It’s KILLING us!'],
    ['Passenger said to know what they did', 'Norman Flatley gave it as his reason for not coming. One nods gravely, and finds out later.'],
  ],
  'Taxi called away to miracle': [
    ['Miracle or excuse? We demand to see it!', 'Sister Bernadette CANCELLED. She “can’t discuss it”. If it was a GOOD one she’d be TELLING everybody!'],
    ['Sister Bernadette called away to a miracle', 'She was not able to discuss it, and the passenger was left. As excuses go, it has a very good address.'],
  ],
  'Taxi cancelled over soup': [
    ['Cancelled! For soup! Soup! For soup!', 'Barry Crumb had a PASSENGER waiting and he had SOUP waiting. Only one of them was going to get COLD.'],
    ['Mr Crumb detained by soup', 'He was expected by the passenger, and sent the one word. One has refused palaces at greater length.'],
  ],
  'TV person buys melon': [
    ['Telly star buys melon! Passenger dumped!', 'Gloria Flash CANCELLED to chase somebody with a MELON. We’d have done the SAME. We’d have got the MELON.'],
    ['Somebody buys a melon', 'They are on television, and so Gloria Flash left the passenger standing. One has somebody to buy one’s melons.'],
  ],
  'Speaker falls on pedals': [
    ['His own speaker got him! It hit the pedals!', 'DJ Handbrake CANCELLED. The music’s got too BIG for the car. It’s gone for the BRAKES. It’s ALIVE.'],
    ['DJ Handbrake prevented by speaker', 'It fell on the pedals, and he could not come. It is the kindest thing that speaker has ever done.'],
  ],
  'Driver following somebody, socially': [
    ['He’s following somebody! “Socially!”', 'Steve Normal left a passenger at the KERB for it. Nobody follows anybody SOCIALLY, Steve! It’s called STEVE NOW.'],
    ['Mr Normal has a social engagement', 'He was following somebody, and could not come. One has been followed socially for years. It is exhausting.'],
  ],
  'Small dog stops taxi': [
    ['Small dog brings taxi to a halt!', 'Tiny Morwenna SAW it. She needed a MINUTE. How SMALL? Is there a PICTURE? This is a NEWSPAPER! Send PICTURES!'],
    ['Tiny Morwenna sees a small dog', 'She needed a minute, and the passenger needed a taxi. The dog was felt to have the stronger case.'],
  ],
  'Patient wakes up': [
    ['The patient woke up! And she’d left!', 'Dr Lena Voss CANCELLED. “He woke up,” she said. WHO did? Was he MEANT to? Is that GOOD?'],
    ['Dr Voss’s patient rejoins the conversation', 'He woke up, and she had to go back to him instead of coming for the passenger. It was thoughtless of him.'],
  ],
  'Couple can’t find car they’re in': [
    ['They lost the car! They were in the car!', '“We can’t FIND it.” “We’re IN it.” And they let these two have a LICENCE! One EACH!'],
    ['Keith and Marge mislay their car', 'They were in it at the time. One feels that it was never really the car they were looking for.'],
  ],
  'Taxi can’t find road': [
    ['Robot taxi loses road! It’s the flat one!', 'CABBY cancelled. “ROAD NOT FOUND.” They’re EVERYWHERE, CABBY! We’ve got TOO MANY! Look DOWN!'],
    ['CABBY unable to find a road', 'It has learned from four million crashes, but not, it seems, where they happened.'],
  ],
  'Sun comes out, driver goes in': [
    ['Sun comes out! Cabbie runs indoors!', 'Mr Vesper only works NIGHTS. So the sun came out at NIGHT? For HIM? Who’s in charge of the SUN?'],
    ['Mr Vesper withdraws from the sun', 'It came out briefly, and he went in. It is how one has kept one’s own complexion.'],
  ],

  /* Where they were going */
  'Tooth returned to dentist': [
    ['Tooth handed back! Dentist wanted it!', 'It’s going in SOMEBODY ELSE. Check every SMILE in this city! Check them all TWICE!'],
    ['A tooth goes back to its dentist', 'It is to be worn by somebody else this afternoon. One has done the same with a tiara.'],
  ],
  'Patient leaves with dog’s tooth': [
    ['They used a dog’s tooth! Who stopped them?', 'NOBODY! The passenger had a PERFECTLY GOOD ONE and WASN’T THERE. Ask the DOG how it feels! ASK THE DOG!'],
    ['Patient is fitted with a dog’s tooth', 'The passenger had promised theirs, and did not come. One gathers that the dog was very good about it.'],
  ],
  'New starter leaves same day': [
    ['Hired! Paid! Gone! In one day!', 'They got a job with CONSULTANTS and they were OUT again. What did they SEE in there? What do consultants DO?'],
    ['A career concludes', 'The passenger joined Pym & Pym, was paid, and left the same day. It is quite long enough for a career.'],
  ],
  'Chair gets job': [
    ['Chair gets job! They’re taking our work!', 'The passenger WASN’T THERE so they hired the CHAIR. It’ll sit there all day saying NOTHING. It’ll be BOSS by June.'],
    ['Pym & Pym appoint a chair', 'The passenger was not there to be interviewed, and it was. It is said to be very supportive.'],
  ],
  'Careers day involves hose': [
    ['Fake firefighter let loose with hose!', 'They AREN’T a firefighter. They had a HOSE. It “went WELL”. That’s what they said about the LAST hose!'],
    ['Children shown a hose', 'The visiting firefighter was not one, but had the hose. One has known ministers get by on less.'],
  ],
  'Real firefighter visits school': [
    ['School gets real firefighter by mistake!', 'It was meant to be the PASSENGER. They got somebody QUALIFIED. The children could TELL. Heads must ROLL!'],
    ['School obliged to use an expert', 'The passenger did not come, and a real firefighter did. The children could tell. Children are dreadful snobs.'],
  ],
  'Placebo quite strong, says patient': [
    ['They took nothing! It was too strong!', 'There was NOTHING in it. The passenger could FEEL it. How much nothing are they GIVING people?'],
    ['Passenger affected by placebo', 'There was nothing in it, and they found it rather strong. One ought to begin with a smaller nothing.'],
  ],
  'Pigeon put in charge of trial': [
    ['Pigeon runs medical trial! A pigeon!', 'It got the passenger’s DOSE because the passenger WASN’T THERE. Now it’s IN CHARGE. It hasn’t RESIGNED. We respect that.'],
    ['Pigeon promoted at the Institute', 'It was given the passenger’s dose, and now it runs the trial. One rises so quickly in the sciences.'],
  ],
  'Tall man walks free': [
    ['“He’s tall,” says witness! Judge frees him!', 'THAT was the evidence! TALL! What if he’d been MEDIUM? This paper demands justice for the MEDIUM!'],
    ['Defendant is tall, court is told', 'The passenger could think of nothing else to say for him, and he was released. A reference should always be short.'],
  ],
  'Guilty man was expecting someone': [
    ['Guilty! And his witness never came!', 'He kept looking up at the GALLERY. The passenger WASN’T THERE. They met on a BUS. This is what comes of BUSES.'],
    ['Guilty man had been expecting company', 'He looked for the passenger in the gallery throughout. One sends flowers, at least.'],
  ],
  'Hamster suddenly better at wheel': [
    ['That’s not the same hamster!', 'It got BETTER at the wheel. OVERNIGHT! Nobody gets that good that FAST! Tell the CHILDREN! Somebody TELL them!'],
    ['Hamster much improved', 'It has taken to the wheel as though it were another hamster. One asks nothing, and smiles at the children.'],
  ],
  'Hamster has gone to “farm”': [
    ['There is no farm! There was never a farm!', 'The passenger told the children “FARM”. How many hamsters are ON this farm? Who FEEDS them? It must be ENORMOUS!'],
    ['Hamster retires to the country', 'It has gone to a farm, the children were told. One knows several people who went there after the war.'],
  ],
  'Best man meets groom': [
    ['Best man had never met groom!', 'They were INTRODUCED at the WEDDING! The best man CRIED! At the right BIT! Who ARE these people?'],
    ['Best man is introduced to groom', 'It was at the wedding, and the tears came in the right place. One would never have known.'],
  ],
  'Couple wed with onion ring': [
    ['With this onion ring! Wedding gets battered!', 'The best man had the RING. The best man WASN’T THERE. So they used LUNCH. People said it was MORE MOVING!'],
    ['Couple wed with onion ring', 'The passenger had the real one, and did not come. It is at least a generous setting.'],
  ],
  'Cousin carried from will reading': [
    ['They took the lamp! The clock! The cousin!', '“Whatever they can CARRY,” it said. So they carried a COUSIN. Is that LEGAL? Did the cousin SIGN anything?'],
    ['A lamp, a clock and a cousin', 'The passenger was left whatever they could carry from the house. One would have gone back for a second lamp.'],
  ],
  'Cat left to late relative': [
    ['Wheelbarrow raid! Cousin takes the lot!', 'The passenger DIDN’T GET THERE. A cousin DID. With WHEELS! All that’s left is the CAT. What does the cat KNOW?'],
    ['A cousin brings a wheelbarrow', 'There was nothing left for the passenger but the cat. One always sends a cousin the wrong time.'],
  ],
  'Duel ends in apology, and hat': [
    ['Duel off! He said sorry! We’d brought chairs!', 'A DUEL. On a ROUNDABOUT. And he APOLOGISED! They got his HAT. We got NOTHING. We’d made SANDWICHES!'],
    ['Honour is satisfied, and so is a hat', 'The other gentleman apologised, and the passenger kept his hat. It is how one’s family came by the house.'],
  ],
  'Duel won by only man there': [
    ['Duel won by only one who bothered!', 'He stood on that ROUNDABOUT, all ALONE, and he WON. The passenger lost WITHOUT TURNING UP. That takes TALENT.'],
    ['Duel decided by attendance', 'Only one of them came, and so he won. It still counts, and people will remember.'],
  ],
  'Coat to be seen again Tuesday': [
    ['They’re seeing the coat again! On Tuesday!', 'ONE dinner and it’s TUESDAY already. Who IS this coat? What’s under the COAT? Is it more COAT?'],
    ['Passenger to see the coat again', 'There was a dinner on a blind date, and the coat paid. One is cautiously pleased for the coat.'],
  ],
  'Blind date marries waiter': [
    ['They got married! To the waiter!', 'The passenger was so LATE that their date MARRIED THE WAITER. And they’re INVITED! Ask for the BILL!'],
    ['Blind date marries the waiter', 'The passenger was not there in time, and the waiter was. They are invited, and might bring something nicer than an excuse.'],
  ],
  'Demon moves out, blames guest': [
    ['Demon driven out of its own home!', 'It said the passenger was “A LOT”. A DEMON said that! About a PERSON! What did they DO to it?'],
    ['Demon leaves on account of the company', 'It found the passenger “a lot”, and went. One has left parties for the same reason.'],
  ],
  'Demon signs tenancy agreement': [
    ['Demon gets flat before our kids do!', 'It’s SIGNED. It ANSWERS THE DOOR. It’s on the LADDER! Who’s the LANDLORD? No, really! WHO?'],
    ['Demon takes 9 Gridlock Gardens', 'The passenger did not get there in time, and it has a tenancy agreement now. It may be just what the street needs.'],
  ],
  'Passenger proud of stranger’s son': [
    ['That’s not even their son!', 'He’s doing VERY WELL at school. He belongs to SOMEBODY ELSE. The passenger is SO PROUD. Is anybody CHECKING this?'],
    ['Passenger proud of somebody’s son', 'He is doing very well, and he is not theirs. One suspects that the two are connected.'],
  ],
  'Boy adopted at parents’ evening': [
    ['Teacher takes boy home from school! To keep!', 'Nobody CAME for him, so he’s been ADOPTED. By GEOGRAPHY! At least somebody will know where he IS!'],
    ['Boy goes home with geography', 'The passenger was not at parents’ evening, and a teacher adopted him. He will at least know where he is.'],
  ],
  'Wrong cousin collected': [
    ['Wrong cousin! They took the wrong cousin!', 'He was THRILLED. He even paid for the PARKING. What kind of man PAYS for PARKING? He’s UP to something!'],
    ['Passenger acquires a cousin', 'He is not related, was delighted, and paid for the parking. One would gladly exchange several.'],
  ],
  'Visitor picks family with pool': [
    ['Dumped! For a family with a pool!', 'He LANDED. The passenger WASN’T THERE. So he went home with SOMEBODY ELSE. They’ve got a POOL! Is there ROOM?'],
    ['Visitor chooses a family with a pool', 'Nobody was there to meet him, and so he looked about. One may choose one’s relations after all.'],
  ],
  'Passenger screams at own party': [
    ['Screams from flat! It was a party!', 'They’d known for WEEKS. They still SCREAMED. Then everybody gave them MONEY. Where do WE sign? Where do WE scream?'],
    ['Passenger does surprise very well', 'They had known about the party for weeks, and the scream was thought sincere. There was money in the card, which one overlooks.'],
  ],
  'Party guest still behind sofa': [
    ['Still behind the sofa! Somebody tell them!', 'The party’s OVER. The passenger never CAME. Everybody’s gone HOME. ONE of them’s still CROUCHING! That’s a HERO!'],
    ['A guest remains behind the sofa', 'The others went home when the passenger did not appear. There is always one who does not know how to leave.'],
  ],
  'Bank robbed on account': [
    ['Bank robbed! By taxi! On account!', 'We SAID this would happen! We said it about BUSES, but we SAID it! And who’s paying the FARE? The PASSENGER!'],
    ['Bank robbed, and put on account', 'Everybody got away by taxi, and the passenger was billed for it. Paying at the time is so very new money.'],
  ],
  'Stolen gold charged bus fare': [
    ['Gold gets the bus! Driver charges it!', 'They robbed a BANK and took the BUS. The driver made the GOLD pay. That’s the only HERO in this whole story!'],
    ['Stolen gold obliged to take the bus', 'The passenger was to have brought a van, and brought neither the van nor the passenger. The gold had never been so embarrassed.'],
  ],
  'Stand named after face': [
    ['Saved it with their face! Face gets a stand!', 'It’s the best thing anybody’s done in goal for YEARS. By ACCIDENT! With a FACE! Name the BRIDGE after it!'],
    ['A face is honoured', 'It stopped the ball in the cup final, and has a stand named after it. Most of us must wait until we are dead.'],
  ],
  'Bin keeps clean sheet in cup final': [
    ['Bin plays in goal! Bin is brilliant!', 'The passenger WASN’T THERE so they used a BIN. It let in NOTHING! SIGN IT UP! Put the REST in the bin!'],
    ['Bin performs well in final', 'It stood in for the passenger, and nothing got past it. One has asked whether it does doors.'],
  ],
  'Audience stands, some to leave': [
    ['Standing ovation! Or were they leaving?', 'The star had read ONE PAGE. The whole theatre got UP. Some of them had their COATS. We want a RECOUNT!'],
    ['The audience rises', 'Some were applauding, and some were trying to leave. A good performance has something for everybody.'],
  ],
  'Coat gets four stars': [
    ['The star was a coat! It got four stars!', 'The passenger was the LEAD and WASN’T THERE. So on went a COAT. FOUR STARS! It never forgot a LINE!'],
    ['Coat triumphs at the End of the Pier', 'It understudied the passenger, and was given four stars. The lining, one hears, was very moving.'],
  ],

  /* What was going on */
  'More rain, mostly on one person': [
    ['It’s raining! What’s the council doing?', 'It fell on EVERYBODY. It fell on ONE PASSENGER more. Is that FAIR? Is that even LEGAL? Who’s UP there?'],
    ['Rain, and one person in particular', 'It fell on the whole city, and a little more on the passenger. The weather has always been a judge of character.'],
  ],
  'City down to one lamp post': [
    ['Who’s taken the city? One lamp post left!', 'The fog came down and it’s all GONE. We had STREETS! We had a TOWN HALL! Put it BACK! Leave the TOWN HALL!'],
    ['City reduced to a single lamp post', 'The fog has hidden the rest. One has never seen the place look better.'],
  ],
  'Nobody remembers why it’s lids': [
    ['Lids! Why is it lids? Why? Why lids?', 'TWO districts SHUT for the Festival of Lids and NOBODY KNOWS WHY. We asked. They held up their LIDS.'],
    ['The lids are out again', 'Nobody remembers why, and nobody likes to ask. It is as good a definition of tradition as any.'],
  ],
  'Meterborough lose to Meterborough': [
    ['Meterborough robbed! By Meterborough!', 'They walked out in 1911 and now they BEAT us. Or we beat THEM. It’s a DISGRACE either way!'],
    ['Meterborough lose, and win', 'One side left the other in 1911, and they still meet twice a year. It is so much like visiting one’s mother.'],
  ],
  'Drivers want what drivers have': [
    ['Drivers want what taxi drivers have!', 'What have taxi drivers GOT? A seat, a smell and no SHAME! No buses! No trains! And THAT’S the dream?'],
    ['Drivers envious of drivers', 'There are no buses, and no trains. The staff wish to be treated as well as the staff.'],
  ],
  'Dead rise, allow extra time': [
    ['The dead are back! They’re on the roads!', 'As if the traffic wasn’t BAD enough! NOT ONE of them indicates! Go back DOWN! Come back after RUSH HOUR!'],
    ['The dead are receiving visitors', 'They have risen, and one is asked to allow extra time. Several of them have never looked better.'],
  ],
  'Aliens double-parked': [
    ['Double-parked! From another planet!', 'They came all that WAY and left it on the DOUBLE YELLOWS. TICKET THEM! Ticket the SPACESHIP!'],
    ['Visitors from abroad', 'They have come a very long way, and have parked beside somebody. One makes allowances, the first time.'],
  ],
  'Swimming not advised': [
    ['Something’s in the harbour! It’s awake!', 'It’s OLD. It’s ENORMOUS. And the official advice is DON’T SWIM. That’s IT? That’s the PLAN?'],
    ['Something very old gets up in the harbour', 'Swimming is not advised. It is the oldest family in the district, and one has left a card.'],
  ],
};

export const NORMAL: Press = { city: 'Normal City', titles: [RED_LIGHT, GILDED_GAZETTE], covers: COVERS, about: {} };
