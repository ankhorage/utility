import { createLocalDate } from './createLocalDate.js';

/*** Normalize a Date to local midnight of the first day of its local calendar month. */
export function startOfLocalMonth(value: Date): Date {
  return createLocalDate(value.getFullYear(), value.getMonth(), 1);
}
