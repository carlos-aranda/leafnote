import { randomUUID } from 'expo-crypto';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';

import { createPlant } from '@/db/plants';
import { useConfirmDiscard } from '@/features/navigation/use-confirm-discard';
import { Button } from '@/ui/button';
import { FormScreen } from '@/ui/form-screen';
import { TextField } from '@/ui/text-field';
import { useSave } from '@/ui/use-save';

export default function AddPlantScreen() {
  const db = useSQLiteContext();
  // One ID per form, so saving again after a failure cannot add the plant twice.
  const [id] = useState(() => randomUUID());
  const [name, setName] = useState('');
  const hasName = name.trim().length > 0;

  const allowLeaving = useConfirmDiscard(hasName, 'This plant has not been saved.');
  const { saving, failed, run } = useSave(async () => {
    await createPlant(db, { id, name });
    allowLeaving();
    router.replace({ pathname: '/plants/[id]', params: { id } });
  });

  return (
    <FormScreen
      error={failed ? 'The plant could not be saved. Your text is still here.' : undefined}
      footer={
        <Button
          title={failed ? 'Try again' : 'Save'}
          disabled={!hasName || saving}
          onPress={run}
        />
      }>
      <TextField
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="Monstera · kitchen"
        autoCapitalize="sentences"
        autoFocus
      />
    </FormScreen>
  );
}
