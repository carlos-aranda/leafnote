import { useLanguage } from '@/features/language/use-language';
import type { LocalTime } from '@/model/journal';
import { useNow } from '@/ui/use-now';

import { daysSince, formatDay } from './format-time';

/**
 * Returns a function that puts a plant's last watering into words: `full` is a sentence, and
 * `short` fits on a card next to a water drop.
 */
export function useDescribeLastWatering() {
  const { language, texts } = useLanguage();
  const now = useNow();

  return (lastWatering: LocalTime | null) => {
    if (!lastWatering) return { full: texts.noWateringLogged, short: texts.noWateringLogged };

    const date = formatDay(lastWatering, language, now);
    const days = daysSince(lastWatering, now);
    // Counting days stops being helpful after a month.
    return { full: texts.lastWatered(date), short: days > 30 ? date : texts.daysAgo(days) };
  };
}
