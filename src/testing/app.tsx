import { act } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { Alert } from 'react-native';

import { migrate } from '@/db/migrations';
import { createPlant } from '@/db/plants';

import * as testDatabase from './test-database';

/** Renders the real routes on a real database that already holds `plants`. Pass a `path` to reopen it. */
export async function openApp(
  initialUrl = '/',
  plants: { id: string; name: string }[] = [],
  path?: string,
) {
  const db = testDatabase.openTestDatabase(path);
  await migrate(db);
  for (const plant of plants) await createPlant(db, plant);
  jest.spyOn(testDatabase, 'openTestDatabase').mockReturnValueOnce(db);

  await renderRouter('./src/app', { initialUrl });
  return db;
}

/** Replaces system alerts, which Jest cannot show. */
export function mockAlerts() {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  return {
    alert,
    tap: async (label: string) => {
      const button = alert.mock.lastCall?.[2]?.find(({ text }) => text === label);
      await act(async () => button?.onPress?.());
    },
  };
}
