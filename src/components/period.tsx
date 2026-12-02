import { periodText } from '@/lib/dates';

/** A period in words with machine-readable dates: "Mar 2022 – Oct 2023", "May 2025 – present". */
export function Period({ start, end }: { start: string; end?: string }) {
  const { from, to } = periodText(start, end);
  return (
    <>
      <time dateTime={from.dateTime}>{from.text}</time>
      {to && ' – '}
      {to === 'present' ? 'present' : to && <time dateTime={to.dateTime}>{to.text}</time>}
    </>
  );
}
