import { bottomSpace } from '@/ui/use-bottom-space';

test('an inset that already includes the keyboard is not counted twice', () => {
  // Measured on a Samsung phone in Expo Go: 310.4 keyboard + 48 navigation bar.
  expect(bottomSpace({ os: 'android', bottomInset: 358.4, keyboardHeight: 310.4 })).toBe(358.4);
});

test('Android adds the keyboard to an inset that only has the navigation bar', () => {
  expect(bottomSpace({ os: 'android', bottomInset: 48, keyboardHeight: 310 })).toBe(358);
});

test('the iOS keyboard height already covers the home indicator', () => {
  expect(bottomSpace({ os: 'ios', bottomInset: 34, keyboardHeight: 336 })).toBe(336);
});

test('a closed keyboard leaves only the system bar', () => {
  expect(bottomSpace({ os: 'android', bottomInset: 48, keyboardHeight: 0 })).toBe(48);
});
