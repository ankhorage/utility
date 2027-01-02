import { describe, expect, test } from 'bun:test';

import { sortByLocale } from './index.js';

describe('sortByLocale', () => {
  test('sorts accented and numeric text using the explicit locale in both directions', () => {
    const values = ['z2', 'ä10', 'a2', 'ä2'];

    expect(sortByLocale(values, (value) => value, 'de-DE')).toEqual(['a2', 'ä2', 'ä10', 'z2']);
    expect(sortByLocale(values, (value) => value, 'de-DE', 'desc')).toEqual([
      'z2',
      'ä10',
      'ä2',
      'a2',
    ]);
  });

  test('retains identity and input order for equal keys, with missing keys last', () => {
    const first = { id: 1, name: 'Ada' };
    const second = { id: 2, name: 'Ada' };
    const missing = { name: undefined, id: 3 };
    const nullKey = { id: 4, name: null };
    const values = [missing, second, nullKey, first];

    expect(sortByLocale(values, (value) => value.name, 'en-US')).toEqual([
      second,
      first,
      missing,
      nullKey,
    ]);
    expect(sortByLocale(values, (value) => value.name, 'en-US', 'desc')).toEqual([
      second,
      first,
      missing,
      nullKey,
    ]);
    expect(values).toEqual([missing, second, nullKey, first]);
    expect(sortByLocale(values, (value) => value.name, 'en-US')[0]).toBe(second);
  });
});
