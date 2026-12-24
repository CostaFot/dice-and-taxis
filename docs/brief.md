# Get in the Fkin Taxi --- Game Concept & Agent Brief

## Purpose

Create a mobile-first comedy roguelite built around booking taxis
through a familiar ride-hailing app interface. The player is a passenger
trying to complete a sequence of journeys before their deadlines, while
dealing with an unpredictable marketplace of eccentric taxi drivers.

This document defines the high-level concept, core loop, screens, and
decisions already made. Implementation details, balancing, data
structures, and detailed content design are intentionally left to the
agents picking up the project.

## High-level vision

**Genre:** Comedy roguelite / booking-management game\
**Primary platform:** Mobile\
**Tone:** Absurd, satirical, playful, occasionally dark\
**Core fantasy:** Find a decent taxi driver, get to your destination on
time, and somehow survive the ride.

The game should look like a polished, ordinary taxi-booking app. The
comedy comes from the contrast between the professional app interface
and the ridiculous drivers, situations, dialogue, and outcomes it
presents.

The player does not drive the taxi. They make booking decisions, manage
a limited budget and a deadline, then watch illustrated encounters
unfold during the ride.

## Core design pillars

1.  **Time pressure:** Time is always passing. Waiting for a better
    driver can make the journey harder or impossible.
2.  **Money management:** Money is the main run resource. Spending more
    can secure a better driver, but leaves less for later journeys.
3.  **Memorable characters:** Drivers are a fixed cast of recurring
    characters, not anonymous procedurally generated personalities.
4.  **Comedy through consequences:** Driver traits interact with random
    encounters to create surprising, funny outcomes.
5.  **Roguelite progression:** Runs are expected to fail. Between runs,
    the player unlocks permanent improvements to starting money and
    abilities.
6.  **Mobile-first simplicity:** A small number of clear screens, large
    touch targets, concise text, and a single-screen booking interface.

## Run structure

A run consists of a sequence of journeys. The current target is
approximately five journeys per run, with difficulty and stakes
increasing as the run progresses.

Each journey has: - A destination and a deadline. - A starting location
and route shown on a map. - A limited amount of time to find and book a
driver. - A taxi ride with random encounters. - An arrival outcome and
journey result.

The player carries money and their current run state from one journey to
the next. Completing journeys earns progress and contributes to the
final run score. Failing to meet deadlines, running out of money, or
otherwise failing the run should be part of the intended roguelite
experience.

## Core game loop

1.  **Receive a journey:** Show the destination, deadline, route
    context, and current remaining time.
2.  **Search the live driver marketplace:** Drivers appear and disappear
    as time progresses. Each has a fixed identity, star quality rating,
    asking price, availability window, and personality traits.
3.  **Choose and negotiate:** The player can select a driver, adjust
    their bid, or wait for another driver. Drivers may accept or reject
    offers based on the bid and their individual preferences.
4.  **Use abilities or reroll:** The player can spend money or use
    abilities to influence the marketplace, reveal information, refresh
    available drivers, or otherwise improve their chances.
5.  **Book and take the ride:** Once a driver accepts, the ride begins.
    The journey is represented through the map and an illustrated taxi
    scene.
6.  **Resolve encounters:** Random events occur during the journey. Dice
    are rolled automatically, then modified or interpreted through the
    driver's traits.
7.  **Reach the destination:** Apply the journey's time and money
    changes, refunds or penalties, and determine whether the player
    arrived before the deadline.
8.  **Show journey results:** Present a concise summary of what
    happened, the time taken, money spent or refunded, and journey
    performance.
9.  **Continue or end the run:** Move to the next journey if the run
    continues. If the run ends, show final scoring and then the
    roguelite level-up/progression screen.

## Time system

**Decision: The deadline is continuous.**

The same journey deadline continues to count down during: - Waiting for
drivers to appear. - Inspecting and comparing drivers. - Changing bids
and negotiating. - Rerolling or refreshing the marketplace. - Booking
and pickup. - The taxi journey and its encounters.

