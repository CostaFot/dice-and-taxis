/**
 * What went into every build that players got, newest first. The home screen shows all of it, and the version it's on
 * is whichever one's at the top, so there's nowhere else to change the number. `npm run ship` tags the commit with it.
 *
 * - The middle number goes up when there's something new to do or look at. The last one's for everything else.
 * - `says` is for players, and it's the app talking. See docs/writing.md.
 * - `ticket` and `issue` are for us. Players don't see them.
 */
export interface Change {
  says: string;
  /** Where it came from on the board. */
  ticket?: `COS-${number}`;
  /** Where it came from on GitHub. */
  issue?: number;
}

export interface Release {
  version: `${number}.${number}.${number}`;
  /** The day it went live. */
  date: string;
  changes: readonly Change[];
}

export const RELEASES: readonly [Release, ...Release[]] = [
  {
    version: '0.62.0',
    date: '2026-12-28',
    changes: [
      { says: 'Twelve regulars have a section of their own on the home screen.' },
      { says: 'A new passenger starts with the regulars. Everybody else in Normal City joins at level 8.' },
      { says: 'The regulars have new star ratings, from one to five.' },
      { says: 'CABBY now has terms for you to accept at every stop, and Dr Voss has a coffee habit, which you pay for.' },
      { says: 'Steve writes things up, Tiny apologises and Norman knows a bit less than Norman thought.' },
      { says: 'Kev is slower and cheaper, Keith & Marge are slower, and DJ Handbrake has lost a talent.' },
      { says: 'Four regulars have moved to a different taxi company.' },
    ],
  },
  {
    version: '0.61.5',
    date: '2026-12-28',
    changes: [
      { says: 'Future and Fantasy City give you a bit less time for some appointments.' },
      { says: 'Eldritch City gives you a bit more time in the middle of the day, and a bit less at each end.' },
      { says: 'Normal City sometimes gives you an extra minute for the last appointment.' },
    ],
  },
  {
    version: '0.61.4',
    date: '2026-12-27',
    changes: [
      { says: 'Most one star drivers are a bit better, and Queen of Glades is too.' },
      { says: 'One-Shot Wally loses less after his first roll, and his delays are shorter.' },
    ],
  },
  {
    version: '0.61.3',
    date: '2026-12-27',
    changes: [
      { says: 'On a stop, how it went is now stamped on, and what happened appears underneath.' },
      { says: 'Viola Tantrum’s trimmings are red, so they can be told apart from her car.' },
    ],
  },
  {
    version: '0.61.2',
    date: '2026-12-27',
    changes: [{ says: 'Four and five star drivers charge more. Every appointment pays ƒ10 more.' }],
  },
  {
    version: '0.61.1',
    date: '2026-12-27',
    changes: [{ says: 'On a stop, how likely it is and which way is which are easier to see.' }],
  },
  {
    version: '0.61.0',
    date: '2026-12-27',
    changes: [
      { says: 'The Sci-fi pack has its full eight: One-Shot Wally, The Anthropomorph, Anita Payday and Queen of Glades have joined.' },
      { says: 'When a driver gets round something, or nearly does, a card cuts in with the die they needed.' },
      { says: 'Chances of getting round things are now in sixths, to match the die. A few are a little better or worse.' },
      { says: 'DriverGuy is now Driver Guy.' },
      { says: 'Commander Flockhart has four stars and Una Ware has three.' },
      { says: 'The Sci-fi drivers have some new things to say.' },
      { says: 'Una Ware, Dennis Nobody and Shelley Rightback have been redrawn.' },
      { says: 'The inspector now explains himself properly.' },
    ],
  },
  {
    version: '0.60.2',
    date: '2026-12-27',
    changes: [
      { says: 'The inspector now starts in the city you were in last. Then he moves on, to cities where he’s never caught you first.' },
    ],
  },
  {
    version: '0.60.1',
    date: '2026-12-27',
    changes: [{ says: 'Tidied up behind the scenes.' }],
  },
  {
    version: '0.60.0',
    date: '2026-12-27',
    changes: [
      { says: 'On 30 stops, the sure thing has made way for a second roll.' },
      { says: 'Some of those second rolls cost money or minutes, and give you better dice.' },
      { says: 'A few long shots are less long.' },
    ],
  },
  {
    version: '0.59.1',
    date: '2026-12-27',
    changes: [
      { says: 'Each pack now shows its drivers from fewest stars to most.' },
      { says: 'Dennis Nobody is no longer slow. Things just take him longer to sort out.' },
      { says: 'Gloria Flash is no longer slow either. She stops for photos.' },
    ],
  },
  {
    version: '0.59.0',
    date: '2026-12-27',
    changes: [
      { says: 'The movie pack has eight places now, and they’re all taken.' },
      { says: 'Dennis Nobody is a new driver. He’s a film extra, and he’d love to be noticed.' },
      { says: 'Gloria Flash has joined the movie pack.' },
      { says: 'Dash Sterling and Mr Hush have gained stars. Val Headfirst, Shelley Rightback and Colin have lost one.' },
      { says: 'Most of the movie pack drive and roll differently. Their badges say how.' },
    ],
  },
  {
    version: '0.58.0',
    date: '2026-12-26',
    changes: [
      { says: 'Drivers now have one to five stars. Everybody has been looked at again.' },
      { says: 'Four and five stars turn up less often, and roll better.' },
      { says: 'One and two stars charge a little less.' },
      { says: 'On a driver’s card, their stars are under their picture and their company is after their name.' },
      { says: 'A yellow dot means you’ve never ridden with them. The one you’ve picked has a line round it.' },
      { says: 'Some drivers have moved to another company.' },
      { says: 'Barry Crumb is now Terry Crumb. There was already a Barry.' },
    ],
  },
  {
    version: '0.57.1',
    date: '2026-12-26',
    changes: [
      { says: 'A really good excuse no longer lets you miss one more appointment. It gets you half the pay for one you miss.' },
    ],
  },
  {
    version: '0.57.0',
    date: '2026-12-26',
    changes: [
      { says: 'From day 4 you can choose a short day: one appointment in the morning and one at night.' },
      { says: 'Short days are worth fewer points, and keep their own best scores and chart.' },
      { says: 'The home screen no longer says how many appointments there are until you’ve started the day.' },
    ],
  },
  {
    version: '0.56.2',
    date: '2026-12-26',
    changes: [
      { says: 'Inspector Yesterday comes round about twice as often.' },
      { says: 'He’s harder to lose in a very fast taxi.' },
    ],
  },
  {
    version: '0.56.1',
    date: '2026-12-26',
    changes: [
      { says: 'The movie pack has had new portraits. You can now see where Shelley’s dressing gown stops.' },
      { says: 'Commander Flockhart is in her dress uniform, which you can see.' },
      { says: 'DJ Handbrake, Mr Vesper, Madame Vellum, Agent Morrow and Una Ware have changed into something that shows.' },
      { says: 'Roland Rocket now looks like a champion, and has brought the cup to prove it.' },
      { says: 'Dr Voss and Ms Tanaka are easier to pick out. One is wide awake and the other has a bigger watch.' },
      { says: 'Sister Bernadette has a halo. Evelyn Tide has a porthole.' },
    ],
  },
  {
    version: '0.56.0',
    date: '2026-12-26',
    changes: [
      { says: 'The movie pack is full. Shelley Rightback, Dash Sterling, Colin, Ruby Marquee and Mr Hush are new drivers.' },
      { says: 'Commander Flockhart now has two stars. She charges less, and she’s good in traffic and at finding the way.' },
    ],
  },
  {
    version: '0.55.0',
    date: '2026-12-26',
    changes: [{ says: 'Some drivers come in packs now. The sci-fi pack and the movie pack are on the home screen, under everybody else.' }],
  },
  {
    version: '0.54.0',
    date: '2026-12-26',
    changes: [
      { says: 'There’s a new perk for bad weather, and good weather. It’s a golf umbrella.' },
      { says: 'Future City, Fantasy City and Eldritch City now have a perk each. You’re offered it once the city’s open to you.' },
    ],
  },
  {
    version: '0.53.0',
    date: '2026-12-26',
    changes: [
      { says: 'There’s a new driver: Val Headfirst, a stunt double. She keeps all three dice.' },
      { says: 'Throw over 12 and her car catches fire. The next roll is one die.' },
    ],
  },
  {
    version: '0.52.5',
    date: '2026-12-26',
    changes: [{ says: 'The booking screen no longer moves on a small phone when you tap Clementine.' }],
  },
  {
    version: '0.52.4',
    date: '2026-12-26',
    changes: [{ says: 'Swiping back no longer leaves the game. It closes what’s open, or goes to the home screen.' }],
  },
  {
    version: '0.52.3',
    date: '2026-12-26',
    changes: [{ says: 'The folder on a driver’s card opens their dossier again while you’re booking.' }],
  },
  {
    version: '0.52.2',
    date: '2026-12-26',
    changes: [{ says: 'The words on the buttons under the drivers now keep clear of the edges.' }],
  },
  {
    version: '0.52.1',
    date: '2026-12-26',
    changes: [
      { says: 'Misty Overcast’s sunny spell now adds 3 to a roll. It used to add 2.' },
      { says: 'Misty no longer loses 1 on the roll after a good one. She says that she doesn’t trust it.' },
    ],
  },
  {
    version: '0.52.0',
    date: '2026-12-26',
    changes: [
      { says: 'From level 12, some things that have happened to you can happen again. It’s harder the second time, and going well is worth more.' },
      { says: 'Past level 12, deadlines get a little tighter as you go up.' },
      { says: 'Each city that opens after Normal City gives you a bit less time than the one before it. From level 18 the gap is wider.' },
      { says: 'Each city’s card has stars for how hard it is, and your best day there.' },
    ],
  },
  {
    version: '0.51.2',
    date: '2026-12-26',
    changes: [{ says: 'Drivers now finish their sentences. Their reviews of you say who did what.' }],
  },
  {
    version: '0.51.1',
    date: '2026-12-26',
    changes: [{ says: 'Can’t wait for your results? Tap, and they’re all there at once.' }],
  },
  {
    version: '0.51.0',
    date: '2026-12-26',
    changes: [
      { says: 'The wait for a car that’s a long way off now goes by much faster. You lose the same minutes as before.' },
      { says: 'You can now watch a driver who cancels leave. They don’t hang about.' },
    ],
  },
  {
    version: '0.50.0',
    date: '2026-12-26',
    changes: [
      { says: 'You can now ask Clementine for a wish when a roll has only gone Fine. It becomes Brilliant.' },
      { says: 'A wish is ƒ20, one at a time, and 1 off every roll until you pay. Her card’s a lot shorter.' },
    ],
  },
  {
    version: '0.49.0',
    date: '2026-12-26',
    changes: [
      { says: 'Each taxi company has a colour now, and it’s behind its drivers’ pictures when you’re booking.' },
      { says: 'Tap that emblem to see how many points you’ve got with them.' },
      { says: 'The company that’s made you its favourite is painted all over on the home screen, and your picture wears its jacket.' },
    ],
  },
  {
    version: '0.48.0',
    date: '2026-12-26',
    changes: [{ says: 'On your first day, a card says what you’re here to do, the first time you pick a driver.' }],
  },
  {
    version: '0.47.0',
    date: '2026-12-26',
    changes: [
      { says: 'There’s a chart of your last ten days at the bottom of the home screen. The button next to the day takes you to it.' },
      { says: 'Get 900, 1200, 1500 or 1700 points in one day and you get an extra perk for each. Your best day so far counts.' },
    ],
  },
  {
    version: '0.46.0',
    date: '2026-12-25',
    changes: [{ says: 'Somebody new only has two appointments a day for their first three days, so things open up sooner.', issue: 55 }],
  },
  {
    version: '0.45.2',
    date: '2026-12-25',
    changes: [{ says: 'The driver’s report shows their shadow while you wait for it, and grey bars where the words will be. It used to be empty.', issue: 54 }],
  },
  {
    version: '0.45.1',
    date: '2026-12-25',
    changes: [
      { says: 'Kev’s nan still sorts out his first disaster. After that he drives at normal speed for the rest of the ride.', issue: 56 },
      { says: 'Kev asks for about ƒ5 more than he did.', issue: 56 },
    ],
  },
  {
    version: '0.45.0',
    date: '2026-12-25',
    changes: [
      { says: 'After a ride, what you made is the biggest number on the screen. Then it flies into your purse. If you lost money, it flies out.', ticket: 'COS-668', issue: 53 },
      { says: 'The driver’s report pops up after that, and your stars from them fill in one at a time. Each one goes “tink”.', ticket: 'COS-668', issue: 53 },
    ],
  },
  {
    version: '0.44.1',
    date: '2026-12-25',
    changes: [{ says: 'When something happens on a ride, the driver’s face is next to what they say. It used to be a long white spike.', ticket: 'COS-667', issue: 52 }],
  },
  {
    version: '0.44.0',
    date: '2026-12-25',
    changes: [
      { says: 'A taxi company makes you its favourite if it gave you the most points in the last four days. It used to go by all your points.', ticket: 'COS-657', issue: 3 },
      { says: 'Tap the four days on the home screen to see what each company’s given you so far.', ticket: 'COS-657', issue: 3 },
    ],
  },
  {
    version: '0.43.0',
    date: '2026-12-25',
    changes: [
      { says: 'Your perks on the home screen are small pictures now. Tap one and it says what it does.', ticket: 'COS-658', issue: 3 },
      { says: 'The dots are how many times you can pick it. The filled ones are how many times you have.', ticket: 'COS-658', issue: 3 },
    ],
  },
  {
    version: '0.42.0',
    date: '2026-12-25',
    changes: [
      { says: 'Everything that was switched off is on. The taxis brake, and there’s a “!” just before something happens.', ticket: 'COS-663' },
      { says: 'The more a bad result costs you, the more it shakes. The map looks where you’re going.', ticket: 'COS-663' },
      { says: 'Tap another driver while the first one’s thinking, and they’re next if it’s a no. If you only just make it, it’s in slow motion.', ticket: 'COS-663' },
    ],
  },
  {
    version: '0.41.0',
    date: '2026-12-25',
    changes: [
      { says: 'Arriving with a minute to spare can happen in slow motion. So can being a minute late. It’s switched off, like the others.', ticket: 'COS-663' },
      { says: 'The miss that ends your day can have a moment of silence first.', ticket: 'COS-663' },
    ],
  },
  {
    version: '0.40.0',
    date: '2026-12-25',
    changes: [
      { says: 'You can tap another driver while the first one’s thinking, and they’re next if it’s a no. That’s switched off, like the others.', ticket: 'COS-663' },
      { says: 'Buttons that can’t be used can shake their heads. So is that.', ticket: 'COS-663' },
    ],
  },
  {
    version: '0.39.0',
    date: '2026-12-25',
    changes: [
      { says: 'The map can look where the taxi’s going, and not only at the taxi. That’s switched off too, while somebody tries it.', ticket: 'COS-663' },
    ],
  },
  {
    version: '0.38.0',
    date: '2026-12-25',
    changes: [
      { says: 'Losing eight minutes can shake the taxi harder than losing one. That’s switched off as well, until somebody’s tried it.', ticket: 'COS-663' },
    ],
  },
  {
    version: '0.37.0',
    date: '2026-12-25',
    changes: [
      { says: 'The taxis have learned to brake. It’s switched off for everybody until somebody’s tried it.', ticket: 'COS-663' },
    ],
  },
  {
    version: '0.36.1',
    date: '2026-12-25',
    changes: [
      { says: 'A ride can’t freeze just before the end any more, with NaN:NaN for the time. That started in v0.34.1.', ticket: 'COS-661' },
      { says: 'If your day was stuck like that, open the game again and you’ve arrived, just in time.', ticket: 'COS-661' },
    ],
  },
  {
    version: '0.36.0',
    date: '2026-12-25',
    changes: [
      { says: 'The Daily Detour’s the only front page now. On a day worth remembering, the city’s other two papers comment on its story.', ticket: 'COS-654', issue: 49 },
      { says: 'It says what happened first, in one sentence. Then the two of them get it wrong.', ticket: 'COS-654', issue: 49 },
      { says: 'They’ve got something to say about 321 stories, and never more than two short sentences each.', ticket: 'COS-654', issue: 49 },
      { says: 'How many appointments you kept fits on one line at the end of the day, on narrow phones as well.', ticket: 'COS-654', issue: 49 },
    ],
  },
  {
    version: '0.35.1',
    date: '2026-12-25',
    changes: [
      { says: 'Ten more drivers’ tunes were being drowned out by their own bands. The bands have been asked to think about that.', ticket: 'COS-542', issue: 39 },
      { says: 'You can hear Old Man Flashstep in Future City and Fantasy City now. He’d rather you couldn’t.', ticket: 'COS-542', issue: 39 },
    ],
  },
  {
    version: '0.35.0',
    date: '2026-12-25',
    changes: [
      { says: 'Every four days, a taxi company makes you its favourite. Its drivers do twice as much for you for the next four.', ticket: 'COS-570', issue: 3 },
      { says: 'It’s the company that likes you most. If it’s a tie, you choose.', ticket: 'COS-570', issue: 3 },
      { says: 'On the third day something big is on, and it’s on the way to your first appointment. “Which city?” says what it is.', ticket: 'COS-570', issue: 3 },
      { says: 'The home screen shows which of the four days it is, above the companies. Only days you play count.', ticket: 'COS-570', issue: 3 },
      { says: 'A company’s card is shorter. It has a line for whose ratings move your points, and how far.', ticket: 'COS-570', issue: 3 },
    ],
  },
  {
    version: '0.34.1',
    date: '2026-12-25',
    changes: [
      { says: 'The taxi doesn’t zoom off after an encounter. You get 2.5 seconds or more to see what happened, or what your driver’s become.', ticket: 'COS-655', issue: 50 },
      { says: 'Your time isn’t touched. You arrive on the same minute as before.', ticket: 'COS-655', issue: 50 },
    ],
  },
  {
    version: '0.34.0',
    date: '2026-12-25',
    changes: [
      { says: 'Disaster, Rough, Fine and Brilliant have a colour each. It’s the same one on the dice, in “What happened” and on the cards.', ticket: 'COS-649', issue: 46 },
      { says: '“What happened” is a list now: how it went, what it was, and what it cost you. You were there for the rest.', ticket: 'COS-649', issue: 46 },
      { says: 'The 8 on the dice track is under its line, and it’s an “8+”. From there on, it’s gone well.', ticket: 'COS-647', issue: 44 },
      { says: 'If something costs money and you haven’t got any, we’ve stopped sending you a receipt for ƒ0.', ticket: 'COS-647', issue: 44 },
      { says: 'The cards about gauges have a line for each thing: where it is, what it does, and what moves it.', ticket: 'COS-648', issue: 45 },
      { says: 'Fast drivers say how fast. “A seventh faster” is “Drives 15% faster”.', ticket: 'COS-648', issue: 45 },
      { says: 'A stopwatch with a red line through it means that the clock’s stopped. It’s always in the same corner.', ticket: 'COS-648', issue: 45 },
      { says: 'Seven badges have shorter names, so that they fit when the weather’s got something to add.', ticket: 'COS-649' },
    ],
  },
  {
    version: '0.33.4',
    date: '2026-12-25',
    changes: [
      { says: 'Big Teddy’s got a tune to go with his two chords. Everybody else in it is in a hurry, and he’s spoken to them.', ticket: 'COS-542', issue: 39 },
      { says: 'Tiny Morwenna’s music does ballet now. Only one thing gets knocked over.', ticket: 'COS-542', issue: 39 },
      { says: 'Alex plays the whole tune straight away. When they lose interest, the band finishes it.', ticket: 'COS-542', issue: 39 },
      { says: 'You can hear Gearshift’s tune over the rest of Gearshift. He had the parts for it.', ticket: 'COS-542', issue: 39 },
    ],
  },
  {
    version: '0.33.3',
    date: '2026-12-25',
    changes: [
      { says: 'Drivers you’ve never ridden with turn up more often, until you ride with them.', ticket: 'COS-651', issue: 48 },
      { says: 'Three-star drivers are rarer, most of all in the morning. They also ask for a little less money.', ticket: 'COS-651', issue: 48 },
    ],
  },
  {
    version: '0.33.2',
    date: '2026-12-25',
    changes: [
      { says: 'The home screen has a different line about today’s 5 appointments every day. It blames you for most of them.', ticket: 'COS-650', issue: 47 },
      { says: 'During the day it says how it’s going, like “2 down, 3 to go”.', ticket: 'COS-650', issue: 47 },
    ],
  },
  {
    version: '0.33.1',
    date: '2026-12-25',
    changes: [
      { says: 'The music’s louder, and it doesn’t get out of the way of encounters any more. Encounters have been informed.', ticket: 'COS-652', issue: 39 },
      { says: 'Your driver’s tune carries on over the results, until you press “Next appointment”.', ticket: 'COS-652', issue: 39 },
      { says: 'Gearshift’s tune starts with the good part. He’s checked it.', ticket: 'COS-542', issue: 39 },
      { says: 'Viola still stops in the middle of her tune, but not for as long. She had more to say.', ticket: 'COS-542', issue: 39 },
    ],
  },
  {
    version: '0.33.0',
    date: '2026-12-25',
    changes: [
      { says: 'Every driver works for a taxi company: Crown & Co., Velocity Unlimited or The Dragonback Guild.', ticket: 'COS-567', issue: 3 },
      { says: 'When a driver gives you 4 or 5 stars, their company likes you more. Its rival likes you a little less.', ticket: 'COS-567', issue: 3 },
      { says: 'Once a company likes you enough, its drivers cost ƒ5 less, get there quicker or give you 1 more on the first roll.', ticket: 'COS-567', issue: 3 },
      { says: 'You meet all three after your third day, or after your next one if you’ve had more. Then they’re on the home screen.', ticket: 'COS-567', issue: 3 },
      { says: 'When you’re booking, the emblem on a driver’s picture is their company’s. Tap it for the name.', ticket: 'COS-567', issue: 3 },
    ],
  },
  {
    version: '0.32.2',
    date: '2026-12-25',
    changes: [
      { says: 'The taxi slows down on the map where the road’s slow, and makes it up where it isn’t. You arrive when you always did.', ticket: 'COS-548' },
    ],
  },
  {
    version: '0.32.1',
    date: '2026-12-25',
    changes: [
      { says: '“Which city?” opens as soon as you tap. The houses used to be built while you waited. Now they’re built before you ask.', ticket: 'COS-623' },
    ],
  },
  {
    version: '0.32.0',
    date: '2026-12-25',
    changes: [
      { says: 'Eldritch City has four more drivers, which makes six. They’ve all been told about the tide.', ticket: 'COS-621', issue: 11 },
      { says: 'Professor Gillworthy’s writing a book about people. You’re in it, so you get paid at every stop.', ticket: 'COS-621', issue: 11 },
      { says: 'Agent Morrow looks into the impossible. A lot of it never reaches you, and she puts it down as the wind.', ticket: 'COS-621', issue: 11 },
      { says: 'Madame Vellum’s magic always works. There’s always one condition, and it’s in the terms.', ticket: 'COS-621', issue: 11 },
      { says: 'Reverend Tuesday’s bringing the moon down for an afternoon. There’s a raffle.', ticket: 'COS-621', issue: 11 },
      { says: 'In Eldritch City, you look behind you now and again. It’s nothing.', ticket: 'COS-621', issue: 11 },
    ],
  },
  {
    version: '0.31.0',
    date: '2026-12-25',
    changes: [
      { says: 'When you lose Inspector Yesterday, you can see him stop and get left behind. What he’s stopped for is up to him.', ticket: 'COS-637', issue: 40 },
      { says: 'The red strip turns green once you’ve lost him, and says so until you get out.', ticket: 'COS-637', issue: 40 },
      { says: 'If you lose him, he’s in another city the next day. “Which city?” says which. You can go there, or he’ll give up.', ticket: 'COS-637', issue: 40 },
      { says: 'He only follows your third or fourth journey now. The second could be over before he’d found first gear.', ticket: 'COS-637', issue: 40 },
      { says: 'You’re only introduced under “Villains” once he’s caught you. Until then, it’s his shadow and “You got away”.', ticket: 'COS-637', issue: 40 },
    ],
  },
  {
    version: '0.30.0',
    date: '2026-12-25',
    changes: [
      { says: 'Dossiers have a sound test. It plays a driver’s music from the first note to the last, and says who’s in the band.', ticket: 'COS-642', issue: 39 },
      { says: 'There’s a different band for every city. You get each one by being driven there, and the rest say what’s missing.', ticket: 'COS-642', issue: 39 },
      { says: 'It plays with the sound off too, because you pressed play.', ticket: 'COS-642', issue: 39 },
    ],
  },
  {
    version: '0.29.0',
    date: '2026-12-25',
    changes: [
      { says: 'Dossiers show where somebody drives with the cities’ emblems. They used to say it in words, and only for eight of them.', ticket: 'COS-635', issue: 38 },
      { says: 'Tap an emblem and it says which city it is. With a mouse, you only have to point.', ticket: 'COS-635', issue: 38 },
      { says: 'Drivers who only work in one city have its emblem by their name, in colour. It used to be a very small stamp.', ticket: 'COS-635', issue: 38 },
      { says: 'Open a driver’s dossier from the home screen, and arrows on both sides take you to the next one. You can swipe too.', ticket: 'COS-639', issue: 42 },
    ],
  },
  {
    version: '0.28.1',
    date: '2026-12-25',
    changes: [
      { says: 'Fog drifts smoothly in Firefox on a phone. It used to catch on things.', ticket: 'COS-631' },
      { says: 'The end of a ride doesn’t stutter in Firefox on a phone. It wasn’t the driver.', ticket: 'COS-632' },
      { says: 'The cathedral’s gift shop has a shorter address. It still sinks.', ticket: 'COS-624', issue: 37 },
    ],
  },
  {
    version: '0.28.0',
    date: '2026-12-25',
    changes: [
      { says: 'You start in Normal City with 46 drivers. 12 more can turn up from level 4, and the other cities open at 5, 6 and 7.', ticket: 'COS-628', issue: 37 },
      { says: 'If you’d played before this version, you keep all four cities and every driver.', ticket: 'COS-628', issue: 37 },
      { says: 'A day with anything new in it ends with a page of cards. Tap one to turn it over. If you don’t, they turn over by themselves.', ticket: 'COS-628', issue: 37 },
      { says: 'The clock waits for you on the first booking of the day, until you tap a driver. The rest of the day doesn’t.', ticket: 'COS-628', issue: 37 },
      { says: 'Every city has an emblem: a cone, a chip, a castle or an octopus. They’re next to the names when you pick one.', ticket: 'COS-628', issue: 38 },
    ],
  },
  {
    version: '0.27.0',
    date: '2026-12-25',
    changes: [
      { says: 'Lyra and Viola sing you the whole song when a ride’s gone well. It’s twelve seconds long, and it has an ending.', ticket: 'COS-641', issue: 39 },
      { says: 'Both of them now sing in the middle of sentences. They’ve been asked if they could finish the sentence first.', ticket: 'COS-641', issue: 39 },
      { says: 'Both of them have a second way of saying goodbye.', ticket: 'COS-641', issue: 39 },
    ],
  },
  {
    version: '0.26.0',
    date: '2026-12-25',
    changes: [
      { says: 'The day starts with a button that says “Start day 1”. It starts day 1.', ticket: 'COS-624', issue: 37 },
      { says: 'Your five appointments are five stamps, and they’re the same five on every screen.', ticket: 'COS-624', issue: 37 },
      { says: 'An appointment says when to be there and what it pays. Tap the time to see how long the rest takes.', ticket: 'COS-624', issue: 37 },
      { says: 'Whatever’s going on in the city is one line, with a + or a −. Tap it for the whole story.', ticket: 'COS-624', issue: 37 },
      { says: 'How long the ride takes is on the map, on the road it’s about.', ticket: 'COS-624', issue: 37 },
      { says: 'In the car it says where you’re going, by when, and how early that’s going to be.', ticket: 'COS-624', issue: 37 },
      { says: 'When something happens, how early or late you are hangs under the clock while you choose.', ticket: 'COS-624', issue: 43 },
      { says: 'The end of a journey starts with what happened, in the order it happened.', ticket: 'COS-624', issue: 37 },
      { says: 'Drivers you haven’t met wait behind a button on the home screen. They don’t mind.', ticket: 'COS-624', issue: 37 },
    ],
  },
  {
    version: '0.25.2',
    date: '2026-12-25',
    changes: [
      { says: 'The headlines in all eight papers say who did what. The stories are still underneath, for anybody who wants more.', ticket: 'COS-638', issue: 41 },
    ],
  },
  {
    version: '0.25.1',
    date: '2026-12-25',
    changes: [
      { says: 'Una Ware has thought about it some more. Most of what she says is new, or has got a second half.', ticket: 'COS-629', issue: 34 },
      { says: 'Sergeant Mariner has shut his helmet. It’s got red eyes now, and he announces things through the pipes.', ticket: 'COS-633', issue: 34 },
    ],
  },
  {
    version: '0.25.0',
    date: '2026-12-25',
    changes: [
      { says: 'Drivers introduce themselves one at a time. There was a lot of talking at that kerb.', ticket: 'COS-624', issue: 37 },
      { says: 'New faces, Sob story and the others say what they do, in three words.', ticket: 'COS-624', issue: 37 },
      { says: 'An empty place in the list says that somebody else is coming, and how long they’ll be.', ticket: 'COS-624', issue: 37 },
      { says: 'What a driver says in an encounter comes out of the mirror, where they are.', ticket: 'COS-624', issue: 37 },
      { says: 'It says “What do you do?” above the choices, next to a picture of who’s being asked. It’s you.', ticket: 'COS-624', issue: 37 },
      { says: 'The dice track shows where the 8 is. An 8 or more goes well, and always has.', ticket: 'COS-624', issue: 37 },
      { says: 'The dice on the mirror swing when you swipe them. This doesn’t affect anything.', ticket: 'COS-624', issue: 37 },
    ],
  },
  {
    version: '0.24.0',
    date: '2026-12-25',
    changes: [
      { says: 'Every button now has a thick edge and goes down when you press it. Nothing else does.', ticket: 'COS-624', issue: 37 },
      { says: 'New faces, Sob story and Check look like buttons. They always were.', ticket: 'COS-624', issue: 37 },
      { says: 'An empty place in the list of drivers doesn’t look like one. There’s nobody there to press.', ticket: 'COS-624', issue: 37 },
    ],
  },
  {
    version: '0.23.1',
    date: '2026-12-25',
    changes: [
      { says: 'Tattie and Misty start the day one donation short of the goal. Tattie’s mum sent the first two.', ticket: 'COS-625', issue: 17 },
      { says: 'Misty gets a donation whenever a stop goes badly. It used to be only when there were dice in it.', ticket: 'COS-625', issue: 17 },
      { says: 'The card about their donations no longer says that they help with every roll. It’s one roll.', ticket: 'COS-626', issue: 17 },
      { says: 'Commander Flockhart’s fare stays on the screen when it’s over ƒ100. It used to go off the side.', ticket: 'COS-614', issue: 34 },
      { says: 'You can’t pay for a sandwich when Barry’s full, or for sea water when the tide’s in. The button says so.', ticket: 'COS-627' },
    ],
  },
  {
    version: '0.23.0',
    date: '2026-12-24',
    changes: [
      { says: 'Four new drivers, from space or somewhere like it. They work in every city, and each has an encounter and a tune.', ticket: 'COS-612', issue: 34 },
      { says: 'Sergeant Mariner announces whatever’s just happened. It’s in capitals. It’s all in capitals.', ticket: 'COS-612', issue: 34 },
      { says: 'DriverGuy’s never said a word. What he does is in italics, and what you can hear is his armour.', ticket: 'COS-613', issue: 34 },
      { says: 'Commander Flockhart counts her passengers at every stop. There’s one of you.', ticket: 'COS-614', issue: 34 },
      { says: 'Una Ware’s an android in very large sunglasses. She’d rather not discuss it.', ticket: 'COS-615', issue: 34 },
    ],
  },
  {
    version: '0.22.0',
    date: '2026-12-24',
    changes: [
      { says: 'Two new drivers stream their rides. Tattie Jackett’s pleased to see you. Misty Overcast thinks that it’ll rain.', ticket: 'COS-586', issue: 17 },
      { says: 'The people watching send donations: to Tattie when it goes well, and to Misty when it doesn’t. Enough of them help the next roll.', ticket: 'COS-586', issue: 17 },
      { says: 'Two more sing. Lyra Limelight and Viola Tantrum do a bit of a song after two good stops, and now and then it’s a duet.', ticket: 'COS-587', issue: 17 },
      { says: 'The edge of the screen glows while they sing. To turn it off, tap the button next to the one for the music.', ticket: 'COS-588', issue: 17 },
    ],
  },
  {
    version: '0.21.0',
    date: '2026-12-24',
    changes: [
      { says: 'Some days, one city on “Which city?” is marked “Unusual activity detected”. It may be nothing.', ticket: 'COS-606', issue: 31 },
      { says: 'Inspector Yesterday only works in one city at a time now. You can go to a different one.', ticket: 'COS-606', issue: 31 },
    ],
  },
  {
    version: '0.20.0',
    date: '2026-12-24',
    changes: [
      { says: 'There’s a fourth city, Eldritch City. It’s been there for seven hundred years, and nobody had mentioned it.', ticket: 'COS-575', issue: 11 },
      { says: 'Two drivers only work there. Evelyn Tide changes when the tide comes in, and Mr Gloopkins does exactly what he’s told.', ticket: 'COS-575', issue: 11 },
      { says: 'It’s got streets that fold, rain that goes up, and fog with an appointment. You’re still expected on time.', ticket: 'COS-575', issue: 11 },
      { says: 'One of its papers is The Drowned Herald. The other’s The Rational Observer, which thinks that it’s the pipes.', ticket: 'COS-575', issue: 11 },
      { says: 'Every driver’s got a version of their tune for it. They’re the same tunes, and they’ve been in the water.', ticket: 'COS-575', issue: 11 },
      { says: 'Inspector Yesterday works there as well. He goes by diving bell.', ticket: 'COS-575', issue: 11 },
      { says: 'Fog’s less work for your phone now. It’s just as thick.', ticket: 'COS-575' },
    ],
  },
  {
    version: '0.19.1',
    date: '2026-12-24',
    changes: [
      { says: 'Drivers don’t say the same thing twice on one ride any more. Most of them hadn’t noticed they did.', ticket: 'COS-617' },
      { says: 'A few more lines that took two readings now take one: suitcases, wheelbarrows, a hamster and a door.', ticket: 'COS-603', issue: 29 },
    ],
  },
  {
    version: '0.19.0',
    date: '2026-12-24',
    changes: [
      { says: 'Three people can play on one phone now, and each has their own progress. Yours is the first.', ticket: 'COS-618', issue: 35 },
      { says: '“Start from scratch” has gone. To start again, tap “Switch passenger” by your photo.', ticket: 'COS-618', issue: 35 },
      { says: 'You can delete a passenger, and undo it until somebody new takes their place.', ticket: 'COS-618', issue: 35 },
    ],
  },
  {
    version: '0.18.4',
    date: '2026-12-24',
    changes: [{ says: 'Grit’s called Ruts now. He hasn’t said why, and nobody’s asked twice.', ticket: 'COS-619', issue: 36 }],
  },
  {
    version: '0.18.3',
    date: '2026-12-24',
    changes: [{ says: 'The taxi waits at Grit’s red light until it changes, and so does the clock. His drums are louder in Fantasy City.', ticket: 'COS-616', issue: 20 }],
  },
  {
    version: '0.18.2',
    date: '2026-12-24',
    changes: [
      { says: 'What happens on the way makes sense the first time you read it. It’s still not good news.', ticket: 'COS-603', issue: 29 },
      { says: 'Your drivers’ other lines are easier to follow. The drivers aren’t.', ticket: 'COS-603', issue: 29 },
      { says: 'So are skills, perks, appointments and what’s going on in the city.', ticket: 'COS-603', issue: 29 },
    ],
  },
  {
    version: '0.18.1',
    date: '2026-12-24',
    changes: [
      { says: 'You can now see the empty squares on a driver’s gauge. There were always that many.', ticket: 'COS-609', issue: 33 },
      { says: 'Hexa now starts every ride halfway to a sulk, and gets there after one stop. A deal or an ear rub still puts it right.', ticket: 'COS-610', issue: 33 },
    ],
  },
  {
    version: '0.18.0',
    date: '2026-12-24',
    changes: [
      { says: 'Drivers talk in plain type now, in quote marks. They used to all have the same handwriting, which was suspicious.', ticket: 'COS-593', issue: 21 },
      { says: 'Pablo still does everything by hand.', ticket: 'COS-593', issue: 21 },
      { says: 'Whatever a driver’s been hiding has the same purple label everywhere.', ticket: 'COS-593', issue: 21 },
    ],
  },
  {
    version: '0.17.1',
    date: '2026-12-24',
    changes: [
      { says: 'The dice hanging in the taxi bounce when you tap them as well. Not while they’re rolling. They’re concentrating.', ticket: 'COS-611', issue: 32 },
      { says: 'Tapping the dice no longer flashes a blue box over them on some phones.', ticket: 'COS-611', issue: 32 },
    ],
  },
  {
    version: '0.17.0',
    date: '2026-12-24',
    changes: [{ says: 'Drums join in with Grit’s music while the lights are red. They leave when the lights do.', ticket: 'COS-608', issue: 20 }],
  },
  {
    version: '0.16.0',
    date: '2026-12-24',
    changes: [{ says: 'Tap the dice under the sign and they bounce. It isn’t a roll, so don’t read anything into it.', ticket: 'COS-607', issue: 32 }],
  },
  {
    version: '0.15.0',
    date: '2026-12-24',
    changes: [
      { says: 'Finish a day and there’s a fanfare, and then a march to read the paper to. It’s the hold music, but it’s won something.', ticket: 'COS-605', issue: 27 },
      { says: 'If you missed one or two, it’s the same band and they’re tired.', ticket: 'COS-605', issue: 27 },
    ],
  },
  {
    version: '0.14.0',
    date: '2026-12-24',
    changes: [
      { says: 'The first time Grit’s livid on a ride, the city goes dark and something red comes up over it. Look twice.', ticket: 'COS-594', issue: 20 },
    ],
  },
  {
    version: '0.13.1',
    date: '2026-12-24',
    changes: [
      { says: 'What the drivers say to you is easier to follow. Whether to answer is still up to you.', ticket: 'COS-603', issue: 29 },
    ],
  },
  {
    version: '0.13.0',
    date: '2026-12-24',
    changes: [
      { says: 'The drivers on the home screen show how well you know them, in three steps along the bottom of their picture.', ticket: 'COS-604', issue: 30 },
      { says: 'Once there’s nothing left to find out about somebody, they get a gold frame. They haven’t asked for one.', ticket: 'COS-604', issue: 30 },
      { says: 'Tap a question mark to see where that driver could be. If it’s only one city, that city’s mark is on it.', ticket: 'COS-604', issue: 30 },
    ],
  },
  {
    version: '0.12.1',
    date: '2026-12-24',
    changes: [
      { says: 'What the drivers say about each other is easier to follow. They still mean every word of it.', ticket: 'COS-603', issue: 29 },
    ],
  },
  {
    version: '0.12.0',
    date: '2026-12-24',
    changes: [
      { says: 'Drivers you’ve never ridden with say “New” when you’re choosing one. It wears off after one journey.', ticket: 'COS-592', issue: 19 },
      { says: 'Some drivers only work in one city. They now have a small mark for it by their name, and their dossier says which city it is.', ticket: 'COS-592', issue: 19 },
    ],
  },
  {
    version: '0.11.0',
    date: '2026-12-24',
    changes: [
      { says: 'The inspector has a tune now. It gets louder as he gets closer, and it’s the same backwards as forwards.', ticket: 'COS-597', issue: 25 },
      { says: 'Your driver’s own music carries on until he stops you, and comes back once he’s finished.', ticket: 'COS-597', issue: 25 },
    ],
  },
  {
    version: '0.10.0',
    date: '2026-12-24',
    changes: [
      { says: 'The home screen says which day it is, at the top, where you’d look for it.', ticket: 'COS-599', issue: 3 },
      { says: 'Your perks are sorted into permanent bonuses, abilities and special perks. They all still do what they did.', ticket: 'COS-600', issue: 26 },
    ],
  },
  {
    version: '0.9.0',
    date: '2026-12-24',
    changes: [
      { says: 'When a driver turns into something, you see it happen. It comes after you’ve read how it went.', ticket: 'COS-584', issue: 15 },
      { says: 'They’re still like that on the results, if they still are. If they’ve changed back, the driver report mentions it.', ticket: 'COS-584', issue: 15 },
    ],
  },
  {
    version: '0.8.3',
    date: '2026-12-24',
    changes: [
      { says: 'Drivers keep the tops of their heads during a ride. So do their hats, helmets and hair.', ticket: 'COS-598', issue: 24 },
      { says: 'Clicking a driver in their file no longer highlights everything they’ve said.', ticket: 'COS-602', issue: 28 },
      { says: '“Hiding something” has stopped hiding the bottom of the line above it.', ticket: 'COS-598' },
    ],
  },
  {
    version: '0.8.2',
    date: '2026-12-24',
    changes: [
      { says: 'Every driver’s file has been read again, slowly, and is easier to follow. They’re exactly as odd as they were.', ticket: 'COS-603', issue: 29 },
    ],
  },
  {
    version: '0.8.1',
    date: '2026-12-24',
    changes: [
      { says: 'When an inspector’s after you, there’s now a red warning while you choose a driver.', ticket: 'COS-596', issue: 25 },
    ],
  },
  {
    version: '0.8.0',
    date: '2026-12-24',
    changes: [
      { says: 'Tap your photo during the day and you’ll do something about it. You won’t say anything. That’s being polite.', ticket: 'COS-589', issue: 16 },
      { says: 'Tap the map and the city notices. It changes nothing, and you’re welcome to keep going.', ticket: 'COS-589', issue: 16 },
    ],
  },
  {
    version: '0.7.0',
    date: '2026-12-24',
    changes: [
      { says: 'Tap a badge under a driver’s name to see exactly what it does. It doesn’t book them.', ticket: 'COS-582', issue: 14 },
      { says: 'The clock stops while you’re reading a card. Take as long as you like.', ticket: 'COS-582', issue: 14 },
      { says: 'A driver’s gauge explains itself the first time you meet it, and then never brings it up again.', ticket: 'COS-582', issue: 14 },
      { says: 'Clementine’s card now has a table of what one, two and three wishes cost you. It doesn’t get better.', ticket: 'COS-582', issue: 14 },
      { says: 'Tapping outside a card closes it, and no longer presses whatever was behind it.', ticket: 'COS-582', issue: 14 },
    ],
  },
  {
    version: '0.6.2',
    date: '2026-12-24',
    changes: [
      { says: 'Both papers in every city have been rewritten, so a story makes sense the first time.', ticket: 'COS-581', issue: 13 },
      { says: 'Nobody in the papers is shouting. The Red Light is still allowed one exclamation mark at a time.', ticket: 'COS-581', issue: 13 },
    ],
  },
  {
    version: '0.6.1',
    date: '2026-12-24',
    changes: [
      { says: 'The map’s in the right place as soon as a screen opens. It used to slide there, which was hard work for some phones.', ticket: 'COS-578', issue: 1 },
    ],
  },
  {
    version: '0.6.0',
    date: '2026-12-24',
    changes: [
      { says: 'What a driver made of you is all in one driver report, with one picture of them and anything new about them.', ticket: 'COS-583', issue: 12 },
      { says: 'Stars can be counted at any time of day. The ones you didn’t get are hollow.', ticket: 'COS-583', issue: 12 },
      { says: 'Zip now stops for shoes. He’d like it known that he isn’t collecting them. He’s rescuing them.', ticket: 'COS-583', issue: 12 },
    ],
  },
  {
    version: '0.5.3',
    date: '2026-12-24',
    changes: [
      { says: 'In Future City, the part of your route that’s behind you now ends at the taxi.', ticket: 'COS-590', issue: 18 },
    ],
  },
  {
    version: '0.5.2',
    date: '2026-12-24',
    changes: [
      { says: 'On a small phone, nobody has to scroll to see how it went with the inspector.', ticket: 'COS-580' },
      { says: 'In Firefox, the map’s old pictures no longer pile up while you play.', ticket: 'COS-577', issue: 1 },
      { says: 'The sound shouldn’t have tiny gaps in it on a phone any more.', ticket: 'COS-585' },
    ],
  },
  {
    version: '0.5.1',
    date: '2026-12-24',
    changes: [
      { says: 'If your phone’s on its side, the game asks you to turn it back, and stops the clock until you do.', ticket: 'COS-579' },
    ],
  },
  {
    version: '0.5.0',
    date: '2026-12-24',
    changes: [
      { says: 'Drivers now talk to you as well as about each other. You don’t have to answer.', ticket: 'COS-535', issue: 8 },
      { says: 'They’ve noticed the weather, the time and what you just decided. Some of them have views.', ticket: 'COS-535', issue: 8 },
      { says: 'All 54 drivers have been checked, and each of them is still the same person.', ticket: 'COS-572', issue: 10 },
      { says: 'Keith & Marge are now counted as two people.' },
    ],
  },
  {
    version: '0.4.0',
    date: '2026-12-24',
    changes: [
      { says: 'A new perk, Keep the meter running. Pay ƒ10 when a ride’s over and that driver’s on your next list.', ticket: 'COS-563', issue: 1 },
    ],
  },
  {
    version: '0.3.2',
    date: '2026-12-24',
    changes: [
      { says: 'The start of a ride is smoother, most of all in Firefox.', ticket: 'COS-573', issue: 1 },
      { says: 'Your route goes under the names on the map, so you can read where you are.', ticket: 'COS-574' },
    ],
  },
  {
    version: '0.3.1',
    date: '2026-12-24',
    changes: [
      { says: 'Drivers you know everything about have a tick on the home screen. There’s a count, for anybody who’s counting.', ticket: 'COS-566', issue: 2 },
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-24',
    changes: [
      { says: 'An inspector would like a word about your permit. He’s different in each city, and a fast taxi might lose him.', ticket: 'COS-571', issue: 6 },
      { says: 'The home screen has a place for villains. It’s empty until you’ve met one.', ticket: 'COS-571', issue: 6 },
      { says: 'Three new perks, for anybody he’s already met.', ticket: 'COS-571', issue: 6 },
    ],
  },
  {
    version: '0.2.5',
    date: '2026-12-24',
    changes: [
      { says: 'The third story in the two papers is only a headline now, and every headline’s been written to stand up by itself.', ticket: 'COS-560', issue: 1 },
    ],
  },
  {
    version: '0.2.4',
    date: '2026-12-24',
    changes: [
      { says: 'The map moves more smoothly during a ride, most of all in Firefox.', ticket: 'COS-568', issue: 1 },
    ],
  },
  {
    version: '0.2.3',
    date: '2026-12-24',
    changes: [
      { says: 'After a journey, what the driver thought of you comes before the receipt.', ticket: 'COS-558', issue: 1 },
      { says: 'Landmarks are pointed out more quietly, and never while something’s happening.', ticket: 'COS-562', issue: 1 },
    ],
  },
  {
    version: '0.2.2',
    date: '2026-12-24',
    changes: [
      { says: 'A driver who’s hiding something says “Hidden” next to their traits. The question mark looked like something to press.', ticket: 'COS-557', issue: 1 },
    ],
  },
  {
    version: '0.2.1',
    date: '2026-12-24',
    changes: [
      { says: 'Three drivers go by another name. Miss Behave is Carrie Mehome, Madoria is Clementine Wishwell and Pompom is Dollop.', ticket: 'COS-559', issue: 1 },
      { says: 'So do three more. Rex Rocket is Roland Rocket, The Blur is The Smudge and Don Vito is Don Meteretti. They all remember you.', ticket: 'COS-559', issue: 1 },
      { says: 'Barry Burst’s hair comes in mint, strawberry and vanilla.', ticket: 'COS-559', issue: 1 },
      { says: 'Gearshift, Zip and Momentum Bird have each got something new to say. Xandria is a duchess, and Voltage has a new suit.', ticket: 'COS-559', issue: 1 },
      { says: 'Keith and Marge have more to say to each other. Some of it is nice.', ticket: 'COS-561', issue: 1 },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-12-24',
    changes: [
      { says: 'Every version has a number, and this list says what’s in it.', ticket: 'COS-564', issue: 1 },
      { says: 'Drivers who’ve just been on offer give somebody else a turn. It carries on from one day to the next.', ticket: 'COS-556', issue: 1 },
    ],
  },
  {
    version: '0.1.2',
    date: '2026-12-24',
    changes: [
      { says: 'What a driver’s stars do to the dice is called “Driver skill”. It used to say “−1 1 star”.', ticket: 'COS-553', issue: 5 },
      { says: 'Pompom’s hunger has a number on it, and a warning where the starving starts. So has everybody’s gauge.', ticket: 'COS-554', issue: 4 },
      { says: '“Hope for the best” says what the best is, and the worst.', ticket: 'COS-555', issue: 1 },
    ],
  },
  {
    version: '0.1.1',
    date: '2026-12-24',
    changes: [
      { says: 'The music’s louder. Everything else is as loud as it was.', ticket: 'COS-551', issue: 2 },
      { says: 'The music carries on while you look at drivers, and one tune waits for a good moment to take over from another.', ticket: 'COS-552', issue: 2 },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-12-24',
    changes: [{ says: 'The first one with a number. It has three cities, 54 drivers and a theme tune for each of them.' }],
  },
];

export const { version: VERSION } = RELEASES[0];
