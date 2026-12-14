import { createLocalDate } from './createLocalDate.js';

/*** Move a Date by whole local calendar days and return local midnight, independent of DST offset changes. */
export function addLocalDays(value: Date, count: number): Date {
  return createLocalDate(value.getFullYear(), value.getMonth(), value.getDate() + count);
}