Waiting for a better driver is therefore a meaningful risk. A driver
disappearing is a lost opportunity, not automatically a game-over event.

The implementation may simulate time using discrete ticks internally,
but the player-facing experience should feel like a continuous
countdown.

## Driver marketplace and booking

The main booking interface is a map-and-marketplace screen styled as a
ride-hailing app.

**Decisions made:** - Drivers appear and disappear as time progresses. -
The marketplace uses a mixed model: continuous arrivals/departures plus
occasional replacement waves or refreshes. - A small number of drivers
should be visible at once; approximately three or four is a useful
starting point. - Drivers have an availability timer. - The player can
wait, select a driver, increase or decrease their bid, or spend
money/use an ability to reroll the available driver pool. - Booking uses
a hybrid model: each driver has an asking price, but the player can
offer a different amount. - Drivers can accept or reject an offer.
Better drivers should generally be harder to book, more selective, or
more expensive. - The player should see a useful indication of
acceptance likelihood, but acceptance should not be guaranteed. - The
marketplace should create tension between waiting for a better option
and booking someone before time runs out.

The economy is run-based: money carries between journeys within a run.
It is not reset to a fresh budget after every journey.

## Drivers and characters

**Decision: Use a fixed cast of recurring drivers.**

Drivers should be memorable characters with recognisable identities,
portraits, names, dialogue styles, and characteristic behaviours. Do not
make the main cast anonymous procedural combinations.

Each driver should have: - Name and visual identity. - A quality rating
represented by one to three stars. - An asking price and booking
preferences. - A small set of distinctive traits. - A short personality
description or characteristic quote. - Behaviour that can affect booking
and/or encounter outcomes.

Stars represent **overall quality/reliability**, not simply rarity or
driving speed. Traits provide the interesting exceptions: a highly rated
driver can still have outrageous or inconvenient behaviour, while a
low-rated driver may have a useful niche.

Traits should be varied and sometimes contradictory. Examples include: -
Speed Demon - Grandma Mode - GPS Hater - Local Expert - Chatty -
Conspiracy Nut - Lucky - Fines Likely - Celebrity Hunter - Amateur DJ

These are illustrative examples, not a final trait list. Agents should
develop the cast and ensure each character has a distinctive comedic
identity and gameplay role.

## Encounter system

**Decision: Encounters happen during the ride and are presented as
illustrated overlays/dialogues on top of the map.**

The ride should feel like a short comic episode. The map remains part of
the visual context, while an encounter panel presents the current
situation, driver portrait or taxi illustration, dialogue, dice result,
and outcome.

**Dice are automatic.** The player does not manually roll. The game
shows the roll and explains how the driver's traits affect the outcome.
Player agency comes primarily from booking choices, preparation,
abilities, and any decisions offered by an encounter.

A useful high-level encounter sequence:

1.  Select or generate an encounter appropriate to the journey.
2.  Show the encounter illustration and short setup/dialogue.
3.  Automatically roll dice.
4.  Apply relevant driver traits and encounter-specific rules.
5.  Show the outcome and consequences.
6.  Update remaining time, money, and other relevant run state.
7.  Continue the ride, or conclude it if the destination is reached.

Encounters may offer a small number of player decisions. These should be
quick, mobile-friendly choices rather than complex branching
conversations. The dice and driver traits resolve the consequences of
the chosen action.

Possible encounter categories: - Police and law enforcement. - Traffic,
roadworks, accidents, and shortcuts. - Driver behaviour and personal
errands. - Unexpected opportunities and unusual city events. -
Mechanical problems. - Passenger interactions and strange conversations.

Possible consequences include: - Time gained or lost. - Extra charges or
fines. - Partial or full fare refunds. - Tips or unexpected money. - A
change to the journey's outcome. - Other temporary effects where useful.

Driver traits should meaningfully alter encounter outcomes. Traits
should not all be simple numerical bonuses; some can change which events
occur, introduce special outcomes, or turn a normally bad event into a
good one.

## Refunds and ride outcomes

**Decision: Both full and partial refunds are possible.**

