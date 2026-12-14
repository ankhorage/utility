import { createLocalDate } from './createLocalDate.js';

const LOCAL_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/u;

/*** Parse a strict `YYYY-MM-DD` calendar date as local midnight without applying a UTC offset. Malformed or impossible dates return `undefined`. */
export function parseLocalDate(value: string | null | undefined): Date | undefined {
  if (!value) return undefined;

  const match = LOCAL_DATE_PATTERN.exec(value);
  if (match === null) return undefined;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = createLocalDate(year, month - 1, day);

  return parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
    ? parsed
    : undefined;
}
