# Get in the Fkin Taxi

A comedy roguelite played inside a taxi app. You've got five appointments, a bit of cash and
no car. A web game for phones, in portrait.

It was called Dice & Taxis until 24 December 2026. The repo, the folder, the Linear project, the
Railway project and the address still have that name, and so do the keys in `src/ui/slots.ts` that progress
is kept under. Changing a key loses whatever's under it, unless you move it the way `moveIn` does.

- [docs/brief.md](docs/brief.md) is the concept, including the city state edition.
- [docs/decisions.md](docs/decisions.md) is what was settled since, and where the game departs
  from the brief. Read it before changing a rule. Update it when you do.
- [docs/writing.md](docs/writing.md) is how the words are written, and [docs/cast.md](docs/cast.md) is who
  every driver is: how they talk, what's funny about them, who they know, and which way their music goes.
  Read both before you change anything a player reads, and the second one before you give anybody a tune.

## Board

Issues go in the Linear project **dice-and-taxis** (team COS), label `lab`. The `board` skill
has the commands. Follow-ups become issues there before the session ends.

## Commands

| | |
| --- | --- |
| `npm run dev` | The game on http://localhost:5173 |
| `npm test` | Rules and content checks |
| `npm run simulate -- 400` | 400 days for each kind of player. `-- 400 future` plays them there. Run it after touching `tuning.ts`, or what any condition does |
| `node scripts/balance.ts` | What isn't what was expected of the drivers, the packs, each city and journey, how fast things open and the numbers in `tuning.ts`, going by `scripts/balance/rules.ts`. It never says what to do about it. `kev doris` after it does those two, and `kev=4` judges him as four stars. About an hour for everything. The `balance-police` agent runs it, and `driver-creator` makes drivers and checks them with it |
| `node scripts/difficulty.ts` | How hard each city is for each kind of player, journey by journey, and what's going on when it goes wrong. `future` does one city. About twenty minutes for all four. `--typical` plays full and short days for a player with a few perks. The `difficulty-evaluator` and `city-balancer` agents run it |
| `npm run screens` | Every city to choose from, every driver, everything they can turn into, everything they say about each other, everything that can be going on in the city, the biggest sums, everything there is to choose, the wordiest front pages, with and without the city's two papers commenting, on up to five sizes of phone, then a few days through the real buttons. Lists whatever spills, overlaps, gets cut short or moves when you tap a driver. Needs Chromium and about half an hour. `ONLY=cast,choices npm run screens` does just those parts, and the parts are at the bottom of the script |
| `npm run sounds` | Plays every sound into a file, sets how loud each one is in `src/sound/levels.ts`, and lists any that are silent, won't stop or can't be heard on a phone. Run it after touching a sound. Needs Chromium and up to three minutes |
| `npm run themes` | Reads every driver's theme and says what's wrong with it on paper. Then it plays them all, turns each one up or down until they're as loud as each other (`src/sound/themes/volumes.ts`), and writes [docs/themes.md](docs/themes.md). `npm run themes -- doris kev` does only those, `--paper` doesn't play anything, `--balance` only says whose tune is buried under their own band, and `--save=folder` keeps the recordings with a picture of each. Run it after touching one. Needs Chromium and up to ten minutes |
| `npm run instruments` | The same for what the themes are played on (`src/sound/themes/trims.ts`). Then run `npm run themes` |
| `npm run listen` | Makes a page with every theme in every city, to listen to and mark. It's `/listen.html` while you're developing, and `/listen/` on the site |
| `npm run build` | Typecheck, then build to `dist/`, with the listening page in `dist/listen/` |
| `npm run ship` | Brings in main, builds, tests, tags the version and puts it live. See Shipping |

For looking at rare things while developing:

- `/?stage=future` starts days in that city without asking, `/?city=aliens,rain` with those conditions,
  and `/?seed=7` repeats a day. `/?chase=1` has the inspector on the first journey, and `&again` is for
  somebody he's met. `/?unusual` marks a city and puts him in it, as on the days he could come, and `&again` is
  for the day after somebody's lost him. They apply when a day starts, so finish the current one first, or switch to
  an empty passenger.
- `/?comeback` brings an old encounter back, harder, on every journey. They're in `src/content/returns.ts`.
- `/?open` has every city and driver open, whatever level you're on. A passenger from before 25 December 2026 has that
  anyway, so to see how it starts for somebody new, use an empty one.
- `/?feel` has a card with a switch for each change to how the game feels. They're all on until you turn
  one off. They work straight away, and the phone remembers them, so it's the same with or without `?feel` after that.
  `/?feel&seed=7` is for playing a day once with something and once without.
- `/gallery.html` has every drawing and a button for every sound on one page. `?only=portraits`,
  `you`, `scenes`, `press`, `icons`, `map`, `bursts` or `sounds` narrows it, `&scene=police,van` picks
  scenes, `&light=dusk` or `night` changes the time and `&city=rain` the weather. The bursts go off
  when you press them. It isn't part of the build.
