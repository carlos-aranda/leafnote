import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { onDatabaseChange } from '@/db/changes';
import { addEntry, listEntries, type NewEntry } from '@/db/journal';
import { migrate, SCHEMA_VERSION } from '@/db/migrations';
import { createPlant, getPlant, listPlants } from '@/db/plants';
import { entryTypes } from '@/model/journal';
import { openTestDatabase, type TestDatabase } from '@/testing/test-database';

const monday = new Date('2026-12-14T09:00:00Z');
const tuesday = new Date('2026-12-15T09:00:00Z');
const friday = new Date('2026-12-18T09:00:00Z');

const version = async (db: TestDatabase) =>
  (await db.getFirstAsync('PRAGMA user_version', []))?.user_version;

/** A watering of plant 'a'. Change a field with `{ ...watering('w1', monday), note: 'Hi' }`. */
const watering = (id: string, occurredAt: Date): NewEntry => ({
  id,
  plantId: 'a',
  entryType: 'watering',
  occurredAt,
});

describe('plants and journal', () => {
  let db: TestDatabase;

  beforeEach(async () => {
    db = openTestDatabase();
    await migrate(db);
    await createPlant(db, { id: 'a', name: ' Monstera ' });
    await createPlant(db, { id: 'b', name: 'Monstera' });
  });

  afterEach(() => db.close());

  describe('plants', () => {
    test('plants with the same name stay separate', async () => {
      await addEntry(db, watering('w1', monday));

      expect(await getPlant(db, 'a')).toEqual({
        id: 'a',
        name: 'Monstera',
        lastWatering: {
          occurredAt: monday.getTime(),
          utcOffsetMinutes: 0 - monday.getTimezoneOffset(),
        },
      });
      expect(await getPlant(db, 'b')).toEqual({ id: 'b', name: 'Monstera', lastWatering: null });
      expect(await listEntries(db, 'b')).toEqual([]);
    });
  });

  describe('journal entries', () => {
    test('retrying a save does not create duplicates', async () => {
      const entry = { ...watering('w1', monday), note: ' Bottom-watered ' };
      await addEntry(db, entry);
      await addEntry(db, entry);
      await createPlant(db, { id: 'a', name: 'Monstera' });

      expect((await listEntries(db, 'a')).map(({ note }) => note)).toEqual(['Bottom-watered']);
      expect(await listPlants(db)).toHaveLength(2);
    });

    test('a blank note is stored as no note', async () => {
      await addEntry(db, { ...watering('w1', monday), note: '  ' });
      expect((await listEntries(db, 'a'))[0].note).toBeNull();
    });

    test('the journal shows the newest entry first, whatever order they were entered in', async () => {
      await addEntry(db, watering('w1', monday));
      await addEntry(db, watering('w2', friday));
      await addEntry(db, watering('w3', tuesday));

      expect((await listEntries(db, 'a')).map(({ id }) => id)).toEqual(['w2', 'w3', 'w1']);
    });

    test.each(entryTypes)('a %s entry is read back as the same type', async (entryType) => {
      await addEntry(db, { ...watering('e1', monday), entryType });

      const [entry] = await listEntries(db, 'a');
      expect(entry.entryType).toBe(entryType);
    });

    test('an entry of an unknown kind is reported instead of shown as something else', async () => {
      await db.runAsync(
        `INSERT INTO journal_entries
           (id, plant_id, type, occurred_at, utc_offset_minutes, created_at, updated_at)
         VALUES ('x', 'a', 'dancing', 0, 0, 0, 0)`,
        [],
      );
      await expect(listEntries(db, 'a')).rejects.toThrow(/Unknown kind.*dancing/);
    });

    test('invalid writes fail and are not announced', async () => {
      const listener = jest.fn();
      const unsubscribe = onDatabaseChange(listener);

      await expect(createPlant(db, { id: 'c', name: '  ' })).rejects.toThrow(/CHECK/);
      await expect(
        addEntry(db, { ...watering('w1', monday), plantId: 'missing' }),
      ).rejects.toThrow(/FOREIGN KEY/);
      expect(listener).not.toHaveBeenCalled();

      await createPlant(db, { id: 'c', name: 'Pothos' });
      expect(listener).toHaveBeenCalledTimes(1);
      unsubscribe();
    });
  });

  describe('last watering', () => {
    test('the latest watering is the one that happened last, not the one entered last', async () => {
      await addEntry(db, watering('w1', friday));
      await addEntry(db, watering('w2', monday));

      const [plant] = await listPlants(db);
      expect(plant.lastWatering?.occurredAt).toBe(friday.getTime());
    });

    test('adding a repotting entry won\'t change last watering entry', async()=>{
      await addEntry(db, watering('w1', monday));
      await addEntry(db,{id:'12', plantId:'a', entryType:'repotting', occurredAt: tuesday});
      const [plant] = await listPlants(db);
      expect(plant.lastWatering?.occurredAt).toBe(monday.getTime());
    });
  });

});

describe('migrations', () => {
  let directory: string;
  let file: string;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'leafnote-test-'));
    file = join(directory, 'test.db');
  });

  afterEach(() => rmSync(directory, { recursive: true }));

  test('data survives closing and reopening the database', async () => {
    const first = openTestDatabase(file);
    await migrate(first);
    await createPlant(first, { id: 'a', name: 'Monstera' });
    await addEntry(first, watering('w1', monday));
    first.close();

    const second = openTestDatabase(file);
    await migrate(second);
    expect(await version(second)).toBe(SCHEMA_VERSION);
    expect((await getPlant(second, 'a'))?.lastWatering?.occurredAt).toBe(monday.getTime());
    second.close();
  });

  test('a failed step rolls back and can be retried', async () => {
    const db = openTestDatabase(file);
    const good = 'CREATE TABLE one (id INTEGER)';

    await expect(migrate(db, [good, 'CREATE TABLE two (id INTEGER); nonsense'])).rejects.toThrow();
    expect(await version(db)).toBe(1);

    await migrate(db, [good, 'CREATE TABLE two (id INTEGER)']);
    expect(await version(db)).toBe(2);
    db.close();
  });

  test('a database from a newer app version is refused', async () => {
    const db = openTestDatabase(file);
    await db.execAsync(`PRAGMA user_version = ${SCHEMA_VERSION + 1}`);
    await expect(migrate(db)).rejects.toThrow(/newer/);
    db.close();
  });
});
