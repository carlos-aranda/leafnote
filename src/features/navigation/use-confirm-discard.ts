import { usePreventRemove } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { useLanguage } from '@/features/language/use-language';

/**
 * Asks before leaving a screen with unsaved input. Call the returned function after a successful
 * save, so the screen can close without asking.
 */
export function useConfirmDiscard(hasUnsavedInput: boolean, message: string) {
  const { texts } = useLanguage();
  const [released, setReleased] = useState(false);

  const disablePrevention = usePreventRemove(hasUnsavedInput && !released, ({ repeat }) => {
    Alert.alert(texts.discardQuestion, message, [
      { text: texts.keepEditing, style: 'cancel' },
      {
        text: texts.discard,
        style: 'destructive',
        onPress: () => {
          setReleased(true);
          repeat();
        },
      },
    ]);
  });

  return () => {
    setReleased(true);
    disablePrevention();
  };
}
