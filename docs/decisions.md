# Decisions

What was settled after the [brief](brief.md), and why. The brief still holds for everything
not mentioned here. Balance numbers live in `src/game/tuning.ts`, not in this file.

## Agreed with Costa, 23 December 2026

| Question | Decision |
| --- | --- |
| Platform | Web app, phone first, portrait |
| Stack | TypeScript, React, Vite, an SVG map. No game engine and no 3D: it has to pass for a real taxi app |
| Hosting | Railway |
| Clock during encounters | Frozen while the player reads. The outcome then adds or removes minutes |
| Missing a deadline | You survive one miss. The second ends the run, and so does running out of money. Nothing changes that |
| Income | Every appointment pays, but only if you arrive on time, unless you've got a really good excuse |
| Setting | Meterborough, a made-up city. The currency is the florin (ƒ) |
| Tone | Crime, minor injuries and swearing are fine. No real people, and nothing that punches down |
| Art | SVG drawn in code for the prototype. An illustrator or AI art is a later question, once the game is fun |
| Audience | A free public web game, shared by link, with runs of about 10 minutes |
| Accounts | None. Progress is saved on the phone |

The city-state edition of the brief arrived the same day, partway through the build. It adds
districts and city conditions and changes nothing above.

## The name

It's **Get in the Fkin Taxi**, picked by Costa on 24 December 2026 and spelled the way Costa typed it.
It was Dice & Taxis until then. The brief for it was irreverent, and not mediocre.

- **Nothing under the sign changed.** The app is as polite as it ever was, which is the joke.
- **Under the icon on a phone it's “Fkin Taxi”,** because phones cut the whole name short.
- **The sign is two lines tall.** The dice used to hang from the ampersand, and now they hang from the strip.

## Versions

- **Every build has a number, a tag and a few lines about it,** from 24 December 2026. Costa wants to know what
  went in and when, and his brother wants to know which one he's testing. [AGENTS.md](../AGENTS.md) says how.
- **The number's on the home screen without opening anything,** and pressing it opens the change log. It's the app
  talking, so where each change came from is in the file and not on the screen.
- **The first four were numbered afterwards.** 0.1.0 is everything before Costa's brother started sending notes.

## What's funny

From Costa's notes on the comedy, 24 December 2026. How it's done is in [writing.md](writing.md), and who
everybody is is in [cast.md](cast.md).

- **The person comes first and the joke second.** Every driver has a way of being funny that's theirs. They
  aren't all sarcastic, and not every line has to be a joke.
- **It goes for all of it:** what drivers say to you, about each other, about what's just happened, and in
  their reviews.
- **Nobody's body, face, age or skin is a joke,** and neither is where they're from, what they believe or who
  they love. What you've chosen to wear can get a kind word.
- **Dark is fine** when it's about vanity, hypocrisy, forms and terrible ideas. It isn't when it's about
  somebody having a hard time.
- **A good line stays.** Fewer and better beats more.

## What they say about each other

From Costa's brief on gossip, 24 December 2026.

- **It's in the bubble they already talk in,** on about one ride in three, in place of what they'd have said
  as they set off. It waits for a stretch of road that's long enough to read it on.
- **It never changes anything.** Nobody's fare, dice or stars depend on it, there's nothing to answer and
  nothing keeps score. A day goes the same way with it as it would have without.
- **Names are in the colour of that driver's car,** in heavier type with a line round them, so they stand out
  without the colour as well.
- **Everybody has an opinion and sticks to it.** Two of them can tell the same story differently. Nobody's
  everybody's favourite, and nobody's the one they all pick on.
- **It's never about the passenger,** and it can't say that something's happened today when it might not have.
  The weather's the exception, because it asks first.
- **It can hint at what somebody's hiding.** It can't say it.
- **You hear all of somebody's lines before any of them comes round again.** They're remembered in the same
  list as the encounters.

## What they say to you

From MikeFot's brief in issue 8, 24 December 2026.

- **It's the same bubble, and it's only a remark.** There's no answer to give, no score, and nothing in the save but
  which lines you've heard, which are in the same list as the gossip.
- **There are four kinds:** to you, about something you've just decided, about what's going on, and about nothing
  much. Everybody has some of each.
- **It's about one ride in three, once at most.** It's never on a ride that had gossip in it, and never while an
  inspector's after you. It waits until there's time to read it.
- **Something that's only true now comes first:** the weather, being late, somebody else having left you behind.
  What they've never said to you comes before what they have.
- **It only knows what's really happened.** A line about a choice goes by the kind of option it was and never by
  its words, so changing an option can't break one. When nobody chose anything, nobody says anything about it.
- **It has dice of its own,** like gossip. A day goes exactly the way it would have without.
- **Nothing about what you're wearing.** The rules don't know what you look like, and it isn't worth telling them.

## What they say at a stop

Chosen by Claude, 24 December 2026. More than half of the rides with two stops or more had the driver say the same
thing twice, because everybody had one line for anything they'd nothing in particular to say about.

- **Nobody says the same thing twice on one ride,** until they've said everything they've got. Then it's the oldest first.
- **What fits best still comes first:** a line for this encounter, then one for this kind of thing, then one for anything.
  If they've said it already on this ride it's the next one down.
- **Everybody has four for anything, or more.** Out of those it's one you've never heard, or else the one you heard
  longest ago, and it's remembered from day to day in the same list as the gossip.
- **What they say afterwards isn't repeated either,** for as long as there's another.
- **It has dice of its own,** like gossip. A day goes exactly the way it would have without.

## Where this departs from the brief

- **The clock stops during encounters.** The brief has one deadline that never stops. It
  still runs through waiting, comparing, bidding, pickup and driving, but reading a joke
  against a timer kills the joke.
- **The player throws the dice.** The brief has them roll automatically. When there's nothing
  to decide they still wait for a tap on "Hope for the best", because people read at
  different speeds and a joke needs all of it read.
- **Hidden traits.** Each driver shows one or two traits and hides one. A hidden trait is
  learned by riding with the driver or using Background check, and stays learned between
  runs. The brief asks for a fixed cast and for an ability that reveals a trait; this makes
  knowing the cast part of the progression.
- **A breakdown can end a ride early.** You're put out where the car stopped and book again
  against the same deadline.
- **Encounters it hasn't shown you come up first.** After that, the one you had longest ago. A
  joke is only new once, and with 33 of them most are repeats by the third day. More are on
  the board.

## Three passengers

From issue 35, 24 December 2026. MikeFot found it too easy to lose everything: “Start from scratch” and then “Forget
it”, and that was that.

- **There's room for three on one phone,** each with their own photo, level, perks, drivers and day in progress. Whatever
  somebody had before is the first one. The sound is the phone's, so all three share it.
- **“Switch passenger” is by the photo,** and it's only there once somebody has something to lose. You can't switch in
  the middle of a day without going home first, and then the day waits for whoever's it is.
- **“Start from scratch” has gone.** Starting again is taking an empty place, which costs nobody anything.
- **Deleting doesn't ask if you're sure, because it can be undone.** Whoever it was stays there until somebody new has
  their photo taken in the same place, even if the app's been closed since.
- **An empty place you only looked at doesn't count.** The app opens with whoever really played last.
- **It's all still in the browser, and it won't always be.** Costa wants people to be able to sign in one day and have
  their progress kept for them. So a passenger is one piece, with the time it was written down, and only `slots.ts` knows
  where it goes. There's no account and no server yet.

## Choosing

From Costa's notes on the choices, 23 December 2026.

- **A chance is High, Even or Low,** and never a percentage. 72% that goes wrong twice running feels
  like a cheat, and a number asks for sums. Even is anything between about one in three and two in
  three, and two dice never land near either edge. It's the same for a driver saying yes.
- **On a stop it's a slanted stripe at the end of the name's line,** in the colours of the dice, and “Goes well” and
  “Goes badly” are tinted green and red with a tick and a cross. Michael picked that out of three on 27 December 2026,
  because it was all small brown writing. Something with no dice gets a grey stripe that says “No roll”, and something
  certain says “Sure to go well” or badly on it. A driver saying yes and the inspector are still words in a sentence.
- **It's the real chance, as far as you know.** What a driver's hiding is left out until you've found
  out, because a label that knew would give it away.
- **Every button says what it could do to you:** the time and money if it goes well, and if it goes badly.
  They're the least and the most that can happen with this driver, going by what you know about them, and never
  more money than you've got. Something certain says one thing, and so does a driver you know will manage it. If
  they'd manage it whichever you pressed there's one button, because two that do the same thing aren't a choice.
- **That goes for “Hope for the best” as well,** since 24 December 2026. It only said how likely, because there was
  nothing to choose, and Costa's brother took it for a mistake. He was right: you still want to know what you're
  hoping for.
- **A gamble that goes wrong costs more than playing safe.** Before this a bad roll often cost less than the
  safe option, so gambling was nearly free and the safe button was a trap. Now a rough roll costs at least two
  minutes more than playing safe, a disaster at least two more than that, and a good one is clearly worth
  having. Trusting a driver whose stars take 1 off costs you on average, one whose stars add nothing breaks about
  even, and one whose stars add 2 is what you paid for. The game came out as hard as it was before.
- **When both are gambles, one asks for something up front** and has better dice for it. Terry's soup and the
  Dunmores' argument are the exceptions. There, one side pays in money and the other in time.
- **The dice show their working:** what was rolled, what each thing added or took off, and what it came to.
  What a driver's stars do is called “Driver skill”, because “−1 1 star” looked like a rating.
- **One tap picks and does it.** Nothing asks you to confirm, so a new screen ignores you for a third of a
  second, in case the last tap was a double one.
- **A choice of way is only offered when it is one.** Going through the parade is quicker, but the parade is
  waiting for you there. The detour is one to six minutes longer, with no parade and one thing fewer to go
  wrong. When a way round is as quick, the app takes it and says so. When it's miles out of the way, or
  you've already met the parade today, it goes through and doesn't ask. That leaves two in five journeys
  that cross the festival, and none past the football or the harbour, where there's never a sensible detour.
  On the bigger map there's nearly always a street as good as the next one, so the festival's only in Old Toll
  now, and takes twice as long to get through.

From MikeFot, 27 December 2026. A lot of stops had an option with no roll, and pressing the same button was usually
right.

- **30 everyday and city events that leaned one way have two rolls now,** and no sure thing. Twelve have a second gamble
  with its own results, mostly for money. Eighteen are the same gamble, bought into with money or minutes for better dice.
- **The five driver events whose gamble always lost got better dice on it.** `both-phones` still leans to the sure thing.
- **Driver events whose gamble nearly always wins are left alone.** That's the driver showing off.
- **Lean is measured across every driver,** with a minute worth ƒ2, ƒ4 and ƒ8. One option being better for three in
  four of them at all three is too much.

## Who to book

From Costa's UX brief, 23 December 2026. Nobody should have to do sums while the clock's running.

- **Every driver says how early or how late they'd get you there,** in words, with the time under it:
  "4 min early, arriving 15:26". It's the pickup, then the ride, with nothing going wrong. The card,
  the countdown and the offer all ask `outlook.ts`, so they always agree.
- **Minutes are rounded against you,** because nobody was ever early by rounding. Take the arrival from
  the deadline and you get the number it says.
- **"On the limit" is less than three minutes early,** which is when the countdown goes red. Being on
  the limit costs nothing. It's only what it's called.
- **It says what you'd have left before you offer:** the fare, the pay, and what that makes. It's a
  guess, and says so. If they'd make you late the pay isn't in it, and the insurance is.
- **Whoever's just been on offer gives somebody else a turn.** Costa's brother kept seeing the same faces, 24
  December 2026. Two in five of the drivers on offer had been there the day before, because nothing was
  remembered overnight and the drivers you turned down didn't count. Now it's under one in three, and somebody
  from the journey before turns up one time in a hundred, where it was eight. Four others have to turn up before
  anybody can come back, and forty before they're as likely as they were. Nobody's ever kept away. Only which
  drivers changes and not how good they are, so the game's as hard as it was. One and two stars
  are the commonest, so they'll always be the faces you know best.
- **Somebody you've never ridden with is twice as likely to turn up,** until you do (issue 48, 25 December 2026). It goes by
  the same list as the “New” tag. It's twice next to others with the same stars, so it never changes how good they are.
  A beginner's never met anybody, so nothing's different on day 1. When you know everybody and go to a new city, about as
  many of its own drivers turn up on the first day as before.
- **The better ones are rarer,** and come out later in the day. The rating's picked first and then who, so it's the
  same in every city. How many in a hundred have each is under “Five stars” at the end.
- **A button you can't use says why when you press it.** What each one does is on it for good, in three words.
- **Anything that changes your money or your time looks the same everywhere:** a coin or a clock, an
  arrow, how much, and a word. Up is always good for you, so losing three minutes points down.
- **Kev's fast until his nan turns up.** Issue 56: he was a one-star driver who was always early, and nothing went very
  wrong. He's meant to be fast, so he still is. But once his nan's sorted out a disaster, he drives at normal speed for
  the rest of that ride (`slows`), and he asks for about ƒ5 more. In 300 days with nobody but him, a bot was on time for
  76% of its appointments and finished 58% of the days. Now it's 65% and 29%. The next best with one star is Mr Snooze,
  with 63% and 31%.

## Money goes in fives

Costa's rule, from the same brief.

- **Every amount is a multiple of ƒ5,** and what it says is what you pay: prices, offers, pay, fines,
  refunds, new faces.
- **Everything was doubled first.** The cheaper rides were about ƒ12, and rounding that to fives would
  have moved it by up to a fifth. Doubled, it's half of that. Over 20,000 days played by the bots it's as
  hard as it was, give or take two days in a hundred. You go home with twice as much money and it's worth
  half, and the score knows, so levels come as fast as before.
- **Halfway goes to the bigger amount,** in or out: 12.50 is 15 and −12.50 is −15. The whole sum gets
  worked out first and is rounded once, by `toFive` in `money.ts`.
- **A day that was half finished when this changed is dropped,** because it would carry on with half the
  money. Levels, perks and drivers you know are kept.
