import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { DatabaseProvider } from '@/db/database-provider';
import { CollectionPane } from '@/features/plants/collection-pane';
import { AdaptiveShell } from '@/features/shell/adaptive-shell';
import { ScreenInsets } from '@/features/shell/screen-insets';
import {
  isShowing,
  newPlantRoute,
  profileRoute,
  selectedPlantId,
  showBesideCollection,
  type DetailRoute,
} from '@/features/shell/detail-routes';
import { useIsWide } from '@/features/shell/use-is-wide';
import { colors } from '@/ui/theme';

export default function RootLayout() {
  const isWide = useIsWide();

  return (
    <DatabaseProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colors.accent,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.background },
          // The pane covers the left edge of a wide window, including any camera cutout there.
          unstable_nativeProps: { headerConfig: { disableLeftInsetApplication: isWide } },
        }}
        screenLayout={({ children }) => <ScreenInsets>{children}</ScreenInsets>}
        layout={({ state, navigation, children }) => {
          const show = (route: DetailRoute) => {
            if (!isShowing(state, route)) navigation.dispatch(showBesideCollection(state, route));
          };
          return (
            <AdaptiveShell
              pane={
                <CollectionPane
                  selectedId={selectedPlantId(state)}
                  onSelect={(id) => show(profileRoute(id))}
                  onAdd={() => show(newPlantRoute)}
                />
              }>
              {children}
            </AdaptiveShell>
          );
        }}>
        <Stack.Screen name="index" options={{ title: 'LeafNote' }} />
        <Stack.Screen name="plants/new" options={{ title: 'Add plant' }} />
        <Stack.Screen name="plants/[id]/index" options={{ title: 'Plant' }} />
        <Stack.Screen name="plants/[id]/water" options={{ title: 'Log watering' }} />
      </Stack>
    </DatabaseProvider>
  );
}
