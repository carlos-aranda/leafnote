import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { usePlant } from '@/features/plants/use-plant';
import { Button } from '@/ui/button';
import { FormScreen } from '@/ui/form-screen';
import { TextField } from '@/ui/text-field';
import { colors, fontSize } from '@/ui/theme';
import { useConfirmDiscard } from '@/ui/use-confirm-discard';

export default function LogWateringScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: plant } = usePlant(id);
  const [note, setNote] = useState('');

  useConfirmDiscard(note.trim().length > 0, 'This watering has not been saved.');

  return (
    // Saving a watering is not connected yet, so the button stays disabled.
    <FormScreen footer={<Button title="Save" disabled />}>
      <Text style={styles.name}>{plant?.name}</Text>
      <TextField label="Note (optional)" value={note} onChangeText={setNote} multiline />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  name: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
});