- `/gallery.html?only=forms` is the drivers who change, in everything they change into.
- `/gallery.html?only=companies` is each taxi company's emblem and mascot, at the sizes they're used. They're in
  `src/art/companies.tsx`.
- `/gallery.html?only=events` is the map with things going on in it. `&city=market,flood` picks which,
  `market@2` picks which of its places, and `&stage=normal` the city.
- `/gallery.html?only=paper` is the front page after eight days that the bots played. `&seed=24,27`
  picks the days, `&style=1` which bot, and `&size=375x553` the phone.
- `/gallery.html?only=gossip` is everything the drivers say about each other, in the bubble. `&who=doris,kev`
  picks who's talking, and `&size=360` how wide the phone is. `?only=chat` is everything they say to the player.
- `/gallery.html?only=comments&stage=normal,future,fantasy,eldritch` is the front page for everything the two papers
  in each city have something to say about, and takes the same `size`. `?only=journalists` is who writes for them.

## Hosting

Live at https://dice-and-taxis-production.up.railway.app. The repo is public, and every push to
`main` goes live by itself within a minute or so. Finished work goes straight to `main`, with no
pull request (Costa, 23 December 2026), and by `npm run ship` and never by `git push`.

- Railway project `dice-and-taxis`, one service with the same name. It's a Railway Website: they
  serve `dist/` and there's no server running.
- There's no Railway config in the repo. It spots Vite and runs `npm run build`, which includes the
  typecheck but not the tests, so run `npm test` before pushing.
- Phones check for a new `index.html` on every visit and keep everything in `assets/` for good. Railway
  does both by itself. Don't put a `_headers` back to do it: that covers files that aren't there as well.
- Anything that isn't there gets `public/404.html`. Without one Railway answers with the game's own page,
  and a phone that asked for the code in the middle of a push would keep that page in place of it for a
  year. The script in `index.html` is for the few seconds when half of the site's new: it gets what's missing
  again and starts over, five times at most.
- The listening page is at `/listen/`, so that Costa's brother can hear the drivers' music (issue 39). Nothing in the
  game links to it, and it's built separately, so the game's own files don't change because of it.
- Progress lives in the browser and belongs to the address, so a new address starts everybody from
  scratch. Costa wants people to be able to sign in one day and have it kept for them, so `slots.ts` is the
  only file that knows where it goes.

## Shipping

Every push that changes the game is a version: a number, a tag and an entry in the change log (Costa, 24
December 2026). Whoever did the work writes the entry, as part of the work.

1. Put a release at the top of [src/content/changes.ts](src/content/changes.ts): the next number, today's date and
   a line for each thing a player could notice, with its ticket and its GitHub issue if it's got them. That's the
   only place the number is written down. Something new to do or look at is the middle number, and anything else is
   the last one. Something nobody could notice still gets a number and a line, such as “Tidied up behind the scenes.”
2. Commit it with the work, and run `npm run ship`. It brings in main, builds, runs the tests, tags the commit and
   pushes the two together. If anything fails, nothing's been pushed.
3. If somebody else shipped first, git finds a conflict in `changes.ts`. Keep both. Theirs has gone out, so it stays
   as it is, and yours goes above it with the next number. Commit the merge and run it again.

- **Never move, delete or reuse a tag that's been pushed.** Something wrong with a version is put right in the next one.
- **Only docs, tests or scripts?** No entry. `npm run ship` can tell, and pushes without a tag.
- **It's the app talking,** so docs/writing.md goes for every line. Players don't see the ticket or the issue.
- **Never put “fixes”, “closes” or “resolves” next to an issue's number,** in an entry, a tag or a commit. GitHub
  would close it.
- `npm run screens` isn't part of it, because it takes half an hour. Run the parts you've touched first.

## Layout

