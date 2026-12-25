import type { Covers } from '../../game/edition.ts';

/** What each city's two papers make of Inspector Yesterday, in every way it can go. It works like the list in `normal.ts`. */

/** Rex first, then Penelope. */
export const NORMAL_INSPECTIONS: Covers = {
  'Skip gets ticket, taxi gets away': [
    ['Skip gets parking ticket while taxi escapes!', 'A skip cannot even move, and that is why they picked on it. We say put a ticket on the taxi, and set that skip free.'],
    ['Skip is given a parking ticket', 'An inspector gave a skip a parking ticket, and lost a taxi over it. One does respect a man who finishes what he is doing.'],
  ],
  'Taxi filed under T, then C, then V': [
    ['Inspector loses entire taxi in filing cabinet!', 'The taxi is under T, or it is under C, or it is under V. We would like to know how big this cabinet is, and who else is in there.'],
    ['Inspector files a taxi, three times', 'The taxi went under T, then C, then V. One has not seen anything so well looked after since the good silver.'],
  ],
  'Man reads form to passenger': [
    ['Passenger forced to listen to an entire form!', 'The form is for not having the form. The inspector read all of it, and then he did the notes, and nobody was arrested.'],
    ['Form is read aloud at the roadside', 'An inspector performed the form for the passenger in full, with the notes. One has paid for worse, and there was no interval there.'],
  ],
  'Inspector fines himself, pays witness': [
    ['Inspector caught without a permit, by himself!', 'The inspector’s own permit ran out in 1908, so he paid the fine, and then he paid the passenger for watching. We watched too.'],
    ['Inspector fines himself, and tips the witness', 'The inspector found that his own permit ran out in 1908. One would have him to lunch.'],
  ],
  'Inspector approves taxi by mistake': [
    ['Inspector uses wrong stamp and approves a taxi!', 'The inspector meant no, and he stamped yes, and now it is official. One slip like that, and there is a taxi on the road.'],
    ['Taxi is approved by mistake, and beautifully', 'The inspector had used the wrong stamp, and then cleared the road for it. One never saw a mistake so well dressed.'],
  ],
};

/** Vera first, then Patch. */
export const FUTURE_INSPECTIONS: Covers = {
  'Vending machine asked for its papers': [
    ['Vending machine is asked for its papers', 'The machine had been serving without them. A taxi that was also stopped has chosen to be inspected another time.'],
    ['the inspector let that taxi go. why?', 'The inspector stopped to question a vending machine, and a taxi got away. Ask what the machine [saw]. It only sees hands.'],
  ],
  'Passenger given very long number': [
    ['Passenger receives longest queueing number yet', 'The passenger’s number is the longest we have issued. The queue is served from the other end, so everybody can look forward to it.'],
    ['that queue number’s too long for a queue', 'A passenger got a number, and the queue’s starting from the other end. Read it backwards. It’s a phone number. [Nobody] picks up.'],
  ],
  'Passenger doesn’t match taxi': [
    ['Passenger and taxi confirmed as separate items', 'The passenger and the taxi were both scanned, and the results have been agreed. We apologise to the taxi for any comparison.'],
    ['they checked if the passenger was the taxi', 'They scanned a passenger and a taxi, and it came back as no match. So sometimes it’s a [match]. Look at the people in the street.'],
  ],
  'Offence put off until next year': [
    ['Next year’s offences are available to reserve', 'One passenger is already booked in for theirs. They were paid for the wait, and say that they cannot remember doing it yet.'],
    ['passenger’s crime isn’t till next year', 'The police know what a passenger’s going to do, and paid them to wait for it. The date’s on the form, under the [coffee].'],
  ],
  'Office gives passenger time back': [
    ['Passenger receives refund, in minutes', 'The time was returned in good condition, and traffic was held while it was put back. It is not usually returnable.'],
    ['an office gave back time. so whose has it got?', 'The passenger’s minutes were in a drawer, with a name on. Everybody’s missing some. Now we know whose [desk] they’re in.'],
  ],
};

