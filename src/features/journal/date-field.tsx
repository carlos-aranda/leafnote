import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/features/language/use-language';
import { ChoiceRow } from '@/ui/choice-row';
import { spacing, textStyles } from '@/ui/theme';
import { themed, useColors, useIsDark } from '@/ui/use-theme';

import { formatDayAndTime } from './format-time';

/** `latest` stays the same while a dialog is open, because changing it would reset the dialog. */
type OpenDialog = { mode: 'date' | 'time'; date: Date; latest: Date };

type DateFieldProps = {
  /** Null means now: the moment the form is saved. */
  value: Date | null;
  onChange: (date: Date) => void;
};

/** Asks for the day, then the time. Never reports a moment in the future. */
export function DateField({ value, onChange }: DateFieldProps) {
  const styles = useStyles();
  const colors = useColors();
  const isDark = useIsDark();
  const { language, texts } = useLanguage();
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const [inFuture, setInFuture] = useState(false);

  const open = () => {
    const now = new Date();
    setInFuture(false);
    setDialog({ mode: 'date', date: value ?? now, latest: now });
  };

  const choose = (chosen: Date) => {
    if (dialog?.mode === 'date') {
      setDialog({ ...dialog, mode: 'time', date: chosen });
      return;
    }
    setDialog(null);
    // The dialog only blocks later days, not a later time today.
    if (chosen.getTime() > Date.now()) setInFuture(true);
    else onChange(chosen);
  };

  return (
    <View style={styles.field}>
      <ChoiceRow
        label={texts.when}
        value={value ? formatDayAndTime(toLocalTime(value), language) : texts.now}
        icon="calendar"
        iconColor={colors.textMuted}
        action={texts.change}
        onPress={open}
      />
      {inFuture && (
        <Text accessibilityRole="alert" style={styles.error}>
          {texts.notInTheFuture}
        </Text>
      )}
      {dialog && (
        <DateTimePicker
          // A new key for each step, because a dialog only opens when it first appears.
          key={dialog.mode}
          mode={dialog.mode}
          presentation="dialog"
          value={dialog.date}
          maximumDate={dialog.latest}
          onValueChange={(_event, chosen) => choose(chosen)}
          onDismiss={() => setDialog(null)}
          accentColor={colors.accent}
          themeVariant={isDark ? 'dark' : 'light'}
          positiveButton={{ label: texts.ok }}
          negativeButton={{ label: texts.cancel }}
        />
      )}
    </View>
  );
}

function toLocalTime(date: Date) {
  return { occurredAt: date.getTime(), utcOffsetMinutes: -date.getTimezoneOffset() };
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    field: { gap: spacing.sm },
    error: { ...textStyles.note, color: colors.error },
  }),
);
