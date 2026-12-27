# Writing

How to write anything a player reads. Costa wants it irreverent and properly funny, and funny in more
than one way. Whose voice is whose is in [cast.md](cast.md).

## Two voices

**The app** is polite, competent and unaware that any of this is odd. It writes the encounters, the
receipts, the notices, the traits, the conditions and the front page. It says what happened, plainly, and
never lets on that it's funny. It doesn't swear. It's only the sign outside that does.

**The drivers** are people. Everything in a bubble or in quotes is one of them talking. No two of them are
funny in the same way, and most of them don't know they're funny at all.

## Clear the first time

This goes for everything anybody reads, whoever's saying it. Costa's brother asked for it, first about the papers
(issue 13) and then about all the rest (issue 29). Write for somebody who's half paying attention, on a bus, and whose
first language might not be English.

- **They get it on the first go.** The joke can take a second. What happened can't. If you have to go back to the
  start of a sentence, so does everybody, so read it out loud.
- **Nothing's left out for the reader to put back.** If a step's missing, they stop to look for it. “He hasn't had a
  hot breakfast in four years” needs to say first that he films it.
- **Every sentence is a whole one,** with somebody in it doing something. Short is good. “No soul. Good shoes.” is
  fine as well, because it's how people talk and nobody has to guess the rest. “Rang his nan. Spanner.” isn't.
  A verb has somebody in front of it: “They ate the sweet”, and not “Ate the sweet”. That goes for reviews too, where the
  passenger is “they” if they aren't “you”. Only `cancelReason`, which is a box on a form, and Driver Guy, whose lines
  are stage directions, leave it out.
- **“It”, “that”, “one” and “they” have something to point at,** and it's in the same piece of text. A line gets read
  by itself, so it can't lean on the line that came before it last time. A heading only helps if it's always right there,
  the way a fact's is in a dossier.
- **Everyday words, and one meaning at a time.** A pun's fine if the plain meaning works without it. An idiom that
  only makes sense in Britain has to be clear from what's round it.
- **A clear line isn't a flat one.** Keep the voice and the odd detail, and fix the sentence round them. If it's
  already clear, leave it alone.

| It was | It is |
| --- | --- |
| He hasn’t had a hot breakfast in four years. By the time it’s been filmed, it’s lunch. | He films his breakfast before he eats it, and that takes all morning. He hasn’t had a hot one in four years. |

## Writing a driver

Start with the person and not with the joke. What would they notice here? What would they get wrong? What
are they proud of? It's usually in there. A joke that's had a driver's name put on it afterwards always
sounds like one.

Write five and keep one. Keep it if:

- **Nobody else could have said it.** Cover up the name. If it could be anybody, start again.
- **It's about something in particular.** “There's a sandwich in the glovebox. It's holding the engine
  in” is funny. “This car's falling apart” is only information.
- **It isn't one of their other lines in a different hat.** Read all of theirs together, and then everybody's.
- **It can be said out loud, in one breath.**
- **It's true.** It fits what's on the screen, and it never mentions something that didn't happen. The
  player's a passenger and not an old friend, and drivers don't know anything about their life.
- **It's better than what's there.** A good line stays.

They don't all have to be jokes. Kind, worried, formal and very tired are all funny on the right person, and
so is somebody who's simply pleased. If everybody's being sarcastic there's only one driver, with a lot of
cars. Swearing's fine from a driver who would.

## Where each line turns up

