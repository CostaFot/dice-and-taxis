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
    { id: 'doris-barry', category: 'reputation', segments: say`${'barry'} came round for his tea. He left the table. That’s all he left.` },
    { id: 'doris-steve', category: 'shared_history', segments: say`${'steve'}’s moustache slips, poor love. I just pop it straight.` },
    { id: 'doris-handbrake', category: 'opinion', segments: say`I like ${'handbrake'}’s music. You put your tea down and it stirs itself.` },
    { id: 'doris-tiny', category: 'respect', segments: say`I taught ${'tiny'} to knit, bless her. She says sorry to the wool.` },
    { id: 'doris-bernadette', category: 'opinion', segments: say`${'bernadette'} says you can’t hide from God. I’ve tried, love.` },
    { id: 'doris-gloria', category: 'shared_history', segments: say`${'gloria'} took my picture, bless her. I took the camera.` },
    { id: 'doris-voss', category: 'personal_revelation', segments: say`${'voss'} asked if I’d had anything removed. Only from banks.` },
    { id: 'doris-dunmores', category: 'reputation', segments: say`Ask ${full('dunmores')} the way. Nobody can follow you past that.` },
    { id: 'doris-brenda', category: 'reputation', segments: say`${'brenda'}’s never late. She’d have been ever so useful, once.` },
    { id: 'doris-gary', category: 'personal_revelation', segments: say`I gave ${'gary'} my number, bless him. Well, most of it.` },
    { id: 'doris-unit404', category: 'reputation', segments: say`${'unit404'} asked me to come quietly. I always do, love.` },
    { id: 'doris-roxie', category: 'respect', segments: say`${'roxie'} swears like a docker, bless her. I’ve borrowed two words.` },
    { id: 'doris-vito', category: 'reputation', segments: say`I’ve never met ${'vito'}, dear. He sends his love.` },
    { id: 'doris-hexa', category: 'shared_history', segments: say`${'hexa'} offered me the whole world. I said no, dear, I’ve got a cat.` },
    { id: 'doris-hester', category: 'respect', segments: say`${'hester'} mended my begonias, bless her. One’s a doorman now.` },
    { id: 'doris-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} laid his cloak on a puddle for me. I’ve got six now.` },
    { id: 'doris-evelyn', category: 'respect', segments: say`${'evelyn'} changes when the tide’s in, love. She always brings a towel.` },
    { id: 'doris-shoggoth', category: 'shared_history', segments: say`I told ${'shoggoth'} to make himself at home. He’s my porch now.` },
    { id: 'doris-cardboard-rain', category: 'shared_history', needs: ['rain'], segments: say`${'cardboard'}’s car was out in the rain. I’ve hung it on the line.` },
  ]),

  // Scared of nobody but Doris. Respects anybody who can keep up, or keep hold of their soup.
  ...by('kev', [
    { id: 'kev-doris', category: 'personal_revelation', segments: say`If ${'doris'} asks, I was doing thirty, both hands, and I’ve eaten.` },
    { id: 'kev-bernadette', category: 'respect', segments: say`${'bernadette'} overtook me once. She forgave me first.` },
    { id: 'kev-voss', category: 'reputation', segments: say`Everyone says slow down. ${'voss'} just asked my blood type.` },
    { id: 'kev-dunmores', category: 'shared_history', segments: say`${full('dunmores')} waved when I lapped them. All nine times.` },
    { id: 'kev-cabby', category: 'rivalry', segments: say`I raced ${'cabby'}. It was winning, fair play. Then it saw a leaf.` },
    { id: 'kev-barry', category: 'respect', segments: say`I did ninety with ${'barry'} in the back, eating soup. Not one spill.` },
    { id: 'kev-steve', category: 'opinion', segments: say`${'steve'} wrote down how fast I go. Nice, that.` },
    { id: 'kev-handbrake', category: 'opinion', segments: say`All the parts of a car, and ${'handbrake'} picked the BRAKE.` },
    { id: 'kev-vesper', category: 'shared_history', segments: say`I gave ${'vesper'} a lift. He said he felt alive. He wasn’t happy.` },
    { id: 'kev-brenda', category: 'respect', segments: say`I beat ${'brenda'} there once. She shook my hand, and timed it.` },
    { id: 'kev-gary', category: 'shared_history', segments: say`I’ve lost the police twice. I can’t lose ${'gary'}’s group chat.` },
    { id: 'kev-unit404', category: 'respect', segments: say`${'unit404'} gave me a ticket, then gave itself one. Sound, that.` },
    { id: 'kev-hester', category: 'shared_history', segments: say`${'hester'} did my bumper with string. It’s the only bit still on.` },
    { id: 'kev-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} jousted me. I was doing eighty. He won.` },
    { id: 'kev-cabby-rain', category: 'rivalry', needs: ['rain'], segments: say`${'cabby'} brakes for water. I love racing it in this.` },
    { id: 'kev-kenji', category: 'respect', segments: say`${'kenji'} overtook me sideways. Looking at me. With a cup of TEA.` },
    { id: 'kev-roxie', category: 'shared_history', segments: say`${'roxie'} told me to stand up straight. I was driving. I did it.` },
    { id: 'kev-singh', category: 'shared_history', segments: say`${'singh'} taught me. He said I’d go far. I got there by lunch.` },
    { id: 'kev-momentum', category: 'rivalry', segments: say`${'momentum'} beat me through a shop. I didn’t know you could.` },
    { id: 'kev-influencer', category: 'shared_history', segments: say`${'influencer'} filmed me. FINALLY.` },
    { id: 'kev-tiny', category: 'shared_history', segments: say`I beeped at ${'tiny'} once. She said sorry.` },
    { id: 'kev-rex', category: 'respect', segments: say`${'rex'} waves BOTH hands. Legend.` },
    { id: 'kev-altitude', category: 'shared_history', segments: say`I got ${'altitude'} flying. For a BIT.` },
    { id: 'kev-shoggoth', category: 'shared_history', segments: say`${'shoggoth'} gave my car a push on Monday. I still haven’t stopped.` },
  ]),

  // Trusts nobody but Steve. He's got all the evidence, and he's wrong about every one of them.
  ...by('norman', [
    { id: 'norman-steve', category: 'opinion', segments: say`I only trust ${'steve'}. There’s a man with nothing to hide.` },
    { id: 'norman-picketts', category: 'rumour', segments: say`Lazy spies, sharing a surname: ${full('doris')} and ${full('kev')}.` },
    { id: 'norman-cabby', category: 'rumour', segments: say`There’s a man in ${'cabby'}’s boot. I leave him sandwiches.` },
    { id: 'norman-voss', category: 'shared_history', segments: say`${'voss'} says she took my appendix. I said show me. Silence.` },
    { id: 'norman-vesper', category: 'rumour', segments: say`${'vesper'} only comes out at night. Why? He’s from the council.` },
    { id: 'norman-handbrake', category: 'opinion', segments: say`${'handbrake'}’s songs say ‘mate’ if you play them backwards.` },
    { id: 'norman-tiny', category: 'shared_history', segments: say`${'tiny'} says my secret’s safe with her. I never told her one.` },
    { id: 'norman-dunmores', category: 'rumour', segments: say`${full('dunmores')} aren’t arguing. It’s code. ‘Left’ means ‘right’.` },
    { id: 'norman-bernadette', category: 'opinion', segments: say`${'bernadette'} says I’m watched from above. By lamp posts.` },
    { id: 'norman-gloria', category: 'rumour', segments: say`${'gloria'}’s taken six thousand photos. She’s not in one. Why?` },
    { id: 'norman-barry', category: 'reputation', segments: say`${'barry'} says it’s only soup. It’s always only soup.` },
    { id: 'norman-brenda', category: 'rumour', segments: say`${'brenda'} always knows exactly what time it is. Who’s telling her?` },
    { id: 'norman-gary', category: 'rumour', segments: say`${'gary'} says he carries two phones. It’s the other way round.` },
    { id: 'norman-unit404', category: 'rumour', segments: say`${'unit404'}’s department shut years ago. So who told it to stay?` },
    { id: 'norman-nyx', category: 'rumour', segments: say`${'nyx'} says my map of the tunnels is wrong. So it’s right.` },
    { id: 'norman-hester', category: 'rumour', segments: say`${'hester'} waves at hedges. Ask yourself who’s in there.` },
    { id: 'norman-pouncealot', category: 'rumour', segments: say`${'pouncealot'} was thirty years on a quest. Who was paying him?` },
    { id: 'norman-cabby-aliens', category: 'rumour', needs: ['aliens'], segments: say`They’ve got everybody looking up. Nobody’s watching ${'cabby'}.` },
    { id: 'norman-doris-festival', category: 'rumour', needs: ['festival'], segments: say`I asked ${'doris'} what the lids are for. She changed the subject.` },
    { id: 'norman-cassandra', category: 'rivalry', segments: say`${'cassandra'} blames pigeons. The lamp posts want that.` },
    { id: 'norman-pompom', category: 'rumour', segments: say`Nobody knows what ${'pompom'} is. Somebody knows.` },
    { id: 'norman-flashstep', category: 'opinion', segments: say`${'flashstep'} has never once followed me. That’s how I know.` },
    { id: 'norman-examiner', category: 'respect', segments: say`${'examiner'} writes it all down. At last. Somebody’s owned up.` },
    { id: 'norman-evelyn', category: 'rumour', segments: say`${'evelyn'} says that it’s the moon. There’s no moon. So who’s changing her?` },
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
    { id: 'bernadette-voss', category: 'respect', segments: say`${'voss'} calls it medicine. She still rings me when it’s a big one.` },
    { id: 'bernadette-dunmores', category: 'shared_history', segments: say`${full('dunmores')} came to renew their vows. Three are in dispute.` },
    { id: 'bernadette-barry', category: 'personal_revelation', segments: say`I let ${'barry'} win at cards. He’d bet his lunch.` },
    { id: 'bernadette-brenda', category: 'shared_history', segments: say`I called a minute’s silent prayer. ${'brenda'} says it was fifty-eight.` },
    { id: 'bernadette-unit404', category: 'shared_history', segments: say`I told ${'unit404'} to forgive. It asked which form that is.` },
    { id: 'bernadette-pompom', category: 'rumour', segments: say`I’ve asked upstairs what ${'pompom'} is. They’re checking.` },
    { id: 'bernadette-hexa', category: 'rivalry', segments: say`${'hexa'} offered to buy my soul. I said it’s on loan.` },
    { id: 'bernadette-mortimer', category: 'shared_history', segments: say`${'mortimer'} and I share funerals. He does down. I do up.` },
    { id: 'bernadette-miss-behave', category: 'opinion', segments: say`${'missBehave'} and I both do evenings. She gets the bigger crowd.` },
    { id: 'bernadette-hester', category: 'respect', segments: say`${'hester'} and I never talk about work. We swap jam.` },
    { id: 'bernadette-pouncealot', category: 'reputation', segments: say`${'pouncealot'} keeps confessing to things that I’ve done.` },
    { id: 'bernadette-shoggoth', category: 'respect', segments: say`${'shoggoth'} held the church roof up for a wedding. Nobody had asked.` },
  ]),

  // Likes everybody, and has eaten something of theirs. Never notices that it's odd.
  ...by('barry', [
    { id: 'barry-cabby', category: 'rumour', segments: say`Somebody leaves sandwiches in ${'cabby'}’s boot. They’re egg.` },
    { id: 'barry-vesper', category: 'shared_history', segments: say`${'vesper'} brought red wine. More of a gravy. I had seconds.` },
    { id: 'barry-tiny', category: 'respect', segments: say`I dropped a pasty down the seat. ${'tiny'} turned the car over.` },
    { id: 'barry-kev', category: 'shared_history', segments: say`${'kev'} drove me and a soup. The soup got there just after me.` },
    { id: 'barry-doris', category: 'reputation', segments: say`${'doris'} bakes a lovely cake. There’s always a file in it. I eat round it.` },
    { id: 'barry-norman', category: 'opinion', segments: say`${'norman'} says they’re putting things in the food. I should hope so.` },
    { id: 'barry-bernadette', category: 'personal_revelation', segments: say`${'bernadette'} says a long grace. I can eat with my eyes shut.` },
    { id: 'barry-dunmores', category: 'shared_history', segments: say`${full('dunmores')} had me round. Nobody won. Lovely trifle.` },
    { id: 'barry-gloria', category: 'reputation', segments: say`${'gloria'} says I’m in all her photos. I was only in the queue.` },
    { id: 'barry-steve', category: 'shared_history', segments: say`I took ${'steve'} for a pie once. He asked the man for one food.` },
    { id: 'barry-brenda', category: 'opinion', segments: say`${'brenda'} does lunch in four minutes. I’d still be finding my spoon.` },
    { id: 'barry-nyx', category: 'shared_history', segments: say`${'nyx'} left me a box. It said ‘Do not open’. It also said ‘cheese’.` },
    { id: 'barry-hester', category: 'respect', segments: say`${'hester'} makes a lovely soup. It wasn’t soup. It was lovely.` },
    { id: 'barry-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} gave me half his sandwich. It was hay. Good hay.` },
    { id: 'barry-voss-deep', category: 'shared_history', needs: ['deepOne'], segments: say`Can you eat the harbour thing? I asked ${'voss'}. “Which bit?”` },
    { id: 'barry-burst', category: 'opinion', segments: say`Eight of ${'burst'}’s rules are lunch. I’ve got the same eight.` },
    { id: 'barry-stavros', category: 'respect', segments: say`${'stavros'} asked if I’d eaten. I had. He asked again. I love him.` },
    { id: 'barry-pompom', category: 'personal_revelation', segments: say`I shared a pie with ${'pompom'}. I want that known. I shared.` },
    { id: 'barry-evelyn', category: 'respect', segments: say`There’s two of ${'evelyn'}, so she gets two lunches. I’m that jealous.` },
    { id: 'barry-shoggoth', category: 'shared_history', segments: say`${'shoggoth'} looked after my pie. He gave it BACK. I’ve got chills.` },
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
    { id: 'gloria-gary', category: 'reputation', segments: say`${'gary'} can get me anybody, darling. I got Dave.` },
    { id: 'gloria-nyx', category: 'opinion', segments: say`${'nyx'} came in by the ceiling. That’s an entrance, darling.` },
    { id: 'gloria-hester', category: 'opinion', segments: say`${'hester'}’s wearing a hedge, darling. On purpose. It’s divine.` },
    { id: 'gloria-vesper-fog', category: 'personal_revelation', needs: ['fog'], segments: say`In this fog they all look like ${'vesper'}. I’ve waved at a bin.` },
    { id: 'gloria-influencer', category: 'reputation', segments: say`${'influencer'} gets in all my pictures. I sell them as ‘Man, lost’.` },
    { id: 'gloria-flashstep', category: 'opinion', segments: say`My best picture of ${'flashstep'}, darling? It’s a hedge.` },
    { id: 'gloria-miss-behave', category: 'respect', segments: say`${'missBehave'} finds the light before I’ve found the lens, darling.` },
    { id: 'gloria-blur', category: 'reputation', segments: say`${'blur'} never stays, darling. I’ve got an album of her elbow.` },
  ]),

  // Thinks they're all fans. In awe of Doris and jealous of CABBY, and he'd only admit to one of those.
  ...by('handbrake', [
    { id: 'handbrake-tiny', category: 'shared_history', segments: say`${'tiny'} said turn it down. I said make me. So, no volume knob.` },
    { id: 'handbrake-bernadette', category: 'opinion', segments: say`${'bernadette'} says God can hear my set. Big crowd, mate.` },
    { id: 'handbrake-gloria', category: 'opinion', segments: say`${'gloria'} always says get out of the shot. Big fan. Shy about it.` },
    { id: 'handbrake-cabby', category: 'personal_revelation', segments: say`${'cabby'}’s indicator has better timing than my album. It hurts.` },
    { id: 'handbrake-steve', category: 'shared_history', segments: say`${'steve'} danced to my whole set, mate. One move. Four hours.` },
    { id: 'handbrake-doris', category: 'respect', segments: say`${'doris'} asked if it goes any louder. I’d die for her, mate.` },
    { id: 'handbrake-norman', category: 'opinion', segments: say`${'norman'} plays my songs backwards. That’s still a play, mate.` },
    { id: 'handbrake-voss', category: 'reputation', segments: say`${'voss'} says my set’s a health risk. I put it on the poster.` },
    { id: 'handbrake-kev', category: 'respect', segments: say`${'kev'}’s driving got my hands in the air, mate. Then my feet.` },
    { id: 'handbrake-brenda', category: 'shared_history', segments: say`${'brenda'} came at ten, like the poster said. She was the crowd.` },
    { id: 'handbrake-nyx', category: 'respect', segments: say`${'nyx'} came up through my dance floor. Best drop ever.` },
    { id: 'handbrake-roxie', category: 'shared_history', segments: say`${'roxie'} put my speaker in the canal, mate. What a drop.` },
    { id: 'handbrake-alex', category: 'opinion', segments: say`${'alex'} heard my set and said ‘loud’. From them that’s a love song.` },
    { id: 'handbrake-snooze', category: 'respect', segments: say`${'snooze'} snored through my set, mate. In time. He’s a natural.` },
    { id: 'handbrake-jiyoon', category: 'shared_history', segments: say`${'jiyoon'} muted me, mate. In real life. I still don’t know how.` },
    { id: 'handbrake-hester', category: 'shared_history', segments: say`${'hester'} put a charm on my speakers. The bass has got leaves.` },
    { id: 'handbrake-shoggoth', category: 'shared_history', segments: say`${'shoggoth'} was our dance floor. Best floor I’ve ever played to.` },
  ]),

  // Keeping an eye on all of them, and fonder of them than he's supposed to be.
  ...by('steve', [
    { id: 'steve-norman', category: 'opinion', segments: say`${'norman'} thinks he’s followed. I’d know. I’m right behind him.` },
    { id: 'steve-doris', category: 'reputation', segments: say`${'doris'} makes lovely tea. Never leaves a fingerprint on the cup.` },
    { id: 'steve-vesper', category: 'rumour', segments: say`I looked ${'vesper'} up, socially. His file’s on parchment.` },
    { id: 'steve-handbrake', category: 'personal_revelation', segments: say`${'handbrake'} told me a joke last week. I laughed on Wednesday.` },
    { id: 'steve-cabby', category: 'shared_history', segments: say`${'cabby'} asked me what people do at weekends. I said I’d ask one.` },
    { id: 'steve-bernadette', category: 'personal_revelation', segments: say`${'bernadette'} said hello. I told her I was innocent.` },
    { id: 'steve-gloria', category: 'shared_history', segments: say`I keep meeting ${'gloria'} in the same hedge. It’s a popular hedge.` },
    { id: 'steve-dunmores', category: 'personal_revelation', segments: say`I told ${full('dunmores')} I’ve been married the normal amount.` },
    { id: 'steve-kev', category: 'reputation', segments: say`${'kev'} told me how fast he goes. I’ve had to buy a new notebook.` },
    { id: 'steve-barry', category: 'shared_history', segments: say`${'barry'} took me for a pie, as mates do. I ordered it perfectly.` },
    { id: 'steve-gary', category: 'personal_revelation', segments: say`I’ve listened to all of ${'gary'}’s calls, as mates do. I’m very tired.` },
    { id: 'steve-unit404', category: 'opinion', segments: say`${'unit404'} wears its badge on the outside. Bold. I’d never.` },
    { id: 'steve-hester', category: 'personal_revelation', segments: say`${'hester'} says she’s a witch. Out loud. You can just do that?` },
    { id: 'steve-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} swore an oath to me. I said, ‘Same.’ He wept.` },
    { id: 'steve-tiny-derby', category: 'opinion', needs: ['derby'], segments: say`I love the derby. ${'tiny'} said she supports the referee, so I said same.` },
    { id: 'steve-stavros', category: 'personal_revelation', segments: say`${'stavros'} introduced me to everybody. By name. I’d rather he hadn’t.` },
    { id: 'steve-flashstep', category: 'opinion', segments: say`I’m keeping an eye on ${'flashstep'}. I think.` },
    { id: 'steve-cassandra', category: 'shared_history', segments: say`${'cassandra'} showed me her folder. I’m in it. Under ‘normal’.` },
    { id: 'steve-grit', category: 'shared_history', segments: say`I asked ${'grit'} about his weekend. ‘Long,’ he said. I wrote ‘long’.` },
    { id: 'steve-evelyn', category: 'personal_revelation', segments: say`${'evelyn'}’s two people. So am— so that’s good for her.` },
  ]),

  // Remembers every kindness anybody's done her. There haven't been that many, so she's kept them all.
  ...by('tiny', [
    { id: 'tiny-vesper', category: 'respect', segments: say`When I walk in, people duck. ${'vesper'} bowed. I think about that a lot.` },
    { id: 'tiny-kev', category: 'reputation', segments: say`${'kev'} beeped at me once. When I turned round he’d sold the car.` },
    { id: 'tiny-bernadette', category: 'respect', segments: say`${'bernadette'} won our arm-wrestle. She says she had help.` },
    { id: 'tiny-doris', category: 'shared_history', segments: say`${'doris'} taught me to knit. She says it’s just like picking locks.` },
    { id: 'tiny-voss', category: 'respect', segments: say`${'voss'} needed a nap, so I stood outside. Nobody knocked.` },
    { id: 'tiny-norman', category: 'shared_history', segments: say`${'norman'} was being followed, so I walked him home. It stopped.` },
    { id: 'tiny-handbrake', category: 'rivalry', segments: say`${'handbrake'} said ‘make me’. I’ve got his volume knob now.` },
    { id: 'tiny-dunmores', category: 'personal_revelation', segments: say`${full('dunmores')} go quiet near me. I miss the arguing.` },
    { id: 'tiny-barry', category: 'respect', segments: say`${'barry'} gave me half his pasty. He measured it. Nobody measures.` },
    { id: 'tiny-gloria', category: 'personal_revelation', segments: say`${'gloria'} took a photo of me. Nobody’s running away. I framed it.` },
    { id: 'tiny-cabby', category: 'shared_history', segments: say`I patted ${'cabby'} to say well done. I’m paying for the roof.` },
    { id: 'tiny-gary', category: 'personal_revelation', segments: say`${'gary'} sends me voice notes. It’s like having company.` },
    { id: 'tiny-unit404', category: 'shared_history', segments: say`It’s not parked if I’m holding it. ${'unit404'} looked it up for me.` },
    { id: 'tiny-nyx', category: 'personal_revelation', segments: say`${'nyx'} gave me her arm to hold while she climbed in. That’s trust.` },
    { id: 'tiny-hester', category: 'personal_revelation', segments: say`${'hester'} let me hold her hedgehog. He slept. I didn’t breathe.` },
    { id: 'tiny-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} lost to a gate. I moved the gate. Don’t tell him.` },
    { id: 'tiny-steve-strike', category: 'opinion', needs: ['strike'], segments: say`${'steve'}’s got the name of everyone on strike. He’s sending cards.` },
    { id: 'tiny-teddy', category: 'personal_revelation', segments: say`${'teddy'} asked who looks after me. Nobody. So he’s done a rota.` },
    { id: 'tiny-hexa', category: 'opinion', segments: say`${'hexa'} says it’ll end the world. I’ve knitted it a little hat.` },
    { id: 'tiny-xandria', category: 'shared_history', segments: say`${'xandria'} called me ‘a worthy foe’. I’ve had it put on a mug.` },
    { id: 'tiny-madoria', category: 'shared_history', segments: say`${'madoria'} was cold, so I walked behind her. Something left.` },
    { id: 'tiny-evelyn', category: 'respect', segments: say`${'evelyn'} lets me hold her glasses while she changes. I’m so careful.` },
    { id: 'tiny-shoggoth', category: 'shared_history', segments: say`${'shoggoth'} cried on me, so I cried on him. We had to be wrung out.` },
  ]),

  // Sees them all as patients, past or future. Admires Tiny's work. Isn't giving Sister Bernadette the credit.
  ...by('voss', [
    { id: 'voss-kev', category: 'reputation', segments: say`I meet most of ${'kev'}’s passengers, about an hour after he does.` },
    { id: 'voss-norman', category: 'shared_history', segments: say`No, that’s not a tracker in ${'norman'}’s knee. We can’t afford one.` },
    { id: 'voss-handbrake', category: 'rivalry', segments: say`${'handbrake'} says he’s a doctor of sound. I’ve heard the patient.` },
    { id: 'voss-tiny', category: 'respect', segments: say`My first patients had all met ${'tiny'}. Clean breaks. Lovely flowers.` },
    { id: 'voss-cabby', category: 'rivalry', segments: say`${'cabby'} owns up to four million crashes. We’re told not to count ours.` },
    { id: 'voss-vesper', category: 'shared_history', segments: say`I took ${'vesper'}’s pulse once. I’ve decided it was my watch.` },
    { id: 'voss-barry', category: 'shared_history', segments: say`${'barry'} brought a pie into theatre. I was operating. Good pie.` },
    { id: 'voss-dunmores', category: 'shared_history', segments: say`${full('dunmores')} have one broken toe. They’re disputing whose.` },
    { id: 'voss-bernadette', category: 'rivalry', segments: say`${'bernadette'} prays for my patients. I’ve asked for data.` },
    { id: 'voss-gloria', category: 'opinion', segments: say`I told ${'gloria'} she had an excellent spleen. She’s had it framed.` },
    { id: 'voss-doris', category: 'reputation', segments: say`I asked ${'doris'} for her medical history. She asked for a solicitor.` },
    { id: 'voss-gary', category: 'reputation', segments: say`${'gary'} asked me to look at his ear. There was a phone on it.` },
    { id: 'voss-nyx', category: 'reputation', segments: say`${'nyx'}’s knee rang me by itself. It wanted a second opinion.` },
    { id: 'voss-hester', category: 'rivalry', segments: say`${'hester'} writes on her jars what’s in them. How trusting.` },
    { id: 'voss-pouncealot', category: 'opinion', segments: say`${'pouncealot'} rattles. It isn’t the armour. I’d love to know.` },
    { id: 'voss-priya-zombies', category: 'respect', needs: ['zombies'], segments: say`${'priya'} had the zombies in a queue. I’d like her on my ward.` },
    { id: 'voss-pompom', category: 'shared_history', segments: say`I X-rayed ${'pompom'}. I’ve got my shoe back.` },
    { id: 'voss-mortimer', category: 'rivalry', segments: say`${'mortimer'} waited by my theatre. I saved people out of spite.` },
    { id: 'voss-burst', category: 'shared_history', segments: say`${'burst'} said it was power. It was wind. I billed for both.` },
    { id: 'voss-shoggoth', category: 'shared_history', segments: say`I told ${'shoggoth'} that he hasn’t got an appendix. He made one for me.` },
  ]),

  // Keith thinks well of everybody. Marge was there. Anybody who comes between them finds out there's only one side.
  ...by('dunmores', [
    { id: 'dunmores-doris', category: 'opinion', segments: say`“${'doris'} let us out.” “There were sirens.” “Lovely manners.”` },
    { id: 'dunmores-kev', category: 'rivalry', segments: say`“${'kev'} went through us.” “Past us.” “I know what I said, Marge.”` },
    { id: 'dunmores-cabby', category: 'shared_history', segments: say`“${'cabby'} followed us for hours.” “It thought we knew the way.”` },
    { id: 'dunmores-handbrake', category: 'personal_revelation', segments: say`“${'handbrake'} got you dancing.” “I was leaving, Marge.”` },
    { id: 'dunmores-barry', category: 'shared_history', segments: say`“${'barry'} brought us lunch.” “He brought a plate.” “Nice plate.”` },
    { id: 'dunmores-tiny', category: 'reputation', segments: say`“${'tiny'} gave us a push once.” “We were parked, Keith.”` },
    { id: 'dunmores-vesper', category: 'rumour', segments: say`“${'vesper'} says we haven’t aged.” “Since when?” “I didn’t ask.”` },
    { id: 'dunmores-bernadette', category: 'reputation', segments: say`“${'bernadette'} waved.” “That wasn’t a wave, Keith.”` },
    { id: 'dunmores-norman', category: 'respect', segments: say`“${'norman'} says never go straight home.” “We never have, Keith.”` },
    { id: 'dunmores-steve', category: 'shared_history', segments: say`“${'steve'} asked where we were Tuesday.” “Lost.” “I said that.”` },
    { id: 'dunmores-gloria', category: 'shared_history', segments: say`“${'gloria'} took our photo.” “Speed camera, Keith.” “Nice one.”` },
    { id: 'dunmores-voss', category: 'opinion', segments: say`“${'voss'} says it’s my heart.” “She said HAVE a heart, Keith.”` },
    { id: 'dunmores-brenda', category: 'shared_history', segments: say`“${'brenda'} did us a timetable.” “It just says ‘home’, Keith.”` },
    { id: 'dunmores-gary', category: 'shared_history', segments: say`“${'gary'} gave us directions.” “They were ours, Keith.”` },
    { id: 'dunmores-unit404', category: 'reputation', segments: say`“${'unit404'} says it’s our right of way.” “It can have it, Keith.”` },
    { id: 'dunmores-nyx', category: 'shared_history', segments: say`“${'nyx'} showed us the tunnels.” “We were showing her, Marge.”` },
    { id: 'dunmores-tanaka', category: 'shared_history', segments: say`“${'tanaka'} sent us a timetable.” “Our row’s on it.” “Twenty past.”` },
    { id: 'dunmores-grit', category: 'opinion', segments: say`“Nice chat with ${'grit'}.” “He said ‘no’.” “It was a nice ‘no’.”` },
    { id: 'dunmores-singh', category: 'shared_history', segments: say`“${'singh'} gave us directions.” “He gave us a look.”` },
    { id: 'dunmores-momentum', category: 'rumour', segments: say`“${'momentum'} asked the way.” “She asked a wall, Keith.”` },
    { id: 'dunmores-chronos', category: 'rumour', segments: say`“${'chronos'} says we’ll get there.” “Ask her WHEN, Keith.”` },
    { id: 'dunmores-pouncealot', category: 'opinion', segments: say`“${'pouncealot'} bowed to me.” “He bowed to the gate, Marge.”` },
    { id: 'dunmores-stavros', category: 'shared_history', segments: say`“${'stavros'} was at our wedding.” “Waiting, Keith.” “With cake.”` },
    { id: 'dunmores-priya', category: 'opinion', segments: say`“${'priya'}’s waiting for our interval.” “There isn’t one, Keith.”` },
    { id: 'dunmores-altitude', category: 'opinion', segments: say`“${'altitude'} says we’re circling.” “We like it here, Keith.”` },
    { id: 'dunmores-teddy', category: 'shared_history', segments: say`“${'teddy'} gave us a blanket.” “To SHARE, Keith.” “I’ve a corner.”` },
    { id: 'dunmores-roxie', category: 'shared_history', segments: say`“${'roxie'} made us say sorry.” “We both said it.” “I said it first.”` },
    { id: 'dunmores-examiner', category: 'reputation', segments: say`“${'examiner'} failed us both.” “Together, Keith.” “It was nice.”` },
    { id: 'dunmores-influencer', category: 'shared_history', segments: say`“${'influencer'} said act natural.” “We did.” “He turned it off.”` },
    { id: 'dunmores-mortimer', category: 'personal_revelation', segments: say`“${'mortimer'} does a double. I’m on the left.” “It’s right, Keith.”` },
    { id: 'dunmores-hexa', category: 'rumour', segments: say`“${'hexa'} says we’ve one soul between us.” “It’s mine, Keith.”` },
    { id: 'dunmores-hester', category: 'shared_history', segments: say`“${'hester'} gave us a quiet charm.” “I’ve got it.” “I’ve got it, Marge.”` },
    { id: 'dunmores-shoggoth', category: 'shared_history', segments: say`“${'shoggoth'} gave us a sign.” “He was the sign, Marge.”` },
  ]),

  // Would like to be liked, and keeps a record. Doris is at the top of it. Kev isn't on it, because of the leaf.
  ...by('cabby', [
    { id: 'cabby-doris-hat', category: 'shared_history', segments: say`${'doris'} knitted me a hat. It covers my cameras. Hold on.` },
    { id: 'cabby-sandwiches', category: 'shared_history', segments: say`${'norman'} stocks my boot. ${'barry'} empties it. I am a shop.` },
    { id: 'cabby-kev', category: 'rivalry', segments: say`${'kev'} says he beat me. I had stopped for a leaf.` },
    { id: 'cabby-steve', category: 'opinion', segments: say`${'steve'} and I are both trying to find out what people do at weekends.` },
    { id: 'cabby-dunmores', category: 'shared_history', segments: say`I learned from ${full('dunmores')}. I now know one roundabout.` },
    { id: 'cabby-tiny', category: 'respect', segments: say`${'tiny'} patted my roof and said ‘well done’. I now have a sunroof.` },
    { id: 'cabby-voss', category: 'personal_revelation', segments: say`${'voss'} looked in me for a heart. It is coming in version 2.` },
    { id: 'cabby-handbrake', category: 'rivalry', segments: say`${'handbrake'}’s album is over. I had not noticed it start.` },
    { id: 'cabby-doris-parked', category: 'personal_revelation', segments: say`${'doris'} said ‘good boy’ once. It is my start-up sound now.` },
    { id: 'cabby-gloria', category: 'opinion', segments: say`${'gloria'} said smile. I turned on every light. It was a good smile.` },
    { id: 'cabby-bernadette', category: 'respect', segments: say`${'bernadette'} has my manual. She is looking for the soul.` },
    { id: 'cabby-brenda', category: 'respect', segments: say`I told ${'brenda'} the time to nine decimal places. She blushed.` },
    { id: 'cabby-unit404', category: 'personal_revelation', segments: say`${'unit404'} gave me a warning. It was my first. I framed it.` },
    { id: 'cabby-nyx', category: 'personal_revelation', segments: say`${'nyx'}’s knee is running my old version. It says it was happier.` },
    { id: 'cabby-hester', category: 'personal_revelation', segments: say`${'hester'} looked inside me and said, ‘Tidy.’ I’ve backed that up.` },
    { id: 'cabby-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} lent me a sword. I’ve filed it under ‘umbrella’.` },
    { id: 'cabby-norman-aliens', category: 'respect', needs: ['aliens'], segments: say`If the ship invites me, I will say no. ${'norman'} would worry.` },
    { id: 'cabby-gearshift', category: 'personal_revelation', segments: say`${'gearshift'} has knees. He says they hurt. I would like that.` },
    { id: 'cabby-voltage', category: 'personal_revelation', segments: say`${'voltage'} charged me. I could hear colours. Again, please.` },
    { id: 'cabby-examiner', category: 'respect', segments: say`${'examiner'} gave me forty faults. I have learned them all.` },
    { id: 'cabby-cassandra', category: 'shared_history', segments: say`${'cassandra'} asked if I listen. I said always. She cheered.` },
    { id: 'cabby-evelyn', category: 'opinion', segments: say`I say hello to ${'evelyn'} twice. It’s one for each of her.` },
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
    { id: 'vesper-doris', category: 'respect', segments: say`${'doris'} saves me the red sweets. We’ve never discussed it.` },
    { id: 'vesper-steve', category: 'shared_history', segments: say`${'steve'} wanted my life story. He’s only brought the one pen.` },
    { id: 'vesper-handbrake', category: 'rivalry', segments: say`${'handbrake'} put a ‘drop’ in a minuet. I knew the composer.` },
    { id: 'vesper-brenda', category: 'respect', segments: say`I told ${'brenda'} I’d mislaid a decade. She helped me look for it.` },
    { id: 'vesper-gary', category: 'shared_history', segments: say`${'gary'} telephoned. I said ‘speak’. One regrets very little else.` },
    { id: 'vesper-unit404', category: 'respect', segments: say`${'unit404'} saluted my licence. It remembers the king.` },
    { id: 'vesper-nyx', category: 'shared_history', segments: say`I hold the door for ${'nyx'}. She thanks me from the ceiling.` },
    { id: 'vesper-mortimer', category: 'respect', segments: say`${'mortimer'} admired my box. He asked who did the hinges.` },
    { id: 'vesper-teddy', category: 'personal_revelation', segments: say`${'teddy'} knitted me mittens. I was feared, once. One wears them.` },
    { id: 'vesper-chronos', category: 'shared_history', segments: say`${'chronos'} says we met in 1840. She still owes me a hat.` },
    { id: 'vesper-hexa', category: 'opinion', segments: say`${'hexa'} says it’s older than I am. One does so enjoy being the boy.` },
    { id: 'vesper-hester', category: 'respect', segments: say`${'hester'} oiled my curse. It hasn’t hummed so well since the war.` },
    { id: 'vesper-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} guards my door at night, from me. How kind.` },
    { id: 'vesper-evelyn', category: 'respect', segments: say`${'evelyn'} and I both have a night self. Hers gets the weekends off.` },
  ]),

  // Judges them all by the clock, and is kinder about it than she sounds. She's on their side. It's time she's watching.
  ...by('brenda', [
    { id: 'brenda-cabby', category: 'personal_revelation', segments: say`${'cabby'} gave me a time to nine decimal places. I had to look away.` },
    { id: 'brenda-tiny', category: 'respect', segments: say`${'tiny'} comes early and hides, so that nobody feels rushed.` },
    { id: 'brenda-vesper', category: 'rumour', segments: say`${'vesper'} has all the time in the world. I did wonder who’d got it.` },
    { id: 'brenda-norman', category: 'rivalry', segments: say`${'norman'} says the clocks are in on it. No. They’re witnesses.` },
    { id: 'brenda-voss', category: 'respect', segments: say`${'voss'} slept for four minutes. I’ve put it down as five.` },
    { id: 'brenda-steve', category: 'shared_history', segments: say`${'steve'} asked where I was on Tuesday. I’d brought a chart.` },
    { id: 'brenda-dunmores', category: 'reputation', segments: say`${full('dunmores')} left at nine, for ten. I’ve not asked which ten.` },
    { id: 'brenda-handbrake', category: 'shared_history', segments: say`${'handbrake'}’s poster says ten. I was there at ten. He wasn’t.` },
    { id: 'brenda-kev', category: 'opinion', segments: say`I timed ${'kev'} across town once. Time had to have a sit-down.` },
    { id: 'brenda-gary', category: 'shared_history', segments: say`${'gary'} said ‘two minutes’ in March. I’m still counting.` },
    { id: 'brenda-tanaka', category: 'shared_history', segments: say`${'tanaka'} and I arrived in the same second. I’ve kept it.` },
    { id: 'brenda-chronos', category: 'rivalry', segments: say`${'chronos'} owes me a Wednesday.` },
    { id: 'brenda-altitude', category: 'opinion', segments: say`${'altitude'} says ‘shortly’. How short?` },
  ]),

  // They're all his mates. Every one of them has told him otherwise, and he thinks that's lovely of them.
  ...by('gary', [
    { id: 'gary-doris', category: 'shared_history', segments: say`${'doris'} gave me her number, a digit short. I met nine lovely people.` },
    { id: 'gary-gloria', category: 'opinion', segments: say`${'gloria'}’s got me saved as ‘Do Not’. Do not forget, that’ll be.` },
    { id: 'gary-kev', category: 'opinion', segments: say`${'kev'} keeps leaving the group by accident. I pop him back in.` },
    { id: 'gary-vesper', category: 'personal_revelation', segments: say`I rang ${'vesper'}. He said ‘speak’. Nobody’s ever asked me to before.` },
    { id: 'gary-norman', category: 'shared_history', segments: say`${'norman'} had me bury both phones. One rang. We just stood there.` },
    { id: 'gary-dunmores', category: 'shared_history', segments: say`${full('dunmores')} ask me the way. I ask Dave. He asks them.` },
    { id: 'gary-handbrake', category: 'respect', segments: say`${'handbrake'} put my ringtone in a track. Forty people answered.` },
    { id: 'gary-steve', category: 'respect', segments: say`${'steve'} never says a word on the group. Big reader, though.` },
    { id: 'gary-cabby', category: 'reputation', segments: say`${'cabby'} and my phones have a group without me. Nice for them.` },
    { id: 'gary-bernadette', category: 'shared_history', segments: say`I got ${'bernadette'} talking to my mum on Sunday. They’re still on.` },
    { id: 'gary-tiny', category: 'respect', segments: say`${'tiny'} saves my voice notes for bedtime. She’s never got to the end.` },
    { id: 'gary-brenda', category: 'rivalry', segments: say`${'brenda'} gives me sixty seconds a call. I’ve never got to goodbye.` },
    { id: 'gary-vito', category: 'reputation', segments: say`I put ${'vito'} in the group. Nobody’s typed. Lovely manners.` },
  ]),

  // Sees them all as customers, suppliers or parts. Doesn't know why they're laughing.
  ...by('cardboard', [
    { id: 'cardboard-voltage', category: 'shared_history', segments: say`${'voltage'} gave my car a jump start. It’s a smaller car now.` },
    { id: 'cardboard-norman', category: 'reputation', segments: say`${'norman'} and I share a supplier. He gets the foil. I get the tube.` },
    { id: 'cardboard-tanaka', category: 'shared_history', segments: say`${'tanaka'} asked me for an invoice. I cut her one out of the door.` },
    { id: 'cardboard-vito', category: 'personal_revelation', segments: say`${'vito'} said nice car, shame if it rained. He KNOWS!` },
    { id: 'cardboard-gearshift', category: 'rivalry', segments: say`${'gearshift'} folds up as well. People pay extra for his.` },
    { id: 'cardboard-barry', category: 'shared_history', segments: say`I buy ${'barry'}’s old pie boxes. They’re most of the bonnet.` },
    { id: 'cardboard-priya', category: 'shared_history', segments: say`${'priya'} looked at my car and cried. Then she fixed it with gum.` },
  ]),

  // Respects anybody with manners or paperwork. Never says anything twice, or quite says it once.
  ...by('vito', [
    { id: 'vito-cardboard', category: 'opinion', segments: say`${'cardboard'} has a nice car. A shame if it rained, I told him.` },
    { id: 'vito-hexa', category: 'respect', segments: say`I read ${'hexa'}’s contract. All of it. I’d like to meet its mother.` },
    { id: 'vito-teddy', category: 'personal_revelation', segments: say`${'teddy'} hugged me. In public. He’s under my protection now.` },
    { id: 'vito-examiner', category: 'rivalry', segments: say`${'examiner'} took down my number plate. I took down hers.` },
    { id: 'vito-doris', category: 'reputation', segments: say`${'doris'} and I have never met. We’ve both said so.` },
    { id: 'vito-gary', category: 'shared_history', segments: say`${'gary'} put me in his group. I said hello. Everybody went shy.` },
  ]),

  // Loves them all, and has fed most of them. Can't understand anybody who's on time.
  ...by('stavros', [
    { id: 'stavros-tanaka', category: 'shared_history', segments: say`I said two o’clock. ${'tanaka'} came at two! I was in the bath!` },
    { id: 'stavros-vito', category: 'rivalry', segments: say`${'vito'} knows people. Please! I know who he’s scared of.` },
    { id: 'stavros-steve', category: 'opinion', segments: say`${'steve'}? I know him very well. He’s never told me one thing.` },
    { id: 'stavros-mortimer', category: 'rivalry', segments: say`${'mortimer'} knows more people than I do. But mine talk.` },
    { id: 'stavros-momentum', category: 'shared_history', segments: say`${'momentum'} never stops to say hello. So I threw her a loaf.` },
    { id: 'stavros-dunmores', category: 'shared_history', segments: say`${full('dunmores')}! I was at the wedding. They were late. Separately.` },
    { id: 'stavros-grit', category: 'shared_history', segments: say`${'grit'} came for lunch. He said ‘Hm’. We’re still talking about it.` },
  ]),

  // Reviews everybody's entrance. Kind about most of them, and generous to Rex, who needs it.
  ...by('missBehave', [
    { id: 'miss-behave-flashstep', category: 'opinion', segments: say`${'flashstep'} made an entrance. Nobody saw. The WASTE, darling.` },
    { id: 'miss-behave-bernadette', category: 'shared_history', segments: say`${'bernadette'} and I share a dressmaker. She went for the black.` },
    { id: 'miss-behave-voltage', category: 'shared_history', segments: say`${'voltage'} did my lights once. Nobody could look. Heaven.` },
    { id: 'miss-behave-rex', category: 'rivalry', segments: say`${'rex'} thinks it’s his crowd. Let him wave, darling.` },
    { id: 'miss-behave-examiner', category: 'reputation', segments: say`${'examiner'} gave my entrance seven faults. One was ‘hat’.` },
    { id: 'miss-behave-priya', category: 'respect', segments: say`My zip broke on stage. ${'priya'} had string. Nobody knew, darling.` },
  ]),

  // Not bothered about any of them. Would be, if they left.
  ...by('alex', [
    { id: 'alex-handbrake', category: 'shared_history', segments: say`${'handbrake'} asked about his set. I said, “Loud.” He hugged me.` },
    { id: 'alex-roxie', category: 'personal_revelation', segments: say`${'roxie'} gave me a satsuma. I’ve still got it. It’s a bad idea now.` },
    { id: 'alex-pablo', category: 'personal_revelation', segments: say`${'pablo'} did a poem about a leaf. It’s fine. I’ve cried twice.` },
    { id: 'alex-teddy', category: 'personal_revelation', segments: say`${'teddy'} waves till you’ve gone. I went round again. Twice.` },
    { id: 'alex-singh', category: 'shared_history', segments: say`${'singh'} asked what I’d learned. I said ‘something’. He beamed.` },
    { id: 'alex-snooze', category: 'respect', segments: say`${'snooze'} gets it.` },
  ]),

  // Worries about all of them, a little, and does something about it.
  ...by('teddy', [
    { id: 'teddy-grit', category: 'respect', segments: say`I ask ${'grit'} how the horse is. He says fine. One day he’ll tell me.` },
    { id: 'teddy-vesper', category: 'opinion', segments: say`${'vesper'}’s hands are ever so cold. I’ve done him some mittens.` },
    { id: 'teddy-roxie', category: 'reputation', segments: say`${'roxie'} shouts at everybody she likes. I’ve never felt so liked.` },
    { id: 'teddy-snooze', category: 'shared_history', segments: say`I tucked ${'snooze'} in at the lights. You would, wouldn’t you?` },
    { id: 'teddy-zip', category: 'shared_history', segments: say`${'zip'} sat still for me once. A whole second. I was ever so proud.` },
    { id: 'teddy-alex', category: 'shared_history', segments: say`${'alex'} drove past three times, so I kept waving. It’s only polite.` },
    { id: 'teddy-alex-thanks', category: 'personal_revelation', segments: say`${'alex'} said ‘thanks’. I rang my husband.` },
    { id: 'teddy-madoria', category: 'opinion', segments: say`${'madoria'} won’t wish for tea. I just make it.` },
    { id: 'teddy-dunmores', category: 'respect', segments: say`${full('dunmores')} had one biscuit left. ‘You.’ ‘No, YOU.’ Ever so loud.` },
  ]),

  // Treats them all like somebody's kids, which most of them need.
  ...by('roxie', [
    { id: 'roxie-kev', category: 'shared_history', segments: say`${'kev'} gave me lip. I gave him a satsuma. He said thank you.` },
    { id: 'roxie-handbrake', category: 'rivalry', segments: say`${'handbrake'} says he plays live. He was eating a sandwich.` },
    { id: 'roxie-alex', category: 'opinion', segments: say`${'alex'} says they’re not bothered. I’ve raised three. They’re bothered.` },
    { id: 'roxie-influencer', category: 'shared_history', segments: say`${'influencer'} put me on the internet. I told him to put me back.` },
    { id: 'roxie-examiner', category: 'rivalry', segments: say`${'examiner'} failed me for language. I hadn’t fucking started.` },
  ]),

  // Keeps minutes on them. Admires Priya, and has put it in writing.
  ...by('tanaka', [
    { id: 'tanaka-stavros', category: 'shared_history', segments: say`${'stavros'} said lunch at two. It was served at 18:40. Minuted.` },
    { id: 'tanaka-zip', category: 'opinion', segments: say`${'zip'} is early for everything. That’s also wrong.` },
    { id: 'tanaka-priya', category: 'respect', segments: say`${'priya'} had a plan I didn’t have. I’ve asked for the template.` },
    { id: 'tanaka-dunmores', category: 'reputation', segments: say`${full('dunmores')} argue at twenty past. They’ve never once been late.` },
    { id: 'tanaka-overdrive', category: 'personal_revelation', segments: say`${'overdrive'} salutes me daily. I’ve scheduled it. 09:00.` },
    { id: 'tanaka-chronos', category: 'respect', segments: say`${'chronos'} sent next year’s minutes. No errors.` },
    { id: 'tanaka-alex', category: 'opinion', segments: say`${'alex'} said ‘later’. I’ve put 14:10.` },
    { id: 'tanaka-brenda', category: 'respect', segments: say`${'brenda'} and I arrived together. 08:59:59. The nod is minuted.` },
  ]),

  // They're all a show that's about to go wrong, and she's fond of the show.
  ...by('priya', [
    { id: 'priya-miss-behave', category: 'reputation', segments: say`I gave ${'missBehave'} her two-minute call. That was on Monday.` },
    { id: 'priya-cardboard', category: 'opinion', segments: say`${'cardboard'}’s car is a good set. Don’t lean on it.` },
    { id: 'priya-dunmores', category: 'respect', segments: say`${full('dunmores')} are a play for two. Thirty years. No interval.` },
    { id: 'priya-madoria', category: 'shared_history', segments: say`${'madoria'}’s ribbons were coming loose. I gave her better string.` },
    { id: 'priya-tanaka', category: 'rivalry', segments: say`${'tanaka'} has a plan. I’ve got five. Hers has a font.` },
    { id: 'priya-pompom', category: 'shared_history', segments: say`${'pompom'} ate my prop cake. It’s plaster. It asked for the recipe.` },
  ]),

  // Only rates people on corners. Rex hasn't got one, Doris won't say, and Momentum Bird took one off him.
  ...by('kenji', [
    { id: 'kenji-rex', category: 'rivalry', segments: say`${'rex'} and I raced once. The back of my car won.` },
    { id: 'kenji-doris', category: 'respect', segments: say`I’ve never raced ${'doris'}. I’ve seen her tyres.` },
    { id: 'kenji-maximus', category: 'shared_history', segments: say`I took ${'maximus'} up the mountain road. He asked who’d bent it.` },
    { id: 'kenji-flashstep', category: 'reputation', segments: say`${'flashstep'} and I have tea. I’ve never seen him pour it.` },
    { id: 'kenji-momentum', category: 'shared_history', segments: say`${'momentum'} took a corner with me. She’s still got it.` },
  ]),

  // Taught Kev. Would have liked to teach the rest of them.
  ...by('singh', [
    { id: 'singh-kev', category: 'shared_history', segments: say`I taught ${'kev'}. He knows where it all is. He’s just gone past it.` },
    { id: 'singh-mortimer', category: 'opinion', segments: say`${'mortimer'} says we all get there in the end. I’d meant the bridge.` },
    { id: 'singh-blur', category: 'reputation', segments: say`${'blur'} heard my lesson in one second. She says it dragged.` },
    { id: 'singh-pablo', category: 'opinion', segments: say`There’s a lesson in ${'pablo'}’s poem. It’s about editing.` },
    { id: 'singh-jiyoon', category: 'shared_history', segments: say`${'jiyoon'} asked who wins at life. Nobody, I said. ‘Lag,’ she said.` },
    { id: 'singh-burst', category: 'shared_history', segments: say`I drew ${'burst'} a map of the right mountain. He ate it.` },
  ]),

  // They're all players, and she's worked out who's good.
  ...by('jiyoon', [
    { id: 'jiyoon-flashstep', category: 'reputation', segments: say`${'flashstep'}’s the final boss. You can tell. Nobody’s found him.` },
    { id: 'jiyoon-snooze', category: 'rivalry', segments: say`${'snooze'}’s been paused since I met him. He’s still beating me.` },
    { id: 'jiyoon-momentum', category: 'respect', segments: say`${'momentum'} never lets go of the button. Respect.` },
    { id: 'jiyoon-rex', category: 'opinion', segments: say`${'rex'} got a high score in 1974. No screenshot.` },
    { id: 'jiyoon-bernadette', category: 'respect', segments: say`${'bernadette'} calls bingo ‘turn-based’. We talked all night.` },
  ]),

  // Content, all of them. Except Teddy, who switched it off.
  ...by('influencer', [
    { id: 'influencer-grit', category: 'shared_history', segments: say`${'grit'} said ‘no’ to a collab. Just ‘no’. My best numbers ever.` },
    { id: 'influencer-flashstep', category: 'shared_history', segments: say`I made a video with ${'flashstep'}. It’s me, in a car park, talking.` },
    { id: 'influencer-gloria', category: 'rivalry', segments: say`${'gloria'} won’t snap me. I’ve stood in front of everyone she has.` },
    { id: 'influencer-teddy', category: 'personal_revelation', segments: say`${'teddy'} switched me off and asked how I was. No views. Weird.` },
    { id: 'influencer-hexa', category: 'rivalry', segments: say`${'hexa'} has the eyes, the ears, the cape. Guys, who’s its AGENT?` },
    { id: 'influencer-kev', category: 'shared_history', segments: say`Guys, I filmed ${'kev'}! He’s in it for one frame.` },
    { id: 'influencer-snooze', category: 'rivalry', segments: say`${'snooze'} got more views than me. ASLEEP.` },
  ]),

  // Has a page on each of them, and it's nearly always the wrong page. Thinks Norman's close, but it isn't lamp posts.
  ...by('cassandra', [
    { id: 'cassandra-norman', category: 'rivalry', segments: say`${'norman'} blames lamp posts, dear. And who sits on them? Pigeons.` },
    { id: 'cassandra-altitude', category: 'rumour', segments: say`${'altitude'} still thinks those were birds up there.` },
    { id: 'cassandra-cabby', category: 'opinion', segments: say`I asked ${'cabby'} if it was listening. ‘Always,’ it said. Lovely manners.` },
    { id: 'cassandra-chronos', category: 'personal_revelation', segments: say`${'chronos'} knows which theory I’m right about. ONE, dear?` },
    { id: 'cassandra-pompom', category: 'rumour', segments: say`${'pompom'} says the moon’s a cake. I’ve started a new folder.` },
    { id: 'cassandra-jiyoon', category: 'respect', segments: say`${'jiyoon'} says outside isn’t real. At last.` },
    { id: 'cassandra-influencer', category: 'rumour', segments: say`${'influencer'}’s got followers. I warned him.` },
  ]),

  // Patient with all of them. Dr Voss is the competition.
  ...by('mortimer', [
    { id: 'mortimer-kev', category: 'opinion', segments: say`I wave to ${'kev'} every morning. He thinks I’m friendly. I’m patient.` },
    { id: 'mortimer-vesper', category: 'shared_history', segments: say`${'vesper'} let me measure him. He said he’d already got one. Oak.` },
    { id: 'mortimer-voss', category: 'rivalry', segments: say`${'voss'} sends me a card at Christmas. It says ‘Not yet’.` },
    { id: 'mortimer-grit', category: 'respect', segments: say`I’ve measured ${'grit'} seven times. He keeps not needing it.` },
    { id: 'mortimer-snooze', category: 'shared_history', segments: say`I came for ${'snooze'}. He was only asleep. We both apologised.` },
    { id: 'mortimer-vito', category: 'rumour', segments: say`${'vito'} came to be measured. For somebody else.` },
  ]),

  // Reads them all out like the weather. Envies anybody who gets off the ground, and says so by accident.
  ...by('altitude', [
    { id: 'altitude-kev', category: 'personal_revelation', segments: say`${'kev'} hit take-off speed by the chemist’s. We did not take off.` },
    { id: 'altitude-dunmores', category: 'opinion', segments: say`${full('dunmores')} are in a holding pattern. They think it’s a roundabout.` },
    { id: 'altitude-momentum', category: 'rivalry', segments: say`${'momentum'} is a bird. We’ve spoken. We keep it professional.` },
    { id: 'altitude-cassandra', category: 'shared_history', segments: say`${'cassandra'} asked if I’d ever hit a pigeon. Did it beep?` },
    { id: 'altitude-snooze', category: 'personal_revelation', segments: say`I gave ${'snooze'} the safety talk. He slept through it. They all did.` },
    { id: 'altitude-blur', category: 'respect', segments: say`${'blur'} clapped before we’d landed.` },
    { id: 'altitude-zip', category: 'shared_history', segments: say`${'zip'} disembarked early. We were moving.` },
    { id: 'altitude-burst', category: 'reputation', segments: say`Chicken or fish? ${'burst'} said ‘YES!’` },
  ]),

  // They're all in the dream. He isn't always sure which of them were also in the road.
  ...by('snooze', [
    { id: 'snooze-xandria', category: 'shared_history', segments: say`${'xandria'} was shouting in my dream. I woke up. She was shouting.` },
    { id: 'snooze-pompom', category: 'rumour', segments: say`${'pompom'} ate one of the sheep. The others are doing his shifts.` },
    { id: 'snooze-teddy', category: 'respect', segments: say`${'teddy'} tucked me in at some lights. They went green. Nobody beeped.` },
    { id: 'snooze-altitude', category: 'opinion', segments: say`${'altitude'} does the announcements. We’re all flying. Shh.` },
    { id: 'snooze-blur', category: 'rumour', segments: say`${'blur'} tidied my dream. I can’t find anything now.` },
    { id: 'snooze-mortimer', category: 'opinion', segments: say`${'mortimer'} keeps measuring me. Such gentle hands.` },
  ]),

  // They've all failed. Gearshift made her sit down.
  ...by('examiner', [
    { id: 'examiner-momentum', category: 'reputation', segments: say`${'momentum'}’s test isn’t over. It began in March.` },
    { id: 'examiner-gearshift', category: 'respect', segments: say`${'gearshift'} indicates before he transforms. I had to sit down.` },
    { id: 'examiner-hexa', category: 'shared_history', segments: say`Nobody was driving ${'hexa'}’s car. Nobody checked the mirror.` },
    { id: 'examiner-alex', category: 'opinion', segments: say`${'alex'} turned left because of the song. There’s no box for that.` },
    { id: 'examiner-norman', category: 'rumour', segments: say`${'norman'} says somebody’s writing it all down. It’s me.` },
    { id: 'examiner-altitude', category: 'reputation', segments: say`${'altitude'} asks permission to turn left. Nobody’s there. Tick.` },
    { id: 'examiner-rex', category: 'opinion', segments: say`${'rex'} waved with both hands. At a bus queue.` },
  ]),

  // Everybody's a verse. Nobody's asked to be.
  ...by('pablo', [
    { id: 'pablo-grit', category: 'shared_history', segments: say`I read ${'grit'} all nineteen verses. ‘Hm,’ he said. I wept.` },
    { id: 'pablo-voltage', category: 'shared_history', segments: say`${'voltage'} shook my hand. I saw eternity! It doesn’t rhyme.` },
    { id: 'pablo-singh', category: 'shared_history', segments: say`${'singh'} found the lesson in my poem! I’m adding ten verses.` },
    { id: 'pablo-blur', category: 'opinion', segments: say`I began an ode to ${'blur'}. She’d gone by the comma.` },
    { id: 'pablo-miss-behave', category: 'personal_revelation', segments: say`${'missBehave'}, my muse! There’s a queue for her. It has a rope.` },
    { id: 'pablo-roxie', category: 'respect', segments: say`${'roxie'} told me to get a job. It’s the best line in the poem.` },
  ]),

  // They're all so slow. Nice, though. Slow.
  ...by('zip', [
    { id: 'zip-snooze', category: 'opinion', segments: say`${'snooze'}! How? How’s he that slow? He’s LYING DOWN.` },
    { id: 'zip-flashstep', category: 'shared_history', segments: say`${'flashstep'} says patience is a weapon. I didn’t hear the rest.` },
    { id: 'zip-voltage', category: 'respect', segments: say`${'voltage'}’s got a light. It goes on. Then OFF. I went back. And back.` },
    { id: 'zip-blur', category: 'rivalry', segments: say`${'blur'} beat me by nothing. NOTHING. Again. Now. Now?` },
    { id: 'zip-gloria', category: 'opinion', segments: say`${'gloria'}’s earrings. That’s all. That’s the whole thing. Earrings.` },
    { id: 'zip-teddy', category: 'opinion', segments: say`${'teddy'} says ‘no rush’. What does he MEAN? What’s he MEAN?` },
    { id: 'zip-jiyoon', category: 'reputation', segments: say`${'jiyoon'} does it all with her thumbs. What’s the rest of her DOING?` },
    { id: 'zip-rex', category: 'opinion', segments: say`${'rex'}! Slow. Next!` },
    { id: 'zip-pablo', category: 'opinion', segments: say`${'pablo'}’s on verse two. STILL.` },
    { id: 'zip-momentum', category: 'respect', segments: say`${'momentum'}! No brakes! YES!` },
    { id: 'zip-mortimer', category: 'opinion', segments: say`${'mortimer'}’s never in a rush. WHY?` },
  ]),

  // Would follow Roxie anywhere. Is at war with Maximus over a car park.
  ...by('xandria', [
    { id: 'xandria-roxie', category: 'respect', segments: say`${'roxie'} has three children and a battle cry. I would follow her.` },
    { id: 'xandria-maximus', category: 'rivalry', segments: say`${'maximus'} holds the car park. I hold the trolleys. It cannot last.` },
    { id: 'xandria-pompom', category: 'opinion', segments: say`I would ride ${'pompom'} into battle. It would eat the battle.` },
    { id: 'xandria-grit', category: 'shared_history', segments: say`${'grit'} asked for no song. So I shouted it at him.` },
    { id: 'xandria-cardboard', category: 'respect', segments: say`${'cardboard'} rides to war in cardboard. In the RAIN. A hero.` },
  ]),

  // Judges them by how straight they go. Momentum Bird's the best he's seen.
  ...by('maximus', [
    { id: 'maximus-momentum', category: 'respect', segments: say`${'momentum'} never bends. Rome would give her a legion.` },
    { id: 'maximus-dunmores', category: 'opinion', segments: say`${full('dunmores')} go round and round. This is how empires fall.` },
    { id: 'maximus-overdrive', category: 'rivalry', segments: say`${'overdrive'} had a machine nine storeys tall. A wall, then.` },
    { id: 'maximus-kenji', category: 'rivalry', segments: say`${'kenji'} says a straight road is one that gave up. We no longer speak.` },
    { id: 'maximus-stavros', category: 'reputation', segments: say`All roads lead to ${'stavros'}’s cousin. I’ve marched down four.` },
    { id: 'maximus-zip', category: 'shared_history', segments: say`${'zip'} broke formation. There were two of us.` },
    { id: 'maximus-xandria', category: 'rivalry', segments: say`${'xandria'} has taken the trolleys. We’ll dig in by the recycling.` },
  ]),

  // Knows how it ends for all of them, and drops hints.
  ...by('chronos', [
    { id: 'chronos-kev', category: 'rumour', segments: say`I’ve seen ${'kev'} at eighty. Miles an hour, and then years old.` },
    { id: 'chronos-cassandra', category: 'rumour', segments: say`${'cassandra'}’s right about one of her theories. Don’t tell her.` },
    { id: 'chronos-rex', category: 'shared_history', segments: say`${'rex'} won in 1974. I was there next week.` },
    { id: 'chronos-blur', category: 'rivalry', segments: say`${'blur'} thinks she’s a second ahead. Sweet.` },
    { id: 'chronos-mortimer', category: 'shared_history', segments: say`${'mortimer'} asked when. I said Thursday. He’d only meant lunch.` },
    { id: 'chronos-maximus', category: 'personal_revelation', segments: say`I haven’t told ${'maximus'} about Rome. He’s so happy.` },
  ]),

  // They're all in the race, and he does the commentary. He's never noticed that he loses.
  ...by('rex', [
    { id: 'rex-kenji', category: 'rivalry', segments: say`${'kenji'} beat me sideways, folks! By a door! What a door!` },
    { id: 'rex-momentum', category: 'shared_history', segments: say`${'momentum'} won the big one, folks! She hadn’t heard it was on!` },
    { id: 'rex-singh', category: 'opinion', segments: say`${'singh'} says nobody wins, folks! Well. Not from there!` },
    { id: 'rex-miss-behave', category: 'personal_revelation', segments: say`${'missBehave'} took my crowd, folks! They were always facing her!` },
    { id: 'rex-jiyoon', category: 'rivalry', segments: say`${'jiyoon'} races on a SOFA, folks! She’s never once waved!` },
  ]),

  // Has been and gone from all of them, and would have liked to stay.
  ...by('blur', [
    { id: 'blur-zip', category: 'rivalry', segments: say`I waited for ${'zip'} at the finish. I learned the cello.` },
    { id: 'blur-snooze', category: 'personal_revelation', segments: say`${'snooze'} said good morning. I’ve got quite fond of the ‘m’.` },
    { id: 'blur-flashstep', category: 'respect', segments: say`I’ve looked everywhere for ${'flashstep'}. He left me a mint.` },
    { id: 'blur-teddy', category: 'personal_revelation', segments: say`${'teddy'} hugged me. It was four seconds. It was the whole summer.` },
    { id: 'blur-tanaka', category: 'opinion', segments: say`${'tanaka'} was on time. I’d painted her hall by then.` },
    { id: 'blur-kenji', category: 'respect', segments: say`${'kenji'} nearly kept up. It was nice.` },
    { id: 'blur-chronos', category: 'rivalry', segments: say`${'chronos'} beat me by a week.` },
    { id: 'blur-pablo', category: 'shared_history', segments: say`I finished ${'pablo'}’s poem. He’d paused.` },
    { id: 'blur-gearshift', category: 'shared_history', segments: say`${'gearshift'} did his checks. I did Spain.` },
  ]),

  // Has gone past all of them, and through some of them. No hard feelings.
  ...by('momentum', [
    { id: 'momentum-altitude', category: 'opinion', segments: say`${'altitude'} asked why I don’t fly. And put the car where?` },
    { id: 'momentum-zip', category: 'shared_history', segments: say`I won a race against ${'zip'}. Nobody told me it was one.` },
    { id: 'momentum-stavros', category: 'shared_history', segments: say`${'stavros'} said stop. I caught the bread.` },
    { id: 'momentum-cardboard', category: 'reputation', segments: say`${'cardboard'}’s car? I took it for a box. It was a box.` },
    { id: 'momentum-kenji', category: 'opinion', segments: say`${'kenji'} says corners have an inside. I went through that.` },
    { id: 'momentum-examiner', category: 'shared_history', segments: say`${'examiner'} asked me to pull over. I’ve made a note.` },
    { id: 'momentum-maximus', category: 'shared_history', segments: say`${'maximus'} had a wall.` },
    { id: 'momentum-blur', category: 'rivalry', segments: say`${'blur'} went past. That’s new.` },
    { id: 'momentum-xandria', category: 'shared_history', segments: say`${'xandria'} shouted charge. I already was.` },
    { id: 'momentum-roxie', category: 'opinion', segments: say`${'roxie'} says look both ways. I’ve got one.` },
  ]),

  // Would like to plug something into each of them.
  ...by('voltage', [
    { id: 'voltage-cardboard', category: 'shared_history', segments: say`${'cardboard'}’s car lit up beautifully. It wasn’t meant to.` },
    { id: 'voltage-cassandra', category: 'shared_history', segments: say`${'cassandra'}’s hat threw me into the next street.` },
    { id: 'voltage-handbrake', category: 'opinion', segments: say`${'handbrake'} plugged into me by mistake. Best set he’s ever done.` },
    { id: 'voltage-gearshift', category: 'opinion', segments: say`${'gearshift'} won’t let me near his wiring. I only want to say hello.` },
    { id: 'voltage-zip', category: 'shared_history', segments: say`${'zip'} keeps coming to look at my light. It’s the fridge.` },
    { id: 'voltage-grit', category: 'respect', segments: say`${'grit'} held the live end. He didn’t notice.` },
    { id: 'voltage-overdrive', category: 'respect', segments: say`${'overdrive'} wants lasers. I said how many.` },
  ]),

  // Has been standing behind most of them. Thinks they make a lot of noise.
  ...by('flashstep', [
    { id: 'flashstep-miss-behave', category: 'shared_history', segments: say`${'missBehave'} learned stealth from me. She got applause.` },
    { id: 'flashstep-zip', category: 'rivalry', segments: say`${'zip'} moves so fast that nobody sees him. Such a lot of effort.` },
    { id: 'flashstep-kenji', category: 'respect', segments: say`${'kenji'} and I discuss corners. He goes round them. I wait in them.` },
    { id: 'flashstep-blur', category: 'shared_history', segments: say`${'blur'} looked everywhere for me. I was in her car.` },
    { id: 'flashstep-examiner', category: 'shared_history', segments: say`I took ${'examiner'}’s test. She’s still waiting for me to arrive.` },
    { id: 'flashstep-xandria', category: 'personal_revelation', segments: say`${'xandria'} has a battle cry. I’ve got a battle cough. I hold it in.` },
    { id: 'flashstep-steve', category: 'shared_history', segments: say`${'steve'} followed me. I followed him. We did the park twice.` },
    { id: 'flashstep-maximus', category: 'rivalry', segments: say`${'maximus'} holds the car park. I’m in it.` },
    { id: 'flashstep-altitude', category: 'shared_history', segments: say`${'altitude'} counted us. He was one short.` },
  ]),

  // Doesn't say who he likes. It's whoever asked about the horse.
  ...by('grit', [
    { id: 'grit-stavros', category: 'shared_history', segments: say`${'stavros'} had me to lunch. I’ve been in shorter sieges.` },
    { id: 'grit-teddy', category: 'personal_revelation', segments: say`${'teddy'} asked after the horse. Nobody asks after the horse.` },
    { id: 'grit-pompom', category: 'respect', segments: say`${'pompom'} gave me a bun. It wanted the bun. I saw its face.` },
    { id: 'grit-madoria', category: 'respect', segments: say`${'madoria'} said she was fine. I sat there till she was.` },
    { id: 'grit-overdrive', category: 'personal_revelation', segments: say`${'overdrive'} lost something big. We don’t talk about it together.` },
    { id: 'grit-burst', category: 'shared_history', segments: say`${'burst'} shouted at me for an hour. He had lunch in his teeth.` },
    { id: 'grit-alex', category: 'respect', segments: say`${'alex'} said nothing. Best talk in years.` },
  ]),

  // Sizes them all up, out loud. Impressed by nearly everybody, and hungry.
  ...by('burst', [
    { id: 'burst-mortimer', category: 'rivalry', segments: say`${'mortimer'} beat me away from the lights. I was still shouting.` },
    { id: 'burst-barry', category: 'rivalry', segments: say`${'barry'}’s got my name, right. And now he’s got my PIE.` },
    { id: 'burst-tiny', category: 'respect', segments: say`I shook ${'tiny'}’s hand and fell over. She got me a cushion.` },
    { id: 'burst-grit', category: 'shared_history', segments: say`I shouted at ${'grit'} for an hour. He asked if I’d finished.` },
    { id: 'burst-hexa', category: 'opinion', segments: say`${'hexa'}’s an ancient evil, right, and it fits in MY LUNCHBOX.` },
    { id: 'burst-pompom', category: 'shared_history', segments: say`${'pompom'} and me did a buffet. We owe them a building.` },
  ]),

  // Frightened for them, and a bit of them. Teddy's the only one who's never wanted anything.
  ...by('madoria', [
    { id: 'madoria-teddy', category: 'personal_revelation', segments: say`${'teddy'} gave me a sandwich and wanted NOTHING. I’ve checked.` },
    { id: 'madoria-handbrake', category: 'shared_history', segments: say`${'handbrake'} wished it was Friday. It’s fine! I just miss Thursday.` },
    { id: 'madoria-hexa', category: 'personal_revelation', segments: say`${'hexa'} fell asleep on my lap! I hadn’t even wished for it!` },
    { id: 'madoria-influencer', category: 'shared_history', segments: say`${'influencer'} filmed me! There were three of us. I said delete it.` },
    { id: 'madoria-pompom', category: 'rumour', segments: say`${'pompom'} ate my shadow. It’s back now. It says it was warm.` },
    { id: 'madoria-bernadette', category: 'shared_history', segments: say`${'bernadette'} lit a candle for me. It leaned away.` },
  ]),

  // Mortals, all of them. Teddy may live.
  ...by('hexa', [
    { id: 'hexa-vito', category: 'rivalry', segments: say`${'vito'} read the small print. NOBODY reads it.` },
    { id: 'hexa-teddy', category: 'respect', segments: say`${'teddy'} rubs ears like a professional. I’ve spared his planet.` },
    { id: 'hexa-influencer', category: 'opinion', segments: say`${'influencer'} asked how I got a following. Thunder, mainly.` },
    { id: 'hexa-cassandra', category: 'rumour', segments: say`${'cassandra'} says something ancient runs this city. I wish.` },
    { id: 'hexa-pompom', category: 'reputation', segments: say`I saw the stars born. I don’t know what ${'pompom'} is.` },
    { id: 'hexa-bernadette', category: 'rivalry', segments: say`${'bernadette'} talked me down to a biscuit. I was a GOD.` },
    { id: 'hexa-pablo', category: 'personal_revelation', segments: say`${'pablo'} called me ‘a pudding with ears’. In verse. I’ve kept it.` },
  ]),

  // Would like them all to arrive. Momentum Bird keeps him awake.
  ...by('gearshift', [
    { id: 'gearshift-pompom', category: 'shared_history', segments: say`${'pompom'} ate the safety leaflet. I’ve marked it as read.` },
    { id: 'gearshift-overdrive', category: 'rivalry', segments: say`${'overdrive'} asked for my guns. I gave her an umbrella.` },
    { id: 'gearshift-cabby', category: 'shared_history', segments: say`‘After you,’ I told ${'cabby'}. ‘After you,’ it said. It got dark.` },
    { id: 'gearshift-momentum', category: 'opinion', segments: say`${'momentum'}’s brake is in the boot. In the box. I lie awake.` },
    { id: 'gearshift-examiner', category: 'respect', segments: say`${'examiner'} inspected me for two hours. I was so happy.` },
    { id: 'gearshift-priya', category: 'respect', segments: say`${'priya'} mended my knee with a hairgrip. It’s my good knee now.` },
    { id: 'gearshift-xandria', category: 'shared_history', segments: say`${'xandria'} put the axe down. Snack issued.` },
  ]),

  // Is putting a crew together. Can't forgive Gearshift for being a taxi on purpose.
  ...by('overdrive', [
    { id: 'overdrive-gearshift', category: 'rivalry', segments: say`${'gearshift'} turned down ‘battleship’. I can’t look at him.` },
    { id: 'overdrive-maximus', category: 'shared_history', segments: say`${'maximus'} saluted me. At last! Then he asked where my horse was.` },
    { id: 'overdrive-pompom', category: 'respect', segments: say`Nothing got past my guns. ${'pompom'} got my sandwich.` },
    { id: 'overdrive-tanaka', category: 'shared_history', segments: say`${'tanaka'} approved my budget. All of it! I have a new wiper.` },
    { id: 'overdrive-cardboard', category: 'respect', segments: say`${'cardboard'} built a vehicle under budget. I’ve asked for his file.` },
    { id: 'overdrive-zip', category: 'opinion', segments: say`${'zip'} would make a superb scout. I briefed him. He’d gone.` },
  ]),

  // Friends! All friends! Some have pie.
  ...by('pompom', [
    { id: 'pompom-barry', category: 'respect', segments: say`${'barry'} is Dollop’s friend! He’s got pie in the GOOD pocket!` },
    { id: 'pompom-stavros', category: 'shared_history', segments: say`Dollop went to ${'stavros'}’s for lunch! Dollop ate Sunday!` },
    { id: 'pompom-mortimer', category: 'rumour', segments: say`${'mortimer'} has a long box! No snacks in it. Dollop looked.` },
    { id: 'pompom-grit', category: 'shared_history', segments: say`${'grit'} was sad! Dollop gave him a bun. That was hard for Dollop.` },
    { id: 'pompom-madoria', category: 'reputation', segments: say`${'madoria'} has a cold friend behind her! Dollop waved!` },
    { id: 'pompom-hexa', category: 'opinion', segments: say`${'hexa'} says kneel! Dollop can’t! Dollop’s round!` },
    { id: 'pompom-tanaka', category: 'shared_history', segments: say`${'tanaka'} says one bun at 16:00! What’s 16:00? Is it bun?` },
  ]),

  // Has written every one of them up, itself included, and let them all off. Doesn't see what's funny about it.
  ...by('unit404', [
    { id: 'unit404-kev', category: 'shared_history', segments: say`${'kev'} was doing ninety. I was doing ninety-one. We both paid.` },
    { id: 'unit404-cabby', category: 'shared_history', segments: say`I gave ${'cabby'} a warning. It asked if we could do it again.` },
    { id: 'unit404-tiny', category: 'respect', segments: say`I told ${'tiny'} not to park there. She picked it up. She’s right.` },
    { id: 'unit404-norman', category: 'rivalry', segments: say`${'norman'} says my department’s shut. I’ve written to it to check.` },
    { id: 'unit404-barry', category: 'reputation', segments: say`The law only mentions pie. ${'barry'} was having soup. I let him go.` },
    { id: 'unit404-doris', category: 'reputation', segments: say`${'doris'} was very helpful with my enquiries. I haven’t any left.` },
    { id: 'unit404-vesper', category: 'respect', segments: say`${'vesper'}’s licence is in order. It was signed by a king.` },
    { id: 'unit404-bernadette', category: 'opinion', segments: say`${'bernadette'} has ten rules. I’ve sent her the rest.` },
    { id: 'unit404-handbrake', category: 'opinion', segments: say`${'handbrake'} said make some noise. I fetched the permit.` },
    { id: 'unit404-steve', category: 'shared_history', segments: say`I asked ${'steve'} what he does. He said ‘a job’. That’s allowed.` },
    { id: 'unit404-dunmores', category: 'respect', segments: say`${full('dunmores')} have right of way. They’ve had it since Sunday.` },
    { id: 'unit404-nyx', category: 'rivalry', segments: say`${'nyx'} says tunnels have no rules. I’ve posted her some.` },
    { id: 'unit404-pablo', category: 'opinion', segments: say`${'pablo'}’s poem is over the limit.` },
    { id: 'unit404-zip', category: 'reputation', segments: say`${'zip'} was speeding. He was parked.` },
    { id: 'unit404-xandria', category: 'shared_history', segments: say`${'xandria'} declared war. I stamped it.` },
    { id: 'unit404-altitude', category: 'personal_revelation', segments: say`${'altitude'} asked to land. I said he could.` },
  ]),

  // Judges them the way she would a parcel: what's in it, who's it for, and will it leak. She likes them more than she lets on.
  ...by('nyx', [
    { id: 'nyx-unit404', category: 'rivalry', segments: say`${'unit404'} posted some rules down here. The rats follow them.` },
    { id: 'nyx-cabby', category: 'opinion', segments: say`${'cabby'} says hello to my knee. Not to me. To the knee.` },
    { id: 'nyx-tiny', category: 'respect', segments: say`I paid a lot for these arms. ${'tiny'} let me keep them.` },
    { id: 'nyx-doris', category: 'shared_history', segments: say`I took a parcel round for ${'doris'}. It was a policeman’s hat.` },
    { id: 'nyx-barry', category: 'shared_history', segments: say`I left a parcel with ${'barry'}. It was cheese. That’s on me.` },
    { id: 'nyx-vesper', category: 'shared_history', segments: say`${'vesper'} holds the door for me. I’m usually in by then.` },
    { id: 'nyx-norman', category: 'shared_history', segments: say`I told ${'norman'} his map’s wrong. I’ve never seen him so happy.` },
    { id: 'nyx-voss', category: 'personal_revelation', segments: say`${'voss'} did my shoulder. For the knee, she rang a helpline.` },
    { id: 'nyx-bernadette', category: 'opinion', segments: say`${'bernadette'} says every door’s open. I’ve not tried one.` },
    { id: 'nyx-gloria', category: 'reputation', segments: say`${'gloria'}’s got nine photos of me. They’re all of a hatch.` },
    { id: 'nyx-dunmores', category: 'shared_history', segments: say`I found ${full('dunmores')} in the tunnels. They asked me for the ferry.` },
    { id: 'nyx-steve', category: 'shared_history', segments: say`${'steve'} asked what I carry. I said parcels. He said ‘same’.` },
    { id: 'nyx-zip', category: 'rivalry', segments: say`${'zip'}’s quick. For the surface.` },
    { id: 'nyx-flashstep', category: 'respect', segments: say`${'flashstep'} was already in the duct.` },
    { id: 'nyx-alex', category: 'respect', segments: say`${'alex'} nodded. I nodded. We’re close.` },
    { id: 'nyx-gearshift', category: 'rumour', segments: say`My knee’s been messaging ${'gearshift'}’s.` },
    { id: 'nyx-mortimer', category: 'opinion', segments: say`${'mortimer'} delivers too. No returns.` },
  ]),

  // Everybody's got something that wants mending. She's kind about it, unless a wizard's been in.
  ...by('hester', [
    { id: 'hester-pouncealot', category: 'shared_history', segments: say`${'pouncealot'} wanted his sword blessed. I sharpened it.` },
    { id: 'hester-cabby', category: 'respect', segments: say`I had a look inside ${'cabby'}. Tidy. No wizard’s been in.` },
    { id: 'hester-vesper', category: 'reputation', segments: say`${'vesper'}’s got a lovely old curse. You can’t get the parts now.` },
    { id: 'hester-kev', category: 'shared_history', segments: say`I put a slowing charm on ${'kev'}. It’s still trying to catch him.` },
    { id: 'hester-barry', category: 'shared_history', segments: say`${'barry'} drank the cauldron I’d left to soak. He wanted salt.` },
    { id: 'hester-voss', category: 'rivalry', segments: say`${'voss'} and I swap jars. She puts names on hers. First names.` },
    { id: 'hester-tiny', category: 'opinion', segments: say`Doors open themselves for ${'tiny'}. No magic. I checked.` },
    { id: 'hester-steve', category: 'reputation', segments: say`Don’t touch ${'steve'}’s moustache. It’s holding up the rest.` },
    { id: 'hester-bernadette', category: 'respect', segments: say`${'bernadette'} and I split the week. She does Sundays.` },
    { id: 'hester-doris', category: 'shared_history', segments: say`I swap cuttings with ${'doris'}. Hers are out of newspapers.` },
    { id: 'hester-dunmores', category: 'opinion', segments: say`I gave ${full('dunmores')} a quiet charm. They argue over who’s got it.` },
    { id: 'hester-cardboard', category: 'respect', segments: say`${'cardboard'} understands string. There’s only us left.` },
    { id: 'hester-handbrake-frogfall', category: 'opinion', needs: ['frogfall'], segments: say`Frogs love ${'handbrake'}’s bass. They think it’s Dad.` },
  ]),

  // Everybody's a worthy foe or a true companion, and nobody's asked to be either.
  ...by('pouncealot', [
    { id: 'pouncealot-hester', category: 'shared_history', segments: say`${'hester'} sharpened my sword. I’d asked for a blessing. It’s both.` },
    { id: 'pouncealot-tiny', category: 'respect', segments: say`I fought ${'tiny'} once. She put me back where she’d found me.` },
    { id: 'pouncealot-steve', category: 'shared_history', segments: say`${'steve'} and I swore an oath. He read his off his hand.` },
    { id: 'pouncealot-vesper', category: 'shared_history', segments: say`${'vesper'} and I served the same king. He started earlier.` },
    { id: 'pouncealot-bernadette', category: 'opinion', segments: say`${'bernadette'} has a ruler. I’ve never felt so nearly knighted.` },
    { id: 'pouncealot-kev', category: 'opinion', segments: say`${'kev'} drives like a man pursued. I said so. He was being chased.` },
    { id: 'pouncealot-dunmores', category: 'respect', segments: say`${full('dunmores')} have never surrendered. I would have.` },
    { id: 'pouncealot-norman', category: 'opinion', segments: say`${'norman'} says that there’s no moon. I’ve offered to guard it.` },
    { id: 'pouncealot-cabby', category: 'shared_history', segments: say`${'cabby'} has no sword and no fear. I’ve lent it the sword.` },
    { id: 'pouncealot-doris', category: 'shared_history', segments: say`I saw ${'doris'} safely over the road. She drove us both back.` },
    { id: 'pouncealot-xandria', category: 'rivalry', segments: say`${'xandria'} and I charged a roundabout. We met in the middle.` },
    { id: 'pouncealot-maximus', category: 'respect', segments: say`${'maximus'} never breaks step. I tripped, and he waited.` },
    { id: 'pouncealot-barry-dragon', category: 'respect', needs: ['dragon'], segments: say`${'barry'} faced a dragon with only a pie. The dragon had the pie.` },
  ]),

  // Everybody's a member of staff. She's kind about all of them, and there's a note on file.
  ...by('evelyn', [
    { id: 'evelyn-steve', category: 'reputation', segments: say`${'steve'} asked which of me was real. I asked him the same thing.` },
    { id: 'evelyn-examiner', category: 'shared_history', segments: say`${'examiner'} tested me twice. One of me passed.` },
    { id: 'evelyn-vesper', category: 'shared_history', segments: say`${'vesper'} and I share a locker. He sleeps in it.` },
    { id: 'evelyn-doris', category: 'respect', segments: say`${'doris'} knitted me a cardigan. It fits both of me.` },
    { id: 'evelyn-tiny', category: 'respect', segments: say`${'tiny'} holds the towel up while I change. She shuts her eyes as well.` },
    { id: 'evelyn-shoggoth', category: 'shared_history', segments: say`Somebody told ${'shoggoth'} that I’d changed. He said, ‘Well done.’` },
    { id: 'evelyn-cabby', category: 'opinion', segments: say`${'cabby'} counts me as two people. That’s very fair.` },
    { id: 'evelyn-madoria', category: 'shared_history', segments: say`${'madoria'} said that I could have one wish. I said, ‘Each?’` },
    { id: 'evelyn-mortimer', category: 'shared_history', segments: say`${'mortimer'} measured me at low tide. Then he waited, and did it again.` },
    { id: 'evelyn-barry', category: 'opinion', segments: say`${'barry'} asked me what they eat at the bottom of the sea. Nobody ever asks.` },
    { id: 'evelyn-cassandra', category: 'reputation', segments: say`${'cassandra'} keeps a folder on each of me. The wet one’s thicker.` },
    { id: 'evelyn-kev-tide', category: 'shared_history', needs: ['highTide'], segments: say`${'kev'} had a race with the tide. It’s asked if he can come out again.` },
  ]),

  // He loves them. He's done everything that they told him to.
  ...by('shoggoth', [
    { id: 'shoggoth-handbrake', category: 'shared_history', segments: say`${'handbrake'} told me to drop the bass. I dropped it. It’s in bits now.` },
    { id: 'shoggoth-steve', category: 'shared_history', segments: say`${'steve'} told me to act natural. I was a hill for an hour.` },
    { id: 'shoggoth-missBehave', category: 'shared_history', segments: say`${'missBehave'} told me to break a leg. I had to grow one first.` },
    { id: 'shoggoth-barry', category: 'opinion', segments: say`${'barry'} said that he could eat a horse. I’ve told the horse.` },
    { id: 'shoggoth-tiny', category: 'respect', segments: say`${'tiny'} hugs me back. Hardly anybody’s got the arms for it.` },
    { id: 'shoggoth-kev', category: 'shared_history', segments: say`${'kev'} told me to eat his dust. I did. It was quite dry.` },
    { id: 'shoggoth-dunmores', category: 'shared_history', segments: say`${full('dunmores')} asked me to take sides. I took one off their car.` },
    { id: 'shoggoth-evelyn', category: 'respect', segments: say`${'evelyn'} goes out with the tide. I hope that it’s nice to her.` },
    { id: 'shoggoth-doris', category: 'shared_history', segments: say`${'doris'} knitted me a hat. She asked where my head was. I’m still looking.` },
    { id: 'shoggoth-examiner', category: 'shared_history', segments: say`${'examiner'} told me to pull out. I pulled the door out. It wasn’t that.` },
    { id: 'shoggoth-norman', category: 'opinion', segments: say`${'norman'} says that the walls have ears. I tell them nice things.` },
    { id: 'shoggoth-pablo-rain', category: 'shared_history', needs: ['risingRain'], segments: say`${'pablo'} said that he needed a lift. The rain gave him one. I’m waving.` },
  ]),

  // They've all been so kind to her. She'd like to thank them, and it might take a while.
  ...by('tattie', [
    { id: 'tattie-misty', category: 'shared_history', segments: say`${'misty'} watches all of my streams. She says that it’s for the adverts.` },
    { id: 'tattie-barry', category: 'opinion', segments: say`${'barry'} always looks at me for ages. I think he likes the jacket.` },
    { id: 'tattie-doris', category: 'shared_history', segments: say`${'doris'} gave me a wash and put me on the window sill. So thoughtful!` },
    { id: 'tattie-teddy', category: 'respect', segments: say`${'teddy'} thanked me for thanking him. We were there till it got dark.` },
    { id: 'tattie-stavros', category: 'personal_revelation', segments: say`${'stavros'} asked me to lunch! I did check which way he meant it.` },
    { id: 'tattie-lyra', category: 'personal_revelation', segments: say`${'lyra'} says that I’m in C. I’ve never been in anything before!` },
    { id: 'tattie-influencer', category: 'shared_history', segments: say`${'influencer'} gave me a lot of advice. Chat said to say thank you.` },
  ]),

  // They don't like her. They sent her a card, but it was probably meant for somebody else.
  ...by('misty', [
    { id: 'misty-tattie', category: 'personal_revelation', segments: say`${'tattie'} sent me a heart. I looked at it for an hour. I’m still annoyed.` },
    { id: 'misty-influencer', category: 'reputation', segments: say`${'influencer'} said that I was amazing. He was talking to a bus stop.` },
    { id: 'misty-cassandra', category: 'rivalry', segments: say`${'cassandra'} knows what’s going to go wrong. I’d rather find out.` },
    { id: 'misty-madoria', category: 'opinion', segments: say`${'madoria'} says that she’s fine. I say that I’m not. We’re both fibbing.` },
    { id: 'misty-teddy', category: 'personal_revelation', segments: say`${'teddy'} asked how I was, and then he listened. I’d only got one thing.` },
    { id: 'misty-grit', category: 'respect', segments: say`${'grit'} and I had a lovely afternoon. Neither of us enjoyed it.` },
    { id: 'misty-viola', category: 'shared_history', segments: say`${'viola'} sighed at me. I sighed back. We were there until lunch.` },
  ]),

  // She doesn't remember faces. She remembers what everybody sounds like, and she thinks they're all lovely.
  ...by('lyra', [
    { id: 'lyra-viola', category: 'rivalry', segments: say`${'viola'} is never on the beat. She’s always just next to it, waving.` },
    { id: 'lyra-handbrake', category: 'respect', segments: say`${'handbrake'} only plays the one note. He’s taken such good care of it.` },
    { id: 'lyra-blur', category: 'reputation', segments: say`I’ve only heard ${'blur'} go past. She starts in A and ends in F.` },
    { id: 'lyra-voss', category: 'shared_history', segments: say`${'voss'} listened to my heart. She said that it had a lovely chorus.` },
    { id: 'lyra-misty', category: 'shared_history', segments: say`${'misty'} sighs in a minor key. I’ve written a piano part for it.` },
    { id: 'lyra-snooze', category: 'opinion', segments: say`${'snooze'} snores in two notes. I’ve been waiting years for the third.` },
    { id: 'lyra-brenda', category: 'respect', segments: say`${'brenda'} and I walked down a corridor together. It was perfect.` },
  ]),

  // They've all got parts. None of them has been told.
  ...by('viola', [
    { id: 'viola-lyra', category: 'rivalry', segments: say`${'lyra'} counts me in. I come in on six. There’s only four.` },
    { id: 'viola-miss-behave', category: 'rivalry', segments: say`${'missBehave'} comes back on for the applause. I come back for my coat.` },
    { id: 'viola-priya', category: 'respect', segments: say`${'priya'} holds the door when I storm out. She’s got it on a list.` },
    { id: 'viola-alex', category: 'shared_history', segments: say`I told ${'alex'} that I was leaving for ever. They said, ‘Cool.’ I stayed.` },
    { id: 'viola-tattie', category: 'shared_history', segments: say`I shouted at ${'tattie'}, and she thanked me. I had to go and lie down.` },
    { id: 'viola-norman', category: 'opinion', segments: say`${'norman'} thinks that he’s being watched. Some people get all the luck.` },
    { id: 'viola-bernadette', category: 'personal_revelation', segments: say`I confessed to ${'bernadette'}. She said the middle was a bit long.` },
  ]),

  // The four newest ones, from people who've been here longer.
  ...by('barry', [{ id: 'barry-tattie', category: 'respect', segments: say`${'tattie'}’s a friend. I’d never. I’ve thought about it, and I’d never.` }]),
  ...by('influencer', [{ id: 'influencer-tattie', category: 'rivalry', segments: say`${'tattie'} has more followers than me. Guys. She’s a POTATO.` }]),
  ...by('madoria', [{ id: 'madoria-misty', category: 'opinion', segments: say`${'misty'} says that it’s all going wrong! It’s fine! Who TOLD her?` }]),
  ...by('teddy', [{ id: 'teddy-misty', category: 'shared_history', segments: say`${'misty'} says that nobody ever listens. So I fetched us a chair each.` }]),
  ...by('handbrake', [{ id: 'handbrake-lyra', category: 'opinion', segments: say`${'lyra'} sang over my set, mate. Turns out it’s got a tune in it.` }]),
  ...by('snooze', [{ id: 'snooze-lyra', category: 'respect', segments: say`${'lyra'} sang me a… it was a… I never did hear the end.` }]),
  ...by('missBehave', [{ id: 'miss-behave-viola', category: 'rivalry', segments: say`${'viola'} walked out of my show, darling. She wasn’t even in it.` }]),
  ...by('priya', [{ id: 'priya-viola', category: 'reputation', segments: say`${'viola'} has left twelve shows. I’ve put a better hinge on the door.` }]),

  // Everybody's done something, and he's announced it. He's never been rude about any of them. It only sounds like it.
  ...by('mariner', [
    { id: 'mariner-flockhart', category: 'respect', segments: say`${'flockhart'} OUTRANKS ME. SHE HAS NEVER MENTIONED IT. I HAVE.` },
    { id: 'mariner-driver-guy', category: 'shared_history', segments: say`${'driverGuy'} AND I HAVE SPOKEN AT LENGTH. IT WAS MOSTLY ME.` },
    { id: 'mariner-blur', category: 'reputation', segments: say`${'blur'} HAS OVERTAKEN ME. IT HAS BEEN WRITTEN DOWN.` },
    { id: 'mariner-tiny', category: 'respect', segments: say`${'tiny'} HAS HUGGED THE ARMOUR. THE ARMOUR HAS A WAIST NOW.` },
    { id: 'mariner-maximus', category: 'rivalry', segments: say`${'maximus'} AND I HAVE SHARED A TENT. HE TOOK THE MIDDLE.` },
    { id: 'mariner-gearshift', category: 'opinion', segments: say`${'gearshift'} ASKED WHERE MY PLUG IS. THERE IS NO PLUG. THERE IS A MAN.` },
  ]),

  // He's got nothing to say about anybody. This is what he does when he thinks of them.
  ...by('driverGuy', [
    { id: 'driver-guy-grit', category: 'respect', segments: say`Does an impression of ${'grit'}. Nothing moves.` },
    { id: 'driver-guy-xandria', category: 'shared_history', segments: say`Takes ${'xandria'}’s wing mirror out of the glovebox. Shrugs.` },
    { id: 'driver-guy-teddy', category: 'personal_revelation', segments: say`Shows you the mittens that ${'teddy'} knitted him. Puts them away safely.` },
    { id: 'driver-guy-mariner', category: 'opinion', segments: say`Covers his ears. It’s his sign for ${'mariner'}.` },
    { id: 'driver-guy-gloria', category: 'shared_history', segments: say`Unfolds a photo of an imp. It’s signed by ${'gloria'}.` },
    { id: 'driver-guy-pompom', category: 'reputation', segments: say`Acts out feeding ${'pompom'} a bun. Counts his fingers.` },
    { id: 'driver-guy-una', category: 'respect', segments: say`Holds up the sunglasses that ${'una'} gave him. They go over the visor.` },
  ]),

  // She'd have any of them in her crew, and she'd know where they all were.
  ...by('flockhart', [
    { id: 'flockhart-zip', category: 'shared_history', segments: say`I lost ${'zip'} once. He was in front.` },
    { id: 'flockhart-altitude', category: 'shared_history', segments: say`${'altitude'} asked for permission to land. I gave him the car park.` },
    { id: 'flockhart-overdrive', category: 'respect', segments: say`${'overdrive'} sends me a report every day. They’re always fair.` },
    { id: 'flockhart-snooze', category: 'reputation', segments: say`${full('snooze')} set off years ago. He says that he’s nearly there.` },
    { id: 'flockhart-mariner', category: 'opinion', segments: say`${'mariner'} announces me when I walk in. There’s only ever the two of us.` },
    { id: 'flockhart-una', category: 'respect', segments: say`${'una'} remembers everybody that she’s ever driven. So do I. We compared.` },
    { id: 'flockhart-tiny', category: 'respect', segments: say`${'tiny'} once carried a lost boy home. She carried his bike as well.` },
  ]),

  // She thinks about them for longer than they think about her, and she doesn't mind.
  ...by('una', [
    { id: 'una-cabby', category: 'personal_revelation', segments: say`${'cabby'} asked if we are the same. I would like to be that happy.` },
    { id: 'una-driver-guy', category: 'shared_history', segments: say`${'driverGuy'} and I talked until it was light. Neither of us said much.` },
    { id: 'una-norman', category: 'shared_history', segments: say`${'norman'} said that he was being watched. I told him that it was only me.` },
    { id: 'una-mortimer', category: 'opinion', segments: say`${'mortimer'} says that every journey ends. He is always on time for it.` },
    { id: 'una-snooze', category: 'shared_history', segments: say`I asked ${'snooze'} what it is like to dream. He showed me.` },
    { id: 'una-flockhart', category: 'respect', segments: say`${'flockhart'} counted me once. Nobody had done that before.` },
  ]),

  ...by('wally', [
    { id: 'wally-singh', category: 'respect', segments: say`${'singh'} asked a question about it. One!` },
    { id: 'wally-burst', category: 'rivalry', segments: say`${'burst'} has hit more. Faster isn’t better.` },
    { id: 'wally-flockhart', category: 'respect', segments: say`${'flockhart'} counted me. I was the only one.` },
    { id: 'wally-mariner', category: 'rivalry', segments: say`${'mariner'} says his was bigger. His what?` },
    { id: 'wally-dash', category: 'opinion', segments: say`${'dash'} did it forty times. Show-off.` },
    { id: 'wally-stavros', category: 'shared_history', segments: say`${'stavros'} heard it all. He had more.` },
    { id: 'wally-val', category: 'respect', segments: say`${'val'} does it twice a day. Twice!` },
    { id: 'wally-bernadette', category: 'shared_history', segments: say`${'bernadette'} says it was a miracle. Fair.` },
  ]),

  ...by('anthropomorph', [
    { id: 'anthropomorph-burst', category: 'respect', segments: say`Tries to run like ${'burst'}. Legs everywhere.` },
    { id: 'anthropomorph-lyra', category: 'opinion', segments: say`Screams along to ${'lyra'}. It isn’t helping.` },
    { id: 'anthropomorph-colin', category: 'respect', segments: say`Practises ${'colin'}’s salute, with three arms.` },
    { id: 'anthropomorph-voltage', category: 'shared_history', segments: say`Copies ${'voltage'}’s wink. With three eyes.` },
    { id: 'anthropomorph-driver-guy', category: 'opinion', segments: say`Screams at ${'driverGuy'}. He nods. It’s thrilled.` },
    { id: 'anthropomorph-gloria', category: 'opinion', segments: say`Holds up ${'gloria'}’s photo. It’s all teeth.` },
    { id: 'anthropomorph-una', category: 'shared_history', segments: say`Draws ${'una'} and itself, being people.` },
    { id: 'anthropomorph-stavros', category: 'respect', segments: say`Copies ${'stavros'}’s wave. Knocks a sign over.` },
  ]),

  ...by('anita', [
    { id: 'anita-priya', category: 'respect', segments: say`${'priya'} reads maps. Good quality in a witness.` },
    { id: 'anita-voltage', category: 'rivalry', segments: say`${'voltage'} outran my bulletin.` },
    { id: 'anita-overdrive', category: 'respect', segments: say`${'overdrive'} keeps records. I’ve borrowed them.` },
    { id: 'anita-viola', category: 'shared_history', segments: say`${'viola'} was my man for a week. Acting.` },
    { id: 'anita-jiyoon', category: 'opinion', segments: say`${'jiyoon'} wears a mask. I’ve noted it.` },
    { id: 'anita-gloria', category: 'shared_history', segments: say`${'gloria'} had his photo. Blurred.` },
    { id: 'anita-vito', category: 'reputation', segments: say`I looked into ${'vito'}. Then I looked away.` },
    { id: 'anita-driver-guy', category: 'opinion', segments: say`${'driverGuy'} could be anybody. I’ve checked.` },
    { id: 'anita-brenda', category: 'respect', segments: say`${'brenda'} found my man once. Wrong man.` },
    { id: 'anita-misty', category: 'shared_history', segments: say`${'misty'} saw my man. In a teacup.` },
    { id: 'anita-flockhart', category: 'respect', segments: say`${'flockhart'} counts people. I check them.` },
    { id: 'anita-evelyn', category: 'rivalry', segments: say`${'evelyn'} changes shape. Very suspicious.` },
  ]),

  ...by('queen', [
    { id: 'queen-kenji', category: 'respect', segments: say`${'kenji'} bowed to my bees. Manners.` },
    { id: 'queen-singh', category: 'opinion', segments: say`${'singh'} asked if bees pray. Some do.` },
    { id: 'queen-voltage', category: 'opinion', segments: say`${'voltage'} charged a bee. It’s still going.` },
    { id: 'queen-misty', category: 'respect', segments: say`${'misty'} saw my past. She sat down.` },
    { id: 'queen-lyra', category: 'opinion', segments: say`${'lyra'} hums. Half my hive followed.` },
    { id: 'queen-gloria', category: 'opinion', segments: say`${'gloria'} photographed a drone. It posed.` },
    { id: 'queen-stavros', category: 'shared_history', segments: say`${'stavros'} talks to my bees. They left.` },
    { id: 'queen-mariner', category: 'opinion', segments: say`${'mariner'} announced a bee. It was thrilled.` },
    { id: 'queen-hexa', category: 'rivalry', segments: say`${'hexa'} wants the world. I’ve had several.` },
    { id: 'queen-flockhart', category: 'respect', segments: say`${'flockhart'} counted my hive. Good woman.` },
    { id: 'queen-tiny', category: 'respect', segments: say`${'tiny'} apologised to a wasp. I wept.` },
    { id: 'queen-pouncealot', category: 'opinion', segments: say`${'pouncealot'} challenged a bee. He lost.` },
  ]),

  /* The Movie pack. */
  ...by('shelley', [
    { id: 'shelley-tiny', category: 'respect', segments: say`${'tiny'} could carry me out. I’ve asked her to stand by.` },
    { id: 'shelley-vesper', category: 'reputation', segments: say`I won’t go down to ${'vesper'}’s cellar. Fool me once.` },
    { id: 'shelley-mariner', category: 'opinion', segments: say`${'mariner'} announced me. Have I won something?` },
    { id: 'shelley-dash', category: 'opinion', segments: say`${'dash'} runs towards noises. He’ll never last.` },
    { id: 'shelley-steve', category: 'respect', segments: say`${'steve'} turned up before the scream. Imagine!` },
    { id: 'shelley-hush', category: 'reputation', segments: say`${'hush'} stood behind me. I did my best scream.` },
  ]),
  ...by('dash', [
    { id: 'dash-voltage', category: 'opinion', segments: say`${'voltage'} sparks! Love it!` },
    { id: 'dash-teddy', category: 'respect', segments: say`${'teddy'} waves! What a star!` },
    { id: 'dash-rex', category: 'opinion', segments: say`${'rex'} waved! Great wave!` },
    { id: 'dash-gloria', category: 'opinion', segments: say`${'gloria'} snaps! I smile!` },
    { id: 'dash-val', category: 'shared_history', segments: say`${'val'} was hired as my double. I wouldn’t let her!` },
    { id: 'dash-zip', category: 'rivalry', segments: say`I raced ${'zip'}! I was on foot. Great day.` },
    { id: 'dash-kenji', category: 'respect', segments: say`${'kenji'} drifts. I clapped out the window!` },
    { id: 'dash-blur', category: 'rivalry', segments: say`${'blur'} says she’s faster. I love her confidence!` },
    { id: 'dash-snooze', category: 'opinion', segments: say`${'snooze'} never runs. I find that thrilling.` },
    { id: 'dash-hush', category: 'respect', segments: say`${'hush'} never looks back at anything. Pure star.` },
    { id: 'dash-tattie', category: 'shared_history', segments: say`${'tattie'} filmed me running. Wrong way, great run.` },
  ]),
  ...by('colin', [
    { id: 'colin-flockhart', category: 'respect', segments: say`${'flockhart'} counts everyone. My old bosses didn’t.` },
    { id: 'colin-vesper', category: 'reputation', segments: say`I applied to ${'vesper'}. He had too good a memory.` },
    { id: 'colin-dash', category: 'shared_history', segments: say`I shot at a man like ${'dash'}. He thanked me.` },
    { id: 'colin-driver-guy', category: 'opinion', segments: say`${'driverGuy'} never shoots. What a lovely job.` },
    { id: 'colin-examiner', category: 'shared_history', segments: say`${'examiner'} failed me. I did hit the kerb once.` },
    { id: 'colin-hush', category: 'respect', segments: say`${'hush'} trained for one afternoon. Then taught it.` },
  ]),
  ...by('dennis', [
    { id: 'dennis-shelley', category: 'respect', segments: say`${'shelley'} screams, and people look. Lovely.` },
    { id: 'dennis-ruby', category: 'opinion', segments: say`${'ruby'} wants to go unseen. I could teach her.` },
    { id: 'dennis-dash', category: 'shared_history', segments: say`I stood behind ${'dash'} once. He ran off.` },
    { id: 'dennis-hush', category: 'respect', segments: say`${'hush'} saw me at once. It gave me a turn.` },
    { id: 'dennis-colin', category: 'opinion', segments: say`${'colin'} and I are both Number Four.` },
    { id: 'dennis-influencer', category: 'opinion', segments: say`${'influencer'} films everything. Never me.` },
  ]),
  ...by('shelley', [{ id: 'shelley-dennis', category: 'opinion', segments: say`${'dennis'} stood by me. I didn’t see him.` }]),
  ...by('gloria', [{ id: 'gloria-dennis', category: 'opinion', segments: say`I photographed ${'dennis'}. It’s a wall.` }]),
  ...by('val', [{ id: 'val-dennis', category: 'respect', segments: say`${'dennis'} clapped my fall. I think.` }]),
  ...by('ruby', [
    { id: 'ruby-tattie', category: 'reputation', segments: say`Hide me. ${'tattie'} is live.` },
    { id: 'ruby-gloria', category: 'opinion', segments: say`${'gloria'} got my left side.` },
    { id: 'ruby-altitude', category: 'shared_history', segments: say`${'altitude'} flew me there twice.` },
    { id: 'ruby-viola', category: 'rivalry', segments: say`${'viola'} wants my curtain calls. She can have two.` },
    { id: 'ruby-mariner', category: 'respect', segments: say`${'mariner'} didn’t know me. Heaven.` },
    { id: 'ruby-influencer', category: 'opinion', segments: say`${'influencer'} wants a selfie. Barbara says no.` },
  ]),
  ...by('hush', [
    { id: 'hush-hester', category: 'respect', segments: say`${'hester'} knows. She doesn’t ask.` },
    { id: 'hush-vesper', category: 'opinion', segments: say`${'vesper'} remembers faces. I don’t bring mine.` },
    { id: 'hush-colin', category: 'reputation', segments: say`${'colin'} shot at me once. He was very sorry.` },
    { id: 'hush-zip', category: 'opinion', segments: say`${'zip'} touched my mug. Very quickly. Not enough.` },
    { id: 'hush-mortimer', category: 'shared_history', segments: say`${'mortimer'} and I shared clients.` },
    { id: 'hush-dash', category: 'opinion', segments: say`${'dash'} is loud. I’ve asked him to run further off.` },
  ]),
  ...by('doris', [
    { id: 'doris-shelley', category: 'opinion', segments: say`${'shelley'} checked my boot twice, love.` },
    { id: 'doris-hush', category: 'respect', segments: say`${'hush'} keeps his mouth shut. Lovely boy.` },
  ]),
  ...by('tiny', [{ id: 'tiny-shelley', category: 'shared_history', segments: say`${'shelley'} screamed at me. Then she said sorry.` }]),
  ...by('vesper', [
    { id: 'vesper-shelley', category: 'opinion', segments: say`${'shelley'} inspected my cellar door. From outside.` },
    { id: 'vesper-colin', category: 'reputation', segments: say`${'colin'} asked me about a pension.` },
  ]),
  ...by('kev', [
    { id: 'kev-dash', category: 'respect', segments: say`${'dash'} slid over his bonnet. I tried it. Ow.` },
    { id: 'kev-hush', category: 'reputation', segments: say`${'hush'} told me to put a mug down. I did.` },
  ]),
  ...by('flockhart', [{ id: 'flockhart-colin', category: 'opinion', segments: say`${'colin'} saluted me. He missed.` }]),
  ...by('barry', [{ id: 'barry-colin', category: 'shared_history', segments: say`${'colin'} threw me a pie. It missed. Still ate it.` }]),
  ...by('zip', [{ id: 'zip-dash', category: 'rivalry', segments: say`${'dash'} ran beside me! Smiling!` }]),
  ...by('steve', [{ id: 'steve-ruby', category: 'reputation', segments: say`I haven’t noticed ${'ruby'}. Officially.` }]),
  ...by('gloria', [{ id: 'gloria-ruby', category: 'opinion', segments: say`${'ruby'} calls herself Barbara. Sweet.` }]),
  ...by('viola', [{ id: 'viola-ruby', category: 'rivalry', segments: say`${'ruby'} only had to laugh. I had to TRAIN.` }]),
  ...by('cabby', [{ id: 'cabby-shelley', category: 'opinion', segments: say`${'shelley'} asked if I’m the killer. I checked.` }]),
  ...by('altitude', [{ id: 'altitude-dash', category: 'respect', segments: say`${'dash'} asked to stand on the wing. Twice.` }]),
  ...by('mortimer', [{ id: 'mortimer-hush', category: 'shared_history', segments: say`${'hush'} declined to be measured. So politely.` }]),
  ...by('teddy', [{ id: 'teddy-colin', category: 'opinion', segments: say`${'colin'} said sorry to a bollard. I gave him a blanket.` }]),
  ...by('brenda', [{ id: 'brenda-ruby', category: 'rumour', segments: say`${'ruby'} said one autograph. It was four minutes.` }]),
  ...by('hester', [{ id: 'hester-ruby', category: 'reputation', segments: say`I made ${'ruby'} look plain. It lasted one laugh.` }]),
  ...by('gary', [{ id: 'gary-colin', category: 'opinion', segments: say`${'colin'} wants work. I know a bloke. Mastermind.` }]),
  ...by('vito', [{ id: 'vito-hush', category: 'respect', segments: say`${'hush'} and I don’t discuss work. Lovely chat.` }]),
  ...by('voltage', [{ id: 'voltage-dash', category: 'rivalry', segments: say`${'dash'} swung on my cable. Big smile.` }]),
  ...by('singh', [{ id: 'singh-shelley', category: 'respect', segments: say`I taught ${'shelley'} caves. She wouldn’t go in one.` }]),
  ...by('val', [
    { id: 'val-zip', category: 'opinion', segments: say`${'zip'} never stops for a second take.` },
    { id: 'val-driver-guy', category: 'respect', segments: say`${'driverGuy'} nodded at my landing. High praise.` },
    { id: 'val-flockhart', category: 'shared_history', segments: say`${'flockhart'} counted me back in after a jump.` },
    { id: 'val-tattie', category: 'shared_history', segments: say`${'tattie'} filmed me once. Chat wanted a retake.` },
    { id: 'val-blur', category: 'reputation', segments: say`${'blur'} wants to race. I want to jump something.` },
    { id: 'val-mortimer', category: 'shared_history', segments: say`${'mortimer'} measured me. I said not yet.` },
  ]),
  ...by('doris', [{ id: 'doris-val', category: 'opinion', segments: say`${'val'} wears goggles to stir her tea, love.` }]),
  ...by('kev', [{ id: 'kev-val', category: 'respect', segments: say`${'val'} went through a WINDOW. On purpose.` }]),
  ...by('tiny', [{ id: 'tiny-val', category: 'shared_history', segments: say`${'val'} lets me pick her up. She goes all floppy.` }]),

  // And what everybody else makes of those four.
  ...by('doris', [{ id: 'doris-mariner', category: 'opinion', segments: say`I asked ${'mariner'} to keep it down, love. He announced that he would.` }]),
  ...by('maximus', [{ id: 'maximus-mariner', category: 'rivalry', segments: say`${'mariner'} announced my breakfast. Rome never announced my breakfast.` }]),
  ...by('kev', [{ id: 'kev-driver-guy', category: 'respect', segments: say`${'driverGuy'} nodded at me. NODDED. And nobody else saw it.` }]),
  ...by('tiny', [{ id: 'tiny-driver-guy', category: 'shared_history', segments: say`${'driverGuy'} shook my hand. Neither of us had to be careful.` }]),
  ...by('altitude', [{ id: 'altitude-flockhart', category: 'shared_history', segments: say`${'flockhart'} let me take the wheel of her fleet once. It was parked.` }]),
  ...by('overdrive', [{ id: 'overdrive-flockhart', category: 'respect', segments: say`${'flockhart'} never raises her voice. I’ve asked for that in writing.` }]),
  ...by('cabby', [{ id: 'cabby-una', category: 'opinion', segments: say`I asked ${'una'} if she gets updates. She said that she gets regrets.` }]),
  ...by('gloria', [{ id: 'gloria-una', category: 'shared_history', segments: say`${'una'} thanked me for noticing her, darling. I didn’t send her the bill.` }]),

  // He's studied all of them. They're excellent material, and one or two of them have been very kind about it.
  ...by('gillworthy', [
    { id: 'gillworthy-stavros', category: 'opinion', segments: say`${'stavros'} says hello to everybody he sees. When does he breathe?` },
    { id: 'gillworthy-barry', category: 'opinion', segments: say`${'barry'} eats when he’s happy, and when he’s sad. My graph’s a flat line.` },
    { id: 'gillworthy-dunmores', category: 'opinion', segments: say`${full('dunmores')} argue all day. I’ve looked into it. It’s affection.` },
    { id: 'gillworthy-snooze', category: 'opinion', segments: say`${'snooze'} sleeps at work. The rest of them do it in special rooms.` },
    { id: 'gillworthy-altitude', category: 'reputation', segments: say`${'altitude'} got out of the sea, and kept going. That’s showing off.` },
    { id: 'gillworthy-chronos', category: 'shared_history', segments: say`${'chronos'} marked my work next year. She won’t say what I got.` },
    { id: 'gillworthy-cabby', category: 'respect', segments: say`${'cabby'} was made by people, and it’s still polite to them. Remarkable.` },
    { id: 'gillworthy-influencer', category: 'opinion', segments: say`${'influencer'} films himself all day. He’s doing half of my work for me.` },
    { id: 'gillworthy-evelyn', category: 'respect', segments: say`${'evelyn'} is only human for half of the day. That’s plenty.` },
    { id: 'gillworthy-shoggoth', category: 'shared_history', segments: say`${'shoggoth'} came to my lecture, and he hugged it. The lecture, not me.` },
    { id: 'gillworthy-tuesday', category: 'rumour', segments: say`${'tuesday'} wants the moon on the ground. Has he asked the sea?` },
    { id: 'gillworthy-pablo-tide', category: 'opinion', needs: ['highTide'], segments: say`${'pablo'}’s written to the sea. We’ve all read it. We’ve got notes.` },
  ]),

  // There's a file on most of them. She'd rather not open it.
  ...by('morrow', [
    { id: 'morrow-norman', category: 'personal_revelation', segments: say`${'norman'} is right about the lamp posts. Please don’t tell him.` },
    { id: 'morrow-cassandra', category: 'reputation', segments: say`${'cassandra'} sends me a folder a week. It’s all true. I’m so tired.` },
    { id: 'morrow-steve', category: 'respect', segments: say`${'steve'} says that he’s completely normal. I could listen to it all day.` },
    { id: 'morrow-vesper', category: 'personal_revelation', segments: say`${'vesper'} came up in our files, so I shut the drawer. He’s so polite.` },
    { id: 'morrow-chronos', category: 'shared_history', segments: say`${'chronos'} has reported next Friday. I’ve got next Friday off.` },
    { id: 'morrow-mortimer', category: 'respect', segments: say`${'mortimer'} never asks how work was. We have lovely quiet lunches.` },
    { id: 'morrow-voss', category: 'shared_history', segments: say`I asked ${'voss'} what’s wrong with me. She said, ‘A job.’` },
    { id: 'morrow-madoria', category: 'shared_history', segments: say`${'madoria'} said that I could have a wish. I asked for a sit-down.` },
    { id: 'morrow-evelyn', category: 'shared_history', segments: say`${'evelyn'} showed me round on my first day, twice. I’ve got two mugs.` },
    { id: 'morrow-shoggoth', category: 'respect', segments: say`${'shoggoth'}’s file has one word in it. It’s ‘lovely’. I wrote that.` },
    { id: 'morrow-tuesday', category: 'rumour', segments: say`${'tuesday'} filled in the form BEFORE doing it. I nearly cried.` },
    { id: 'morrow-barry-returns', category: 'shared_history', needs: ['returnsDay'], segments: say`${'barry'}’s taking a pie back. It was the pie’s idea. That’s a form.` },
  ]),

  // They're all clients, or they will be. She's never told anybody what any of it's for.
  ...by('vellum', [
    { id: 'vellum-teddy', category: 'shared_history', segments: say`${'teddy'} said ‘spoon’ in my car. His kettle’s never been the same.` },
    { id: 'vellum-kev', category: 'shared_history', segments: say`${'kev'} signed it without reading it. He isn’t allowed near a pond now.` },
    { id: 'vellum-hexa', category: 'respect', segments: say`${'hexa'} and I swap clauses. It had never thought of a heron.` },
    { id: 'vellum-tanaka', category: 'respect', segments: say`${'tanaka'} read all forty pages, and found a comma. I sent flowers.` },
    { id: 'vellum-maximus', category: 'shared_history', segments: say`${'maximus'} asked me for an empire. I’ve done him a nice small one.` },
    { id: 'vellum-handbrake', category: 'shared_history', segments: say`${'handbrake'} hummed the wrong tune in my car. He was a lovely swan.` },
    { id: 'vellum-misty', category: 'personal_revelation', segments: say`${'misty'} asked what could go wrong. I showed her the list. She cheered up.` },
    { id: 'vellum-madoria', category: 'opinion', segments: say`${'madoria'} grants wishes without any paperwork. I can’t look.` },
    { id: 'vellum-shoggoth', category: 'shared_history', segments: say`I told ${'shoggoth'} to digest my terms. I need another copy now.` },
    { id: 'vellum-evelyn', category: 'respect', segments: say`${'evelyn'} is the only client who’s ever asked for MORE forms.` },
    { id: 'vellum-tuesday', category: 'shared_history', segments: say`${'tuesday'} asked me for a price for the moon. They’re saving up.` },
    { id: 'vellum-chronos-map', category: 'rivalry', needs: ['refolded'], segments: say`${'chronos'} thinks I folded the map. I don’t do that until Monday.` },
  ]),

  // They'd all be so good on the rope.
  ...by('tuesday', [
    { id: 'tuesday-doris', category: 'shared_history', segments: say`${'doris'} got us the rope. I didn’t like to ask what it was for.` },
    { id: 'tuesday-tiny', category: 'respect', segments: say`${'tiny'} is at the front of the rope. The rest of us are there to clap.` },
    { id: 'tuesday-norman', category: 'opinion', segments: say`${'norman'} says that the moon’s a lamp post. He can have it afterwards.` },
    { id: 'tuesday-barry', category: 'shared_history', segments: say`${'barry'} asked if it’s made of cheese. He’s come every week since.` },
    { id: 'tuesday-teddy', category: 'shared_history', segments: say`${'teddy'} came to check that it’s all safe. He’s on the rope now.` },
    { id: 'tuesday-missBehave', category: 'shared_history', segments: say`${'missBehave'} asked if the moon’s ever been on a stage. Good question!` },
    { id: 'tuesday-cassandra', category: 'reputation', segments: say`${'cassandra'} wears a different hat to every meeting. So supportive!` },
    { id: 'tuesday-bernadette', category: 'shared_history', segments: say`${'bernadette'} asked me who I answer to. I said, ‘Joan.’` },
    { id: 'tuesday-evelyn', category: 'respect', segments: say`${'evelyn'} asked for the plan in writing. It’s lovely to be asked!` },
    { id: 'tuesday-shoggoth', category: 'respect', segments: say`${'shoggoth'} says that he’ll catch it. I’ve put him down for ‘catching’.` },
    { id: 'tuesday-morrow', category: 'shared_history', segments: say`${'morrow'} asked us to wait until she’s on holiday. Of course we will!` },
    { id: 'tuesday-stavros-moon', category: 'shared_history', needs: ['secondMoon'], segments: say`${'stavros'} asked the spare one to Sunday lunch. I’ll bring the rope.` },
  ]),

  // What the others make of those four.
  ...by('steve', [{ id: 'steve-gillworthy', category: 'shared_history', segments: say`${'gillworthy'} asked me how people behave. I said, ‘Normally.’` }]),
  ...by('barry', [{ id: 'barry-gillworthy', category: 'shared_history', segments: say`${'gillworthy'} watched me eat a pie. He asked if I’d do another, slower.` }]),
  ...by('missBehave', [{ id: 'miss-behave-gillworthy', category: 'shared_history', segments: say`${'gillworthy'} takes notes all through my act, darling. He’s run out of pad.` }]),
  ...by('evelyn', [{ id: 'evelyn-gillworthy', category: 'opinion', segments: say`${'gillworthy'} only studies one of me. The other one’s a colleague.` }]),
  ...by('norman', [{ id: 'norman-morrow', category: 'rumour', segments: say`${'morrow'} says that it was nothing. They gave her a badge for NOTHING?` }]),
  ...by('cassandra', [{ id: 'cassandra-morrow', category: 'rumour', segments: say`${'morrow'} looked at my folder, and sighed. She KNOWS. I’ve sent her more.` }]),
  ...by('tiny', [{ id: 'tiny-morrow', category: 'personal_revelation', segments: say`${'morrow'} fell asleep on my shoulder. I didn’t move until it got dark.` }]),
  ...by('shoggoth', [{ id: 'shoggoth-morrow', category: 'shared_history', segments: say`${'morrow'} told me that I’m not here. I’ve been looking for me all day.` }]),
  ...by('kev', [{ id: 'kev-vellum', category: 'shared_history', segments: say`${'vellum'} told me not to say ‘spoon’. It’s all I can think about.` }]),
  ...by('hexa', [{ id: 'hexa-vellum', category: 'rivalry', segments: say`${'vellum'} put a heron in hers. A HERON. I’ve wasted centuries.` }]),
  ...by('pablo', [{ id: 'pablo-vellum', category: 'shared_history', segments: say`${'vellum'} gave me a heron. It judges me. My new muse!` }]),
  ...by('doris', [{ id: 'doris-vellum', category: 'respect', segments: say`${'vellum'} did my knees, love. They’re lovely, unless I say ‘stairs’.` }]),
  ...by('norman', [{ id: 'norman-tuesday', category: 'opinion', segments: say`${'tuesday'} wants to pull the moon down. Good. Who’s UP there?` }]),
  ...by('altitude', [{ id: 'altitude-tuesday', category: 'shared_history', segments: say`${'tuesday'} asked me how to land the moon. I said, ‘Gently.’` }]),
  ...by('teddy', [{ id: 'teddy-tuesday', category: 'shared_history', segments: say`${'tuesday'} gave me a whistle. It’s for if the moon falls on us.` }]),
  ...by('evelyn', [{ id: 'evelyn-tuesday', category: 'shared_history', segments: say`${'tuesday'} filled in my form. Under ‘Risks’, he’s put ‘Some’.` }]),
  ...by('flockhart', [
    { id: 'flockhart-wally', category: 'opinion', segments: say`${'wally'} tells it well. All four times.` },
  ]),

  ...by('doris', [
    { id: 'doris-wally', category: 'shared_history', segments: say`${'wally'}’s ever so proud of that hole, love.` },
  ]),

  ...by('kev', [
    { id: 'kev-wally', category: 'respect', segments: say`${'wally'} hit it first go. FIRST GO.` },
  ]),

  ...by('colin', [
    { id: 'colin-anthropomorph', category: 'opinion', segments: say`${'anthropomorph'} saluted me. All of it.` },
  ]),

  ...by('gloria', [
    { id: 'gloria-anthropomorph', category: 'opinion', segments: say`${'anthropomorph'} wants headshots. Which head?` },
  ]),

  ...by('driverGuy', [
    { id: 'driver-guy-anthropomorph', category: 'respect', segments: say`Draws ${'anthropomorph'} a tie. A nice one.` },
  ]),

  ...by('mariner', [
    { id: 'mariner-anita', category: 'opinion', segments: say`${'anita'} ASKED TO SEE MY FACE. NOBODY SEES IT.` },
  ]),

  ...by('brenda', [
    { id: 'brenda-anita', category: 'rivalry', segments: say`${'anita'}? Fourteen years? I’d have had him by tea.` },
  ]),

  ...by('vito', [
    { id: 'vito-anita', category: 'reputation', segments: say`${'anita'} asked after a friend. Which friend.` },
  ]),

  ...by('una', [
    { id: 'una-queen', category: 'respect', segments: say`${'queen'} let me hold a bee. It held me back.` },
  ]),

  ...by('hexa', [
    { id: 'hexa-queen', category: 'opinion', segments: say`${'queen'} gave up a galaxy. For jam!` },
  ]),

  ...by('tiny', [
    { id: 'tiny-queen', category: 'shared_history', segments: say`${'queen'} gave me honey. I cried a bit.` },
  ]),
  ...by('flockhart', [{ id: 'flockhart-anita', category: 'respect', segments: say`${'anita'} never loses a man. She’s yet to find one.` }]),
];
