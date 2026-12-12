import type { Iso8601Duration } from './types.js';

const MILLISECONDS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const DAYS_PER_WEEK = 7;

/*** Convert a duration without calendar years or months to milliseconds, or return null when conversion needs a reference date. */
export function toIso8601DurationMilliseconds(value: Iso8601Duration): number | null {
  if (value.years !== 0 || value.months !== 0) return null;
  return (
    ((((value.weeks * DAYS_PER_WEEK + value.days) * HOURS_PER_DAY + value.hours) *
      MINUTES_PER_HOUR +
      value.minutes) *
      SECONDS_PER_MINUTE +
      value.seconds) *
    MILLISECONDS_PER_SECOND
  );
}
