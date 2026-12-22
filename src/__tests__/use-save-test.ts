import { act, renderHook } from '@testing-library/react-native';

import { useSave } from '@/ui/use-save';

test('a double tap saves once, and so does a tap while the form closes', async () => {
  const save = jest.fn(async () => {});
  const { result } = await renderHook(() => useSave(save));
  const { run } = result.current;

  // Both calls use the same render, like two taps before the button can grey out.
  await act(async () => {
    await Promise.all([run(), run()]);
  });
  await act(() => result.current.run());

  expect(save).toHaveBeenCalledTimes(1);
});

test('a failed save can be tried again', async () => {
  jest.spyOn(console, 'warn').mockImplementationOnce(() => {});
  const save = jest.fn(async () => {}).mockRejectedValueOnce(new Error('disk full'));
  const { result } = await renderHook(() => useSave(save));

  await act(() => result.current.run());
  expect(result.current).toMatchObject({ failed: true, saving: false });

  await act(() => result.current.run());
  expect(result.current.failed).toBe(false);
  expect(save).toHaveBeenCalledTimes(2);
});
