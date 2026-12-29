import { fireEvent, render, screen } from '@testing-library/react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { Text } from 'react-native';

import { DatabaseProvider } from '@/db/database-provider';
import { createPlant, listPlants } from '@/db/plants';
import { useQuery } from '@/db/use-query';
import * as testDatabase from '@/testing/test-database';
import { Button } from '@/ui/button';

const renderError = (retry: () => void) => <Button title="Could not open" onPress={retry} />;

function PlantNames({ label }: { label: string }) {
  const { data } = useQuery(listPlants);
  return <Text>{`${label}: ${data?.map((plant) => plant.name).join(', ') ?? 'loading'}`}</Text>;
}

function AddPlant() {
  const db = useSQLiteContext();
  return <Button title="Add" onPress={() => createPlant(db, { id: 'a', name: 'Monstera' })} />;
}

test('every visible query updates after a write', async () => {
  await render(
    <DatabaseProvider renderError={renderError}>
      <PlantNames label="List" />
      <PlantNames label="Profile" />
      <AddPlant />
    </DatabaseProvider>,
  );
  await screen.findByText('List: ');

  await fireEvent.press(screen.getByRole('button', { name: 'Add' }));

  expect(await screen.findByText('List: Monstera')).toBeTruthy();
  expect(await screen.findByText('Profile: Monstera')).toBeTruthy();
});

test('a failed migration is reported and can be retried', async () => {
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  const working = testDatabase.openTestDatabase();
  const open = jest.spyOn(testDatabase, 'openTestDatabase').mockReturnValueOnce({
    ...working,
    execAsync: async () => {
      throw new Error('disk full');
    },
  });

  await render(
    <DatabaseProvider renderError={renderError}>
      <Text>App</Text>
    </DatabaseProvider>,
  );
  const retry = await screen.findByRole('button', { name: 'Could not open' });
  expect(screen.queryByText('App')).toBeNull();

  await fireEvent.press(retry);
  expect(await screen.findByText('App')).toBeTruthy();

  open.mockRestore();
  consoleError.mockRestore();
});
