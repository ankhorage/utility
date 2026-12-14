import { describe, expect, test } from 'bun:test';

import { clamp } from './clamp.js';

describe('clamp', () => {
  test('returns values inside the range unchanged', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });

  test('constrains values outside the range to the nearest bound', () => {
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(11, 0, 10)).toBe(10);
    expect(clamp(Number.NEGATIVE_INFINITY, 0, 1)).toBe(0);
    expect(clamp(Number.POSITIVE_INFINITY, 0, 1)).toBe(1);
  });

  test('supports fractional, negative and degenerate ranges', () => {
    expect(clamp(0.25, 0, 1)).toBe(0.25);
    expect(clamp(-7, -5, -2)).toBe(-5);
    expect(clamp(3, 4, 4)).toBe(4);
  });

  test('returns NaN values unchanged so consumers own fallbacks', () => {
    expect(clamp(Number.NaN, 0, 1)).toBeNaN();
  });

  test('rejects inverted and NaN bounds', () => {
    expect(() => clamp(1, 2, 1)).toThrow(RangeError);
    expect(() => clamp(1, Number.NaN, 1)).toThrow(RangeError);
    expect(() => clamp(1, 0, Number.NaN)).toThrow(RangeError);
  });
});