- **The receipt adds up the appointment** on a line of its own, apart from what you've got.
- **People come before money when a journey's over** (Costa's brother, 24 December). How it went, what happened on
  the way, what the driver thought of you and why, anything you found out about them, and then the receipt.

## How it looks

Asked for by Costa's brother on 23 December 2026: colours with more brand in them, like Crazy
Taxi, then Baby Driver as well, and a tighter layout. It's the feel of both. Nothing is copied from
either.

- **The day changes colour as it goes.** Cab yellow until the fourth appointment, then a hot pink
  sunset, then neon on maroon for the last. You can tell how far in you are without reading.
- **Flat blocks and a checker strip** do the work that borders, shadows and rounded cards did. The
  strip rolls while a car is moving.
- **One typeface, Barlow, in two widths.** The condensed one is why a driver's name, stars, traits
  and price fit on two lines.
- **Drivers talk in the same type as everything else, in quote marks.** They all had handwriting until
  Costa's brother pointed out that three typefaces were fighting over the same card. Big slanted type is for
  names and headings, the plain one's for reading, and the quote marks say that it's somebody talking.
- **Handwriting's for Pablo,** because he writes things down. It's his own words and nothing else: what he does and
  why he took a star off are in plain type. Anybody else would need a reason as good as his. The papers have typefaces
  of their own, because they're printed.
- **The map is on every screen of the day,** and a sheet takes only the height it needs. That's how
  it got tighter: less empty space, not smaller type. On a phone 844 tall hardly anything scrolls
  but the home screen.
- **The home screen starts with which day it is,** from 24 December 2026, because the days matter now that
  somebody's counting them. It's the day you're on and not how many you've finished, the same as the number on
  that evening's papers. It never hints at when the inspector's coming.
- **On a big screen it sits on plain asphalt grey.** It was maroon for an hour, and that much of any
  colour is too much.

**A phone on its side is asked to turn round,** and the clock stops until it has. Nothing in the game is
laid out for a screen that short, and the drivers were left with no room at all, so nobody could book. A
small window on a computer doesn't get asked, and neither does half a phone's screen, which can be wider
than it's tall. Once the game's on somebody's home screen it stays upright by itself.

**The clock stops while you're reading a card,** and starts again however it's closed. That's every card there is
during the day: a badge, a gauge, a debt, the inspector and whatever's going on in the city. A tap outside one
closes it and does nothing else. It used to press whatever was behind it too, which could be “Offer”.

**A stopwatch with a red line through it is the clock not going** (issue 45). It's in the top right corner of every card
there is during the day, by the time whenever that isn't moving, at a red light as well, and next to “Which way?”. The
same sentence used to be at the bottom of every card. The words are next to it until somebody's closed a card, made
their first choice or picked a way, and then they're gone for good.

**A badge says exactly what it does.** The blurb comes first and it's still the joke. Under it is whatever the
blurb was too short to say, worked out from the numbers the rules use: how much, how often and about what. How fast
somebody drives is a percentage, “Drives 15% faster”, because “a seventh faster” had to be read twice (issue 45). It's
the time that it goes by, so 25% faster is a 20 minute ride in 15. Only chances never get a number. When
the blurb's said it all, there's nothing under it. In the list of drivers a tap on a badge opens its card and
anywhere else picks the driver. “Hidden” has a card as well, and all it says is how to find out.

## The countdown

- **It counts the minutes you can waste**, not the minutes to the deadline, because that's the
  number that reaches zero when waiting stops being an option. Until you pick a driver it goes by
  an ordinary one, six minutes away.
- **One bar, for booking and for the road.** Each block is a minute. Waiting drains them, a bad
  encounter knocks them off and a good one puts them back.
- **In the car it says the same as when you were booking:** where you're going, when you've got to be there, when you
  will, and how early that is. The minutes of road left aren't about the deadline, so they're on the map.
- **It gets nervous in steps.** Under five minutes it's amber and jolts. Under three the whole
  block goes red and the number shakes and counts the seconds. Once you're late it goes dark and
  still, because there's nothing left to hurry for. Anything else that reacts to the time goes by
  the same steps, from `timeLeft` in `src/game/time.ts`.

## The player has a face

Asked for by Costa's brother on 23 December 2026: make your own avatar, and see it get tired and
sweat, like the portrait in Doom's status bar.

- **The app wants a photo before the first day.** It starts with somebody made up, so one tap is
  enough. After that it's changed from the home screen.
- **It's in the middle of the top bar all day**, over the stamps for the five appointments, and bigger on
  the receipt, on the front page and at the end. How far it hangs down depends on how much map there is to spare.
  Over the windscreen it's never small, because the dice are what it's there for.
- **Wear only goes up.** Everything that goes wrong adds to it, and so does every journey. Nine lost
  days in ten end at the last stage, and so do about half of the ones you get through.
- **Sweat follows the countdown**, up and down, so the face and the clock never disagree. Tapping a
  driver who's too slow is enough to bring it on.
- **In Eldritch City they look behind them now and again,** while nothing's happening. There's never anything there,
  and it stops when the clock gets nervous.
- **It changes nothing.** No rule reads it, and it isn't kept with the day.
- **The jokes are about jumpers.** Haircuts and hats that are somebody's own doing get a remark. Skin,
  freckles and hair colour don't, and the headscarf and the turban get kind ones.

## What you can press

Issue 37, from Costa's brother, who'd watched somebody new get lost in 13 places. They read everything and still missed
the three buttons under the drivers, because those were the same flat yellow as the empty places in the list. What a
driver said, a hint and a choice were all the same white card.

- **Everything you can press has an edge all the way round, thicker along the bottom, and it goes down when you press
  it.** It's the same dark line the drawings have, and hot pink at night. Nothing else gets one, so there's one thing to learn.
- **One you can't use lies flat,** and so does one that's already in. It can still be pressed, and says why not.
- **There are two colours of button:** the one in `--press`, which there's one of, and the colour of a card, which is
  all the others. The dark one and the quiet yellow one are gone.
- **A picture isn't a button.** The drivers, you, the map, the dice and the villains stay as they were, and tapping them
  is a bonus. A driver's picture has a folder in the corner, and that has the edge. The question marks on the
  home screen are pictures that aren't there yet: 64 buttons would have hidden the one that starts the day.
- **Whatever isn't a button got flatter in return.** The booking screen has more lines on it than it did, and he asked
  what we'd do about that. So a place with nobody in it is two marks on the field and no box, and a hint is only words.
  The drivers are a bit further apart, so that the edges don't touch, and that came out of the map.

## Something's happened, and what to do about it

Issue 37 again. The driver's line, our hint and the choices were three white cards in a row, and nothing said which of
them was you.

- **What the driver says is next to their face,** in a bubble that points at it. The bubble came out of the mirror to
  start with, with a tail that went all the way up there, and on a tall phone that was a white spike over the dice and
  the dashboard (issue 52). They're still in the mirror as well, and that's the one that opens their dossier. It's the
  same bubble and the same tail wherever somebody's talking next to their own picture: here, on the road and while
  you're booking.
- **The choices are yours,** so your face is next to “What do you do?” right above them, the same size as theirs. They
  stay one above the other: side by side, the second one ran off a phone unless both said a lot less.
- **8 is a place on the dice track,** with a line and “8+” on the end of it, every time. The number was in the bar, next
  to “Fine”, and it looked like part of the word (issue 44). It's what the line's called, so it's under the line. Only
  the first encounter anybody gets says it in words, while the dice are in the air.
- **Under that is the sum:** “Rolled 5”, what's been added and taken off, and what it comes to. It was “9 dice”, and
  there were only ever two.
- **The clock's stopped, and that's said under the clock,** also only the first time. The watch in front of the time
  says it after that.
- **Something that comes to nothing isn't mentioned.** You can't lose ƒ10 when you've got ƒ0, so nobody's told “±ƒ0 A
  street light”. The receipt only says what an appointment came to if it came to something.
- **A swipe makes the dice swing,** both of them, the way the finger went. It's for show, like a tap, and neither does
  anything while they're rolling.

## Disaster, Rough, Fine, Brilliant

Issues 44, 45 and 46. Somebody who played it asked what “Rough” meant. It was orange on the dice, red in the heading
right underneath, a sentence in the results and “a roll that goes badly” on a card.

- **There are four names, in four colours, and they're the same everywhere:** on the dice, in the heading, in “What
  happened” and on the cards that say what moves a gauge. They don't change with the time of day, because by then
  somebody's learned them. There are no pictures to go with them, which would have been four more things to learn.
- **A label says what the dice came to and nothing else.** It's kept with everything that happens, so nobody works it
  out from what it cost. About three in a hundred look odd because of that: Kev's nan can turn a disaster into
  something good, and it still says Disaster, because that's what was rolled. On the encounter itself the heading's the
  name of whatever stepped in.
- **“No roll” is grey,** and it's about one in four: something certain, somebody cancelling, or a bonus at the end.
- **They're all as wide as “Brilliant”,** so the names after them start in the same place, whoever's face is there.

If people still ask what “Rough” is, plainer names are the next thing to try: Disaster, Bad, Good and Brilliant.
Costa's brother said yes to “No roll” and to keeping the faces. Claude picked “8+” and what the watch looks like.

## Choosing a driver, with the clock running

Issue 37 again. There were about 95 words to read, and by the time you'd read about somebody they'd often gone. Now
there are about 67.

- **A card is who they are, what they want and how early you'd be.** The time they'd get you there is at the top once
  you've tapped them, because it's the same thing said twice.
- **One of them talks at a time.** Whoever's just turned up says hello under the buttons, next to their picture. So
  everybody still gets their line, and there's only ever one to read. A no stays on their card, where you're looking.
- **The buttons say what they do on themselves:** “Everyone goes”, “A likelier yes”, “What they hide”. He asked for
  nothing to be lost, so it isn't an explanation that goes away or a question mark that brings it back.
- **An empty place says that somebody else is coming, with a bar.** It's the real time, two and a half to seven
  seconds. People thought that what they could see was all there'd ever be.

## The day, for somebody who's never seen it

The rest of issue 37. The four screens that aren't the booking or an encounter had everything on them that anybody
might want, and somebody new reads all of it. Now each says what it's for, and the rest is a tap away.

- **The five appointments have one sign, wherever they are:** five stamps with a number, a tick or a cross in them, and
  “2 of 5” next to them. Under your face they're the same stamps with no room for the numbers. They were dots on one
  screen, dashes on another and only words on a third.
- **The first three days have two stamps,** because that's how many appointments they've got.
- **Day 1's home screen says what to do and starts it.** The button's “Start day 1” and not “Where to?”, which was a
  good line and told nobody that there was a day. The drivers are one line, and the villains aren't there, until the
  first day's over. After that you see who you've met, and the others are behind a button that says how many there are.
- **The home screen has a line for today, and a different one tomorrow** (issue 47). There are 13 after the three for the short days, and
  they go round. Which one it is only depends on the day, so it's the same however often you come back. Once something's
  happened it's “2 down, 3 to go. Good luck.” A missed one isn't “down”: it's “1 made, 1 missed, 3 to go.” “Five to get
  to” went, and so did “2 of 5” on that screen. The five stamps say it already.
- **An appointment has two numbers:** when to be there and what it pays. Tapping the time says how long the taxi and the
  ride are going to be and what that leaves. The length of the ride is on the map, on the road it's about. When there
  are two ways to go, each of them has its own there and on its button.
- **Anything going on is one line:** what it's called, then a − or a + with two or three words. That's every condition
  in every city, the inspector, and the prices going up. Tapping it says all of it, as it did before. One that isn't on
  your way says so and nothing else, unless it's got something that counts wherever you are.
- **The time at the top says “now” over it,** because there are three other times it could be.
- **While you're choosing, how early or late you'd be hangs under the clock** (issue 43). The countdown isn't on that
  screen, and “6–9 min lost” means nothing without it. Same words and colours as the countdown, and it's there again if
  somebody offers to put right what's just gone wrong.
- **The end of a journey starts with what happened,** in the order it did: how it went, what it was, and the time and
  money (issue 46). What was said about it was on the screen when it happened, so it isn't there again. The faces are
  only there when more than one driver took you. What you made or lost on it is
  next to your money, so that the receipt's only there for anybody who wants to check. The button says what's next, or
  why nothing is.
- **None of this changes the day.** The money, the dice, the times and what can happen are the same.
- **Choosing the first driver starts with a card** (MikeFot, 26 December 2026) that says you're trying to get there on time
  and that drivers may cancel. It's once for each new player, and the clock waits for it.

Claude picked the words, the two or three words for each of the 58 conditions, what the stamps look like, and that a
missed appointment's warning comes before what happened.

## Tapping you, and tapping the map

Issue 16, from Costa's brother, who'd watched people tap both and get nothing back. Tap the portrait and you
react. Tap the map and the city does.

- **It's all for show.** No rule knows it happened. It can't change the route, the time, the money or the dice,
  and it isn't kept with the day.
- **Your face goes by how it's going.** Pleased after a good stop, jumpy at a bad moment, short with you when
  you're late. The first poke's a blink or a glance, the next few are a raised eyebrow or rolled eyes, and from
  the fourth in a row you've had enough. It's never the same face twice running, and `poke.ts` has all of them.
- **You never say anything.** About one poke in three gets a grunt, a sigh or a laugh, and there's only ever one at a time.
- **News comes first.** If your face changes for a real reason in the middle of it, that's the one you see.
- **Every tap on the map gets a ring where the finger was.** Most of the time something small happens there
  too, and what depends on the ground: a duck in the river, leaves in the park, somebody walking past who jumps.
  Nothing that looks like one of the city's conditions, and nothing that looks like money, or it'd mean something.
- **Landmarks bounce and the taxi hops and toots.** A sign still opens its card and a landmark still says its line.
- **A drag isn't a tap,** and a new tap takes over from the last one, so nothing queues up.
- **The dice under the sign bounce as well** (issue 32). The one you tap hops up its string and knocks the other one
  away. The sign in the front page's advert doesn't, because it's a picture of a sign.
