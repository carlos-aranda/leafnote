import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Measurements = { os: string; bottomInset: number; keyboardHeight: number };

/** Space covered at the bottom of the window by the system bars and the keyboard. */
export function bottomSpace({ os, bottomInset, keyboardHeight }: Measurements) {
  // On some Android setups the inset grows to include the open keyboard, so adding the keyboard
  // again would push the whole form off the screen.
  if (bottomInset >= keyboardHeight) return bottomInset;
  // Android reports the keyboard without the navigation bar below it. iOS includes that area.
  return os === 'android' ? bottomInset + keyboardHeight : keyboardHeight;
}

/**
 * Bottom padding for a view that reaches the bottom of the window. Used instead of
 * `KeyboardAvoidingView`, which cannot tell that the inset already includes the keyboard.
 */
export function useBottomSpace() {
  const bottomInset = useSafeAreaInsets().bottom;
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const shown = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (event) =>
      setKeyboardHeight(event.endCoordinates.height),
    );
    const hidden = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () =>
      setKeyboardHeight(0),
    );
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);

  return bottomSpace({ os: Platform.OS, bottomInset, keyboardHeight });
}
