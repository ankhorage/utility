export interface FormatDateTimeOptions {
  readonly fallback?: string;
  readonly invalid?: 'input' | 'fallback';
  readonly locale?: Intl.LocalesArgument;
  readonly options?: Intl.DateTimeFormatOptions;
}

/** A parsed ISO-8601 duration whose calendar and clock units remain distinct. */
export interface Iso8601Duration {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly months: number;
  readonly seconds: number;
  readonly weeks: number;
  readonly years: number;
}
