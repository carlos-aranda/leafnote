import { notifyDatabaseChange } from './changes';
import type { Database } from './database';

export type EntryType = 'watering';

export type JournalEntry = {
  id: string;
  plantId: string;
  type: EntryType;
  occurredAt: number;
  utcOffsetMinutes: number;
  note: string | null;
};

type NewWatering = { id: string; plantId: string; occurredAt: Date; note?: string };

/** Create `id` once per form, so that retrying a save cannot log the watering twice. */
export async function logWatering(db: Database, watering: NewWatering) {
  const now = Date.now();
  await db.runAsync(
    `INSERT INTO journal_entries
       (id, plant_id, type, occurred_at, utc_offset_minutes, note, created_at, updated_at)
     VALUES (?, ?, 'watering', ?, ?, ?, ?, ?)
     ON CONFLICT (id) DO NOTHING`,
    [
      watering.id,
      watering.plantId,
      watering.occurredAt.getTime(),
      // JavaScript reports minutes behind UTC. Stored as minutes ahead, so UTC+2 is 120.
      -watering.occurredAt.getTimezoneOffset(),
      watering.note?.trim() || null,
      now,
      now,
    ],
  );
  notifyDatabaseChange();
}

/** Newest care first, by when it happened rather than when it was entered. */
export async function listEntries(db: Database, plantId: string): Promise<JournalEntry[]> {
  return db.getAllAsync<JournalEntry>(
    `SELECT id, plant_id AS plantId, type, occurred_at AS occurredAt,
            utc_offset_minutes AS utcOffsetMinutes, note
     FROM journal_entries
     WHERE plant_id = ?
     ORDER BY occurred_at DESC, created_at DESC, id DESC`,
    [plantId],
  );
}
