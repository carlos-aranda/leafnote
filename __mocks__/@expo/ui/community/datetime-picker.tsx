import type { DateTimePickerProps } from '@expo/ui/community/datetime-picker';
import { TextInput } from 'react-native';

// Jest picks this up automatically. Each Android dialog becomes a text field called "date" or
// "time": typing a date confirms it, and leaving the field cancels.
export function DateTimePicker({ mode, onValueChange, onDismiss }: DateTimePickerProps) {
  const confirm = (typed: string) => {
    const date = new Date(typed);
    const nativeEvent = { timestamp: date.getTime(), utcOffset: -date.getTimezoneOffset() };
    onValueChange?.({ nativeEvent }, date);
  };
  return <TextInput accessibilityLabel={mode} onChangeText={confirm} onBlur={onDismiss} />;
}
