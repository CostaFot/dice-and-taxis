import type { About, Covers } from '../../../game/edition.ts';

/** What Vera and Patch make of what the drivers in `content/cast` get up to. It works like the list in `../future.ts`. */
export const FUTURE_CAST: About = {
  /* People from round here */
  'new-door': {
    good: [
      ['Taxi’s cardboard door beats the real ones', '{news}. Uncle Cardboard had wanted a box, for a taxi door. From next year, there will be no product in the box.'],
      ['taxi’s door is cardboard. why do we buy metal?', '“{news}.” Uncle Cardboard made a door out of a box. They’ve sold us metal ones for years, and somebody knew about the [boxes].'],
    ],
    bad: [
      ['Taxi rethinks the idea of having a door', '{news}. Uncle Cardboard had wanted a box, for a taxi door. A door is only one way of thinking about getting in.'],
      ['big box crosses road with no name on it', '“{news}.” Uncle Cardboard wanted a box, for a door. They’ve got everybody looking at the [door]. So look at the box.'],
    ],
  },
  professional: {
    good: [
      ['Robber gets career support in a taxi', '{news}. A robber had got into Don Meteretti’s taxi. Mentoring has never been so softly spoken.'],
      ['robber took his mask off. that’s when it starts', '“{news}.” A robber got into Don Meteretti’s taxi, and took off his mask. Everybody remembers a mask. Nobody remembers the [face].'],
    ],
    bad: [
      ['Robber benefits from Don Meteretti’s guidance', '{news}. A robber had got into Don Meteretti’s taxi. Every industry needs somebody who remembers how it used to be done.'],
      ['robber met don meteretti. who robbed who?', '“{news}.” A robber got into Don Meteretti’s taxi. One of them had a sack. The other one didn’t [need] a sack.'],
    ],
  },
  favour: {
    good: [
      ['Passenger settles favour with Don Meteretti', '{news}. That was a favour, for Don Meteretti. No paperwork was left, and nobody has asked for any.'],
      ['don meteretti remembers every passenger', '“{news}.” Don Meteretti left a passenger a note, about a favour. It’s in very nice handwriting. I’ve still got [mine].'],
    ],
    bad: [
      ['Passenger joins Don Meteretti’s delivery network', '{news}. A passenger had a briefcase to deliver, for Don Meteretti. There is no contract, and no option to leave.'],
      ['there’s a second briefcase. who’s got it?', '“{news}.” A passenger carried a briefcase, for Don Meteretti. Don’t ask what’s in it. Ask who’s got the [other] one.'],
    ],
  },
  'five-friends': {
    good: [
      ['Passenger gains five contacts at a bus stop', '{news}. Stavros had met five friends at a bus stop. Most people have to pay for that, and wear a lanyard.'],
      ['stavros knows everybody in this city. ask how', '“{news}.” There were five people at a bus stop, and Stavros knew all five. I’ve lived here all my life, and I know [two].'],
    ],
    bad: [
      ['Taxi adds five friends to passenger’s journey', '{news}. Stavros had met five friends at a bus stop. There is currently no way to turn them off.'],
      ['who told all five of them stavros was coming?', '“{news}.” Five people at a bus stop knew Stavros, and they were there before he was. They’ll say it was for a [bus].'],
    ],
  },
  'given-a-beat': {
    good: [
      ['Football fans switch to Carrie Mehome’s singing', '{news}. Some lost football fans had a drum, so Carrie Mehome sang. The football has been notified.'],
      ['football fans get lost, and bring a drum. think', '“{news}.” Some lost football fans had a drum, and Carrie Mehome sang to it. People who are lost don’t bring a [drum].'],
    ],
    bad: [
      ['Taxi ride upgraded to a live Carrie Mehome show', '{news}. Some football fans had a drum, so Carrie Mehome sang. There are no refunds, as it was extraordinary.'],
      ['while carrie mehome sang, who watched the road?', '“{news}.” Carrie Mehome sang in the street. It was so good that I forgot what I was looking for. That’s how they [do] it.'],
    ],
  },
  'next-song': {
    good: [
      ['Taxi follows a song instead of a map', '{news}. Alex had let the next song choose the road. Maps have been thanked, and asked to clear their desks.'],
      ['whale song knew which way to send a taxi. how?', '“{news}.” Alex let the next song choose the road, and it knew. That’s one song. So what do all the [others] know?'],
    ],
    bad: [
      ['Taxi follows whale song, and passenger explores', '{news}. Alex had let the next song choose the road, and it was whales. People who liked this journey also liked arriving.'],
      ['what were those whales really telling a taxi?', '“{news}.” Alex followed a song, and it was whales. I slowed it right down. It’s a man, reading out [postcodes].'],
    ],
  },
  'cup-of-tea': {
    good: [
      ['Angry van driver is resolved with hot tea', '{news}. Big Teddy had given tea to an angry van driver. The process has been studied, and is mostly milk.'],
      ['big teddy had packed three cups. why three?', '“{news}.” Big Teddy made tea for an angry van driver. He’d only got one passenger. So who was the third cup [for]?'],
    ],
    bad: [
      ['Angry van driver’s problem grows, with tea', '{news}. Big Teddy had given tea to an angry van driver. His issue has been escalated to several other issues.'],
      ['nobody’s as calm as big teddy without a reason', '“{news}.” Big Teddy gave tea to an angry van driver. I had a sip of that tea once. I told him [everything].'],
    ],
  },
  'the-solo': {
    good: [
      ['Taxi’s guitar solo reaches the whole street', '{news}. Roxie had a guitar solo on, very loudly, at the lights. Residents up to a mile away were enrolled automatically.'],
      ['roxie’s guitar solo has a message in it', '“{news}.” Roxie had a guitar solo on at the lights. I played it backwards, and there’s a message. It says [turn it up].'],
    ],
    bad: [
      ['Traffic lights become live music venue', '{news}. Roxie had a guitar solo on, very loudly, at the lights. Entry is free, and exit is under review.'],
      ['a car turned its music off, to listen to roxie', '“{news}.” Roxie had a guitar solo on, and the car alongside went quiet. Now ask what else it can [hear].'],
    ],
  },
  appraisal: {
    good: [
      ['Passenger’s mother and driver now share one file', '{news}. The passenger’s mother had rung, and Ms Tanaka had answered. The two systems must never be unplugged.'],
      ['passenger’s mother rang, and the driver answered', '“{news}.” Ms Tanaka and the passenger’s mother talked about the passenger. Nobody asked the passenger. They were only [there].'],
    ],
    bad: [
      ['Passenger gets feedback from driver and mother', '{news}. The passenger’s mother had rung Ms Tanaka. Members of the panel had known the passenger for up to a lifetime.'],
      ['every passenger’s mother keeps a file', '“{news}.” A passenger’s mother rang Ms Tanaka, to compare notes. Ask to see the file, and she’ll say it’s an [album].'],
    ],
  },
  understudy: {
    good: [
      ['Taxi delivers Robin Hood, with arrow fitted', '{news}. Priya was getting an actor to his play. He came with the arrow already in his hat.'],
      ['who tells robin hood which people are rich?', '“{news}.” Priya was getting Robin Hood to his play. Somebody’s got a list of the rich. Everybody on it’s got a [nice hat].'],
    ],
    bad: [
      ['Robin Hood is unavailable, so the rich stay rich', '{news}. Priya was trying to get an actor to his play. The rich have been asked to hold on to their money for now.'],
      ['that was the second-best robin hood. why?', '“{news}.” Priya had to get an actor to a play. She said he was “second-best” out loud, in the street, and nobody [asked].'],
    ],
  },
  slalom: {
    good: [
      ['Traffic cone delivers return on investment', '{news}. Kenji had stopped, to drive round a traffic cone. Until today it had only been standing there.'],
      ['kenji put gloves on to drive round a cone. why?', '“{news}.” Kenji drove round a traffic cone, with gloves on. So he’s left no prints on the wheel, and none on the [cone].'],
    ],
    bad: [
      ['Single traffic cone now supports a whole sport', '{news}. Kenji was driving round a traffic cone. A second cone is at the planning stage.'],
      ['somebody put that cone there for kenji', '“{news}.” Kenji stopped for one traffic cone. A champion doesn’t stop for a cone. He stops for a [message].'],
    ],
  },
  'old-pupil': {
    good: [
      ['Teacher answers question from 1988', '{news}. An old pupil had got into Singh’s taxi, with a question about rivers. This is within our response time.'],
      ['a man’s waited since 1988 to ask about rivers', '“{news}.” One of Singh’s old pupils got into his taxi, with one question. So who told him not to ask it [sooner]?'],
    ],
    bad: [
      ['Question from 1988 moves to the next stage', '{news}. An old pupil had got into Singh’s taxi, with a question about rivers. His place in the queue is important to us.'],
      ['a man asked singh where the rivers go. think', '“{news}.” An old pupil asked Singh about rivers. They all run the same way, every one of them. So who [arranged] that?'],
    ],
  },
  'boss-fight': {
    good: [
      ['Taxi completes giant goose in one sitting', '{news}. A very big goose had blocked the road, and Jiyoon got past it. Further geese are available to existing customers.'],
      ['giant goose let a taxi past. ask it why', '“{news}.” A very big goose was blocking the road. A goose that size doesn’t lose unless it’s been [told to].'],
    ],
    bad: [
      ['Giant goose adds a new difficulty setting', '{news}. A very big goose had blocked the road. Some customers had said that the road was too much like a road.'],
      ['that goose went left, right, left. write it down', '“{news}.” A very big goose walked up and down the road. It’s a combination. Somewhere in this city there’s a [safe].'],
    ],
  },
  'behind-him': {
    good: [
      ['Famous person and dog add value to kerb', '{news}. Somebody very famous had been waiting for a taxi, with a dog. Kerbs without a celebrity will now be reviewed.'],
      ['nobody looked behind that famous dog', '“{news}.” Somebody famous was at the kerb, with a dog. So look at the background. It’s always in the [background].'],
    ],
    bad: [
      ['The Influencer films, and reality lets him down', '{news}. The Influencer was filming himself, and somebody famous was behind him. We have given reality some notes.'],
      ['who are the influencer’s eleven viewers?', '“{news}.” The Influencer was filming himself, and eleven people watched. It’s always the same eleven. They never [blink].'],
    ],
  },
  'upside-down': {
    good: [
      ['Gull hangs over taxi, and expands its coverage', '{news}. A gull was hanging upside down over a taxi, with a phone. Coverage is strongest on cars, statues and hats.'],
      ['auntie cassandra told everybody about that gull', '“{news}.” A gull was watching Auntie Cassandra, as she’s always said. I’ve been ringing her for years. It’s always [engaged].'],
    ],
    bad: [
      ['City’s monitoring programme now has a beak', '{news}. A gull was hanging upside down over a taxi, with a phone. Residents who miss the old monitoring may keep looking up.'],
      ['gull hangs upside down over taxi, with a phone', '“{news}.” A gull was spying on Auntie Cassandra’s taxi. And I’m the one who’s told to have a [lie-down].'],
    ],
  },
  'hats-off': {
    good: [
      ['Funeral procession delivered without a funeral', '{news}. Cars had lined up behind Mr Mortimer, though nobody had died. Every other part of the service was used.'],
      ['a funeral with nobody in it. think', '“{news}.” Cars lined up behind Mr Mortimer, and nobody had died. So what were they all so [sorry] about?'],
    ],
    bad: [
      ['Strangers unite behind Mr Mortimer, by mistake', '{news}. People had taken their hats off, and followed Mr Mortimer’s car. Community has rarely been delivered so quietly.'],
      ['everybody took their hats off to one taxi', '“{news}.” People were taking their hats off to Mr Mortimer. Nobody told them to. Now ask what’s [in] the hats.'],
    ],
  },
  instruments: {
    good: [
      ['Taxi lands safely, on the road it was on', '{news}. Captain Altitude had followed a man with a torch, in the fog. Passengers are thanked for choosing the ground.'],
      ['who sent the man with the torch into that fog?', '“{news}.” A man with a torch waved a taxi through the fog. I went back to find him, and he’d never been [there].'],
    ],
    bad: [
      ['Taxi’s landing is delayed, on the ground', '{news}. Captain Altitude had followed a man with a torch, in the fog. The delay was announced in a very good voice.'],
      ['one patch of fog, with one man in it. why?', '“{news}.” Captain Altitude followed a man into some fog, and there was no fog anywhere else. Fog doesn’t [wait] for people.'],
    ],
  },
  'one-cow': {
    good: [
      ['Cow in field meets every target for a cow', '{news}. Mr Snooze had driven into a field, and was counting the cow. She will be offered a second field.'],
      ['one cow in a whole field. where are the rest?', '“{news}.” Mr Snooze drove into a field, and found one cow. Two cows are a farm. One cow’s a [witness].'],
    ],
    bad: [
      ['Taxi’s off-road programme reaches first field', '{news}. Mr Snooze had driven into a field, to count cows. The field had seen no growth all year, apart from the grass.'],
      ['a cow saw everything that taxi did', '“{news}.” Mr Snooze drove into a field with a cow in it. I went to ask her. She’d been told not to [say anything].'],
    ],
  },
  'own-time': {
    good: [
      ['Driving test now includes deep water', '{news}. The Examiner was testing a taxi in a flooded underpass. Candidates are no longer held back by roads.'],
      ['there’s a question they skip on the driving test', '“{news}.” A taxi had its test in a flooded underpass. The questions go six, seven, [nine]. Ask them about eight.'],
    ],
    bad: [
      ['Flooded underpass offers full immersion', '{news}. The Examiner was testing a taxi in a flooded underpass. Learning has never been so hard to get out of.'],
      ['man waits in flooded underpass, in a boat. why?', '“{news}.” The Examiner’s test went into a flooded underpass, and a man was there. Nobody’s in there by accident with [oars].'],
    ],
  },
  'best-listener': {
    good: [
      ['Poet finds his audience, and it is a cow', '{news}. Pablo the Poet had stopped to read to a cow. She was standing in a field, and has not blinked.'],
      ['pablo’s poem to a cow has a message in it', '“{news}.” Pablo read a poem to a cow. The first letters spell something. I can’t say what. It’s got [cows] in it.'],
    ],
    bad: [
      ['Poem reaches every cow in its field', '{news}. Pablo the Poet had stopped to read to a cow. The field was fenced, which experts now recommend for poetry.'],
      ['why did pablo read his poem to a cow?', '“{news}.” Pablo the Poet read a poem to a cow. He knows that nobody ever takes a statement from a [cow].'],
    ],
  },

  /* Legends */
  'so-shiny': {
    good: [
      ['Speed camera builds relationship with driver', '{news}. Zip had stopped to look at a speed camera, because it was shiny. Enforcement works best when it feels wanted.'],
      ['that speed camera’s shiny for a reason', '“{news}.” Zip stopped to look at a shiny speed camera. They could’ve painted it grey. They want it [looked at].'],
    ],
    bad: [
      ['Speed camera finds its ideal customer', '{news}. Zip had stopped to look at a speed camera, because it was shiny. It had never seen anybody do that before.'],
      ['nobody’s as fast as zip unless they’re chased', '“{news}.” Zip was playing with a speed camera. He goes that fast, and he never looks round. Ask him what’s [back there].'],
    ],
  },
  'the-tomb': {
    good: [
      ['Pyramid on roundabout welcomes drop-in visits', '{news}. Xandria had found a pyramid on a roundabout. No appointment was needed, and no weapon was turned away.'],
      ['pyramid on roundabout was there before the road', '“{news}.” Xandria found a pyramid. They built the roundabout round it, and hoped that nobody’d ever [knock].'],
    ],
    bad: [
      ['Pyramid on roundabout posts record visit length', '{news}. Xandria had found a pyramid on a roundabout. The average visit is currently four thousand years.'],
      ['if the pyramid’s decoration, why the door?', '“{news}.” Xandria found a pyramid on a roundabout. Nobody puts a door on a decoration. And nobody puts [a lock] on the door.'],
    ],
  },
  'the-tortoise': {
    good: [
      ['Crowd with dustbin lids upgraded to an army', '{news}. A crowd with dustbin lids had met Maximus Fareus. Each soldier comes with a lid.'],
      ['where did that crowd get so many dustbin lids?', '“{news}.” Maximus Fareus met a crowd with dustbin lids. Go and count the bins tonight. Then go and count the [lids].'],
    ],
    bad: [
      ['Walking relaunched, with a dustbin lid', '{news}. Maximus Fareus had met a crowd with dustbin lids. Early users feel part of something, and say that it is a tortoise.'],
      ['who warned that crowd to bring dustbin lids?', '“{news}.” A crowd had dustbin lids over their heads, so somebody warned them. Nobody’s warned [the rest of us].'],
    ],
  },
  'since-monday': {
    good: [
      ['Bus queue’s long wait pays off', '{news}. Professor Chronos had told people that a bus would come on Monday. We now recommend starting on a Monday.'],
      ['bus queue’s waited since monday. which monday?', '“{news}.” Professor Chronos told them a bus was coming. I checked the Mondays. There were [two]. They hoped nobody’d count.'],
    ],
    bad: [
      ['Bus queue posts record loyalty', '{news}. Professor Chronos had promised people a bus on Monday. Nobody left, which is how we define satisfied.'],
      ['bus queue’s been there since monday. it’s a test', '“{news}.” Professor Chronos told them a bus was coming. It was never about a bus. It’s about how long people will [stand there].'],
    ],
  },
  'pole-position': {
    good: [
      ['Racing champion extends lead over shoppers', '{news}. Roland Rocket had raced a small pink car, from the lights. It is easiest to win when nobody else knows.'],
      ['roland rocket never takes his helmet off. why?', '“{news}.” Roland Rocket raced a shopper from the lights, in his helmet. So how does anybody know that it’s [him]?'],
    ],
    bad: [
      ['Motor racing opens up to people buying milk', '{news}. Roland Rocket had raced a small pink car, from the lights. No training or awareness was required.'],
      ['it’s always a small pink car at those lights', '“{news}.” Roland Rocket raced a small pink car. Nobody remembers its number plate. They only remember that it was [pink].'],
    ],
  },
  'not-in-it': {
    good: [
      ['Driver is too fast for speed camera, and private', '{news}. The Smudge was too fast to be in the photo. Residents who would like the same are advised to be faster.'],
      ['speeding photo shows nobody driving that taxi', '“{news}.” They say the Smudge was too fast for the camera. That’s what I’d say, if there was [nobody driving].'],
    ],
    bad: [
      ['Speed camera learns that it is too slow', '{news}. The Smudge was too fast to be in the photo. The camera has been given a development plan.'],
      ['one driver doesn’t show up on camera. who else?', '“{news}.” The Smudge was too fast for the camera. She’s the one that got noticed. Think about the ones who [haven’t].'],
    ],
  },
  'road-closed': {
    good: [
      ['Closed road is popular with taxi', '{news}. Momentum Bird had not seen the sign, the man or the cone. We are looking at closing several more roads.'],
      ['sign said road closed. did anybody check?', '“{news}.” Momentum Bird drove down a closed road. Half the signs in this city are only [signs].'],
    ],
    bad: [
      ['Road closure accepted by nearly everybody', '{news}. Momentum Bird had not seen the sign, the man or the cone. One customer has opted out, at speed.'],
      ['driver saw no “road closed” sign. who has?', '“{news}.” Momentum Bird missed the sign. I asked the man who put it up. He asked me what [sign].'],
    ],
  },
  'hold-these': {
    good: [
      ['Passenger becomes key part of taxi’s engine', '{news}. Voltage had asked the passenger to hold two wires. The passenger was compatible, straight out of the box.'],
      ['passenger holds two wires. there were three', '“{news}.” Voltage asked a passenger to hold two wires. I counted [three]. Nobody’s asking about the third.'],
    ],
    bad: [
      ['Passenger holds wires, and output is strong', '{news}. Voltage had asked the passenger to hold two wires. Some of the output was even electricity.'],
      ['why would a taxi’s engine play music?', '“{news}.” Voltage’s engine was smoking, and playing music. It’s to cover up the [other] noise. There’s always another noise.'],
    ],
  },
  'sixty-years': {
    good: [
      ['Man gets into taxi without using a door', '{news}. Old Man Flashstep’s rival had got in between two sets of lights. No door, seat or passenger was aware of it.'],
      ['man wasn’t in that taxi at the last lights', '“{news}.” A man was suddenly in Old Man Flashstep’s taxi. So check the back seat. Then check it [again].'],
    ],
    bad: [
      ['Two old rivals enter their seventh decade', '{news}. Old Man Flashstep’s rival had got into the taxi. Few of our projects have kept the same team for so long.'],
      ['two men nobody ever sees share one taxi', '“{news}.” Old Man Flashstep’s rival turned up in his taxi. Those are the two that we know about. That’s the [problem].'],
    ],
  },

  /* The ones who change, make deals, or need feeding */
  'old-soldiers': {
    good: [
      ['Bridge troll rewards long-standing customer', '{news}. The toll troll had recognised Ruts. The points were earned some time ago, and nobody would say how.'],
      ['bridge troll knows a taxi driver. from where?', '“{news}.” The toll troll knew Ruts at once. I asked how, and it all went very quiet. I’ve left that one [alone].'],
    ],
    bad: [
      ['Bridge troll and taxi driver reach stability', '{news}. The toll troll had recognised Ruts. Both sides remain where they were, and we are calling that progress.'],
      ['why’s ruts still got a gate on his taxi?', '“{news}.” The toll troll saw the gate on Ruts’s roof. Somebody told him to hold it. Nobody’s ever told him to [stop].'],
    ],
  },
  'free-if-finished': {
    good: [
      ['Taxi driver’s soup intake hits all-time high', '{news}. Barry Burst had five minutes to finish a giant bowl of soup, for free. Free remains our most popular price.'],
      ['café gives driver free soup. what’s it cost?', '“{news}.” Barry Burst got free soup, if he could finish it in five minutes. Now ask who was holding the [clock].'],
    ],
    bad: [
      ['Free soup challenge is now the size of a wheel', '{news}. Barry Burst had five minutes to finish a giant bowl of soup. The taxi now has a spare.'],
      ['nobody needs a soup bowl that big for soup', '“{news}.” Barry Burst’s bowl was the size of a wheel. Point it at the sky, and it’s a dish. See who [answers].'],
    ],
  },
  // The one that isn’t a joke. They’ve both got nothing to sell, and nobody to blame.
  'old-wish': {
    good: [
      ['Nothing further to report about girl at crossing', '{news}. A girl had been waiting at a crossing, with Clementine’s face. We have decided not to collect any figures.'],
      ['girl at crossing had nobody behind it. I looked', '“{news}.” A girl at a crossing had Clementine’s face. I went to find out who was behind it. Nobody was. It was just [nice].'],
    ],
    bad: [
      ['Girl at crossing leaves us with no word for it', '{news}. She had been waiting at a crossing, with Clementine’s face. We are looking for the word.'],
      ['girl at crossing has taxi driver’s face', '“{news}.” She was at a crossing, and she had Clementine’s face. I always ask who’s behind it. This time I’d rather not [know].'],
    ],
  },
  solicitor: {
    good: [
      ['Solicitor now fits on back seat, in briefcase', '{news}. Hexa’s solicitor lives in a glowing briefcase. He is the only one in the city who can be shut.'],
      ['who keeps a solicitor in a briefcase?', '“{news}.” Hexa’s got a solicitor in a glowing briefcase. It’s somebody who’s going to need one every day, for [ever].'],
    ],
    bad: [
      ['Solicitor’s small print now glows', '{news}. Hexa’s solicitor lives in a glowing briefcase. This makes him easier to find, and no easier to read.'],
      ['taxi driver’s solicitor glows in the dark. why?', '“{news}.” Hexa’s solicitor lives in a briefcase, and it glows. That’s so he can be found at night. Who needs him at [night]?'],
    ],
  },
  'says-hes-fine': {
    good: [
      ['Robot rescues man who did not need it', '{news}. Gearshift had found a man in a flooded underpass, in a boat. Waiting for an emergency is how other cities fall behind.'],
      ['that underpass is always full of water. ask why', '“{news}.” Gearshift went into the flooded underpass. They like the water in there. Ask what’s [down there] when it isn’t.'],
    ],
    bad: [
      ['Man who was fine is rescued anyway', '{news}. Gearshift had found a man in a flooded underpass, in a boat. He said that he was fine, which we took as a starting point.'],
      ['man in flood said he was fine. who’d asked?', '“{news}.” A man in a flooded underpass told Gearshift he was fine. Nobody says “fine” first unless somebody’s [told] them to.'],
    ],
  },
  'the-enemy': {
    good: [
      ['Parked van is dealt with to military standard', '{news}. Lady Overdrive had found a van in the way, and called it the enemy. A lesser city would have used the horn.'],
      ['lady overdrive wore two headsets. who’s on two?', '“{news}.” Lady Overdrive went to war with a parked van. One headset’s for giving orders. The other one’s for [getting] them.'],
    ],
    bad: [
      ['Parked van becomes strategically important', '{news}. Lady Overdrive had called its driver “the enemy”. Until today the van had only been in the way.'],
      ['they needed an enemy, so they found a van', '“{news}.” Lady Overdrive went to war with a parked van. There’s always got to be an enemy. Last year it was [bollards].'],
    ],
  },
  'the-cake': {
    good: [
      ['Taxi driver converts cake directly into joy', '{news}. Dollop had heard a very big cake crossing the road. No other fuel has ever been this pleased about it.'],
      ['nobody’s ever checked what dollop is', '“{news}.” Dollop went after a cake. I went to find out what it is. It looked at me. I gave it my [sandwich].'],
    ],
    bad: [
      ['Cake reaches a customer it had not planned for', '{news}. Dollop had heard a very big cake crossing the road. Demand has never been so close to supply.'],
      ['dollop heard a cake. cakes don’t talk', '“{news}.” Dollop could hear a cake, through the box. So what did it hear? And who else is [listening]?'],
    ],
  },
};

