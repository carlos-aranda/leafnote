import { act } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { Alert, Dimensions } from 'react-native';

import { migrate } from '@/db/migrations';
import { createPlant } from '@/db/plants';

import * as testDatabase from './test-database';

export const PHONE = { width: 400, height: 800 };
export const TABLET = { width: 1000, height: 700 };

export async function resize(size: { width: number; height: number }) {
  const metrics = { ...size, scale: 2, fontScale: 1 };
  await act(async () => Dimensions.set({ window: metrics, screen: metrics }));
}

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
