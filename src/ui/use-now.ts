import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/** The current time, updated when the user comes back to the app, perhaps on another day. */
export function useNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setNow(new Date());
    });
    return () => subscription.remove();
  }, []);

  return now;
}