- **So do the ones hanging from the driver's mirror,** but only while they're hanging there. From the moment you
  choose until the sum's done they can't be tapped, so nobody thinks a tap changes the roll. The numbers on them never
  change either way.

## What flies about

Asked for by Costa's brother on 23 December 2026, with the chest in Vampire Survivors as the
example. It's the feel of that chest: you know something's in there, you open it yourself, it goes
on slightly too long, and the last thing to stop is the one you're watching.

- **Perks come out of the boot of a taxi,** the last one you were in. You always had three to pick
  from and still do. They're settled before the lid moves, so the show can't make you luckier, and a
  tap anywhere skips it. A second perk in a row gets a shorter one.
- **Three sizes.** A flick for what happens all the time, a burst when a ride turns on it, a show for
  the end of the day. If everything's big, nothing is.
- **Nothing gets in the way.** It never catches a tap, and what crosses the words is gone in a second
  or two.
- **No more than three flashes a second,** which is where flashing can start to give people seizures
  (WCAG 2.3.1). It's why the pictures in the boot go round one column at a time and the stripes don't
  go any faster. Filmed and counted, the busiest second has two and a half. That was a script and not
  a certified test, so count again after speeding anything up.
- **Anyone who's asked their phone for less movement** gets none of it. The boot is open and the
  three perks are there.

## How it feels

Costa asked for a review of how the game feels (COS-634), and then for the five changes it came up with (COS-663, 25
December 2026).

- **They're all on for everybody** since v0.42.0. They went out one at a time, switched off, and then Costa said to publish
  them. Each still has a switch on the card at `/?feel`, so you can play the same day without it, and the phone remembers
  that. If one has to go, make it false in `ALL_ON`, and it's off for everybody who hasn't touched its switch.
- **Every number's in `src/feel.ts`.** How hard it is stays in `tuning.ts`.
- **Anybody whose phone asks for less movement** gets none of the shaking, the slow motion or the dust.
- **The taxi brakes** (`brakes`). It used to go at full speed until the frame where the screen changed. The last 0.6 seconds
  of road take 1 second, and the first 0.5 take 0.8. The rules don't know: they get told that less time has gone by, so
  the day's clock slows down with the taxi and you arrive on the same minute. It's about ten seconds more in a day.
- **There's a “!” and a squeal** 0.45 seconds before it stops for something. It never says what, and there isn't one for
  getting there, because that isn't trouble.
- **A loss lands as hard as it cost** (`losses`). Every Disaster used to get the same shake and a Rough never got one. Now
  five minutes or ƒ20 gets that shake, one minute gets a quarter of it and nothing gets more than 1.7 of it. The buzz goes
  the same way. Everything in the view stops for 0.05 to 0.25 seconds first, and so does the clock on the dice.
- **It lands with the dice,** not when the words come up. The result's been decided by then, so `losses.ts` sends a copy of
  the day on ahead to ask. If a trait's about to put it right, nothing's been lost, so nothing shakes.
- **The map looks ahead** (`ahead`), by 12% of its width or 8% of its height. It goes by where the road will have got to in
  about two seconds, so it's already swinging round when the taxi gets to a corner, and the taxi's back in the middle as it
  arrives. It's half as far with the inspector behind you, and not at all at a red light, which hangs over the taxi.
- **Every tap counts** (`taps`). A tap on somebody else while a driver's thinking used to do nothing. Now they're marked
  Next, and they're picked if it's a no. It's forgotten after 2.5 seconds, and nobody takes longer than 2.2 to answer.
- **A driver you've picked stays a second longer** than their ring says, unless you've insulted them. It's the only one of
  these the rules know about, and the store tells them (`grace` on a run). Over 400 days for each kind of player it makes
  no difference to speak of: 41% of a new player's days finished and not 40%.
- **Buttons that can't be used shake for 0.3 seconds.** The third of a second when a new screen ignores you is still
  there, but nothing sinks or clicks during it, so it doesn't look as if you'd pressed something.
- **A close finish is in slow motion** (`finish`). If you'll be within a minute and a half of the time, early or late, and
  there's nothing left to happen, the last 0.8 seconds of road go at 35% of the speed. It takes a second and a half
  longer, and it's the same minute when you get there. It's about one ride in ten, or one every other day.
- **The miss that ends the day** gets 0.35 seconds with no stamp, no music and no trombone. Then the stamp comes down from
  1.6 times as big, and shakes the page 1.5 times as hard as a Disaster shakes the view. No other miss does.

## What opens, and when

From MikeFot's notes on issue 37, 25 December 2026. Somebody new got everything at once: four cities and 64
drivers, a dozen of them with a gauge or favours to explain. He wants people to have played two or three days before they
see the complicated parts.

- **You start with the regulars,** and everybody else waits for level 8 (see “Regulars”). Future City opens at level 5,
  Fantasy City at 6 and Eldritch City at 7. It's one thing at a time, and `OPENS_AT` in `tuning.ts` has the levels. The
  line about how many drivers there are to meet, on day 1, only counts the ones who could turn up.
- **The first three days have two appointments** (issue 55, 25 December 2026). MikeFot wants somebody new to have a couple of
  quick rounds and open things sooner. They're days like any other: they count, the companies turn up after them as before, and
  they pay what they'd pay for two appointments, with the whole bonus for getting to the end. `SHORT` in `tuning.ts` has the numbers, and it goes by how
  many days a passenger's had, so it's the same for any new one. Day 4 has all five.
- **From day 4 anybody can choose a short day** (MikeFot, 26 December 2026), for when they're in a hurry. It's the
  first ride of the morning and the last one at night (`QUICK` in `tuning.ts`), with a Short / Full switch over the
  cities that remembers what was picked. The first time it's on Short, a card says what's different.
- **A short day is worth less.** There's nothing for getting to the end, so it makes about half a full day's points or
  less, at about the same points a minute for somebody new. It keeps its own best scores and chart, and doesn't count
  towards the score goals.
- **Some things wait for a full day:** the inspector, the companies' points and four days, the big event that's been
  promised, and the money after four days of nothing. The companies' drivers treat you as usual. It still counts as a
  day in “Day 6”.
- **The home screen doesn't say how many appointments there are** until the day's started, once there's a choice.
- **Two out of two isn't a perfect day.** It's got its own words, and it isn't five out of five to the city's papers. “The last ride of
  the day” isn't said either, because it's still the morning.
- **It doesn't take long.** When the drivers with a gauge opened at level 4, in 120 simulated games half of new players had them after two days and nine in ten after three.
  For the cities it's three and four days, five and six, and six and seven. That's about 4 minutes' play for the 12, 6 for Future
  City, 15 for Fantasy City and 21 for Eldritch City. With five appointments every day it was about 13, 18, 24 and 31.
- **It isn't there to make it easier,** and it doesn't. With it and the wait below, over 1,000 days for each of three
  kinds of player, they finished 38%, 35% and 49% of their days. Before, it was 39%, 32% and 48%.
- **Nobody's asked which city while there's only one,** until there's a length to choose on day 4. The closed ones are on the list too, lying flat, with
  the level they open at. You can press one. It says no, and that's all it does.
- **There's always a line about what's next** under your level, at home and with the points, until it's all open.
- **Anybody who'd played before this kept everything.** `allOpen` on a save is what says so.
- **The inspector only goes to a city that's open.**
- **The first booking of every day waits for you.** The clock and the drivers stand still until you've tapped one of them,
  so there's time to look at it. MikeFot asked for that always, which is every day and not only the first. The other four
  bookings don't wait.

## What's new today

MikeFot's idea, from the same issue: a page after the day with everything that's new on it, popping up one after
another, with Vampire Survivors as the example again.

- **It's the last page of the day, and only there when something's new.** The points come first, then a perk if
  there's one to pick, because that belongs with the level that's just gone up. After a perk you never go back
  to the points.
- **It goes from small to big:** everybody you rode with for the first time, every dossier you finished, the taxi
  companies on the one day they're there or whoever's picked you every fourth day, the 12 drivers on one card, and then
  a city, with the biggest burst. Each
  pop's a note higher than the one before it.
- **They're cards that lie face down.** Tap one and it turns over. After a second and a half they start doing it
  by themselves, two a second. The button opens the rest, and then it's “Another day”, so nobody in a hurry has
  to sit through it.
- **Nothing moves when they turn over,** because every card's the size it'll be from the start. Six people, the 12
  and a city fit on a phone 360 by 640 without scrolling. More than that scrolls to whichever's turning, and so does the
  day with the companies if the 12 and more than three people are on it as well.
- **The 12 stay question marks at home** until you've ridden with them. Here you only see their faces.
- **It keeps to two flashes a second,** and three's the most there can be. That's filmed at night, when they're
  brightest, and counted a frame at a time: when they open by themselves, all together, and with somebody
  tapping eight of them as fast as they can, from either end. The rings are a lot of it, so there are two a
  second at most. A city and the 12 faces never go off together: whichever's tapped second shakes until the
  first one's finished, which is a second at most. Count again after changing it.
- **With less movement asked for,** everything's face up from the start.

## Four cities

From Costa's note on city stages, 24 December 2026: Normal City, Future City and Fantasy City, which the
note calls the City of Unreason. Eldritch City came later that day, from his brother, and what's only true of
that one is further down. You pick one before the day starts.

- **You pick one every day,** on a screen of its own after “Start day 1”. One tap and you're there. A card
  shows the roads, a few of the landmarks and two of the drivers who are only ever in that city. Those two
  don't open their dossiers from here, because the whole card's one button.
- **Your level, your perks and who you know go with you.** It's your level that opens them, wherever you got it, and
  there's nothing one of them is better for.
- **A city is somewhere else, and not another game.** The booking, the dice, the money and the length
  of the day are the same everywhere. What's different is the roads, the landmarks, what's on, the
  weather, a few of the drivers and what the taxi looks like.
- **What's in the road does something to the road.** Every event has a handful of places it can be, and
  is at one of them. The roads there are shut or slow, rides go round what's shut, and every time on
  the screen has counted it. There's always another way, and it's never more than seven minutes.
- **Slow is half as long again.** Any slower and going round is always quicker, so nobody would ever go
  through, and there'd be nothing to decide.
- **You can see it being slow.** The taxi takes as long over each street as the clock says it does, on its way to you
  as well, so it crawls through the roadworks and makes the time up afterwards. Things still happen in the streets they
  would have. It's when you get to them that's different, by a second or so, and when you arrive isn't.
- **There are always 2.5 seconds after something's over** before the next thing, or before you're there (issue 50, 25 December
  2026). One ride in six used to end in under half a second, because saved minutes come off the road that's left, and
  nobody saw what the driver had turned into. If they're turning into something it's 3.8 seconds, which is until its
  name has gone. The day's clock slows down for it, so you arrive on the same minute with the same time saved. It adds
  about four seconds to a day (`LULL`).
- **A day that froze is just in time.** Until v0.36.1 a ride could stop for good right before the end, with a clock that
  wasn't a number (COS-661). Opening the game again used to say they'd arrived 1,000 minutes early. Now `slots.ts` has them
  arriving on the deadline, because nobody knows when it would have been and it wasn't their fault.
- **It's usually in your way,** and best of all where there's a choice about it. The city's big, and news
  about a road you were never going down isn't news. So it gets three goes at finding a place, and the
  best one's kept. Over 400 days there was something in the road on 31% of journeys. It was in the way
  on six in ten of those, and on nearly a quarter of them the game asked which way to go.
- **The first time you run into something, you meet it.** Drive up to a flood you've never seen before and
  the duck's there. After that it's up to luck, because the duck's only funny once.
- **A road that's shut has barriers across it,** one that's slow has a stripe down it, and what's to
  blame has a sign over it. You can tell without reading the card.
- **“Anyone who knows the city” is a list,** in `good-at.ts`, and a driver on it has the number next to
  their trait while it counts. Nobody should have to guess who it means.
- **The locals turn up more than their share.** You'd have to be lucky to see them otherwise. Where there are two of
  them it's about twice their share. Eldritch City has six, and they get a bit less each (`MARKET.locals`), or nearly
  half of who's on offer there would be one of them. It's about one in six, once the ones you've just seen are resting.
- **The app points landmarks out as you pass them,** once each. Tap one to hear it again. It's a line of small
  type with no picture, because the landmark's right there, and it keeps quiet while there's news on the map.
- **Going over or under is quicker.** A skyway takes 0.45 of what the same distance takes on the ground, and
  a tunnel half. At full length nobody was ever sent up or down one, and two of Future City's events are
  about being unable to. Now three in ten of the ways across the city use a skyway. The route has an arrow
  on it wherever it goes up or down a level, because a road that goes over another looks a lot like one
  that joins it.
- **They're about as hard as each other.** Over 1,200 days somebody new finishes 36% of them in Normal City,
  and 44% in Future City and Fantasy City. In Eldritch City it's 43%, now that there are six drivers of its own.
  Future City was 54% before the storms there were as slow as the ones here, and Eldritch City was 52% before its
  fog and its rain were.
  Fantasy City's where you're likeliest to run out of money, so it's kindest to anybody who's careful with it.
- **A portal joins two streets that aren't next to each other.** You go in at one ring and you're at the
  other, so nobody ever gets out halfway. Rides that can use it do, which is two journeys in three while
  there's one about, and it saves them about four minutes. It never shuts anything, so it's the one thing in
  any city that's good news to be sent through. What it costs you is 1 off rolls about finding the way,
  because it takes a moment to work out where you are.
- **Magic goes on a road like roadworks do.** A spell that lands on a street shuts it or slows it, has a
  sign over it, and says so in words. Nothing about the map is ever a surprise that you couldn't have read.
- **Where the note says a fare's slightly higher, it's a minus,** because it's the player who pays it.
- **What was there already stayed.** The festival, the derby, the strike, the dead, the ships and the
  harbour are all Normal City's, so it has more going on than the others.
- **Golden Hour and the school run are over by dark.**

## Eldritch City