/** Why they didn’t come, and what some of them did about it when it all went wrong. */
export const FUTURE_EXCUSES: Covers = {
  'Taxi goes soggy': [
    ['Cardboard taxi completes its move to liquid', '{news}. Uncle Cardboard had left his taxi out in the damp. It is now our most flexible vehicle.'],
    ['taxi went soft in the damp. so they say', '“{news}.” Uncle Cardboard’s taxi got wet. Half this city’s made of cardboard. He’s just the one who [admits] it.'],
  ],
  'Family matter resolved': [
    ['Don Meteretti concludes a family matter', '{news}. Don Meteretti had to leave his passenger, and see to it. We asked how, and have been asked not to.'],
    ['don meteretti “resolved” something. what?', '“{news}.” Don Meteretti said it was family, and that’s all he said. I had a question about it. I haven’t got a [question] now.'],
  ],
  'Man still saying goodbye': [
    ['Driver’s goodbyes exceed all forecasts', '{news}. Stavros had met a friend on the way, and then another. Leaving is expected to be introduced later in the year.'],
    ['stavros met one friend, then another. who next?', '“{news}.” Stavros never got to his passenger. Nobody meets that many friends by chance. Who keeps [sending] them?'],
  ],
  'City mourns lost eyelash': [
    ['Star’s eyelash begins independent career', '{news}. Carrie Mehome has lost one, and cancelled a taxi ride. We look forward to following its journey.'],
    ['carrie mehome lost an eyelash. somebody’s got it', '“{news}.” Carrie Mehome’s eyelash fell off, and the whole city looked at the ground. So who was looking [up]?'],
  ],
  'Taxi blames Mercury': [
    ['Late taxi is traced to third-party planet', '{news}. Alex could not come, because of something Mercury was doing. We do not operate Mercury at this time.'],
    ['driver says mercury’s “doing something”. what?', '“{news}.” Alex cancelled a ride because of Mercury. Nobody would say what it’s doing. So it isn’t [Mercury].'],
  ],
  'Duck helped across road': [
    ['Duck completes full crossing experience', '{news}. Big Teddy had stopped to see a duck over the road. His passenger remains on the original side.'],
    ['duck crossed the road, and it’s “fine now”. sure', '“{news}.” Big Teddy saw a duck over the road. Nobody’s checked that it was the [same one] on the other side.'],
  ],
  'Parents’ evening gets loud': [
    ['Parents’ evening now reaches the car park', '{news}. Roxie had gone, instead of driving her passenger. It can now be enjoyed without going inside.'],
    ['roxie asked the school a question. at last', '“{news}.” Roxie skipped a taxi ride for parents’ evening. It’s about time somebody asked them something. I’ve got [forty].'],
  ],
  'Passenger double-books self': [
    ['Demand for one passenger exceeds supply', '{news}. Ms Tanaka found two bookings at the same time. A second passenger is not currently planned.'],
    ['two bookings, one passenger. who’s the other?', '“{news}.” Ms Tanaka checked it. She always checks. Somebody’s going about with that passenger’s [name].'],
  ],
  'Ladder, cake and vicar all found': [
    ['Driver finds ladder, cake and vicar in one trip', '{news}. Priya had been asked for all three, so she never got to her passenger. A taxi had not been on the list.'],
    ['who needs a ladder, a cake and a vicar?', '“{news}.” Priya dropped a passenger to go and get them. I’ve tried them in every order. It’s worse if the [vicar] goes first.'],
  ],
  'Retired champion finds better corner': [
    ['Champion leaves passenger for a better corner', '{news}. Kenji had been on his way, and turned off. Existing corners are being offered support.'],
    ['kenji turned a corner, and hasn’t come back', '“{news}.” Kenji was meant to pick somebody up. I looked at the map, and there’s nothing there. There’s just a [corner].'],
  ],
  'Driver still considering it': [
    ['Taxi driver’s decision gets more thinking time', '{news}. Singh had stopped the taxi, to think about the booking. Rushing is how other cities get things done.'],
    ['a taxi driver stopped to think. careful', '“{news}.” Singh stopped to consider a booking. That’s how it starts. One man stops and thinks, and by Friday it’s [two].'],
  ],
  'Taxi delayed by extra level': [
    ['Driver is highly engaged, in a video game', '{news}. Jiyoon’s final had gone to a fifth game, so she could not come. Attention is our most valuable resource.'],
    ['jiyoon’s on game five. there were only ever four', '“{news}.” Jiyoon’s final went to a fifth game. Nobody’s meant to get as far as the [fifth]. Ask her what’s in it.'],
  ],
  'Ring light dies, tributes pour in': [
    ['Ring light retires after a bright career', '{news}. It belonged to the Influencer, who cannot drive today. It will be replaced as soon as the tributes are in.'],
    ['the influencer’s light died. who was there?', '“{news}.” The Influencer was the last thing his ring light ever saw. He was the [first] thing as well.'],
  ],
  'Woman followed by own car': [
    ['Driver’s car follows her, out of loyalty', '{news}. Auntie Cassandra kept seeing the same car, and it was hers. It has not left her side since she bought it.'],
    ['auntie cassandra’s own car followed her. clever', '“{news}.” Auntie Cassandra kept seeing a car, and it was hers. There’s no better place to hide than in the [driving seat].'],
  ],
  'Hearse passed by bus': [
    ['Bus confirmed as faster than hearse', '{news}. Mr Mortimer reports a sudden passing, and it was a bus. It is survived by two more, directly behind it.'],
    ['bus overtakes hearse. who was on that bus?', '“{news}.” Mr Mortimer was overtaken by a bus. Nobody ever gets on, and nobody ever gets off. So who’s it [for]?'],
  ],
  'Taxi waits for permission to land': [
    ['Taxi’s arrival is on hold, pending a runway', '{news}. Captain Altitude is still circling. His request to land has gone to a tower that we have yet to build.'],
    ['a taxi’s going in circles. what’s in the middle?', '“{news}.” Captain Altitude’s been circling all day. Nobody goes round and round [nothing].'],
  ],
  'Man oversleeps, still at it': [
    ['Taxi driver’s sleep exceeds all targets', '{news}. Mr Snooze was due to pick somebody up. Nobody wants to wake him while the figures are this good.'],
    ['driver’s last message was “zzz”. think about it', '“{news}.” Mr Snooze sent three letters, and never came. It’s the last letter there is. He’s telling us that it’s the [end].'],
  ],
  'Examiner fails self': [
    ['Driving examiner fails herself, very fairly', '{news}. The Examiner could not come, as she is no longer allowed to drive. Her honesty has also been marked.'],
    ['the examiner failed the examiner. who’s left?', '“{news}.” The Examiner failed her own test. She was the last one checking. So who’s marking [them]?'],
  ],
  'Sunset delays taxi': [
    ['Sunset beats taxi on customer appeal', '{news}. Pablo the Poet had stopped to look at it, and his passenger waited. The sunset ran on time.'],
    ['pablo’s sunset was the same as last night’s', '“{news}.” Pablo the Poet stopped to look at a sunset. It’s the same colours, in the same place. They don’t even [change] it now.'],
  ],
  'Taxi finishes ride without passenger': [
    ['Taxi cuts journey time by leaving passenger out', '{news}. Zip had already done the whole ride, alone. Boarding had long been our slowest process.'],
    ['taxi finished the ride, and nobody was in it', '“{news}.” Zip did a whole ride, and the passenger never got in. So who [got out]?'],
  ],
  'Duchess busy slaying, back by tea': [
    ['Slaying is due to be complete by tea', '{news}. Xandria could not come, as she was slaying something. The creature’s position will be advertised on Monday.'],
    ['xandria’s slaying something. she won’t say what', '“{news}.” Xandria cancelled a ride, to slay something. It’s the first honest reason I’ve seen on that app. They’ll [take it down].'],
  ],
  'Taxi recalled to Rome': [
    ['Roman taxi driver is subject to product recall', '{news}. Maximus Fareus has been called back. Anybody else with a legionary should return him to the place of purchase.'],
    ['maximus was called back to rome. by who?', '“{news}.” Maximus Fareus was recalled to Rome. Rome fell. I looked it up. So there’s still somebody there, on the [phone].'],
  ],
  'Taxi cancelled before it was booked': [
    ['Taxis can now be cancelled before booking', '{news}. Professor Chronos saw it coming. It saves the passenger the trouble of wanting a taxi.'],
    ['taxi was cancelled before anybody booked it', '“{news}.” Professor Chronos cancelled a ride nobody’d asked for yet. I was going to write about it tomorrow. Somebody [had].'],
  ],
  'Champion refuses to leave podium': [
    ['Racing champion moves onto podium long term', '{news}. Roland Rocket will not come down, not even for a passenger. First place is now also his address.'],
    ['roland rocket won’t come down. what can he see?', '“{news}.” Roland Rocket’s on a podium, and he’s staying there. It’s only three steps up. Somebody get me a [ladder].'],
  ],
  'Taxi waits nearly a second': [
    ['Taxi’s waiting time is cut to under a second', '{news}. The Smudge waited for most of one, and left. All of the waiting was hers.'],
    ['taxi waited nearly a second. where’s the rest?', '“{news}.” The Smudge waited nearly a whole second. Somebody’s been shaving a bit off. They’re doing it to [all] of them.'],
  ],
  'Taxi due round again in April': [
    ['Next taxi is confirmed for April', '{news}. Momentum Bird missed the street, and cannot stop. Few of our services can offer a firm date.'],
    ['taxi can’t stop till april. what’s chasing her?', '“{news}.” Momentum Bird missed the street, and she’s still going. She set off in March. Nobody’s ever asked her what [from].'],
  ],
  'Power cut blamed on taxi': [
    ['Taxi driver brings darkness to all customers', '{news}. Voltage had caused a power cut. The dark is available to everybody, at no charge.'],
    ['every light in the city went out. finally', '“{news}.” Voltage caused a power cut. It’s the only time they can’t [see] us. I went for a lovely walk.'],
  ],
  'Man defeated by low chair': [
    ['Low chair achieves total customer retention', '{news}. Old Man Flashstep sat in it, and cannot get out. No other product has ever kept him in one place.'],
    ['a chair got old man flashstep. they never could', '“{news}.” Old Man Flashstep sat in a low chair. Find out who makes the chair. Then look [underneath] it.'],
  ],
  'Darkness calls wrong number': [
    ['Darkness rings residents, in direct outreach', '{news}. The darkness had rung Ruts, by mistake. Residents may ask to be taken off its list.'],
    ['the darkness rang ruts. it said “wrong number”', '“{news}.” There’s no such thing as a wrong number. They ring, they listen, and they say “[sorry]”. Now they know who’s in.'],
  ],
  'Man shouts on cliff until teatime': [
    ['Man shouts at sea, with strong returns', '{news}. Barry Burst had gone to a cliff to do it, and could be a while. Most of the shouting came back within seconds.'],
    ['barry burst’s shouting at the sea. ask what', '“{news}.” Barry Burst’s on a cliff, shouting. He knows something, and he’s told the [sea]. The sea won’t talk to me.'],
  ],
  'Something comes to collect taxi': [
    ['Something collects taxi, and it was not us', '{news}. Clementine Wishwell says that something came. Collection by something is not one of our services.'],
    ['if anybody sees clementine, ask if she’s ok', '“{news}.” Something came for Clementine Wishwell. I don’t know what it was. I’m normally [pleased] when I don’t know.'],
  ],
  'Ancient entity naps in sunbeam': [
    ['Ancient being switches to solar power', '{news}. Hexa had found a sunbeam, and gone to sleep in it. It runs very quietly, and on one side.'],
    ['the ancient thing’s asleep. good. leave it', '“{news}.” Hexa fell asleep in a sunbeam, and missed its passenger. I’ve read what it does when it’s [up].'],
  ],
  'Taxi finds one bolt too many': [
    ['Taxi reports a surplus of one bolt', '{news}. Gearshift had found it on the floor, and is asking whose it is. Other taxis have only ever had the opposite problem.'],
    ['taxi’s got a bolt too many. so what’s one short?', '“{news}.” Gearshift found a bolt that isn’t his. So something in this city’s missing one. It hasn’t [fallen down] yet.'],
  ],
  'Commander called to budget meeting': [
    ['Budget meeting is now led by a tank commander', '{news}. Lady Overdrive had been called in, and could not drive. Savings are now expected to surrender.'],
    ['they got lady overdrive into a budget meeting', '“{news}.” Lady Overdrive’s in a room with no windows. It’s never about the budget. Ask what she used to [drive].'],
  ],
  'Taxi smells bakery, is gone': [
    ['Smell of buns outperforms taxi passenger', '{news}. Dollop had smelled a bakery, and gone. Passengers are advised to smell more like one.'],
    ['who left that bakery’s door open?', '“{news}.” Dollop smelled a bakery, and forgot its passenger. One whiff, and a taxi’s off the road. Somebody knew which [bun].'],
  ],
  'Nothing happened, say witnesses': [
    ['Nothing happens to taxi, to universal approval', '{news}. Don Meteretti had got out, for a quiet word. It is our most consistent feedback to date.'],
    ['nothing happened, say all of them. word for word', '“{news}.” Don Meteretti had a quiet word, and now nobody saw anything. There’s a [card] with it on. I’ve seen the card.'],
  ],
  'Taxi trouble solved with hairgrip': [
    ['Hairgrip replaces entire car repair industry', '{news}. Priya had fixed a taxi’s problem with one. The industry is now looking down the back of the sofa for another.'],
    ['priya’s hairgrip opens anything. ask a locksmith', '“{news}.” Priya fixed it with a hairgrip. Ask a locksmith about that, quietly. Then ask him why he’s got so [many].'],
  ],
  'Taxi ride sponsored by mattress': [
    ['Mattress invests in a moving taxi', '{news}. The passenger held it up twice, and was paid. We would very much like to hear from the mattress.'],
    ['a mattress paid for a taxi ride. with what?', '“{news}.” A mattress sponsored that taxi. Everybody keeps their money under one. Now look who’s [spending] it.'],
  ],
  'Woman had folder ready': [
    ['Taxi trouble goes exactly as the folder said', '{news}. Auntie Cassandra had it all in there. There was a diagram, and the trouble kept to the diagram.'],
    ['auntie cassandra’s got a folder. mine’s bigger', '“{news}.” Auntie Cassandra had it all written down. We’ve never met. We [leave things] for each other, behind the bins.'],
  ],
  'It was all a dream': [
    ['Taxi trouble is removed, as it was a dream', '{news}. Mr Snooze had been asleep, and it was in there. We recommend this approach for all incidents.'],
    ['taxi trouble was only a dream. whose?', '“{news}.” They say that Mr Snooze dreamed it. I was in it. I had the [same one].'],
  ],
  'Accident fails to have happened': [
    ['Taxi accident is moved to 1642', '{news}. Professor Chronos had pulled a lever, and it happened to somebody else. The year 1642 has been thanked.'],
    ['a taxi hit somebody in 1642. look it up', '“{news}.” Professor Chronos moved an accident to 1642. There’s an old drawing of it. The thing that hit him’s got a [meter].'],
  ],

  /* DriverGuy, who’d never tell them why */
  'Driver points at sky, leaves': [
    ['Driver leaves passenger, in an upward direction', '{news}. DriverGuy had pointed up first. He gave no reason, which has saved everybody time.'],
    ['driverguy pointed at the sky. so I looked', '“{news}.” DriverGuy pointed up, and left. I looked, and there was nothing there. There’s [always] something there.'],
  ],
};
