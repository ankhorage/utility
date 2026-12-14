/*** Constrains a number to the inclusive range from `min` to `max`. Throws a `RangeError` when a bound is `NaN` or `min` is greater than `max`; a `NaN` value is returned unchanged. */
export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(min) || Number.isNaN(max) || min > max) {
    throw new RangeError('clamp requires min <= max and non-NaN bounds.');
  }

  return Math.min(Math.max(value, min), max);
}
