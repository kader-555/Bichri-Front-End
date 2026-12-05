import { parseApiDate } from './date';

describe('parseApiDate', () => {
  it('parses YYYY-MM-DD as a local date (not UTC)', () => {
    const date = parseApiDate('2026-01-15');
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(0);
    expect(date.getDate()).toBe(15);
    expect(date.getHours()).toBe(0);
  });

  it('handles the last day of a month', () => {
    const date = parseApiDate('2024-02-29');
    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([2024, 1, 29]);
  });

  it('passes full date-times to the Date constructor', () => {
    const value = '2026-03-10T12:30:00Z';
    expect(parseApiDate(value).getTime()).toBe(new Date(value).getTime());
  });
});
