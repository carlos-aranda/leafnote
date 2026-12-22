import { useLocalSearchParams, usePreventRemove } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';

import { placeholderName } from '@/features/plants/placeholder-plants';
import { Button } from '@/ui/button';
import { FormScreen } from '@/ui/form-screen';
import { TextField } from '@/ui/text-field';
import { colors, fontSize } from '@/ui/theme';

export default function LogWateringScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [note, setNote] = useState('');

  usePreventRemove(note.trim().length > 0, ({ repeat }) => {
    Alert.alert('Discard this note?', 'This watering has not been saved.', [
      { text: 'Keep editing', style: 'cancel' },
      {
        text: 'Discard',
        style: 'destructive',
        onPress: () => {
          setNote('');
          repeat();
        },
      },
    ]);
  });

  return (
    // Saving stays disabled until entries can be written to the database.
    <FormScreen footer={<Button title="Save" disabled />}>
      <Text style={styles.name}>{placeholderName(id)}</Text>
      <TextField label="Note (optional)" value={note} onChangeText={setNote} multiline />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  name: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
});
