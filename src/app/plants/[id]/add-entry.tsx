import { randomUUID } from 'expo-crypto';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import type { EntryType} from '@/model/journal';

import { addEntry } from '@/db/journal';
import { useLanguage } from '@/features/language/use-language';
import { useConfirmDiscard } from '@/features/navigation/use-confirm-discard';
import { usePlant } from '@/features/plants/use-plant';
import { Button } from '@/ui/button';
import { FormScreen } from '@/ui/form-screen';
import { Message } from '@/ui/message';
import { TextField } from '@/ui/text-field';
import { textStyles } from '@/ui/theme';
import { useSave } from '@/ui/use-save';
import { themed } from '@/ui/use-theme';
import { EntryTypePicker } from '@/features/journal/entry-type-picker';
import { DateField } from '@/features/journal/date-field';

export default function AddEntryScreen() {
  const styles = useStyles();
  const { texts } = useLanguage();
  const db = useSQLiteContext();
  const { id: plantId } = useLocalSearchParams<{ id: string }>();
  const { data: plant } = usePlant(plantId);
  // One ID per form, so saving again after a failure cannot log the watering twice.
  const [entryId] = useState(() => randomUUID());
  const [note, setNote] = useState('');
  const [entryType, setEntryType] = useState<EntryType>('watering');
  const [occurredAt, setOccurredAt] = useState<Date|null>(null);

  const allowLeaving = useConfirmDiscard(
    note.trim().length > 0 || occurredAt !== null,
    texts.unsavedEntry,
  );
  const { saving, failed, run } = useSave(async () => {
    await addEntry(db, { id: entryId, plantId, entryType: entryType, occurredAt: occurredAt ?? new Date(), note });
    allowLeaving();
    router.dismissTo({ pathname: '/plants/[id]', params: { id: plantId } });
  });

  if (plant === null) return <Message title={texts.plantMissing} />;

  return (
    <FormScreen
      error={failed ? texts.entryNotSaved : undefined}
      footer={
        <Button
          title={failed ? texts.tryAgain : `${texts.save}: ${texts.entryTypes[entryType]}`}
          disabled={!plant || saving}
          onPress={run}
        />
      }>
      <Text style={styles.name}>{plant?.name}</Text>
      <EntryTypePicker selected={entryType} onSelect={setEntryType} />
      <DateField value={occurredAt} onChange={setOccurredAt}/>
      <TextField label={texts.optionalNote} value={note} onChangeText={setNote} multiline />
    </FormScreen>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    name: { ...textStyles.heading, color: colors.text },
  }),
);
