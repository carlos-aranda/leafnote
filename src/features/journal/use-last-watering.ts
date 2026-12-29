import { useLanguage } from '@/features/language/use-language';
import type { LocalTime } from '@/model/journal';

import { formatDay } from './format-time';

/** Returns a function that puts a plant's last watering into words. */
export function useDescribeLastWatering() {
  const { language, texts } = useLanguage();
  return (lastWatering: LocalTime | null) =>
    lastWatering ? texts.lastWatered(formatDay(lastWatering, language)) : texts.noWateringLogged;
}