- `src/game/`: the rules. Plain TypeScript with no React, no DOM and no `Math.random`: a run
  carries its own random state, so the same seed and the same actions give the same day.
  - `engine.ts` has the only two ways in: `advance(run, seconds)` and `perform(run, action)`.
    Both change the run they're given.
  - A short day somebody chose has `quick` on the run. `slotOf` says which of a full day's five each of its journeys is
    like, so go by that and not `run.index` for anything about the time of day.
  - `run.ts` is the day and its journeys, `booking.ts` the drivers on offer, `ride.ts` the drive
    and its encounters, `progress.ts` what's kept between days.
  - `chase.ts` is when the inspector turns up and whether you lose him, and `markedIn` in `progress.ts`
    is which city he can be in. Once he's caught up he's an encounter like any other, so the rest of him
    is in `src/content/inspector.ts`.
  - `city.ts` is the four cities and the way from one place to another in them. `streets.ts` turns
    a list of named streets into junctions and roads. `trouble.ts` is what an event has done to them:
    what's shut, what's slow and what's near enough to notice. Junctions have numbers, and each city
    has a thousand of its own, so a route says which city it's in.
  - `powers.ts` is what a driver's up to besides driving: meters, what they've turned into, deals and
    debts. `atWork(run, ride)` is the list of everything that counts right now, traits included, and
    the rest of the rules only ever add that list up. `movesNow(run)` is what the player can ask of
    them, with what it costs.
  - `perks.ts` is the perks that are at work on a ride. They're in that list too, so a perk can do
    anything a trait can.
  - `companies.ts` is what the three taxi companies make of the player, and what their drivers do about it. That's in
    the list as well. The points are added up when the day's banked, from the stars on each result.
  - `track.ts` is the four days that go round: which one's next, the big event that's promised on the third and who
    picks them as a favourite after the fourth, which goes by what each company gave them in those four days (`won` on the save).
  - `time.ts` says how long you've got and how worried to be about it. Whatever reacts to the clock
    asks it.
  - `feeling.ts` reads a run and says how the player looks: `wear`, `sweat` and a `face`. Nothing in
    the rules looks at it. `you.ts` is who they are, and `poke.ts` what they do when somebody taps them.
  - `paper.ts` reads a finished day the way the local paper would: which story leads, who's in the
    photo and what else goes in. It's the same kind of thing, and nothing in the rules looks at it.
  - `gossip.ts` is when a driver says something about one of the others, and which thing. It has dice of its
    own, so it can't change how a day goes.
  - `chat.ts` is the same for what a driver says to the player: as they set off, or about a choice that's just been
    made. It never lands on a ride with gossip in it. `overheard` on a run is both, and they're told apart by id.
  - `edition.ts` is the city's two other papers. They don't come out: on a day worth remembering `paper.ts` asks them
    what they make of its story. `milestoneOf` in `progress.ts` says which days those are.
  - What opens at which level is `OPENS_AT` in `tuning.ts`, and `citiesFor` and `onBasics` in `progress.ts` say what
    that comes to. `unlocked.ts` is everything a day's brought that wasn't there before.
  - `familiar.ts` says how well the player knows each driver, what's come out about them and what's new.
    It's a count of the journeys they've finished together, and it never changes how anybody drives.
  - `likely.ts` turns a chance into High, Even or Low. That's all a player is ever told about one.
    `stakes.ts` is the time and money an option can win or lose, which is the rest of what's on its button.
  - `outlook.ts` is when a driver would get you there and what you'd have then, if nothing happens.
    Whatever guesses about a booking asks it.
  - `money.ts` has the one way to round money. `pay` in `run.ts` uses it, and is the only thing that
    moves any.
  - `tuning.ts` has every number that decides how hard it is.
- `src/feel.ts`: every number that decides how it feels, and what's on the card at `/?feel`. Nothing in the rules looks
  at it, and the one number they need gets put on the run (`grace`). How fast the taxi goes is worked out in `src/ui/driving.ts`, what a loss does in `losses.ts`, how a driver who cancels drives off in `getaway.ts`, and
  where the map's looking in `camera.ts`. `nope.ts` shakes the buttons that can't be used.
- `src/content/`: drivers, traits, encounters, conditions, appointments, abilities, perks, and
  looks for the player. Data only. `changes.ts` is the change log, and the version. `companies.ts` is the taxi companies and who drives for them. `packs.ts` is the drivers who are shown together at home, and the regulars everybody starts with. `powers.ts` is the drivers who change, make deals or need feeding,
  and `dossiers.ts` is who they all are once you get to know them.
  `paper.ts` is the paper's name, its adverts, its headlines for a day as a whole and what it prints on
  a quiet one. `papers/` has a file for each city, with everything its two papers have to say.
  `gossip.ts` is what the drivers say about each other, and what they make of each other. `chat.ts` is what they
  say to the player.
  - `cast/` is the 35 drivers who came later: `town.ts` is people from round here, `legends.ts` champions and
    anybody else who's very fast, and `wonders.ts` the ones who change, make deals or need feeding. Their traits
    are in there too, and so is the encounter each of them has to themselves, in `signatures.ts`. The pictures
    of them are in `src/art/cast/`, in files with the same names, and what they sound like is in `src/sound/cast/`.
  - `normal/`, `future/`, `fantasy/` and `eldritch/` have what belongs to one city: its streets and landmarks in
    `map.ts`, what goes on there in `conditions.ts` and what comes of it in `encounters.ts`. `eldritch/cast.ts` has
    its own six drivers as well. What can't go in Eldritch City is in [docs/decisions.md](docs/decisions.md). Its
    pictures are in the folder with the same name in `src/art/`, and there's a file with that name in
    `src/sound/` for its sounds and in `src/fx/` for what moves on the map. What Normal City had before
    there were others is still in the files they share. `cities.ts` has their cards and which are open:
    any that has appointments. `good-at.ts` says who “anyone who knows the city” is, and `districts.ts`
    which district in Normal City each of the others is most like.
