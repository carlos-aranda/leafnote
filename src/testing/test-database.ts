import { DatabaseSync } from 'node:sqlite';

import type { Database } from '@/db/database';

export type TestDatabase = Database & { close: () => void };

/** Runs the data layer's SQL on Node's built-in SQLite. Pass a file path to test reopening. */
export function openTestDatabase(path = ':memory:'): TestDatabase {
  const sqlite = new DatabaseSync(path);
  return {
    execAsync: async (sql) => sqlite.exec(sql),
    runAsync: async (sql, params) => sqlite.prepare(sql).run(...params),
    getFirstAsync: async (sql, params) => sqlite.prepare(sql).get(...params) ?? null,
    getAllAsync: async (sql, params) => sqlite.prepare(sql).all(...params),
    withTransactionAsync: async (task) => {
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
}
