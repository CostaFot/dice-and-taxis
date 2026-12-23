import type { You } from '../game/types.ts';

/** One thing the player can choose about their picture, and what the app has to say about it. */
export interface Look {
  name: string;
  /** Leave it out where the joke would be on a person and not on a jumper. */
  remark?: string;
}

/** Everything on offer. Each id has a drawing in `src/art/You.tsx`. */
export const LOOKS: { readonly [Part in keyof You]: Readonly<Record<You[Part], Look>> } = {
  skin: {
    one: { name: 'Skin, 1 of 6' },
    two: { name: 'Skin, 2 of 6' },
    three: { name: 'Skin, 3 of 6' },
    four: { name: 'Skin, 4 of 6' },
    five: { name: 'Skin, 5 of 6' },
    six: { name: 'Skin, 6 of 6' },
  },
  hair: {
    crop: { name: 'Short', remark: 'Ready by nine.' },
    quiff: { name: 'Quiff', remark: 'This took forty minutes.' },
    curls: { name: 'Curls', remark: 'They do what they like.' },
    afro: { name: 'Afro', remark: 'Looks great from the back seat.' },
    locs: { name: 'Locs', remark: 'Ten years’ work, and it shows.' },
    bob: { name: 'Bob', remark: 'Cut with a ruler.' },
    long: { name: 'Long', remark: 'It’s been shut in one door already.' },
    bun: { name: 'Bun', remark: 'There’s a pencil in there somewhere.' },
    bunches: { name: 'Bunches', remark: 'One’s always higher.' },
    mohawk: { name: 'Mohawk', remark: 'Please check the headroom.' },
    combover: { name: 'Combover', remark: 'Best to keep the windows shut.' },
    bald: { name: 'Bald', remark: 'One less thing to be late for.' },
    scarf: { name: 'Headscarf', remark: 'Goes with the outfit. So far, so good.' },
    turban: { name: 'Turban', remark: 'Perfect first time.' },
    bobble: { name: 'Bobble hat', remark: 'Indoors as well, then.' },
  },
  colour: {
    black: { name: 'Black' },
    brown: { name: 'Brown' },
    chestnut: { name: 'Chestnut' },
    ginger: { name: 'Ginger' },
    blonde: { name: 'Blonde' },
    grey: { name: 'Grey' },
    pink: { name: 'Pink' },
    blue: { name: 'Blue' },
  },
  beard: {
    none: { name: 'No beard', remark: 'Nothing to declare.' },
    stubble: { name: 'Stubble', remark: 'Since Tuesday.' },
    moustache: { name: 'Moustache', remark: 'It gets there before you do.' },
    goatee: { name: 'Goatee', remark: 'You own a bass guitar.' },
    beard: { name: 'Beard', remark: 'There’s a crumb in it. Nobody will say.' },
    wizard: { name: 'Long beard', remark: 'Mind the car door.' },
  },
  extra: {
    none: { name: 'Nothing else', remark: 'Just the face, then.' },
    round: { name: 'Round glasses', remark: 'You’ll see the geese coming.' },
    square: { name: 'Square glasses', remark: 'People will ask you about printers.' },
    monocle: { name: 'Monocle', remark: 'Glasses were twice the price.' },
    hoops: { name: 'Hoop earrings', remark: 'You can hear the corners.' },
    freckles: { name: 'Freckles', remark: 'We’ve counted them. It’s a condition of travel.' },
  },
  clothes: {
    suit: { name: 'Suit', remark: 'For the interview. And the court. And the duel.' },
    hoodie: { name: 'Hoodie', remark: 'Hood down for the photo, thank you.' },
    jumper: { name: 'Jumper', remark: 'Your aunt knitted it. One arm’s longer.' },
    gown: { name: 'Dressing gown', remark: 'It’s got pockets. It counts.' },
    hivis: { name: 'High-vis', remark: 'Nobody ever stops a person in high-vis.' },
    dinner: { name: 'Bow tie', remark: 'It’s rented. Keep it away from soup.' },
    stripes: { name: 'Stripes', remark: 'You’ve never been on a boat.' },
    holiday: { name: 'Holiday shirt', remark: 'You aren’t on holiday.' },
    football: { name: 'Football shirt', remark: 'Somebody’s going to ask you the score.' },
    pearls: { name: 'Pearls', remark: 'A bit much for the dentist.' },
  },
};