Refunds depend on the cause and severity of the incident. For example: -
Driver cancellation or failure to arrive: potentially full refund. -
Major mechanical failure: partial or full refund. - Significant driver
mistake: partial refund. - Minor inconvenience: little or no refund.

A refund does not restore lost time. A player can get their money back
and still miss the appointment.

Agents should define the exact refund rules and how they interact with
fare payment, encounter resolution, and run economy.

## Abilities

**Decision: Abilities use cooldowns.**

Abilities should provide different kinds of help rather than all being
variations of a bid increase. They may affect booking, information, time
pressure, rerolls, or encounters.

Illustrative ability concepts: - Improve the chance that a driver
accepts an offer. - Reveal a hidden driver trait. - Negotiate or reduce
a fare. - Refresh the available driver pool. - Temporarily pause or
mitigate time pressure. - Influence an encounter outcome.

Cooldown duration, charge rules, ability availability, and the final
ability set are left to the implementing agents.

## Screens and UI structure

The experience is primarily mobile and should use a clear, compact
interface with large touch targets and minimal navigation.

### 1. Map / booking screen

This is the main game screen and should resemble a taxi-booking app.

It should include: - Current journey number and run progress. - Current
money. - Current deadline/countdown. - Destination and destination
context. - A stylised map showing pickup, destination, and route. - Live
driver cards with portraits, names, one-to-three-star ratings, traits,
asking prices, and availability countdowns. - Driver selection. - Bid
increase/decrease controls. - Booking/offer action. - Marketplace
reroll/refresh action with its cost. - Ability buttons and cooldown
indicators.

The map should provide context and urgency, but the main decisions
happen through the driver cards, bid controls, and abilities.

### 2. Encounter overlay

Encounters appear as a dialogue/illustration overlay on top of the map
rather than as an entirely separate driving screen.

It should include: - Encounter title and short setup. - Taxi/driver
illustration or character cutout. - Driver dialogue. - Automatic dice
roll and result. - Any player choices. - Clear explanation of the
outcome. - Visible time and money changes. - A continue action.

The encounter should be visually expressive and funny, but remain
readable on a phone.

### 3. Results screen

After each ride, show a concise journey summary: - Destination and
whether the player arrived on time. - Actual journey duration versus
available time. - Fare paid and any refunds, tips, fines, or other money
changes. - Memorable encounter highlights. - Driver performance. -
Journey rating or stars earned. - Button to continue to the next
journey.

### 4. Final scoring screen

When a run ends, show: - Journeys completed. - Overall punctuality and
missed deadlines. - Money spent, remaining, or lost. - Journey stars or
other run performance measures. - Memorable driver/encounter
highlights. - Final score and progression rewards. - A clear transition
to the level-up screen.

### 5. Player level-up / roguelite progression screen

**Decision: The game is a roguelite where losing is expected and
progression improves future runs.**

After a run ends, the player receives progression rewards and can level
up. Permanent upgrades should include: - Increased starting money. -
Improved or additional abilities. - Other useful starting advantages or
unlocks as agents see fit.

The purpose of progression is to make future attempts more capable while
preserving the challenge. The player should feel that even a failed run
contributed to long-term progress.

The exact XP system, upgrade tree, currencies, unlock conditions, and
balance are intentionally left open.

## Visual and interaction direction

-   Mobile-first, portrait-oriented layout as the default.
-   Familiar taxi-booking app visual language for the map and
    marketplace.
-   Strong contrast between the polished app UI and absurd driver
    characters/events.
-   Expressive, readable driver portraits and comic-style encounter
    illustrations.
-   Large, obvious primary actions.
-   Short dialogue and concise event descriptions.
-   Clear visual feedback for time, money, acceptance chance, cooldowns,
    dice results, and consequences.
-   Avoid requiring precise map interaction or simulated driving
    controls.

## Scope guidance for the first playable prototype

Prioritise validating the core loop rather than building a large content
set immediately.

