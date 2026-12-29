import type { Row } from './database';

/** Reads a text column. Throws if the query did not return it, for example after a typo. */
export function text(row: Row, column: string): string {
  const value = row[column];
  if (typeof value !== 'string') throw unexpected(column, 'text', value);
  return value;
}

/** Reads a number column. Throws if the query did not return it. */
export function number(row: Row, column: string): number {
  const value = row[column];
  if (typeof value !== 'number') throw unexpected(column, 'a number', value);
  return value;
}

function unexpected(column: string, expected: string, value: unknown) {
  const found = value === null ? 'null' : typeof value;
  return new Error(`Column "${column}" should be ${expected}, but it is ${found}.`);
}