| Line | When | So |
| --- | --- | --- |
| `quote` | On their card until you know them, and on the home screen | It's how everybody meets them |
| `accept` | They've said yes. It's up until they get to you | Say something about them, or about what you're in for |
| `reject` | They've said no | It's the offer that's wrong, not the player |
| `leave` | They've gone before you booked them | It's a notice, so it's the app talking |
| `idle` | On the way, before anything's happened | It's the best place to get to know somebody. Each one's about something different |
| `says` | Something's just started | Nobody knows how it ends yet. It's said at everything with that tag, so it can't name a thing that's only there sometimes: a speed camera is `police`, and there's no officer. `default` has to fit anything at all, and it's what they say at most stops, so it's at least four lines and each one's a different joke. A tag can have a few as well |
| `saysAt` | The same, at one encounter in particular | For when the usual line is good and doesn't fit there, or when there's a better one. A driver's own encounter usually needs it, because what they'd say has just been said for them. When hardly anybody's fits, it's the encounter that needs `saysAs`: which of its tags they can talk about, and `[]` is none of them |
| `good`, `bad` | After everything that happens, and quoted in the paper | People see these the most. They have to work after a goose, an arrest and a flat tyre, with nothing round them |
| `cancelReason` | “Reason given: …”, and in the paper | It loses its capital letter in the first one |
| `cancelNews` | The headline for it | It's the app again |
| `farewell` | As they drop you off | It can't say how the day went |
| `review` | At the end of the ride | It's what they made of you. A driver can love you on the day you miss a wedding |
| `report` on a form | On the results, for a driver who's turned into something you couldn't miss | It's the app, and it comes straight after the name of whatever they turned into. `still` is for when they are, and `was` for when they aren't, or left you on the way. It doesn't know how the ride went |
| `how` in a theme | In their dossier, while the band plays | It's the app. It says who's playing and one odd thing about it, and it's true of what you can hear. It's three rows at most, and it can't give away anything that's still blacked out above it |
| `chat.ts` | Now and then, in place of what they'd have said as they set off or after something's over | See “Drivers talking to you” |
| `gossip.ts` | The same, as they set off | See “Drivers on each other” |

What a driver's hiding can be hinted at in any of these and never said. `npm run screens` finds a line that
gets cut short on somebody's phone.

## Writing the app

- **Say what happened, and stop.** The odd part goes last, and nothing comes after it to explain.
- **It's as calm about a tentacle as it is about a toll.** No exclamation marks, and nothing's “crazy”.
- **It's never unkind to the player.** It can report that it went badly. It can't have an opinion about it. The home
  screen is the one exception, below.
- **An encounter's text is 150 letters at most,** and a headline's 38. `npm test` counts.

### What it says about today

The line on the home screen, one for each day (`EVERY_DAY` in `words.ts`). Costa's brother wrote the first few himself
(issue 47), so this is the one place where the app blames the player, loses its nerve and talks about being read.
“5 appointments today. You did this to yourself.” is his favourite, and it's the one to measure against.

- **It has the number of appointments in it,** and nobody could think there was anything else to do today.
- **They go from dry to panicking,** in the order they're in. A new one goes where it fits and not on the end.
- **It blames them for the diary and for nothing else.** Not for how they play, or for how yesterday went.
- **The first day's isn't a joke.** It's the first thing anybody reads, and it's there to get them into a taxi.

## Writing for the two papers

The city's two papers comment on the Detour's story on a day worth remembering, and every line is somebody's. They can
be wrong about what it means and never about what happened. If two of them could have written it, it needs another go.

| | | |
| --- | --- | --- |
| The Red Light | Rex Ruckus | Sensationalist. It's a scandal, an outrage or a cover-up, and it's usually the taxis' fault. He demands inquiries, he has sources, and he's always cross about the wrong part. He's writing it and not shouting it |
| The Gilded Gazette | Penelope Worthington | Refined, restrained and politely cutting. “One”, and never “I”. Reviews a disaster as if she'd been to dinner there. She's fond of anybody with manners, robbers included |
| The Optimised Times | Vera Voltage | It's all good news, and there's an official word for it. She doesn't lie. She just won't call it a crash |
| Null Signal | Patch Null | Short sentences, and it's no accident. They're suspicious of the thing next to the thing |
| The Bent Quill | Marnie Thistle | Explains what everybody knows, carefully and wrong. Never sarcastic, never mean, and often left with a question |
| The Royal Chronicle | Barnaby Scribble | “We”. It was done properly once, with a trumpet. He gives the year |
| The Drowned Herald | Cordelia Dredge | “We”. Whoever's under the harbour is about to get up, and has been for thirty years. She's never frightened. She's looking forward to having them round, and she's thought about where they'd sit |
| The Rational Observer | Leonard Plinth | “We”. There's an ordinary reason for everything, and it's usually the pipes. It's always harder to believe than what happened. He's patient about it |

These go for all of them, and for any paper that comes later. Costa's brother's rule for the page is on issue 49: make
the event clear, make the reporting funny, then stop writing.

