/** A moment, plus how far the local clock was from UTC, so it keeps the day it was recorded on. */
export type LocalTime = {
  /** UTC milliseconds. */
  occurredAt: number;
  /** Minutes ahead of UTC, so UTC+2 is 120. */
  utcOffsetMinutes: number;
};

/** Every kind of entry, in the order the form lists them. */
export const entryTypes = ['watering', 'repotting'] as const;

/** One of the kinds above: 'watering' | 'repotting' | ... */
export type EntryType = (typeof entryTypes)[number];

/** Something that happened to a plant. */
export type JournalEntry = {
  id: string;
  plantId: string;
  entryType: EntryType;
  occurredAt: number;
  utcOffsetMinutes: number;
  note: string | null;
};
