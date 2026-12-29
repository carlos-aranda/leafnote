import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import * as plantList from '@/features/plants/plant-list';
import { openApp } from '@/testing/app';
import * as testDatabase from '@/testing/test-database';

beforeEach(() => jest.spyOn(console, 'error').mockImplementation(() => {}));
afterEach(() => jest.restoreAllMocks());

const tryAgain = () => fireEvent.press(screen.getByRole('button', { name: 'Try again' }));

test('a crash in a screen does not blame the database', async () => {
  const list = jest.spyOn(plantList, 'PlantList').mockImplementation(() => {
    throw new Error('bug in a screen');
  });
  await openApp();

  expect(await screen.findByText('Something went wrong')).toBeTruthy();
  expect(screen.queryByText('LeafNote could not open your journal')).toBeNull();

  list.mockRestore();
  await tryAgain();
  expect(await screen.findByText('No plants yet')).toBeTruthy();
});

test('a database that does not open says the journal is still there, and can be retried', async () => {
  jest.spyOn(testDatabase, 'openTestDatabase').mockReturnValueOnce({
    ...testDatabase.openTestDatabase(),
    execAsync: async () => {
      throw new Error('disk full');
    },
  });
  await renderRouter('./src/app', { initialUrl: '/' });
  expect(await screen.findByText('LeafNote could not open your journal')).toBeTruthy();

  await tryAgain();
  expect(await screen.findByText('No plants yet')).toBeTruthy();
});
