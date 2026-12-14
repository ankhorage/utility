import { createLocalDate } from './createLocalDate.js';

/*** Normalize a Date to local midnight of its local calendar day. */
export function startOfLocalDay(value: Date): Date {
  return createLocalDate(value.getFullYear(), value.getMonth(), value.getDate());
}
