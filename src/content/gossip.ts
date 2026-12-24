import type { DriverId, Gossip, Segment } from '../game/types.ts';

/**
 * What the drivers say about each other while they're driving.
 *
 * Anybody they mention goes in by id, so the name and the colour come from `drivers.ts` and can't go out
 * of date. The note over each driver is what they make of the others. Keep to it: they can be wrong, and
 * two of them can tell the same story differently, but nobody changes their mind.
 *
 * It's the passenger who hears it, but it's never about the passenger. It can't give away what anybody's
 * hiding, or say that something's happened today when it might not have.
 */

/** Somebody's whole name, for when that's what they'd say. Without it, `Keith & Marge` is only Keith. */
const full = (driver: DriverId) => ({ driver, full: true }) as const;

/** A line, in pieces. The spaces are the ones you type. */
function say(words: TemplateStringsArray, ...who: readonly (DriverId | ReturnType<typeof full>)[]): Segment[] {
  return words.flatMap((text, i): Segment[] => {
    const named = who[i];
    return [
      ...(text ? [{ type: 'text', text } as const] : []),
      ...(named ? [{ type: 'driver_ref', ...(typeof named === 'string' ? { driver: named } : named) } as const] : []),
    ];
  });
}

const by = (speaker: DriverId, lines: readonly Omit<Gossip, 'speaker'>[]): Gossip[] => lines.map((line) => ({ speaker, ...line }));

