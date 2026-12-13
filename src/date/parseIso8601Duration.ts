import type { Iso8601Duration } from './types.js';

const ISO_8601_DURATION =
  /^P(?=\d|T\d)(?:(\d+(?:[.,]\d+)?)Y)?(?:(\d+(?:[.,]\d+)?)M)?(?:(\d+(?:[.,]\d+)?)W)?(?:(\d+(?:[.,]\d+)?)D)?(?:T(?=\d)(?:(\d+(?:[.,]\d+)?)H)?(?:(\d+(?:[.,]\d+)?)M)?(?:(\d+(?:[.,]\d+)?)S)?)?$/u;

/*** Parse a positive ISO-8601 duration while preserving its separate calendar and clock units. */
export function parseIso8601Duration(value: string): Iso8601Duration | null {
  const match = ISO_8601_DURATION.exec(value);
  if (match === null) return null;
  return {
    days: parseDurationPart(match[4]),
    hours: parseDurationPart(match[5]),
    minutes: parseDurationPart(match[6]),
    months: parseDurationPart(match[2]),
    seconds: parseDurationPart(match[7]),
    weeks: parseDurationPart(match[3]),
    years: parseDurationPart(match[1]),
  };
}

/*** Read one optional duration component, accepting ISO-8601's decimal comma notation. */
function parseDurationPart(value: string | undefined): number {
  return value === undefined ? 0 : Number(value.replace(',', '.'));
}