- `src/art/`: SVG drawn in code. `kit.tsx` has the shared strokes, eyes and mouths. `bits.ts` is
  the exception: small things that fly about, drawn on a canvas. `press.tsx` is what they used
  instead of you, for each appointment, and `photo.tsx` what all of those have. `journalists.tsx` and `mastheads.tsx` are the two papers'.
  - The map is `CityMap.tsx`, with `buildings.ts`, `landmarks.tsx`, `taxis.tsx` and `happenings.tsx`,
    which is what's in the road and the sign over it.
  - While it's following a car the city is squares that get drawn once and slid along (`Squares`), because
    Firefox draws all of an SVG again whenever anything in it moves. Nothing in `City` may change from one
    frame to the next. Whatever does goes in the second SVG, with the route and the car.
    They come in one size, so while the map zooms it's the whole city, and they're got ready behind it from
    the moment the car's on its way to you. That's why the map's already at the ride's size by then, unless the
    car's a long way off: with nothing to zoom, waiting for them and the ride are both squares from the start.
  - A map isn't drawn until its size is known (`UNMEASURED` in `src/ui/hooks.ts`). Drawn at a guess first, it
    slides to the right place for a second on every screen, and in Firefox that's the whole city every frame.
  - Names are part of the city, and a route goes over it. `NamesOver` puts the ones it covers back on top, so
    whatever draws a `Route` also says which way it goes, with `along`.
- `src/fx/`: what flies about, and when. `bursts.ts` says what goes up at each moment, `air.ts` how
  it moves, and `Burst.tsx` sets it off. It's all drawn on one canvas in front of the phone, which
  does nothing while there's nothing in the air.
  - A canvas that comes and goes with a screen is a `Layer`, which gives its picture back when it leaves.
    Firefox keeps the picture otherwise, and after a few days that's a gigabyte.
  - What's going on in the city is drawn on the map instead. `outside.ts` has an entry for each
    condition and the loop that runs them, `weather.ts`, `crowds.ts` and `visitors.ts` are what
    they do, and `ground.ts` is what they draw with. Places are in map units and sizes in pixels.
  - `nearby.ts` is what a bit of the map does when it's tapped. A new city gets the ordinary answers, and its own go in `LOCAL`.
- `src/ui/`: the app. `store.ts` is the only place that holds state. It copies the run, lets the
  rules change the copy, and saves it with `slots.ts`, which has a place for each of the three passengers. A
  passenger is one piece with everything in it, and what's only about the phone (who's playing, the sound) isn't in
  there. `Passengers.tsx` is the list to pick one from. `Welcome.tsx` is the card that tells somebody new what they're here to do, once. `Where.tsx` is where you pick a city. `Unlocks.tsx` is the page
  with everything new on it, after a day. `FrontPage.tsx` is the paper and `headline.ts`
  sets the headline. It has a table of how wide each letter is, which goes with the typeface.
  `Comments.tsx` is what the city's two papers say on it. It comes in a piece of its own with their
  typefaces, and `rivals.ts` sends for it, so don't import it from anything that's always there.
  `Dossier.tsx` is a driver's file, and `Opens`, which goes over a picture of a driver and makes it
  something to tap. Every picture of one gets it. Give it `among` and there are arrows from each of those to the next.
  `SoundTest.tsx` is the part of it that plays their music. `request` and `send` in `desk.ts` start it and stop it.
  `Report.tsx` is the driver's part of the results: the one picture of them, their stars and anything new. It's an
  empty frame until somebody can see it. When everything on the results comes up is `SHOWS` and `RATES` in `cues.ts`.
  `Companies.tsx` is the three taxi companies: their cards on the home screen, and the line about them in the driver
  report. `WorksFor.tsx` is the one in a dossier, and the paint and emblem on a driver's card
  when you're booking. None of them shows before the fourth day.
  `Track.tsx` is the four days above those cards, and choosing between companies when it's a tie.
  `BestDays.tsx` is the chart of the last few days on the home screen, and the scores to beat.
  `Turn.tsx` is the moment a driver turns into something. It shows what's happened already, so nothing waits for it.
  `RedLight.tsx` is what the map does about it when it's Ruts. `RED_LIGHT` in `sound/cues.ts` has its times, and
  `lights.ts` stops the clock for as long as it's there.
  `Power.tsx` is a driver's gauge, the buttons for what you can ask of them, and what you owe anybody.
  Whatever a driver says goes through `Words` or `Speech` (`parts.tsx`), which puts it in quote marks. `byHand` on a
  driver is for one who writes instead.
  `Traits.tsx` is the badges, and `Card.tsx` what one of those or a gauge opens. `explain.ts` writes what's on it
  from the numbers, so it can't be wrong about them. `About` (`Card.tsx`) is what anything that opens during the day
  goes in, because it has the stopped clock in its corner. `Named.tsx` is an emblem and the label with its name on, and
  `CityEmblem.tsx` is that for a city.
  `analytics.ts` sends what testers choose to Firebase, and `events.ts` reads that off a run. `Tester.tsx` asks them
  first. It only exists while the address has `?tester=name` on it (“Testers” in [docs/decisions.md](docs/decisions.md)).
  `back.ts` is what the phone's back button does. A new page of the home screen tells it with `onPage` (`store.ts`).
  `cards.ts` stops the clock for anything with `popover="auto"` on it
  and makes sure that a tap to close one doesn't press what's behind.
