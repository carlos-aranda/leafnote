import { notifyDatabaseChange } from './changes';
import type { Database } from './database';

export type Plant = {
  id: string;
  name: string;
  /** Computed from the journal, so it is always consistent with it. Null if never watered. */
  lastWatering: { occurredAt: number; utcOffsetMinutes: number } | null;
};

type PlantRow = {
  id: string;
  name: string;
  occurred_at: number | null;
  utc_offset_minutes: number | null;
};

const SELECT_PLANTS = `
  SELECT plants.id, plants.name, watering.occurred_at, watering.utc_offset_minutes
  FROM plants
  LEFT JOIN journal_entries AS watering ON watering.id = (
    SELECT id FROM journal_entries
    WHERE plant_id = plants.id AND type = 'watering'
    ORDER BY occurred_at DESC, created_at DESC, id DESC
    LIMIT 1
  )`;

function toPlant(row: PlantRow): Plant {
  const { id, name, occurred_at: occurredAt, utc_offset_minutes: utcOffsetMinutes } = row;
  const watered = occurredAt !== null && utcOffsetMinutes !== null;
  return { id, name, lastWatering: watered ? { occurredAt, utcOffsetMinutes } : null };
}

/** Create `id` once per form, so that retrying a save cannot add the plant twice. */
export async function createPlant(db: Database, plant: { id: string; name: string }) {
  const now = Date.now();
  await db.runAsync(
    `INSERT INTO plants (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)
     ON CONFLICT (id) DO NOTHING`,
    [plant.id, plant.name.trim(), now, now],
  );
  notifyDatabaseChange();
}

export async function listPlants(db: Database): Promise<Plant[]> {
  const rows = await db.getAllAsync<PlantRow>(
    `${SELECT_PLANTS} ORDER BY plants.name COLLATE NOCASE, plants.created_at, plants.id`,
  );
  return rows.map(toPlant);
}

export async function getPlant(db: Database, id: string): Promise<Plant | null> {
  const row = await db.getFirstAsync<PlantRow>(`${SELECT_PLANTS} WHERE plants.id = ?`, [id]);
  return row ? toPlant(row) : null;
}
