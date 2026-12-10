const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Parses a date from the API.
 * "YYYY-MM-DD" becomes a local date (new Date("2026-01-15") would be UTC midnight,
 * which shows as the previous day in timezones west of UTC).
 * Any other string (a full ISO date-time) is passed to new Date() unchanged.
 */
export function parseApiDate(value: string): Date {
  const match = DATE_ONLY.exec(value);
  if (!match) return new Date(value);
  const [, y, m, d] = match;
  return new Date(Number(y), Number(m) - 1, Number(d));
}

/** "15 يناير 2026", or "يناير 2026" with style "month". */
export function formatApiDate(value: string, style: 'day' | 'month' = 'day'): string {
  return new Intl.DateTimeFormat('ar-u-nu-latn', {
    day: style === 'day' ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
  }).format(parseApiDate(value));
}