- `src/styles/`: `palette.css` has every colour and typeface, apart from what each city is painted with,
  which is in `cities.css`. `app.css` is the layout, `countdown.css` the time running out, `you.css` the
  player, `power.css` gauges and debts, `paper.css` the front page, `comments.css` what the two papers say on it, `dossier.css` the drivers' dossiers,
  `report.css` the driver report, `companies.css` the taxi companies, `track.css` the four days, `brief.css` the five stamps, the next appointment
  and whatever's going on, `where.css` choosing a city, `unlocks.css` what's new, `emblems.css` the cities' emblems,
  `soundtest.css` the sound test, `welcome.css` the card somebody new gets, `buttons.css` the edge round anything you can press,
  `map.css` and `art.css` the drawings.
- `src/sound/`: every sound, made in code the way the drawings are. No files, nothing downloaded.
  - `kit.ts` is the tools, `band.ts` the instruments, `props.ts` horns, engines and crowds.
  - `effects.ts` is the app, the dice and how things went, `scenes.ts` what happens to the car,
    `boot.ts` the boot with the perks in it, `cast.ts` and `speech.ts` how the drivers talk,
    `tunes.ts` the hold music and every car radio, `march.ts` winning, `changes.ts` a driver turning into something or doing
    what they've been asked. `oddities.ts` is what plays in the band and isn't an instrument.
  - `cues.ts` decides what to play by comparing the game now with a moment ago, and `desk.ts` plays
    it. The rules don't know there's any sound. Something they can't see happen, like the boot
    opening, asks for its own with `play` from `desk.ts`.
  - `themes/` is the drivers' own music. `drivers/` has a file for each of them, with one tune and a band
    for each city. `theme.ts` is how one goes: an opening with the tune in it, a middle that can go round,
    and an ending. On a ride nobody gets to the ending, because the tune carries on over the results. `orchestra.ts` is the instruments, `samples.ts`
    works out what their notes sound like, and `write.ts` is shorthand for writing parts. `pit.ts` gets a
    band ready while you wait for the car, and `worker.ts` does the sums out of the way of the screen.
    None of it's fetched until somebody's on their way.
  - `themes/rage.ts` is the drums that go over a tune while the lights are red. The rhythm's in the driver's own file.
  - The inspector's music goes under theirs. `themes/inspector.ts` is what he plays, and `shade.ts` fits it to whoever's
    driving: their speed, their bars, and the key it clashes with least. `scoreFor` says how close he is.
  - What lands on the screen lands in `cues.ts` as well. Move one and move the other.
- `scripts/`: the bots and the simulator, and the checks that look at the screens and listen to the
  sounds.

Files run in Node as they are, so imports carry their `.ts` or `.tsx` and types are erasable
(no enums, no parameter properties).

## Adding things

The `driver-creator` agent (`.claude/agents/`) takes a driver from pitch to portrait, words, music and figures.
The other agents there are `words-checker` for anything a player reads, `screen-checker` for anything they see,
`balance-police`, `driver-rebalancer`, which proposes three measured fixes for a driver who's out of balance,
`city-balancer`, which does the same for how hard a city is and builds the pick,
`difficulty-evaluator`, and `ship`, which puts finished work live when somebody's asked for that.

- **A driver:** who they are, in [docs/cast.md](docs/cast.md), before any of their lines.
  Then an id in `DriverId` (`types.ts`), an entry in `drivers.ts` and a portrait in
  `portraits.tsx`. Draw it next to the others, in `/gallery.html?only=portraits`: a head that fills the middle, a
  nose and brows, shading on the hair, and something of their own. The background is the colour of their car, so
  nothing big they wear is that colour. Traits come from `traits.ts`. Every driver hides one. `says.default` wants four lines
  or more, because nobody says the same thing twice on a ride until they've run out. They also need a voice and
  a horn in `cast.ts`, a radio station in `tunes.ts` and a theme. They say their lines by themselves.
  (There are a lot of them, so each of those files gets most of its drivers from a `cast/` folder.)
  They drive for one of the three companies, in `WORKS_FOR` (`companies.ts`). Pick the one that suits who they already
  are, out of the ones with the fewest drivers with as many stars, because the tests keep those level. Stars go from one
  to five, by what they can do (“Five stars” in [docs/decisions.md](docs/decisions.md)).
  A line in `says` turns up at every encounter with its tag. Where it wouldn't make sense, `saysAt` has
  one for that encounter's id. Where hardly anybody's would, the encounter's `about` leaves the tag out.
  `cancelNews` is what the paper says when they don't turn up. `farewell` is for as you get out, and can't
  say how it went, because it might not have. If they're in a pack, add their id to it in `packs.ts`. With a `city` they only work there. Who
  they are goes in `dossiers.ts`, with three facts in the order they come out. The titles are on show from
  the start, so they can't give anything away. Then give them something to say about at least five of the
  others, and three of the others something to say about them.
