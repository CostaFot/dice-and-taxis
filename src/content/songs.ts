import type { DriverId, SongId } from '../game/types.ts';

interface Song {
  id: SongId;
  /** What's in the bubble while they're at it. There aren't any words, so it's this. */
  says: string;
  /** The same for the whole song, once you've got there. */
  whole: string;
}

interface Songs {
  alone: Song;
  duet: Song;
  /** What they sometimes say instead of their `farewell`, on a day when there's no song. */
  bye: string;
}

/** What the singers sing, and what it looks like written down. How it goes is in `src/sound/singing.ts`. */
export const SONGS: Partial<Record<DriverId, Songs>> = {
  lyra: {
    alone: { id: 'lyraAlone', says: 'Laaa, la, laaa… Three, four. Laaa!', whole: 'Laaa, la, laaa… Don’t go yet. There’s a second half! Laaa, laaa!' },
    duet: { id: 'lyraDuet', says: 'Laaa, la, laaa… That’s Viola singing along, on the radio!', whole: 'Laaa, la, laaa… That’s Viola on the radio. She knows all of it! Laaa!' },
    bye: 'La, laaa. That’s how I say goodbye. Hello’s the same, but a bit higher.',
  },
  viola: {
    alone: { id: 'violaAlone', says: 'La la LAAA! I’ve stopped. I’ve started again! LAAA!', whole: 'La la LAAA! Stay there! Nobody leaves until I’ve bowed. LAAA!' },
    duet: { id: 'violaDuet', says: 'La la LAAA! That’s Lyra on the radio. Sing UP, Lyra!', whole: 'La la LAAA! Lyra’s on the radio. She’s doing the quiet bits. LAAA!' },
    bye: 'Off you go! La LAAA! No, slower. I’ve written music for this.',
  },
};
