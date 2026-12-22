import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { testRouter } from 'expo-router/testing-library';

import { listPlants } from '@/db/plants';
import { describeLastWatering } from '@/features/plants/last-watering';
import { mockAlerts, openApp, PHONE, resize, TABLET } from '@/testing/app';

const press = async (name: RegExp | string) =>
  fireEvent.press(await screen.findByRole('button', { name }));
const nameField = () => screen.getByLabelText('Name');

let alerts: ReturnType<typeof mockAlerts>;

beforeEach(async () => {
  alerts = mockAlerts();
  await resize(PHONE);
});

afterEach(() => jest.restoreAllMocks());

test('AC-01: two plants with the same name open independently', async () => {
  const db = await openApp();
  expect(await screen.findByText('No plants yet')).toBeTruthy();

  for (let count = 0; count < 2; count++) {
    await press('Add plant');
    await fireEvent.changeText(nameField(), 'Monstera');
    await press('Save');
    expect(await screen.findByRole('header', { name: 'Monstera' })).toBeTruthy();
    expect(screen.getByText('No watering logged')).toBeTruthy();
    await testRouter.back();
    expect(screen).toHavePathname('/');
  }

  const saved = await listPlants(db);
  expect(saved.map((plant) => plant.name)).toEqual(['Monstera', 'Monstera']);

  const cards = await screen.findAllByRole('button', { name: /Monstera/ });
  expect(cards).toHaveLength(2);
  for (const [index, card] of cards.entries()) {
    await fireEvent.press(card);
    expect(screen).toHavePathname(`/plants/${saved[index].id}`);
    await testRouter.back();
  }
  expect(alerts.alert).not.toHaveBeenCalled();
});

test('a plant needs a name', async () => {
  await openApp('/plants/new');
  await screen.findByLabelText('Name');
  await fireEvent.changeText(nameField(), '   ');
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
});

test('a failed save keeps the name and can be retried', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  const db = await openApp('/plants/new');
  await screen.findByLabelText('Name');
  jest.spyOn(db, 'runAsync').mockRejectedValueOnce(new Error('disk full'));

  await fireEvent.changeText(nameField(), 'Monstera');
  await press('Save');
  expect(await screen.findByRole('alert')).toBeTruthy();
  expect(nameField().props.value).toBe('Monstera');
  expect(await listPlants(db)).toEqual([]);

  await press('Try again');
  expect(await screen.findByRole('header', { name: 'Monstera' })).toBeTruthy();
  expect(await listPlants(db)).toHaveLength(1);
});

test('leaving with an unsaved name asks first', async () => {
  await openApp();
  await press('Add plant');
  await fireEvent.changeText(nameField(), 'Monstera');
  await testRouter.back();

  expect(screen).toHavePathname('/plants/new');
  await alerts.tap('Discard');
  expect(screen).toHavePathname('/');
});

test('in a wide window the new plant appears selected in the collection', async () => {
  await resize(TABLET);
  await openApp();
  await press('Add plant');
  await fireEvent.changeText(nameField(), 'Monstera');
  // The pane stays visible. Tapping its button again must not discard the form.
  await press('Add plant');
  expect(nameField().props.value).toBe('Monstera');

  await press('Save');
  await waitFor(() =>
    expect(screen.getByRole('button', { name: /Monstera/, selected: true })).toBeTruthy(),
  );
});

test('an unknown plant says so', async () => {
  await openApp('/plants/missing');
  expect(await screen.findByText('This plant does not exist')).toBeTruthy();
});

test('the last watering shows the day it was recorded on', () => {
  // 03:00 UTC on the 19th was still the evening of the 18th at UTC-6.
  const occurredAt = Date.parse('2026-12-19T03:00:00Z');
  expect(describeLastWatering({ occurredAt, utcOffsetMinutes: -360 }, 'en-US')).toBe(
    'Last watered Dec 18, 2026',
  );
  expect(describeLastWatering(null)).toBe('No watering logged');
});
