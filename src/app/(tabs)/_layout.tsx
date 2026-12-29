import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLanguage } from '@/features/language/use-language';
import { Icon } from '@/ui/icon';
import { ScreenInsets } from '@/ui/screen-insets';
import { menuHeight, textStyles } from '@/ui/theme';
import { useColors } from '@/ui/use-theme';

/** The bottom menu. Plant pages and forms open on top of it, from the layout one folder up. */
export default function TabsLayout() {
  const { texts } = useLanguage();
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        headerTitleAlign: 'left',
        headerTitleStyle: textStyles.title,
        tabBarActiveTintColor: colors.menuActive,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: textStyles.menu,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          height: menuHeight + bottom,
          paddingTop: 6,
          backgroundColor: colors.menuBar,
          borderTopColor: colors.line,
        },
      }}
      screenLayout={({ children }) => <ScreenInsets>{children}</ScreenInsets>}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'LeafNote',
          headerTitleStyle: textStyles.appName,
          tabBarLabel: texts.plants,
          tabBarIcon: ({ color }) => <Icon name="plant" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: texts.settings,
          tabBarIcon: ({ color }) => <Icon name="sliders" color={color} />,
        }}
      />
    </Tabs>
  );
}
