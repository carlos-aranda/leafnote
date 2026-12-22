import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

import type { Database } from '@/db/database';

export type TestDatabase = Database & { close: () => void };

/** Runs the data layer's SQL on Node's built-in SQLite. Pass a file path to test reopening. */
export function openTestDatabase(path = ':memory:'): TestDatabase {
  const sqlite = new DatabaseSync(path);
  const db = {
    execAsync: async (sql: string) => sqlite.exec(sql),
    runAsync: async (sql: string, params: SQLInputValue[] = []) => {
      const { changes, lastInsertRowid } = sqlite.prepare(sql).run(...params);
      return { changes: Number(changes), lastInsertRowId: Number(lastInsertRowid) };
    },
    getFirstAsync: async (sql: string, params: SQLInputValue[] = []) =>
      sqlite.prepare(sql).get(...params) ?? null,
    getAllAsync: async (sql: string, params: SQLInputValue[] = []) =>
      sqlite.prepare(sql).all(...params),
    withTransactionAsync: async (task: () => Promise<void>) => {
      sqlite.exec('BEGIN');
      try {
        await task();
        sqlite.exec('COMMIT');
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
    close: () => sqlite.close(),
  };
  return db as unknown as TestDatabase;
}
