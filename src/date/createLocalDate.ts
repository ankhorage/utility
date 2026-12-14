/*** Create local midnight for calendar fields, preserving years below 100 and normalizing overflow. */
export function createLocalDate(year: number, monthIndex: number, day: number): Date {
  const date = new Date(2000, 0, 1);
  // `Date` maps constructor years 0-99 to 1900-1999; `setFullYear` does not.
  date.setFullYear(year, monthIndex, day);
  return date;
}
