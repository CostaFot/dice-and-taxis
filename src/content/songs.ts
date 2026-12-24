import type { DriverId, SongId } from '../game/types.ts';

interface Song {
  id: SongId;
  /** What's in the bubble while they're at it. There aren't any words, so it's this. */
  says: string;
}

/** What the singers sing, and what it looks like written down. How it goes is in `src/sound/singing.ts`. */
export const SONGS: Partial<Record<DriverId, { alone: Song; duet: Song }>> = {
  lyra: {
    alone: { id: 'lyraAlone', says: 'Laaa, la, laaa… Three, four. Laaa!' },
    duet: { id: 'lyraDuet', says: 'Laaa, la, laaa… That’s Viola singing along, on the radio!' },
  },
  viola: {
    alone: { id: 'violaAlone', says: 'La la LAAA! I’ve stopped. I’ve started again! LAAA!' },
    duet: { id: 'violaDuet', says: 'La la LAAA! That’s Lyra on the radio. Sing UP, Lyra!' },
  },
};
