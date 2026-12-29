import { randomUUID } from 'expo-crypto';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { logWatering } from '@/db/journal';
import { useConfirmDiscard } from '@/features/navigation/use-confirm-discard';
import { usePlant } from '@/features/plants/use-plant';
import { Button } from '@/ui/button';
import { FormScreen } from '@/ui/form-screen';
import { Message } from '@/ui/message';
import { TextField } from '@/ui/text-field';
import { textStyles } from '@/ui/theme';
import { useSave } from '@/ui/use-save';
import { themed } from '@/ui/use-theme';

export default function LogWateringScreen() {
  const styles = useStyles();
  const db = useSQLiteContext();
  const { id: plantId } = useLocalSearchParams<{ id: string }>();
  const { data: plant } = usePlant(plantId);
  // One ID per form, so saving again after a failure cannot log the watering twice.
  const [entryId] = useState(() => randomUUID());
  const [note, setNote] = useState('');

  const allowLeaving = useConfirmDiscard(
    note.trim().length > 0,
    'This watering has not been saved.',
  );
  const { saving, failed, run } = useSave(async () => {
    await logWatering(db, { id: entryId, plantId, occurredAt: new Date(), note });
    allowLeaving();
    router.dismissTo({ pathname: '/plants/[id]', params: { id: plantId } });
  });

  if (plant === null) return <Message title="This plant does not exist" />;

  return (
    <FormScreen
      error={failed ? 'The watering could not be saved. Your note is still here.' : undefined}
      footer={
        <Button
          title={failed ? 'Try again' : 'Save'}
          disabled={!plant || saving}
          onPress={run}
        />
      }>
      <Text style={styles.name}>{plant?.name}</Text>
      <Text style={styles.detail}>Logged with the time you tap Save.</Text>
      <TextField label="Note (optional)" value={note} onChangeText={setNote} multiline />
    </FormScreen>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    name: { ...textStyles.heading, color: colors.text },
    detail: { ...textStyles.body, color: colors.textMuted },
  }),
);
