import type { Covers } from '../../game/edition.ts';

/** What each city's two papers make of Inspector Yesterday, in every way it can go. It works like the list in `normal.ts`. */

/** Rex first, then Penelope. */
export const NORMAL_INSPECTIONS: Covers = {
  'Skip gets ticket, taxi gets away': [
    ['Skip gets a ticket! Taxi gets clean AWAY!', 'A SKIP can’t even MOVE. That’s why they PICKED on it. The taxi was doing FORTY. Ticket the TAXI! Free the SKIP!'],
    ['A skip is spoken to, firmly', 'An inspector gave it a parking ticket, and lost a taxi over it. One does respect a man who finishes what he is doing.'],
  ],
  'Taxi filed under T, then C, then V': [
    ['They’ve lost a taxi! In a DRAWER!', 'It’s under T. It’s under C. It’s under V. How big is this CABINET? Who ELSE is in there? Has anybody LOOKED?'],
    ['A taxi is put away properly', 'An inspector filed it three times, under three letters. One has not seen anything so well looked after since the good silver.'],
  ],
  'Man reads form to passenger': [
    ['Passenger read to! In the STREET!', 'There’s a form for not having the FORM. He read ALL of it. He did the NOTES. Who wrote it? Is there a SEQUEL?'],
    ['A form is read aloud at the roadside', 'It was performed in full, with the notes. One has paid for worse, and there was no interval there either.'],
  ],
  'Inspector fines himself, pays witness': [
    ['Inspector nicks himself! About TIME!', 'His OWN permit ran out in 1908! Nobody NOTICED! He’s paid the fine. He’s paid the witness. Who’s paying US?'],
    ['An inspector fines himself, and tips', 'He found that his own permit had run out, and fined himself in front of a witness. Then he tipped. One would have him to lunch.'],
  ],
  'Inspector approves taxi by mistake': [
    ['Wrong stamp! Taxi APPROVED!', 'He meant NO. He stamped YES. It’s OFFICIAL now! One slip, and there’s a TAXI on the road! Where does it END?'],
    ['A taxi is approved by mistake, and beautifully', 'A taxi was approved in error, and the inspector cleared the road for it. One never saw a mistake so well dressed.'],
  ],
};

/** Vera first, then Patch. */
export const FUTURE_INSPECTIONS: Covers = {
  'Vending machine asked for its papers': [
    ['Vending machine selected for random inspection', 'It had been serving without papers. A taxi that was also selected has chosen to be inspected another time.'],
    ['the inspector let that taxi go. why?', 'The office stopped to question a vending machine, and the taxi got away. Ask what the machine [saw]. It only sees hands.'],
  ],
  'Passenger given very long number': [
    ['Passenger receives extended queueing number', 'It is the longest we have issued. The queue is served from the other end, so everybody has something to look forward to.'],
    ['that queue number’s too long for a queue', 'They gave it to a passenger, and started from the other end. Read it backwards. It’s a phone number. [Nobody] picks up.'],
  ],
  'Passenger doesn’t match taxi': [
    ['Passenger and taxi confirmed as separate items', 'Both were scanned, and the results have now been agreed. We apologise to the taxi for any comparison.'],
    ['they checked the passenger against the taxi', 'It came back as no match. So sometimes it comes back as a [match]. Look at the people in the street. Look at the doors.'],
  ],
  'Offence put off until next year': [
    ['Next year’s offences available to reserve', 'One passenger is already booked in. They were paid for the wait, and say they cannot remember doing it yet.'],
    ['the crime’s next year. it’s in the diary', 'They know what the passenger’s going to do. They’ve paid them to wait for it. The date’s on the form, under the [coffee].'],
  ],
  'Office gives passenger time back': [
    ['Passenger receives refund, in minutes', 'The time was returned in good condition, and traffic was held while it was put back. It is not usually returnable.'],
    ['an office gave somebody’s time back. so it had it', 'The minutes were in a drawer, with a name on. Everybody’s missing some. Now we know whose [desk] they’re in.'],
  ],
};

/** Marnie first, then Barnaby. */
export const FANTASY_INSPECTIONS: Covers = {
  'Dragon moves ducks along': [
    ['Dragon explains pavement to ducks', 'It landed to do it, so the taxi got away. A duck can walk, swim and fly, and that is why nobody knows where to park one.', 'What is a duck waiting for?'],
    ['The ducks are moved, by order', 'A dragon came down for it, and a taxi escaped. In 1290 the ducks had right of way, and a small crown.'],
  ],
  'Dragon breathes forms on taxi': [
    ['Dragon breathes out, and it is all forms', 'A dragon breathes out whatever it has been fed. This one works in an office, and eats at its desk.', 'What would a form breathe out?'],
    ['A carriage is buried in paperwork', 'It came out of a dragon, and had to be signed. The old dragons only burned the town, and that was over by supper.'],
  ],
  'First stone laid for permit office': [
    ['New office has one stone, or possibly two', 'A passenger was made to wait beside it. A building starts as one stone, and then the others hear about it.', 'Who was the first stone waiting for?'],
    ['A first stone is laid, and nobody sang', 'It is for a permit office, and a passenger was detained to watch. The cathedral had a choir, and took until 1611.'],
  ],
  'Dragon found to have no permit': [
    ['Dragon turns out not to be allowed', 'The inspector on top paid its fine. A dragon has no pockets, and that is why it has to sleep on its money.', 'Where does a dragon keep its keys?'],
    ['A dragon is found to be out of order', 'It had no permit, and its rider paid the fine on the spot. Nobody asked the dragon of 1412 for anything. There was not time.'],
  ],
  'Dragon parked in permit office': [
    ['Missing office was under dragon', 'It has not been built yet, but that is where it will be. Everything is somewhere, even before it is there.', 'What else is a dragon sitting on?'],
    ['A permit is granted, beneath a dragon', 'The beast had parked upon the office. The road was then cleared for a taxi, as it last was for a queen, in 1702.'],
  ],
};
