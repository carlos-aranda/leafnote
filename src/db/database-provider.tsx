import { SQLiteProvider } from 'expo-sqlite';
import { Component, type ReactNode } from 'react';

import { DATABASE_NAME } from './database';
import { migrate } from './migrations';

/** Tells a database that could not be opened apart from a bug in a screen. */
class DatabaseOpenError extends Error {}

function reportOpenError(cause: Error) {
  throw new DatabaseOpenError('The database could not be opened', { cause });
}

type Props = {
  children: ReactNode;
  /** Shown instead of the app when the database cannot be opened. */
  renderError: (retry: () => void) => ReactNode;
};
type State = { caught: { error: unknown } | null };

/** Opens and upgrades the journal before showing the app. A failure never resets the data. */
export class DatabaseProvider extends Component<Props, State> {
  state: State = { caught: null };

  static getDerivedStateFromError(error: unknown): State {
    return { caught: { error } };
  }

  render() {
    const { caught } = this.state;
    if (caught) {
      // Any other error is not about the database, so it is passed on.
      if (!(caught.error instanceof DatabaseOpenError)) throw caught.error;
      return this.props.renderError(() => this.setState({ caught: null }));
    }
    return (
      <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrate} onError={reportOpenError}>
        {this.props.children}
      </SQLiteProvider>
    );
  }
}