- **Something one driver says about another:** a line under them in `gossip.ts`, with `${'kev'}` where the name
  goes, or `${full('kev')}` for all of it. Never type a name: the game puts it in, in the colour of their car.
  `needs` ties a line to a condition. It has to fit three lines of the bubble on a phone 360 wide, which is
  about 60 letters, and `npm run screens` says if it doesn't. It's only said when there's time to read it
  before anything happens, so anybody who drives fast needs a few that are nearer 35. If it's a story, it goes
  under “Stories they tell” in [docs/cast.md](docs/cast.md), so that anybody else who tells it gets it right. A
  line about somebody who only works in one city is only said there, so they don't count towards anybody's five.
- **Something a driver says to the player:** a line under them in `chat.ts`. `toYou` and `justThem` can come out at any
  time, `onTheWay` says what has to be true (`needs` is any one of these conditions, and `when` is all of these
  facts), and `picked` is about a choice: `chose` is what kind, and `went` how it turned out. A new fact goes in
  `Fact`, and `factsNow` works it out. It has the same room as gossip, and nobody else's name goes in it.
- **A talent:** `talent` on the driver, and how they came by it in `dossiers.ts`. It's an ordinary trait
  that's always at work, and nobody's told about it until they've done enough journeys. Keep it to about
  2, on something their other traits don't help with, and keep it to a few drivers.
- **A trait:** its id in `TraitId`, an entry in `traits.ts` and somebody who has it. If two of them don't fit
  on one line of the list next to “Hidden”, give the longer one a `short`. All of a driver's
  descriptions have to fit on four lines of the panel at 360 wide. If it's what somebody good at a city's
  conditions would have, it goes in `good-at.ts`. What it does is a
  mixture of `Effects` (`types.ts`), and the comments there say what each of them is. Something that
  isn't in there needs a rule in `ride.ts` or `booking.ts` and a test in `effects.test.ts`, but look
  twice first. Anything that costs the player goes on a trait they can see, not on a hidden one. If it's
  sure to change when you'd arrive or what you'd have then, `outlook.ts` has to know, or the offer panel
  guesses wrong. Its card says what the blurb leaves out by itself, and a new kind of `Effects` won't compile
  until `SAYS` (`explain.ts`) knows how to put it. `rules` is only for something that isn't a number.
- **A driver who changes, makes deals or needs feeding:** an entry in `POWERS` (`powers.ts`), with a
  meter, some moves, or both. What they turn into is a `Form` and what the player can ask for is a
  `Move`, and those are made of `Effects` too. The buttons work out what a move costs from its numbers.
  A meter needs an id in `MeterId`, because its card opens by itself once and a save remembers which have.
  A debt goes in `OWING`, and follows the player from cab to cab until it's paid. Their portrait gets `forms`,
  so somebody who turns into something can look like it. Every form and move has a sound in `changes.ts`.
  They don't turn up until level 8, unless they come with a city.
  A form that `shakes` the screen should be one that costs something to get to. One with a `report` is one you couldn't
  miss: `Turn.tsx` makes something of the moment, and the results have a line about it. `redLight` darkens the whole
  map as well, and there should only ever be one of those.
- **A perk:** its id in `PerkId`, an entry in `perks.ts` and a picture in `icons.tsx`. One that's at work
  on a ride has `titles`: for each rank, a name, what it does and the same `Effects` a trait has. Those
  need nothing else. One that changes what you start with goes in `loadoutFor` (`progress.ts`).
- **An encounter:** an entry in `encounters.ts`. `needs` ties it to a condition, `districts` to a
  place, `onlyTrait` to a driver, `settles` to a debt, and `specials` is where a trait beats the dice. `saysAs` is
  for when one of its tags is only there for the dice, and nobody's line about it would make sense.
  Reuse a scene or add one to `scenes.tsx` and `SceneId`, with a second or two of sound in
  `sound/scenes.ts`. Without one it gets a surprised pizzicato. Every way it can go needs its `news`,
  and it needs a `press`: the part of the paper it goes in, and what's on the left of the photo. What each
  outcome costs has to be fair (see Choices).
- **A headline:** 38 letters at most, hardly ever a “the”, no full stop, and never “you”, who the
  paper calls the passenger. It says what happened and doesn't let on that it's funny.
- **What the two papers make of it:** nothing, unless you want to. Then it can't lead on a day worth remembering, and
  something else does. If they've got something to say, it's in `covers` (`papers/normal.ts`), under the headline word
  for word: one sentence on what happened, then a line or two from each of them about exactly that. Change the headline
  and the tests will tell you. Something that can happen in every city needs its own in each. Read all four together.
  [docs/writing.md](docs/writing.md) has who's who.
