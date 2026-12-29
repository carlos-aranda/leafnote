import { Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { DatabaseProvider } from '@/db/database-provider';
import { ErrorPage } from '@/ui/error-page';
import { ScreenInsets } from '@/ui/screen-insets';
import { colors } from '@/ui/theme';

export default function RootLayout() {
  return (
    <DatabaseProvider
      renderError={(retry) => (
        <ErrorPage
          title="LeafNote could not open your journal"
          body="Your saved plants have not been deleted. Try again, or restart the app. Do not uninstall LeafNote or clear its storage, because that would erase the journal."
          onRetry={retry}
        />
      )}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colors.accent,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.background },
        }}
        screenLayout={({ children }) => <ScreenInsets>{children}</ScreenInsets>}>
        <Stack.Screen name="index" options={{ title: 'LeafNote' }} />
        <Stack.Screen name="plants/new" options={{ title: 'Add plant' }} />
        <Stack.Screen name="plants/[id]/index" options={{ title: 'Plant' }} />
        <Stack.Screen name="plants/[id]/water" options={{ title: 'Log watering' }} />
      </Stack>
    </DatabaseProvider>
  );
}

/** Expo Router shows this when a screen crashes. */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <ErrorPage
      title="Something went wrong"
      body="This is a bug in LeafNote. Your saved plants have not been deleted. Try again, or restart the app."
      onRetry={retry}
    />
  );
}
