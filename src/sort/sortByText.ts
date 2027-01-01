/***
 * Return a stable copy of the supplied array, sorted by projected text using locale-aware,
 * case/accent-insensitive and numeric comparison. Missing or non-string keys follow text in both
 * directions; equally ordered keys keep input order. The original values are never changed.
 */
export function sortByText<TValue>(
  values: readonly TValue[],
  selectText: (value: TValue) => unknown,
  options: { readonly direction?: 'asc' | 'desc'; readonly locale?: string } = {},
): TValue[] {
  const collator = new Intl.Collator(options.locale, { numeric: true, sensitivity: 'base' });
  const direction = options.direction === 'desc' ? -1 : 1;
  return values
    .map((value) => ({ value, text: selectText(value) }))
    .sort((left, right) => {
      if (typeof left.text !== 'string') return typeof right.text === 'string' ? 1 : 0;
      if (typeof right.text !== 'string') return -1;
      return direction * collator.compare(left.text, right.text);
    })
    .map(({ value }) => value);
}
