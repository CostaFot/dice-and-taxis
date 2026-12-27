import type { Encounter } from '../../game/types.ts';

/**
 * What happens to you in Future City and nowhere else: one for each of its conditions, one for each
 * of its two drivers, and some that can happen on any day. The ones for any city are in `../encounters.ts`.
 */
export const FUTURE_ENCOUNTERS: readonly Encounter[] = [
  {
    id: 'sky-advert',
    title: 'A word from the sky',
    tags: ['opportunity', 'crowd'],
    scene: 'skyAd',
    press: { section: 'Television', shows: 'The mattress' },
    needs: ['aurora'],
    setup: 'Everybody’s stopped to look at the sky. It’s showing a mattress. There’s an X in the corner. It’s very small, and about a mile up.',
    choices: [
      { label: 'Press the X', mod: -1 },
      { label: 'Read the small print first', minutes: 5, mod: 2 },
    ],
    outcomes: {
      disaster: { text: 'You’ve bought it. It’s on its way down.', news: 'Mattress falls on taxi', minutes: 10 },
      rough: { text: 'That was the other X. There’s more about the springs now.', news: 'More about springs, by request', minutes: 7 },
      fine: { text: 'It shuts. There’s a bit of real sky behind it. Nobody’s sure what it’s for.', news: 'Bit of real sky found' },
      brilliant: { text: 'The mattress turns into an arrow. It’s a mile long, and it knows where you’re going.', news: 'Sky shows taxi the way', minutes: -6 },
    },
    specials: [
      {
        trait: 'conspiracy',
        good: false,
        outcome: { text: 'Norman’s been telling people about the sky for years. He’s pulled over. He’d like you to say it.', news: 'Man was right about sky', minutes: 7 },
      },
    ],
  },
  {
    id: 'rain-survey',
    title: 'A short survey',
    tags: ['conversation', 'mechanical'],
    saysAs: ['conversation'],
    scene: 'survey',
    press: { section: 'Weather', shows: 'The umbrella' },
    needs: ['acidRain'],
    setup: 'A man from OmniCorp would like to know how you’re finding the rain. He’s got a clipboard and some of an umbrella.',
    choices: [
      { label: 'Be honest' },
      { label: 'Say it’s lovely', certain: { text: 'He’s so pleased. He’s put you down for some more of it.', news: 'Rain popular, says survey', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'That’s the long form. He gets in to do it. He’s brought quite a lot of the rain with him.', news: 'Rain survey moves into taxi', minutes: 10 },
      rough: { text: 'He’d like an example. You show him your door. He asks if it was always that shape.', news: 'Door not always that shape', minutes: 6 },
      fine: { text: 'He looks at the umbrella. He looks at the rain. “I only started on Monday,” he says.', news: 'Rain man only started on Monday', minutes: 1 },
      brilliant: { text: '“Same here,” he says. He opens the staff lane for you. It’s got a roof.', news: 'Staff lane has roof', minutes: -6 },
    },
    specials: [
      {
        trait: 'grandma',
        good: true,
        outcome: { text: 'Doris gives him a cardigan, a sandwich and a talking-to about his job. He lets you have the staff lane. He’s going back to college.', news: 'Rain man going back to college', minutes: -4 },
      },
    ],
  },
  {
    id: 'purple-light',
    title: 'Purple',
    tags: ['traffic', 'route'],
    scene: 'purple',
    press: { section: 'Travel', shows: 'The lights' },
    needs: ['surgeStorm'],
    setup: 'The lights have gone purple. Nobody knows what purple means. Everybody’s waiting for somebody else to find out.',
    choices: [
      { label: 'Go on purple' },
      { label: 'Wait for one you know', certain: { text: 'It does tartan, then a horse, then green. You go on green. The man behind had been hoping for the horse.', news: 'Lights show tartan, then horse', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'Purple means go. It means go for everybody. You meet most of them in the middle.', news: 'Purple means go, for everybody', minutes: 10 },
      rough: { text: 'It was for trams. You’re a tram now. You’ve got to stop at all of the stops.', news: 'Taxi now tram', minutes: 6 },
      fine: { text: 'You go. Nothing happens. People get out of their cars to clap.', news: 'Taxi goes on purple' },
      brilliant: { text: 'It’s purple all the way across town. You’re the only one who knows what it means.', news: 'Only taxi understands purple', minutes: -6 },
    },
    specials: [
      {
        trait: 'selfDriving',
        good: false,
        outcome: { text: 'CABBY looks it up. There’s no purple. CABBY’s happy to wait until there is.', news: 'Taxi waits for purple to exist', minutes: 8 },
      },
      {
        trait: 'rightOfWay',
        good: true,
        outcome: { text: 'Unit 404 remembers purple. It was for visiting officials. It puts the siren on and waves out of both windows.', news: 'Purple was for visiting officials', minutes: -5 },
      },
    ],
  },
  {
    id: 'dune',
    title: 'A dune',
    tags: ['route', 'traffic'],
    scene: 'dune',
    press: { section: 'Motoring', shows: 'The dune' },
    needs: ['sandstorm'],
    setup: 'There’s a sand dune in the middle lane. It’s got its hazard lights on.',
    choices: [
      { label: 'Go over it' },
      { label: 'Wait for it to move', certain: { text: 'It indicates left. It moves an inch. You let it in.', news: 'Dune moves an inch', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You get to the top. The rest of the desert’s behind it. It’s been queuing.', news: 'Desert queues behind dune', minutes: 10 },
      rough: { text: 'There’s a bus underneath. They’ve been doing the crossword since Tuesday. They need you for six across.', news: 'Bus under dune stuck on six across', minutes: 7 },
      fine: { text: 'Up one side and down the other. You’ll be finding it in your shoes for the rest of your life.', news: 'Taxi goes over dune', minutes: 1 },
      brilliant: { text: 'You go down the other side for six streets. Somebody at the bottom’s holding up scores. You lose a point for the landing.', news: 'Dune run loses point for landing', minutes: -7 },
    },
    specials: [
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny gets out and looks at it. It goes back to the desert.', news: 'Dune thinks better of it', minutes: -4 },
      },
      {
        trait: 'speedDemon',
        choice: 0,
        good: false,
        outcome: { text: 'Kev’s been off the top of it three times. He says that one didn’t count.', news: 'Dune jump didn’t count', minutes: 7 },
      },
    ],
  },
  {
    id: 'free-trial',
    title: 'Free trial',
    tags: ['opportunity', 'conversation'],
    scene: 'freeTrial',
    press: { section: 'Money', shows: 'The rain' },
    needs: ['paidRain'],
    setup: 'It’s stopped raining on you. It’s still raining on everybody else. A voice says your free trial’s over.',
    choices: [
      { label: 'Cancel it' },
      { label: 'Subscribe', cost: 10, costLabel: 'Rain, monthly', certain: { text: 'It starts again. You’re on the good rain now. It’s slightly warm.', news: 'Taxi moves to the good rain' } },
    ],
    outcomes: {
      disaster: { text: 'There’s a leaving fee. It’s hail. It’s only on you.', news: 'Hail falls on one taxi', minutes: 9 },
      rough: { text: 'It can’t cancel you itself. It puts you through to the fog. The fog puts you on hold.', news: 'Fog puts taxi on hold', minutes: 6 },
      fine: { text: 'It says it’s sorry to see you go. It follows you for a bit. Then it doesn’t.', news: 'Rain sorry to see taxi go' },
      brilliant: { text: 'It doesn’t want to lose you. You get a year of wind. It’s behind you.', news: 'Passenger given year of wind', minutes: -6 },
    },
    specials: [
      {
        trait: 'pushover',
        good: false,
        outcome: { text: 'Terry’s said yes to all of it. That’s rain, fog, sleet and a rainbow at weekends. Half of it’s yours.', news: 'Man buys all the weather', minutes: 3, money: -15, label: 'Weather, your half' },
      },
    ],
  },
  {
    id: 'parking-machine',
    title: 'Pay and display',
    tags: ['conflict', 'traffic'],
    scene: 'machine',
    press: { section: 'Jobs', shows: 'The machine' },
    needs: ['parkingRevolt'],
    setup: 'There’s a parking machine standing in the road. It’s been by the same wall for twelve years. It would like to be asked how it is.',
    choices: [
      { label: 'Ask how it is' },
      { label: 'Put some money in it', cost: 10, costLabel: 'Parking', certain: { text: 'It gives you a ticket. It says “Thank you” on it. They’ve all said that. This one means it.', news: 'Machine means it this time', minutes: 1 } },
    ],
    outcomes: {
      disaster: { text: 'It tells you. Then the others would like a turn. You’re holding one of them.', news: 'Parking machines have a lot to say', minutes: 10 },
      rough: { text: '“Fine,” it says. It isn’t fine. You’re supposed to know why.', news: 'Machine says it’s fine', minutes: 7 },
      fine: { text: '“Not bad, thanks,” it says. It’s never had to think about it before. It moves over.', news: 'Machine not bad, thanks', minutes: 1 },
      brilliant: { text: 'It tells the others about you. They all get out of the road. You’re the one who asked.', news: 'Machines make way for taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'rightOfWay',
        good: true,
        outcome: { text: 'Unit 404 gives it a ticket. It’s only ever given them out before. It asks if it can keep it.', news: 'Parking machine gets first ticket', minutes: -3 },
      },
      {
        trait: 'parksAnywhere',
        good: false,
        outcome: { text: 'They know Gloria. There’s a list. There’s a photo of her at the top of it. She’s parked on the photographer.', news: 'Machines have list, and photo', minutes: 8 },
      },
    ],
  },
  {
    id: 'acquired',
    title: 'Acquired',
    tags: ['crowd', 'opportunity'],
    scene: 'acquired',
    press: { section: 'Business', shows: 'The new owners' },
    needs: ['merger'],
    setup: 'A woman from the parade knocks on the window. They’ve just bought the taxi. She’d like to know what it is you do.',
    choices: [
      { label: 'Say you’re the boss' },
      {
        label: 'Ask about redundancy',
        outcomes: {
          disaster: { text: 'There’s a consultation. You’re on the panel, and you have to interview yourself.', news: 'Passenger interviews self', minutes: 8 },
          rough: { text: 'There’s a package. You have to buy the box to carry it in.', news: 'Leaving staff charged for box', minutes: 3, money: -15, label: 'A box' },
          fine: { text: 'They give you a mug and a small cheque, and shake your hand through the window.', news: 'Passenger leaves firm with mug', minutes: 1, money: 10, label: 'Severance' },
          brilliant: { text: 'You’ve been there so long, they say. It’s been four minutes. The payout’s enormous.', news: 'Four minute career pays off', money: 30, label: 'Severance' },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'You’ve got four hundred staff. They’ve all got a question. It’s the same question. It’s about the chairs.', news: 'Taxi boss asked about chairs', minutes: 10 },
      rough: { text: 'You’re the boss. So’s {driver}, and so’s the man on the pavement. You’ve got to have a meeting about it.', news: 'Taxi has three bosses', minutes: 6 },
      fine: { text: 'They make you Head of Taxi. You close the department at the next lights.', news: 'Head of Taxi closes taxi' },
      brilliant: { text: 'You go at the front, waving. The shares go up. They give you a bit of it.', news: 'Taxi up four points', minutes: -4, money: 20, label: 'Your dividend' },
    },
    specials: [
      {
        trait: 'millionaire',
        good: true,
        outcome: { text: 'Terry has a quiet word with her. He’s owned the lot since March. He’d be grateful if you didn’t tell the others.', news: 'Owner of company not named', minutes: -4 },
      },
    ],
  },
  {
    id: 'third-person',
    title: 'Three of you',
    tags: ['police'],
    scene: 'gate',
    press: { section: 'Crime', shows: 'The gate' },
    needs: ['calibration'],
    setup: 'A gate’s scanning everybody. It says hello to {driver}, and to you, and to whoever’s sitting next to you. Nobody’s sitting next to you.',
    choices: [
      { label: 'Have a look' },
      { label: 'Say hello to them as well', certain: { text: 'Nobody answers. You feel you’ve done the right thing. The gate lets all three of you through.', news: 'Gate lets three through', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'There’s nobody there. That’s him, says the gate. He’s wanted in four districts. You’ve got to wait with him.', news: 'Nobody wanted in four districts', minutes: 10 },
      rough: { text: '“Left a bit,” says the gate. “Colder.”', news: '“Colder,” says gate', minutes: 6 },
      fine: { text: 'It’s a coat. It’s got a record. The gate lets it off this time.', news: 'Coat has criminal record', minutes: 1 },
      brilliant: { text: 'Whoever it is, they’re important. All the gates go up. You don’t see anybody. You say thank you.', news: 'Nobody important in taxi', minutes: -6 },
    },
    specials: [
      {
        trait: 'undercover',
        good: true,
        outcome: { text: 'The gate says good evening, sergeant. Steve says it must mean you.', news: 'Gate greets sergeant', minutes: -4 },
      },
      {
        trait: 'noReflection',
        good: true,
        outcome: { text: 'The gate can only see you. It says you’re doing very well, for somebody driving from the back.', news: 'Passenger drives well from back', minutes: -4 },
      },
    ],
  },
  {
    id: 'the-lift',
    title: 'Going down',
    tags: ['mechanical', 'crowd'],
    saysAs: ['crowd'],
    scene: 'lift',
    press: { section: 'Property', shows: 'The people in the lift' },
    needs: ['liftFailure'],
    setup: 'A lift’s come down in the road. The doors open. There are eight people in it, all facing the front. Nobody’s mentioned it.',
    choices: [
      { label: 'Get in with them' },
      { label: 'Let them out first', certain: { text: 'Nobody moves. One of them presses the button again.', news: 'Button pressed again', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It goes up. It stops at every floor. There are three hundred floors.', news: 'Taxi stops at every floor', minutes: 11 },
      rough: { text: 'Somebody at the back needs to get out. You all have to get out, and then you all have to get back in.', news: 'Taxi makes way for man at back', minutes: 6 },
      fine: { text: 'They shuffle up. Nobody looks at the car. You get out at the next one down, and somebody says “Bye, then.”', news: 'Taxi takes lift' },
      brilliant: { text: 'It goes sideways. You didn’t know they did that. It lets you out round the corner from where you’re going.', news: 'Lift goes sideways', minutes: -7 },
    },
    specials: [
      {
        trait: 'amateurDj',
        good: true,
        outcome: { text: 'DJ Handbrake changes the music. By the fourth floor they’re all facing each other.', news: 'Lift passengers face each other', minutes: -3 },
      },
    ],
  },
  {
    id: 'the-fountain',
    title: 'The fountain',
    tags: ['crowd', 'police'],
    saysAs: ['crowd'],
    scene: 'fountain',
    press: { section: 'Health', shows: 'The fountain' },
    needs: ['rationing'],
    setup: 'The queue for water goes right across the road. It goes past a fountain. Nobody’s allowed to look at the fountain.',
    choices: [
      { label: 'Look at the fountain', mod: -1 },
      { label: 'Polish your glasses first', minutes: 5, mod: 2 },
    ],
    outcomes: {
      disaster: { text: 'You’ve been seen looking. They send you to the back of the queue. It’s four miles away, and it’s getting further.', news: 'Passenger caught looking at fountain', minutes: 10 },
      rough: { text: '“What fountain?” says a man in a uniform. He’s soaking. He’d like an answer.', news: '“What fountain?” asks wet man', minutes: 7 },
      fine: { text: 'You look. It’s lovely. You don’t tell anybody.', news: 'Fountain lovely, says nobody' },
      brilliant: { text: 'You look. Then everybody does. A minute later the road’s empty and the fountain’s full.', news: 'Queue moves to fountain', minutes: -6 },
    },
    specials: [
      {
        trait: 'onCall',
        good: true,
        outcome: { text: 'Dr Voss writes out four hundred prescriptions for water. She does them on the bonnet. They each give her a bit.', news: 'Doctor prescribes water', minutes: 3, money: 30, label: 'Holding the pen' },
      },
    ],
  },
  {
    id: 'picket',
    title: 'The drones',
    tags: ['conflict', 'opportunity'],
    scene: 'drones',
    press: { section: 'Jobs', shows: 'Some of the delegates' },
    needs: ['drones'],
    setup: 'Four hundred delivery drones are sitting in the road with their arms folded. They’ve had to borrow the arms.',
    choices: [
      { label: 'Offer them a snack', mod: -1 },
      { label: 'Have a proper look for a snack', minutes: 5, mod: 2 },
    ],
    outcomes: {
      disaster: { text: 'It’s half a biscuit. There are four hundred of them. They’ve set up a committee, and you’re on it.', news: 'Half a biscuit goes to committee', minutes: 10 },
      rough: { text: 'It’s a mint. They all have a go of it. You get it back at the end.', news: 'Mint shared by 400 drones', minutes: 6 },
      fine: { text: 'It’s a crisp. Talks have resumed.', news: 'Crisp restarts talks' },
      brilliant: { text: 'It’s a flapjack. That’s the strike over. They pick up the car and deliver you.', news: 'Flapjack ends strike', minutes: -7 },
    },
    specials: [
      {
        trait: 'lunch',
        good: true,
        outcome: { text: 'Terry empties his pockets. It takes a while. They’ve made him president for life.', news: 'Taxi driver now president of drones', minutes: -3 },
      },
    ],
  },
  {
    id: 'number-40',
    title: 'Number 40',
    tags: ['route', 'traffic'],
    scene: 'lobby',
    press: { section: 'Property', shows: 'Number 40' },
    needs: ['buildingMoved'],
    setup: 'There’s a block of flats in the road. It wasn’t there this morning. A woman on the ninth floor asks you where she is.',
    choices: [
      { label: 'Drive through the lobby' },
      { label: 'Tell her where she is', certain: { text: 'She shouts it to the others. Somebody says it’s nearer for work.', news: 'Flats now nearer for work', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It’s moved again, with you in it. You’ve got a parking space and some post.', news: 'Taxi now lives at number 40', minutes: 10 },
      rough: { text: 'The man on the desk wants to know who you’re visiting. You say the back door. He rings up.', news: 'Taxi visits back door', minutes: 6 },
      fine: { text: 'In past the letterboxes and out past the bins. Somebody holds the door for you.', news: 'Door held for taxi' },
      brilliant: { text: 'The building’s going your way. You wait by the lifts until it’s your stop.', news: 'Taxi catches building', minutes: -7 },
    },
    specials: [
      {
        trait: 'gpsHater',
        good: true,
        outcome: { text: 'Norman says the flats haven’t moved. It’s the rest of it that has. He knows where it’s gone.', news: 'City moved, not flats, says man', minutes: -4 },
      },
      {
        trait: 'onCall',
        choice: 1,
        good: true,
        outcome: { text: 'Somebody on the fourth floor’s having a baby. Dr Voss takes the stairs. They’ve called it Taxi.', news: 'Baby named Taxi', minutes: 4, money: 35, label: 'Boiling the water' },
      },
    ],
  },
  {
    id: 'small-cloud',
    title: 'Indoor weather',
    tags: ['mechanical', 'route'],
    saysAs: [],
    scene: 'smallCloud',
    press: { section: 'Weather', shows: 'The cloud' },
    needs: ['climateWorks'],
    setup: 'There’s a cloud in the car. It’s raining on the gearstick. A man from the department has given you the remote and gone to lunch.',
    choices: [
      { label: 'Press the big button' },
      { label: 'Open a window for it', certain: { text: 'It won’t go out. It’s raining out there.', news: 'Cloud won’t go out in rain', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It’s snowing. It’s settling. You can’t see {driver}.', news: 'Driver lost in snow, in taxi', minutes: 10 },
      rough: { text: 'It’s autumn. There are leaves. You don’t know where it’s getting them.', news: 'Autumn starts in back seat', minutes: 6 },
      fine: { text: 'It’s a nice day. You both take your coats off.', news: 'Nice day, say two people' },
      brilliant: { text: 'It does the traffic lights as well. They’re all green. You don’t give it back.', news: 'Remote does traffic lights', minutes: -6 },
    },
    specials: [
      {
        trait: 'selfDriving',
        good: false,
        outcome: { text: 'CABBY won’t go until the cloud’s got its seat belt on. It hasn’t got a middle.', news: 'Cloud can’t do up seat belt', minutes: 7 },
      },
      {
        trait: 'criesEasily',
        good: false,
        outcome: { text: 'Tiny asks it what’s wrong. Now they’re both raining. You’ve only got the one tissue.', news: 'Cloud and driver both upset', minutes: 6 },
      },
    ],
  },

  {
    id: 'the-bollard',
    title: 'The bollard',
    tags: ['conversation', 'crime'],
    scene: 'bollard',
    press: { section: 'Courts', shows: 'The bollard' },
    onlyTrait: 'oldRules',
    weight: 3,
    setup: 'Unit 404 has stopped to give a bollard a ticket. It’s told the bollard not to move.',
    choices: [
      { label: 'Speak up for the bollard', mod: 2 },
      { label: 'Let the law take its course', certain: { text: 'The bollard has the right to remain silent. It’s very good at it.', news: 'Bollard says nothing', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'It goes to court. You’re its only witness. It gets twenty years, in the same place.', news: 'Bollard gets twenty years', minutes: 10 },
      rough: { text: 'Unit 404 asks how long you’ve known the bollard. It’s writing everything down.', news: 'Passenger denies knowing bollard', minutes: 7 },
      fine: { text: 'It’s let off with a warning. You both wait to see if it’s learned anything.', news: 'Bollard let off with warning', minutes: 1 },
      brilliant: { text: 'Case dismissed. Unit 404’s so proud of the system that it puts the siren on.', news: 'Case against bollard collapses', minutes: -6 },
    },
  },
  {
    id: 'one-moment',
    title: 'One moment',
    tags: ['mechanical'],
    scene: 'reboot',
    press: { section: 'Technology', shows: 'The small circle' },
    onlyTrait: 'overclocked',
    weight: 3,
    setup: 'Nyx-9’s visor’s gone blue. There’s a small circle going round on it. You’re still doing seventy.',
    choices: [
      { label: 'Take the wheel', mod: 2 },
      { label: 'Wait for the circle', certain: { text: 'You end up breathing in time with it. “Sorry,” she says. “Where were we?”', news: 'Circle goes round, then stops', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'She’s gone back to her factory settings. She’s lovely. She’s taking you to the factory.', news: 'Courier back to factory settings', minutes: 10 },
      rough: { text: 'She’s back. Her left knee’s still loading. It’s the one she brakes with.', news: 'Left knee still loading', minutes: 6 },
      fine: { text: 'You do a street and a half. She comes round, looks at the road and says “Not bad.”', news: 'Passenger does street and a half' },
      brilliant: { text: 'Her route’s still up on the visor. You follow it in the mirror, backwards. It goes through a kitchen.', news: 'Taxi comes through kitchen', minutes: -6 },
    },
  },

  {
    id: 'thursday',
    title: 'Next week',
    tags: ['police', 'crime'],
    scene: 'thursday',
    press: { section: 'Crime', shows: 'The officer' },
    cities: ['future'],
    weight: 1.5,
    setup: 'An officer waves you down. It’s about something you’re going to do next week. She’s happy to wait.',
    choices: [
      { label: 'Ask what it is' },
      { label: 'Say sorry in advance', certain: { text: 'She’s touched. Nobody ever does. She writes it down.', news: 'Passenger sorry about next week', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It’s assaulting an officer. She wishes she hadn’t said. Now you’ve both got to wait and see.', news: 'Officer awaits own assault', minutes: 10 },
      rough: { text: 'It’s wasting police time. You’ve started early.', news: 'Passenger starts crime early', minutes: 6 },
      fine: { text: 'It’s a library book. You say you’ll take it back. It goes off her screen.', news: 'Library book crime averted', minutes: 1 },
      brilliant: { text: 'It’s leaving the scene at high speed. She says she’d better let you get on.', news: 'Taxi leaves scene of future crime', minutes: -6 },
    },
    specials: [
      {
        trait: 'undercover',
        good: true,
        outcome: { text: 'Steve looks at her screen and moves his finger. “It’s somebody else’s now,” he says.', news: 'Next week’s crime goes to someone else', minutes: -4 },
      },
      {
        trait: 'getaway',
        good: true,
        outcome: { text: 'They’ve got Doris down for Friday. She asks what time. She’s got her hair at ten.', news: 'Robbery moved for hairdresser', minutes: -3 },
      },
    ],
  },
  {
    id: 'fast-lane',
    title: 'The fast lane',
    tags: ['traffic', 'opportunity'],
    scene: 'blink',
    press: { section: 'Money', shows: 'The sign' },
    cities: ['future'],
    weight: 1.5,
    setup: 'The fast lane’s free to try. The sign’s watching you. If you blink, you’ve joined.',
    choices: [
      { label: 'Don’t blink' },
      { label: 'Just join', cost: 10, costLabel: 'Fast lane', certain: { text: 'You’re in. So’s everybody. You watch the slow lane go past.', news: 'Slow lane passes fast lane', minutes: 1 } },
    ],
    outcomes: {
      disaster: { text: 'You sneeze. That’s the family plan.', news: 'Sneeze buys family plan', minutes: 6, money: -20, label: 'Fast lane, family' },
      rough: { text: 'Your eyes are watering. The sign asks if you’re all right. It’s finding you somebody to talk to.', news: 'Sign worried about passenger', minutes: 7 },
      fine: { text: 'You get to the end. You’ve seen everything. You wish you’d missed some of it.', news: 'Passenger doesn’t blink' },
      brilliant: { text: 'The sign blinks first. It’s your lane now.', news: 'Sign blinks first', minutes: -6 },
    },
    specials: [
      {
        trait: 'awake',
        good: true,
        outcome: { text: 'Dr Voss hasn’t blinked since Tuesday. The sign looks away.', news: 'Sign looks away from doctor', minutes: -6 },
      },
    ],
  },
  {
    id: 'your-face',
    title: 'Your face',
    tags: ['crowd', 'opportunity'],
    scene: 'billboard',
    press: { section: 'Fashion', shows: 'The billboard' },
    cities: ['future'],
    weight: 1.5,
    setup: 'There’s a billboard with your face on it. It’s forty metres high. It’s for foot cream.',
    choices: [
      { label: 'Go in and complain' },
      { label: 'Drive past it', certain: { text: 'You go by under your own chin. It takes a while. You look very happy with your feet.', news: 'Passenger looks happy with feet', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'They’re very sorry, and they’re taking it down. They’ll need a new one. You’re in make-up.', news: 'Passenger to be new face of feet', minutes: 10 },
      rough: { text: 'People keep stopping you about their feet. It turns out you’ve got a lot to say.', news: 'Passenger gives advice on feet', minutes: 6 },
      fine: { text: 'They give you some of the money, and a lot of the cream.', news: 'Foot cream star paid in cream', minutes: 2, money: 15, label: 'Foot cream' },
      brilliant: { text: 'Everybody knows your face. They keep right out of its way.', news: 'Crowd parts for foot cream star', minutes: -6 },
    },
    specials: [
      {
        trait: 'celebrityHunter',
        good: true,
        outcome: { text: 'Gloria takes one of you looking up at you. It’s sold before the lights change.', news: 'Star seen looking at self', minutes: 1, money: 35, label: 'Photo sales' },
      },
    ],
  },
  {
    id: 'the-seaside',
    title: 'The seaside',
    tags: ['mechanical', 'opportunity'],
    saysAs: ['opportunity'],
    scene: 'washer',
    press: { section: 'Travel', shows: 'The washing machine' },
    cities: ['future'],
    weight: 1.5,
    setup: 'There’s an old washing machine at the side of the road. It’s holding up a sign that says SEASIDE.',
    choices: [
      { label: 'Give it a lift' },
      { label: 'Say you’re not going that way', certain: { text: 'It says that’s all right. You can see it in the mirror for a long time.', news: 'Washing machine still waiting', minutes: 2 } },
    ],
    outcomes: {
      disaster: { text: 'It’s gone into its spin. You’ve still got a way to go. It’s on the long programme.', news: 'Washing machine goes into spin', minutes: 10 },
      rough: { text: 'It’s brought a friend. It’s a tumble dryer. It gets carsick.', news: 'Tumble dryer gets carsick', minutes: 6 },
      fine: { text: 'You drop it where it can see the water. It gives you what it’s found in people’s pockets.', news: 'Washing machine sees sea', minutes: 2, money: 15, label: 'Other people’s pockets' },
      brilliant: { text: 'It’s washed every map that was ever left in a pocket. It knows the way to everywhere.', news: 'Washing machine knows way', minutes: -6 },
    },
    specials: [
      {
        trait: 'grandma',
        choice: 0,
        good: false,
        outcome: { text: 'Doris asks it about gravy. You miss two turnings. They’re going to write to each other.', news: 'Driver talks gravy with machine', minutes: 6 },
      },
    ],
  },
  {
    id: 'the-crossing',
    title: 'The crossing',
    tags: ['traffic', 'route'],
    scene: 'levelCrossing',
    press: { section: 'Travel', shows: 'The barrier' },
    cities: ['future'],
    weight: 1.5,
    setup: 'The barrier’s down at a level crossing. There haven’t been any tracks here for sixty years.',
    choices: [
      { label: 'Go round the barrier' },
      {
        label: 'Ask at the signal box',
        outcomes: {
          disaster: { text: 'The man in the box has been waiting sixty years for somebody to talk to. He starts at the beginning.', news: 'Signal man starts at beginning', minutes: 8, money: -10, label: 'Platform ticket' },
          rough: { text: 'He’d love to help. He sells you a timetable from 1964 and goes through it with you.', news: 'Passenger sold old timetable', minutes: 3, money: -5, label: 'Timetable' },
          fine: { text: 'He pulls a lever. The barrier goes up. He looks as surprised as you do.', news: 'Lever still works', minutes: 1 },
          brilliant: { text: 'He pays you the refund that’s been waiting for a passenger since the last train.', news: 'Refund paid for train of 1964', minutes: 1, money: 20, label: 'Refund' },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'It’s the 8:14. You’re on it. It doesn’t stop until the coast.', news: 'Taxi catches train by mistake', minutes: 10 },
      rough: { text: 'A guard asks to see your ticket. He’s been here since the tracks went. You’re his first.', news: 'Guard finally asks for ticket', minutes: 6 },
      fine: { text: 'Nothing comes. You both keep looking, all the way across.', news: 'Nothing comes' },
      brilliant: { text: 'There’s a long, clear gap where the tracks were. You take it. You’re announced at three stations.', news: 'Taxi announced at three stations', minutes: -6 },
    },
    specials: [
      {
        trait: 'speedDemon',
        choice: 0,
        good: true,
        outcome: { text: 'Kev races it. He says he won. Nobody can say he didn’t.', news: 'Taxi beats train, says driver', minutes: -6 },
      },
    ],
  },
  {
    id: 'a-permit',
    title: 'A permit',
    tags: ['conversation', 'traffic'],
    scene: 'permit',
    press: { section: 'Politics', shows: 'The booth' },
    cities: ['future'],
    weight: 1.5,
    setup: 'You need a permit for this street. They’re free, says the man in the booth. The office is at the other end of the street.',
    choices: [
      { label: 'Point out the problem' },
      {
        label: 'Buy a permit off a man',
        outcomes: {
          disaster: { text: 'It’s a permit for a boat. The man in the booth would like to see the boat.', news: 'Taxi asked to produce boat', minutes: 7, money: -15, label: 'Permit' },
          rough: { text: 'It’s a real permit, for somebody called Linda. You have to be Linda for a while.', news: 'Passenger is Linda for a while', minutes: 5 },
          fine: { text: 'The booth man looks at it upside down and waves you through.', news: 'Permit passes upside down', minutes: 1 },
          brilliant: { text: 'It’s the only permit ever issued. The city buys it back for its museum.', news: 'Only permit goes to museum', money: 15, label: 'Museum' },
        },
      },
    ],
    outcomes: {
      disaster: { text: 'He sees the problem. He’s been there fourteen years, and he finally sees it. He’s gone. You’re in the booth until they find somebody.', news: 'Man in booth replaced by passenger', minutes: 10 },
      rough: { text: 'He agrees with everything you say. He always has. He’d still need to see your permit.', news: 'Man in booth agrees completely', minutes: 7 },
      fine: { text: 'He goes for his lunch. The barrier isn’t attached to anything.', news: 'Barrier not attached to anything' },
      brilliant: { text: 'He asks the booth above. They ask the one above that. It goes up for a long time. “Oh, go on,” says somebody.', news: '“Oh, go on,” says somebody high up', minutes: -5 },
    },
    specials: [
      {
        trait: 'intimidating',
        good: true,
        outcome: { text: 'Tiny picks up the barrier and asks him where he’d like it.', news: 'Woman asks where barrier goes', minutes: -4 },
      },
    ],
  },
  {
    id: 'personality',
    title: 'Personality upgrade',
    tags: ['conversation', 'medical'],
    scene: 'personality',
    press: { section: 'Health', shows: 'The old personality' },
    cities: ['future'],
    not: ['driverGuy', 'mariner'],
    weight: 1.5,
    setup: 'A woman at the lights is giving out free personality upgrades. {driver} has already said yes.',
    choices: [
      { label: 'See what it is' },
      { label: 'Ask for the old one back', certain: { text: 'They’ve kept it in a bag. {driver} puts it back in and asks what day it is.', news: 'Old personality kept in bag', minutes: 3 } },
    ],
    outcomes: {
      disaster: { text: 'It’s confidence. {driver} doesn’t need the map. {driver} doesn’t need the road.', news: 'Confident driver leaves road', minutes: 10 },
      rough: { text: 'It’s curiosity. “What’s that?” says {driver}. It’s a wall. “What’s it for?”', news: 'Driver asks what wall is for', minutes: 6 },
      fine: { text: 'It’s manners. {driver} lets one car out, and thanks you for coming.', news: 'Driver thanks passenger for coming', minutes: 1 },
      brilliant: { text: 'It’s punctuality. It runs out at midnight, so you make the most of it.', news: 'Punctuality runs out at midnight', minutes: -6 },
    },
    specials: [
      {
        trait: 'normal',
        good: true,
        outcome: { text: 'She says Steve’s already got one fitted. It isn’t one of theirs. Steve says he’d like to go now, please.', news: 'Driver already has one fitted', minutes: -3 },
      },
      {
        trait: 'temper',
        good: false,
        outcome: { text: 'They’ve given Sister Bernadette patience. She’s never had any. She lets everybody go first.', news: 'Nun lets everybody go first', minutes: 8 },
      },
    ],
  },
  {
    id: 'still-loading',
    title: 'Still loading',
    tags: ['route'],
    scene: 'loading',
    press: { section: 'Technology', shows: 'The road so far' },
    cities: ['future'],
    weight: 1.5,
    setup: 'The road stops. There’s a sign up. It says the rest of the road’s still loading.',
    choices: [
      { label: 'Drive on' },
      { label: 'Wait for it', certain: { text: 'It gets to ninety-nine. It stays on ninety-nine. You know how it is.', news: 'Road gets to ninety-nine per cent', minutes: 4 } },
    ],
    outcomes: {
      disaster: { text: 'You’re on the bit that hasn’t come through. It hasn’t got an underneath yet.', news: 'Road has no underneath yet', minutes: 10 },
      rough: { text: 'It’s come through, but not very well. The corners are in the wrong order.', news: 'Corners in wrong order', minutes: 7 },
      fine: { text: 'It turns up just in front of your wheels, all the way along.', news: 'Road keeps up with taxi' },
      brilliant: { text: 'It’s loaded the end first. You start there.', news: 'End of road arrives first', minutes: -7 },
    },
    specials: [
      {
        trait: 'gpsHater',
        good: true,
        outcome: { text: 'Norman never waits for it. He’s driving on what was here before.', news: 'Man drives on old road', minutes: -4 },
      },
      {
        trait: 'selfDriving',
        good: true,
        outcome: { text: 'CABBY knows the road from work. It has a word. The road comes through.', news: 'Road does taxi a favour', minutes: -4 },
      },
    ],
  },
];
