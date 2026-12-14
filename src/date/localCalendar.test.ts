import { describe, expect, it } from 'bun:test';

import {
  addLocalDays,
  addLocalMonths,
  formatLocalDate,
  parseLocalDate,
  startOfLocalDay,
  startOfLocalMonth,
} from './index.js';

const format = (value: Date | undefined) => (value ? formatLocalDate(value) : undefined);

describe('parseLocalDate', () => {
  it('parses strict YYYY-MM-DD values as local midnight', () => {
    const parsed = parseLocalDate('2026-09-13');
    expect(parsed?.getHours()).toBe(0);
    expect(format(parsed)).toBe('2026-09-13');
    expect(format(parseLocalDate('2024-02-29'))).toBe('2024-02-29');
    expect(format(parseLocalDate('0050-01-02'))).toBe('0050-01-02');
  });

  it.each([
    '2026-2-03',
    '2026-02-30',
    '2025-02-29',
    '2026-13-01',
    '2026-00-10',
    '2026-01-32',
    ' 2026-01-01',
    '2026-01-01T00:00',
    '',
    'x',
  ])('rejects %j', (value) => {
    expect(parseLocalDate(value)).toBeUndefined();
  });

  it('rejects nullish input', () => {
    expect(parseLocalDate(null)).toBeUndefined();
    expect(parseLocalDate(undefined)).toBeUndefined();
  });
});

describe('addLocalDays', () => {
  it('adds local days across month, year and leap boundaries', () => {
    expect(format(addLocalDays(new Date(2026, 0, 31, 18, 30), 1))).toBe('2026-02-01');
    expect(format(addLocalDays(new Date(2026, 11, 31), 1))).toBe('2027-01-01');
    expect(format(addLocalDays(new Date(2024, 1, 28), 1))).toBe('2024-02-29');
    expect(format(addLocalDays(new Date(2026, 2, 1), -1))).toBe('2026-02-28');
    expect(addLocalDays(new Date(2026, 0, 1, 13, 45), 0).getHours()).toBe(0);
  });

  it('counts calendar days rather than 24-hour spans across a DST change', () => {
    // 2026-03-08 (US) and 2026-03-29 (EU) are spring-forward days; the result is calendar-based in any zone.
    for (const [month, day] of [
      [2, 7],
      [2, 28],
      [9, 24],
      [10, 1],
    ] as const) {
      const start = new Date(2026, month, day);
      const next = addLocalDays(start, 2);
      expect(next.getDate()).toBe(new Date(2026, month, day + 2).getDate());
      expect(next.getHours()).toBe(0);
    }
  });
});

describe('addLocalMonths', () => {
  it('adds local months and clamps to the target month end', () => {
    expect(format(addLocalMonths(new Date(2026, 0, 31), 1))).toBe('2026-02-28');
    expect(format(addLocalMonths(new Date(2024, 0, 31), 1))).toBe('2024-02-29');
    expect(format(addLocalMonths(new Date(2026, 2, 31), -1))).toBe('2026-02-28');
    expect(format(addLocalMonths(new Date(2026, 10, 30), 3))).toBe('2027-02-28');
    expect(format(addLocalMonths(new Date(2026, 0, 15), 12))).toBe('2027-01-15');
    expect(format(addLocalMonths(new Date(2026, 0, 15), -13))).toBe('2024-12-15');
    expect(format(addLocalMonths(new Date(2026, 5, 10, 22), 0))).toBe('2026-06-10');
  });
});

describe('startOfLocalDay and startOfLocalMonth', () => {
  it('normalizes to the start of the local day and month', () => {
    const value = new Date(2026, 4, 17, 23, 59, 59, 999);
    const day = startOfLocalDay(value);
    expect([format(day), day.getHours(), day.getMinutes(), day.getMilliseconds()]).toEqual([
      '2026-05-17',
      0,
      0,
      0,
    ]);
    expect(format(startOfLocalMonth(value))).toBe('2026-05-01');
    expect(startOfLocalMonth(value).getHours()).toBe(0);
  });

  it('does not mutate its input', () => {
    const value = new Date(2026, 0, 31, 10);
    const time = value.getTime();
    addLocalDays(value, 5);
    addLocalMonths(value, 1);
    startOfLocalDay(value);
    startOfLocalMonth(value);
    expect(value.getTime()).toBe(time);
  });
});
