/** A moment, plus how far the local clock was from UTC, so it keeps the day it was recorded on. */
export type LocalTime = {
  /** UTC milliseconds. */
  occurredAt: number;
  /** Minutes ahead of UTC, so UTC+2 is 120. */
  utcOffsetMinutes: number;
};

/** The kinds of entry. More follow in later milestones: 'watering' | 'repotting' | ... */
export type EntryType = 'watering' | 'repotting';

/** Something that happened to a plant. */
export type JournalEntry = {
  id: string;
  plantId: string;
  entryType: EntryType;
  occurredAt: number;
  utcOffsetMinutes: number;
  note: string | null;
};
