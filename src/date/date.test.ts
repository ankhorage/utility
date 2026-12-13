import { describe, expect, it } from 'bun:test';

import {
  formatDateInTimeZone,
  formatLocalDate,
  parseIso8601Duration,
  toIso8601DurationMilliseconds,
} from './index.js';

describe('date public API', () => {
  it('formats local calendar fields without converting them to UTC', () => {
    expect(formatLocalDate(new Date(2026, 0, 2, 23, 59))).toBe('2026-01-02');
  });

  it.each([
    ['Europe/Zurich', '2026-05-11'],
    ['America/Los_Angeles', '2026-05-10'],
    ['Asia/Tokyo', '2026-05-11'],
  ])('formats an instant in %s', (timeZone, expected) => {
    expect(formatDateInTimeZone(new Date('2026-05-10T23:30:00Z'), timeZone)).toBe(expected);
  });

  it('parses ISO-8601 calendar and clock duration units independently', () => {
    expect(parseIso8601Duration('P1Y2M3W4DT5H6M7.5S')).toEqual({
      days: 4,
      hours: 5,
      minutes: 6,
      months: 2,
      seconds: 7.5,
      weeks: 3,
      years: 1,
    });
    expect(parseIso8601Duration('PT90S')).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      months: 0,
      seconds: 90,
      weeks: 0,
      years: 0,
    });
  });

  it.each(['P', 'PT', 'P1Q', '-PT1H'])('rejects an invalid ISO-8601 duration: %s', (value) => {
    expect(parseIso8601Duration(value)).toBeNull();
  });

  it('rejects a duration with an empty time designator', () => {
    expect(parseIso8601Duration('P1DT')).toBeNull();
  });

  it('converts only durations whose length does not depend on a reference date', () => {
    const duration = parseIso8601Duration('P1W2DT1H30M0.5S');
    expect(duration === null ? null : toIso8601DurationMilliseconds(duration)).toBe(783_000_500);

    const calendarDuration = parseIso8601Duration('P1M');
    expect(
      calendarDuration === null ? null : toIso8601DurationMilliseconds(calendarDuration),
    ).toBeNull();
  });
});