A useful first prototype should include: 1. One journey with a deadline.
2. A live marketplace with a few recurring drivers appearing and
disappearing. 3. Driver selection and adjustable bidding. 4. Money
spending and at least one marketplace reroll/ability. 5. One booked
ride. 6. A small set of illustrated encounters with automatic dice
resolution and driver-trait interactions. 7. A results screen. 8. A
basic run-end and level-up flow.

Use placeholder content where needed. The first goal is to test whether
waiting for drivers, deciding what to bid, and discovering what happens
during the ride form an enjoyable loop.

## Decisions already established

  ---------------------------------------------------------------------
  Area                               Decision
  ---------------------------------- ----------------------------------
  Genre                              Comedy roguelite

  Platform                           Primarily mobile

  Run objective                      Complete a sequence of journeys

  Booking model                      Hybrid: asking prices plus player
                                     bids

  Economy                            Money persists across the run

  Driver tone                        Absurd, memorable personalities

  Driver roster                      Fixed cast of recurring characters

  Driver rating                      One to three stars representing
                                     quality/reliability

  Marketplace                        Drivers appear/disappear over
                                     time; mixed continuous arrivals
                                     and refresh waves

  Booking pressure                   Waiting, inspecting, bidding, and
                                     rerolling all consume deadline
                                     time

  Rerolls                            Can spend money or use abilities

  Abilities                          Cooldowns

  Ride resolution                    Random encounters during the
                                     journey

  Dice                               Automatic rolls,
                                     modified/interpreted by driver
                                     traits

  Encounter UI                       Dialogue/illustration overlay on
                                     top of the map

  Refunds                            Both full and partial refunds are
                                     possible

  Journey results                    Dedicated results screen

  Run end                            Final scoring followed by player
                                     level-up/progression

  Roguelite progression              Permanent upgrades, including
                                     starting money and abilities

  Expected failure                   Players are expected to lose runs
                                     and improve between attempts
  ---------------------------------------------------------------------

## Open for agents to decide

The following are intentionally not specified in this brief: - Exact
dice formula and probability tables. - Exact timer values and
marketplace spawn rules. - Exact driver roster, names, portraits, and
dialogue. - Exact trait list and trait interaction rules. - Full
encounter catalogue and branching outcomes. - Fare, bid, refund, and
reroll balancing. - Ability list and cooldown values. - Scoring formula
and reward economy. - XP, level-up, and permanent upgrade structure. -
Technical architecture, data models, asset pipeline, and implementation
framework.

Agents should preserve the established decisions above, make reasonable
prototype assumptions for open details, and document any major design
changes rather than silently changing the core concept.

## City conditions and global map state

The city should feel alive and unpredictable. Each journey can be
affected by one or more global **City Conditions**. These conditions are
visible on the map/booking screen and influence the dice system,
encounter selection, driver behaviour, marketplace, prices, and journey
time.

City conditions are not merely random penalties. They should create
opportunities as well as problems, and encourage the player to consider
the route, destination, driver traits, and current city state.

### City condition categories

#### Weather and environmental conditions

-   **Heavy Rain:** Slower traffic, more mechanical incidents, and
    greater risk for Speed Demon drivers. Flooded roads may create
    unusual shortcuts.
-   **Snowstorm:** Longer journeys, more accidents, some drivers refuse
    bookings, and cautious drivers gain an advantage.
-   **Heatwave:** More overheating incidents; air-conditioned drivers
    may charge extra; drivers with poor vehicles may suffer.
-   **Dense Fog:** Navigation becomes harder; GPS Hater is particularly
    risky, while Local Expert is valuable.
-   **Thunderstorm:** Traffic slows, electrical/mechanical incidents
    become more likely, and traffic lights may fail.

#### Citywide events

-   **City Parade:** Roads close and traffic increases, but the taxi may
    accidentally join the parade or receive help from participants.
-   **Mass Protest:** Some streets become inaccessible; police
    encounters increase; drivers may refuse destinations or join the
    demonstration.
-   **Football Derby:** Stadium-area congestion, excited or drunk
    passengers, and special interactions with football-fan drivers.