- **A city's papers:** a file in `papers/`, two ids in `TitleId`, two journalists, two mastheads, and what
  each of them looks like in `comments.css`.
- **A city** needs an emblem in `EMBLEMS` (`icons.tsx`): one shape with an outline, which nobody could take for one of the
  others at 18px, or in grey. `Emblem` is the picture, for next to the name. Anywhere else it's a `CityEmblem`, which says
  the name when it's tapped. The level it opens at goes in `OPENS_AT` (`tuning.ts`).
  It also needs its own inspector: an entry in `INSPECTOR` and one in `AGAIN` (`inspector.ts`), a variant of his
  encounter, a scene, him from above in `src/art/inspector.tsx`, a perk with `after`, and something for
  the city's two papers to say about each way it can go. `ONLY=inspector npm run screens` looks at every screen he's on. It needs a band for him as
  well, in `INSPECTOR_THEME` (`sound/themes/inspector.ts`): the same tune on whatever they play there, written in D minor.
  `npm run themes -- inspector` turns it up or down.
- **A condition:** its id in `ConditionId`, an entry in `conditions.ts`, an icon in `icons.tsx`, an
  encounter that `needs` it, a headline in `news`, a sound in `NEWS_SOUNDS`, and something to see on
  the map, in `OUTSIDE` (`outside.ts`). Give it an upside. Look at the map with the whole city in view
  as well as close up, because there's only room for a few of anything from up there.
  - One or two of its effects have a `short`, in two or three words, which is all that the appointment says about it until
    it's tapped. An effect with `anywhere` counts even when the rest of it isn't on the way.
  - One that's in some districts, or slows some roads down, can be worth going round. Give it `ways`: what the
    two buttons say. It needs an encounter of its own for whoever goes through.
  - One that's in the road has `sites`: a few places it can be, each with the roads that are shut, slow
    or quick there. `{place}` in its effects is where it is today. It needs a picture in `HAPPENING`
    (`happenings.tsx`). The tests drive round every one of them, and say so if a way round's too long.
  - Who's good in it goes through `goodAt` (`good-at.ts`), so the same words always mean the same drivers.
- **A street or a landmark:** a line in the city's `map.ts`. Streets on the same level have a junction
  wherever they cross, and `npm test` finds anything you can't get to. `brisk` makes one quicker than it
  looks. `near` and `along` only find junctions on the ground, so to shut a skyway or a tunnel use
  `{ street, around }`.
- **A sound:** a function in one of the files in `src/sound/`, then `npm run sounds` to set its level,
  and a line in `cues.ts` for when to play it. Buttons all click by themselves, and one that shouldn't
  has `data-sound`. Make it, don't download it: the repo and the game are public, and the famous ones
  belong to somebody.
- **A driver's theme:** a file in `src/sound/themes/drivers/`, named after them. Read who they are in
  [docs/cast.md](docs/cast.md) first. The `motif` belongs to the driver and never changes: the same notes in the
  same order with the same gaps, in whatever key suits the band. What the city does with it is written from
  scratch each time, and never the same parts with the instruments swapped. Normal City is a small band in a
  room, Future City is machines keeping a straight face, Fantasy City is a theatre pit that takes itself
  seriously, and Eldritch City is a seaside hotel with the tide in, where nobody's stopped playing. Somebody who only works in one city only needs one. The tune has to be in the opening, in
  its first four seconds and with no long gaps, because that's when the first encounter comes. It says what they're like, and never where they're from or what they've
  just said. `npm run themes -- <id>` checks it, sets how loud it is, and says whose it's too much like.
  `how` is what the dossier says about each band, so it's written for players and it's three rows at most.
- **Hair, clothes or anything else for the player:** its id in `types.ts`, an entry in `looks.ts` and
  a drawing in `You.tsx`. It has to work at 36px, and with every beard.
- **A look on the player's face:** its name in `Expression`, a pose in `You.tsx`, and when to pull it
  in `feeling.ts`.
- **An appointment:** an entry in `appointments.ts`. `tier` is which journey of the day it can be, 0 to
  4, and it only comes up if it's the right distance from one of the ones before (`TIERS` in `tuning.ts`).
  The tests say if it never could. `press` is how the paper covers it, with you there and without, and `press.tsx` needs a picture
  of what they used instead.
- **A burst:** an entry in `bursts.ts`, then `<Burst of="…" />` inside whatever it comes out of, or
  `setOff('…', element)`. Give it `once` with a name if coming back to the screen shouldn't set it
  off again. A new thing to throw goes in `bits.ts`. Colours are asked for by name, because a canvas
  can't read `var(--pink)`. `'car'` is whatever colour the burst's given, for one that's about a driver.

`npm test` catches the usual slips: text too long for a phone, a blank left in a sentence, a
condition with no encounter, a trait nobody has, a headline that doesn't fit, money that isn't in fives.

