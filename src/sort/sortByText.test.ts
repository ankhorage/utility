import { describe, expect, it } from 'bun:test';

import { sortByText } from './index.js';

describe('sortByText', () => {
  it('sorts projected text naturally while preserving identity, input and stable ties', () => {
    const missing = { id: 0 };
    const values: readonly { readonly id: number; readonly name?: string }[] = [
      { id: 1, name: 'Zeta' },
      { id: 2, name: 'Éclair 10' },
      missing,
      { id: 3, name: 'eclair 2' },
      { id: 4, name: 'ÉCLAIR 2' },
      { id: 5, name: 'Alpha' },
    ];
    const source = [...values];
    const result = sortByText(values, (value) => value.name, { locale: 'de-CH' });
    expect(result.map(({ id }) => id)).toEqual([5, 3, 4, 2, 1, 0]);
    expect(result.at(-1)).toBe(missing);
    expect(values).toEqual(source);
    expect(result).not.toBe(values);
  });

  it('keeps missing and non-text keys last in descending order and ties stable', () => {
    const values = ['b', undefined, 'A', 'a', 3, 'c'];
    expect(sortByText(values, (value) => value, { direction: 'desc', locale: 'en' })).toEqual([
      'c',
      'b',
      'A',
      'a',
      undefined,
      3,
    ]);
  });
});