From Costa's brother, 24 December 2026, in [issue 11](https://github.com/CostaFot/dice-and-taxis/issues/11) and the
comments under it. It's a harbour town where the impossible has been going on for so long that the council has a form
for it.

- **Everything strange there is real, and nobody's surprised.** What's funny is how ordinary they all are about it:
  there's an office, a queue and a leaflet. Nobody's frightened and nobody's losing their mind, and nobody's mind is
  ever the joke.
- **Some things never go in it,** whether it's a drawing, a line, a sound or something that moves: spiders, insects,
  clusters of holes or bumps, crowds of eyes, anything wet or fleshy close up, and a body coming to harm. Nothing
  jumps out at anybody, and nothing shrieks. So whatever has tentacles has smooth ones, and there isn't a sucker in
  the place.
- **The Low Tiders just live there.** They're from the part of town that's under water some of the time, and they've
  got jobs and opinions. They've nothing to do with whatever's in Normal City's harbour.
- **There's no Sanity meter.** Costa's brother has put it off until there's a brief of its own for it, so nothing
  counts it and nothing moves it. Anybody can say that they feel a bit odd today.
- **None of it's a new rule.** Evelyn's tide is a gauge like the others, the wrong doors are a portal, and what's in
  the road does what it does in any other city.
- **It's got six drivers of its own.** Evelyn Tide and Mr Gloopkins came first. Professor Gillworthy, Agent Morrow,
  Madame Vellum and Reverend Tuesday came the day after. The professor was Gilliam in Costa's brother's notes, which
  is the name of somebody who makes films. “Which city?” still only shows the first two, and so does the page that
  says that it's open.
- **None of the four needed a new rule either.** No gauge, no favour and no debt. The professor is slow and hardly
  anything goes badly wrong, Agent Morrow gets better when there's more going on, Madame Vellum charges for it when it
  works, and Reverend Tuesday is cheap, likes a crowd and has a raffle.
- **Nobody believes in Reverend Tuesday's moon.** It's a hobby with a rota. There's no church in it and no end of the
  world, and the joke is only ever how well organised they are.
- **When Evelyn changes, what's funny is the paperwork.** She keeps her glasses and her badge on, whichever of them she
  is, and neither of them's any worse to be driven by.
- **The inspector hasn't got a perk there.** He's in a diving bell, and the three perks from the other cities work on
  him. Costa's brother didn't want a fourth.
- **Something long never shows you either end.** It goes into a cloud on both sides of the road, so it's as long as
  you'd like it to be.

## What's going on outside

Costa's brother again, the same day: when it's raining, you should see it on the map. So everything
that can be going on in the city is there to look at, and not only the weather.

- **You can tell what it is without reading the card.** Rain and puddles, fog you can see one lamp
  post through, a parade with lids, supporters walking to the ground, pickets at the junctions,
  zombies on their way to you, ships helping themselves to things, and something in the harbour
  that's watching.
- **It's only for show.** The rules say which road's shut and the drawing goes by that, never the other
  way round. A zombie you drive into gets up again.
- **The taxi's in it too.** It splashes through puddles, pickets wave harder as it goes past, and one
  of the ships follows it about.
- **The map still has to work.** Your route, the cars and the pin are drawn over everything on the
  ground. Ships are above them, so they keep off the pin and get out of the way of your taxi. The route goes
  under the names of places, because a landmark's name is right where the road is.
- **Whoever's asked for less movement** gets the same picture, standing still.
- **Nothing on the map is drawn twice if it can be drawn once and moved.** Firefox on a phone is what decides that. The
  city's cut into squares, and each one's kept by itself: kept as one big piece, it was thrown away and drawn again on
  every frame as soon as it was too much bigger than the screen, which was usually just before the end of a ride. Fog is
  one bank of cloud drawn once, and then pictures of it.
- **Cities get worked out on the home screen, before anybody asks for one.** Finding room for every house takes a phone
  a third of a second for each city, and “Which city?” needs all of them. So it's done a few rows at a time while
  nothing else is going on, and whatever's missing when somebody taps gets done then.

## How it sounds

Costa asked for a meme soundboard, and his brother for "ding ding ding, level up".

- **Everything's made in code,** like the drawings. The famous meme sounds nearly all belong to
  somebody, and this is a public game in a public repo. So there's an airhorn, a sad trombone, a
  whoopee cushion and a metal pipe, and they're all ours. The tunes are ours or over a century old.
- **It's silent until you say otherwise.** There are two ways into the first day: "Start day 1", with
  sound, and a smaller "start day 1", without. The mute is in the top right corner of every screen,
  because this gets played on buses. The music has its own button on the home screen.
- **On an iPhone the switch on the side mutes it too,** and other people's music carries on
  underneath. Both are what a web page gets unless it asks for something else, so it doesn't ask.
- **The drivers don't say words.** They mumble the line on the screen in their own voice, letter by
  letter. Words would need recording, and a joke read aloud before you've read it is spoiled.
- **The hold music tells the time,** by the same steps as the countdown. It hurries as the bar
  empties, and the last three minutes are In the Hall of the Mountain King, getting faster. Then a
  cuckoo clock, and the hold music comes back as if nothing had happened. Every driver has their own
  radio, which you hear coming. With the music off there's a clock ticking.
