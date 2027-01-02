import { cleanup, fireEvent, screen } from '@testing-library/react-native';
import { testRouter } from 'expo-router/testing-library';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { listEntries } from '@/db/journal';
import { listPlants } from '@/db/plants';
import { mockAlerts, openApp } from '@/testing/app';

const plants = [
  { id: 'p1', name: 'Monstera' },
  { id: 'p2', name: 'Monstera' },
];

const press = async (name: RegExp | string) =>
  fireEvent.press(await screen.findByRole('button', { name }));
const noteField = () => screen.getByLabelText('Note (optional)');

let alerts: ReturnType<typeof mockAlerts>;

beforeEach(() => {
  alerts = mockAlerts();
});

afterEach(() => jest.restoreAllMocks());

test('AC-02: a quick watering is still there after reopening, for that plant only', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'leafnote-test-'));
  const path = join(directory, 'test.db');

  await openApp('/plants/p1', plants, path);
  expect(await screen.findByText('No entries yet')).toBeTruthy();
  await press('Add entry');
  await press('Save: Watering');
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
  await press('Add entry');
  await fireEvent.changeText(noteField(), 'Bottom-watered');
  await press('Save: Watering');

  expect(await screen.findByText('Bottom-watered')).toBeTruthy();
  expect(alerts.alert).not.toHaveBeenCalled();
  await testRouter.back();
  expect(screen).toHavePathname('/');
});

test('a failed save keeps the note, logs nothing, and can be retried', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  const db = await openApp('/plants/p1', plants);
  await press('Add entry');
  await fireEvent.changeText(noteField(), 'Bottom-watered');
  jest.spyOn(db, 'runAsync').mockRejectedValueOnce(new Error('disk full'));

  await press('Save: Watering');
  expect(await screen.findByRole('alert')).toBeTruthy();
  expect(noteField().props.value).toBe('Bottom-watered');
  expect(await listEntries(db, 'p1')).toEqual([]);

  await press('Try again');
  expect(await screen.findByText('Bottom-watered')).toBeTruthy();
  expect(await listEntries(db, 'p1')).toHaveLength(1);
});

test('the list already shows a new watering when you go back to it', async () => {
  await openApp('/', [plants[0]]);
  await press(/No watering logged/);
  await press('Add entry');
  await press('Save: Watering');
  await screen.findByText('Watering');
  await testRouter.back();

  expect(screen).toHavePathname('/');
  expect(await screen.findByRole('button', { name: /Last watered/ })).toBeTruthy();
});

test('the chosen type is the one that is saved', async () => {
  const db = await openApp('/plants/p1', plants);
  await press('Add entry');
  await press(/Type of entry/);
  await fireEvent.press(await screen.findByRole('radio', { name: 'Repotting' }));
  await press('Save: Repotting');

  const [entry] = await listEntries(db, 'p1');
  expect(entry.entryType).toBe('repotting');
});

describe('choosing when it happened', () => {
  const chosen = '2026-12-15T09:30:00';
  const chooseDate = async () => {
    await press(/When/);
    await fireEvent.changeText(screen.getByLabelText('date'), chosen);
    await fireEvent.changeText(screen.getByLabelText('time'), chosen);
  };

  test('an entry can be logged for an earlier day', async () => {
    const db = await openApp('/plants/p1', plants);
    await press('Add entry');
    await chooseDate();
    await press('Save: Watering');

    const [entry] = await listEntries(db, 'p1');
    expect(entry.occurredAt).toBe(new Date(chosen).getTime());
    expect(alerts.alert).not.toHaveBeenCalled();
  });

  test('leaving after choosing a date asks first', async () => {
    await openApp('/plants/p1', plants);
    await press('Add entry');
    await chooseDate();
    await testRouter.back();

    expect(alerts.alert).toHaveBeenCalled();
    expect(screen).toHavePathname('/plants/p1/add-entry');
  });
});