/** Marnie first, then Barnaby. */
export const FANTASY_INSPECTIONS: Covers = {
  'Dragon moves ducks along': [
    ['Dragon explains pavement to ducks', 'A dragon landed to help some ducks, so the taxi got away. A duck can walk, swim and fly, so nobody knows where to park one.', 'What is a duck waiting for?'],
    ['The inspector’s dragon moves some ducks', 'A dragon came down to move some ducks, and a taxi escaped. In 1290 the ducks had right of way, and a small crown.'],
  ],
  'Dragon breathes forms on taxi': [
    ['Dragon breathes on taxi, and it is all forms', 'A dragon breathes out whatever it has been fed. This one works in an office, and eats at its desk.', 'What would a form breathe out?'],
    ['A taxi is buried in paperwork, by a dragon', 'The forms came out of a dragon, and had to be signed. The old dragons only burned the town, and that was over by supper.'],
  ],
  'First stone laid for permit office': [
    ['New permit office has one stone, or possibly two', 'A passenger was made to wait beside the stone. A building starts as one stone, and then the others hear about it.', 'Who was the first stone waiting for?'],
    ['The permit office’s first stone is laid, unsung', 'The stone is for a permit office, and a passenger was detained to watch. The cathedral had a choir, and took until 1611.'],
  ],
  'Dragon found to have no permit': [
    ['Inspector’s dragon turns out not to be allowed', 'The inspector riding the dragon paid its fine. A dragon has no pockets, and that is why it has to sleep on its money.', 'Where does a dragon keep its keys?'],
    ['The inspector’s dragon has no permit', 'The dragon had no permit, and its rider paid the fine. Nobody asked the dragon of 1412 for anything, as there was not time.'],
  ],
  'Dragon parked in permit office': [
    ['Missing permit office was under dragon', 'The office has not been built yet, but that is where it will be. Everything is somewhere, even before it is there.', 'What else is a dragon sitting on?'],
    ['A permit is granted, beneath a dragon', 'The beast had parked upon the office. The road was then cleared for a taxi, as it last was for a queen, in 1702.'],
  ],
};

/** Cordelia first, then Leonard. */
export const ELDRITCH_INSPECTIONS: Covers = {
  'Puddle asked how deep it is': [
    ['An inspector tells a puddle far too much', 'An inspector in a diving bell stopped to ask a puddle how deep it was, and lost a taxi. The puddles all talk to each other.'],
    ['Depth of puddle is looked into, at last', 'An inspector stopped his diving bell to measure a puddle, and a taxi got away. It is the blocked drain by the bank. We rang.'],
  ],
  'Taxi looked at under pressure': [
    ['An inspector lowers a taxi a long way down', 'An inspector in a diving bell lowered a taxi, to look at it under pressure. Something down there will have looked at it too.'],
    ['Taxi is lowered into the sea, for a safety check', 'An inspector lowered a taxi into deep water, to look at it under pressure. They do that with watches, and nobody complains.'],
  ],
  'Ink runs off waterproof form': [
    ['Inspector’s form will not let him write on it', 'An inspector tried all his pens on a waterproof form, and the ink ran off. Some things will not let anybody write them down.'],
    ['Waterproof form works better than it should', 'An inspector tried all his pens, and the ink ran off his waterproof form. He should have used a pencil. We keep one on a string.'],
  ],
  'Signature on permit older than paper': [
    ['Taxi’s permit was refused by somebody very old', 'An inspector cannot read the name on a taxi’s permit, because it is older than paper. We could read it. We have shut the book.'],
    ['Signature is not ancient, only untidy', 'An inspector could not read who had signed a taxi’s permit. He says that it is older than paper. So are most people at the council.'],
  ],
  'Permit found where nobody had looked': [
    ['A lost permit was in the place nobody can find', 'An inspector looked where nobody has ever looked, and a taxi’s permit was there. Whatever else is there has seen him now.'],
    ['Lost permit turns up, as they always do', 'An inspector found a taxi’s permit where nobody had looked, so he had to pay. It will have been behind the radiator.'],
  ],
};
