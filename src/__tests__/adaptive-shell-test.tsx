import { fireEvent, screen } from '@testing-library/react-native';
import { testRouter } from 'expo-router/testing-library';

import { mockAlerts, openApp, PHONE, resize, TABLET } from '@/testing/app';

const plants = [
  { id: 'p1', name: 'Monstera' },
  { id: 'p2', name: 'Pothos' },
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

test('a phone shows the collection, then a profile', async () => {
  await openApp('/', plants);
  await press(/Pothos/);
  expect(screen).toHavePathname('/plants/p2');
});

test('a wide window shows the collection beside the selected profile', async () => {
  await resize(TABLET);
  await openApp('/', plants);
  expect(screen.getByText('Select a plant to see its journal.')).toBeTruthy();

  await press(/Monstera/);

  expect(screen).toHavePathname('/plants/p1');
  expect(screen.getByRole('button', { name: /Monstera/, selected: true })).toBeTruthy();
  expect(await screen.findByRole('header', { name: 'Monstera' })).toBeTruthy();
});

test('resizing across the breakpoint keeps the plant and the typed note', async () => {
  await openApp('/plants/p1', plants);
  await press('Log watering');
  await fireEvent.changeText(noteField(), 'Bottom-watered');

  for (const size of [TABLET, PHONE, TABLET]) {
    await resize(size);
    expect(screen).toHavePathname('/plants/p1/water');
    expect(noteField().props.value).toBe('Bottom-watered');
    expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy();
  }
  expect(alerts.alert).not.toHaveBeenCalled();
});

test('choosing another plant replaces the profile instead of stacking it', async () => {
  await resize(TABLET);
  await openApp('/', plants);
  await press(/Monstera/);
  await press(/Pothos/);
  expect(screen).toHavePathname('/plants/p2');

  await testRouter.back();

  expect(screen).toHavePathname('/');
});

test('choosing another plant with an unsaved note asks first', async () => {
  await resize(TABLET);
  await openApp('/', plants);
  await press(/Monstera/);
  await press('Log watering');
  await fireEvent.changeText(noteField(), 'Bottom-watered');

  await press(/Pothos/);
  expect(alerts.alert).toHaveBeenCalledTimes(1);
  expect(screen).toHavePathname('/plants/p1/water');
  expect(noteField().props.value).toBe('Bottom-watered');

  await alerts.tap('Discard');
  expect(screen).toHavePathname('/plants/p2');
});
