import type { About, Covers } from '../../../game/edition.ts';

/** What Vera and Patch make of what the drivers in `content/cast` get up to. It works like the list in `../future.ts`. */
export const FUTURE_CAST: About = {
  /* People from round here */
  'new-door': {
    good: [
      ['Packaging now outperforms product', '{news}. From next year, there will be no product in the box.'],
      ['who’s still making real doors? ask why', '“{news}.” They’ve sold us metal ones for years, and somebody knew about the [boxes].'],
    ],
    bad: [
      ['Taxi rethinks the concept of a door', '{news}. A door is only one way of thinking about getting in.'],
      ['a big box, and nobody’s name on it', '“{news}.” They’ve got everybody looking at the [door]. So look at the box.'],
    ],
  },
  professional: {
    good: [
      ['Crime sector invests in its people', '{news}. Mentoring has never been so softly spoken.'],
      ['he took the mask off. that’s when it starts', '“{news}.” Everybody remembers a mask. Nobody can describe the [face].'],
    ],
    bad: [
      ['Robber benefits from senior guidance', '{news}. Every industry needs somebody who remembers how it used to be done.'],
      ['two of them in one taxi. who’s robbing who?', '“{news}.” One of them had a sack. The other one didn’t [need] a sack.'],
    ],
  },
  favour: {
    good: [
      ['Outstanding favour settled in full', '{news}. No paperwork was left, and nobody has asked for any.'],
      ['he remembers everybody. it said so in the note', '“{news}.” It’s a nice note, in very nice handwriting. I’ve still got [mine].'],
    ],
    bad: [
      ['Passenger joins informal delivery network', '{news}. The work is flexible, with no contract and no option to leave.'],
      ['what’s in the case? that’s the wrong question', '“{news}.” The right question is who’s got the [other] case. There’s always another case.'],
    ],
  },
  'five-friends': {
    good: [
      ['Passenger’s network grows by five', '{news}. Most people have to pay for that, and wear a lanyard.'],
      ['everybody in this city knows him. ask how', '“{news}.” He knew all five. I’ve lived here all my life, and I know [two].'],
    ],
    bad: [
      ['Taxi adds social features mid-journey', '{news}. There is currently no way to turn them off.'],
      ['he knew all five of them. who told them?', '“{news}.” They were there before he was. They’ll say that it was for a [bus].'],
    ],
  },
  'given-a-beat': {
    good: [
      ['Supporters migrate to a better product', '{news}. The football has been notified.'],
      ['the fans were lost. lost from where?', '“{news}.” They had a drum with them. People who are lost don’t bring a [drum].'],
    ],
    bad: [
      ['Journey upgraded to a live event', '{news}. There are no refunds, as it was extraordinary.'],
      ['while she sang, who was watching the road?', '“{news}.” It’s the best show I’ve ever seen. I forgot what I was looking for. That’s how they [do] it.'],
    ],
  },
  'next-song': {
    good: [
      ['Navigation handed over to the playlist', '{news}. Maps have been thanked, and asked to clear their desks.'],
      ['that song knew the way. how?', '“{news}.” That’s one song. So what do all the [others] know?'],
    ],
    bad: [
      ['Passenger experiences curated detour', '{news}. People who liked this journey also liked arriving.'],
      ['what were those whales really saying?', '“{news}.” I slowed it right down. It’s a man, reading out [postcodes].'],
    ],
  },
  'cup-of-tea': {
    good: [
      ['Complaint resolved using hot liquid', '{news}. The process has been studied, and is mostly milk.'],
      ['he’d packed three cups', '“{news}.” There were two of them in that taxi. So who was the third cup [for]?'],
    ],
    bad: [
      ['Angry customer given space to develop', '{news}. His issue has been escalated to several other issues.'],
      ['nobody’s that calm without a reason', '“{news}.” I had a sip of that tea once. I told him [everything].'],
    ],
  },
  'the-solo': {
    good: [
      ['Concert reaches people who did not buy it', '{news}. Residents up to a mile away were enrolled automatically.'],
      ['play it backwards. it’s even better', '“{news}.” There’s a message in there. It says [turn it up].'],
    ],
    bad: [
      ['Traffic lights launch live music venue', '{news}. Entry is free, and exit is under review.'],
      ['the car alongside went quiet first', '“{news}.” It turned its own music off. Now ask what else it can [hear].'],
    ],
  },
  appraisal: {
    good: [
      ['Mother and driver now share one platform', '{news}. The two systems had never been connected before, and must not be unplugged.'],
      ['the mother rang. the driver answered', '“{news}.” Nobody asked the passenger. They were only [there].'],
    ],
    bad: [
      ['Passenger enters personal growth phase', '{news}. Members of the panel had known them for up to a lifetime.'],
      ['every mother keeps a file', '“{news}.” Ask to see it, and they’ll say that it’s an [album].'],
    ],
  },
  understudy: {
    good: [
      ['Leading man delivered ready to use', '{news}. He came with the arrow already fitted.'],
      ['he robs the rich. who told him who’s rich?', '“{news}.” Somebody’s got a list. Everybody on it’s got a [nice hat].'],
    ],
    bad: [
      ['Wealth redistribution briefly unavailable', '{news}. The rich have been asked to hold on to it for now.'],
      ['second-best robin hood. so where’s the best one?', '“{news}.” She said “second-best” out loud, in the street, and nobody [asked].'],
    ],
  },
  slalom: {
    good: [
      ['Cone delivers return on investment', '{news}. Until today it had only been standing there.'],
      ['he put his gloves on first', '“{news}.” So he’s left no prints on the wheel, and none on the [cone].'],
    ],
    bad: [
      ['Single cone now supports entire sport', '{news}. A second cone is at the planning stage.'],
      ['somebody put that cone there for him', '“{news}.” A champion doesn’t stop for a cone. He stops for a [message].'],
    ],
  },
  'old-pupil': {
    good: [
      ['Customer query from 1988 now resolved', '{news}. We apologise for nothing, as this is within our response time.'],
      ['he’s been waiting to ask that since 1988', '“{news}.” It’s only one question. So who told him not to ask it [sooner]?'],
    ],
    bad: [
      ['Query from 1988 moves to the next stage', '{news}. His place in the queue is important to us.'],
      ['where do the rivers go? go on, ask', '“{news}.” They all run the same way, every one of them. So who [arranged] that?'],
    ],
  },
  'boss-fight': {
    good: [
      ['Taxi completes goose in one sitting', '{news}. Further geese are available to existing customers.'],
      ['the goose let them past. ask it why', '“{news}.” A goose that size doesn’t lose unless it’s been [told to].'],
    ],
    bad: [
      ['Goose introduces new difficulty setting', '{news}. The old one was felt to be too much like a road.'],
      ['left, right, left. write that down', '“{news}.” It’s a combination. Somewhere in this city there’s a [safe].'],
    ],
  },
  'behind-him': {
    good: [
      ['Star and dog add value to kerb', '{news}. Kerbs without a celebrity will now be reviewed.'],
      ['everybody was watching the dog', '“{news}.” So look at the background. It’s always in the [background].'],
    ],
    bad: [
      ['Reality fails to perform for camera', '{news}. We have given reality some notes.'],
      ['eleven people were watching. who are they?', '“{news}.” It’s always the same eleven. I’ve watched them watching. They never [blink].'],
    ],
  },
  'upside-down': {
    good: [
      ['Gull network expands its coverage', '{news}. Coverage is strongest on cars, statues and hats.'],
      ['she told everybody about that gull', '“{news}.” I’ve been trying to ring her for years. It’s always [engaged].'],
    ],
    bad: [
      ['Monitoring programme now has a beak', '{news}. Residents who preferred the old monitoring may carry on looking up.'],
      ['a gull, upside down, with a phone', '“{news}.” That’s what happened, and I’m the one who’s told to have a [lie-down].'],
    ],
  },
  'hats-off': {
    good: [
      ['Funeral delivered without a customer', '{news}. Every other part of the service was used.'],
      ['a funeral with nobody in it. think', '“{news}.” Nobody had died. So what were they all so [sorry] about?'],
    ],
    bad: [
      ['Strangers unite around a misunderstanding', '{news}. Community has rarely been delivered so quietly.'],
      ['they all took their hats off at once', '“{news}.” Nobody told them to. Now ask what’s [in] the hats.'],
    ],
  },
  instruments: {
    good: [
      ['Road travel achieves touchdown', '{news}. Passengers are thanked for choosing the ground.'],
      ['there was a man in that fog. who sent him?', '“{news}.” He had a torch and no name. I went back to find him, and he’d never been [there].'],
    ],
    bad: [
      ['Ground flight delayed on the ground', '{news}. The delay was announced clearly, and in a very good voice.'],
      ['there was fog in one place, and nowhere else', '“{news}.” It was one patch, with one man in it. Fog doesn’t [wait] for people.'],
    ],
  },
  'one-cow': {
    good: [
      ['Rural workforce shows initiative', '{news}. The cow has now met every target that is set for a cow.'],
      ['one cow in that whole field. where are the rest?', '“{news}.” Two cows are a farm. One cow’s a [witness].'],
    ],
    bad: [
      ['Off-road programme reaches first field', '{news}. The field had seen no growth all year, apart from the grass.'],
      ['the cow saw all of it. cows always do', '“{news}.” I went to ask the cow. It’d been told not to [say anything].'],
    ],
  },
  'own-time': {
    good: [
      ['Driving test expands into water', '{news}. Candidates are no longer held back by roads.'],
      ['there’s a question they skip on that test', '“{news}.” The questions go six, seven, [nine]. Ask them about eight.'],
    ],
    bad: [
      ['Underpass achieves full immersion', '{news}. Learning has never been so hard to get out of.'],
      ['a man in a boat, in an underpass, waiting', '“{news}.” Nobody ends up in there by accident with [oars].'],
    ],
  },
  'best-listener': {
    good: [
      ['Poetry finds its market', '{news}. The market is standing in a field, and has not blinked.'],
      ['read the first letter of every line', '“{news}.” It spells something. I can’t say what. It’s got [cows] in it.'],
    ],
    bad: [
      ['Poem reaches every cow in its field', '{news}. The field was fenced, which experts now recommend for poetry.'],
      ['who tells a secret to a cow?', '“{news}.” It’s somebody who knows that nobody ever takes a statement from a [cow].'],
    ],
  },

  /* Legends */
  'so-shiny': {
    good: [
      ['Camera builds relationship with customer', '{news}. Enforcement works best when it feels wanted.'],
      ['that camera’s shiny for a reason', '“{news}.” They could’ve painted it grey. They want it [looked at].'],
    ],
    bad: [
      ['Speed camera finds its ideal customer', '{news}. He stopped for it, which it had never seen anybody do.'],
      ['nobody’s that fast unless something’s behind him', '“{news}.” He never looks round. Ask him what’s [back there].'],
    ],
  },
  'the-tomb': {
    good: [
      ['Ancient monument welcomes drop-in visits', '{news}. No appointment was needed, and no weapon was turned away.'],
      ['the pyramid was there before the road', '“{news}.” They built a roundabout round it, and hoped that nobody’d ever [knock].'],
    ],
    bad: [
      ['Pyramid roundabout posts record visit length', '{news}. The current average is four thousand years.'],
      ['“it’s only decoration.” so why the door?', '“{news}.” Nobody puts a door on a decoration. And nobody puts [a lock] on the door.'],
    ],
  },
  'the-tortoise': {
    good: [
      ['Pedestrians upgraded to a formation', '{news}. Each one comes with its own lid.'],
      ['where did they get that many lids?', '“{news}.” Go and count the bins tonight. Then go and count the [lids].'],
    ],
    bad: [
      ['Walking relaunched, with a lid', '{news}. Early users feel part of something, and say that it is a tortoise.'],
      ['they all had lids over their heads', '“{news}.” So somebody warned them. Nobody’s warned [the rest of us].'],
    ],
  },
  'since-monday': {
    good: [
      ['Waiting pays off for bus customers', '{news}. We now recommend starting on a Monday.'],
      ['they’d been there since monday. which one?', '“{news}.” I checked. There were [two]. They hoped nobody’d count.'],
    ],
    bad: [
      ['Bus queue posts record loyalty', '{news}. Nobody left, which is how we define satisfied.'],
      ['how long can they make people wait?', '“{news}.” It’s since Monday, it turns out. It was never about a bus. It was [a test].'],
    ],
  },
  'pole-position': {
    good: [
      ['Champion extends lead over shoppers', '{news}. Competing against people who do not know remains our strongest strategy.'],
      ['he never takes the helmet off. never', '“{news}.” So how does anybody know that it’s [him]?'],
    ],
    bad: [
      ['Motorsport opens up to people buying milk', '{news}. No training, helmet or awareness was required.'],
      ['they always send a small pink car', '“{news}.” Now try and remember the number plate. Nobody can. They only remember that it was [pink].'],
    ],
  },
  'not-in-it': {
    good: [
      ['Driver achieves complete photo privacy', '{news}. Residents who would like the same are advised to be faster.'],
      ['there’s nobody driving. look at the photo', '“{news}.” They say she’s too fast for the camera. That’s what I’d say, if there was [nobody driving].'],
    ],
    bad: [
      ['Speed camera discovers its growth areas', '{news}. Being too slow has gone straight into its development plan.'],
      ['so what else doesn’t show up on camera?', '“{news}.” She’s the one that got noticed. Think about the ones who [haven’t].'],
    ],
  },
  'road-closed': {
    good: [
      ['Closed road sees strong demand', '{news}. We are looking at closing several more.'],
      ['it said closed. did anybody check?', '“{news}.” Half the signs in this city are only [signs].'],
    ],
    bad: [
      ['Road closure accepted by nearly everybody', '{news}. One customer opted out, at speed.'],
      ['she didn’t see a sign. nobody ever has', '“{news}.” I asked the man who put it up. He asked me what [sign].'],
    ],
  },
  'hold-these': {
    good: [
      ['Passenger becomes key component', '{news}. They were compatible straight out of the box.'],
      ['two wires. nobody’s asking about the third', '“{news}.” She handed over two of them. I counted [three].'],
    ],
    bad: [
      ['Battery trial generates strong output', '{news}. Some of it was even electricity.'],
      ['why would an engine play music?', '“{news}.” It’s to cover up the [other] noise. There’s always another noise.'],
    ],
  },
  'sixty-years': {
    good: [
      ['Taxi introduces zero-noise boarding', '{news}. No door, seat or passenger was aware of it.'],
      ['he wasn’t there at the last lights', '“{news}.” So check the back seat. Then check it [again].'],
    ],
    bad: [
      ['Rivalry enters its seventh decade', '{news}. Few of our projects have kept the same team for so long.'],
      ['two people nobody ever sees, in one taxi', '“{news}.” Those are the two that we know about. That’s the [problem].'],
    ],
  },

  /* The ones who change, make deals, or need feeding */
  'old-soldiers': {
    good: [
      ['Bridge recognises long-standing customer', '{news}. The points were earned some time ago, and nobody would say how.'],
      ['the troll knows him. nobody’ll say from where', '“{news}.” I asked. It all went very quiet. I’ve left that one [alone].'],
    ],
    bad: [
      ['Toll negotiations reach a mature phase', '{news}. Both sides remain where they were, which we are calling stability.'],
      ['why’s he still carrying that gate?', '“{news}.” Somebody told him to hold it. Nobody’s ever told him to [stop].'],
    ],
  },
  'free-if-finished': {
    good: [
      ['Soup consumption hits all-time high', '{news}. Free remains our most popular price.'],
      ['free soup. so what’s it cost?', '“{news}.” They told him that he’d got five minutes. Now ask who was holding the [clock].'],
    ],
    bad: [
      ['Soup challenge continues to scale', '{news}. The bowl is the size of a wheel, so the taxi now has a spare.'],
      ['nobody needs a bowl that size for soup', '“{news}.” Point it at the sky, and it’s a dish. See who [answers].'],
    ],
  },
  // The one that isn’t a joke. They’ve both got nothing to sell, and nobody to blame.
  'old-wish': {
    good: [
      ['Nothing further to report at crossing', '{news}. We have no figures for this, and have decided not to get any.'],
      ['nothing on this one. I looked', '“{news}.” I went to find out who was behind it. Nobody was. It was just [nice].'],
    ],
    bad: [
      ['Crossing remains open', '{news}. We do not have a word for this yet. We are looking for one.'],
      ['there’s a girl at the crossing', '“{news}.” I always ask who’s behind it. This time I’d rather not [know].'],
    ],
  },
  solicitor: {
    good: [
      ['Legal services now fit on the back seat', '{news}. He is the only solicitor in the city who can be shut.'],
      ['who keeps a solicitor in a briefcase?', '“{news}.” It’s somebody who’s going to need one every day, for [ever].'],
    ],
    bad: [
      ['Terms and conditions now glow', '{news}. This makes them easier to find, and no easier to read.'],
      ['a solicitor who glows in the dark', '“{news}.” That’s so he can be found at night. Who needs him at [night]?'],
    ],
  },
  'says-hes-fine': {
    good: [
      ['Rescue delivered without an emergency', '{news}. Waiting for an emergency is how other cities fall behind.'],
      ['it’s always that underpass, and it’s always full', '“{news}.” They like the water in there. Ask what’s [down there] when it isn’t.'],
    ],
    bad: [
      ['Satisfied man offered more satisfaction', '{news}. He had said that he was fine, which we took as a starting point.'],
      ['he said he was fine. who’d asked him?', '“{news}.” Nobody says “fine” first unless somebody’s [told] them to.'],
    ],
  },
  'the-enemy': {
    good: [
      ['Parking dispute settled to military standard', '{news}. A lesser city would have used the horn.'],
      ['two headsets. who’s on the second one?', '“{news}.” One’s for giving orders. The other one’s for [getting] them.'],
    ],
    bad: [
      ['Van becomes strategically important', '{news}. Until today it had only been in the way.'],
      ['they needed an enemy. they found a van', '“{news}.” There’s always got to be one. Last year it was [bollards].'],
    ],
  },
  'the-cake': {
    good: [
      ['Cake converted directly into joy', '{news}. No other fuel has ever been this pleased about it.'],
      ['nobody’s ever checked what that thing is', '“{news}.” I went to find out. It looked at me. I gave it my [sandwich].'],
    ],
    bad: [
      ['Cake finds a customer it had not planned for', '{news}. Demand has never been so close to supply.'],
      ['it could hear the cake. cakes don’t talk', '“{news}.” So what did it hear? And who else is [listening]?'],
    ],
  },
};

