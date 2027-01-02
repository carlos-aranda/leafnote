import { fireEvent, render, screen } from '@testing-library/react-native';

import { EntryTypePicker } from '@/features/journal/entry-type-picker';

test('the picker marks the selected type and reports the one that is pressed', async () => {
  const onSelect = jest.fn();
  await render(<EntryTypePicker selected="watering" onSelect={onSelect} />);
  expect(screen.getByRole('radio', { name: 'Watering' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Repotting' })).not.toBeChecked();

  await fireEvent.press(screen.getByRole('radio', { name: 'Repotting' }));
  expect(onSelect).toHaveBeenCalledWith('repotting');
});
