/*** Sort a copy by projected text using the given locale. Missing keys sort last in either direction; equal keys retain input order. */
export function sortByLocale<TValue>(
  values: readonly TValue[],
  project: (value: TValue) => null | string | undefined,
  locale: string,
  direction: 'asc' | 'desc' = 'asc',
): TValue[] {
  const collator = new Intl.Collator(locale, { numeric: true });
  const sign = direction === 'asc' ? 1 : -1;

  return values
    .map((value, index) => ({ value, index, key: project(value) }))
    .sort((left, right) => {
      if (left.key == null) return right.key == null ? left.index - right.index : 1;
      if (right.key == null) return -1;
      return sign * collator.compare(left.key, right.key) || left.index - right.index;
    })
    .map(({ value }) => value);
}