/** Why they didn’t come, and what some of them did about it when it all went wrong. */
export const FUTURE_EXCUSES: Covers = {
  'Taxi goes soggy': [
    ['Taxi completes its transition to liquid', '{news}. It is now our most flexible vehicle.'],
    ['the taxi got wet. that’s the official story', '“{news}.” Half this city’s made of cardboard. He’s just the only one who [admits] it.'],
  ],
  'Family matter resolved': [
    ['Personal matter reaches a conclusion', '{news}. We asked how, and have been asked not to.'],
    ['it’s been resolved. that’s all it says', '“{news}.” I had a question about that. I haven’t got a [question] now.'],
  ],
  'Man still saying goodbye': [
    ['Driver’s farewells exceed all forecasts', '{news}. Leaving is expected to be introduced later in the year.'],
    ['one friend. then another friend. then what?', '“{news}.” Nobody meets that many by chance. Who keeps [sending] him friends?'],
  ],
  'City mourns lost eyelash': [
    ['Eyelash begins independent career', '{news}. We look forward to following its journey.'],
    ['she lost a lash. somebody’s got it', '“{news}.” The whole city was looking at the ground. So who was looking [up]?'],
  ],
  'Taxi blames Mercury': [
    ['Outage traced to third-party planet', '{news}. We do not operate Mercury at this time.'],
    ['mercury’s “doing something”. doing what?', '“{news}.” Nobody would say. So it isn’t [Mercury].'],
  ],
  'Duck helped across road': [
    ['Duck completes full crossing experience', '{news}. The passenger remains on the original side.'],
    ['“he’s fine now.” which duck?', '“{news}.” One duck went over. Nobody’s checked that it was the [same one] on the other side.'],
  ],
  'Parents’ evening gets loud': [
    ['Parent engagement reaches car park', '{news}. It can now be enjoyed without going inside.'],
    ['somebody finally asked the school a question', '“{news}.” It’s about time that somebody did. I’ve got [forty].'],
  ],
  'Passenger double-books self': [
    ['Demand for passenger exceeds passenger', '{news}. A second one is not currently planned.'],
    ['two bookings. one passenger. so who’s the other?', '“{news}.” She checked it. She always checks. Somebody’s going about with their [name].'],
  ],
  'Ladder, cake and vicar all found': [
    ['Three-item request fulfilled in full', '{news}. A taxi had not been on the list.'],
    ['a ladder, a cake and a vicar. say it slowly', '“{news}.” I’ve tried them in every order. It’s worse if the [vicar] goes first.'],
  ],
  'Retired champion finds better corner': [
    ['Corner market grows more competitive', '{news}. Existing corners are being offered support.'],
    ['the champion turned off. he hasn’t turned back', '“{news}.” I looked it up, and there’s nothing on the map there. There’s just a [corner].'],
  ],
  'Driver still considering it': [
    ['Decision enters extended thinking period', '{news}. Rushing is how other cities get things done.'],
    ['a taxi driver stopped to think. careful', '“{news}.” That’s how it starts. One man stops and thinks, and by Friday it’s [two].'],
  ],
  'Taxi delayed by extra level': [
    ['Driver remains highly engaged, elsewhere', '{news}. Attention is our most valuable resource, and she has given all of it.'],
    ['a fifth game? there were only ever four', '“{news}.” Nobody’s meant to get as far as the [fifth]. Ask her what’s in it.'],
  ],
  'Ring light dies, tributes pour in': [
    ['Light retires after a bright career', '{news}. It will be replaced as soon as the tributes are in.'],
    ['the ring light went out. who was in the room?', '“{news}.” He was the last thing it ever saw. He was the [first] thing as well.'],
  ],
  'Woman followed by own car': [
    ['Vehicle loyalty reaches new levels', '{news}. It has not left her side since she bought it.'],
    ['she was followed by her own car. clever', '“{news}.” There’s no better place to hide one than the car they’re already [driving].'],
  ],
  'Hearse passed by bus': [
    ['Bus confirmed as the faster service', '{news}. It is survived by two more, directly behind it.'],
    ['a bus went past. did anybody look inside?', '“{news}.” Nobody ever gets on, and nobody ever gets off. So who’s it [for]?'],
  ],
  'Taxi waits for permission to land': [
    ['Arrival on hold, pending approval', '{news}. The request has gone to a tower that we have yet to build.'],
    ['that taxi’s circling. so what’s in the middle?', '“{news}.” Nobody goes round and round [nothing].'],
  ],
  'Man oversleeps, still at it': [
    ['Rest targets exceeded, and still counting', '{news}. Nobody wants to wake him while the figures are this good.'],
    ['“zzz”. it’s always the same three letters', '“{news}.” It’s the last letter there is. He’s telling us that it’s the [end].'],
  ],
  'Examiner fails self': [
    ['Self-assessment produces clear result', '{news}. We thank her for her honesty, which has also been marked.'],
    ['the examiner failed the examiner', '“{news}.” She was the last one checking. So who’s marking [them]?'],
  ],
  'Sunset delays taxi': [
    ['Sunset beats taxi on customer appeal', '{news}. It ran on time, and nobody had to book it.'],
    ['same sunset as last night. compare them', '“{news}.” It’s got the same colours, and it’s in the same place. They’re not even bothering to [change] it now.'],
  ],
  'Taxi finishes ride without passenger': [
    ['Journey time cut by removing passenger', '{news}. Boarding had long been our slowest process.'],
    ['the taxi finished the ride. nobody rode', '“{news}.” They never got in. So who [got out]?'],
  ],
  'Duchess busy slaying, back by tea': [
    ['Slaying to be completed by close of business', '{news}. The creature’s position will be advertised on Monday.'],
    ['she’s slaying something. she won’t say what', '“{news}.” It’s the first honest reason I’ve ever seen on that app. They’ll [take it down].'],
  ],
  'Taxi recalled to Rome': [
    ['Driver subject to product recall', '{news}. Anybody else with a legionary should return him to the place of purchase.'],
    ['recalled by who? rome fell. I looked it up', '“{news}.” So there’s still somebody there, answering the [phone].'],
  ],
  'Taxi cancelled before it was booked': [
    ['Cancellation now available before booking', '{news}. It saves the passenger the trouble of wanting a taxi.'],
    ['cancelled before it was booked. so they know', '“{news}.” I was going to write about this tomorrow. Somebody already [had].'],
  ],
  'Champion refuses to leave podium': [
    ['Champion commits to podium long term', '{news}. First place is now also his address.'],
    ['the champion won’t come down. what can he see?', '“{news}.” It’s only three steps up, and he won’t come back. Somebody get me a [ladder].'],
  ],
  'Taxi waits nearly a second': [
    ['Waiting time cut to under a second', '{news}. All of it was the driver’s.'],
    ['nearly a second. so where’s the rest of it?', '“{news}.” Somebody’s been shaving a bit off. They’re doing it to [all] of them.'],
  ],
  'Taxi due round again in April': [
    ['Next taxi confirmed for April', '{news}. Few of our services can offer a firm date.'],
    ['april. write it down. see who else knows', '“{news}.” She set off in March. Nobody’s ever asked her what [from].'],
  ],
  'Power cut blamed on taxi': [
    ['Darkness rolled out to all customers', '{news}. It is available to everybody, at no charge.'],
    ['every light in the city’s off. finally', '“{news}.” It’s the only time they can’t [see] us. I went for a lovely walk.'],
  ],
  'Man defeated by low chair': [
    ['Low chair achieves total customer retention', '{news}. No other product in the city has kept him in one place.'],
    ['they’ve been after him for years. a chair did it', '“{news}.” Find out who makes the chair. Then look [underneath] it.'],
  ],
  'Darkness calls wrong number': [
    ['Darkness invests in direct outreach', '{news}. Residents may ask to be taken off its list.'],
    ['there’s no such thing as a wrong number', '“{news}.” They ring, they listen, and they say “[sorry]”. Now they know who’s in.'],
  ],
  'Man shouts on cliff until teatime': [
    ['Outdoor shouting sees strong returns', '{news}. Most of it came back within seconds.'],
    ['he shouts at the sea. nobody says what', '“{news}.” He knows something, and he’s told the [sea]. The sea won’t talk to me.'],
  ],
  'Something comes to collect taxi': [
    ['Taxi collected, by something', '{news}. This is not one of our services.'],
    ['if anybody sees her, ask if she’s all right', '“{news}.” I don’t know what it was. I’m normally [pleased] when I don’t know.'],
  ],
  'Ancient entity naps in sunbeam': [
    ['Ancient being switches to solar', '{news}. It runs very quietly, and on one side.'],
    ['the ancient thing’s asleep. good. leave it', '“{news}.” I’ve read what it does when it’s [up].'],
  ],
  'Taxi finds one bolt too many': [
    ['Taxi reports a surplus of bolts', '{news}. Other taxis have only ever had the opposite problem.'],
    ['one bolt left over. count everything', '“{news}.” So something in this city’s missing one. It hasn’t [fallen down] yet.'],
  ],
  'Commander called to budget meeting': [
    ['Budget meeting acquires a commander', '{news}. Savings are now expected to surrender.'],
    ['they got her into a room with no windows', '“{news}.” It’s never about the budget. Ask what she used to [drive].'],
  ],
  'Taxi smells bakery, is gone': [
    ['Bakery outperforms passenger', '{news}. Passengers are advised to smell more like one.'],
    ['who left the bakery door open?', '“{news}.” It took one whiff to get a taxi off the road. Somebody knew which [bun].'],
  ],
  'Nothing happened, say witnesses': [
    ['Nothing happens, to universal approval', '{news}. It is our most consistent feedback to date.'],
    ['at last, the official version', '“{news}.” They all said it, word for word. There’s a [card] with it on. I’ve seen the card.'],
  ],
  'Taxi trouble solved with hairgrip': [
    ['Hairgrip replaces entire repair industry', '{news}. The industry is now looking down the back of the sofa for another.'],
    ['a hairgrip opens anything. ask a locksmith', '“{news}.” Ask him quietly. Then ask him why he’s got so [many].'],
  ],
  'Taxi ride sponsored by mattress': [
    ['Mattress invests in moving car', '{news}. We would very much like to hear from the mattress.'],
    ['a mattress paid for that. with what?', '“{news}.” Everybody keeps their money under one. Now look who’s [spending] it.'],
  ],
  'Woman had folder ready': [
    ['Incident runs exactly to paperwork', '{news}. There was a diagram, and it kept to the diagram.'],
    ['she’s got a folder. I’ve got a bigger one', '“{news}.” We’ve never met. We [leave things] for each other, behind the bins.'],
  ],
  'It was all a dream': [
    ['Incident removed at source', '{news}. We recommend this approach for all incidents.'],
    ['it was all a dream. whose?', '“{news}.” I was in it. I had the [same one].'],
  ],
  'Accident fails to have happened': [
    ['Accident relocated to an earlier market', '{news}. The year 1642 has been thanked for its flexibility.'],
    ['a taxi hit somebody in 1642. look it up', '“{news}.” There’s an old book with a drawing of it. The thing that hit him’s got a [meter].'],
  ],

  /* DriverGuy, who’d never tell them why */
  'Driver points at sky, leaves': [
    ['Driver exits in an upward direction', '{news}. He gave no reason, which has saved everybody time.'],
    ['he pointed at the sky. so I looked', '“{news}.” I looked where he was pointing, and there was nothing there. There’s [always] something there.'],
  ],
};