Changing the shape of `Run` or `Save` in a way old ones can't survive needs a new `version`. A
day that can't be played is dropped. A save that can't be read loses somebody their progress,
so convert those if it's cheap. Only Costa and his brother play so far, and Costa says a big change may start
them from scratch (24 December 2026). Tell them before it goes live.

## Choices

- **Nobody sees a percentage.** `<Chance of={…} />` draws the label, wherever a chance turns up. It has
  to be the real chance, going by what the player knows. When something's certain, say what happens
  instead of calling it high. On a `<Choice>` it's the `tag`, as a slanted stripe.
- **One tap does it.** Use `<Choice>` for each option, with what to expect under its name. No radio
  buttons and no confirming. The store ignores taps for a moment after the screen changes.
- **The button says what can happen,** and works it out for itself. `whatComes` in `ride.ts` says what a roll
  comes to, for the game and for the button, so anything that changes how things go belongs in there. What a
  driver's hiding stays off the button until it's known. When somebody you know would settle it whichever you
  pressed, there's one button.
- **A gamble that goes wrong has to cost more than playing safe,** and one that goes right has to be worth it.
  A good place to start is 4 minutes for the safe one, and 10, 7, 0 and −5 for disaster, rough, fine and
  brilliant. ƒ4 is worth about a minute, and being put out of the car about ten. If both are gambles, one
  asks for something up front and gets better dice for it. `test/stakes.test.ts` holds every encounter to this.
- **Two ways to go are only offered when it's a real choice.** `waysBetween` in `run.ts` decides, `DETOUR`
  in `tuning.ts` has the numbers, and `placeStops` makes what the buttons say come true. Everything else
  goes the better way without asking.
- **Every amount is a multiple of ƒ5.** Write them that way in `src/content/`. Anything worked out goes
  through `toFive` once, at the end, before it's shown or charged.
- **`<Change money={…} />` or `<Change minutes={…} />` says what something does to you,** wherever it
  turns up. Give it two numbers when it could be anything between them. Minutes are counted the way the
  rules count them, so above zero is time lost.
- **`<Result of={band} />` says how a roll went,** wherever that turns up, and `null` is “No roll”. The words are
  `RESULTS` in `words.ts` and the colours are in `palette.css`, and there aren't any others. Give it the band that was
  kept, and never one worked out from what something cost.
- **`<StoppedClock />` is the clock not going.** The words next to it are only for somebody who hasn't been told:
  `useToldOfClock` knows, and `game.explain('clock')` says that they have.
- **Speed is a percentage** in a trait or a form: “Drives 15% faster” for `drive: 0.85`. A test holds it to the number.
- **A button that can't be used says why.** Make it `aria-disabled` and not `disabled`, so it can still
  be pressed, and have the rules `notify`.

## Colour

The look is a cab: solid blocks of colour, a checker strip, heavy slanted type. Nothing in it
depends on what the game is called.

- **The time of day is the theme.** Yellow for the first three journeys, hot pink for the fourth,
  neon on maroon for the last. `lightFor(run)` decides, and the class `app-day`, `app-dusk` or
  `app-night` sets the variables. Use those (`--field`, `--card`, `--ink`, `--press`, `--good`…)
  and never a colour of your own, so a new screen works at night without being told. The papers are the
  exception, because they're printed.
- **Only `--ink` and `--ink-2` can be read on the field.** Green, red and amber go on a card, on a
  `.meter` or in a solid chip.
- **`.meter`** is the dark instrument panel. Put it on anything that counts, and what's inside gets
  colours that work on it. `.picked` is whichever one is chosen.
- **Outlines in the drawings are `INK`**, which is maroon and not black. Drivers' `car` and `dice`
  have to stay hex, because the dice work out their own pips from them.
- **`--press` is the one thing to press** on a screen. Nothing else that looks like a button gets it.
- **Everything you can press has an edge,** thicker along the bottom, and goes down when it's pressed. Nothing else gets
  one, and the line round a `Result` is only a darker one of its own colour. It's all in `buttons.css`: put anything new in the list at the top, and leave the edge out of its own styles.
  It's drawn outside the button, so leave 3px under it. Pictures and underlined words are the exceptions.

## Writing

The app is polite, competent and unaware that any of this is odd. The jokes are in what the
drivers do and in what the app calmly reports. Short sentences, plain words. No real people,
no brands, and nothing that punches down.

The drivers are people, and each one is funny in their own way. If anybody else could have said a line,
it needs another go. [docs/writing.md](docs/writing.md) has the rest, with the jokes that are used up.

## Checking a screen

`npm run screens` finds what doesn't fit, but it plays too fast to see anything fly. It can't tell
what looks wrong either, so look as well: at
390 × 844, and at 375 × 664, which is what's left of a phone with the browser's bars showing.
360 wide is the narrowest that has to be perfect. Nothing in the booking screen may move when a
driver is tapped.

Every screen of the day is the dark strip, then the map, then a sheet as tall as what's in it. The
map takes what's left and hides itself when that's only a sliver. If something needs more room, take
it from the map before letting the sheet scroll.