- **It's one piece of writing.** The headline, what happened, and then the two of them. Read all four together, in that
  order, and by the end of the second everybody knows what went on.
- **What happened is one plain sentence** that says who did what, for somebody who wasn't there. No joke, no opinion,
  and nothing that the encounter didn't say. 115 letters at most.
- **A comment's one or two short sentences,** 73 letters at most, which is as long as Rex's below. It's about that event,
  and it makes sense without guessing what the journalist means. If it would do for another event as well, it isn't
  finished.
- **Ask who every “it”, “they”, “ours” and “one” is.** Cover up everything except the comment and the sentence above it. If
  there's more than one answer, say the name. If the headline has a word like “averted” in it, the sentence says how.
- **Two different ways of being wrong.** If both of them are being sarcastic, one of them's out of character. The joke
  comes from who's talking and what they always think, and not from an odd detail that's been added.
- **If there's only one good comment in it, leave it out.** Something else will lead that day. Nothing has to be covered.
- **Whole sentences, short ones included.** A question's fine. If the last one says why the one before it was funny, it goes.
- **The personality's in what they say.** Nobody types a word in capitals, unless that's its name. One exclamation mark
  at most, and only in The Red Light. Most of his don't need it.
- **Only what happened.** They can have opinions, theories and long memories. They can't add anything to the day.
- **They don't all end the same way.** Not every line in the Gazette needs a “one” in it, and not every one of
  Rex's ends with a question. Read ten in a row.

One of each, the way it's printed:

| | |
| --- | --- |
| The headline | Engine noise was a duck |
| What happened | The noise in a taxi’s engine turned out to be a duck, and the taxi went much faster without it. |
| Rex Ruckus | “How many more taxis are hiding ducks? We demand a search of every engine!” |
| Penelope Worthington | “Dinner parties also improve once a certain guest has left.” |

## Drivers on each other

What somebody says about another driver is mostly about themselves: who they look up to, who owes them
money, what they've misunderstood. A list of insults isn't gossip. Take the facts from what's already
written about both of them, and don't make up a history that nobody else knows about.

Secrets are off limits. [cast.md](cast.md) says what each driver's is about, and only their dossier gets to
tell it. If yours comes close by accident, change yours.

## Drivers talking to you

It's a remark and not a conversation. Nobody waits for an answer, and it never asks for one that matters.

- **Everybody has their own idea of who you are.** To Nyx-9 you're a parcel, to Sir Pouncealot you're the quest
  and to DJ Handbrake you're the crowd. Start there, and most of the line's written.
- **A line about a choice only knows what kind it was:** a gamble, the safe one, the one that costs money, or
  shouting. It has to be true of a toll, a goose and a marrow. If it needs to know which, it's a `saysAt`.
- **It has to be at least as good as what it's in place of,** which is their `idle`, or their `good` or `bad`.
- **“You paid”, “you again” and “we're late”** have opened a lot of these. Start somewhere else if you can.
- **No names.** If it's about another driver it's gossip, and it goes there.

## What's never the joke

- **Anybody's body, face, age or skin,** and that includes the player's. What they've chosen to wear can get
  a kind word, now and then.
- **Where somebody's from, what they believe, who they love, or a disability.** Nobody's accent is spelled out.
- **Being poor, homeless, ill, frightened or bereaved.** Mr Mortimer is funny about tape measures. He isn't
  funny about anybody's loss.
- **Real people and brands.** The shows in cast.md are a hint about rhythm. Nothing gets borrowed from them.

Dark is fine. Point it at vanity, hypocrisy, forms, terrible ideas and things that don't exist.

## Used up

These have been done, and mostly more than once. A few of the drivers' catchphrases are built on them, and
those stay.

- “I've done it for less than that” and “I've been paid more than that to stop”, as a no.
- “That wouldn't buy one…” and “that wouldn't cover the…”, as a no.
- “That's not a this. That's a that.”
- “Hold on to something. Not that.”
- A boast, and then “small ones”.
- Something suspicious, and then “just making conversation”.
- Blinking, in a review.
- “Yes. Hold this.” “Yes. Don't touch that.”
- “There. Nobody…”, when it's gone well, and “That's going in the…”
- Nine, eleven and nineteen, as the funny number, and Thursday, as the funny day.
- “Textbook.”
