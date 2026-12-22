import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { DatabaseProvider } from '@/db/database-provider';
import { CollectionPane } from '@/features/plants/collection-pane';
import { AdaptiveShell } from '@/features/shell/adaptive-shell';
import { ScreenInsets } from '@/features/shell/screen-insets';
import { PROFILE_ROUTE, selectedPlantId, showPlant } from '@/features/shell/show-plant';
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
          const selectedId = selectedPlantId(state);
          return (
            <AdaptiveShell
              pane={
                <CollectionPane
                  selectedId={selectedId}
                  onSelect={(id) => {
                    const onProfile = state.routes[state.index]?.name === PROFILE_ROUTE;
                    if (onProfile && id === selectedId) return;
                    navigation.dispatch(showPlant(state, id));
                  }}
                />
              }>
              {children}
            </AdaptiveShell>
          );
        }}>
        <Stack.Screen name="index" options={{ title: 'LeafNote' }} />
        <Stack.Screen name="plants/[id]/index" options={{ title: 'Plant' }} />
        <Stack.Screen name="plants/[id]/water" options={{ title: 'Log watering' }} />
      </Stack>
    </DatabaseProvider>
  );
}
