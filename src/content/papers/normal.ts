import type { Press } from '../../game/edition.ts';

/** Rex is always furious, mostly about taxis. Penelope would never raise her voice. She raises an eyebrow, and people move house. */
export const NORMAL: Press = {
  titles: [
    { id: 'redLight', name: 'The Red Light', by: 'Rex Ruckus' },
    { id: 'gildedGazette', name: 'The Gilded Gazette', by: 'Penelope Worthington' },
  ],
  covers: {
    'Engine noise was a duck': [
      'The noise in a taxi’s engine turned out to be a duck, and the taxi went much faster without it.',
      'How many more taxis are hiding ducks? We demand a search of every engine!',
      'Dinner parties also improve once a certain guest has left.',
    ],
    'Robbers go back for pens': [
      'Bank robbers came out with the money, went back in for the pens, and waved to a taxi.',
      'The bank chains up its pens and not its money. Heads must roll!',
      'They waved as they left. One’s nephew takes far more, and never waves.',
    ],
    'Gang only has one horse’s head': [
      'A gang left a horse’s head in a taxi as a threat, and then asked for it back, because they only had one.',
      'One head between a whole gang? This is what cuts have done to crime!',
      'One never asks for a gift back. One waits to be invited, and takes it.',
    ],
    'Gang opens petting zoo': [
      'A gang left a horse’s head in a taxi, but it wasn’t a threat, because they have opened a petting zoo.',
      'They have gone from crime to goats. Is there no shame left in this city?',
      'One may stroke the goats. One should count one’s rings afterwards.',
    ],
    'Pantomime horse gets its front back': [
      'A horse’s head left in a taxi was the front of a pantomime horse, and the back had been looking for it.',
      'Half a horse was loose in this city, and it was the half that can’t see.',
      'One has met many such couples. It’s always the back that goes looking.',
    ],
    'Fake note fools nobody, four times': [
      'A passenger tried to spend a fake note in four shops, and the last one asked if there were any more.',
      'One of those shops wanted more! We demand the address, for our readers.',
      'Once is an accident. Four times is a career.',
    ],
    'Man sells real money at a loss': [
      'A man in the street was selling cheap money, and it was all real, because he’s very bad at crime.',
      'Real money, sold openly in the street! This is how banks start.',
      'One’s grandfather lost money that way for years. He called it racehorses.',
    ],
    'Forger’s leaflet very well printed': [
      'A man selling fake notes was told no, so he handed out a leaflet instead, and it was very well printed.',
      'His leaflet is better printed than this newspaper. We are furious.',
      'A criminal who takes no for an answer. One wishes the bank would learn.',
    ],
    'Passenger looks worse in second photo': [
      'A speed camera took a passenger’s picture twice, and they looked worse in the second one.',
      'Public money was spent on that second photo, and it isn’t even nice.',
      'One never allows a second photograph. It only confirms the first.',
    ],
    'Passengers to pay speeding fines': [
      'A speed camera caught a taxi, and in this city it’s the passenger who pays the fine.',
      'We say go further. Make the passenger drive as well.',
      'One has paid for many dinners like that. Somebody else chose the wine.',
    ],
    'Speed camera out of film till March': [
      'A speed camera had run out of film until March, so a taxi driver sped up.',
      'This must be kept out of the papers, or everybody will do it.',
      'One’s own conscience is closed until March as well.',
    ],
    'Passenger now part of city': [
      'A passenger got stuck in wet cement at some roadworks, and is now part of the city.',
      'Do they pay council tax now, or does the council pay them?',
      'It takes most families three generations to become part of this city.',
    ],
    'Man chases taxi with cone': [
      'A workman picked up his cone and chased a taxi with it, and he was surprisingly quick.',
      'That is the fastest that anybody has ever worked on that road.',
      'One seldom sees a workman turn up so promptly.',
    ],
    'Cone moved slightly': [
      'A taxi moved a traffic cone slightly, and everybody agreed not to mention it.',
      'Everybody agreed not to mention it. We are mentioning it!',
      'This is how one’s family has dealt with everything since the war.',
    ],
    'Man kept finished road for himself': [
      'A workman had finished his road, and he was keeping it for himself behind a cone.',
      'Somebody finished some roadworks, and it was covered up!',
      'One has a west wing like that. The guests are told that it’s damp.',
    ],
    'Passenger looks at cone': [
      'A passenger waited at some roadworks, and looked at a cone for a very long time.',
      'The cone did nothing for all that time, and we pay for that cone.',
      'One has been to worse plays, and they had an interval.',
    ],
    'Nobody asks goose to leave': [
      'A goose got into the front of a taxi, and nobody asked it to leave.',
      'A goose gets the front seat for nothing. We pay, and we get the back.',
      'One has hosted a duke like that. One simply feeds it and waits.',
    ],
    'Nineteen geese hiss, in turn': [
      'Nineteen geese stopped a taxi and hissed at it in turn, until all nineteen had had a go.',
      'Nineteen geese can wait their turn, and taxi drivers still can’t.',
      'One used to chair that committee.',
    ],
    'Geese reach decision': [
      'Nineteen geese stopped in the road, reached a decision and moved on.',
      'What did they decide? The public has a right to know!',
      'They made a decision, and they left. One’s own club has managed neither.',
    ],
    'Geese clear road for taxi': [
      'Nineteen geese took off in front of a taxi and cleared the road for it.',
      'Who is paying for this? The mayor only gets two geese!',
      'One should always be announced. One had never thought of geese.',
    ],
    'Passenger given heavy end of wardrobe': [
      'A taxi driver stopped to deliver a wardrobe to the fourth floor, and the passenger carried the heavy end.',
      'First we pay them to drive. Now we carry their furniture.',
      'One has carried a conversation that far, and it was heavier.',
    ],
    'Taxi stops for haircut': [
      'A taxi driver stopped on the way to do one quick thing, and it was a haircut.',
      'The passenger had to watch, and wasn’t even offered a trim.',
      'It’s the only excuse for being late that one can see from behind.',
    ],
    'Parcel had nearly stopped ticking': [
      'A taxi driver stopped to deliver a parcel, and it had nearly stopped ticking when they got there.',
      'Nearly stopped? For what taxis charge, it should arrive ticking.',
      'A ticking parcel is a clock or a grudge. One has sent both.',
    ],
    'Passenger tipped for looking official': [
      'A passenger went along on a taxi driver’s errand, and got a tip for looking official.',
      'They did nothing, and they were paid for it. That’s how you get a mayor.',
      'One’s whole family has done that for a living since 1720.',
    ],
    'Taxi driver not speaking to passenger': [
      'A passenger would not let a taxi driver run an errand, so the driver would not speak to them.',
      'A silent taxi driver, and nobody called a doctor? Shame on this city!',
      'One pays extra for that.',
    ],
    'Taxi goes back for star’s hat': [
      'A film star got into a taxi, and everybody had to go back to the studio for his hat.',
      'If he has one hat, he isn’t a star. If he has two, why go back for it?',
      'One goes back for a hat. One does not go back for a husband.',
    ],
    'Film star did not cry': [
      'A film star paid for everybody in a taxi, and asked them not to say that he had cried.',
      'We promised him that we would not say he cried. He cried!',
      'One saw nothing at all, and lent him a handkerchief.',
    ],
    'Film star sad, very good at it': [
      'A film star waved at a taxi, and when it drove on he looked sad, which he’s very good at.',
      'People pay to see him sad, and a taxi drove off before the end.',
      'One’s cook does it better, and with onions.',
    ],
    'Engine leaves taxi, looks relieved': [
      'The engine fell out of a taxi, and it looked relieved.',
      'Even the engine has had enough of taxis. It has our full support.',
      'One has seen that look on a man leaving the opera.',
    ],
    'Taxi runs on passenger’s shoe': [
      'A taxi driver mended the engine with a shoe, and it was the passenger’s shoe.',
      'First they took our money, and now our shoes. Hold on to your hat.',
      'One travels with a friend of the same size, for exactly this reason.',
    ],
    'Noise stops, nobody asks why': [
      'A taxi’s engine stopped making a terrible noise, and nobody in the car asked why.',
      'We asked why. We asked very loudly, and now we have to walk home.',
      'One does the same when the children go quiet.',
    ],
    'Field still a field': [
      'A taxi driver took a short cut across a field, and got stuck in it.',
      'Turn that field into a road at once, and then close it for repairs.',
      'One owns several. They are all very like that.',
    ],
    'Taxi drives through wedding, twice': [
      'A taxi took a short cut through the middle of a wedding, and then drove through it again.',
      'They went twice, and they didn’t bring a present either time!',
      'The first time, one is lost. The second time, one is family.',
    ],
    'Taxi uses carpet shop as road': [
      'A taxi took a short cut through a carpet shop, and came out just round the corner from where it was going.',
      'A shop gets carpet, and our roads get holes. We demand carpet!',
      'One does hope that they wiped their wheels.',
    ],
    'Taxi passes same shop three times': [
      'A taxi’s app sent it past the same shop three times, because the shop’s a sponsor.',
      'This newspaper could never be bought like that. Nobody has ever offered.',
      'One does that at parties, until somebody says hello.',
    ],
    'Stranger asleep on passenger': [
      'A stranger got into a passenger’s taxi and fell asleep on them, and they did not like to move.',
      'People can’t afford a pillow in this city. We blame the council.',
      'One never wakes a sleeping guest. One simply moves house.',
    ],
    'Stranger pays his half': [
      'A stranger got into a passenger’s taxi, and he paid his half when he got out.',
      'He paid his half, so there was nothing to shout about. We are livid.',
      'One has been married to worse.',
    ],
    'Stranger leaves half a cake': [
      'A stranger got into a passenger’s taxi, paid the whole fare, and left them half a cake.',
      'Who ate the other half? This newspaper will not rest.',
      'Half a cake is a gift. A quarter is an insult, and one has sent several.',
    ],
    'Man still apologising': [
      'A man got into a taxi that was already taken, and he’s still saying sorry.',
      'If he’s that sorry, what else has he done?',
      'One says it once, and sends a ham.',
    ],
    'Robber asks for next bank': [
      'A man with a sack of loot jumped into a taxi, and only wanted a lift to the next bank.',
      'Our robbers have to go by taxi, because the buses are a disgrace.',
      'Two banks in one day. One’s husband can’t manage one.',
    ],
    'Robber forgets sack': [
      'A bank robber got out of a taxi, and left his sack of loot behind.',
      'Is there nobody left in this city who can finish a job?',
      'One finds all sorts after a party. It’s never money.',
    ],
    'Robber takes next cab': [
      'A bank robber was asked to get out of a taxi, so he said sorry and got into the one behind.',
      'The one behind let him in! That’s the taxi that we should be chasing.',
      'He left when he was asked to. One knows a bishop who wouldn’t.',
    ],
    'Protection racket has slides': [
      'Two men in suits threatened a taxi driver, and explained the whole scheme with slides.',
      'Our crooks have a projector, and our schools do not!',
      'One can forgive a threat. One cannot forgive slides.',
    ],
    'Racket goes away to think': [
      'Two men in suits offered a taxi driver protection, were asked what from, and went away to think.',
      'They came to threaten somebody, and they hadn’t even thought of a threat.',
      'One should never ask a threat to explain itself. It only sulks.',
    ],
    'Passenger sells racket protection': [
      'Two men in suits tried to sell protection to a taxi, and the passenger sold some to them instead.',
      'Then who is protecting us from passengers?',
      'That’s simply how one treats people who come to the door.',
    ],
    'Tenth protection is free': [
      'Two men in suits made a passenger pay for protection, and stamped their card, because the tenth one’s free.',
      'Nine threats at full price to get one free? It’s robbery!',
      'One has never been given a card. One’s threats are all made to order.',
    ],
    'Getaway driver parks properly': [
      'A getaway driver had double-parked at a bank robbery, so he said sorry and went and parked properly.',
      'A criminal can find a parking space in this city, and we can’t.',
      'One can rob a bank and still think of others.',
    ],
    'Robber directs traffic, very well': [
      'A bank robber came out of the bank and directed the traffic, and he was very good at it.',
      'The traffic moved! If that’s crime, what have we been paying for?',
      'He already had the gloves for it.',
    ],
    'Two gangs, one ruler': [
      'Two gangs were sharing out the city, and wanted a straighter line, but they only had one ruler.',
      'Two gangs run this city, and they share a ruler. Where does it all go?',
      'A city should only have one ruler. One has always said so.',
    ],
    'Gangs agree for first time since bins': [
      'Two gangs shared out the city, and it’s the first thing that they have agreed on since the bins.',
      'If they agreed about the bins, why has nobody emptied ours?',
      'One has kept a marriage going on bins alone.',
    ],
    'Gangs get a roundabout each': [
      'Two gangs could not agree how to share out the city, so a passenger gave them a roundabout each.',
      'Nobody asked the roundabouts!',
      'It works with children too. One gives them a wing each.',
    ],
    'Gangs agree to agree on Monday': [
      'Two gangs could not agree how to share out the city, so they decided to decide on Monday.',
      'So who is running the crime until Monday? Nobody, that’s who!',
      'On Monday they will decide on Thursday. One has sat on that board.',
    ],
    'Nobody learns anything': [
      'A van driver and a taxi driver shouted at each other for seven minutes, and nobody learned anything.',
      'Seven minutes? We do longer than that before breakfast.',
      'One can learn nothing without raising one’s voice.',
    ],
    'Angry man loses his place': [
      'A man stopped a taxi to read out a list of complaints, lost his place at item three, and went home.',
      'What was item four? We can’t print half an outrage.',
      'One learns one’s complaints by heart. It’s only polite.',
    ],
    'Angry man needed a hug': [
      'A man got out of his van to shout at a taxi driver, burst into tears, and hugged the driver instead.',
      'We have been shouting for thirty years, and nobody has ever hugged us.',
      'One shakes hands. If it’s very bad, one shakes both.',
    ],
    'Passenger sorry for eleven things': [
      'An angry man had a list of eleven complaints, and a taxi passenger said sorry for all of them.',
      'Eleven complaints, and we didn’t think of any of them. We’re ashamed.',
      'One says sorry for one thing at a time, and never for the right one.',
    ],
    'Troll gives passenger six out of ten': [
      'A passenger answered a bridge troll’s riddle, and he gave the answer six out of ten and let the taxi cross.',
      'Six out of ten is a pass now? This is what’s wrong with our bridges.',
      'Six is what one gives a host. Seven only encourages them.',
    ],
    'Troll still thinking': [
      'A passenger asked a bridge troll a riddle back, and he was still thinking about it when the taxi drove off.',
      'Somebody was caught thinking in this city, and during working hours!',
      'One always leaves on a question. It saves being asked back.',
    ],
    'Warm wig takes to passenger': [
      'A passenger opened a warm briefcase in a taxi, and found a wig that seemed to like them.',
      'Somewhere out there a man is bald, and a taxi has got his hair!',
      'The wig has chosen. One does not argue, or ask how old it is.',
    ],
    'Sandwich money found with sandwiches': [
      'A briefcase left in a taxi had sandwiches in it, and an envelope of money marked for sandwiches.',
      'He had sandwiches, and money for more sandwiches. How greedy can you get?',
      'One never carries money. One carries sandwiches, and people understand.',
    ],
    'Someone is sorry about boat': [
      'A briefcase left in a taxi was full of money, with a card that said sorry about the boat.',
      'What happened to the boat? We have sent a man out to look, in a boat.',
      'One has that card printed by the dozen. One has had several boats.',
    ],
    Bees: [
      'A passenger opened a warm briefcase that somebody had left in a taxi, and it was full of bees.',
      'Bees have briefcases now, and our young people can’t find work.',
      'One always shakes a briefcase first. One learned that from an aunt.',
    ],
    'Passenger hasn’t eaten, says mother': [
      'A taxi driver’s mother rang, and she could hear that the passenger had not eaten.',
      'She can hear hunger down a telephone, and the government can’t.',
      'One’s own mother could hear a waistline through a wall.',
    ],
    'Driver told to sit up straight': [
      'A taxi driver’s mother rang, and told the driver to give the fare back and sit up straight.',
      'At last, somebody is regulating the taxis.',
      'One can always get more money. One only has the one back.',
    ],
    'Mother hears passenger pretending': [
      'A taxi driver’s mother rang, the passenger pretended to be asleep, and she could hear them pretending.',
      'Put this woman in charge of the police!',
      'One has pretended to be awake for years, and nobody has noticed.',
    ],
    'Taxi proves point, eleven times': [
      'A taxi driver went round a roundabout eleven times, to show the passenger a theory about roundabouts.',
      'Eleven times, and we still don’t follow it. We demand a twelfth.',
      'One’s brother makes a point that way as well, and always at dinner.',
    ],
    'Taxi ride now includes quiz': [
      'A taxi driver had a theory about roundabouts, some leaflets about it, and a quiz about the leaflets.',
      'Question four had no right answer, and we got it wrong.',
      'One does like a quiz. It shows one who not to sit beside.',
    ],
    'Passenger nods in right places': [
      'A taxi driver explained a theory about roundabouts, and the passenger nodded in all the right places.',
      'Nodding is how we got the roundabouts in the first place.',
      'One can nod through an opera, a wedding and most of a war.',
    ],
    'Taxi overtakes funeral, sadly': [
      'A taxi overtook a funeral, and everybody in the taxi bowed their heads on the way past.',
      'They all bowed their heads, driver included. So who was steering?',
      'One can be in mourning and in a hurry. One only needs the right hat.',
    ],
    'Funeral turns into race': [
      'A hearse was late for its own funeral, so it raced a taxi through the city.',
      'Somebody lost a race to a dead man, and we want a name!',
      'One should never be early for a funeral, and least of all for one’s own.',
    ],
    'Stranger gives reading at funeral': [
      'A taxi got stuck behind a funeral, and the passenger was asked to do one of the readings.',
      'Nobody checked whether the passenger was sad.',
      'One always has something ready. One never knows who will have died.',
    ],
    'Man with arrow in hat says he’s fine': [
      'A man with an arrow through his hat gave a taxi a thumbs up, and it took him a few goes.',
      'An arrow through a perfectly good hat! When will this end?',
      'One never mentions an arrow until the guest does.',
    ],
    'Hospital shuts for lunch': [
      'A taxi took a man with an arrow through his hat to the hospital, and it was shut for lunch.',
      'Nobody should be hit by an arrow between twelve and two.',
      'One also refuses to be ill at lunchtime.',
    ],
    'Man with arrow is the mayor': [
      'A taxi gave a lift to a man with an arrow through his hat, and every light turned green, because he was the mayor.',
      'We paid for that hat. We demand to see the hole!',
      'One didn’t vote for him. One did vote for the hat.',
    ],
    '{driver} obeys speed limit, sighs': [
      'A passenger asked {driver} not to race, so {driver} kept to the speed limit, and sighed at every lamp post.',
      'A taxi kept to the limit, and we didn’t have a photographer there.',
      'One has been to dinner with that sigh. It had the fish.',
    ],
    'Old Toll seen twice in one day': [
      'A taxi followed the one-way signs in Old Toll, and had to go round the whole of it twice.',
      'Once is a tour. Twice is a kidnapping.',
      'One has lived there for sixty years, and one has seen it once.',
    ],
    'Taxi leaves town backwards': [
      'Every street in Old Toll is one way, so a taxi reversed all the way out of it.',
      'Every taxi should leave town, and they can face any way they like.',
      'One always leaves a room backwards, in case there’s a duke in it.',
    ],
    'Short word mouthed at taxi': [
      'A taxi with empty seats drove past a bus stop during a strike, and somebody there mouthed a short word.',
      'We know that word. We printed it on Monday.',
      'One could not make it out, and one has already replied.',
    ],
    'Bus driver takes over taxi': [
      'During the bus strike a bus driver took over the wheel of a taxi, and drove it down the bus lane.',
      'So she isn’t on strike. She’s just had enough of buses.',
      'One’s cook is the same. She only sings in other people’s kitchens.',
    ],
    'Taxi overtaken by pram': [
      'A taxi crawled through thick fog, and was overtaken by a man with a pram, and then by the pram.',
      'The pram was going faster than the man. Who’s in charge of that baby?',
      'One’s nanny was much the same. One usually got there first.',
    ],
    'Underpass gets ferry service': [
      'A man in a dinghy pulled a taxi through a flooded underpass, and told them about his last passengers.',
      'That’s another good underpass lost to boats.',
      'One never asks what became of the last guests.',
    ],
    'Leaf blowers still level': [
      'Two men have been blowing the same leaves at each other since October, and it’s still a draw.',
      'We pay both of those men, and they’re our leaves!',
      'One’s family has done that with a vase.',
    ],
    'Passenger reasons with snowman': [
      'There was a snowman with a clipboard in the road, and a passenger asked it to move and waited for an answer.',
      'This is exactly what it’s like to ring the council.',
      'One has danced with that man.',
    ],
    'Taxi overtaken by banana': [
      'A taxi got mixed up in the marathon, and was overtaken by two nuns and a banana.',
      'The banana has trained for months. What’s the taxi’s excuse?',
      'One lets them pass. One does not race with fruit.',
    ],
    'Man waves hand off': [
      'A dead man waved goodbye to a taxi, and his hand came off and kept going.',
      'It’s litter, it’s on a public road, and nobody has picked it up.',
      'One waves from the wrist, and only a little. This is why.',
    ],
    'Dead man pays his fare': [
      'A dead man took a taxi, sat quietly, and paid in very old money.',
      'The dead pay their way, and the living ask for change.',
      'One would like him to dinner. He has the right sort of money.',
    ],
    'Van full of signs isn’t lost': [
      'A taxi was lost on a diversion, so it followed a van full of road signs, and the van knew the way.',
      'They knew the way! They have kept it from the rest of us for years.',
      'One always follows the staff. They know where the cake is.',
    ],
    'Marrow comes second': [
      'A passenger was given a marrow at the market, and somebody entered it in a competition, where it came second.',
      'We have seen the marrow that won. It was a cucumber in a coat.',
      'One doesn’t enter to win. One enters to see who doesn’t.',
    ],
    'Pothole has character, says agent': [
      'An estate agent showed a passenger round a pothole, and would not talk about the damp.',
      'Homes are going up in our potholes. Where will we put the holes?',
      'One’s cousin took it for the summer.',
    ],
    'Pigeons clap, leave': [
      'A pigeon gave a speech on a taxi’s bonnet, and when it was over, thousands of pigeons clapped and left.',
      'Nobody checked a single one of that pigeon’s facts.',
      'It was short, and then everybody left. One wept.',
    ],
    'Skip gets ticket, taxi gets away': [
      'An inspector was chasing a taxi, and stopped to give a skip a parking ticket, so the taxi got away.',
      'They picked on the skip because it can’t run. Free the skip!',
      'One does respect a man who can’t pass a skip without a word.',
    ],
    'Taxi filed under T, then C, then V': [
      'An inspector put a whole taxi in his filing cabinet, under T for taxi, then C for cab, then V for vehicle.',
      'How big is this cabinet, and who else is in there?',
      'One is filed under W, and one would not like to be moved.',
    ],
    'Man reads form to passenger': [
      'An inspector had a form for not having the form, and he read all of it out to a passenger, with the notes.',
      'He read out a whole form, and nobody was arrested.',
      'One had an uncle who read aloud. One has never cared for uncles since.',
    ],
    'Inspector fines himself, pays witness': [
      'An inspector found that his own permit had run out in 1908, so he fined himself, and paid a passenger to watch.',
      'He’s been a criminal since 1908, and we’ve only just been told.',
      'An honest man, and he tips. One would have him to lunch.',
    ],
    'Inspector approves taxi by mistake': [
      'An inspector meant to refuse a taxi its permit, used the wrong stamp, and approved it.',
      'One slip of the hand, and there’s a taxi on our roads.',
      'One’s own wedding was much the same. It has lasted forty years.',
    ],
  },
};
