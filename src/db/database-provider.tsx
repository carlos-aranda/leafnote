import { SQLiteProvider } from 'expo-sqlite';
import { Component, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/ui/button';
import { colors, fontSize, spacing } from '@/ui/theme';

import { DATABASE_NAME } from './database';
import { migrate } from './migrations';

type Props = { children: ReactNode };
type State = { failed: boolean };

/** Opens and upgrades the journal before showing the app. A failure never resets the data. */
export class DatabaseProvider extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <DatabaseError onRetry={() => this.setState({ failed: false })} />;
    }
    return (
      <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrate}>
        {this.props.children}
      </SQLiteProvider>
    );
  }
}

function DatabaseError({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>
        LeafNote could not open your journal
      </Text>
      <Text style={styles.body}>
        Your saved plants have not been deleted. Try again, or restart the app. Do not uninstall
        LeafNote or clear its storage, because that would erase the journal.
      </Text>
      <Button title="Try again" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  title: { color: colors.text, fontSize: fontSize.title, fontWeight: '600' },
  body: { color: colors.text, fontSize: fontSize.body },
});