- **You can follow the tune while everything else is going on** (Costa's brother,
  [issue 39](https://github.com/CostaFot/dice-and-taxis/issues/39)). He couldn't hear it, and worked out why: it went
  down for every encounter, and again for every horn and voice. A third thing did it as well. The limiter that's there
  for loud noises had the music going through it, so an airhorn took the tune down with it. Now nothing on the road
  turns it down, a horn or a voice takes off about 2 dB instead of 5 and gives it straight back, and that limiter's only
  for the noises. All of the music's 2 dB louder too, so on paper it's 5 dB under the effects and not 7.
- **It was measured in the game, on four whole rides, before and after.** In encounters, whenever anything else was making
  a noise, the music was 6 to 15 dB under it. Now it's level with it to 4 dB under. That's what a meter says, and nobody
  had listened to it when this was written.
- **There's no slider yet.** There's one button for the music and one for everything, and a third thing to set wouldn't
  help anybody who never looks for it. It was his other idea, so it's next if this isn't enough.
- **The music only changes when something has.** He found it cut out too often. Near the deadline it was
  going by whichever driver you were looking at, so comparing three of them started the Mountain King three
  times. Now which tune it is goes by the clock (`clockLeft`), and how fast it goes is still about the driver
  you've picked. The hold music and the Mountain King take over from each other at the end of a bar, a radio fades out
  while it's still playing, and somebody cancelling puts you back on hold instead of leaving you in silence.
  It ducks under a horn or a voice, but only by about 3 dB, because there's a horn every time you look at somebody.
- **A day you've finished ends with a march.** It used to get a three-second fanfare and then the hold music, and Costa's
  brother found that relaxing ([issue 27](https://github.com/CostaFot/dice-and-taxis/issues/27)). Now a brass band plays
  the hold music as if it had won something. The fanfare is its first four notes, and the fourth lands with the paper. If
  you missed any it's the same band, tired, and they find the last chord on the second go. It's every day you finish,
  whatever happened in it. A lost day still gets the short sad one, and with the music off you still get the fanfare.
- **Every driver has a theme of their own,** from the music brief, December 2026. It's one short tune, or a
  rhythm, or a gap in the right place, and it's the same in every city. What changes is who's playing
  it. All of them are written down in [themes.md](themes.md). Somebody who only works in one city has one version.
- **The radio's on until you're in the car, and then it's the theme.** Costa left that choice to Claude, 24
  December 2026. It's only heard on a journey and its results, or when somebody asks for it in a dossier: nothing in the
  marketplace, the menus or the paper.
- **The theme doesn't stop for encounters, or get out of the way of them.** It doesn't care what happened. It used to
  carry on as if through a door, and with about 12 seconds of driving in a ride and the first encounter after about
  4, that was most of the ride. The inspector's the only one who gets the music turned down for him, because it's his.
- **It carries on over the results until “Next appointment”** (Costa's brother, issue 39), because whoever drove you is
  still on the screen. Its last note used to land as you arrived. Now it goes straight on instead, since a tune that
  ends and starts again is another break in it. A singer's whole song still has the floor to itself, and her band comes
  back afterwards. The hold music's back with the next appointment, the last results of the day go into the march, and
  a journey that nobody drove has the hold music all along.
- **A theme gets to the point.** He found Gearshift's good part came too late to ever be heard, and Viola's too full of
  empty bars. So Gearshift starts with everything going and the tune on top, instead of being put together one part at a
  time, and Viola still stops dead, but only for half a second. Big Teddy, Tiny Morwenna and Alex were three more that
  took too long to start, and he asked for them as well. Each has the whole tune in the first ten seconds now, and what
  makes it theirs goes on round it: everybody hurrying past Big Teddy, something small checking the floor behind Tiny,
  and the band finishing Alex's tune whenever Alex forgets to. Una Ware and Ruts are the quiet ones that are left.
- **Nobody's tune is under their own band.** Gearshift's went live that way, and nothing in the checks said so, because
  they only heard the whole thing at once. `npm run themes` plays each opening twice now, once with whoever has the tune
  and once with everybody else, and says who's buried. Twelve were, or nearly, so their levels changed and their notes
  didn't. Old Man Flashstep's is supposed to be behind something, so it's only level with it in Normal City.
- **The themes are worked out on the phone too.** Each one's two or three kilobytes of notes, and the instruments are
  made while you wait for the car. If one isn't ready, or there's no signal, the radio carries on.
- **You hear it when you see it.** The verdict on the dice is there as they land, not when the words
  turn up, and the till rings when the coins reach the purse. The boot is one tune from the lid to
  the last picture: a ding for each one that stops, each higher than the one before, and a ta-da.
- **Phones that can buzz do, on a few things only:** a yes, a no, the dice landing, a bad result, a
  level, the boot. The mute leaves that alone, and reduced motion turns it off. iPhones don't let a page buzz.

## The front page

Costa's idea, 23 December 2026: the day ends with the front page of the local paper, and the best
thing that happened is the headline. It's called the Daily Detour.

- **The paper comes first and the score is over the page.** The tune and the confetti go with the
  paper. The points don't start going up until you've turned to them.
- **It goes round in the distance, then comes straight at you.** Turning at full size came to two and a
  half flashes a second, which is close to the limit above. This way it's under one.
- **What leads.** Aliens, the dead or whatever's in the harbour, if you had anything to do with them.
  Then the shape of the whole day, if it had one (below). Then a disaster. Then something a driver's
  trait did, an appointment that went ahead without you or a brilliant roll, which take turns. An
  ordinary ride only leads when there's nothing else.
- **Three stories come from the day as a whole,** and take turns: a driver who kept causing trouble,
  the appointment where the most went wrong, and coming home with a lot more money than you left with,
  which looks suspicious whatever you did. For the first two that's three things going wrong, or two
  disasters. For money it's twice what you started with, and most of that picked up on the way: with a
  lot of perks you get paid more, and that isn't suspicious. They lead on about one day in
  seven for a careful player and two in five for a careless one. From the design notes on synergy,
  December 2026.
- **It only counts what really went wrong.** Going the long way round costs time, but it was your idea,
  so it's nobody's incident.
- **Every way an encounter can go has its own headline,** so it's always about what happened and not
  only where. The paper calls you the passenger, and never “you”.
- **If you missed it, the photo is of what they used instead.** The bin in goal, the chair that got the
  job. You're in the corner, in traffic.
- **Your face is how it was at the time,** as tired as you were by then, with a look to suit the story.
- **The same day always prints the same page.** It's all in one piece and says how you did without any
  help from the app, so it can be the picture people share. The game's name is only in the advert,
  which is the logo, so a new name gets there by itself.
- **It's the same colours at any hour,** because it's printed. On a short phone the advert makes way for
  the photo.

## What the two papers say

Every city has two papers that can't stand each other: The Red Light and The Gilded Gazette in Normal City, The
Optimised Times and Null Signal in Future City, The Bent Quill and The Royal Chronicle in Fantasy City, and The Drowned
Herald and The Rational Observer in Eldritch City. They came out themselves for two days in December 2026, side by side
in the Detour's place. Costa's brother kept having to work out what they were about, and on 25 December he asked for
one page (issue 49): make the event clear, make the reporting funny, then stop writing.

- **There's one newspaper, and it's the Daily Detour.** On a day worth remembering both of the city's papers comment on
  its story, one or two short sentences each, next to whoever wrote it and the name the way that paper prints it. The
  long stories, the stamps, the footnotes, the slogans and the black pen went.
- **The days are the ones they used to come out on,** about one in three. The first in each city, five out of five, none
  at all, and your best day yet. On all the others the Detour comes without them, so that it stays special and the
  jokes don't come round again so soon.
- **What happened is said first,** in one plain sentence under the photo, where the driver's quote usually is. Nobody
  has to guess what a comment's about.
- **They only comment on something written for exactly that ending.** There are no lines that would do for anything,
  and none that two endings share. That's why they were never clear. So on those days the Detour leads with the biggest
  thing that both of them have got something to say about. If there isn't one, it's an ordinary Detour.
- **Nothing else is on the page.** The rest of the news and the advert make way. For a day there was one more headline at
  the bottom, and Costa's brother found it odd, and not funny.
- **No comment's longer than 73 letters,** which is two lines on a phone. He said yes to the page on 25 December, and that
  Penelope went on too long.
- **The page is the game's and the names are theirs.** The reading's all in the game's own type. Each paper gets a strip
  of its own colour, its name in its own typeface, and its journalist, and the two of them face each other.
- **On a short phone what's under the headline comes first.** The date goes, then the photo gets shorter, and on the
  shortest the points go as well. They're at the top of the next page.
- **What they say only arrives when it's needed,** with the typefaces, during the last receipt. If it doesn't turn up in
  two and a half seconds it's an ordinary Detour, and nobody's told.
- **It isn't a system.** Nobody's counting readers, the journalists don't remember you, and nothing in
  the rules looks at it. All that's kept is how many of those days there have been in each city.

## What the driver thinks of you

- **The rating says why.** It used to be partly luck, and could look wrong next to a ride that went well.
  Now it starts at five stars and everything that moves it is listed underneath: one off for each thing
  that went badly, two for a disaster, one for haggling, one for shouting at them to roll again, and one
  back for paying extra. The numbers are `REVIEW` in `tuning.ts`.
- **It has nothing to do with being on time,** which has stars of its own at the top of the same screen.
  A driver can love you on the day you miss a wedding.
- **It's all in one place, the driver report,** from Costa's brother's notes of 24 December 2026. The results had
  three pictures of the same driver on them. Now there's one, with what they gave you, why, what they said, and
  anything that's come out about them along the bottom with a folder on it. If nothing's come out there's
  nothing there. The screen goes how you did, what happened, the driver report, then the receipt. The
  player's own picture stays where it was, because it's a different person.
- **A star's the colour of the words around it.** They were pink, and on dusk's pink you couldn't count them
  (1.6:1, and 4.5:1 is what's wanted). One you haven't got is hollow, so nobody has to go by the colour.
  `test/contrast.test.ts` holds every time of day to it.
- **You're only marked on their ride.** Somebody else's breakdown isn't your fault as far as they know,
  and neither is the long way round, because they were asked to.
- **It's for laughs.** It isn't worth points and no rule looks at it.

## The results come up one thing at a time

Issue 53, 25 December 2026. Costa's brother showed the results to somebody who'd never played, and he asked which bit
mattered most. It's the money, and that was the smallest thing on the screen.

- **What you made is the biggest number there is,** on a dark panel under your stars. It was small, and up in the strip
  next to your purse. It comes up after the stars, flies up to the purse, and the purse grows, counts up and settles. If
  you've lost money it comes out of the purse, in red, and lands on the panel.
- **The purse starts from what you had before the appointment,** so what flies in is what it goes up by. It used to
  start from what was in it a moment ago. You'd paid the fare by then, so you could be ƒ15 down and watch it go up ƒ25.
- **An appointment that comes to nothing has no panel,** like anything else that comes to nothing.
- **The driver's report is their shadow and some grey bars until somebody's looking at it.** Then their face pops up and the stars they've
  given you fill in, one at a time, each with a “tink” that's higher than the last. Those are being paid, and the three
  at the top are being marked, so they don't sound or move the same. On a small phone it's further down, and it waits for
  you to scroll. The frame's there from the start so that nothing moves and you can see there's more. It was
  empty at first, a flat box and a white card, and looked broken (issue 54). There's a bar for every line that's coming,
  with a light going over them. They're all the same, so you can't tell what's new, and each one stays until its words
  are there.
- **What they say, what they sing and anything new about them come after the last star.** Those don't wait for anybody
  to scroll, or a song could go unheard.
- **It's three and a half seconds, and a tap anywhere brings up all of it** (Michael, 26 December 2026). He tapped the
  grey bars because he couldn't wait. That tap does nothing else, even on “Next appointment” or a driver's picture,
  so the next one moves on. The sound button works as usual. The sounds for the stars and the money play on, and so
  does anything the driver says. The times are `SHOWS` and `RATES` in `cues.ts`, and the screen and the sounds both go
  by them. The silence before the last miss goes in front of all of it.
- **It only happens once.** If you've been before, or you've just opened the app, or your phone asks for less movement,
  everything's there already.

## Getting to know the drivers

From the design notes on driver dossiers, December 2026.

- **Tap any picture of a driver for their dossier.** It opens over whatever you were doing and shuts
  again without anything having moved. The clock stops while it's open, so reading about somebody
  never costs you a ride.
- **You know somebody by how many journeys you've finished together,** and nothing else. Late counts. A
  cancellation or a breakdown doesn't. There are no points for it and no levels.
- **It never makes anybody better.** Nobody's faster, cheaper or kinder because you know them. What you
  get for coming back is finding out who they are.
- **Everybody has three things on file,** blacked out, with a title to wonder about. A habit comes out
  after two journeys, where they came from after three, and the thing they don't tell people after four.
  It's never two at once, and never on the first journey, which is when you learn what they're hiding.
- **A few turn out to be good at something,** after five. They always were. It's been in the sums as
  “Something” since the first time you got in, and all that changes is that you know what it is. One is
  worth no more than an ordinary trait. There are four of them among fifty drivers, and between them they get
  a new player to the end of the day about one time more in a hundred. Nobody needs one to finish.
- **“New” is somebody you've never ridden with.** In the list of drivers it's where their folder would be, and it
  still opens their dossier. Costa's brother asked how you could tell (issue 19), and you couldn't. It isn't there
  on your first day, because everybody would have one.
- **There are arrows from one to the next** (MikeFot, issue 42), on both edges of the sheet. A finger going
  sideways does the same, and so do the arrow keys. It goes through everybody you've met, in the order they're
  in on Home, and round again. The arrows are next to the picture, because halfway down they'd be on top of what
  you're reading, and every sheet's the same height so that they stay under your thumb.
- **They're only there when it was opened from Home.** In the middle of a day you've asked about one driver, and
  the clock's waiting.
- **Every city has an emblem** (MikeFot, issue 38): a cone, a chip, a castle and an octopus. A dossier has one for each
  city they drive in, on a tag in the corner of the picture, where some of them used to say “Only in Eldritch City”. On
  the list of drivers it's only for somebody who's never anywhere else. The others would all have had the same four,
  which is a lot to look at for something that says nothing.
- **Tap an emblem and it says which city it is,** on a small label that's the same everywhere. Pointing at it
  with a mouse does the same. The clock waits for a tap, like it does for a card, and a tap anywhere puts the
  label away and does nothing else. It doesn't wait for a mouse, which might only be going past. “Which city?”
  hasn't got the labels, because the names are there already.
- **There's a sound test** (MikeFot, issue 39), with a button for each city they drive in. It plays their music from the
  first note to the last, 40 to 75 seconds of it. In the car it's cut to fit the ride and it's mostly under something
  else, so this is the only place to hear all of it.
- **You get a city's version by being driven there.** The others are grey, and pressing one says how to get it. Until
  they've finished a journey with you there's no sound test in their dossier. Journeys from before anybody kept track
  of the city count as Normal City.
- **It plays with the sound off as well,** because somebody's pressed play. Nothing else is heard that way. Whatever was
  on stops for it, and comes back when it's over, when you press it again or when you leave that dossier.
- **A line says who's in the band** while it plays, and the panel's as tall as the longest of them, so nothing moves.
- **It comes out on the receipt,** once the journey's over, and nothing pops up. The folder on their
  picture stays purple until you've read it.
- **The list on the home screen shows how well you know everybody** (Costa's brother, 24 December). There are three
  steps along the bottom of each picture, one for each thing on file. A step's filled in or it's hollow, so it
  never comes down to telling two colours apart. Everybody's got three. A fourth would give away who's good at
  something, so somebody with three filled in and no gold is all the hint there is.
- **Once there's nothing left to find out they turn gold:** the frame, the steps and a tick. It was a thin green
  frame and he hardly noticed it. Anything unread comes first, so the tick's what you get for reading the last of
  it. It's for looking at: it isn't worth anything.
- **How many you've met and how many you know everything about are always there,** even when it's none, because he
  hadn't seen the second one and didn't know there was one to see.
- **Tapping a question mark says where they could be,** which is one city or any of them, and it never says who. The
  ones who only work in one city have got its emblem in the corner.
- **“You and Doris” only has things that happened:** the first journey and the latest, the last thing she
  said about you, and the biggest story you've been in together, in the paper's own words. Progress from
  before this starts at nothing, because nobody had been counting.

## Thirty-five more drivers

From Costa's notes on new characters, 24 December 2026. Everybody in them drives in every city, next to the
thirteen who were there first. Booking, the road and the money work the way they did.

- **Three lines each are word for word from the notes:** the one on their card, one for when something
  happens and the one as you get out. `test/cast.test.ts` holds them to it. Six of them have been changed
  since: all three of Barry Burst's, and one each of Zip's, Momentum Bird's and Gearshift's. The rest is ours.
- **Every trait does something, and says what.** The same test reads the numbers in the description and the
  numbers in the rules, and they have to match.
- **Each of them has an encounter that nobody else can have.**
- **Ten of them have more to them than traits.** They change, make deals or need feeding. Whatever they've got
  too much or too little of is a gauge on the map. It says what it's doing to you now, and tapping it says
  what it could turn into.
- **A gauge has its number on it, and so does the bad end.** Costa's brother couldn't tell what Dollop's bars
  meant or how close it was to starving. Now it's “Hunger 2/5”, with “Starving at 4” underneath and a
  warning on every step from there. He suggested 2/4, but there are five steps, and it can be hungrier than
  starving. It's the same for anybody whose gauge is better empty. The gauge also used to wait for “Carry on”
  before it moved, so for a moment it disagreed with the “+1 Hunger” underneath it. Now it moves with it.
- **An empty square has an outline.** It used to be filled in with nearly the same colour as the panel, so Hexa's
  gauge looked as if it had two squares, and then a third one turned up (Costa's brother, issue 33).
- **Hexa sulks after the first stop, unless you do something about it.** The gauge had three squares and started
  empty, so on the first two journeys the sulk only came when there was nothing left to roll for, and the third
  square was no worse than the second. Now there are two, and it starts with one of them full (issue 33).
- **A gauge explains itself once.** The first time you're waiting for somebody with one, or in the car with them,
  its card opens by itself. After that it's there when you tap the gauge, and it's the same card. It isn't
  counted as read until it's been closed, so a phone that rings in the middle doesn't use it up. Everybody
  who'd played already gets each of them once as well.
- **You know what it costs before you ask.** The button has the money, the minutes and what it does to the
  gauge, now and later. One you can't use says why. If all it does is move the gauge, and the gauge can't go any
  further, you can't use it, so nobody pays for a sandwich that does nothing. A bun does more than that, so Dollop
  can always have one.
- **A gauge's card is always in the same order** (issue 45): where it is now, what each step does, and what moves it, with
  a line for each. What moves it is the four results and a number, from the best to the worst, and next to those whatever
  you can ask for. Each number is everything that happens at a stop like that. Ruts gets angrier at every stop and more
  so at a bad one, and it says “Rough +2” and not “+1, and 1 more”.
- **Some gauges are how you left them** when you get in again later the same day. Barry Burst stays fed,
  Gearshift stays worn out, Dollop stays hungry and Jiyoon keeps her streak. The next day it's forgotten.
- **What you owe follows you.** A wish from Clementine takes 1 off every roll, whoever's driving, until it's
  paid. It's 1 in every cab, hers included (Michael, 26 December 2026:
  2 in hers was something nobody could follow, and it came from the trait she hides). It's one wish at a time, at ƒ20. It was up to
  three, at ƒ20, ƒ30 and ƒ40, with a table on her card (issue 14), but hardly anybody met her often enough to owe
  three, and it was a lot to read. Don Meteretti wants his favour back on a later journey. Both are on the screen the whole time, and
  whatever's still owed at the end of the day comes out of what you've got left.
- **Some names have changed since,** on 24 December 2026: Carrie Mehome, Clementine Wishwell, Dollop, Roland
  Rocket, The Smudge and Don Meteretti. Their ids are what they were (`missBehave`, `madoria`, `pompom`, `rex`,
  `blur` and `vito`), because that's what a save goes by.
- **Stars go up to five** (see “Five stars” at the end), and the ratings in Costa's notes weren't used. The euros are florins, and go by how far it is like everybody's.
- **Two traits have another name.** The Smudge's Impatient is Overshoots and Mr Snooze's Lucky is Oddly lucky,
  because somebody else had a trait called that and it did something else.
- **You meet more people and know each of them less.** After five days a player's ridden with about 17 of
  them, where it was 11. So things come out a journey or two sooner than they did, and the first secret's on
  about day seven, where it was day six.
- **It's about as hard as it was,** and it was tuned until it was. The simulator went from 37 days finished in
  a hundred to 35 for a new player, and from 10 perfect ones to 12.

What the ten of them do. The numbers are in `src/content/powers.ts`.

| Who | Gauge | What moves it | What that does | When it starts again |
| --- | --- | --- | --- | --- |
| Ruts | Rage | Every stop, and more when it goes badly | Better and better rolls. From Livid up, a good one breaks something and you pay for it | Every ride |
| Barry Burst | Power | Up when it goes well, down when it goes badly. Food | Mint and strawberry are faster and roll better, and strawberry burns some at every stop. Nearly full, you can ask for Extremely Vanilla: one enormous roll, a bill for the bumper and an empty Barry. Near the bottom he's hungry, and worse at everything until he's fed | Every day |
| Jiyoon | Combo | Up when it goes well. One bad result and it's gone | Better rolls | Every day |
| Voltage | Charge | Up when it goes well, down when it goes badly. Earthing it | Faster, with better rolls. Overloaded, she blows a fuse at every stop and you pay for it | Every ride |
| Clementine | Wishes owed | Up with every wish, down when you pay | A wish turns any roll short of Brilliant into a Brilliant one, so somebody who's winning has a use for it too. A Fine one keeps its money and tips. It's one at a time. Owing for it takes 1 off every roll in any cab, and there's something wrong with her smile | When you've paid |
| Don Meteretti | | | He'll have a word, and a bad result with the police or a criminal never happened. You owe him a favour | When you've paid |
| Hexa | Sulk | Starts at 1 of 2, and up at every stop. A deal or an ear rub empties it | Sulking, which is when it's full, takes 1 off every roll. Its deals are a better roll, no disasters, or having it all again, each with small print to pay on arrival or in minutes | Every ride |
| Gearshift | Wear | Up whenever it changes shape. Down with a service | Taxi's faster, Robot's good with people and animals, Heavy's good with roads and engines and bad in narrow streets. Worn out, it rolls worse and drops parts you pay for | Every day |
| Lady Overdrive | Energy | Down with every protocol, and by more once you've set off | A protocol lasts the ride: faster, safer, or knowing how the dice will land. With no energy left her rolls are a bit worse | Every ride |
| Dollop | Hunger | Up at every stop. Down with a bun or a cake | Full, it rolls better. Starving, it rolls worse and you buy it lunch at every stop. Anything you feed it comes with a surprise | Every day |

### When one of them changes

From Costa's brother's notes of 24 December 2026. Ruts could be in an absolute road rage when you got there and
look perfectly calm about it on the results.

- **You see it happen.** Reading how it went comes first, and the gauge says what's coming. Once you've carried on,
  the old picture holds on for a second, rattles, and goes. The new one's got its name across it for as long as it
  takes to read. When you've asked for it yourself it's straight away, in the mirror or on the road.
- **It stays as long as it's true,** on the results, in “On the way” and in their dossier while they're driving.
- **If they've changed back they look like themselves,** and there's one line about it in the driver report.
  Somebody who left you on the way gets theirs after the last thing that happened with them.
- **Only the ones you couldn't miss:** Ruts from Livid up, Barry's three flavours, Voltage overloaded, Clementine
  after two wishes, Gearshift in Robot or Heavy Mode, Dollop starving, and Evelyn at high water. A combo or a
  sulk is on the gauge, and that's enough. Having a `report` in `content/powers.ts` is what makes it one.
- **It's for looking at.** Nobody's any stronger, and nothing takes any longer.
- **Ruts gets the whole city.** The first time he's Livid on a ride the map goes dark red, his eyes go past,
  and there's an eclipse over the streets. Then the amber comes on underneath it, and it was a traffic light.
  Costa's brother asked for an eclipse, and a red one over a man in a rage is somebody else's picture, so this
  is ours. It's over in three seconds. The way there, the signs, the names and the taxi can be read all through it,
  nothing flashes, and there's none of it for anybody who's asked for less movement or has hardly any map.
- **Everybody waits at a red light.** The taxi stops and so does the clock, as they do for an open card, so it costs
  nothing and you always get to see it change. Costa's brother sent a clip of it being cut off by the next stop, and
  that was happening six times in ten. Nobody waits if there's no light on their map.
- **And drums.** They go over his own tune, in its time, with more of them once the amber's on, and they fade with the
  light. Costa's brother sent a track he likes. Nothing's taken from it: the rhythm is ours, and so is everything that
  plays it. No drums for anybody who's asked for less movement, because there's no light either.

## Two who stream and two who sing

Costa's brother asked for them on 24 December 2026 (issue 17): Tattie Jackett, Misty Overcast, Lyra Limelight and Viola
Tantrum. They drive taxis in every city like anybody else, and he settled which of them does what.

- **A donation's a gauge.** Good rolls bring Tattie donations, and at 3 her next roll gets 3 added. Bad stops bring Misty
  hers, and at 2 her next roll gets 3 added and can't be a disaster. The good end uses up all of it, which no other
  gauge does (`Form.spends`). Neither of them has any buttons, because nobody can make Chat do anything. They keep what
  they've got until the end of the day.
- **They start the day one short.** Tattie's mum sends the first two, and Chat sends Misty's first one early. They
  started with nothing in 0.22.0, and most rides were over before it came to anything: one in eight with Tattie, and one
  in ten with Misty. Now it's used on about half of them or more. That still leaves drivers with as many stars who get
  you there on time more often than either of them.
- **Misty's go by the stop and not by the dice** (`Meter.undiced`). Anybody careful takes the safe way out with her,
  because she hasn't got many stars. That often goes badly and never had any dice in it, so nobody sent her anything.
  Tattie's still go by the roll. People do roll with her.
- **Misty's comeback is the point of her** (Michael, 26 December 2026, who didn't enjoy riding with her). It added 2,
  which on a one-star driver only took a roll to Even, and she lost 1 after every good roll. Now it adds 3, which nearly
  always shows High, and there's no penalty. She's got one trait on show. It's used as often as before, on about six
  rides in ten.
- **What Chat says comes from them.** There's never a message, a name or a number of viewers on the screen that could be
  taken for a real one.
- **The singers sing after two good stops on a ride,** and then the count starts again. It's five seconds with no words
  in it, one song each. One time in three the other one joins in over the radio, and that's a duet: they take turns, and
  finish together. It's only for fun. It changes no dice, no time and no money, and it has dice of its own, so the day
  goes the way it would have.
- **They finish it at the kerb.** Only about a quarter of the rides that get to a second good stop have three seconds of
  road left after it. So a song that starts on the last stretch carries on over the results. With another stop a couple of
  seconds ahead they wait for the one after, and if one starts in the middle of a song, that's the end of the song. Nobody
  sings with the inspector behind them.
- **You get the whole song at the end, if you've earned it.** His brother liked Lyra's and said it was short (issue
  39). On the road there's hardly ever room for more, so that one stays at five seconds. When she gives you 4 stars or
  more, she sings all of it on the results screen: twelve seconds, with the tune twice, a different second half and an
  ending. It takes the place of her goodbye. If she's got something new to tell you she says that first, and if she's
  still singing from the road she finishes that first. Leaving the screen or turning the sound off stops it. The other
  one still joins in one time in three.
- **She breaks into it when she talks as well.** Each of them has a few lines with a “la” in them: when she says yes, on
  the way, and as a second goodbye for the rides that didn't earn a song. Anything that's written as “la” is sung, on
  the first notes of her own song, and the longer it's written the longer it's held. Their first goodbyes are his, word
  for word, so those are as they were.
- **It's the only thing you can hear while it lasts.** The theme makes way, whoever's singing doesn't talk over herself,
  and tapping her gets nothing out of her. With the music off nobody sings anything, and she says it all like anybody
  else.
- **The screen glows round the edge while they're at it:** lime for Lyra, violet for Viola, and half each for a duet. It
  keeps time with the music, so without the music there's no glow. It never says anything that isn't in her bubble too,
  so nobody needs the colours. It's never there for the streamers, or for anything else in the game.
- **It's been checked against the guidance on flashing (WCAG 2.3.1), and not only called gentle.** It's one pulse a bar,
  which is about one every two seconds, for three pulses. The limit is three flashes in a second. It never goes out in
  between, neither colour's a red, and it's a line three pixels wide with a soft edge. That was working it out and not a
  certified test, so work it out again before making it faster, wider or brighter.
- **It was worked out again for the whole song,** which is the same pulse seven times instead of three. If one song runs
  straight into the other, the two pulses nearest to each other are 1.3 seconds apart, so it's still less than one a
  second. What's new is that it's on for longer than five seconds, and anything that moves by itself for that long needs
  a way to stop it (WCAG 2.2.2). There are two: the sound button on that same screen, and the switch below.
- **There's a switch,** called Music Border Effect because that's what he asked for, next to the button for the music on
  Home. It opens a card first, because a picture of a glow doesn't explain itself. It's on until somebody turns it off,
  and the phone remembers. If the phone's been asked for less movement it's off, and the card says why.

## Four from science fiction

Costa's brother asked for them on 24 December 2026 (issue 34): Sergeant Mariner, Driver Guy, Commander Flockhart and Una
Ware. A lot of their lines are his, and so are their colours.

- **They're ordinary drivers.** They're in every city, with the same kinds of skill as everybody else, an encounter each
  and a tune each. No new gauges, forms, money or screens.
- **They're ours.** He named films, games and tracks that he likes, and nothing's been taken from any of them. What each
  of them must never wear is at the top of their part of [cast.md](cast.md).
- **Mariner's in capitals,** all of it, and nobody else ever is. His lines are shorter to make up for it, and
  `shouts` puts a name in capitals when he's the one saying it. Where the game's talking about him it doesn't shout. In a
  headline he's written like anybody else.
- **Driver Guy never speaks.** `silent` puts what he does in italics wherever anybody else would be quoted, and with no
  quotation marks: the card, the ride, the results, the front page, the chat and the gossip. You hear his armour instead of
  a voice, one move for each sentence. He's left out of two encounters where the driver says something.
- **Una's sunglasses are never explained,** and there's never a joke about what she can see.
- **Driver Guy's guitar is made the way that a real one is:** a string, turned up far too loud, squashed flat twice, and out
  through a speaker in a wooden box. It's in code like everything else that you hear, and the phone makes it once.
- **Claude picked** which skills they've got, what they're each hiding, their prices, their encounters, what's in their
  dossiers and what's on their radios.

## A car that catches fire

Val Headfirst is the first of the Movie pack (Michael, 26 December 2026). Val rolls three dice and keeps all three. If
the dice by themselves come to more than 12, the car catches fire, and the next roll is one die. A choice with no roll
doesn't put it out, and it doesn't follow anybody into the next ride. Each time it catches, the player's paid ƒ10, which
stays off the buttons until they've seen it happen. It's a meter of 0 or 1, so the dashboard says it's on fire before
anybody chooses.

## Regulars

From Michael, 27 December 2026. Twelve drivers everybody starts with, on the home screen in a section of their own above
the packs. They've had good feedback. `REGULARS` in `packs.ts` has who.

- **They're Costa's first thirteen without Gloria,** who's in the Movie pack: Terry, CABBY, Dr Voss, Doris, DJ Handbrake,
  Steve, Vesper, Norman, Tiny, Kev, Keith & Marge and Sister Bernadette.
- **Nobody else in Normal City turns up until level 8,** which is after the last city. Brenda and Gary wait too. Another
  city brings its own local drivers as well as the regulars. A passenger from before 25 December 2026 has everybody.
  Half of new players get there on day 7 and nine in ten by day 8, in the balance check's bot games.
- **Vesper only works nights,** so there are eleven by day.
- **They don't gossip about anybody who can't turn up yet.**
- **The card for more drivers shows twelve of them,** because there's no room for the rest.
- **Rebalanced on 28 December 2026,** one at a time, with Michael picking each change. Three have one star (Terry, CABBY,
  Dr Voss), three two (Doris, DJ Handbrake, Steve), three three (Vesper, Norman, Tiny), two four (Kev, Keith & Marge) and
  Sister Bernadette has five.
  - CABBY loses a minute at every stop, while its terms are accepted, and takes 2 off traffic and finding the way.
  - Dr Voss takes 3 off later rolls, and was 2. You buy her a ƒ5 coffee at every stop.
  - DJ Handbrake has no talent any more. Perfect pitch is gone.
  - Steve takes 2 minutes to write up a roll that goes well.
  - Norman's Local expert adds 1, and was 3.
  - Tiny's delays last 25% longer, while she apologises.
  - Kev drives 15% faster, and was 25%. His price came down from 1.3 to 1.1.
  - Keith & Marge drive 15% slower, and were 10%.
  - Voss and Keith & Marge moved to the Guild, Norman to Crown and Bernadette to Velocity, so that the three companies
    stay level at every rating.
- **Later:** unlocking packs one at a time.

## Character packs

From Michael, 26 December 2026. Some drivers go together, and the home screen shows them by pack under everybody else:
the Sci-fi pack and the Movie pack. `packs.ts` has who's in which.

- **A full pack is eight,** 1, 1, 2, 2, 3, 3, 4 and 5 stars (Michael, 27 December 2026), so that one day a whole day could be played with it. Both packs are full.
- **A place with nobody in it yet says it's to be released,** and isn't counted until there is somebody.
- **The Sci-fi pack's newcomers** (Michael, 27 December 2026) are One-Shot Wally and The Anthropomorph on one star, and Anita Payday and Queen of Glades on two. Flockhart went up to four and Una Ware to three, on the same figures as before.
- **It's only a way of showing them.** Nothing's locked or bought, and nobody turns up any more or less often.
  They're out of the main grid, and still count towards everybody you've met.
- **Later:** playing a day with one pack, and anything to do with buying. Proposed, and not yet agreed: it opens once you've met all eight, only they turn up, three at a time with at least one of one or two stars, and they come back sooner.
- **A pack mixes its abilities** (Michael, 27 December 2026): some fixed, which are always the same, some random, and some
  situational, which count when something's true.
- **Not many slow drivers** (Michael, 27 December 2026). Three out of eight is the most.
- **Every driver tests inside their star band** (Michael, 27 December 2026), measured the way the Movie pack was, below.
- **No two drivers in a pack share a drawback** (Michael, 27 December 2026).
- **An ability fits the driver's joke** and reads in two short sentences (Michael, 27 December 2026).
- **Changes are agreed one driver at a time,** and built only when Michael says “go” (27 December 2026).
- **The Movie pack is the baseline** for the others: 21 stars, and about 20 appointments added up across the eight (27 December). That's 2,000 bot days each, with nobody else about, at the same price and dice, and with the bot told that everybody has three stars. It judges an offer by its stars, so without that a change of rating changes the answer.

## Cutting in

From Michael, 27 December 2026. Getting round an encounter, and stopping a bad result, used to be a line that was easy to
miss. Now a card cuts in over the screen with the driver on it, like the ones in a fighting game (`CutIn.tsx`).

- **Nobody taps it.** It's there for a couple of seconds, the clock stops, and it goes.
- **The die is the real one.** Anything left to chance here is in sixths, and the card says what it needed. So it's a die
  and not a percentage.
- **A miss is shown too,** except when it's down to something the player hasn't found out about yet.
- **A sure save gets the same card with no die.**

## Perks that change what's worth doing

From the file about synergies that Costa sent on 24 December 2026: things should combine, so that you
look at a driver and think that's going to be interesting. The perks there were gave you a bit more
money, time or luck, and none of them had anything to do with who was driving or what happened on the
way. Four more do.

- **The Godfather** adds 1, then 2, then 3 to rolls with criminals. The file says 20, 40 and 60%, but
  dice only take whole numbers. With a two star driver it's the difference between going well four times
  in ten and eight times in ten.
- **Person of interest** adds the same to whatever's going on in the city, when you run into it. That
  makes going through the parade worth it. It isn't for everything that happens in the meantime, because
  something's going on for six encounters in ten and it'd be the only perk anybody wanted.
- **Early bird** pays for minutes, so somebody fast can be worth the money.
- **A strongly worded letter** pays when it goes badly or a driver cancels, so somebody terrible can be
  worth it as well, if you've got the time.
- **Each rank has a name, and takes the place of the last.** The name is what goes on the dice, so you
  can see when it was you and not the driver.
- **Nothing pays you for sticking with the same driver.** Nobody should lose out by trying somebody new. The taxi
  companies come closest, and each of those is a third of the drivers there are (see below).
  **Keep the meter running** lets you, and charges for it: ƒ10 when a ride's over, and whoever brought you
  is on the next list. The fare's still extra. It was Mike's idea.
  - They take one of the usual places, stay as long as they ever would, and come back even if they
    otherwise wouldn't have yet. It's for that one list, so new faces or a shift change can lose them.
  - It goes on the receipt you're looking at. You can't pay it if that leaves too little for any ride,
    and it isn't offered after the last journey or when nobody got you there.
  - Paying for somebody good with ƒ100 or more in hand gets a new player a perfect day about two more
    times in a hundred. From ƒ60 it's no help, because more days end with no money.
- **None of them is the one to have.** On its own, all three ranks of the first three get a new player to
  the end of about one more day in ten. Leaving three minutes earlier is still worth twice that. The
  letter hardly helps with finishing. You just lose with more money.

**On the home screen they're in three groups:** permanent bonuses, abilities and special perks. MikeFot asked for
that. Special perks are the ones with names for their ranks and whatever beats the inspector. No shame sits with the
abilities, because it's no use without one. The groups are only for looking at: picking a perk and what it does are the
same as before.

**They're pictures, and tapping one says the rest.** It was a list with nothing to open, but with every perk that was
more than half of the home screen. MikeFot said yes to folding it on 25 December 2026
([issue 3](https://github.com/CostaFot/dice-and-taxis/issues/3)). They're in rows of seven, like the drivers. The dots
under a picture are how many times you can pick it, and the filled ones are how many times you have. What it's called,
what it does and whether there's a button for it are on the card. The drawings have dark lines, so at night what's behind
them is lighter than a card usually is. How it looks is Claude's.

Five encounters came with them, because there was only one with a criminal in it. The city's gangs are
well organised, polite and not very good at it. They're about that and not about where anybody's from.
Anybody who'd have a word to say to them has one. Don Meteretti's got one in all five, because he knows them.

**A perk for the weather, and one for each city that isn't open from the start.** MikeFot asked for those on 26 December
2026. The golf umbrella adds 1, then 2, to every roll while there's weather of any kind, pleasant or not. It's on top of
Person of interest, which is only about running into what's going on. The visitor's lanyard, guild membership and tide
table add 1 to every roll in Future, Fantasy and Eldritch City. One rank each, because every roll in a city is far more
than one kind of encounter. They're offered once that city's open, and they're listed by district, so they can't work
anywhere else. Eldritch City still has no inspector perk. How it all looks and reads is Claude's.

**A really good excuse pays half, and doesn't save the day.** It used to let you miss one more appointment, and
MikeFot said on 26 December 2026 that it broke the rule for game over. It did worse on a short day, where there are only
two appointments, so it couldn't end early at all. Now an appointment you miss still pays half, whether or not anybody
turned up for you, on top of any travel insurance. That's something to book the next ride with. A day that was already
under way keeps its extra miss, and anybody who owns it has the new one from their next day. Half is Claude's, and it's
`EXCUSE` in `tuning.ts`.

## Three taxi companies

From Costa's brother, in [issue 3](https://github.com/CostaFot/dice-and-taxis/issues/3). Every driver works for one of
three companies, and they're the same three in every city. What they're like, who's whose rival and the quarter are his.
The numbers are Claude's, 25 December 2026, and they're `LOYALTY` in `tuning.ts`.

| | Rival | What its drivers do for you |
| --- | --- | --- |
| Crown & Co. | Velocity | ƒ5 off what they ask for, and never less than ƒ10 |
| Velocity Unlimited | The Dragonback Guild | Everything takes a twentieth less time, which is about a minute |
| The Dragonback Guild | Crown & Co. | 1 more on the first roll of a ride |

- **It's the stars you got from the driver that count,** and not the ones the driver's got. Five is 8 points, four is 4
  and anything less is nothing. It's once for each journey you finish, late or not, and nothing for one you didn't.
- **The rival takes back a quarter of what was really given,** rounded down. So it's 2 or 1, and nobody ever has to
  wonder where half a point went. If there was only room for two points, it's nothing. The third company never minds.
- **Points go from nothing to a hundred,** with a name for every twenty: Stranger, Recognised, Preferred, Trusted and
  Favoured. Only the first step changes what they do for you. After that it's what they call you.
- **You see it in five places.** The results have a line under the driver's rating, with a sentence more when a company
  has you down as something new. The home screen has a small card for each, and tapping one says the rest. A dossier says
  who they drive for. A driver's card has their company's paint behind their picture when you're booking, with its emblem
  in the corner. Tap that for the company's name, what it's doing for you if it is, and how many points you've got with it.
  The last place is your own picture. A ride that changed nothing gets no line, and once all three are at a hundred there
  isn't one again.
- **Each company has a paint** (MikeFot, 26 December 2026): blue for Crown, orange for Velocity and green for the Guild.
  A small emblem was too easy to miss when picking a driver. It's `--livery-*` in `palette.css`, and it's a second way of
  telling them apart, not the only one: the three emblems are still three different shapes.
- **The favourite's hard to miss.** Its card at home is painted all over, and your picture wears its jacket, with a frame
  in its paint and its emblem. It goes by who's picked you every four days, and not by the standing called Favoured. It's only on the picture at home, and it doesn't change your photo.
- **The home screen counts today's points,** but what a company does for you is what it was this morning, so a card can say
  “From tomorrow”.
- **It only works with that company's own drivers.** So there's never more than one of them on a ride, however many
  companies like you, and who's driving still matters more than who they drive for.
- **It's settled before the day starts.** Points from today count from tomorrow, so no price changes halfway through.
- **None of it shows or does anything for the first three days.** The points count from the first one. Somebody new has
  enough to learn. After the third day the companies have a card on “New today”, with all three mascots and whatever you
  get from them already.
- **It's in the prices, the times and the dice that were already there.** A company's name goes on the dice the way a
  perk's does. There's nothing to spend and nothing to manage.
- **Everybody's in the company that suits who they are,** and nobody was changed to fit. Each has as many drivers with
  each number of stars as the others, or one fewer. Nine moved when everybody was rated again. The reasons for the first 64 are
  [on the issue](https://github.com/CostaFot/dice-and-taxis/issues/3#issuecomment-8050079080).
- **Somebody who was already playing starts from nothing,** because nobody had been counting. The companies introduce
  themselves after their next day. `companiesAfter` on a save is how many days that is.
- **Crown & Co. has a brass plaque and a pigeon.** Reginald's from the brief, and so are the colours. The emblem's a
  plaque, and the crown on it's a cab, with checkers round the bottom and a light on top. Mascots don't drive.
- **Velocity has a dial and a hare, Brisk.** The needle's gone past the edge of the dial. Brisk is sandy, with goggles and a
  stopwatch, because delays are personal.
- **The Dragonback Guild has a cartwheel and a dragon, Brindle.** The wheel's got horns and a tail. Brindle's a pack animal,
  so it's on all fours, with a saddle and a checked blanket.
- **Their emblems are three different shapes,** a plaque, a slant and a wheel, because on the booking screen there's only
  room for a small one.
- **The Guild's name and Brisk's are Claude's,** because the ones in the brief belong to other games. Costa's brother
  said yes to both. They're only written down in `companies.ts`.

How it came out, from simulated players over 40 days each. They get days finished out of a hundred:

| Days | 1–4 | 5–12 | 13–24 | 25–40 |
| --- | --- | --- | --- | --- |
| No companies | 43 | 63 | 82 | 92 |
| With them | 43 | 70 | 85 | 95 |
| Always the same company, whichever it is | 38–46 | 58–67 | 73–81 | 88–90 |

The first two rows are 160 players each, on version 0.31.0. The last is 40 for each company, on 0.29.0, so it's rougher: a
few days either way don't mean anything.

- **They help most on days 5 to 12,** by about 7 finished days in a hundred. After that it's about 3. There's nothing
  in the first days, because that's when nobody's introduced.
- **All three together are worth about 8 finished days in a hundred to somebody new,** over 400 days. One by itself is
  too small to measure that way.
- **Picking the right driver beats sticking to one company** once they've all been introduced, by 3 to 12 days in a hundred.
- **All three like you in the end.** After 12 days you've got 70 to 90 points with each, and after 20 it's a hundred. A
  company thinks less of you about once in 20 days. Costa's brother has been told, and asked if he minds.

## Four days that go round

The other half of [issue 3](https://github.com/CostaFot/dice-and-taxis/issues/3). His brief has a track of four days: the
third has a special event, and at the end of the fourth a company recognises you. The rest is Claude's, 25 December 2026.
The rules are `track.ts` and the numbers are `TRACK`.

- **A day is a game.** His brief says the track resets when the run ends, and a run here is one day. So it's any four days
  you play, one after another, and then it starts again. He was asked, and that's how he meant it. A bad day counts as much
  as a good one, and a week off changes nothing.
- **It starts when the companies introduce themselves.** That's day 4 for somebody new, so the first big event is on day 6
  and the first favourite's picked at the end of day 7.
- **On the third day something big is on, and it's on the way to your first appointment.** The appointment's chosen so that
  it is. After that the day goes on like any other. It takes the place of whatever would have been drawn for that journey.
- **Something big is an event or something strange** that isn't common. Weather and strikes are everywhere, so they aren't
  on the way to anything. The two things that hardly ever happen can't be promised, or they'd happen all the time.
- **Each city has its own,** and “Which city?” says what it is where the line about the city usually goes. It goes
  through all of them before one comes back, and starts with any that have never happened to you.
- **After the fourth day, the company that gave you the most points in those four makes you its favourite,** and what its
  drivers do for you is doubled: ƒ10 off, about two minutes, or 2 more on the first roll. It's for four days, whatever the points do in the
  meantime. The other two carry on as they were.
- **It was the company that liked you most, until 25 December 2026.** All three get to a hundred by about day 20, and from
  day 23 it was a tie every time. Costa's brother said yes to going by the four days. The total, the names and what they get
  you are as they were.
- **It counts what a rating would have given you,** less what the rival takes back, even if the company's already at a
  hundred. If it only counted what the total moved by, it'd be nothing for all three in the end, and another tie. It can go
  below nothing. It's `won` on a save, and the card about the four days shows it.
- **Somebody who was in the middle of the four days** has it worked out from their history, which has the day and the stars
  of the last ride with every driver. It only misses anybody they rode with twice.
- **If it's a tie, you choose,** on “New today”. You can't start another day until you have, and if you leave, the home
  screen asks again.
- **If none of them gave you anything, it's ƒ20** to start the next day with, once. The fourth day's never nothing. The
  card doesn't mention it, because hardly anybody will ever see it, and “New today” says what it's for when they do.
- **It's one strip above the companies on the home screen:** four stops on a road, with what's coming up next to them. The
  day's own number and its five stamps are at the top, so the strip only says “Day 1 of 4” when nothing's going on.
- **A favourite has a heart.** Stars are what drivers give you. “Favoured” is his name for the top step and it isn't the
  same thing, so the card says “Favourite” in its place, and the points stay where they were.

How it came out, from 100 simulated players over 32 days each, on version 0.33.0. They get days finished out of a hundred:

| Days | 1–4 | 5–12 | 13–24 | 25–32 |
| --- | --- | --- | --- | --- |
| The companies, and no four days | 44 | 68 | 85 | 92 |
| With the big event | 44 | 71 | 86 | 92 |
| With the favourite | 44 | 71 | 88 | 93 |
| With both | 44 | 72 | 87 | 93 |

- **It's worth 2 to 4 finished days in a hundred,** until about day 24. A couple of days either way don't mean anything
  with this many players.
- **The day with the big event is no harder than the others.** They finish it as often, with about as much money.
- **It was a tie about three times in five** when it went by the total. Going by the four days it's about once in a hundred,
  and they finish as many days: 49, 74, 86 and 93, from another 100 players on version 0.42.0. Before that it was 50, 74,
  88 and 90, on 0.34.0.
- **The Guild gets picked 43 times in a hundred, Velocity 37 and Crown & Co. 18.** That's about how often people ride with
  each of them, and Crown & Co. had the fewest rides before there were any companies.
- **Nobody ever got the ƒ20.** Somebody always gives you something in four days. It's there for a run of very bad days.

## The inspector

From Costa's brother, 24 December 2026, in [issue 6](https://github.com/CostaFot/dice-and-taxis/issues/6). Inspector
Yesterday is after you for driving without a permit. It was sent in next year and turned down last year. He's the same
brass man in every city, in a filing cabinet, an office with legs, a dragon with number plates or a diving bell.

- **He comes every 4 to 6 days, and he's only in one city at a time.** It was 9 to 11 until 26 December 2026, when
  MikeFot said he didn't show up often enough. On the 4th, 5th and 6th day since you last saw him, one city's marked
  “Unusual activity detected” on “Which city?”, and that's the only one he can be in. From Costa's brother, in
  [issue 31](https://github.com/CostaFot/dice-and-taxis/issues/31).
- **He starts where you were last,** from 27 December 2026. “Another day” leads to the same city again and again, so
  somebody with a favourite could miss him for weeks. The day he's due, the mark is on the city you spent your last full
  day in. MikeFot's idea.
- **Every other day it's another city, picked at random,** and never the same as the mark before. Cities where he's
  never caught you come first, because that's where there's still something of his to collect. It was each open city in
  turn before.
- **Which of the three days he's there from is picked after each visit,** so it's one chance in three on the first, evens
  on the second and certain on the third, if you're in the right city and the day lasts long enough. Once you've seen him,
  or the three days are over, the count starts again.
- **Whether you meet him is mostly up to you.** Somebody who follows the marks meets him as often as everybody used to, and so
  does somebody who never leaves one city. Somebody who picks cities without looking meets him less than half as often, and
  somebody who always goes anywhere but the mark never does.
- **If you lose him, he's back the next day.** He's in another city that's open, for certain, and he's there again the day
  after that if you lose him again. Go anywhere else and he gives up, and the 4 to 6 days start from that day. Go where he
  is and have the day end before he turns up, and he's still looking. With only one city open, he comes back to that one.
  The bots have all four by the first time they meet him. From Costa's brother, in
  [issue 40](https://github.com/CostaFot/dice-and-taxis/issues/40): waiting ten more days wasn't any fun.
- **The mark doesn't say it's him, unless you lost him yesterday.** The same notice is on the day's map, with whatever else
  is going on, until he's after you. Its card says it may be nothing, because it often is. There's no name on it and no
  chance. On the day after you've lost him it says “The inspector's here” in both places, because you know who
  it is.
- **You're told before the clock starts,** and you haven't picked a driver yet. The quicker the taxi, the likelier you are
  to lose him. It's never certain and never hopeless, and losing him pays nothing. The
  best chance was 75% until 26 December 2026, when MikeFot said he was too easy to shake off. It's 60% now.
- **“Inspector activity detected” is about the journey.** It's a red warning between the map and the drivers, and it says
  the same whoever you're looking at. How likely they are to lose him goes underneath, in the same three words as
  everything else. It was a small white label on the map before, and Costa's brother didn't notice it
  ([issue 25](https://github.com/CostaFot/dice-and-taxis/issues/25)). The map gives up the room for it, and then the jokes.
- **He has a tune, and it's the same backwards as forwards.** It's on his clockwork, it's in every city, and it goes under
  the driver's own music and not instead of it. It starts when you set off and builds as he closes in. When he stops you
  it's nearly all his, and faster, and once it's settled it fades and the driver's comes back up. Nothing in it jumps out
  at anybody. It's no louder than the driver's was, because there's a choice to read.
- **He takes the place of an encounter you'd have had anyway,** so a day with him in it isn't a longer one. He's never on
  the first journey or the last. He isn't on the second either, because that one can be so short that he'd gone again in two
  seconds. On the third and fourth he's behind you for about twelve.
- **It costs about a quarter of an hour when it goes badly,** which is nearly a miss by itself. It never ends the day by
  itself. The issue had him ending it, and Costa's brother agreed to this instead.
- **It pays ƒ50 or ƒ75 when it goes well.** That's about what the third and fourth appointments pay, for one
  encounter. It goes well about two times in three, with no perks at all.
- **There's one perk for each of the first three cities, and each adds 1.** You're only offered it once you've met him
  there, because before that it'd be a perk against somebody you've never heard of. They all work in every city.
- **Losing him is something you see.** He stops for something that's more important than you are, and he's left behind on the
  map with it. The red strip turns green, says “You've lost him” and what he's stopped for, and stays until you get out.
  He used to vanish, with a line on the map that was easy to miss ([issue 40](https://github.com/CostaFot/dice-and-taxis/issues/40)).
- **Villains on the home screen has a place for each city and nothing to win.** Each one's filled in once he's caught you
  there. If you've only ever lost him there, it's his shadow and “You got away”, and there's no card to open. Somebody who'd
  played before that was kept has all of theirs if he's ever caught them, and shadows if he hasn't.
- **The game's as hard as it was.** The bots finish as many days with him as without him.
- **He isn't the start of a system.** There's one of him, and everything he says is in one file.

## How hard it is

Measured with `npm run simulate`, which plays thousands of days with bots that only see what
a player sees. The "human" one is the one to balance for.

- A new player gets to the end of about two days in five, and keeps all five appointments on
  about one in six. Losing is the normal result, and still earns points.
- The first two appointments are gentle, and the last one is the hardest. The usual first
  finished day is the second.
- With every perk, nearly every day is finished and about seven in ten are perfect. Perks make the
  end reachable. They don't make it automatic.

That's from 300 days of each on 25 December 2026.

## How the open questions in the city brief were answered

- **Districts** have a Meterborough name and a plain one: Layby-on-Sea is the harbour. The
  eight are the brief's eight.
- **Route exposure** is one rule: a condition counts where your line crosses it. The
  stretch of road inside an affected district is slower, and an encounter uses the
  conditions of the district the car is in when it happens. Something with a place of its own
  counts on its own roads and a street or so either side. Prices and driver supply follow
  where you're standing.
- **Route choice** is one tap, before booking, and only when both ways have something going for them.
  See Choosing.
- **Odds** are one draw per journey, not one per condition, so events can't pile up. At
  most two ordinary conditions run at once. A rare or legendary one pushes the others out
  for as long as it lasts.
- **In the prototype:** heavy rain, dense fog, the Festival of Lids (the parade), football
  derby, transport strike, zombie outbreak, alien invasion and the Deep One. The rest of
  the brief's shortlist is on the board. (See "Four cities" for what's been added since.)

## A best day to beat

MikeFot, 26 December 2026: the best score didn't matter, so make it a goal, maybe with something permanent at the end of
it, and show the last few days as a chart. The reward and the numbers are Claude's.

- **Four scores to beat in one day,** `GOALS` in `tuning.ts`. Each is worth one extra perk, once. It's a perk you'd
  have got later by levelling up, so nobody ends up any stronger than the list allows.
- **It goes by `best` on the save,** so days from before this count. Somebody whose best is 1461 is owed two at once.
- **A goal pick doesn't use up a level pick.** `perksOwed` adds the goals on top of the level.
- **It’s at the bottom of the home screen,** because higher up it pushed things that matter more off it (MikeFot, 26
  December 2026). The button with bars on it, at the end of the row with the day on, scrolls down
  to it. On the map it was too close to the sound buttons. It isn’t a cup, which looks like achievements.
- **The chart is the last ten days,** and it starts empty, because older days weren't written down.
- **With every perk taken** the goals stop being mentioned. The best day and the chart stay.

## Old encounters coming back

From MikeFot, 26 December 2026: a high-level passenger wins too much. From level 12, six common encounters can come back
harder, once you have had the first one: -1 on the dice, costlier when they go wrong, better paid when they go right,
and none of the trait specials. At most one a journey. `returns.ts` has them and `COMEBACK` in `tuning.ts` how often.

Deadlines tighten too (MikeFot, 26 December 2026): from level 15, a minute comes off every journey for each three levels
past 12, six at most (`TIGHTER`). Every two levels was too big a drop.

The cities ramp as well (MikeFot, same day), so there's a reason to take a high level somewhere harder. Each city takes
minutes off its deadlines (`CITY_TIGHTER`), for everybody, and since 28 December 2026 (Michael) each journey has its own,
so that full and short days both get harder in even steps (“What a typical player has”). Normal City gives half a minute
back on the last journey. Future City takes 1 to 1.75, Fantasy City 2 to 2.75 and Eldritch City 2 to 2.75. From level 18 the ramp
doubles (`CITY_GROWS`), because at a high level the small one didn't show. Each city's card has stars for it
(`DIFFICULTY`) and the best day there (`bestIn`).

## Going back

The phone's back button and the back swipe get out of one thing at a time: a card, a dossier, then the screen, which
goes to the home screen. A page of the home screen goes to the home screen. From the home screen itself it leaves the
game. It never brings anything back, so a roll that's happened stays happened, and a day that's left this way is
carried on with like any other (`src/ui/back.ts`).

## The Movie pack

Michael, 26 and 27 December 2026. Who they are is in [cast.md](cast.md). The ratings and abilities were agreed one at a time.

| Stars | Driver | What they do |
| --- | --- | --- |
| 1 | Dennis Nobody, new | Delays last a quarter as long again. Hiding: adds 3 to crowds. |
| 1 | Gloria Flash | Adds 0 or 1, going by who she’s looking at, and every stop takes a minute longer. |
| 2 | Shelley | Takes 3 off her first roll of a ride and adds 2 to the rest. Hiding: adds 2 at the last stop of the day. |
| 2 | Colin | Never a disaster or brilliant, adds 1, two dice the same are rough, and every stop costs ƒ10. |
| 3 | Ruby | Drives 15% faster, and a brilliant roll costs 3 minutes of autographs. |
| 3 | Val | Three dice, kept. Over 10 sets the car on fire. Drives 15% slower. |
| 4 | Dash | Drives 25% faster and adds 3 while late. Over 12 then trips him. |
| 5 | Mr Hush | Adds 2 to every roll, and 3 more once anything's gone wrong. |

- **Only Val drives slowly.** It was five, until Michael said to cut them, so that a day with the pack doesn't crawl.
- **Final girl** used to add 2 to her first roll of the day's last ride. A final girl makes it to the end.
- **What a driver says about being on fire** is said once a ride, now that Val is alight more often.
- **Val and Dash changed companies,** to the Crown and the Guild, to keep the three level. Dennis drives for the Guild.
- **Dennis's two lines of his sheet** were approved. Claude wrote the rest of him, and drew and scored him.
- **Claude picked** their prices and temperaments, their lines beyond the ones Michael approved, their pictures and music.
  Claude also took Flockhart’s price down from 1.05 to 0.9, to go with her two stars, and Good shepherd now adds 4 to
  crowds, animals, traffic and finding the way, where it added 3 to the first two, because Michael said that she was too
  weak.

## Five stars

Michael, 26 December 2026. Playtesters found that the three-star drivers were very strong, and asked why they weren't
out of five.

- **Everybody's rated by what they can do,** and there's no quota. A bot rode 1,200 days with each of them and nobody
  else, with everybody's dice and price the same, and counted the appointments out of five that it was on time for.
  A plain taxi gets 1.42. Under 1.75 is one star, under 2.25 two, under 2.75 three, under 3.5 four, and anything else
  five. That made 8, 18, 23, 18 and 7. It's a bot, so anybody with a meter or something to ask for may be out by one.
- **Stars add to the dice:** −1, nothing, nothing, +1 and +2. Below four it's what a driver does that sets them apart.
- **Fares:** 0.7, 0.95, 1, 1.05 and 1.1 times the going rate. One and two are a bit under what they were, because they
  were to have a small boost.
- **Four and five stars cost a flat extra,** ƒ20 and ƒ35, whatever the distance. See “The best aren’t a given”.
- **Of every hundred on offer:** 32, 32, 23, 9 and 4 on the first journey, and 28, 28, 27, 12 and 5 on the last. Three
  stars wait 12 to 21 seconds, and four and five 10 to 18.
- **It's a little harder.** The bot that reads the cards finishes about 37% of full days in Normal City, where it was 39%,
  and 92% of short ones, where it was 94%.
- **On a card,** all five stars are along the bottom of the picture, filled or empty, and the company's emblem has moved
  to after the name. Whoever's picked has a thick line round them instead of a tick. Somebody new is a yellow dot.
- **One-stars were about 10% stronger from 27 December 2026** (Michael), who found that they felt too weak, and that
  Wally's −4 was too harsh. Wally takes 2 off later rolls, Carrie, Dennis and Wally’s delays are a quarter as long again and not half,
  Gloria adds 0 or 1, the Influencer and Reverend Tuesday are 5% slower and not 10%, Mr Gloopkins's hugs take half a
  minute, Gillworthy adds 1 to conversations and animals, and the Anthropomorph drives 5% faster. Terry and Pablo were
  already there. Queen of Glades, on two, takes 1 off in weather and not 3, and adds 2 to arguments and errands,
  which takes her a bit over the two-star line. Michael asked for that, so she keeps two stars
  though she measures 2.50.
- **Neither pack fits** one of each number of stars and a second one or two, and the roster is to be put right later.
- **Barry Crumb is Terry Crumb,** because there were two Barrys. His id is still `barry`, which is what a save goes by.

## The best aren’t a given

Michael, 28 December 2026: higher stars are meant to be harder to get, so a new player not affording a four or five
star driver is no reason to make one cheaper. The balance of money is to be looked at again later.

Michael, 27 December 2026. A five-star driver asked about ƒ45 of a new player's ƒ80, so booking one on the first
day was no decision. He wants booking them to be something you try for, without spoiling the balance.

- **ƒ35 on top for five stars and ƒ20 for four,** before discounts and vouchers. On a new player's first journey a
  five-star usually asks about ƒ75, where it was ƒ40. It's flat and not a bigger multiple, so that it weighs less on
  a long ride late in the day, when you've been paid a few times.
- **Four stars started at ƒ10 extra and went to ƒ20** the same day, because at about ƒ45 they were still an easy
  choice. Now they usually ask about ƒ55 on that first journey.
- **Every appointment pays ƒ10 more,** to make up for it. Over 1,000 new players' days in Normal City, the bot that
  reads the cards finishes 33 in 100, where it was 34, and the quicker one 39, where it was 40. In Eldritch City it's
  22, where it was 25, and 26, where it was 29.
- **The bots book five stars about half as often** on the first journey.

## Testers

MikeFot asked for this on 27 December 2026, to find the choices that people always make the same way. The events are
in `src/ui/events.ts` and the sending is in `src/ui/analytics.ts`.

- **Only with `?tester=nickname` in the address, and only after a yes.** Without it nothing's shown, recorded or
  fetched, even on a phone that's said yes before, so the bots never set it off. With it, a card says it's a test
  build and asks, by itself once and after that from the line on the home screen, which is also where to stop.
- **Every choice goes with what else was on offer,** because an option that's always picked only means something next
  to the one that wasn't.
- **It's Google Analytics, exported every day to BigQuery,** which keeps each table for 60 days on the free plan.
  Nothing's sent from `npm run dev`, or from a day started with `?seed`, `?city` or the like.


## What a typical player has

Michael, 28 December 2026. Short days open after the first few days, so the cities are balanced for somebody with a few
perks, and not for somebody brand new. `TYPICAL` in `scripts/balance/rules.ts` has each city's level and perks, and
`node scripts/difficulty.ts --typical` plays full and short days with them.

- **Cities get harder in even steps,** one for each difficulty star. A full day goes by how many are
  finished, and a short day by how many keep both appointments. `TYPICAL` has the numbers. Michael picked the gentle steps the same
  day: full days 55, 51, 47 and 43 in a hundred, and short days 46, 43, 40 and 37.
