import type { Database } from './database';
import { number } from './row';

/**
 * Each entry upgrades the schema by one version. Entries that have shipped must never change: add
 * a new one instead, so existing journals upgrade in place.
 */
const migrations = [
  `
  CREATE TABLE plants (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL CHECK (length(trim(name)) > 0),
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  ) STRICT;

  -- Times are UTC milliseconds. The offset keeps the local day the care was recorded on.
  CREATE TABLE journal_entries (
    id TEXT PRIMARY KEY NOT NULL,
    plant_id TEXT NOT NULL REFERENCES plants (id) ON DELETE RESTRICT,
    type TEXT NOT NULL,
    occurred_at INTEGER NOT NULL,
    utc_offset_minutes INTEGER NOT NULL,
    note TEXT,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  ) STRICT;

  CREATE INDEX journal_entries_by_plant ON journal_entries (plant_id, occurred_at);
  `,
];

export const SCHEMA_VERSION = migrations.length;

/** Prepares a newly opened connection. Throws without changing data if it cannot upgrade. */
export async function migrate(db: Database, steps: readonly string[] = migrations) {
  // Both settings are ignored inside a transaction, so they come first.
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

  const row = await db.getFirstAsync('PRAGMA user_version', []);
  const current = row ? number(row, 'user_version') : 0;
  if (current > steps.length) {
    throw new Error(`Database version ${current} is newer than this app supports.`);
  }

  for (let version = current; version < steps.length; version++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(steps[version]);
      await db.execAsync(`PRAGMA user_version = ${version + 1}`);
    });
  }
}
