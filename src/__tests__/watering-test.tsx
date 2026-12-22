import { cleanup, fireEvent, screen } from '@testing-library/react-native';
import { testRouter } from 'expo-router/testing-library';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { listEntries } from '@/db/journal';
import { listPlants } from '@/db/plants';
import { describeLastWatering, formatEntryTime } from '@/features/journal/format-time';
import { mockAlerts, openApp, PHONE, resize, TABLET } from '@/testing/app';

const plants = [
  { id: 'p1', name: 'Monstera' },
  { id: 'p2', name: 'Monstera' },
];

const press = async (name: RegExp | string) =>
  fireEvent.press(await screen.findByRole('button', { name }));
const noteField = () => screen.getByLabelText('Note (optional)');

let alerts: ReturnType<typeof mockAlerts>;

beforeEach(async () => {
  alerts = mockAlerts();
  await resize(PHONE);
});

afterEach(() => jest.restoreAllMocks());

test('AC-02: a quick watering is still there after reopening, for that plant only', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'leafnote-test-'));
  const path = join(directory, 'test.db');

  await openApp('/plants/p1', plants, path);
  expect(await screen.findByText('No entries yet')).toBeTruthy();
  await press('Log watering');
  await press('Save');
  expect(await screen.findByText('Watering')).toBeTruthy();
  expect(screen).toHavePathname('/plants/p1');
  await cleanup();

  const db = await openApp('/', [], path);
  expect(await screen.findAllByRole('button', { name: /Last watered/ })).toHaveLength(1);
  expect(screen.getAllByRole('button', { name: /No watering logged/ })).toHaveLength(1);
  const saved = await listPlants(db);
  expect(saved.find((plant) => plant.id === 'p1')?.lastWatering).not.toBeNull();
  expect(saved.find((plant) => plant.id === 'p2')?.lastWatering).toBeNull();
  await cleanup();
  rmSync(directory, { recursive: true });
});

test('a note is saved without asking to discard it, and Back returns to the list', async () => {
  await openApp('/', [plants[0]]);
  await press(/Monstera/);
  await press('Log watering');
  await fireEvent.changeText(noteField(), 'Bottom-watered');
  await press('Save');

  expect(await screen.findByText('Bottom-watered')).toBeTruthy();
  expect(alerts.alert).not.toHaveBeenCalled();
  await testRouter.back();
  expect(screen).toHavePathname('/');
});

test('a failed save keeps the note, logs nothing, and can be retried', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  const db = await openApp('/plants/p1', plants);
  await press('Log watering');
  await fireEvent.changeText(noteField(), 'Bottom-watered');
  jest.spyOn(db, 'runAsync').mockRejectedValueOnce(new Error('disk full'));

  await press('Save');
  expect(await screen.findByRole('alert')).toBeTruthy();
  expect(noteField().props.value).toBe('Bottom-watered');
  expect(await listEntries(db, 'p1')).toEqual([]);

  await press('Try again');
  expect(await screen.findByText('Bottom-watered')).toBeTruthy();
  expect(await listEntries(db, 'p1')).toHaveLength(1);
});

test('in a wide window the collection updates as soon as a watering is saved', async () => {
  await resize(TABLET);
  await openApp('/', [plants[0]]);
  await press(/No watering logged/);
  await press('Log watering');
  await press('Save');

  expect(await screen.findByRole('button', { name: /Last watered/ })).toBeTruthy();
  expect(screen).toHavePathname('/plants/p1');
});

test('times show the clock where the watering was recorded', () => {
  // 03:00 UTC on the 19th was still the evening of the 18th at UTC-6.
  const time = { occurredAt: Date.parse('2026-12-19T03:00:00Z'), utcOffsetMinutes: -360 };
  expect(describeLastWatering(time, 'en-US')).toBe('Last watered Dec 18, 2026');
  expect(formatEntryTime(time, 'en-US')).toMatch(/^Fri, Dec 18, 2026.*9:00\sPM$/);
  expect(describeLastWatering(null)).toBe('No watering logged');
});
