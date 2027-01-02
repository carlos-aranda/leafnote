import { fireEvent, render, screen } from '@testing-library/react-native';

import { DateField } from '@/features/journal/date-field';

const onChange = jest.fn();
const open = () => fireEvent.press(screen.getByRole('button', { name: /When/ }));
const confirm = (dialog: 'date' | 'time', date: Date) =>
  fireEvent.changeText(screen.getByLabelText(dialog), date.toISOString());

beforeEach(() => onChange.mockClear());

test('choosing a day and then a time reports that moment', async () => {
  await render(<DateField value={null} onChange={onChange} />);
  expect(screen.getByRole('button', { name: 'When: Now' })).toBeTruthy();

  await open();
  await confirm('date', new Date(2026, 11, 15, 18, 0));
  expect(onChange).not.toHaveBeenCalled();
  await confirm('time', new Date(2026, 11, 15, 9, 30));

  expect(onChange).toHaveBeenCalledWith(new Date(2026, 11, 15, 9, 30));
  expect(screen.queryByLabelText('time')).toBeNull();
});

test('a moment in the future is refused with a message', async () => {
  const later = new Date(Date.now() + 60 * 60_000);
  await render(<DateField value={null} onChange={onChange} />);
  await open();
  await confirm('date', later);
  await confirm('time', later);

  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole('alert')).toBeTruthy();
});

test('cancelling either step changes nothing', async () => {
  await render(<DateField value={null} onChange={onChange} />);
  await open();
  await fireEvent(screen.getByLabelText('date'), 'blur');
  expect(screen.queryByLabelText('date')).toBeNull();

  await open();
  await confirm('date', new Date(2026, 11, 15, 18, 0));
  await fireEvent(screen.getByLabelText('time'), 'blur');
  expect(screen.queryByLabelText('time')).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
});
