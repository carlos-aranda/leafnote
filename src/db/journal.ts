import type { EntryType, JournalEntry } from '@/model/journal';

import { notifyDatabaseChange } from './changes';
import type { Database, Row } from './database';
import { number, text } from './row';

export type NewEntry = { id: string; plantId: string; entryType:EntryType; occurredAt: Date; note?: string };

/** Create `id` once per form, so that retrying a save cannot log the watering twice. */
export async function addEntry(db: Database, newEntry: NewEntry) {
  const now = Date.now();
  await db.runAsync(
    `INSERT INTO journal_entries
       (id, plant_id, type, occurred_at, utc_offset_minutes, note, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (id) DO NOTHING`,
    [
      newEntry.id,
      newEntry.plantId,
      newEntry.entryType,
      newEntry.occurredAt.getTime(),
      // JavaScript reports minutes behind UTC. Stored as minutes ahead, so UTC+2 is 120.
      -newEntry.occurredAt.getTimezoneOffset(),
      newEntry.note?.trim() || null,
      now,
      now,
    ],
  );
  notifyDatabaseChange();
}

/** Newest care first, by when it happened rather than when it was entered. */
export async function listEntries(db: Database, plantId: string): Promise<JournalEntry[]> {
  const rows = await db.getAllAsync(
    `SELECT id, plant_id, type, occurred_at, utc_offset_minutes, note
     FROM journal_entries
     WHERE plant_id = ?
     ORDER BY occurred_at DESC, created_at DESC, id DESC`,
    [plantId],
  );
  return rows.map(toEntry);
}

function toEntry(row: Row): JournalEntry {
  return {
    id: text(row, 'id'),
    plantId: text(row, 'plant_id'),
    entryType: toEntryType(text(row, 'type')),
    occurredAt: number(row, 'occurred_at'),
    utcOffsetMinutes: number(row, 'utc_offset_minutes'),
    note: row.note === null ? null : text(row, 'note'),
  };
}

function toEntryType(saved: string): EntryType {
 
  switch (saved) {
    case 'watering':
      return saved;
    case 'repotting':
      return saved;
    default:
      throw new Error(`Unknown kind of journal entry: "${saved}".`);
  }
}
