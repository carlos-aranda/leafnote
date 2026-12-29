import { randomUUID } from 'expo-crypto';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';

import { createPlant } from '@/db/plants';
import { useLanguage } from '@/features/language/use-language';
import { useConfirmDiscard } from '@/features/navigation/use-confirm-discard';
import { Button } from '@/ui/button';
import { FormScreen } from '@/ui/form-screen';
import { TextField } from '@/ui/text-field';
import { useSave } from '@/ui/use-save';

export default function AddPlantScreen() {
  const { texts } = useLanguage();
  const db = useSQLiteContext();
  // One ID per form, so saving again after a failure cannot add the plant twice.
  const [id] = useState(() => randomUUID());
  const [name, setName] = useState('');
  const hasName = name.trim().length > 0;

  const allowLeaving = useConfirmDiscard(hasName, texts.unsavedPlant);
  const { saving, failed, run } = useSave(async () => {
    await createPlant(db, { id, name });
    allowLeaving();
    router.replace({ pathname: '/plants/[id]', params: { id } });
  });

  return (
    <FormScreen
      error={failed ? texts.plantNotSaved : undefined}
      footer={
        <Button
          title={failed ? texts.tryAgain : texts.save}
          disabled={!hasName || saving}
          onPress={run}
        />
      }>
      <TextField
        label={texts.name}
        value={name}
        onChangeText={setName}
        placeholder={texts.nameExample}
        autoCapitalize="sentences"
        autoFocus
      />
    </FormScreen>
  );
}
