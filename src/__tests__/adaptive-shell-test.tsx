import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter, testRouter } from 'expo-router/testing-library';
import { Alert, Dimensions } from 'react-native';

const PHONE = { width: 400, height: 800 };
const TABLET = { width: 1000, height: 700 };

async function resize(size: { width: number; height: number }) {
  const metrics = { ...size, scale: 2, fontScale: 1 };
  await act(async () => Dimensions.set({ window: metrics, screen: metrics }));
}

async function openApp(initialUrl: string) {
  await renderRouter('./src/app', { initialUrl });
}

const noteField = () => screen.getByLabelText('Note (optional)');

/** Runs the button the user would tap in the most recent alert. */
async function tapAlertButton(alert: jest.SpyInstance, text: string) {
  const buttons = alert.mock.lastCall?.[2] as { text: string; onPress?: () => void }[];
  await act(async () => buttons.find((button) => button.text === text)?.onPress?.());
}

let alert: jest.SpyInstance;

beforeEach(async () => {
  alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await resize(PHONE);
});

afterEach(() => alert.mockRestore());

test('a phone shows the collection, then a profile', async () => {
  await openApp('/');
  await fireEvent.press(screen.getByText('Placeholder plant 2'));

  expect(screen).toHavePathname('/plants/placeholder-2');
});

test('a wide window shows the collection beside the selected profile', async () => {
  await resize(TABLET);
  await openApp('/');
  expect(screen.getByText('Select a plant to see its journal.')).toBeTruthy();

  await fireEvent.press(screen.getByRole('button', { name: 'Placeholder plant 1' }));

  expect(screen).toHavePathname('/plants/placeholder-1');
  expect(screen.getByRole('button', { name: 'Placeholder plant 1', selected: true })).toBeTruthy();
  expect(screen.getByRole('header', { name: 'Placeholder plant 1' })).toBeTruthy();
});

test('resizing across the breakpoint keeps the plant and the typed note', async () => {
  await openApp('/plants/placeholder-1');
  await fireEvent.press(screen.getByRole('button', { name: 'Log watering' }));
  await fireEvent.changeText(noteField(), 'Bottom-watered');

  for (const size of [TABLET, PHONE, TABLET]) {
    await resize(size);
    expect(screen).toHavePathname('/plants/placeholder-1/water');
    expect(noteField().props.value).toBe('Bottom-watered');
    expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy();
  }
  expect(alert).not.toHaveBeenCalled();
});

test('choosing another plant replaces the profile instead of stacking it', async () => {
  await resize(TABLET);
  await openApp('/');
  await fireEvent.press(screen.getByRole('button', { name: 'Placeholder plant 1' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Placeholder plant 2' }));
  expect(screen).toHavePathname('/plants/placeholder-2');

  await testRouter.back();

  expect(screen).toHavePathname('/');
});

test('choosing another plant with an unsaved note asks first', async () => {
  await resize(TABLET);
  await openApp('/');
  await fireEvent.press(screen.getByRole('button', { name: 'Placeholder plant 1' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Log watering' }));
  await fireEvent.changeText(noteField(), 'Bottom-watered');

  await fireEvent.press(screen.getByRole('button', { name: 'Placeholder plant 2' }));
  expect(alert).toHaveBeenCalledTimes(1);
  expect(screen).toHavePathname('/plants/placeholder-1/water');
  expect(noteField().props.value).toBe('Bottom-watered');

  await tapAlertButton(alert, 'Discard');
  expect(screen).toHavePathname('/plants/placeholder-2');
});
