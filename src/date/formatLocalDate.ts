/*** Format a Date's local calendar fields as a zero-padded `YYYY-MM-DD` identifier. */
export function formatLocalDate(value: Date): string {
  return `${String(value.getFullYear()).padStart(4, '0')}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
}
