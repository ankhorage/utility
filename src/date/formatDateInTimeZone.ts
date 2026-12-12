/*** Format an instant's calendar date in an IANA timezone as a zero-padded `YYYY-MM-DD` identifier. */
export function formatDateInTimeZone(value: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit',
    month: '2-digit',
    timeZone,
    year: 'numeric',
  }).formatToParts(value);
  return `${readDatePart(parts, 'year')}-${readDatePart(parts, 'month')}-${readDatePart(parts, 'day')}`;
}

/*** Read a required date-field value from Intl formatting parts. */
function readDatePart(
  parts: readonly Intl.DateTimeFormatPart[],
  type: Intl.DateTimeFormatPartTypes,
): string {
  const value = parts.find((part) => part.type === type)?.value;
  if (value === undefined) throw new Error(`Intl.DateTimeFormat did not provide a ${type} part.`);
  return value;
}
