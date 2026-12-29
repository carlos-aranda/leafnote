import { fireEvent, screen, within } from '@testing-library/react-native';
import Storage from 'expo-sqlite/kv-store';
import { Appearance } from 'react-native';

import { applySavedTheme } from '@/features/settings/use-theme-choice';
import { openApp } from '@/testing/app';

const setColorScheme = jest.spyOn(Appearance, 'setColorScheme').mockImplementation(() => {});
const option = async (name: string) =>
  within(await screen.findByLabelText('Theme')).getByRole('radio', { name });

beforeEach(() => setColorScheme.mockClear());

test('the bottom menu switches between the plants and Settings', async () => {
  await openApp();
  await fireEvent.press(await screen.findByLabelText(/Settings/));
  expect(screen).toHavePathname('/settings');
  await fireEvent.press(await screen.findByLabelText(/Plants/));
  expect(screen).toHavePathname('/');
});

test('a chosen theme applies at once and again at the next start', async () => {
  await openApp('/settings');
  expect(await option('Automatic')).toBeChecked();

  await fireEvent.press(await option('Dark'));
  expect(await option('Dark')).toBeChecked();
  expect(await option('Automatic')).not.toBeChecked();
  expect(setColorScheme).toHaveBeenLastCalledWith('dark');

  setColorScheme.mockClear();
  applySavedTheme();
  expect(setColorScheme).toHaveBeenLastCalledWith('dark');

  await fireEvent.press(await option('Automatic'));
  expect(setColorScheme).toHaveBeenLastCalledWith('auto');
});

test('a theme that cannot be read or saved does not stop the app', async () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  jest.spyOn(Storage, 'getItemSync').mockImplementationOnce(() => {
    throw new Error('disk failure');
  });
  applySavedTheme();
  expect(setColorScheme).toHaveBeenLastCalledWith('auto');

  await openApp('/settings');
  jest.spyOn(Storage, 'setItemSync').mockImplementationOnce(() => {
    throw new Error('disk full');
  });
  await fireEvent.press(await option('Light'));
  expect(setColorScheme).toHaveBeenLastCalledWith('light');
  expect(warn).toHaveBeenCalledTimes(2);
  warn.mockRestore();
});

test('Settings says where the journal is stored', async () => {
  await openApp('/settings');
  expect(await screen.findByText(/saved on this device only/)).toBeTruthy();
});
