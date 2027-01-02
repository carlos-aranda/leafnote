import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';

import { DatabaseProvider } from '@/db/database-provider';
import { useLanguage } from '@/features/language/use-language';
import { applySavedTheme } from '@/features/settings/use-theme-choice';
import { ErrorPage } from '@/ui/error-page';
import { fontFiles } from '@/ui/fonts';
import { ScreenInsets } from '@/ui/screen-insets';
import { textStyles, type Colors } from '@/ui/theme';
import { useColors, useIsDark } from '@/ui/use-theme';

// The splash screen stays until the fonts are ready, so text never changes font on screen.
SplashScreen.preventAutoHideAsync();
applySavedTheme();

export default function RootLayout() {
  const { texts } = useLanguage();
  const isDark = useIsDark();
  const colors = useColors();
  const [fontsLoaded, fontError] = useFonts(fontFiles);
  // Without its fonts the app still works in the phone's own font.
  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (fontError) console.warn('Loading fonts failed', fontError);
  }, [fontError]);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  // The window behind the app shows for a moment at startup and when the phone rotates.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background);
  }, [colors]);

  if (!ready) return null;

  return (
    <DatabaseProvider
      renderError={(retry) => (
        <ErrorPage
          title={texts.databaseNotOpened}
          body={texts.databaseNotOpenedHint}
          retryLabel={texts.tryAgain}
          onRetry={retry}
        />
      )}>
      <StatusBar style="auto" />
      <ThemeProvider value={navigationTheme(isDark, colors)}>
        <Stack
          screenOptions={{ headerTitleStyle: textStyles.heading, headerShadowVisible: false }}
          screenLayout={({ children, route }) =>
            // The tabs keep their own screens clear, so the menu can reach both edges.
            route.name === '(tabs)' ? <>{children}</> : <ScreenInsets>{children}</ScreenInsets>
          }>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="plants/new" options={{ title: texts.addPlant }} />
          <Stack.Screen name="plants/[id]/index" options={{ headerShown: false }} />
          <Stack.Screen name="plants/[id]/add-entry" options={{ title: texts.addEntry }} />
        </Stack>
      </ThemeProvider>
    </DatabaseProvider>
  );
}

/** Gives the parts drawn by the router, such as the title bar, our colours. */
function navigationTheme(isDark: boolean, colors: Colors) {
  const base = isDark ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.accent,
      background: colors.background,
      card: colors.background,
      text: colors.text,
      border: colors.line,
    },
  };
}

/** Expo Router shows this when a screen crashes. */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  const { texts } = useLanguage();
  return (
    <ErrorPage
      title={texts.crashed}
      body={texts.crashedHint}
      retryLabel={texts.tryAgain}
      onRetry={retry}
    />
  );
}