-   **City Marathon:** Main roads close; journey times increase; some
    drivers know pedestrian shortcuts or try to race runners.
-   **Power Outage:** Traffic lights and navigation systems may fail;
    Local Expert drivers gain value.
-   **Movie Production:** Streets are blocked by filming; celebrity
    encounters become possible; Celebrity Hunter drivers may behave
    unusually.

#### Social and economic conditions

-   **Tourist Season:** More tourists and confused passengers; fares and
    demand may increase.
-   **Public Transport Strike:** Taxi demand and asking prices increase;
    driver availability may decrease.
-   **Bank Holiday:** Fewer drivers may be available, but traffic is
    lighter.
-   **Payday:** Drivers may demand higher fares or be more willing to
    take expensive trips.
-   **Fuel Shortage:** Prices rise and fuel-related encounters become
    more common.
-   **Festival Night:** Street parties and intoxicated passengers
    increase; unusual tips and passenger events become more likely.
-   **Celebrity Visit:** Drivers may become selective about
    destinations; celebrity-related events become more likely.
-   **School Opening Day:** Traffic around schools increases.
-   **Airport Chaos:** Airport-related journeys become unpredictable,
    with delays and unusual passenger events.
-   **Taxi Strike:** Fewer drivers are available, while rogue drivers
    may charge substantially more.

#### Rare and supernatural conditions

These are intentionally very rare, memorable events. They can
temporarily override ordinary city conditions or create special
encounter chains. - **Alien Invasion:** UFOs block routes; traffic
becomes chaotic; Conspiracy Nut drivers may become unexpectedly useful.
Possible encounter: aliens request a taxi to a government building. -
**The Deep One Awakens:** A huge tentacled creature emerges near the
harbour; coastal routes become dangerous or unavailable; special harbour
encounters appear. - **Zombie Outbreak:** Roads become obstructed;
emergency encounters increase; drivers may demand hazard pay. A driver
or passenger may turn out to be a zombie. - **Time Anomaly:** Journey
time behaves unpredictably; dice effects may reverse; the player might
arrive before booking the taxi. - **Giant Robot Attack:** Routes become
unavailable; drivers may offer evacuation services or stop to take
photographs. - **Ghost Town:** Streets become unnaturally empty; ghost
passengers and supernatural driver reactions become possible.

### City condition effects

A condition can affect several systems at once. Agents should model
effects as data-driven modifiers where practical, rather than hardcoding
each condition into unrelated systems.

Suggested effect channels: - **Traffic:** Journey duration, traffic
rolls, route availability, and delay probability. - **Marketplace:**
Driver arrival frequency, availability duration, acceptance behaviour,
and asking prices. - **Encounters:** Encounter weights, event
eligibility, special encounter chains, and outcome tables. - **Driver
traits:** Trait bonuses, penalties, and unique reactions. - **Economy:**
Fares, tips, fines, refunds, and other costs.

Conditions should be able to add, remove, or modify encounter
possibilities. For example, Heavy Rain increases breakdown encounters; a
Football Derby adds stadium and fan encounters; Alien Invasion unlocks
UFO encounters.

### District-based map

The city map should be divided into named districts. Districts give city
conditions a location and make route choice meaningful without turning
the game into a driving or navigation simulator.

Illustrative districts: - **Downtown:** Central streets, offices, shops,
busy intersections, and general traffic. - **Financial District:**
Offices, business travellers, expensive destinations, rush-hour
congestion. - **Old Town:** Narrow streets, tourists, pedestrian zones,
confusing one-way systems, and local shortcuts. - **Stadium District:**
Football matches, concerts, crowds, road closures, and intoxicated
passengers. - **Harbour:** Port traffic, ferries, fish markets, coastal
weather, and supernatural sea events. - **Airport:** Flight delays,
luggage, tourists, airport queues, and expensive long-distance
bookings. - **Industrial Zone:** Trucks, factories, roadworks, fuel
depots, and mechanical incidents. - **Suburbs:** Residential streets,
schools, local errands, quieter roads, and school traffic.

