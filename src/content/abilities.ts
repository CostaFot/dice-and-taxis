import type { Ability, AbilityId } from '../game/types.ts';

const list: Ability[] = [
  {
    id: 'sobStory',
    name: 'Sob story',
    blurb: 'Your next offer is much likelier to be accepted.',
    does: 'A likelier yes',
    cooldown: 30,
    usedIn: 'booking',
  },
  {
    id: 'check',
    name: 'Background check',
    short: 'Check',
    blurb: 'Shows what the chosen driver is hiding. You remember it for good.',
    does: 'What they hide',
    cooldown: 14,
    usedIn: 'booking',
    needsDriver: true,
  },
  {
    id: 'voucher',
    name: 'Voucher',
    blurb: 'Takes a third off the chosen driver’s price.',
    does: 'A third off',
    cooldown: 45,
    usedIn: 'booking',
    needsDriver: true,
  },
  {
    id: 'airplane',
    name: 'Airplane mode',
    short: 'Airplane',
    blurb: 'Stops the clock for 10 seconds while you choose.',
    does: 'Stops the clock',
    cooldown: 60,
    usedIn: 'booking',
  },
  {
    id: 'backseat',
    name: 'Backseat driver',
    blurb: 'Shout directions. Rolls the dice again.',
    does: 'Roll them again',
    cooldown: 40,
    usedIn: 'encounter',
  },
];

export const ABILITIES = Object.fromEntries(list.map((ability) => [ability.id, ability])) as Record<AbilityId, Ability>;
