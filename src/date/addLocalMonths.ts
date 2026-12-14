import { createLocalDate } from './createLocalDate.js';

/*** Move a Date by whole local calendar months, clamping the day to the target month's last day, and return local midnight. */
export function addLocalMonths(value: Date, count: number): Date {
  const firstOfTarget = createLocalDate(value.getFullYear(), value.getMonth() + count, 1);
  const lastDay = createLocalDate(
    firstOfTarget.getFullYear(),
    firstOfTarget.getMonth() + 1,
    0,
  ).getDate();
  return createLocalDate(
    firstOfTarget.getFullYear(),
    firstOfTarget.getMonth(),
    Math.min(value.getDate(), lastDay),
  );
}
