import { fireEvent, render, screen } from '@testing-library/react-native';

import { EntryTypePicker } from '@/features/journal/entry-type-picker';
import { entryTypes } from '@/model/journal';

test('the list opens on a tap, marks the selected type, and closes after choosing', async () => {
  const onSelect = jest.fn();
  await render(<EntryTypePicker selected="watering" onSelect={onSelect} />);
  expect(screen.queryByRole('radio')).toBeNull();

  await fireEvent.press(screen.getByRole('button', { name: 'Type of entry: Watering' }));
  expect(screen.getAllByRole('radio')).toHaveLength(entryTypes.length);
  expect(screen.getByRole('radio', { name: 'Watering' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Repotting' })).not.toBeChecked();

  await fireEvent.press(screen.getByRole('radio', { name: 'Repotting' }));
  expect(onSelect).toHaveBeenCalledWith('repotting');
  expect(screen.queryByRole('radio')).toBeNull();
});