Districts should have: - A recognisable name and visual identity on the
map. - A small set of characteristic encounter tags. - Conditions that
can affect the district specifically. - Possible route connections to
neighbouring districts. - Optional district-specific driver preferences
or trait interactions.

The map should show the pickup district, destination district, route,
and any relevant affected areas. The player should understand why a
route is risky or attractive, but should not need to manually steer the
taxi.

### District-specific and citywide interactions

A city condition can affect the whole city or only selected districts.
Examples: - Football Derby primarily affects Stadium District and
connecting roads. - The Deep One Awakens primarily affects Harbour and
coastal routes. - School Opening Day affects Suburbs and roads near
schools. - Movie Production affects one or more central streets. - Heavy
Rain affects the whole city, with stronger effects in flood-prone
districts. - Public Transport Strike affects the whole marketplace,
while demand may be especially high downtown and at the airport.

A journey should be affected by conditions along its route, not
necessarily every condition anywhere on the map. Agents should determine
a simple, readable rule for how route exposure is calculated.

### Condition rarity, duration, and stacking

Use rarity tiers as a starting point, not fixed balance: - **Common:**
ordinary weather and everyday disruptions. - **Uncommon:** parades,
protests, sports events, strikes, and outages. - **Rare:** unusual
citywide incidents such as fuel shortages or zombie outbreaks. -
**Legendary:** supernatural or science-fiction events such as alien
invasion, The Deep One Awakens, time anomalies, and giant robot attacks.

Initial probability targets per journey may be tuned around: - Common:
30--40%. - Uncommon: 10--20%. - Rare: 2--5%. - Legendary: 0.1--0.5%.

These probabilities must be reconciled with the number of active
conditions and whether multiple conditions can coexist. Do not interpret
them as independent probabilities that can produce an excessive number
of simultaneous effects.

Suggested initial rules: - Usually no more than two ordinary conditions
active at once. - A new condition may replace an existing condition. -
Conditions may last for one journey or persist across multiple
journeys/a run. - Rare supernatural events may override normal
conditions or temporarily become the dominant city event. - Some
conditions should be mutually exclusive. - Conditions can combine to
unlock special encounters.

Example combination: - Heavy Rain + Mass Protest + Alien Invasion can
unlock a unique encounter in which protesters are revealed to be aliens.
A Conspiracy Nut driver may react with triumphant dialogue and a special
outcome.

### City-state UI

The map/booking screen should visibly communicate active city conditions
without overwhelming the mobile interface: - Compact condition icons or
badges near the map header. - Short names and clear effects on tap or
inspection. - A visual indication of affected districts and route
segments. - A clear distinction between citywide and district-specific
effects. - Rare events should receive a more dramatic visual treatment,
but should not obscure booking controls.

The encounter overlay should inherit relevant city-state context. For
example, a police encounter during a protest should use the
protest-specific variant, while a breakdown during a heatwave should use
heat-related dialogue and outcomes.

### Initial content shortlist

For a first implementation, prioritise a representative set: - Heavy
Rain - Heatwave - Dense Fog - City Parade - Football Derby - Public
Transport Strike - Power Outage - Fuel Shortage - Zombie Outbreak -
Alien Invasion - The Deep One Awakens - Time Anomaly

The broader condition catalogue above is the idea pool; agents can
select a smaller initial subset for the first playable build.

## Additional established direction

  ---------------------------------------------------------------------
  Area                               Decision
  ---------------------------------- ----------------------------------
  City state                         Global and district-specific
                                     conditions affect the map and
                                     journey

  Condition effects                  Conditions influence dice,
                                     encounter availability, driver
                                     traits, traffic, marketplace, and
                                     economy

  Districts                          City is divided into named
                                     districts with distinct encounter
                                     identities

  Rare events                        Extremely rare
                                     supernatural/science-fiction
                                     events are part of the comedy tone

  Condition combinations             Multiple conditions may combine to
                                     unlock unique encounters

  Design principle                   Conditions should create
                                     opportunities as well as penalties
  ---------------------------------------------------------------------
