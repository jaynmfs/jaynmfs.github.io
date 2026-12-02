/**
 * Dates in the content file are a month, '2024-03', or a year, '2015'. These turn them into the
 * words the page shows. A date in any other form stops the build with a message.
 */
const monthNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

type ParsedDate = { year: number; month?: number };

export function parseDate(text: string): ParsedDate {
  const match = /^(\d{4})(?:-(0[1-9]|1[0-2]))?$/.exec(text);
  if (!match) throw new Error(`"${text}" is not a month like 2024-03 or a year like 2015.`);
  return { year: Number(match[1]), month: match[2] ? Number(match[2]) : undefined };
}

function monthName(month: number) {
  return monthNames[month - 1] ?? '';
}

function label({ year, month }: ParsedDate) {
  return month ? `${monthName(month)} ${year}` : String(year);
}

export type DateText = { text: string; dateTime: string };

/**
 * A period in words: "Mar – Aug 2024", "Mar 2022 – Oct 2023", "2015 – 2019" or
 * "May 2025 – present". `to` is missing when the period is one month or one year.
 */
export function periodText(
  start: string,
  end?: string,
): { from: DateText; to?: DateText | 'present' } {
  const from = parseDate(start);
  if (!end) return { from: { text: label(from), dateTime: start }, to: 'present' };
  if (end === start) return { from: { text: label(from), dateTime: start } };
  const to = parseDate(end);
  return {
    from: {
      text: from.month && to.month && from.year === to.year ? monthName(from.month) : label(from),
      dateTime: start,
    },
    to: { text: label(to), dateTime: end },
  };
}

/** Months from the start to the end, both counted: Mar – Aug 2024 is 6. Needs months, not years. */
export function monthsBetween(start: string, end: string) {
  const from = parseDate(start);
  const to = parseDate(end);
  if (!from.month || !to.month) return undefined;
  return (to.year - from.year) * 12 + (to.month - from.month) + 1;
}

/** "6 months", "1 year", "2 years 7 months". */
export function lengthText(months: number) {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const part = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'}`;
  return [years > 0 && part(years, 'year'), rest > 0 && part(rest, 'month')]
    .filter(Boolean)
    .join(' ');
}

/** Full years from a month until `now`: from 2019-08, 7 in December 2026 and 8 from August 2027. */
export function fullYearsSince(start: string, now: Date) {
  const from = parseDate(start);
  const months = (now.getFullYear() - from.year) * 12 + (now.getMonth() + 1 - (from.month ?? 1));
  return Math.max(0, Math.floor(months / 12));
}