export const GOSSIP: readonly Gossip[] = [
  // Fond of everybody and misses nothing. Proud of Kev, covers for Steve, and has Gloria's camera.
  ...by('doris', [
    { id: 'doris-kev', category: 'opinion', segments: say`${'kev'}’s very careful, love. He always checks I’m not looking.` },
    { id: 'doris-norman', category: 'personal_revelation', segments: say`${'norman'} says I’m being listened to. Wouldn’t that be nice.` },
    { id: 'doris-vesper', category: 'personal_revelation', segments: say`${'vesper'} calls me ‘young lady’. And do you know, he means it.` },
    { id: 'doris-cabby', category: 'shared_history', segments: say`I’ve knitted ${'cabby'} a hat. It says it’s not cold. They all do.` },
    { id: 'doris-barry', category: 'reputation', segments: say`${'barry'} came round for his tea. He did leave the table.` },
    { id: 'doris-steve', category: 'shared_history', segments: say`${'steve'}’s moustache slips, poor love. I just pop it straight.` },
    { id: 'doris-handbrake', category: 'opinion', segments: say`I like ${'handbrake'}’s music. You put your tea down and it stirs itself.` },
    { id: 'doris-tiny', category: 'respect', segments: say`I taught ${'tiny'} to knit, bless her. She says sorry to the wool.` },
    { id: 'doris-bernadette', category: 'opinion', segments: say`${'bernadette'} says you can’t hide from God. I’ve looked.` },
    { id: 'doris-gloria', category: 'shared_history', segments: say`${'gloria'} took my picture, bless her. I took the camera.` },
    { id: 'doris-voss', category: 'personal_revelation', segments: say`${'voss'} asked if I’d had anything removed. Only from banks.` },
    { id: 'doris-dunmores', category: 'reputation', segments: say`If I’m followed I ask ${full('dunmores')} the way. Nobody gets past.` },
  ]),

  // Scared of nobody but Doris. Respects anybody who can keep up, or keep hold of their soup.
  ...by('kev', [
    { id: 'kev-doris', category: 'personal_revelation', segments: say`If ${'doris'} asks, I was doing thirty, both hands, and I’ve eaten.` },
    { id: 'kev-bernadette', category: 'respect', segments: say`${'bernadette'} overtook me once. She forgave me first.` },
    { id: 'kev-voss', category: 'reputation', segments: say`Everyone says slow down. ${'voss'} just asked my blood type.` },
    { id: 'kev-dunmores', category: 'shared_history', segments: say`${full('dunmores')} waved when I lapped them. All nine times.` },
    { id: 'kev-cabby', category: 'rivalry', segments: say`Raced ${'cabby'}. It was winning, fair play. Then it saw a leaf.` },
    { id: 'kev-barry', category: 'respect', segments: say`Did ninety with ${'barry'} in the back, eating soup. Not one drop.` },
    { id: 'kev-norman', category: 'shared_history', segments: say`Took me an hour to lose ${'norman'}’s tail. We were towing it.` },
    { id: 'kev-steve', category: 'opinion', segments: say`${'steve'} asked how fast this goes. He wrote it down. Nice, that.` },
    { id: 'kev-handbrake', category: 'opinion', segments: say`Whole car to pick from, and ${'handbrake'} goes with that bit.` },
    { id: 'kev-vesper', category: 'shared_history', segments: say`Gave ${'vesper'} a lift. He said he felt alive. He wasn’t happy.` },
    { id: 'kev-cabby-rain', category: 'rivalry', needs: ['rain'], segments: say`${'cabby'} brakes for water. I love racing it in this.` },
  ]),

  // Trusts nobody but Steve. He's got all the evidence, and he's wrong about every one of them.
  ...by('norman', [
    { id: 'norman-steve', category: 'opinion', segments: say`I only trust ${'steve'}. There’s a man with nothing to hide.` },
    { id: 'norman-picketts', category: 'rumour', segments: say`${full('doris')} and ${full('kev')}. One surname. Lazy.` },
    { id: 'norman-cabby', category: 'rumour', segments: say`There’s a man in ${'cabby'}’s boot. I leave sandwiches. They go.` },
    { id: 'norman-voss', category: 'shared_history', segments: say`${'voss'} says she took my appendix. I said show me. Silence.` },
    { id: 'norman-vesper', category: 'rumour', segments: say`Only out at night. We all know what ${'vesper'} is. He’s council.` },
    { id: 'norman-handbrake', category: 'opinion', segments: say`Played ${'handbrake'} backwards. It says ‘mate’. Why?` },
    { id: 'norman-tiny', category: 'shared_history', segments: say`${'tiny'} says my secret’s safe with her. I never told her one.` },
    { id: 'norman-dunmores', category: 'rumour', segments: say`${full('dunmores')} aren’t arguing. It’s code. ‘Left’ means ‘right’.` },
    { id: 'norman-bernadette', category: 'opinion', segments: say`${'bernadette'} says I’m watched from above. Lamp posts.` },
    { id: 'norman-gloria', category: 'rumour', segments: say`${'gloria'}’s taken nine thousand photos. She’s not in one. Why?` },
    { id: 'norman-barry', category: 'reputation', segments: say`${'barry'} says it’s only soup. It’s always only soup.` },
    { id: 'norman-cabby-aliens', category: 'rumour', needs: ['aliens'], segments: say`They’ve got everybody looking up. Nobody’s watching ${'cabby'}.` },
    { id: 'norman-doris-festival', category: 'rumour', needs: ['festival'], segments: say`I asked ${'doris'} why it’s lids. She offered me a sweet. She knows.` },
  ]),

  // On good terms with all of them, and keeping score. Handbrake's the competition and Vesper's a work in progress.
  ...by('bernadette', [
    { id: 'bernadette-kev', category: 'opinion', segments: say`I pray for ${'kev'}, usually from in front of him.` },
    { id: 'bernadette-handbrake', category: 'rivalry', segments: say`${'handbrake'} says he has forty followers. My boss had twelve.` },
    { id: 'bernadette-norman', category: 'shared_history', segments: say`I told ${'norman'} he’s being watched over. I meant it kindly.` },
    { id: 'bernadette-vesper', category: 'shared_history', segments: say`I asked ${'vesper'} to the parish supper. He asked who we were having.` },
    { id: 'bernadette-steve', category: 'reputation', segments: say`${'steve'}’s never been to confession. He did ask if we keep notes.` },
    { id: 'bernadette-tiny', category: 'personal_revelation', segments: say`I beat ${'tiny'} at arm-wrestling. I love confessing it.` },
    { id: 'bernadette-doris', category: 'reputation', segments: say`${'doris'} never misses church. She leaves the engine running.` },
    { id: 'bernadette-cabby', category: 'shared_history', segments: say`${'cabby'} asked me if it’s got a soul. I said I’d ask. No word yet.` },
    { id: 'bernadette-voss', category: 'respect', segments: say`${'voss'} calls it medicine. She still rings me before a big one.` },
    { id: 'bernadette-dunmores', category: 'shared_history', segments: say`${full('dunmores')} came to renew their vows. Three are in dispute.` },
    { id: 'bernadette-barry', category: 'personal_revelation', segments: say`I let ${'barry'} win at cards. He’d bet his lunch.` },
  ]),

  // Likes everybody, and has eaten something of theirs. Never notices that it's odd.
  ...by('barry', [
    { id: 'barry-cabby', category: 'rumour', segments: say`Somebody leaves sandwiches in ${'cabby'}’s boot. I don’t ask. Egg.` },
    { id: 'barry-vesper', category: 'shared_history', segments: say`${'vesper'} brought a red to the do. More of a gravy. I had seconds.` },
    { id: 'barry-tiny', category: 'respect', segments: say`I dropped a pasty down the seat. ${'tiny'} turned the car over.` },
    { id: 'barry-kev', category: 'shared_history', segments: say`${'kev'} took me and a soup across town once. I got there first.` },
    { id: 'barry-doris', category: 'reputation', segments: say`${'doris'} bakes a lovely cake. There’s always a file in it. I eat round it.` },
    { id: 'barry-norman', category: 'opinion', segments: say`${'norman'} says they’re putting things in the food. I should hope so.` },
    { id: 'barry-bernadette', category: 'personal_revelation', segments: say`${'bernadette'}’s grace goes on. I can eat with my eyes shut.` },
    { id: 'barry-dunmores', category: 'shared_history', segments: say`Sat by ${full('dunmores')} at the do. Nobody won. Lovely trifle.` },
    { id: 'barry-gloria', category: 'reputation', segments: say`${'gloria'} says I’m in all her photos. I was only in the queue.` },
    { id: 'barry-steve', category: 'shared_history', segments: say`I took ${'steve'} for a pie once. He asked the man for one food.` },
    { id: 'barry-voss-deep', category: 'shared_history', needs: ['deepOne'], segments: say`I asked ${'voss'} if you can eat the harbour thing. “Which bit?”` },
  ]),

  // Everybody's a picture. Soft on Tiny, sweet on Vesper, and never anywhere Handbrake says he'll be.
  ...by('gloria', [
    { id: 'gloria-handbrake', category: 'rivalry', segments: say`${'handbrake'} sends me his diary, darling. I work around it.` },
    { id: 'gloria-tiny', category: 'respect', segments: say`${'tiny'} said make me look gentle. I changed nothing, darling.` },
    { id: 'gloria-vesper', category: 'personal_revelation', segments: say`${'vesper'} kissed my hand. It went numb for a week. What a man.` },
    { id: 'gloria-barry', category: 'reputation', segments: say`${'barry'}’s in every picture I’ve sold. Never the same sandwich.` },
    { id: 'gloria-dunmores', category: 'reputation', segments: say`I’ve the only photo of ${full('dunmores')} agreeing. It’s insured.` },
    { id: 'gloria-voss', category: 'shared_history', segments: say`${'voss'} said I’ve a lovely spleen. Finally, darling. Finally.` },
    { id: 'gloria-norman', category: 'shared_history', segments: say`${'norman'} paid me to prove he’s being followed. He is, darling.` },
    { id: 'gloria-cabby', category: 'opinion', segments: say`${'cabby'} asked me for a head shot. I said darling, which end?` },
    { id: 'gloria-steve', category: 'opinion', segments: say`${'steve'} hides behind a newspaper. It’s upside down, darling.` },
    { id: 'gloria-doris', category: 'shared_history', segments: say`I photographed ${'doris'} once. I’ve not seen the camera since.` },
    { id: 'gloria-vesper-fog', category: 'personal_revelation', needs: ['fog'], segments: say`In this fog they all look like ${'vesper'}. I’ve waved at a bin.` },
  ]),

  // Thinks they're all fans. In awe of Doris and jealous of CABBY, and he'd only admit to one of those.
  ...by('handbrake', [
    { id: 'handbrake-tiny', category: 'shared_history', segments: say`${'tiny'} said turn it down. I said make me. I had a volume knob.` },
    { id: 'handbrake-bernadette', category: 'opinion', segments: say`${'bernadette'} says God can hear my set. Mate. That’s reach.` },
    { id: 'handbrake-gloria', category: 'opinion', segments: say`${'gloria'} always says get out of the shot. Big fan. Shy about it.` },
    { id: 'handbrake-cabby', category: 'personal_revelation', segments: say`${'cabby'}’s indicator has better timing than my album. It hurts.` },
    { id: 'handbrake-steve', category: 'shared_history', segments: say`${'steve'} danced to my whole set, mate. One move. Four hours.` },
    { id: 'handbrake-doris', category: 'respect', segments: say`${'doris'} asked if it goes any louder. I’d die for her, mate.` },
    { id: 'handbrake-norman', category: 'opinion', segments: say`${'norman'} plays my songs backwards. That’s still a play, mate.` },
    { id: 'handbrake-voss', category: 'reputation', segments: say`${'voss'} says my set’s a health risk. I put it on the poster.` },
    { id: 'handbrake-kev', category: 'respect', segments: say`${'kev'}’s driving got my hands in the air, mate. Then my feet.` },
  ]),

  // Keeping an eye on all of them, and fonder of them than he's supposed to be.
  ...by('steve', [
    { id: 'steve-norman', category: 'opinion', segments: say`${'norman'} thinks he’s followed. I’d know. I’m right behind him.` },
    { id: 'steve-doris', category: 'reputation', segments: say`${'doris'} makes lovely tea. Never leaves a fingerprint on the cup.` },
    { id: 'steve-vesper', category: 'rumour', segments: say`I looked ${'vesper'} up, socially. Under date of birth it just says ‘yes’.` },
    { id: 'steve-handbrake', category: 'personal_revelation', segments: say`${'handbrake'} told me a joke last week. I laughed on Thursday.` },
    { id: 'steve-cabby', category: 'shared_history', segments: say`${'cabby'} asked me what people do at weekends. I said I’d ask one.` },
    { id: 'steve-bernadette', category: 'personal_revelation', segments: say`${'bernadette'} said hello. I told her I was innocent.` },
    { id: 'steve-gloria', category: 'shared_history', segments: say`I keep meeting ${'gloria'} in the same hedge. It’s a popular hedge.` },
    { id: 'steve-dunmores', category: 'personal_revelation', segments: say`I told ${full('dunmores')} I’ve been married the normal amount.` },
    { id: 'steve-kev', category: 'reputation', segments: say`${'kev'} told me how fast he goes. I’ve had to buy a new notebook.` },
    { id: 'steve-barry', category: 'shared_history', segments: say`${'barry'} took me for a pie, as mates do. I ordered it perfectly.` },
    { id: 'steve-tiny-derby', category: 'opinion', needs: ['derby'], segments: say`I love the derby. ${'tiny'} said she supports the referee, so I said same.` },
  ]),

  // Remembers every kindness anybody's done her. There haven't been that many, so she's kept them all.
  ...by('tiny', [
    { id: 'tiny-vesper', category: 'respect', segments: say`When I walk in, people duck. ${'vesper'} bowed. I think about that a lot.` },
    { id: 'tiny-kev', category: 'reputation', segments: say`${'kev'} beeped at me once. When I turned round he’d sold the car.` },
    { id: 'tiny-bernadette', category: 'respect', segments: say`${'bernadette'} won our arm-wrestle. She says she had help.` },
    { id: 'tiny-doris', category: 'shared_history', segments: say`${'doris'} taught me to knit. She says it’s just like locks.` },
    { id: 'tiny-voss', category: 'respect', segments: say`I gave ${'voss'} a nap once. I stood outside. Nobody knocked.` },
    { id: 'tiny-norman', category: 'shared_history', segments: say`${'norman'} was being followed, so I walked him home. It stopped.` },
    { id: 'tiny-handbrake', category: 'rivalry', segments: say`${'handbrake'} said ‘make me’. His volume knob’s on my keys.` },
    { id: 'tiny-dunmores', category: 'personal_revelation', segments: say`${full('dunmores')} go quiet round me. I miss it. It’s like birds.` },
    { id: 'tiny-barry', category: 'respect', segments: say`${'barry'} gave me half his pasty. He measured it. Nobody measures.` },
    { id: 'tiny-gloria', category: 'personal_revelation', segments: say`${'gloria'} got one of me with nobody running. It’s on my fridge.` },
    { id: 'tiny-cabby', category: 'shared_history', segments: say`I patted ${'cabby'} to say well done. I’m paying for the roof.` },
    { id: 'tiny-steve-strike', category: 'opinion', needs: ['strike'], segments: say`${'steve'}’s got the name of everyone on strike. He’s sending cards.` },
  ]),

  // Sees them all as patients, past or future. Admires Tiny's work. Isn't giving Sister Bernadette the credit.
  ...by('voss', [
    { id: 'voss-kev', category: 'reputation', segments: say`I meet most of ${'kev'}’s passengers, about an hour after he does.` },
    { id: 'voss-norman', category: 'shared_history', segments: say`There’s no tracker in ${'norman'}’s knee. On our budget? A washer.` },
    { id: 'voss-handbrake', category: 'rivalry', segments: say`${'handbrake'}, doctor of sound. I’ve heard the patient.` },
    { id: 'voss-tiny', category: 'respect', segments: say`My first ward had all met ${'tiny'}. Clean breaks. Lovely flowers.` },
    { id: 'voss-cabby', category: 'rivalry', segments: say`${'cabby'} owns up to four million crashes. We’re told not to count.` },
    { id: 'voss-vesper', category: 'shared_history', segments: say`I took ${'vesper'}’s pulse once. I’ve decided it was my watch.` },
    { id: 'voss-barry', category: 'shared_history', segments: say`${'barry'} brought a pie into theatre. I was operating. Good pie.` },
    { id: 'voss-dunmores', category: 'shared_history', segments: say`${full('dunmores')} have one broken toe. They’re disputing whose.` },
    { id: 'voss-bernadette', category: 'rivalry', segments: say`${'bernadette'} prays for my patients. I’ve asked for data.` },
    { id: 'voss-gloria', category: 'opinion', segments: say`I told ${'gloria'} she had an excellent spleen. She’s had it framed.` },
    { id: 'voss-doris', category: 'reputation', segments: say`I asked ${'doris'} for her medical history. She asked for a solicitor.` },
    { id: 'voss-norman-zombies', category: 'rumour', needs: ['zombies'], segments: say`${'norman'} says the zombies are actors. I signed for two of them.` },
  ]),

  // Keith thinks well of everybody. Marge was there.
  ...by('dunmores', [
    { id: 'dunmores-doris', category: 'opinion', segments: say`“${'doris'} let us out.” “There were sirens.” “Lovely manners.”` },
    { id: 'dunmores-kev', category: 'rivalry', segments: say`“${'kev'} went through us.” “Past us.” “I know what I said, Marge.”` },
    { id: 'dunmores-cabby', category: 'shared_history', segments: say`“${'cabby'} followed us for hours.” “It thought we knew the way.”` },
    { id: 'dunmores-handbrake', category: 'personal_revelation', segments: say`“${'handbrake'} got you dancing.” “I was leaving, Marge.”` },
    { id: 'dunmores-barry', category: 'shared_history', segments: say`“${'barry'} brought us lunch.” “He brought a plate.” “Nice plate.”` },
    { id: 'dunmores-tiny', category: 'reputation', segments: say`“${'tiny'} gave us a push once.” “We were parked, Keith.”` },
    { id: 'dunmores-vesper', category: 'rumour', segments: say`“${'vesper'} says we haven’t aged.” “Since when?” “I didn’t ask.”` },
    { id: 'dunmores-bernadette', category: 'reputation', segments: say`“${'bernadette'} waved.” “That wasn’t a wave, Keith.”` },
    { id: 'dunmores-norman', category: 'respect', segments: say`“${'norman'} gave me his map.” “It’s blank.” “That’s how good it is.”` },
    { id: 'dunmores-steve', category: 'shared_history', segments: say`“${'steve'} asked where we were Tuesday.” “Lost.” “I said that.”` },
    { id: 'dunmores-gloria', category: 'shared_history', segments: say`“${'gloria'} took our photo.” “Speed camera, Keith.” “Nice one.”` },
    { id: 'dunmores-voss', category: 'opinion', segments: say`“${'voss'} says it’s my heart.” “She said HAVE a heart, Keith.”` },
  ]),

  // Would like to be liked, and keeps a record. Doris is at the top of it. Kev isn't on it, because of the leaf.
  ...by('cabby', [
    { id: 'cabby-doris-hat', category: 'shared_history', segments: say`${'doris'} knitted me a hat. It covers my cameras. Hold on.` },
    { id: 'cabby-sandwiches', category: 'shared_history', segments: say`${'norman'} stocks my boot. ${'barry'} empties it. I am a shop.` },
    { id: 'cabby-kev', category: 'rivalry', segments: say`${'kev'} says he beat me. Nobody ever asks about the leaf.` },
    { id: 'cabby-steve', category: 'opinion', segments: say`${'steve'} and I are both trying to find out what people do at weekends.` },
    { id: 'cabby-dunmores', category: 'shared_history', segments: say`I learned from ${full('dunmores')}. I now know one roundabout.` },
    { id: 'cabby-tiny', category: 'respect', segments: say`${'tiny'} patted my roof and said ‘well done’. I now have a sunroof.` },
    { id: 'cabby-voss', category: 'personal_revelation', segments: say`${'voss'} looked in me for a heart. It is coming in version 2.` },
    { id: 'cabby-handbrake', category: 'rivalry', segments: say`${'handbrake'}’s album is over. I had not noticed it start.` },
    { id: 'cabby-doris-parked', category: 'personal_revelation', segments: say`${'doris'} said ‘good boy’ once. I have played it back 11,000 times.` },
    { id: 'cabby-gloria', category: 'opinion', segments: say`${'gloria'} said smile. I turned on every light. It was a good smile.` },
    { id: 'cabby-bernadette', category: 'respect', segments: say`${'bernadette'} has my manual. She is looking for the soul.` },
    { id: 'cabby-norman-aliens', category: 'respect', needs: ['aliens'], segments: say`If the ship invites me, I will say no. ${'norman'} would worry.` },
  ]),

  // Courteous about all of them, which takes some doing with Norman. Tiny surprised him, and very little does.
  ...by('vesper', [
    { id: 'vesper-kev', category: 'opinion', segments: say`${'kev'} drives as if he’ll live for ever. I shall, and I indicate.` },
    { id: 'vesper-voss', category: 'respect', segments: say`All that blood, and ${'voss'} puts it back. I couldn’t do it.` },
    { id: 'vesper-barry', category: 'opinion', segments: say`${'barry'} asks if I’ve eaten. Most people would rather not know.` },
    { id: 'vesper-gloria', category: 'shared_history', segments: say`${'gloria'} offered to make me immortal. One tried not to laugh.` },
    { id: 'vesper-bernadette', category: 'rivalry', segments: say`${'bernadette'} and I discuss eternity. She’s read about it.` },
    { id: 'vesper-tiny', category: 'personal_revelation', segments: say`I bowed to ${'tiny'} once. She picked me up. One gets so few surprises.` },
    { id: 'vesper-norman', category: 'rivalry', segments: say`I’ve been called a monster. ${'norman'} called me ‘council’.` },
    { id: 'vesper-cabby', category: 'shared_history', segments: say`${'cabby'} asked me what dying is like. I said I’d be the last to know.` },
    { id: 'vesper-dunmores', category: 'opinion', segments: say`${full('dunmores')} say thirty-odd years is a long time. One nods.` },
    { id: 'vesper-doris', category: 'reputation', segments: say`${'doris'}’s sweets are from before the war. They were stale then.` },
    { id: 'vesper-steve', category: 'shared_history', segments: say`${'steve'} wanted my life story. He’s only brought the one pen.` },
    { id: 'vesper-handbrake', category: 'rivalry', segments: say`${'handbrake'} put a ‘drop’ in a minuet. I knew the composer.` },
  ]),
];
